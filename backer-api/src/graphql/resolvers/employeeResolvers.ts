import { query } from '../../database/db';

export const employeeResolvers = {
  Query:{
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
        if (id<1) {
          throw new Error('INVALID_ID');
        }
        const result = await query('SELECT id, is_admin, image, active, difficulty, first_name, last_name FROM "Bakerij"."employees" e JOIN "Bakerij"."people" p ON e.people_id = p.id WHERE id = $1', [id.toString()]);
        if (result.rows.length === 0) {
          throw new Error('NO_EMPLOYEES');
        }
        return result.rows[0];
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_EMPLOYEES') {
          throw new Error(`There is no employee with id ${  id}`);
        }
        if (err instanceof Error && err.message === 'INVALID_ID') {
          throw new Error(`${id  } is an invalid id`);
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
  }
};