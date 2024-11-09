import { query } from '../../database/db';

export const siteResolvers = {
  Query:{
    getSites: async () => {
      try {
        const result = await query('SELECT * FROM "Bakerij"."sites"');
        if (result.rows.length === 0) {
          throw new Error('NO_SITES');
        }
        return result.rows;
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_SITES') {
          throw new Error('no sites to fetch');
        }
        throw new Error('Failed to fetch sites');
      }
    },
  }
};