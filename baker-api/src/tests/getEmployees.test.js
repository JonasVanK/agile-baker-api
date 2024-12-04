import { employeeResolvers } from "../graphql/resolvers/employeeResolvers";
import { employeeAccess } from "../services/dependencyInjectionService";

jest.mock("../services/dependencyInjectionService", () => ({
  employeeAccess: {
    employees: jest.fn(),
  },
}));

describe("employeeResolvers.Query.getEmployees", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns a list of employees when employees are present in the database", async () => {
    const mockEmployees = [
      { id: 1, first_name: "Thibe", last_name: "p", difficulty: true, active: true, image: "https://test1" },
      { id: 2, first_name: "Pjot", last_name: "b", difficulty: true, active: true, image: "https://test2" },
    ];

    employeeAccess.employees.mockResolvedValue(mockEmployees);

    const result = await employeeResolvers.Query.getEmployees();

    expect(result).toEqual(mockEmployees);
    expect(employeeAccess.employees).toHaveBeenCalledTimes(1);
  });

  it("throws an error when no employees are found", async () => {
    employeeAccess.employees.mockResolvedValue([]);

    await expect(employeeResolvers.Query.getEmployees()).rejects.toThrow(
      "Failed to fetch employees, no employees to fetch"
    );

    expect(employeeAccess.employees).toHaveBeenCalledTimes(1);
  });

  it("throws an error when the data access layer fails", async () => {
    const dbError = new Error("Database query failed");

    employeeAccess.employees.mockRejectedValue(dbError);

    await expect(employeeResolvers.Query.getEmployees()).rejects.toThrow(
      "Failed to fetch employees, unexpected error occurred"
    );

    expect(employeeAccess.employees).toHaveBeenCalledTimes(1);
  });
});
