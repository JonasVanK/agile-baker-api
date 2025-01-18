import { EntityManager, Repository } from "typeorm";
import { products } from "../entities/productsEntity";
import { ProductInput, WeekDay } from "../types";
import { ProductAccessInterface } from "./interfaces"
import { orderHasProductAccess, defaultOrderHasProductsAccess } from "../services/dependencyInjectionService";

export class ProductAccessImplementation implements ProductAccessInterface {
    private productRepository: Repository<products>;
    private manager: EntityManager;
    constructor(productRepository: Repository<products>, manager: EntityManager) {
      this.productRepository = productRepository;
      this.manager = manager
    }
    createProducts = async(product: ProductInput): Promise<products | null> => {
        const newProduct = this.productRepository.create({
            product_name: product.product_name,
            price: product.price,
            image: product.image,
            day_of_week: product.day_of_week.toString(),
          });
          return this.productRepository.save(newProduct);
    }
    productById = async(id: number): Promise<products | null> => {
        const result = await this.productRepository.findOne({where:{id}});

    if (!result) {
      throw new Error(`Failed to fetch product, no product with id ${id} exists`);
    }

    return result;
  }
  products = async (): Promise<products[] | undefined> => {
    const result = await this.productRepository.find();
    if (result.length === 0) {
      throw new Error('Failed to fetch products, no products to fetch');
    }

    return result;
  }
  updateProduct = async (id: number, updates: Partial<ProductInput>): Promise<products | null> => {
    const product = await this.productRepository.findOne({ where: { id } });

    if (!product) {
      throw new Error(`Failed to update product, no product with id ${id} exists`);
    }

    // Update de velden alleen als ze zijn meegegeven
    if (updates.product_name) product.product_name = updates.product_name;
    if (updates.price !== undefined) product.price = updates.price;
    if (updates.image) product.image = updates.image;
    if (updates.day_of_week) product.day_of_week = updates.day_of_week.toString();

    return this.productRepository.save(product);
  };
  productsByDayOfWeek = async (dayOfWeek: string): Promise<products[] | undefined> => {
    const numericValue = WeekDay[dayOfWeek as keyof typeof WeekDay];
    const result = await this.productRepository.find({ where: { day_of_week: numericValue.toString() } });

    if (result.length === 0) {
      throw new Error('Failed to fetch products, no products to fetch');
    }

        return result;
    }
    deleteProduct = async (id: number): Promise<products | undefined> => {
      return await this.manager.transaction(async () => {
        const product = await this.productById(id);
        if(!product){
          throw new Error('failed to delete product, product not found');
        }

        await orderHasProductAccess.deleteByProductId(id);
        await defaultOrderHasProductsAccess.deleteByProductId(id);
        await this.productRepository.delete(product.id);

        return product;
      })
    }
   

}