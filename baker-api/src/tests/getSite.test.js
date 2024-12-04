import { siteResolvers } from "../graphql/resolvers/siteResolvers";
import { siteAccess } from "../services/dependencyInjectionService";

jest.mock("../services/dependencyInjectionService", () => ({
  siteAccess: {
    siteById: jest.fn(),
  },
}));

describe('siteResolvers', () => {
  describe('Query: getSite', () => {
    it('should return a site when a valid id is provided', async () => {
      const mockSite = { id: 1, name: 'Test Site' };
      siteAccess.siteById.mockResolvedValue(mockSite);

      const result = await siteResolvers.Query.getSite(null, { id: 1 });

      expect(result).toEqual(mockSite);
      expect(siteAccess.siteById).toHaveBeenCalledWith(1);
    });

    it('should throw an error if site does not exist', async () => {
      siteAccess.siteById.mockResolvedValue(null);

      try {
        await siteResolvers.Query.getSite(null, { id: 1 });
      } catch (err) {
        expect(err.message).toBe('Failed to fetch site, no site to fetch');
      }
    });

    it('should throw an error if the id is invalid', async () => {
      try {
        await siteResolvers.Query.getSite(null, { id: 'invalid' });
      } catch (err) {
        expect(err.message).toBe('Failed to fetch site, invalid is an invalid id');
      }
    });
  });
});
