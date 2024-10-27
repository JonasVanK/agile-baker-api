import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Products } from './products.entity';
import { CreateProductDto } from './dto/create-products.dto';
import { UpdateProductDto } from './dto/update-products.dto';


@Injectable()
export class ProductService {
    constructor(
        @InjectRepository(Products)
        private readonly productRepository: Repository<Products>,
    ) {}

    async create(createProductDto: CreateProductDto): Promise<Products> {
        try {
            const product = this.productRepository.create(createProductDto);
            return await this.productRepository.save(product);
        } catch (error) {
            throw new BadRequestException('Error creating product: ' + error.message);
        }
    }

    async findAll(): Promise<Products[]> {
        try {
            return await this.productRepository.find();
        } catch (error) {
            throw new BadRequestException('Error retrieving products: ' + error.message);
        }
    }

    async findOne(id: number): Promise<Products> {
        try {
            const product = await this.productRepository.findOneBy({id});
            if (!product) throw new NotFoundException(`Product with ID ${id} not found`);
            return product;
        } catch (error) {
            throw new NotFoundException(`Error finding product with ID ${id}: ` + error.message);
        }
    }

    async update(id: number, updateProductDto: UpdateProductDto): Promise<Products> {
        try {
            const product = await this.findOne(id);
            Object.assign(product, updateProductDto);
            return await this.productRepository.save(product);
        } catch (error) {
            throw new BadRequestException(`Error updating product with ID ${id}: ` + error.message);
        }
    }

    async remove(id: number): Promise<void> {
        try {
            const product = await this.findOne(id);
            await this.productRepository.remove(product);
        } catch (error) {
            throw new BadRequestException(`Error deleting product with ID ${id}: ` + error.message);
        }
    }
}
