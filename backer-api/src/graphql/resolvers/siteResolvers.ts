import { query } from '../../database/db';

export const siteResolvers = {
  Query:{
    getSites: async () => {
      try {
        const result = await query('SELECT * FROM "Bakerij"."sites"');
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