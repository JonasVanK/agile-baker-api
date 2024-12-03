import { employees } from "../../entities/employeesEntity";
import { EmployeeReturnType } from "../../types/index";
import { EmployeeMapperInterface } from "./interfaces";

export class EmployeeMapperImplementation implements EmployeeMapperInterface {
    employeesMapper(result: employees[]): EmployeeReturnType[] {
        return result.map((employee) => this.employeeMapper(employee));
    }
    employeeMapper(employee: employees): EmployeeReturnType {
        const mappedEmployee = {
            id: employee.people_id,
            is_admin: employee.is_admin,
            image: employee.image,
            active: employee.active,
            difficulty: employee.difficulty,
            first_name: employee.person.first_name,
            last_name: employee.person.last_name,
          };
        return mappedEmployee
    }
  
}
