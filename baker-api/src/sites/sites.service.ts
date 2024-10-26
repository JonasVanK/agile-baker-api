import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Sites } from './sites.entitty';
import { promises } from 'dns';

@Injectable()
export class SitesService {
    constructor(
        @InjectRepository(Sites)
        private sitesRepository: Repository<Sites>,
      ) {}
      //Returns all sites
      async findAll() : Promise<Sites[]>{
        return await this.sitesRepository.find();
      }
      //Returns site with given id
      async findOne(id : number) : Promise<Sites>{
        const site = await  this.sitesRepository.findOneBy({id})
        if(!site) {
            throw new NotFoundException(`Site with id ${id} not found.`)
        }
        return site
      }
      //Makes new site
      async create(sitedata: Sites): Promise<Sites>{
        return await this.sitesRepository.save(sitedata);
      }
      
      //Updates Site
      async update(id: number, updateData: Partial<Sites>) : Promise<Sites>{
        const site = await this.findOne(id);               
        Object.assign(site, updateData);
        return await this.sitesRepository.save(site);
      }
      //Removes a site with given id
      async remove(id: number):Promise<Sites>{
        const site = await this.findOne(id);
        return this.sitesRepository.remove(site);
      }
}
