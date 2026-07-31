require('dotenv').config();

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const { pool, runMigrations, query } = require('./db');
const { requireAuth, setAuthCookie, clearAuthCookie } = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 4000;

// --- MODIFICACIÓN CORS ROBUSTA ---
// Leemos CORS_ORIGIN (prioridad) o FRONTEND_URL. Si no hay nada, defaults locales.
const rawOrigins = process.env.CORS_ORIGIN || process.env.FRONTEND_URL || 'http://localhost:5173,http://localhost:3000,http://localhost:3001';

const allowedOrigins = rawOrigins
  .split(',')
  .map(origin => origin.trim());

// ESTO ES CLAVE: Imprimirá en los logs de Dokploy qué dominios está aceptando realmente
console.log('🛡️ CORS Allowed Origins:', allowedOrigins);

const upload = multer({ storage: multer.memoryStorage() });

// Middlewares
app.use(cors({
  origin: (origin, callback) => {
    // Permitir requests sin origen (como Postman o Server-to-Server)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    
    console.warn(`⛔ Bloqueado por CORS: ${origin}`); // Log para ver quién rebota
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

// Start server and run migrations
app.listen(PORT, async () => {
  console.log(`Server running on http://localhost:${PORT}`);
  await runMigrations();
  console.log('Database migrations executed.');
});

// --- Auth Routes ---

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  
  try {
    const result = await query('SELECT * FROM users WHERE email = $1', [email]);
    const user = result.rows[0];

    if (!user) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    setAuthCookie(res, { id: user.id, email: user.email });
    res.json({ message: 'Login exitoso', user: { email: user.email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

app.post('/api/auth/logout', (req, res) => {
  clearAuthCookie(res);
  res.json({ message: 'Logout exitoso' });
});

app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});


// --- Seed Admin Route (Dev only or secured) ---
app.post('/api/admin/seed', async (req, res) => {
  try {
    const defaultUsers = [
      {
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
      },
      {
        email: 'ocean@admin.com',
        password: process.env.OCEAN_ADMIN_PASSWORD || 'oceanmayorista',
      },
    ].filter((user) => user.email && user.password);

    if (defaultUsers.length === 0) {
      return res.status(400).json({ message: 'No admin credentials defined in environment variables' });
    }

    const seededUsers = [];
    for (const user of defaultUsers) {
      const hash = await bcrypt.hash(user.password, 10);
      await query(`
        INSERT INTO users (email, password_hash)
        VALUES ($1, $2)
        ON CONFLICT (email) DO UPDATE SET password_hash = $2
      `, [user.email, hash]);
      seededUsers.push(user.email);
    }

    res.json({ message: 'Admin users seeded successfully', users: seededUsers });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error seeding admin' });
  }
});

// --- Sessions & Files Routes ---
app.get('/api/sessions', requireAuth, async (req, res) => {
  try {
    const sessionsRes = await query('SELECT * FROM validation_sessions ORDER BY created_at DESC LIMIT 20');
    const sessions = sessionsRes.rows;

    if (sessions.length === 0) {
      return res.json([]);
    }

    const sessionIds = sessions.map(s => s.id);
    const opsRes = await query(
      'SELECT session_id, payload, statement_file_id FROM operations WHERE session_id = ANY($1::uuid[]) ORDER BY created_at DESC',
      [sessionIds]
    );

    const operationsMap = opsRes.rows.reduce((acc, row) => {
      if (!acc[row.session_id]) {
        acc[row.session_id] = [];
      }
      const payload = row.payload || {};
      if (payload.match_bancario && row.statement_file_id) {
        payload.match_bancario.file_id = row.statement_file_id;
      }
      acc[row.session_id].push(payload);
      return acc;
    }, {});

    const response = sessions.map(session => ({
      sessionId: session.session_code,
      createdAt: session.created_at,
      report: {
        resumen_ejecutivo: session.summary,
        detalle_operaciones: operationsMap[session.id] || [],
      },
    }));

    res.json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching sessions' });
  }
});

app.get('/api/sessions/:code', requireAuth, async (req, res) => {
  try {
    const { code } = req.params;
    const sessionRes = await query('SELECT * FROM validation_sessions WHERE session_code = $1', [code]);
    if (sessionRes.rows.length === 0) return res.status(404).json({ message: 'Sesión no encontrada' });
    
    const session = sessionRes.rows[0];
    const opsRes = await query('SELECT payload FROM operations WHERE session_id = $1 ORDER BY created_at DESC', [session.id]);
    
    res.json({
      sessionId: session.session_code,
      createdAt: session.created_at,
      report: {
        resumen_ejecutivo: session.summary,
        detalle_operaciones: opsRes.rows.map(op => op.payload),
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al obtener sesión' });
  }
});

app.delete('/api/sessions/:code', requireAuth, async (req, res) => {
  try {
    const { code } = req.params;
    
    // Verificar que la sesión existe
    const sessionRes = await query('SELECT id FROM validation_sessions WHERE session_code = $1', [code]);
    if (sessionRes.rows.length === 0) {
      return res.status(404).json({ message: 'Sesión no encontrada' });
    }
    
    // Eliminar sesión (CASCADE eliminará operations y files automáticamente)
    await query('DELETE FROM validation_sessions WHERE session_code = $1', [code]);
    
    res.json({ message: 'Sesión eliminada correctamente' });
  } catch (err) {
    console.error('Error eliminando sesión:', err);
    res.status(500).json({ message: 'Error al eliminar sesión' });
  }
});

app.post('/api/sessions', requireAuth, upload.any(), async (req, res) => {
  try {
    const reportData = JSON.parse(req.body.report);
    const files = req.files;
    
    // Parse metadata de comprobantes (opcional)
    let vouchersMetadata = [];
    if (req.body.vouchersMetadata) {
      try {
        vouchersMetadata = JSON.parse(req.body.vouchersMetadata);
      } catch (e) {
        console.warn('Error parsing vouchersMetadata:', e);
      }
    }
    
    const seqRes = await query("SELECT nextval('session_code_seq') as val");
    const seqVal = seqRes.rows[0].val;
    const sessionCode = `S${seqVal.toString().padStart(5, '0')}`;
    
    const sessionRes = await query(
      'INSERT INTO validation_sessions (session_code, summary) VALUES ($1, $2) RETURNING id, session_code, created_at',
      [sessionCode, JSON.stringify(reportData.resumen_ejecutivo)]
    );
    const sessionId = sessionRes.rows[0].id;
    
    const fileMap = {};
    
    for (const f of files) {
        let kind = 'unknown';
        if (f.fieldname === 'vouchers') kind = 'voucher';
        else if (f.fieldname === 'bankStatements') kind = 'statement';
        else if (f.fieldname === 'debtReport') kind = 'debt';
        
        // Buscar metadata para este archivo (solo para vouchers)
        let metadata = null;
        if (kind === 'voucher') {
          const meta = vouchersMetadata.find(m => m.fileName === f.originalname);
          if (meta && meta.clientName) {
            metadata = { clientName: meta.clientName };
          }
        }
        
        const fileRes = await query(
            'INSERT INTO files (session_id, kind, filename, mime_type, data, metadata) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id',
            [sessionId, kind, f.originalname, f.mimetype, f.buffer, metadata ? JSON.stringify(metadata) : null]
        );
        fileMap[f.originalname] = fileRes.rows[0].id;
    }
    
    for (const [index, op] of reportData.detalle_operaciones.entries()) {
        const statementName = op.match_bancario?.archivo_extracto?.trim();
        const statementFileId = statementName ? fileMap[statementName] || null : null;
        const idOpv = op.id_opv || `${sessionCode}-OP${String(index + 1).padStart(4, '0')}`;

        const payloadWithIds = {
          ...op,
          id_opv: idOpv,
          session_id: sessionCode,
          match_bancario: op.match_bancario
            ? { ...op.match_bancario, file_id: statementFileId }
            : null,
        };

        await query(
            `INSERT INTO operations (
                session_id, payload, cliente_identificado, cuenta_cliente, 
                monto, estado, id_opv, id_operacion_fuente, 
                archivo_comprobante, statement_file_id
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
            [
                sessionId, 
                JSON.stringify(payloadWithIds),
                payloadWithIds.cliente_identificado,
                payloadWithIds.cuenta_cliente || null,
                payloadWithIds.monto,
                payloadWithIds.estado,
                idOpv,
                payloadWithIds.id_operacion_fuente,
                payloadWithIds.archivo_comprobante,
                statementFileId
            ]
        );
    }
    
    res.json({ 
        message: 'Sesión guardada', 
        sessionCode, 
        sessionId 
    });
    
  } catch (err) {
    console.error('Error saving session:', err);
    res.status(500).json({ message: 'Error al guardar sesión' });
  }
});

app.get('/api/operations/search', requireAuth, async (req, res) => {
    const { q } = req.query;
    if (!q) return res.json([]);
    
    try {
        const searchTerm = `%${q}%`;
        const result = await query(
            `SELECT o.payload, s.session_code, s.created_at as session_date 
             FROM operations o
             JOIN validation_sessions s ON o.session_id = s.id
             WHERE 
                o.id_opv ILIKE $1 OR
                o.cliente_identificado ILIKE $1 OR
                o.cuenta_cliente ILIKE $1 OR
                o.archivo_comprobante ILIKE $1 OR
                o.id_operacion_fuente ILIKE $1 OR
                s.session_code ILIKE $1 OR
                CAST(o.monto AS TEXT) ILIKE $1
             ORDER BY s.created_at DESC LIMIT 100`,
            [searchTerm]
        );
        res.json(result.rows.map(r => r.payload));
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error en búsqueda' });
    }
});

app.get('/api/files/:id', requireAuth, async (req, res) => {
    try {
        const result = await query('SELECT * FROM files WHERE id = $1', [req.params.id]);
        if (result.rows.length === 0) return res.status(404).send('Archivo no encontrado');
        
        const file = result.rows[0];
        res.setHeader('Content-Type', file.mime_type);
        res.setHeader('Content-Disposition', `inline; filename="${file.filename}"`);
        res.send(file.data);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error recuperando archivo');
    }
});

// Debug endpoint to verify DB state
app.get('/api/debug/db-status', requireAuth, async (_req, res) => {
  try {
    const sessions = await query('SELECT COUNT(*) FROM validation_sessions');
    const operations = await query('SELECT COUNT(*) FROM operations');
    const files = await query('SELECT COUNT(*) FROM files');

    res.json({
      sessions: parseInt(sessions.rows[0].count, 10),
      operations: parseInt(operations.rows[0].count, 10),
      files: parseInt(files.rows[0].count, 10),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error obteniendo estado de la base' });
  }
});
