const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 5000,
});

// without this listener a dropped idle connection would crash the process
pool.on('error', (err) => console.error('Database pool error:', err.message));

module.exports = pool;
