import { EntityManager, Repository } from "typeorm";
import { employees } from "../entities/employeesEntity";
import { EmployeeMapperInterface } from "../services/mappers/interfaces";
import { EmployeeInput, EmployeeReturnType, EmployeeUpdate, People } from "../types";
import { EmployeeAccessInterface } from "./interfaces";
import { orderAccess, personAccess } from "../services/dependencyInjectionService";
import { hashPassword } from "../utils/hashPassword";

export class EmployeeAccessImplementation implements EmployeeAccessInterface {
  private employeeRepository: Repository<employees>;
  private mapper: EmployeeMapperInterface;
  private manager: EntityManager
  constructor(
    mapper: EmployeeMapperInterface,
    employeeRepository: Repository<employees>,
    manager: EntityManager
  ) {
    this.employeeRepository = employeeRepository;
    this.mapper = mapper;
    this.manager = manager;
    
  }

  employees = async (): Promise<EmployeeReturnType[] | undefined> => {
    const result = await this.employeeRepository.find({
      relations: {
        person: true,
      },
      select: {
        people_id: true,
        is_admin: true,
        image: true,
        active: true,
        difficulty: true,
        person: {
          first_name: true,
          last_name: true,
        },
      },
    });
    return this.mapper.employeesMapper(result);
  };
  employeeById = async (
    id: number
  ): Promise<EmployeeReturnType | undefined> => {
    const result = await this.employeeRepository.findOne({
      relations: ["person"],
      where: { people_id: id },
      select: {
        people_id: true,
        is_admin: true,
        image: true,
        active: true,
        difficulty: true,
        person: {
          first_name: true,
          last_name: true,
        },
      },
    });
    if (result?.image) {
      return this.mapper.employeeMapper(result);
    }
    return undefined;
  };
  getOneEmployee = async (
    firstName: string,
    lastName: string
  ): Promise<employees | null> => {
    return await this.employeeRepository.findOne({
      where: { person: { first_name: firstName, last_name: lastName } },
      relations: ["person"],
    });
  };
  getAdmin = async (): Promise<employees | null> => { 
    return await this.employeeRepository.findOne({
      where: { is_admin: true },
      relations: ["person"],
    });
  };
  activeEmployee = async (): Promise<EmployeeReturnType[] | undefined> => {
    const result = await this.employeeRepository.find({
      relations: {
        person: true,
      },
      where: { active: true },
      select: {
        people_id: true,
        is_admin: true,
        image: true,
        active: true,
        difficulty: true,
        person: {
          first_name: true,
          last_name: true,
        },
      },
    });
    return this.mapper.employeesMapper(result);
  };
  createEmployee = async (
    employee: EmployeeInput
  ): Promise<EmployeeReturnType | undefined> => {
    const firstName = employee.first_name.toLowerCase();
    const lastName = employee.last_name.toLowerCase();
    const existPerson = await this.createPersonIfNotExists(firstName, lastName);
    employee.password = hashPassword(
      employee.password,
      existPerson?.id + "_" + existPerson?.first_name
    );
    return this.mapper.employeeMapper(
      await this.createEmployeeInDatabase(employee, existPerson)
    );
  };
  createEmployeeInDatabase = async (
    employee: EmployeeInput,
    person: People | undefined
  ) => {
    const { is_admin, image, active, difficulty, password } = employee;
    const newEmployee = this.employeeRepository.create({
      password,
      is_admin,
      image,
      active,
      difficulty,
      person: person,
    });
    return await this.employeeRepository.save(newEmployee);
  };
  createPersonIfNotExists = async (
    firstName: string,
    lastName: string
  ): Promise<People | undefined> => {
    let existPerson = await personAccess.personByFirstLastName(
      firstName,
      lastName
    );
    if (!existPerson) {
      existPerson = await personAccess.createPerson({
        firstName,
        lastName,
      });
    } else {
      const existEmployee = await this.employeeById(existPerson.id);
      if (existEmployee)
        throw new Error(
          "Failed to create employee, person already is an employee"
        );
    }
    if (existPerson) {
      return existPerson;
    }
    return undefined;
  };
  deleteEmployee = async (id: number): Promise<EmployeeReturnType | undefined> => {
    return await this.manager.transaction(async () => {
      const employee = await this.employeeById(id);
      if (!employee) {
        throw new Error('Failed to delete employee, employee not found');
      }
      await orderAccess.updateCreatedByEmployeeToAdminId(id);
      await orderAccess.updateHandledByEmployeeToAdminId(id);
      await this.employeeRepository.delete(id);
  
      return employee;
    });
  };
  updateEmployee = async (employee: EmployeeUpdate): Promise<EmployeeReturnType | undefined> => {
    const existEmployee = await this.employeeById(employee.id);
    if (!existEmployee)
      throw new Error(
        `Failed to update employee, no employee with ID ${employee.id}`
      );


    existEmployee.active = (employee.active != undefined) ? employee.active : existEmployee.active;
    existEmployee.difficulty = (employee.difficulty != undefined) ? employee.difficulty : existEmployee.difficulty;

    const { id, is_admin, image, active, difficulty, first_name, last_name } = existEmployee
    this.employeeRepository.save({ people_id: id, is_admin, image, active, difficulty, first_name, last_name })
    return existEmployee;
  };
}
