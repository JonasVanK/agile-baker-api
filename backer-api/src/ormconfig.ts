import { DataSource } from 'typeorm';
import dotenv from 'dotenv';
import path from 'path';
import { people } from './entities/peopleEntity';
import { employees } from './entities/employeeEntity';
import { sites } from './entities/siteEntity';
import { orders } from './entities/orderEntity';
import { products } from './entities/productEntity';
import { order_has_product } from './entities/orderHasProductEntity';
import { default_orders } from './entities/defaultOrderEntity';
import { default_order_has_product } from './entities/defaultOrderHasProductEntity';
//import {} from './database/migration/1732098338478-InitialMigration';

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
    order_has_product,
    default_orders,
    default_order_has_product,
  ],
  migrations: [path.resolve(__dirname, 'database/migration/*.ts')]
});

export default AppDataSource;
