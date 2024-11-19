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
    getSite: async (_parent: unknown, args: { id: number; }) => {
      const {id} = args
      try {
        if (id<1) {
          throw new Error('INVALID_ID');
        }
        const result = await query('SELECT * FROM "Bakerij"."sites" WHERE id = $1', [id.toString()]);
        if (result.rows.length === 0) {
          throw new Error('NO_SITES');
        }
        return result.rows[0];
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_SITES') {
          throw new Error('no site to fetch');
        }
        if (err instanceof Error && err.message === 'INVALID_ID') {
          throw new Error(`${id  } is an invalid id`);
        }
        throw new Error('Failed to fetch site');
      }
    },
  }
};