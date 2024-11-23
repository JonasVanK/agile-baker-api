import { DataSource } from 'typeorm';
import dotenv from 'dotenv';
import path from 'path';
import { people } from './entities/peopleEntity';
import { employees } from './entities/employeesEntity';
import { sites } from './entities/sitesEntity';
import { orders } from './entities/ordersEntity';
import { products } from './entities/productsEntity';
import { order_has_products } from './entities/orderHasProductsEntity';
import { default_orders } from './entities/defaultOrdersEntity';
import { default_order_has_products } from './entities/defaultOrderHasProductsEntity';

dotenv.config();

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: false, // Keep this false for production
  logging: true,
  entities: [
    people,
    employees,
    sites,
    orders,
    products,
    order_has_products,
    default_orders,
    default_order_has_products,
  ],
  migrations: [path.resolve(__dirname, 'database/migration/*.ts')]
});

export default AppDataSource;
