// backend/db.js
import pkg from 'pg'
const { Pool } = pkg

export const pool = new Pool({
  user: 'postgres',         
  host: 'localhost',
  database: 'personasdb',       
  password: 'admin',
  port: 5432,
})