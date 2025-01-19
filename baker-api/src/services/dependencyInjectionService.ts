import { DefaultOrderAccessImplementation } from "../dataAccess/defaultOrderAccess";
import { EmployeeAccessImplementation } from "../dataAccess/employeeAccess";
import { OrderAccessImplementation } from "../dataAccess/orderAccess";
import { PersonAccessImplementation } from "../dataAccess/personAccess";
import { ProductAccessImplementation } from "../dataAccess/productAccess";
import { SiteAccessImplementation } from "../dataAccess/siteAccess";
import { OrderHasProductsAccessImplementation } from "../dataAccess/orderHasProductsAccess";
import {
  DefaultOrderAccessInterface,
  DefaultOrderHasProductsAccessInterface,
  EmployeeAccessInterface,
  OrderAccessInterface,
  OrderHasProductsAccessInterface,
  PersonAccessInterface,
  ProductAccessInterface,
  SiteAccessInterface,
} from "../dataAccess/interfaces";
import { default_orders } from "../entities/defaultOrdersEntity";
import AppDataSource from "../ormconfig";
import { DefaultOrderMapperImplementation } from "./mappers/defaultOrderMapper";
import { EmployeeMapperImplementation } from "./mappers/employeeMapper";
import { employees } from "../entities/employeesEntity";
import { people } from "../entities/peopleEntity";
import { sites } from "../entities/sitesEntity";
import { OrderMapperImplementation } from "../services/mappers/orderMapper";
import { orders } from "../entities/ordersEntity";
import { DefaultOrderHasProductsAccessImplementation } from "../dataAccess/defaultOrdersHasProductsAccess";
import { default_order_has_products } from "../entities/defaultOrderHasProductsEntity";
import { products } from "../entities/productsEntity";
import { order_has_products } from "../entities/orderHasProductsEntity";

export const defaultOrderAccess: DefaultOrderAccessInterface =
  new DefaultOrderAccessImplementation(
    new DefaultOrderMapperImplementation(),
    AppDataSource.getRepository(default_orders)
  );

export const defaultOrderHasProductsAccess: DefaultOrderHasProductsAccessInterface =
  new DefaultOrderHasProductsAccessImplementation(
    AppDataSource.getRepository(default_order_has_products)
  );

export const employeeAccess: EmployeeAccessInterface =
  new EmployeeAccessImplementation(
    new EmployeeMapperImplementation(),
    AppDataSource.getRepository(employees),
    AppDataSource.manager
  );
export const orderAccess: OrderAccessInterface = new OrderAccessImplementation(
  new OrderMapperImplementation(),
  AppDataSource.getRepository(orders),
  AppDataSource.manager
);
export const personAccess: PersonAccessInterface =
  new PersonAccessImplementation(AppDataSource.getRepository(people));
  
export const productAccess: ProductAccessInterface = new ProductAccessImplementation(
  AppDataSource.getRepository(products), 
  AppDataSource.manager
);

export const siteAccess: SiteAccessInterface = new SiteAccessImplementation(
  AppDataSource.getRepository(sites),
  AppDataSource.manager
);
export const orderHasProductAccess: OrderHasProductsAccessInterface =
  new OrderHasProductsAccessImplementation(
    AppDataSource.getRepository(order_has_products)
  );
