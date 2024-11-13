import { DataSource } from 'typeorm';
import dotenv from 'dotenv';
dotenv.config();

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD, 
  database: process.env.DB_NAME,
  synchronize: false, // Zet dit op true voor dev om automatisch tabellen aan te maken, maar zet het op false in productie
  logging: true,
  entities: [__dirname + '/src/entities/*.ts'],
  migrations: [__dirname + '/src/migrations/*.ts'],
  subscribers: [__dirname + '/src/subscriber/*.ts'],
});

export default AppDataSource;
