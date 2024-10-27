import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePersonDto } from './dto/create-person.dto';
import { UpdatePersonDto } from './dto/update-person.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Person } from 'src/people/entities/person.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PeopleService {
  constructor(
    @InjectRepository(Person)
    private peopleRepository: Repository<Person>,
  ) {}
  //Creates a new person
  async create(createPersonDto: CreatePersonDto) {
    return await this.peopleRepository.save(createPersonDto);
  }
  // Update a person by ID
  async update(id: number, updatePersonDto: UpdatePersonDto) {
    const person = await this.findOne(id);

    Object.assign(person, updatePersonDto);

    return await this.peopleRepository.save(person);
  }
  //Returns all People
  async findAll(): Promise<Person[]> {
    return await this.peopleRepository.find();
  }
  //Returns the person with the given id
  async findOne(id: number): Promise<Person> {
    const person = await this.peopleRepository.findOneBy({ id });
    if(!person)
      throw new NotFoundException(`Person with id ${id} not found`);
    return person
  }
  //Removes a person with the given id
  async remove(id: number): Promise<void> {
    this.findOne(id)
    await this.peopleRepository.delete(id);
  }

}
