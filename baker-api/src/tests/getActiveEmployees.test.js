import { employeeResolvers } from "../graphql/resolvers/employeeResolvers";
import { employeeAccess } from "../services/dependencyInjectionService";

jest.mock("../services/dependencyInjectionService", () => ({
  employeeAccess: {
    activeEmployee: jest.fn(),
  },
}));

describe("employeeResolvers.Query.getActiveEmployees", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return active employees", async () => {
    const mockActiveEmployees = [
      { id: 1, first_name: "Thibe", last_name: "p", difficulty: true, active: true, image: "https://test1" },
      { id: 3, first_name: "Robin", last_name: "b", difficulty: true, active: true, image: "https://test3" },
      { id: 4, first_name: "Jonas", last_name: "v", difficulty: true, active: true, image: "https://test4" },
    ];

    employeeAccess.activeEmployee.mockResolvedValue(mockActiveEmployees);

    const result = await employeeResolvers.Query.getActiveEmployees();

    expect(result).toEqual(mockActiveEmployees);
    expect(employeeAccess.activeEmployee).toHaveBeenCalledTimes(1);
  });

  it("should throw an error when no active employees are found", async () => {
    employeeAccess.activeEmployee.mockResolvedValue([]);

    await expect(employeeResolvers.Query.getActiveEmployees()).rejects.toThrow(
      "Failed to fetch employees, no active employees"
    );

    expect(employeeAccess.activeEmployee).toHaveBeenCalledTimes(1);
  });

  it("should throw an error when the database fails", async () => {
    const dbError = new Error("Database query failed");

    employeeAccess.activeEmployee.mockRejectedValue(dbError);

    await expect(employeeResolvers.Query.getActiveEmployees()).rejects.toThrow(
      "Failed to fetch employees, unexpected error occurred"
    );

    expect(employeeAccess.activeEmployee).toHaveBeenCalledTimes(1);
  });
});
