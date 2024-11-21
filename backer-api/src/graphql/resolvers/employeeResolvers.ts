import { query } from '../../database/db';
import { employees } from '../../entities/employeeEntity';
import { people } from '../../entities/peopleEntity';
import AppDataSource from '../../ormconfig';
import { AuthenticatedRequest } from '../../types';
import { hashPassword } from '../../utils/hashPassword';

export const employeeResolvers = {
  Query: {
    getEmployees: async () => {
      try {
        const result = await query('SELECT id, is_admin, image, active, difficulty, first_name, last_name FROM "Bakerij"."employees" e JOIN "Bakerij"."people" p ON e.people_id = p.id');
        if (result.rows.length === 0) {
          throw new Error('NO_EMPLOYEES');
        }
        return result.rows;
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_EMPLOYEES') {
          throw new Error('no employees to fetch');
        }
        throw new Error('Failed to fetch employees');
      }
    },
    getEmployee: async (_parent: unknown, args: { id: number; }) => {
      const { id } = args
      try {
        if (id < 1) {
          throw new Error('INVALID_ID');
        }
        const result = await query('SELECT id, is_admin, image, active, difficulty, first_name, last_name FROM "Bakerij"."employees" e JOIN "Bakerij"."people" p ON e.people_id = p.id WHERE id = $1', [id.toString()]);
        if (result.rows.length === 0) {
          throw new Error('NO_EMPLOYEES');
        }
        return result.rows[0];
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_EMPLOYEES') {
          throw new Error(`There is no employee with id ${id}`);
        }
        if (err instanceof Error && err.message === 'INVALID_ID') {
          throw new Error(`${id} is an invalid id`);
        }
        throw new Error('Failed to fetch employee');
      }
    },
    getActiveEmployees: async () => {
      try {
        const result = await query('SELECT id, is_admin, image, active, difficulty, first_name, last_name FROM "Bakerij"."employees" e JOIN "Bakerij"."people" p ON e.people_id = p.id WHERE active = true');
        if (result.rows.length === 0) {
          throw new Error('NO_EMPLOYEES');
        }
        return result.rows;
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_EMPLOYEES') {
          throw new Error('There are no active employees');
        }
        throw new Error('Failed to fetch employees');
      }
    },
  },
  Mutation: {
    createEmployee: async (_: unknown, { employee }: { employee: { first_name: string, last_name: string, password: string, is_admin: boolean, image: string, active: boolean, difficulty: boolean } }, context: { raw: AuthenticatedRequest }) => {
      try {
        // Controleer of de gebruiker ingelogd is en admin is
        const user = context.raw?.user;  // Zorg ervoor dat context.raw.user bestaat
        if (!user) {
          throw new Error('User is not authenticated');
        }
        if (!user.isAdmin) {
          throw new Error('You do not have permission to create an employee');
        }
        // Controleer of alle vereiste velden aanwezig zijn in de input

        employee.first_name = employee.first_name.trim()
        employee.last_name = employee.last_name.trim()
        employee.password = employee.password.trim()
        if (!employee.first_name || !employee.last_name || !employee.image || typeof employee.is_admin === 'undefined' || typeof employee.active === 'undefined' || typeof employee.difficulty === 'undefined') {
          throw new Error('Missing required fields');
        }

        employee.first_name = employee.first_name.toLowerCase()
        employee.last_name = employee.last_name.toLowerCase()

        const { first_name, last_name } = employee;
        const personRepository = AppDataSource.getRepository(people);
        const existperson = await personRepository.findOneBy({ first_name, last_name })
        const employeeRepository = AppDataSource.getRepository(employees);

        let newEmployee = undefined

        if (existperson === null) {

          const newPerson = personRepository.create({
            first_name,
            last_name,
          });
          await personRepository.save(newPerson);

          employee.password = hashPassword(employee.password, newPerson.id + "_" + newPerson.first_name);
          const { is_admin, image, active, difficulty, password } = employee;
          // Maak een nieuwe employee aan en sla deze op in de database
          newEmployee = employeeRepository.create({
            password,
            is_admin,
            image,
            active,
            difficulty,
            person: newPerson
          });


        } else {
          
          const existEmployee = await employeeRepository.findOneBy({people_id: existperson.id})
          if(existEmployee !== null)
            throw new Error('Already employee')
          employee.password = hashPassword(employee.password, existperson.id + "_" + existperson.first_name);
          const { is_admin, image, active, difficulty, password } = employee;
          // Maak een nieuwe employee aan en sla deze op in de database
          newEmployee = employeeRepository.create({
            password,
            is_admin,
            image,
            active,
            difficulty,
            person: existperson
          });
        }

        const createdEmployee = await employeeRepository.save(newEmployee);
        console.log(createdEmployee)
        // Retourneer de nieuw aangemaakte werknemer
        return {
          id: createdEmployee.people_id, // Zorg dat id correct is gemapt
          first_name: createdEmployee.person.first_name,
          last_name: createdEmployee.person.last_name,
          is_admin: createdEmployee.is_admin,
          image: createdEmployee.image,
          active: createdEmployee.active,
          difficulty: createdEmployee.difficulty,
        };;
      } catch (err) {
        // Foutafhandeling en specifieke foutberichten
        if (err instanceof Error) {
          if (err.message === 'User is not authenticated') {
            throw new Error('Failed to create employee, user is not authenticated');
          }
          if (err.message === 'You do not have permission to create an employee') {
            throw new Error('Failed to create employee, admin permission required');
          }
          if (err.message === 'Missing required fields') {
            throw new Error('Failed to create employee, missing required fields');
          }
          if(err.message === 'Already employee'){
            throw new Error('Failed to create employee, person already employee')
          }
        }

        // Algemene foutmelding voor onverwachte fouten
        throw new Error('Failed to create employee, unexpected error occurred');
      }
    },
  }
};