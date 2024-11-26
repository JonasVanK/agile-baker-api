import { query } from '../../database/db';
import { employees } from '../../entities/employeesEntity';
import { people } from '../../entities/peopleEntity';
import AppDataSource from '../../ormconfig';
import { AuthenticatedRequest } from '../../types';
import { hashPassword } from '../../utils/hashPassword';

export const employeeResolvers = {
  Query: {
    getEmployees: async () => {
      try {
        const result = await query('SELECT id, is_admin, image, active, difficulty, first_name, last_name FROM "Baker"."employees" e JOIN "Baker"."people" p ON e.people_id = p.id');

        if (result.rows.length === 0) {
          throw new Error('NO_EMPLOYEES');
        }

        return result.rows;
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_EMPLOYEES') {
          throw new Error('Failed to fetch employees, no employees to fetch');
        }
        throw new Error('Failed to fetch employees, unexpected error occurred');
      }
    },
    getEmployee: async (_parent: unknown, args: { id: number; }) => {
      const { id } = args
      try {
        if (id < 1) {
          throw new Error('INVALID_ID');
        }

        const result = await query('SELECT id, is_admin, image, active, difficulty, first_name, last_name FROM "Baker"."employees" e JOIN "Baker"."people" p ON e.people_id = p.id WHERE id = $1', [id.toString()]);

        if (result.rows.length === 0) {
          throw new Error('NO_EMPLOYEES');
        }

        return result.rows[0];
      } catch (err) {
        if (err instanceof Error) {
          if (err.message === 'NO_EMPLOYEES') {
            throw new Error(`Failed to fetch employee, no employee with id ${id} exists`);
          }
          if (err.message === 'INVALID_ID') {
            throw new Error(`Failed to fetch employee, ${id} is an invalid id`);
          }
        }
        throw new Error('Failed to fetch employee, unexpected error occurred');
      }
    },
    getActiveEmployees: async () => {
      try {
        const result = await query('SELECT id, is_admin, image, active, difficulty, first_name, last_name FROM "Baker"."employees" e JOIN "Baker"."people" p ON e.people_id = p.id WHERE active = true');
        
        if (result.rows.length === 0) {
          throw new Error('NO_EMPLOYEES');
        }

        return result.rows;
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_EMPLOYEES') {
          throw new Error('Failed to fetch employees, no active employees');
        }
        throw new Error('Failed to fetch employees, unexpected error occurred');
      }
    },
  },
  Mutation: {
    createEmployee: async (_: unknown, { employee }: { employee: { first_name: string, last_name: string, password: string, is_admin: boolean, image: string, active: boolean, difficulty: boolean } }, context: { raw: AuthenticatedRequest }) => {
      try {
        const user = context.raw.user; 

        if (!user) {
          throw new Error('NOT_AUTHENTICATED');
        }
        if (!user.is_admin) {
          throw new Error('NO_PERMISSION');
        }
        
        employee.first_name = employee.first_name.trim()
        employee.last_name = employee.last_name.trim()
        employee.password = employee.password.trim()

        if (!employee.first_name || !employee.last_name || !employee.image || typeof employee.is_admin === 'undefined' || typeof employee.active === 'undefined' || typeof employee.difficulty === 'undefined') {
          throw new Error('MISSING_FIELDS');
        }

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
            throw new Error('EXISTS')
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
        if (err instanceof Error) {
          if (err.message === 'NOT_AUTHENTICATED') {
            throw new Error('Failed to create employee, user is not authenticated');
          }
          if (err.message === 'NO_PERMISSION') {
            throw new Error('Failed to create employee, admin permissions required');
          }
          if (err.message === 'MISSING_FIELDS') {
            throw new Error('Failed to create employee, missing required fields');
          }
          if (err.message === 'EXISTS') {
            throw new Error('Failed to create employee, person already is an employee')
          }
        }
        throw new Error('Failed to create employee, unexpected error occurred');
      }
    },
  }
};