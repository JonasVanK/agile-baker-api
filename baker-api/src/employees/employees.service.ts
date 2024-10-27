import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PeopleService } from '../people/people.service';
import { Employees } from './employees.entity';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Injectable()
export class EmployeeService {
    constructor(
        @InjectRepository(Employees)
        private readonly employeeRepository: Repository<Employees>,
        private readonly peopleService: PeopleService,
    ) {}

    async create(createEmployeeDto: CreateEmployeeDto): Promise<Employees> {
        await this.peopleService.findOne(createEmployeeDto.people_id);
        try {
            const employee = this.employeeRepository.create(createEmployeeDto);
            return await this.employeeRepository.save(employee);
        } catch (error) {
            throw new BadRequestException('Error creating employee: ' + error.message);
        }
    }

    async findAll(): Promise<Employees[]> {
        try {
            return await this.employeeRepository.find();
        } catch (error) {
            throw new BadRequestException('Error retrieving employees: ' + error.message);
        }
    }

    async findOne(id: number): Promise<Employees> {
        try {
            const employee = await this.employeeRepository.findOneBy({id});
            if (!employee) throw new NotFoundException(`Employee with ID ${id} not found`);
            return employee;
        } catch (error) {
            throw new NotFoundException(`Error finding employee with ID ${id}: ` + error.message);
        }
    }

    async update(id: number, updateEmployeeDto: UpdateEmployeeDto): Promise<Employees> {
        const employee = await this.findOne(id);
        try {
            Object.assign(employee, updateEmployeeDto);
            return await this.employeeRepository.save(employee);
        } catch (error) {
            throw new BadRequestException(`Error updating employee with ID ${id}: ` + error.message);
        }
    }

    async remove(id: number): Promise<void> {
        const employee = await this.findOne(id);
        try {
            await this.employeeRepository.remove(employee);
        } catch (error) {
            throw new BadRequestException(`Error deleting employee with ID ${id}: ` + error.message);
        }
    }
}
