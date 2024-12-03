import { employeeAccess } from "../../services/dependencyInjectionService";
import { AuthenticatedRequest, EmployeeInput, ID } from "../../types";
import {
  CheckNumericField,
  UserIsAdmin,
  ValidateEmployeeInput,
} from "../../utils/validator";

export const employeeResolvers = {
  Query: {
    getEmployees: async () => {
      try {
        const employees = await employeeAccess.employees();

        if (!employees || employees.length === 0) {
          throw new Error("Failed to fetch employees, no employees to fetch");
        }

        return employees;
      } catch (err) {
        if (err instanceof Error && !err.message.includes("Database")) {
          throw new Error(err.message);
        }
        throw new Error("Failed to fetch employees, unexpected error occurred");
      }
    },
    getEmployee: async (_parent: unknown, { id }: ID) => {
      try {
        if (CheckNumericField(id, false, false, false).length > 0) {
          throw new Error(`Failed to fetch employee, ${id} is an invalid id`);
        }

        const employee = await employeeAccess.employeeById(id);
        if (!employee) {
          throw new Error(
            `Failed to fetch employee, no employee with id ${id} exists`
          );
        }

        return employee;
      } catch (err) {
        if (err instanceof Error && !err.message.includes("Database")) {
          throw new Error(err.message);
        }
        throw new Error("Failed to fetch employee, unexpected error occurred");
      }
    },
    getActiveEmployees: async () => {
      try {
        const activeEmployees = await employeeAccess.activeEmployee()
        if (!activeEmployees || activeEmployees.length === 0) {
          throw new Error("Failed to fetch employees, no active employees");
        }
        return activeEmployees;
      } catch (err) {
        if (err instanceof Error && !err.message.includes("Database")) {
          throw new Error(err.message);
        }
        throw new Error("Failed to fetch employees, unexpected error occurred");
      }
    },
  },
  Mutation: {
    createEmployee: async (
      _: unknown,
      { employee }: { employee: EmployeeInput },
      context: { raw: AuthenticatedRequest }
    ) => {
      try {
        const user = context.raw.user;

        try {
          UserIsAdmin(user);
        } catch (err) {
          if (err instanceof Error) {
            throw new Error(`Failed to create employee, ${err.message}`);
          }
        }
        ValidateEmployeeInput(employee);

        return await employeeAccess.createEmployee(employee)
        
      } catch (err) {
        if (err instanceof Error && !err.message.includes("Database")) {
          throw new Error(err.message);
        }
        throw new Error("Failed to create employee, unexpected error occurred");
      }
    },
  },
};
