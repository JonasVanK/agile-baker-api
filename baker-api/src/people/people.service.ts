import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { People } from './people.entity';

@Injectable()
export class PeopleService {
    constructor(
        @InjectRepository(People)
        private peopleRepository: Repository<People>,
      ) {}
      //Returns all People
      async findAll(): Promise<People[]> {
        return await this.peopleRepository.find();
      }
      //Returns the person with the given id
      async findOne(id: number): Promise<People> {
        const person = await this.peopleRepository.findOneBy({ id });
        if(!person)
          throw new NotFoundException(`Person with id ${id} not found`);
        return person
      }
      // Update a person by ID
      async update(id: number, updateData: Partial<People>): Promise<People> {
        const person = await this.findOne(id);

        Object.assign(person, updateData);

        return await this.peopleRepository.save(person);
      }
      //Creates a new person
      async create(people: People): Promise<People> {
        return await this.peopleRepository.save(people);
      }

      //Removes a person with the given id
      async remove(id: number): Promise<void> {
        this.findOne(id)
        await this.peopleRepository.delete(id);
      }
}
