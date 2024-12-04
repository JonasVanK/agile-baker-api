import { employeeResolvers } from "../graphql/resolvers/employeeResolvers";
import { employeeAccess } from "../services/dependencyInjectionService";

jest.mock("../services/dependencyInjectionService", () => ({
  employeeAccess: {
    employeeById: jest.fn(),
  },
}));

describe("employeeResolvers.Query.getEmployee", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns an employee when a valid ID is provided", async () => {
    const mockEmployee = {
      id: 1,
      first_name: "Thibe",
      last_name: "p",
      difficulty: true,
      active: true,
      image: "https://test1",
    };

    employeeAccess.employeeById.mockResolvedValue(mockEmployee);

    const result = await employeeResolvers.Query.getEmployee(null, { id: 1 });

    expect(result).toEqual(mockEmployee);
    expect(employeeAccess.employeeById).toHaveBeenCalledWith(1);
  });

  it("throws an error when no employee is found for the given ID", async () => {
    employeeAccess.employeeById.mockResolvedValue(null);

    await expect(
      employeeResolvers.Query.getEmployee(null, { id: 1 })
    ).rejects.toThrow(
      "Failed to fetch employee, no employee with id 1 exists"
    );

    expect(employeeAccess.employeeById).toHaveBeenCalledWith(1);
  });

  it("throws an error when an invalid ID is provided", async () => {
    const invalidId = -1;

    await expect(
      employeeResolvers.Query.getEmployee(null, { id: invalidId })
    ).rejects.toThrow(`Failed to fetch employee, ${invalidId} is an invalid id`);

    expect(employeeAccess.employeeById).not.toHaveBeenCalled();
  });

  it("throws an error when the data access layer fails", async () => {
    const dbError = new Error("Database query failed");

    employeeAccess.employeeById.mockRejectedValue(dbError);

    await expect(
      employeeResolvers.Query.getEmployee(null, { id: 1 })
    ).rejects.toThrow(
      "Failed to fetch employee, unexpected error occurred"
    );

    expect(employeeAccess.employeeById).toHaveBeenCalledWith(1);
  });
});
