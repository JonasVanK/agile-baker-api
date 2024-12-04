import { siteResolvers } from "../graphql/resolvers/siteResolvers";
import { siteAccess } from "../services/dependencyInjectionService";

jest.mock("../services/dependencyInjectionService", () => ({
  siteAccess: {
    sites: jest.fn(),
  },
}));

describe("siteResolvers.Query.getSites", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns a list of sites when data is available", async () => {
    // Mock data
    const mockSites = [
      { id: 1, name: "Site A" },
      { id: 2, name: "Site B" },
    ];

    // Mock the `sites` method
    siteAccess.sites.mockResolvedValue(mockSites);

    // Call the resolver
    const result = await siteResolvers.Query.getSites();

    // Assertions
    expect(result).toEqual(mockSites);
    expect(siteAccess.sites).toHaveBeenCalled();
  });

  it("throws an error when no sites are available", async () => {
    // Mock the `sites` method to return an empty array
    siteAccess.sites.mockResolvedValue([]);

    // Call the resolver and expect an error
    await expect(siteResolvers.Query.getSites()).rejects.toThrow(
      "Failed to fetch sites, no sites to fetch"
    );
    expect(siteAccess.sites).toHaveBeenCalled();
  });

  it("throws an error when an unexpected error occurs", async () => {
    // Mock the `sites` method to throw an error
    siteAccess.sites.mockRejectedValue(new Error("Database error"));

    // Call the resolver and expect an error
    await expect(siteResolvers.Query.getSites()).rejects.toThrow(
      "Failed to fetch sites, unexpected error occurred"
    );
    expect(siteAccess.sites).toHaveBeenCalled();
  });
});
