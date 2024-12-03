import { employees } from '../../entities/employeesEntity';
import { people } from '../../entities/peopleEntity';
import AppDataSource from '../../ormconfig';
import { AuthenticatedRequest, EmployeeInput, ID } from '../../types';
import { hashPassword } from '../../utils/hashPassword';
import { CheckNumericField, UserIsAdmin, ValidateEmployeeInput } from '../../utils/validator';

export const employeeResolvers = {
  Query: {
    getEmployees: async () => {
      try {
        const employeeRepository = AppDataSource.getRepository(employees)
        const result = await employeeRepository.find({
          relations: {
            person: true,
          },
          select: {
            people_id: true,
            is_admin: true,
            image: true,
            active: true,
            difficulty: true,
            person: {
              first_name: true,
              last_name: true,
            },
          },
        });

        if (result.length === 0) {
          throw new Error('Failed to fetch employees, no employees to fetch');
        }
        const mappedEmployees = result.map((employee) => {
          return {
            id: employee.people_id,
            is_admin: employee.is_admin,
            image: employee.image,
            active: employee.active,
            difficulty: employee.difficulty,
            first_name: employee.person.first_name, // Haal de first_name uit de nested `person`-object
            last_name: employee.person.last_name,  // Haal de last_name uit de nested `person`-object
          };
        });

        return mappedEmployees;
      } catch (err) {
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message);
        }
        throw new Error('Failed to fetch employees, unexpected error occurred');
      }
    },
    getEmployee: async (_parent: unknown, { id }: ID) => {
      try {
        if (CheckNumericField(id, false, false, false).length > 0) {
          throw new Error(`Failed to fetch employee, ${id} is an invalid id`);
        }

        const employeeRepository = AppDataSource.getRepository(employees)
        const result = await employeeRepository.findOne({
          relations: {
            person: true,
          },
          where: { people_id: id },
          select: {
            people_id: true,
            is_admin: true,
            image: true,
            active: true,
            difficulty: true,
            person: {
              first_name: true,
              last_name: true,
            },
          },
        });
        if (!result) {
          throw new Error(`Failed to fetch employee, no employee with id ${id} exists`);
        }

        const mappedEmployee = {
          id: result.people_id,
          is_admin: result.is_admin,
          image: result.image,
          active: result.active,
          difficulty: result.difficulty,
          first_name: result.person.first_name,
          last_name: result.person.last_name,
        };


        return mappedEmployee;
      } catch (err) {
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
        }
        throw new Error('Failed to fetch employee, unexpected error occurred');
      }
    },
    getActiveEmployees: async () => {
      try {
        const employeeRepository = AppDataSource.getRepository(employees)
        const result = await employeeRepository.find({
          relations: {
            person: true,
          },
          where: { active: true },
          select: {
            people_id: true,
            is_admin: true,
            image: true,
            active: true,
            difficulty: true,
            person: {
              first_name: true,
              last_name: true,
            },
          },
        });
        if (result.length === 0) {
          throw new Error('Failed to fetch employees, no active employees');
        }
        const mappedEmployees = result.map((employee) => {
          return {
            id: employee.people_id,
            is_admin: employee.is_admin,
            image: employee.image,
            active: employee.active,
            difficulty: employee.difficulty,
            first_name: employee.person.first_name, // Haal de first_name uit de nested `person`-object
            last_name: employee.person.last_name,  // Haal de last_name uit de nested `person`-object
          };
        });
        return mappedEmployees;
      } catch (err) {
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
        }
        throw new Error('Failed to fetch employees, unexpected error occurred');
      }
    },
  },
  Mutation: {
    createEmployee: async (_: unknown, { employee }: { employee: EmployeeInput }
      , context: { raw: AuthenticatedRequest }) => {
      try {
        const user = context.raw.user;

        try {
          UserIsAdmin(user)
        } catch (err) {
          if (err instanceof Error) {
            throw new Error(
              `Failed to create employee, ${err.message}`
            );
          }
        }
        ValidateEmployeeInput(employee)

        employee.first_name = employee.first_name.toLowerCase()
        employee.last_name = employee.last_name.toLowerCase()

        const { first_name, last_name } = employee;
        const personRepository = AppDataSource.getRepository(people);
        let existPerson = await personRepository.findOneBy({ first_name, last_name })
        const employeeRepository = AppDataSource.getRepository(employees);
        if (existPerson === null) {
          existPerson = personRepository.create({
            first_name,
            last_name,
          });
          await personRepository.save(existPerson);
        } else {
          const existEmployee = await employeeRepository.findOneBy({ people_id: existPerson.id })
          if (existEmployee !== null)
            throw new Error('Failed to create employee, person already is an employee')
        }

        employee.password = hashPassword(employee.password, existPerson.id + "_" + existPerson.first_name);
        const { is_admin, image, active, difficulty, password } = employee;
        const newEmployee = employeeRepository.create({
          password,
          is_admin,
          image,
          active,
          difficulty,
          person: existPerson
        });

        const createdEmployee = await employeeRepository.save(newEmployee);

        return {
          id: createdEmployee.people_id,
          first_name: createdEmployee.person.first_name,
          last_name: createdEmployee.person.last_name,
          is_admin: createdEmployee.is_admin,
          image: createdEmployee.image,
          active: createdEmployee.active,
          difficulty: createdEmployee.difficulty,
        };
      } catch (err) {
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
        }
        throw new Error('Failed to create employee, unexpected error occurred');
      }
    },
  }
};