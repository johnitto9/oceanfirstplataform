# OPV Backend + Persistencia Plan

## Objetivos

1. Reemplazar IndexedDB/localStorage como fuente de verdad por Postgres (Aiven) manteniendo localStorage sólo para data efímera.
2. Agregar autenticación real (email/password) con persistencia en Postgres.
3. Permitir uploads acumulativos (mezcla PDF/JPG/PNG) sin reemplazo.
4. Inyectar la columna "Cuenta" del reporte de deuda en cada operación mostrada y almacenada.
5. Documentar setup y exponer endpoints REST claros.

## Arquitectura propuesta

- **Frontend**: Vite + React existente; se comunicará con backend vía fetch (credentials: include).
- **Backend liviano**: Express + TypeScript opcional (por simplicidad inicial: JS). Se ejecuta en carpeta `server/` y expone `/api/*`.
- **Autenticación**: login con email/password, bcryptjs para hashes, JWT firmado guardado en cookie HttpOnly (`opv_session`). Middleware valida token.
- **Persistencia**: `pg` pool apuntando a Postgres Aiven (sslmode=require). Prisma no es imprescindible; usaremos SQL directo para velocidad.
- **Almacenamiento de archivos**: tabla `files` con campo `bytea` para el blob; se puede migrar a object storage más adelante sin cambiar la API.

## Esquema de tablas (SQL Draft)

```sql
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS validation_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_code TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  summary JSONB NOT NULL
);

CREATE TABLE IF NOT EXISTS operations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES validation_sessions(id) ON DELETE CASCADE,
  payload JSONB NOT NULL,
  cliente_identificado TEXT,
  cuenta_cliente TEXT,
  monto NUMERIC,
  estado TEXT,
  id_opv TEXT,
  id_operacion_fuente TEXT
);

CREATE TABLE IF NOT EXISTS files (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES validation_sessions(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  filename TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  data BYTEA NOT NULL
);
```

## Endpoints

| Método | Ruta | Descripción |
| --- | --- | --- |
| POST | `/api/auth/login` | Recibe `{email, password}`, devuelve cookie. |
| POST | `/api/auth/logout` | Borra cookie. |
| GET | `/api/auth/me` | Devuelve email activo si token válido. |
| POST | `/api/sessions` | Protegido. FormData con `report` (JSON) + archivos; genera sesión en DB. |
| GET | `/api/sessions` | Lista últimas sesiones (paginado simple). |
| GET | `/api/sessions/:code` | Devuelve sesión + operaciones + nombres de archivos. |
| GET | `/api/operations/search?q=` | Busca en `operations` (ILIKE) por id, cliente, archivo, monto. |
| GET | `/api/files/:id` | Devuelve archivo (Content-Type original) si usuario autenticado. |

## Integración con frontend

1. **Login.tsx** pasa a llamar `/api/auth/login`. Guardamos estado en contexto (o simple hook) llamando `GET /api/auth/me` tras montar.
2. **Home.tsx**
   - Tras recibir JSON de Gemini, parseamos XLSX para extraer `cuenta` y unirla a cada operación antes de enviar a backend.
   - En vez de `saveValidationSession` local, enviamos `FormData` a `/api/sessions`.
3. **Search.tsx / storageService**
   - `getAllSessions`, `searchOperations`, `getFileByKey` se reemplazan por fetch a backend.
   - StatementViewer pedirá `/api/files/:id` con `responseType=blob`.
4. **FileUpload**
   - `handleFiles` siempre acumula: `onFilesChange(prev => merge(prev, nuevos únicos))` aun cuando `multiple=false` en props actuales.
   - Validación de tipos se hará antes de mezclar; se permitirá PDF+JPG.
5. **Cuenta en UI**
   - `OperationResultTable` y `ResultDisplay` mostrarán `cliente_identificado` seguido de `cuenta_cliente` si existe.

## Tareas pendientes

1. Crear carpeta `server/` con Express app, middlewares, rutas, conexión pg.
2. Crear script de inicialización (`npm run dev:server`).
3. Añadir `.env` backend (`DATABASE_URL`, `JWT_SECRET`, `ADMIN_EMAIL/PASSWORD`).
4. Actualizar frontend services para consumir backend.
5. Ajustar FileUpload, Home, ResultDisplay, Search, StatementViewer según nuevo flujo.
6. Documentar setup y API (docs/setup.md, docs/api.md).
