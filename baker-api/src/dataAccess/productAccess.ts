import { Repository } from "typeorm";
import { products } from "../entities/productsEntity";
import { ProductInput, WeekDay } from "../types";
import { ProductAccessInterface } from "./interfaces"
export class ProductAccessImplementation implements ProductAccessInterface {
    private productRepository: Repository<products>;
    constructor(productRepository: Repository<products>) {
      this.productRepository = productRepository;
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
    products = async(): Promise<products[] | undefined> => {
        const result = await this.productRepository.find();
        if (result.length === 0) {
          throw new Error('Failed to fetch products, no products to fetch');
        }

        return result;
    }
    productsByDayOfWeek = async(dayOfWeek: string): Promise<products[] | undefined> => {
        const numericValue = WeekDay[dayOfWeek as keyof typeof WeekDay];
        const result = await this.productRepository.find({where:{day_of_week: numericValue.toString()}});

        if (result.length === 0) {
          throw new Error('Failed to fetch products, no products to fetch');
        }

        return result;
    }
   

}