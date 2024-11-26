import { query } from '../database/db';
import {siteResolvers} from '../graphql/resolvers/siteResolvers';


jest.mock('../database/db', () => ({
    query: jest.fn(),
  }));
describe('get product', () => {
    it('should return a product with a given id', async () => {
      const mockRows = [
            {
              id: 1,
              name: "vogel ding",
            },
          ];
        query.mockResolvedValue({ rows: mockRows });
        const result = await siteResolvers.Query.getSite(null, { id: 1 });
            expect(result).toHaveProperty('id');
            expect(result).toHaveProperty('name');  
            expect(result.id).toBe(1);     
    })
    it('should return no site to fetch when there is no site with given id', async () => {
      const mockRows = [];
      query.mockResolvedValue({ rows: mockRows });
      await expect(siteResolvers.Query.getSite(null, { id: 1 })).rejects.toThrow('no site to fetch');
  })
    it('should return failed to fetch when the database fails', async () => {
        query.mockRejectedValue(new Error('Database query failed'));
        await expect(siteResolvers.Query.getSite(null, { id: 1 })).rejects.toThrow('Failed to fetch site');
    })
    it('should return error when inputing invalid id', async () => {
      query.mockRejectedValue(new Error('Database query failed'));
      await expect(siteResolvers.Query.getSite(null, { id: -69 })).rejects.toThrow('-69 is an invalid id');
  })
})