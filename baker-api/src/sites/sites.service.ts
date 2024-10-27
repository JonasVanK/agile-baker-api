import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSiteDto } from './dto/create-site.dto';
import { UpdateSiteDto } from './dto/update-site.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Site } from 'src/sites/entities/site.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SitesService {
  constructor(
    @InjectRepository(Site)
    private sitesRepository: Repository<Site>,
  ) {}
  //Returns all sites
  async findAll() : Promise<Site[]>{
    return await this.sitesRepository.find();
  }
  //Returns site with given id
  async findOne(id : number) : Promise<Site>{
    const site = await  this.sitesRepository.findOneBy({id})
    if(!site) {
        throw new NotFoundException(`Site with id ${id} not found.`)
    }
    return site
  }
  //Makes new site
  async create(sitedata: CreateSiteDto): Promise<Site>{
    return await this.sitesRepository.save(sitedata);
  }
  
  //Updates Site
  async update(id: number, updateData: UpdateSiteDto) : Promise<Site>{
    const site = await this.findOne(id);               
    Object.assign(site, updateData);
    return await this.sitesRepository.save(site);
  }
  //Removes a site with given id
  async remove(id: number):Promise<Site>{
    const site = await this.findOne(id);
    return this.sitesRepository.remove(site);
  }

}
