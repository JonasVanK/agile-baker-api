import { query } from '../../database/db';

export const productResolvers = {
  Query:{
    products: async () => {
      try {
        const result = await query('SELECT * FROM "Bakerij"."products"');
        return result.rows;
      } catch (err) {
        throw new Error('Failed to fetch products');
      }
    },
  }
};