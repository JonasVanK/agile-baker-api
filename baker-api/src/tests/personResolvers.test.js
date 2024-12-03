import { personResolvers } from "../graphql/resolvers/personResolvers";
import { personAccess } from "../services/dependencyInjectionService";

jest.mock("../services/dependencyInjectionService", () => ({
  personAccess: {
    people: jest.fn(),
  },
}));

describe("personResolvers.getPeople", () => {
  it("should return people when data is available", async () => {
    // Mock data
    const mockPeople = [
      { id: 1, first_name: "John", last_name: "Doe" },
      { id: 2, first_name: "Jane", last_name: "Smith" },
    ];

    // Mock the `people` method
    personAccess.people.mockResolvedValue(mockPeople);
    // Call the resolver
    const result = await personResolvers.Query.getPeople();

    // Assertions
    expect(result).toEqual(mockPeople);
    expect(personAccess.people).toHaveBeenCalledTimes(1);
  });

  it("should throw an error when no data is available", async () => {
    // Mock the `people` method to return an empty array
    personAccess.people.mockResolvedValue([]);

    // Call the resolver and expect an error
    await expect(personResolvers.Query.getPeople()).rejects.toThrow(
      "Failed to fetch people, no people to fetch"
    );
  });

  it("should handle unexpected errors gracefully", async () => {
    // Mock the `people` method to throw an error
    personAccess.people.mockRejectedValue(new Error("Database error"));

    // Call the resolver and expect an error
    await expect(personResolvers.Query.getPeople()).rejects.toThrow(
      "Failed to fetch people, unexpected error occurred"
    );
  });
});
