import { query } from '../../database/db';
import { products } from '../../entities/productsEntity';
import AppDataSource from '../../ormconfig';
import { AuthenticatedRequest } from '../../types';

export const productResolvers = {
  Query: {
    getProducts: async () => {
      try {
        const result = await query('SELECT * FROM "Baker"."products"');

        if (result.rows.length === 0) {
          throw new Error('NO_PRODUCTS');
        }

        return result.rows;
      } catch (err) {
        if (err instanceof Error && err.message === 'NO_PRODUCTS') {
          throw new Error('Failed to fetch products, no products to fetch');
        }
        throw new Error('Failed to fetch products, unexpected error occurred');
      }
    },
    getProductsByDayOfWeek: async (_parent: unknown, args: { day_of_week: string; }) => {
      const { day_of_week } = args;
      try {
        const dayOfWeeks = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']

        if (!dayOfWeeks.includes(day_of_week)) {
          throw new Error('INVALID_DAY');
        }

        const result = await query('SELECT * FROM "Baker"."products" WHERE day_of_week = $1', [day_of_week]);

        if (result.rows.length === 0) {
          throw new Error('NO_PRODUCTS');
        }

        return result.rows;
      } catch (err) {
        if (err instanceof Error) {
          if (err.message === 'NO_PRODUCTS') {
            throw new Error('Failed to fetch products, no products to fetch');
          }
          if (err.message === 'INVALID_DAY') {
            throw new Error(`Failed to fetch products, ${day_of_week} is an invalid day of week`);
          }
        }
        throw new Error('Failed to fetch products, unexpected error occurred');
      }
    },
    getProduct: async (_parent: unknown, args: { id: number; }) => {
      const { id } = args
      try {
        if (id < 1) {
          throw new Error('INVALID_ID');
        }

        const result = await query('SELECT * FROM "Baker"."products" WHERE id = $1', [id.toString()]);

        if (result.rows.length === 0) {
          throw new Error('NO_PRODUCT');
        }

        return result.rows[0];
      } catch (err) {
        if (err instanceof Error) {
          if (err.message === 'NO_PRODUCT') {
            throw new Error(`Failed to fetch product, no product with id ${id} exists`);
          }
          if (err.message === 'INVALID_ID') {
            throw new Error(`Failed to fetch product, ${id} is an invalid id`);
          }
        }
        throw new Error('Failed to fetch product, unexpected error occurred');
      }
    },
  },
  Mutation: {
    createProduct: async (_: unknown, { product }: { product: { product_name: string; price: number; image: string; day_of_week: "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday" } }
      , context: { raw: AuthenticatedRequest }) => {
      try {
        const user = context.raw.user;

        if (!user) {
          throw new Error('NOT_AUTHENTICATED');
        }
        if (!user.is_admin) {
          throw new Error('NO_PERMISSION');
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
        if (err instanceof Error) {
          if (err.message === 'INVALID_DAY_OF_WEEK') {
            throw new Error('Failed to create product, invalid day of week');
          }
          if (err.message === 'NOT_AUTHENTICATED') {
            throw new Error('Failed to create product, user is not authenticated');
          }
          if (err.message === 'NO_PERMISSION') {
            throw new Error('Failed to create product, admin permissions required');
          }
        }
        throw new Error('Failed to create product, unexpected error occurred');
      }
    },
  },
};