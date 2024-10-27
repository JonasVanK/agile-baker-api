import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Site } from 'src/sites/entities/site.entity';
import { Repository } from 'typeorm';
import { Sites } from './sites.entity';
import { CreateSiteDto } from './dto/create-site.dto';
import { UpdateSiteDto } from './dto/update-site.dto';


@Injectable()
export class SiteService {
    constructor(
        @InjectRepository(Sites)
        private readonly siteRepository: Repository<Sites>,
    ) {}

    async create(createSiteDto: CreateSiteDto): Promise<Sites> {
        try {
            const site = this.siteRepository.create(createSiteDto);
            return await this.siteRepository.save(site);
        } catch (error) {
            throw new BadRequestException('Error creating site: ' + error.message);
        }
    }

    async findAll(): Promise<Sites[]> {
        try {
            return await this.siteRepository.find();
        } catch (error) {
            throw new BadRequestException('Error retrieving sites: ' + error.message);
        }
    }

    async findOne(id: number): Promise<Sites> {
        try {
            const site = await this.siteRepository.findOneBy({id});
            if (!site) throw new NotFoundException(`Site with ID ${id} not found`);
            return site;
        } catch (error) {
            throw new NotFoundException(`Error finding site with ID ${id}: ` + error.message);
        }
    }

    async update(id: number, updateSiteDto: UpdateSiteDto): Promise<Sites> {
        try {
            const site = await this.findOne(id);
            Object.assign(site, updateSiteDto);
            return await this.siteRepository.save(site);
        } catch (error) {
            throw new BadRequestException(`Error updating site with ID ${id}: ` + error.message);
        }
    }

    async remove(id: number): Promise<void> {
        try {
            const site = await this.findOne(id);
            await this.siteRepository.remove(site);
        } catch (error) {
            throw new BadRequestException(`Error deleting site with ID ${id}: ` + error.message);
        }
    }
}
