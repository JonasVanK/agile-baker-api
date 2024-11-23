import { query } from '../../database/db';
import { products } from '../../entities/productsEntity';
import AppDataSource from '../../ormconfig';
import { AuthenticatedRequest } from '../../types';



export const productResolvers = {
  Query: {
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
        const dayOfWeeks = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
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
          throw new Error(`${day_of_week} is an invalid day of week`);
        }
        throw new Error('Failed to fetch products');
      }
    },
    getProduct: async (_parent: unknown, args: { id: number; }) => {
      const { id } = args
      try {
        if (id < 1) {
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
          throw new Error(`${id} is an invalid id`);
        }
        throw new Error('Failed to fetch product');
      }
    },
  },
  Mutation: {
    createProduct: async (_: unknown, { product }: { product: { product_name: string; price: number; image: string; day_of_week: "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday" } }
      , context: { raw: AuthenticatedRequest }) => {
      try {
        if (context.raw && context.raw.user) {
          const user = context.raw.user;
          if (!user.isAdmin)
            throw new Error('NO_ADMIN')
        }

        const productRepository = AppDataSource.getRepository(products);
        const validDays = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
        if (!validDays.includes(product.day_of_week)) {
          throw new Error("INVALID_DAY_OF_WEEK");
        }
        const newProduct = productRepository.create({
          product_name: product.product_name,
          price: product.price,
          image: product.image,
          day_of_week: product.day_of_week,
        });
        return productRepository.save(newProduct);
      } catch (err) {
        if (err instanceof Error && err.message === 'INVALID_DAY_OF_WEEK')
          throw new Error('Failed to create product, Invalid day of week');
        else if (err instanceof Error && err.message === 'NO_ADMIN')
          throw new Error('Failed to create product, you need to be admin or higher');
      }
    },
  },
};