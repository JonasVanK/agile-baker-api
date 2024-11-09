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
  }
};