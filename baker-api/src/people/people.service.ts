import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Person } from './entities/person.entity';
import { CreatePersonDto } from './dto/create-person.dto';
import { UpdatePersonDto } from './dto/update-person.dto';

@Injectable()
export class PeopleService {
    constructor(
        @InjectRepository(Person)
        private readonly peopleRepository: Repository<Person>,
    ) {}

    async create(createPeopleDto: CreatePersonDto): Promise<Person> {
        try {
            const person = this.peopleRepository.create(createPeopleDto);
            return await this.peopleRepository.save(person);
        } catch (error) {
            throw new BadRequestException('Error creating person: ' + error.message);
        }
    }

    async findAll(): Promise<Person[]> {
        try {
            return await this.peopleRepository.find();
        } catch (error) {
            throw new BadRequestException('Error retrieving people: ' + error.message);
        }
    }

    async findOne(id: number): Promise<Person> {
        try {
            const person = await this.peopleRepository.findOneBy({id});
            if (!person) throw new NotFoundException(`Person with ID ${id} not found`);
            return person;
        } catch (error) {
            throw new NotFoundException(`Error finding person with ID ${id}: ` + error.message);
        }
    }

    async update(id: number, updatePeopleDto: UpdatePersonDto): Promise<Person> { 
        try {
            const person = await this.findOne(id);
            Object.assign(person, updatePeopleDto);
            return await this.peopleRepository.save(person);
        } catch (error) {
            throw new BadRequestException(`Error updating person with ID ${id}: ` + error.message);
        }
    }

    async remove(id: number): Promise<void> {
        try {
            const person = await this.findOne(id);
            await this.peopleRepository.remove(person);
        } catch (error) {
            throw new BadRequestException(`Error deleting person with ID ${id}: ` + error.message);
        }
    }
}
