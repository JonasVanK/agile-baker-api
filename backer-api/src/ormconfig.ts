import { DataSource } from 'typeorm';
import dotenv from 'dotenv';
import { People } from './entities/peopleEntity';
import { Employee } from './entities/employeeEntity';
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
  entities: [People, Employee],
  migrations: [__dirname + '/migrations/*.ts'],
  subscribers: [__dirname + '/subscriber/*.ts'],
});

export default AppDataSource;
