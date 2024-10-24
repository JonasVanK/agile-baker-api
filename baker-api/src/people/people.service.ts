import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { People } from './people.entity';

@Injectable()
export class PeopleService {
    constructor(
        @InjectRepository(People)
        private peopleRepository: Repository<People>,
      ) {}
    
      findAll(): Promise<People[]> {
        return this.peopleRepository.find();
      }
    
      findOne(id: number): Promise<People> {
        return this.peopleRepository.findOneBy({ id });
      }
    
      create(people: People): Promise<People> {
        return this.peopleRepository.save(people);
      }
    
      async remove(id: number): Promise<void> {
        await this.peopleRepository.delete(id);
      }
}
