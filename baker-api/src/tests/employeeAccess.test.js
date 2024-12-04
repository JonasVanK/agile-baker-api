import { EmployeeAccessImplementation } from "../dataAccess/employeeAccess";
import { Repository } from "typeorm";
import { personAccess } from "../services/dependencyInjectionService";
import { hashPassword } from "../utils/hashPassword";

jest.mock("typeorm", () => ({
  Repository: jest.fn().mockImplementation(() => ({
    find: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
  })),
}));

jest.mock("../services/dependencyInjectionService", () => ({
  personAccess: {
    personByFirstLastName: jest.fn(),
    createPerson: jest.fn(),
  },
}));

jest.mock("../utils/hashPassword", () => ({
  hashPassword: jest.fn().mockReturnValue("hashedPassword"),
}));

describe("EmployeeAccessImplementation", () => {
  let employeeRepository;
  let mapper;
  let employeeAccess;

  beforeEach(() => {
    jest.clearAllMocks();
    employeeRepository = new Repository();
    mapper = {
      employeeMapper: jest.fn(),
      employeesMapper: jest.fn(),
    };

    employeeAccess = new EmployeeAccessImplementation(
      mapper,
      employeeRepository
    );
  });

  describe("createEmployee", () => {
    it("should create and return a new employee", async () => {
      const employeeInput = {
        first_name: "john",
        last_name: "doe",
        password: "password123",
        is_admin: true,
        image: "image_url",
        active: true,
        difficulty: "medium",
      };

      const mockPerson = {
        id: 999,
        first_name: "john",
        last_name: "doe",
      };

      const mockCreatedEmployee = {
        password: "hashedPassword",
        is_admin: true,
        image: "image_url",
        active: true,
        difficulty: "medium",
        person: mockPerson,
      };

      employeeAccess.employeeById = jest.fn().mockResolvedValue(undefined);

      employeeRepository.findOne.mockReturnValue(undefined);
      personAccess.personByFirstLastName.mockResolvedValue(mockPerson);

      employeeRepository.create.mockReturnValue(mockCreatedEmployee);
      employeeRepository.save.mockResolvedValue(mockCreatedEmployee);

      mapper.employeeMapper.mockReturnValue(mockCreatedEmployee);

      const result = await employeeAccess.createEmployee(employeeInput);

      expect(result).toEqual(mockCreatedEmployee);
      expect(personAccess.personByFirstLastName).toHaveBeenCalledWith(
        "john",
        "doe"
      );
      expect(employeeRepository.create).toHaveBeenCalledWith({
        password: "hashedPassword",
        is_admin: true,
        image: "image_url",
        active: true,
        difficulty: "medium",
        person: mockPerson,
      });
      expect(employeeRepository.save).toHaveBeenCalledWith(mockCreatedEmployee);
      expect(hashPassword).toHaveBeenCalledWith("password123", "999_john");
    });
    it("should create and return a new employee when person does not yet exist", async () => {
        const employeeInput = {
          first_name: "john",
          last_name: "doe",
          password: "password123",
          is_admin: true,
          image: "image_url",
          active: true,
          difficulty: "medium",
        };
  
        const mockPerson = {
          id: 999,
          first_name: "john",
          last_name: "doe",
        };
  
        const mockCreatedEmployee = {
          password: "hashedPassword",
          is_admin: true,
          image: "image_url",
          active: true,
          difficulty: "medium",
          person: mockPerson,
        };
  
        employeeAccess.employeeById = jest.fn().mockResolvedValue(undefined);
        personAccess.createPerson.mockReturnValue(mockPerson);
        employeeRepository.findOne.mockReturnValue(undefined);
        personAccess.personByFirstLastName.mockResolvedValue(undefined);
        
        employeeRepository.create.mockReturnValue(mockCreatedEmployee);
        employeeRepository.save.mockResolvedValue(mockCreatedEmployee);
  
        mapper.employeeMapper.mockReturnValue(mockCreatedEmployee);
  
        const result = await employeeAccess.createEmployee(employeeInput);
  
        expect(result).toEqual(mockCreatedEmployee);
        expect(personAccess.personByFirstLastName).toHaveBeenCalledWith(
          "john",
          "doe"
        );
        expect(employeeRepository.create).toHaveBeenCalledWith({
          password: "hashedPassword",
          is_admin: true,
          image: "image_url",
          active: true,
          difficulty: "medium",
          person: mockPerson,
        });
        expect(employeeRepository.save).toHaveBeenCalledWith(mockCreatedEmployee);
        expect(hashPassword).toHaveBeenCalledWith("password123", "999_john");
      });
      it("should throw error when person does not yet exist and doesn't get saved", async () => {
        const employeeInput = {
          first_name: "john",
          last_name: "doe",
          password: "password123",
          is_admin: true,
          image: "image_url",
          active: true,
          difficulty: "medium",
        };
  
        const mockPerson = {
          id: 999,
          first_name: "john",
          last_name: "doe",
        };
  
        const mockCreatedEmployee = {
          password: "hashedPassword",
          is_admin: true,
          image: "image_url",
          active: true,
          difficulty: "medium",
          person: mockPerson,
        };
  
        employeeAccess.employeeById = jest.fn().mockResolvedValue(undefined);
        personAccess.createPerson.mockReturnValue(undefined);
        employeeRepository.findOne.mockReturnValue(undefined);
        personAccess.personByFirstLastName.mockResolvedValue(undefined);
        
        employeeRepository.create.mockReturnValue(mockCreatedEmployee);
        employeeRepository.save.mockResolvedValue(mockCreatedEmployee);
  
        mapper.employeeMapper.mockReturnValue(mockCreatedEmployee);
  
        const result = await employeeAccess.createEmployee(employeeInput);
  
        expect(result).toEqual(mockCreatedEmployee);
        expect(personAccess.personByFirstLastName).toHaveBeenCalledWith(
          "john",
          "doe"
        );
        expect(employeeRepository.create).toHaveBeenCalledWith({
          password: "hashedPassword",
          is_admin: true,
          image: "image_url",
          active: true,
          difficulty: "medium",
          person: undefined,
        });
      });
    it("should fetch and return a list of employees", async () => {
      const mockEmployeesData = [
        {
          people_id: 1,
          is_admin: true,
          image: "image1_url",
          active: true,
          difficulty: "medium",
          person: {
            first_name: "John",
            last_name: "Doe",
          },
        },
        {
          people_id: 2,
          is_admin: false,
          image: "image2_url",
          active: true,
          difficulty: "easy",
          person: {
            first_name: "Jane",
            last_name: "Doe",
          },
        },
      ];

      const mockMappedEmployees = [
        {
          people_id: 1,
          is_admin: true,
          image: "image1_url",
          active: true,
          difficulty: "medium",
          fullName: "John Doe",
        },
        {
          people_id: 2,
          is_admin: false,
          image: "image2_url",
          active: true,
          difficulty: "easy",
          fullName: "Jane Doe",
        },
      ];

      employeeRepository.find.mockResolvedValue(mockEmployeesData);

      mapper.employeesMapper.mockReturnValue(mockMappedEmployees);

      const result = await employeeAccess.employees();

      expect(employeeRepository.find).toHaveBeenCalledWith({
        relations: { person: true },
        select: {
          people_id: true,
          is_admin: true,
          image: true,
          active: true,
          difficulty: true,
          person: { first_name: true, last_name: true },
        },
      });

      expect(mapper.employeesMapper).toHaveBeenCalledWith(mockEmployeesData);

      expect(result).toEqual(mockMappedEmployees);
    });

    it("should return undefined if no employees are found", async () => {

      employeeRepository.find.mockResolvedValue([]);

      const result = await employeeAccess.employees();

      expect(result).toBeUndefined();
    });
    it("should throw an error if person already exists as an employee", async () => {
      const employeeInput = {
        first_name: "John",
        last_name: "Doe",
        password: "password123",
        is_admin: true,
        image: "image_url",
        active: true,
        difficulty: "medium",
      };

      const mockPerson = {
        id: 1,
        first_name: "John",
        last_name: "Doe",
      };

      personAccess.personByFirstLastName.mockResolvedValue(mockPerson);
      employeeAccess.employeeById = jest.fn().mockResolvedValue(mockPerson);

      await expect(
        employeeAccess.createEmployee(employeeInput)
      ).rejects.toThrow(
        "Failed to create employee, person already is an employee"
      );
    });
  });

  describe("employeeById", () => {
    it("should return an employee by id", async () => {
      const mockEmployee = {
        people_id: 1,
        is_admin: true,
        image: "image_url",
        active: true,
        difficulty: "medium",
        person: {
          first_name: "John",
          last_name: "Doe",
        },
      };

      employeeRepository.findOne.mockResolvedValue(mockEmployee);
      mapper.employeeMapper.mockReturnValue(mockEmployee);

      const result = await employeeAccess.employeeById(1);

      expect(result).toEqual(mockEmployee);
      expect(employeeRepository.findOne).toHaveBeenCalledWith({
        where: { people_id: 1 },
        relations: ["person"],
        select: expect.anything(),
      });
      expect(mapper.employeeMapper).toHaveBeenCalledWith(mockEmployee);
    });

    it("should return undefined if no employee is found by id", async () => {
      employeeRepository.findOne.mockResolvedValue(undefined);

      const result = await employeeAccess.employeeById(999);

      expect(result).toBeUndefined();
      expect(employeeRepository.findOne).toHaveBeenCalledWith({
        where: { people_id: 999 },
        relations: ["person"],
        select: expect.anything(),
      });
    });
  });

  it('should fetch and return an employee by first and last name', async () => {
    const mockEmployeeData = {
      people_id: 1,
      is_admin: true,
      image: 'image_url',
      active: true,
      difficulty: 'medium',
      person: {
        first_name: 'John',
        last_name: 'Doe',
      },
    };

    employeeRepository.findOne.mockResolvedValue(mockEmployeeData);


    await employeeAccess.getOneEmployee('John', 'Doe');

    expect(employeeRepository.findOne).toHaveBeenCalledWith({
      where: { person: { first_name: 'John', last_name: 'Doe' } },
      relations: ['person'],
    });
  });

  it('should return null if employee is not found', async () => {
    employeeRepository.findOne.mockResolvedValue(null);

    const result = await employeeAccess.getOneEmployee('Non', 'Existent');

    expect(result).toBeNull();
  });

  it('should fetch and return active employees', async () => {
    const mockActiveEmployeesData = [
      {
        people_id: 1,
        is_admin: true,
        image: 'image_url',
        active: true,
        difficulty: 'medium',
        person: {
          first_name: 'John',
          last_name: 'Doe',
        },
      },
      {
        people_id: 2,
        is_admin: false,
        image: 'image_url_2',
        active: true,
        difficulty: 'low',
        person: {
          first_name: 'Jane',
          last_name: 'Smith',
        },
      },
    ];

    const mockMappedEmployees = [
      {
        people_id: 1,
        is_admin: true,
        image: 'image_url',
        active: true,
        difficulty: 'medium',
        fullName: 'John Doe',
      },
      {
        people_id: 2,
        is_admin: false,
        image: 'image_url_2',
        active: true,
        difficulty: 'low',
        fullName: 'Jane Smith',
      },
    ];

    employeeRepository.find.mockResolvedValue(mockActiveEmployeesData);

    mapper.employeesMapper.mockReturnValue(mockMappedEmployees);

    const result = await employeeAccess.activeEmployee();

    expect(employeeRepository.find).toHaveBeenCalledWith({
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

    expect(mapper.employeesMapper).toHaveBeenCalledWith(mockActiveEmployeesData);

    expect(result).toEqual(mockMappedEmployees);
  });

  it('should return undefined if no active employees are found', async () => {
    
    employeeRepository.find.mockResolvedValue([]);

    const result = await employeeAccess.activeEmployee();

    expect(result).toEqual(undefined);
  });
});
