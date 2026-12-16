const sql = require('mssql');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

const { createPgPool } = require('./pgAdapter');
const { mockPool } = require('./mockDb');

const options = {
  encrypt: process.env.DB_ENCRYPT === 'true',
  trustServerCertificate: process.env.DB_TRUST_CERT !== 'false',
  enableArithAbort: true,
};

if (process.env.DB_INSTANCE && process.env.DB_INSTANCE.trim().length > 0) {
  options.instanceName = process.env.DB_INSTANCE.trim();
}

const dbConfig = {
  user: process.env.DB_USER || 'campus_admin',
  password: process.env.DB_PASSWORD || 'CampusConnect2026!',
  server: process.env.DB_SERVER || '127.0.0.1',
  port: parseInt(process.env.DB_PORT, 10) || 1433,
  database: process.env.DB_NAME || 'CampusConnectDB',
  options,
  pool: {
    max: 15,
    min: 0,
    idleTimeoutMillis: 30000,
  },
};

let poolPromise = null;

const getPool = async () => {
  if (!poolPromise) {
    if (process.env.DATABASE_URL) {
      const pgAdapter = createPgPool(process.env.DATABASE_URL);
      poolPromise = pgAdapter
        .request()
        .query('SELECT current_database() AS db')
        .then((res) => {
          console.log(`Connected to Supabase PostgreSQL (DB: ${res.recordset[0].db})`);
          return pgAdapter;
        })
        .catch((err) => {
          console.warn('Supabase PostgreSQL connection failed:', err.message);
          console.log('Activating Cloud In-Memory Database Fallback.');
          return mockPool;
        });
    } else {
      poolPromise = new sql.ConnectionPool(dbConfig)
        .connect()
        .then((pool) => {
          console.log(`Connected to MS SQL Server at ${dbConfig.server}:${dbConfig.port} (DB: ${dbConfig.database})`);
          return pool;
        })
        .catch((err) => {
          console.warn('MS SQL Server connection not available:', err.message);
          console.log('Activating Cloud In-Memory Database Fallback for seamless online hosting.');
          return mockPool;
        });
    }
  }
  return poolPromise;
};

module.exports = {
  sql,
  getPool,
};
