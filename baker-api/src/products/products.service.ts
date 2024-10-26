import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Products } from './products.entity';

@Injectable()
export class ProductsService {
    constructor(
        @InjectRepository(Products)
        private productsRepository: Repository<Products>,
      ) {}
      //Returns all products
      async findAll(): Promise<Products[]> {
        return await this.productsRepository.find();
      }
      //Returns a product with given id
      async findOne(id: number): Promise<Products> {
        const product = await this.productsRepository.findOneBy({ id });
        if(!product)
          throw new NotFoundException(`Product with id ${id} not found`);
        return  product;
      }
      //Makes a new product
      async create(product: Products): Promise<Products> {
        return await this.productsRepository.save(product);
      }
    
      // Update a product by ID
      async update(id: number, updateData: Partial<Products>): Promise<Products> {
        const product = await this.findOne(id);               
        Object.assign(product, updateData);
        return await this.productsRepository.save(product);
      }
      //Removes an product with given id
      async remove(id: number): Promise<void> {
        this.findOne(id);
        await this.productsRepository.delete(id);
      }
}
