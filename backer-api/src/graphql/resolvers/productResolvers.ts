import { query } from '../../database/db';

export const productResolvers = {
  Query:{
    products: async () => {
      try {
        const result = await query('SELECT * FROM "Bakerij"."products"');
        if (result.rows.length === 0) {
          throw new Error('NO_PRODUCTS');
        }
        return result.rows;
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_PRODUCTS') {
          throw new Error('no products to fetch');
        }
        throw new Error('Failed to fetch products');
      }
    },
  }
};