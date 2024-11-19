import { DataSource } from 'typeorm';
import dotenv from 'dotenv';
import { people } from './entities/peopleEntity';
import { employees } from './entities/employeeEntity';
import { sites } from './entities/siteEntity';
import { orders } from './entities/orderEntity';
import { products } from './entities/productEntity';
import { order_has_product } from './entities/orderHasProductEntity';
import { default_orders } from './entities/defaultOrderEntity';
import { default_order_has_product } from './entities/defaultOrderHasProductEntity';
import {InitialDatabase1732093521830} from './database/migrations/1732093521830-initial_database'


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
  entities: [people, employees, sites, orders, products,order_has_product, default_orders, default_order_has_product ],
  migrations: [ InitialDatabase1732093521830]
});

export default AppDataSource;
