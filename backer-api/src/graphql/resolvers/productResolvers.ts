import { query } from '../../database/db';
import { ProductInput } from '../../types';
import { products } from '../../entities/productEntity';
import { getRepository } from 'typeorm';



export const productResolvers = {
  Query:{
    getProducts: async () => {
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
    getProductsByDayOfWeek: async (_parent: unknown, args: { day_of_week: string; }) => {
      const { day_of_week } = args;
      try {
        const dayOfWeeks = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday']
        if (!dayOfWeeks.includes(day_of_week)) {
          throw new Error('INVALID_DAY');
        }
        const result = await query('SELECT * FROM "Bakerij"."products" WHERE day_of_week = $1', [day_of_week]);
        if (result.rows.length === 0) {
          throw new Error('NO_PRODUCTS');
        }
        return result.rows;
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_PRODUCTS') {
          throw new Error('no products to fetch');
        }
        if (err instanceof Error && err.message === 'INVALID_DAY') {
          throw new Error(`${day_of_week  } is an invalid day of week`);
        }
        throw new Error('Failed to fetch products');
      }
    },
    getProduct: async (_parent: unknown, args: { id: number; }) => {
      const {id} = args
      try {
        if (id<1) {
          throw new Error('INVALID_ID');
        }
        const result = await query('SELECT * FROM "Bakerij"."products" WHERE id = $1', [id.toString()]);
        if (result.rows.length === 0) {
          throw new Error('NO_PRODUCTS');
        }
        return result.rows[0];
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_PRODUCTS') {
          throw new Error('no product to fetch');
        }
        if (err instanceof Error && err.message === 'INVALID_ID') {
          throw new Error(`${id  } is an invalid id`);
        }
        throw new Error('Failed to fetch product');
      }
    },
  },
  Mutation: {
    createProduct: async (_: unknown, args: { product: ProductInput }) => {
      const productRepository = getRepository(products);
      const newProduct = productRepository.create({
        product_name: args.product.product_name,
        price: args.product.price,
        image: args.product.image,
        day_of_week: args.product.day_of_week,
      } as Partial<products>);
      return productRepository.save(newProduct);
    },
},
};