import { Request } from 'express';
import { productAccess } from '../../services/dependencyInjectionService';
import { getUserFromHeader } from '../../services/JwtHandler';
import { AuthenticatedRequest, ID, ProductInput, UpdateProductInput, WeekDay } from '../../types';
import { databaseErrorResolver } from '../../utils/errorGenerator';
import { CheckDayOfWeek, CheckNumericField, UserIsAdmin, ValidateProductInput,ValidateProductUpdate } from '../../utils/validator';

export const productResolvers = {
  Query: {
    getProducts: async () => {
      try {
        return productAccess.products()
      } catch (err) {
        databaseErrorResolver(err, 'Failed to fetch products, unexpected error occurred')
      }
    },
    getProductsByDayOfWeek: async (_parent: unknown, { day_of_week }: { day_of_week: WeekDay }) => {
      try {
        try {
          CheckDayOfWeek(day_of_week.toString())
        } catch (err) {
          databaseErrorResolver(err, 'Failed to fetch products, unexpected error occurred')
        }


        return productAccess.productsByDayOfWeek(day_of_week.toString())
      } catch (err) {
        databaseErrorResolver(err, 'Failed to fetch products, unexpected error occurred')
      }
    },
    getProduct: async (_parent: unknown, { id }: ID) => {
      try {
        if (CheckNumericField(id, false, false, false).length > 0) {
          throw new Error(`Failed to fetch product, ${id} is an invalid id`);
        }
        return productAccess.productById(id)
      } catch (err) {
        databaseErrorResolver(err, 'Failed to fetch product, unexpected error occurred')
      }
    },
  },
  Mutation: {
    createProduct: async (_: unknown, { product }: { product: ProductInput }
      , context: Request ) => {
      try {
        const user = getUserFromHeader(context)
        try {
          if (user) {
            UserIsAdmin(user)
          } else {
            throw new Error(`user is not authenticated`)
          }
        } catch (err) {
          if (err instanceof Error) {
            throw new Error(
              `Failed to create product, ${err.message}`
            );
          }
        }
        ValidateProductInput(product, 'create')
        return productAccess.createProducts(product)
      } catch (err) {
        databaseErrorResolver(err, 'Failed to create product, unexpected error occurred')
      }
    },
    updateProduct: async (_: unknown, { product }: { product: UpdateProductInput }, context: { raw: AuthenticatedRequest }) => {
      try {
        const user = context.raw.user;
        try {
          UserIsAdmin(user); // Controleer of de gebruiker een admin is
        } catch (err) {
          if (err instanceof Error) {
            throw new Error(
              `Failed to update product, ${err.message}`
            );
          }
        }
        ValidateProductUpdate(product as ProductInput, 'update');
        return productAccess.updateProduct(product.id, product);
      } catch (err) {
        databaseErrorResolver(err, 'Failed to update product, unexpected error occurred');
      }
    },
    deleteProduct: async (_: unknown, {id}: {id: number}
      , context: {raw: AuthenticatedRequest}) => {
        try {
          const user = context.raw.user;
          try{
            UserIsAdmin(user)
          } catch(err){
            if (err instanceof Error) {
              throw new Error(
                `Failed to delete product, ${err.message}`
              );
            }
          }
          return await productAccess.deleteProduct(id);
          } catch (err) {
            databaseErrorResolver(err, 'Failed to delete product, unexpected error occurred')
          }
        }
      }
  };