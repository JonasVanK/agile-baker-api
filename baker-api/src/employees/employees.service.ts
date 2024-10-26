import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employees } from './employees.entity';
import { PeopleService } from '../people/people.service';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employees)
    private readonly employeesRepository: Repository<Employees>,

    private readonly peopleService: PeopleService, // Inject PeopleService
  ) {}

  // Find all employees
  async findAll(): Promise<Employees[]> {
    return await this.employeesRepository.find({ relations: ['people'] });
  }

  // Find one employee by ID
  async findOne(id: number): Promise<Employees> {
    const employee = await this.employeesRepository.findOne({
      where: { people_id: id },
      relations: ['people'],
    });
    if (!employee) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }
    return employee;
  }

  // Create a new employee
  async create(employeeData: Partial<Employees>): Promise<Employees> {
    const people = await this.peopleService.findOne(employeeData.people_id);
    if (!people) {
      throw new NotFoundException(`Person with ID ${employeeData.people_id} not found`);
    }

    const newEmployee = this.employeesRepository.create({ ...employeeData, people });
    return await this.employeesRepository.save(newEmployee);
  }

  // Update an employee
  async update(id: number, updateData: Partial<Employees>): Promise<Employees> {
    const employee = await this.findOne(id);

    if (updateData.people_id && updateData.people_id !== employee.people_id) {
      const people = await this.peopleService.findOne(updateData.people_id);
      employee.people = people;
    }

    Object.assign(employee, updateData);
    return await this.employeesRepository.save(employee);
  }

  // Delete an employee
  async remove(id: number): Promise<void> {
    const employee = await this.findOne(id);
    if(!employee)
        throw new NotFoundException(`Employe with ID ${id} not found`);
    
    await this.employeesRepository.remove(employee);
  }
}
