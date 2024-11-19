import { Pool } from 'pg';
import dotenv from "dotenv";

dotenv.config()
const pool = new Pool({
  user: process.env.DB_USER, //Zet hier jouw user
  password: process.env.DB_PASSWORD,//Zet hier jouw wachtwoord
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT), // Default Postgres port
  database: process.env.DB_NAME
});

export const query = (text: string, params?: string[]) => pool.query(text, params);