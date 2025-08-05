// PostgreSQL connection using 'pg' (Node.js driver)
const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: 8080,
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};