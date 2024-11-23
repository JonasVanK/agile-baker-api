import { Request } from 'express';
export interface User{
    id: number
    first_name: string
    last_name: string
    is_admin: boolean
    active: boolean
    difficulty: boolean
    image: string
}
export interface AuthenticatedRequest extends Request {
    user?: User; // You can replace `any` with the specific type of your user object
  }
export interface Product {
    id: number;
    product_name: string;
    price: number;
    image: string;
    day_of_week: string;
    amount: number;
}
export interface ProductInput {
    product_name: string;
    price: number;
    image: string;
    day_of_week: string;
    amount: number;
}
  
export interface Order {
    id: number;
    site_id: number;
    day_of_week: string;
    products: Product[];
}

export interface Row {
    default_order_id: number;
    site_id: number;
    day_of_week: string;
    product_id: number;
    product_name: string;
    price: number;
    image: string;
    amount: number;
}
export interface AuthenticatedRequest extends Request {
    user?: User; // You can replace `any` with the specific type of your user object
  }

interface OrderProductInput {
    id: number
    amount: number
}
export interface OrderInput {
    price: number
    payed: boolean
    completed: boolean
    order_date: string
    payment_type: 'cash' | 'payconic'
    people_id: number
    site_id: number
    employee_id: number
    products: [OrderProductInput]
}