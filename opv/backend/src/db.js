const { Pool } = require('pg');

// Configuración para PostgreSQL interno
// SSL deshabilitado para conexiones internas
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is required');
}

// SSL configurado para conexiones internas (puede ser false para conexiones locales)
const ssl = false;

const pool = new Pool({
  connectionString,
  ssl,
});

const runMigrations = async () => {
  try {
    await pool.query('CREATE EXTENSION IF NOT EXISTS "pgcrypto"');
  } catch (err) {
    console.warn('Could not ensure pgcrypto extension (non-critical):', err.message);
  }
  await pool.query('CREATE SEQUENCE IF NOT EXISTS session_code_seq START 1');

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT now()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS validation_sessions (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      session_code TEXT UNIQUE NOT NULL,
      created_at TIMESTAMPTZ DEFAULT now(),
      summary JSONB NOT NULL
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS files (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      session_id UUID REFERENCES validation_sessions(id) ON DELETE CASCADE,
      kind TEXT NOT NULL,
      filename TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      data BYTEA NOT NULL,
      metadata JSONB,
      created_at TIMESTAMPTZ DEFAULT now()
    );
  `);

  // Migración: Agregar columna metadata si no existe
  await pool.query(`
    ALTER TABLE files 
    ADD COLUMN IF NOT EXISTS metadata JSONB;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS operations (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      session_id UUID REFERENCES validation_sessions(id) ON DELETE CASCADE,
      payload JSONB NOT NULL,
      cliente_identificado TEXT,
      cuenta_cliente TEXT,
      monto NUMERIC,
      estado TEXT,
      id_opv TEXT,
      id_operacion_fuente TEXT,
      archivo_comprobante TEXT,
      statement_file_id UUID REFERENCES files(id),
      created_at TIMESTAMPTZ DEFAULT now()
    );
  `);
};

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
  runMigrations,
};
