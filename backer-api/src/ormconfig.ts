import { DataSource } from 'typeorm';
import dotenv from 'dotenv';
import { People } from './entities/peopleEntity';
import { Employee } from './entities/employeeEntity';
import { Site } from './entities/siteEntity';
import { Order } from './entities/orderEntity';
import { Product } from './entities/productEntity';
import { OrderHasProduct } from './entities/orderHasProductEntity';
import { DefaultOrder } from './entities/defaultOrderEntity';
import { DefaultOrderHasProduct } from './entities/defaultOrderHasProductEntity';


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
  entities: [People, Employee, Site, Order, Product,OrderHasProduct, DefaultOrder, DefaultOrderHasProduct ],
  migrations: [__dirname + '/migrations/*.ts'],
  subscribers: [__dirname + '/subscriber/*.ts'],
});

export default AppDataSource;
