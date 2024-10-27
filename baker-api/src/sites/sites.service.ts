import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Site } from 'src/sites/entities/site.entity';
import { Repository } from 'typeorm';
import { CreateSiteDto } from './dto/create-site.dto';
import { UpdateSiteDto } from './dto/update-site.dto';


@Injectable()
export class SiteService {
    constructor(
        @InjectRepository(Site)
        private readonly siteRepository: Repository<Site>,
    ) {}

    async create(createSiteDto: CreateSiteDto): Promise<Site> {
        try {
            const site = this.siteRepository.create(createSiteDto);
            return await this.siteRepository.save(site);
        } catch (error) {
            throw new BadRequestException('Error creating site: ' + error.message);
        }
    }

    async findAll(): Promise<Site[]> {
        try {
            return await this.siteRepository.find();
        } catch (error) {
            throw new BadRequestException('Error retrieving sites: ' + error.message);
        }
    }

    async findOne(id: number): Promise<Site> {
        try {
            const site = await this.siteRepository.findOneBy({id});
            if (!site) throw new NotFoundException(`Site with ID ${id} not found`);
            return site;
        } catch (error) {
            throw new NotFoundException(`Error finding site with ID ${id}: ` + error.message);
        }
    }

    async update(id: number, updateSiteDto: UpdateSiteDto): Promise<Site> {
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
