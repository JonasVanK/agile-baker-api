import { Request } from "express";
export interface User {
  id: number;
  first_name: string;
  last_name: string;
  is_admin: boolean;
  active: boolean;
  difficulty: boolean;
  image: string;
}
export interface AuthenticatedRequest extends Request {
  user?: User;
}
export interface Product {
  id: number;
  product_name: string;
  price: number;
  image: string;
  day_of_week: string;
  amount: number;
}
export interface Order {
  id: number;
  price: number;
  paid: boolean;
  completed: boolean;
  order_placed_date: string;
  order_date: string;
  order_handled_date: string | null;
  payment_type: "cash" | "payconiq" | "bancontact";
  people: People | null;
  site: Site | null;
  employees_created_order: EmployeeInOrder;
  employees_handled_order: EmployeeInOrder | null;
  products: Product[];
}
export interface OrderHasProductInput {
  orderId: number;
  productId: number;
  amount: number;
}
export interface EmployeeInOrder {
  people_id: number;
  is_admin: boolean;
  image: string;
  active: boolean;
  difficulty: boolean;
  first_name: string;
  last_name: string;
}
export interface OrderProductInput {
  id: number;
  amount: number;
}
export interface OrderCompletedUpdate {
  id: number;
  payment_type: "cash" | "payconiq" | "bancontact";
  employee_id: number;
}
export interface OrderInput {
  price: number;
  paid: boolean;
  completed: boolean;
  order_date: string;
  payment_type: "cash" | "payconiq" | "bancontact";
  first_name?: string;
  last_name?: string;
  site_id?: number;
  employee_id: number;
  products: OrderProductInput[];
}
export interface SiteInput {
  name: string;
}
export interface Site extends SiteInput {
  id: number;
}
export interface ID {
  id: number;
}
export interface ProductInput {
  product_name: string;
  price: number;
  image: string;
  day_of_week: WeekDay;
}
export interface EmployeeInput {
  first_name: string;
  last_name: string;
  password: string;
  is_admin: boolean;
  image: string;
  active: boolean;
  difficulty: boolean;
}
export interface Employee {
  people_id: number;
  password: string;
  is_admin: boolean;
  image: string;
  active: boolean;
  difficulty: boolean;
}
export interface People {
  id: number;
  first_name: string;
  last_name: string;
}
export interface DefaultOrderHasProduct {
  id: number;
  product_name: string;
  price: number;
  image: string;
  day_of_week: string;
  amount: number;
}
export interface DefaultOrder {
  id: number;
  site_id: number;
  day_of_week: string;
  products: DefaultOrderHasProduct[];
}
export interface DefaultOrderHasProductInput {
  defaultOrderId: number;
  productId: number;
  amount: number;
}
export interface DefaultOrderInput {
  site_id: number;
  day_of_week: WeekDay;
  products: OrderProductInput[];
}
export interface DefaultOrderUpdate {
  id: number;
  products: OrderProductInput[];
}
export enum WeekDay {
  "monday" = 1,
  "tuesday" = 2,
  "wednesday" = 3,
  "thursday" = 4,
  "friday" = 5,
  "saturday" = 6,
  "sunday" = 0,
}
export interface EmployeeReturnType {
  id: number;
  is_admin: boolean;
  image: string;
  active: boolean;
  difficulty: boolean;
  first_name: string;
  last_name: string;
}
export interface EmployeeUpdate {
  id: number;
  active: boolean;
  difficulty: boolean;
}
export interface PeopleInput {
  firstName: string;
  lastName: string;
}
export interface UpdateProductInput {
  id: number;
  product_name?: string;
  price?: number;
  image?: string;
  day_of_week?: WeekDay;
}