import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderHasProducts } from './entities/order-has-products.entity';
import { OrderService } from 'src/orders/orders.service';
import { ProductsService } from 'src/products/products.service';
import { CreateOrderHasProductDto } from './dto/create-order-has-product.dto';
import { UpdateOrderHasProductDto } from './dto/update-order-has-product.dto';


@Injectable()
export class OrderHasProductService {
    constructor(
        @InjectRepository(OrderHasProducts)
        private readonly orderHasProductRepository: Repository<OrderHasProducts>,
        private readonly orderService: OrderService,
        private readonly productService: ProductsService,
    ) {}

    async create(createOrderHasProductDto: CreateOrderHasProductDto): Promise<OrderHasProducts> {
        try {
            await this.orderService.findOne(createOrderHasProductDto.orders_id);
            await this.productService.findOne(createOrderHasProductDto.products_id);
            const orderHasProduct = this.orderHasProductRepository.create(createOrderHasProductDto);
            return await this.orderHasProductRepository.save(orderHasProduct);
        } catch (error) {
            throw new BadRequestException('Error adding product to order: ' + error.message);
        }
    }

    async findAll(): Promise<OrderHasProducts[]> {
        try {
            return await this.orderHasProductRepository.find();
        } catch (error) {
            throw new BadRequestException('Error retrieving order products: ' + error.message);
        }
    }

    async findOne(orderId: number, productId: number): Promise<OrderHasProducts> {
        try {
            const orderHasProduct = await this.orderHasProductRepository.findOne({ where: { orders_id: orderId, products_id: productId } });
            if (!orderHasProduct) throw new NotFoundException(`Product with ID ${productId} in order ${orderId} not found`);
            return orderHasProduct;
        } catch (error) {
            throw new NotFoundException(`Error finding product with ID ${productId} in order ${orderId}: ` + error.message);
        }
    }

    async update(orderId: number, productId: number, updateOrderHasProductDto: UpdateOrderHasProductDto): Promise<OrderHasProducts> {
        try {
            const orderHasProduct = await this.findOne(orderId, productId);
            Object.assign(orderHasProduct, updateOrderHasProductDto);
            return await this.orderHasProductRepository.save(orderHasProduct);
        } catch (error) {
            throw new BadRequestException(`Error updating product with ID ${productId} in order ${orderId}: ` + error.message);
        }
    }

    async remove(orderId: number, productId: number): Promise<void> {
        try {
            const orderHasProduct = await this.findOne(orderId, productId);
            await this.orderHasProductRepository.remove(orderHasProduct);
        } catch (error) {
            throw new BadRequestException(`Error removing product with ID ${productId} from order ${orderId}: ` + error.message);
        }
    }
}
