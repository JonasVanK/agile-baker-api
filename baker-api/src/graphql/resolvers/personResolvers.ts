import { query } from '../../database/db';

export const personResolvers = {
  Query:{
    getPeople: async () => {
      try {
        const result = await query('SELECT * FROM "Baker"."people"');

        if (result.rows.length === 0) {
          throw new Error('NO_PEOPLE');
        }

        return result.rows;
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_PEOPLE') {
          throw new Error('Failed to fetch people, no people to fetch');
        }
        throw new Error('Failed to fetch people, unexpected error occurred');
      }
    },
  }
};