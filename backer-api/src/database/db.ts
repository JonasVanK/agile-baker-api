import { Pool } from 'pg';

const pool = new Pool({
  user: 'postgres', //Zet hier jouw user
  password: 'admin',//Zet hier jouw wachtwoord
  host: 'localhost',
  port: 5432, // default Postgres port
  database: 'Bakerij'
});

export const query = (text: string, params?: String[]) => pool.query(text, params);