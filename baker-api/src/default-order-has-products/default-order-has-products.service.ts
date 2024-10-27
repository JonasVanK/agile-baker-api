import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DefaultOrderHasProducts } from './entities/default-order-has-products.entity';
import { DefaultOrderService } from 'src/default-orders/default-orders.service';
import { ProductsService } from 'src/products/products.service';
import { CreateDefaultOrderHasProductDto } from './dto/create-default-order-has-product.dto';
import { UpdateDefaultOrderHasProductDto } from './dto/update-default-order-has-product.dto';

@Injectable()
export class DefaultOrderHasProductService {
    constructor(
        @InjectRepository(DefaultOrderHasProducts)
        private readonly defaultOrderHasProductRepository: Repository<DefaultOrderHasProducts>,
        private readonly defaultOrderService: DefaultOrderService,
        private readonly productService: ProductsService,
    ) {}

    async create(createDefaultOrderHasProductDto: CreateDefaultOrderHasProductDto): Promise<DefaultOrderHasProducts> {   
        try {
            await this.defaultOrderService.findOne(createDefaultOrderHasProductDto.default_orders_id);
        await this.productService.findOne(createDefaultOrderHasProductDto.products_id);
            const defaultOrderHasProduct = this.defaultOrderHasProductRepository.create(createDefaultOrderHasProductDto);
            return await this.defaultOrderHasProductRepository.save(defaultOrderHasProduct);
        } catch (error) {
            throw new BadRequestException('Error adding product to default order: ' + error.message);
        }
    }

    async findAll(): Promise<DefaultOrderHasProducts[]> {
        try {
            return await this.defaultOrderHasProductRepository.find();
        } catch (error) {
            throw new BadRequestException('Error retrieving default order products: ' + error.message);
        }
    }

    async findOne(defaultOrderId: number, productId: number): Promise<DefaultOrderHasProducts> {
        try {
            const defaultOrderHasProduct = await this.defaultOrderHasProductRepository.findOne({
                where: {
                    defaultOrder: { id: defaultOrderId }, 
                    product: { id: productId }            
                },
                relations: ['defaultOrder', 'product']
            });
            if (!defaultOrderHasProduct) throw new NotFoundException(`Product with ID ${productId} in default order ${defaultOrderId} not found`);
            return defaultOrderHasProduct;
        } catch (error) {
            throw new NotFoundException(`Error finding product with ID ${productId} in default order ${defaultOrderId}: ` + error.message);
        }
    }
    

    async update(defaultOrderId: number, productId: number, updateDefaultOrderHasProductDto: UpdateDefaultOrderHasProductDto): Promise<DefaultOrderHasProducts> {
        try {
            const defaultOrderHasProduct = await this.findOne(defaultOrderId, productId);
            Object.assign(defaultOrderHasProduct, updateDefaultOrderHasProductDto);
            return await this.defaultOrderHasProductRepository.save(defaultOrderHasProduct);
        } catch (error) {
            throw new BadRequestException(`Error updating product with ID ${productId} in default order ${defaultOrderId}: ` + error.message);
        }
    }

    async remove(defaultOrderId: number, productId: number): Promise<void> {
        try {
            const defaultOrderHasProduct = await this.findOne(defaultOrderId, productId);
            await this.defaultOrderHasProductRepository.remove(defaultOrderHasProduct);
        } catch (error) {
            throw new BadRequestException(`Error removing product with ID ${productId} from default order ${defaultOrderId}: ` + error.message);
        }
    }
}
