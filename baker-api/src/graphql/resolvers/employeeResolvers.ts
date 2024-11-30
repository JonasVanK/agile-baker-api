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
          throw new Error('Failed to fetch employees, no employees to fetch');
        }

        return result.rows;
      } catch (err) {
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message);
        }
        throw new Error('Failed to fetch employees, unexpected error occurred');
      }
    },
    getEmployee: async (_parent: unknown, args: { id: number; }) => {
      const { id } = args
      try {
        if (id < 1) {
          throw new Error(`Failed to fetch employee, ${id} is an invalid id`);
        }

        const result = await query('SELECT id, is_admin, image, active, difficulty, first_name, last_name FROM "Baker"."employees" e JOIN "Baker"."people" p ON e.people_id = p.id WHERE id = $1', [id.toString()]);

        if (result.rows.length === 0) {
          throw new Error(`Failed to fetch employee, no employee with id ${id} exists`);
        }

        return result.rows[0];
      } catch (err) {
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
        }
        throw new Error('Failed to fetch employee, unexpected error occurred');
      }
    },
    getActiveEmployees: async () => {
      try {
        const result = await query('SELECT id, is_admin, image, active, difficulty, first_name, last_name FROM "Baker"."employees" e JOIN "Baker"."people" p ON e.people_id = p.id WHERE active = true');

        if (result.rows.length === 0) {
          throw new Error('Failed to fetch employees, no active employees');
        }

        return result.rows;
      } catch (err) {
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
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
          throw new Error('Failed to create employee, user is not authenticated');
        }
        if (!user.is_admin) {
          throw new Error('Failed to create employee, admin permissions required');
        }

        employee.first_name = employee.first_name.trim()
        employee.last_name = employee.last_name.trim()
        employee.password = employee.password.trim()

        if (!employee.first_name || !employee.last_name || !employee.image || typeof employee.is_admin === 'undefined' || typeof employee.active === 'undefined' || typeof employee.difficulty === 'undefined') {
          throw new Error('Failed to create employee, missing required fields');
        }

        employee.first_name = employee.first_name.toLowerCase()
        employee.last_name = employee.last_name.toLowerCase()

        const { first_name, last_name } = employee;
        const personRepository = AppDataSource.getRepository(people);
        let existPerson = await personRepository.findOneBy({ first_name, last_name })
        const employeeRepository = AppDataSource.getRepository(employees);
console.log('shit')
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