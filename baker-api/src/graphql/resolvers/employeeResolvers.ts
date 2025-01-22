import { Request, RequestHandler } from "express";
import { employeeAccess } from "../../services/dependencyInjectionService";
import { getUserFromHeader } from "../../services/JwtHandler";
import { EmployeeInput, EmployeeUpdate, ID } from "../../types";
import { databaseErrorResolver } from "../../utils/errorGenerator";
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
        databaseErrorResolver(err, 'Failed to fetch employees, unexpected error occurred')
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
        databaseErrorResolver(err, 'Failed to fetch employee, unexpected error occurred')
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
        databaseErrorResolver(err, 'Failed to fetch employees, unexpected error occurred')
      }
    },
  },
  Mutation: {
    createEmployee: async (
      _: unknown,
      { employee }: { employee: EmployeeInput },
      context: Request
    ) => {
      try {
        const user = getUserFromHeader(context)
        try {
          if (user) {
            UserIsAdmin(user);
          } else {
            throw new Error(`user is not authenticated`)
          }
        } catch (err) {
          if (err instanceof Error) {
            throw new Error(`Failed to create employee, ${err.message}`);
          }
        }
        ValidateEmployeeInput(employee);

        return await employeeAccess.createEmployee(employee)

      } catch (err) {
        databaseErrorResolver(err, 'Failed to create employee, unexpected error occurred')
      }
    },
    deleteEmployee: async (
      _: unknown,
      { id }: ID,
      context: RequestHandler
    ) => {
      try {
        const user = getUserFromHeader(context)
        if (user) {
          UserIsAdmin(user);
        } else {
          throw new Error(`user is not authenticated`)
        }
        
        if (CheckNumericField(id, false, false, false).length > 0) {
          throw new Error(`Failed to delete employee, ${id} is an invalid ID`);
        }

        return await employeeAccess.deleteEmployee(id);

      } catch (err) {
        databaseErrorResolver(err, "Failed to delete employee");
      }
    },

    updateEmployee: async (
      _: unknown,
      { employee }: { employee: EmployeeUpdate },
      context: Request
    ) => {
      try {
        const user = getUserFromHeader(context)

        try {
          if (user) {
            UserIsAdmin(user);
          } else {
            throw new Error(`user is not authenticated`)
          }
         
        } catch (err) {
          if (err instanceof Error) {
            throw new Error(`Failed to create employee, ${err.message}`);
          }
        }
        return await employeeAccess.updateEmployee(employee)

      } catch (err) {
        databaseErrorResolver(err, 'Failed to update employee, unexpected error occurred')
      }
    }
  },
};
