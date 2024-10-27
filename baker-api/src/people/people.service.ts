import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Person } from 'src/people/entities/person.entity';
import { Repository } from 'typeorm';
import { People } from './people.entity';
import { CreatePeopleDto } from './dto/create-people.dto';
import { UpdatePeopleDto } from './dto/update-people.dto';

@Injectable()
export class PeopleService {
    constructor(
        @InjectRepository(People)
        private readonly peopleRepository: Repository<People>,
    ) {}

    async create(createPeopleDto: CreatePeopleDto): Promise<People> {
        try {
            const people = this.peopleRepository.create(createPeopleDto);
            return await this.peopleRepository.save(people);
        } catch (error) {
            throw new BadRequestException('Error creating person: ' + error.message);
        }
    }

    async findAll(): Promise<People[]> {
        try {
            return await this.peopleRepository.find();
        } catch (error) {
            throw new BadRequestException('Error retrieving people: ' + error.message);
        }
    }

    async findOne(id: number): Promise<People> {
        try {
            const people = await this.peopleRepository.findOneBy({id});
            if (!people) throw new NotFoundException(`Person with ID ${id} not found`);
            return people;
        } catch (error) {
            throw new NotFoundException(`Error finding person with ID ${id}: ` + error.message);
        }
    }

    async update(id: number, updatePeopleDto: UpdatePeopleDto): Promise<People> {
        const people = await this.findOne(id);
        try {
            Object.assign(people, updatePeopleDto);
            return await this.peopleRepository.save(people);
        } catch (error) {
            throw new BadRequestException(`Error updating person with ID ${id}: ` + error.message);
        }
    }

    async remove(id: number): Promise<void> {
        const people = await this.findOne(id);
        try {
            await this.peopleRepository.remove(people);
        } catch (error) {
            throw new BadRequestException(`Error deleting person with ID ${id}: ` + error.message);
        }
    }
}
