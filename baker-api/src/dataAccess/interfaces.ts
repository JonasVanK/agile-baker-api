import { employees } from "../entities/employeesEntity";
import { products } from "../entities/productsEntity";
import {
  DefaultOrder,
  DefaultOrderHasProductInput,
  DefaultOrderInput,
  DefaultOrderUpdate,
  EmployeeInput,
  EmployeeReturnType,
  Order,
  OrderHasProductInput,
  OrderInput,
  OrderCompletedUpdate,
  People,
  PeopleInput,
  ProductInput,
  Site,
  SiteInput,
  WeekDay,
  EmployeeUpdate,
} from "../types";

export interface DefaultOrderAccessInterface {
  defaultOrdersBySite(siteId: number): Promise<DefaultOrder[] | undefined>;
  defaultOrdersByDayOfWeek(
    weekDay: WeekDay
  ): Promise<DefaultOrder[] | undefined>;
  defaultOrderById(id: number): Promise<DefaultOrder | undefined>;
  deleteDefaultOrder(id: number): Promise<void>;
  createDefaultOrder(defaultOrder: DefaultOrderInput): Promise<DefaultOrder | undefined>;
  updateDefaultOrder(defaultOrder: DefaultOrderUpdate): Promise<DefaultOrder | undefined>;
  defaultOrdersByProduct(productId: number): Promise<DefaultOrder[] | undefined>
}
export interface DefaultOrderHasProductsAccessInterface {
  deleteDefaultOrderHasProduct(default_order_id: number): Promise<void>;
  createOrderHasProduct(defaultOrderHasProduct: DefaultOrderHasProductInput): Promise<void>
  deleteByProductId(productId: number): Promise<void>;
}
export interface EmployeeAccessInterface {
  employeeById(id: number): Promise<EmployeeReturnType | undefined>;
  employees(): Promise<EmployeeReturnType[] | undefined>;
  getOneEmployee(
    firstName: string,
    lastName: string
  ): Promise<employees | null>;
  activeEmployee(): Promise<EmployeeReturnType[] | undefined>;
  createEmployee(
    employee: EmployeeInput
  ): Promise<EmployeeReturnType | undefined>;
  deleteEmployee(id: number): Promise<EmployeeReturnType | undefined>
  getAdmin(): Promise<employees | null>
  updateEmployee(employee: EmployeeUpdate): Promise<EmployeeReturnType | undefined>;
}
export interface OrderAccessInterface {
  orderById(id: number): Promise<Order | undefined>;
  orders(): Promise<Order[] | undefined>
  ordersByDate(date: string): Promise<Order[] | undefined>
  createOrder(order: OrderInput): Promise<Order | undefined>
  createOrdersBySite(): Promise<Order[] | undefined>
  orderBySite(id: number): Promise<Order[] | undefined>
  updateSiteOfOrderToNull(site_id: number): Promise<void>
  updateOrderCompleted(orderCompletedUpdate: OrderCompletedUpdate):Promise<Order | undefined>
  updateHandledByEmployeeToAdminId(employeeId: number): Promise<void>
  updateCreatedByEmployeeToAdminId(employeeId: number): Promise<void>
  updateOrderCompleted(orderCompletedUpdate: OrderCompletedUpdate): Promise<Order | undefined>
  deleteOrder(id: number): Promise<Order | undefined>
}
export interface PersonAccessInterface {
  personByFirstLastName(
    firstName: string,
    lastName: string
  ): Promise<People | null>;
  createPerson(person: PeopleInput): Promise<People | null>;
  people(): Promise<People[] | undefined>;
}
export interface ProductAccessInterface {
  productById(id: number): Promise<products | null>;
  products(): Promise<products[] | undefined>
  productsByDayOfWeek(dayOfWeek: string): Promise<products[] | undefined>
  createProducts(product: ProductInput): Promise<products | null>
  updateProduct(id: number, updates: Partial<ProductInput>): Promise<products | null>
  deleteProduct(id: number): Promise<products | undefined>
}
export interface SiteAccessInterface {
  siteById(id: number): Promise<Site | null>;
  sites(): Promise<Site[] | undefined>;
  createSite(site: SiteInput): Promise<Site | undefined>;
  deleteSite(id: number): Promise<Site | undefined>;
  updateSite(id: number, name: string): Promise<Site | undefined>;
}
export interface OrderHasProductsAccessInterface {
  createOrderHasProduct(orderHasProduct: OrderHasProductInput): Promise<void>
  deleteByOrderId(orderId: number): Promise<void>;
  deleteByProductId(productId: number): Promise<void>
}
