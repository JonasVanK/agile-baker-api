import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from 'src/products/entities/product.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
) {}

async create(createProductDto: CreateProductDto): Promise<Product> {
    try {
        const product = this.productRepository.create(createProductDto);
        return await this.productRepository.save(product);
    } catch (error) {
        throw new BadRequestException('Error creating product: ' + error.message);
    }
}

async findAll(): Promise<Product[]> {
    try {
        return await this.productRepository.find();
    } catch (error) {
        throw new BadRequestException('Error retrieving products: ' + error.message);
    }
}

async findOne(id: number): Promise<Product> {
    try {
        const product = await this.productRepository.findOneBy({id});
        if (!product) throw new NotFoundException(`Product with ID ${id} not found`);
        return product;
    } catch (error) {
        throw new NotFoundException(`Error finding product with ID ${id}: ` + error.message);
    }
}

async update(id: number, updateProductDto: UpdateProductDto): Promise<Product> {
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
