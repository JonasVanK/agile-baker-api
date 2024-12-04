import { EmployeeMapperImplementation } from "../services/mappers/employeeMapper";

describe('EmployeeMapperImplementation', () => {
  let employeeMapper;

  beforeEach(() => {
    employeeMapper = new EmployeeMapperImplementation();
  });

  it('should map a single employee to EmployeeReturnType', () => {
    const mockEmployee = {
      people_id: 1,
      is_admin: true,
      image: 'employee1.jpg',
      active: true,
      difficulty: 'medium',
      person: {
        first_name: 'John',
        last_name: 'Doe',
      },
    };

    const mappedEmployee = employeeMapper.employeeMapper(mockEmployee);

    expect(mappedEmployee.id).toBe(mockEmployee.people_id);
    expect(mappedEmployee.is_admin).toBe(mockEmployee.is_admin);
    expect(mappedEmployee.image).toBe(mockEmployee.image);
    expect(mappedEmployee.active).toBe(mockEmployee.active);
    expect(mappedEmployee.difficulty).toBe(mockEmployee.difficulty);
    expect(mappedEmployee.first_name).toBe(mockEmployee.person.first_name);
    expect(mappedEmployee.last_name).toBe(mockEmployee.person.last_name);
  });

  it('should map multiple employees correctly', () => {
    const mockEmployees = [
      {
        people_id: 1,
        is_admin: true,
        image: 'employee1.jpg',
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
        image: 'employee2.jpg',
        active: true,
        difficulty: 'low',
        person: {
          first_name: 'Jane',
          last_name: 'Smith',
        },
      },
    ];

    const mappedEmployees = employeeMapper.employeesMapper(mockEmployees);

    expect(mappedEmployees).toHaveLength(2);

    expect(mappedEmployees[0].id).toBe(mockEmployees[0].people_id);
    expect(mappedEmployees[0].is_admin).toBe(mockEmployees[0].is_admin);
    expect(mappedEmployees[0].image).toBe(mockEmployees[0].image);
    expect(mappedEmployees[0].first_name).toBe(mockEmployees[0].person.first_name);
    expect(mappedEmployees[0].last_name).toBe(mockEmployees[0].person.last_name);

    expect(mappedEmployees[1].id).toBe(mockEmployees[1].people_id);
    expect(mappedEmployees[1].is_admin).toBe(mockEmployees[1].is_admin);
    expect(mappedEmployees[1].image).toBe(mockEmployees[1].image);
    expect(mappedEmployees[1].first_name).toBe(mockEmployees[1].person.first_name);
    expect(mappedEmployees[1].last_name).toBe(mockEmployees[1].person.last_name);
  });
});
