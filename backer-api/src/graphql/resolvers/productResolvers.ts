import { query } from '../../database/db';

export const productResolvers = {
  Query:{
    people: async () => {
      try {
        const result = await query('SELECT * FROM "Bakerij"."people"');
        return result.rows;
      } catch (err) {
        throw new Error('Failed to fetch people');
      }
    },
  }
};