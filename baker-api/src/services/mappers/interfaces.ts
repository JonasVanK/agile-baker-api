import { default_orders } from "../../entities/defaultOrdersEntity";
import { employees } from "../../entities/employeesEntity";
import { orders } from "../../entities/ordersEntity";
import { sites } from "../../entities/sitesEntity";
import { DefaultOrder, EmployeeReturnType, Order, Site } from "../../types";

export interface DefaultOrderMapperInterface{
    DefaultOrdersMapper(result: default_orders[]): DefaultOrder[]
    DefaultOrderMapper(defaultOrder: default_orders): DefaultOrder
}
export interface EmployeeMapperInterface{
    employeesMapper(result: employees[]): EmployeeReturnType[]
    employeeMapper(employee: employees): EmployeeReturnType
}
export interface OrderMapperInterface{
    ordersMapper(result: orders[]): Order[]
    orderMapper(order: orders): Order
}
export interface SiteMapperInterface{
    sitesMapper(result:sites[]):Site[]
    siteMapper(result:sites):Site
}