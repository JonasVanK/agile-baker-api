import { Pool } from 'pg';

const pool = new Pool({
  user: 'postgres',
  password: 'admin',
  host: 'localhost',
  port: 5432, // default Postgres port
  database: 'Bakerij'
});

export const query = (text: string, params?: any[]) => pool.query(text, params);