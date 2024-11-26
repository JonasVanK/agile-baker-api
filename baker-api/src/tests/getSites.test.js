import { query } from '../database/db';
import {siteResolvers} from '../graphql/resolvers/siteResolvers';

jest.mock('../database/db', () => ({
    query: jest.fn(),
  }));
describe('get sites', () => {
    it('should return a list of sites', async () => {
      const mockRows = {
        data: {
          sites: [
            {
              id: 1,
              name: "Main Bakery"
            },
            {
              id: 2,
              name: "Downtown Bakery"
            },
            {
              id: 3,
              name: "West End Bakery"
            }
          ]
        }
      };
      
        query.mockResolvedValue({ rows: mockRows });
        const result = await siteResolvers.Query.getSites();
        
        expect(result).toHaveProperty('data.sites');
        expect(Array.isArray(result.data.sites)).toBe(true);
        result.data.sites.forEach((sites) => {
            expect(sites).toHaveProperty('id');
            expect(sites).toHaveProperty('name');
        });
    })
    it('should return no sites to fetch when there are no sites in the database', async () => {
      const mockRows = [];
      query.mockResolvedValue({ rows: mockRows });
      await expect(siteResolvers.Query.getSites()).rejects.toThrow('no sites to fetch');
  })
    it('should return failed to fetch when the database fails', async () => {
        query.mockRejectedValue(new Error('Database query failed'));
        await expect(siteResolvers.Query.getSites()).rejects.toThrow('Failed to fetch sites');
    })
})