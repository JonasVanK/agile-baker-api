import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SiteService } from 'src/sites/sites.service';
import { Repository } from 'typeorm';
import { DefaultOrders } from './entities/default-order.entity';
import { CreateDefaultOrderDto } from './dto/create-default-order.dto';
import { UpdateDefaultOrderDto } from './dto/update-default-order.dto';

@Injectable()
export class DefaultOrderService {
    constructor(
        @InjectRepository(DefaultOrders)
        private readonly defaultOrderRepository: Repository<DefaultOrders>,
        private readonly siteService: SiteService,
    ) {}
    //Creates a new default order
    async create(createDefaultOrderDto: CreateDefaultOrderDto): Promise<DefaultOrders> {
        try {
            const site = await this.siteService.findOne(createDefaultOrderDto.sites_id);    
            const defaultOrder = this.defaultOrderRepository.create({
                ...createDefaultOrderDto,
                site: site,
            });
                return await this.defaultOrderRepository.save(defaultOrder);
        } catch (error) {
            throw new BadRequestException('Error creating default order: ' + error.message);
        }
    }
    //Returns all the default orders
    async findAll(): Promise<DefaultOrders[]> {
        try {
            return await this.defaultOrderRepository.find();
        } catch (error) {
            throw new BadRequestException('Error retrieving default orders: ' + error.message);
        }
    }
    //Returns the default order with given id
    async findOne(id: number): Promise<DefaultOrders> {
        try {
            const defaultOrder = await this.defaultOrderRepository.findOneBy({id});
            if (!defaultOrder) throw new NotFoundException(`Default order with ID ${id} not found`);
            return defaultOrder;
        } catch (error) {
            throw new NotFoundException(`Error finding default order with ID ${id}: ` + error.message);
        }
    }
    //Updates a default order with given ID
    async update(id: number, updateDefaultOrderDto: UpdateDefaultOrderDto): Promise<DefaultOrders> {
        try {
            const defaultOrder = await this.findOne(id);
            if (updateDefaultOrderDto.sites_id) {
                await this.siteService.findOne(updateDefaultOrderDto.sites_id);
            }
            Object.assign(defaultOrder, updateDefaultOrderDto);
            return await this.defaultOrderRepository.save(defaultOrder);
        } catch (error) {
            throw new BadRequestException(`Error updating default order with ID ${id}: ` + error.message);
        }
    }
    //Removes a default order with given id
    async remove(id: number): Promise<void> {
        try {
            const defaultOrder = await this.findOne(id);
            await this.defaultOrderRepository.remove(defaultOrder);
        } catch (error) {
            throw new BadRequestException(`Error deleting default order with ID ${id}: ` + error.message);
        }
    }
}
