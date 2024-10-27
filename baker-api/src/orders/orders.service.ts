import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { EmployeeService } from 'src/employees/employees.service';
import { Order } from 'src/orders/entities/order.entity';
import { PeopleService } from 'src/people/people.service';
import { SiteService } from 'src/sites/sites.service';
import { Repository } from 'typeorm';

@Injectable()
export class OrderService {
    constructor(
        @InjectRepository(Order)
        private readonly orderRepository: Repository<Order>,
        private readonly employeeService: EmployeeService,
        private readonly peopleService: PeopleService,
        private readonly siteService: SiteService,
    ) {}

    async create(createOrderDto: CreateOrderDto): Promise<Order> {
        try {
            if (createOrderDto.people_id) {
                await this.peopleService.findOne(createOrderDto.people_id);
            }
            await this.employeeService.findOne(createOrderDto.employees_created_order_id);
            if (createOrderDto.sites_id) {
                await this.siteService.findOne(createOrderDto.sites_id);
            }
            const order = this.orderRepository.create(createOrderDto);
            return await this.orderRepository.save(order);
        } catch (error) {
            throw new BadRequestException('Error creating order: ' + error.message);
        }
    }

    async findAll(): Promise<Order[]> {
        try {
            return await this.orderRepository.find();
        } catch (error) {
            throw new BadRequestException('Error retrieving orders: ' + error.message);
        }
    }

    async findOne(id: number): Promise<Order> {
        try {
            const order = await this.orderRepository.findOneBy({id});
            if (!order) throw new NotFoundException(`Order with ID ${id} not found`);
            return order;
        } catch (error) {
            throw new NotFoundException(`Error finding order with ID ${id}: ` + error.message);
        }
    }

    async update(id: number, updateOrderDto: UpdateOrderDto): Promise<Order> {
        try {
            const order = await this.findOne(id);
            Object.assign(order, updateOrderDto);
            return await this.orderRepository.save(order);
        } catch (error) {
            throw new BadRequestException(`Error updating order with ID ${id}: ` + error.message);
        }
    }

    async remove(id: number): Promise<void> {
        try {
            const order = await this.findOne(id);
            await this.orderRepository.remove(order);
        } catch (error) {
            throw new BadRequestException(`Error deleting order with ID ${id}: ` + error.message);
        }
    }
}
