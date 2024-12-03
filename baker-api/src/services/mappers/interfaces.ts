import { default_orders } from "../../entities/defaultOrdersEntity";
import { employees } from "../../entities/employeesEntity";
import { DefaultOrder, EmployeeReturnType } from "../../types";

export interface DefaultOrderMapperInterface{
    DefaultOrdersMapper(result: default_orders[]): DefaultOrder[]
    DefaultOrderMapper(defaultOrder: default_orders): DefaultOrder
}
export interface EmployeeMapperInterface{
    employeesMapper(result: employees[]): EmployeeReturnType[]
    employeeMapper(employee: employees): EmployeeReturnType
}