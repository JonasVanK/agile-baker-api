import { productAccess } from '../../services/dependencyInjectionService';
import { AuthenticatedRequest, ID, ProductInput, WeekDay } from '../../types';
import { CheckDayOfWeek, CheckNumericField, UserIsAdmin, ValidateProductInput } from '../../utils/validator';

export const productResolvers = {
  Query: {
    getProducts: async () => {
      try {
        return productAccess.products()
      } catch (err) {
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
        }
        throw new Error('Failed to fetch products, unexpected error occurred');
      }
    },
    getProductsByDayOfWeek: async (_parent: unknown, { day_of_week }: { day_of_week: WeekDay }) => {
      try {
        try{
          CheckDayOfWeek(day_of_week.toString())
        } catch(err){
          if (err instanceof Error) {
            throw new Error(`Failed to fetch products, ${err.message}`)
          }
        }
        

        return productAccess.productsByDayOfWeek(day_of_week.toString())
      } catch (err) {
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
        }
        throw new Error('Failed to fetch products, unexpected error occurred');
      }
    },
    getProduct: async (_parent: unknown, { id }: ID) => {
      try {
        if (CheckNumericField(id,false,false, false).length > 0) {
          throw new Error(`Failed to fetch product, ${id} is an invalid id`);
        }

        return productAccess.productById(id)
      } catch (err) {
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
        }
        throw new Error('Failed to fetch product, unexpected error occurred');
      }
    },
  },
  Mutation: {
    createProduct: async (_: unknown, { product }: { product: ProductInput }
      , context: { raw: AuthenticatedRequest }) => {
      try {
        const user = context.raw.user;
        try {
          UserIsAdmin(user)
        } catch(err){
          if (err instanceof Error) {
            throw new Error(
              `Failed to create product, ${err.message}`
            );
          }
        }
        ValidateProductInput(product)
        return productAccess.createProducts(product)
      } catch (err) {
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
        }
        throw new Error('Failed to create product, unexpected error occurred');
      }
    },
  },
};