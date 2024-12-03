import { products } from '../../entities/productsEntity';
import AppDataSource from '../../ormconfig';
import { AuthenticatedRequest, ID, ProductInput } from '../../types';
import { CheckDayOfWeek, CheckNumericField, UserIsAdmin, ValidateProductInput } from '../../utils/validator';

export const productResolvers = {
  Query: {
    getProducts: async () => {
      try {
        const productRepository = AppDataSource.getRepository(products)
        const result = await productRepository.find();
        if (result.length === 0) {
          throw new Error('Failed to fetch products, no products to fetch');
        }

        return result;
      } catch (err) {
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
        }
        throw new Error('Failed to fetch products, unexpected error occurred');
      }
    },
    getProductsByDayOfWeek: async (_parent: unknown, { day_of_week }: { day_of_week: "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday" }) => {
      try {
        try{
          CheckDayOfWeek(day_of_week)
        } catch(err){
          if (err instanceof Error) {
            throw new Error(`Failed to fetch products, ${err.message}`)
          }
        }
        

        const productRepository = AppDataSource.getRepository(products)
        const result = await productRepository.find({where:{day_of_week}});

        if (result.length === 0) {
          throw new Error('Failed to fetch products, no products to fetch');
        }

        return result;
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

        const productRepository = AppDataSource.getRepository(products)
        const result = await productRepository.findOne({where:{id}});

        if (!result) {
          throw new Error(`Failed to fetch product, no product with id ${id} exists`);
        }

        return result;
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
        const productRepository = AppDataSource.getRepository(products);
        
        const newProduct = productRepository.create({
          product_name: product.product_name,
          price: product.price,
          image: product.image,
          day_of_week: product.day_of_week,
        });

        return productRepository.save(newProduct);
      } catch (err) {
        if (err instanceof Error && !err.message.includes('Database')) {
          throw new Error(err.message)
        }
        throw new Error('Failed to create product, unexpected error occurred');
      }
    },
  },
};