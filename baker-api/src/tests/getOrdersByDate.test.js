import { query } from '../database/db';
import { orderResolvers } from '../graphql/resolvers/orderResolvers';

jest.mock('../database/db', () => ({
  query: jest.fn(),
}));

describe('getOrdersByDate', () => {

  it('should return failed to fetch when the database fails', async () => {
    query.mockRejectedValue(new Error('Database query failed'));
    await expect(orderResolvers.Query.getOrdersByDate(null, { dte: "2024-11-08" })).rejects.toThrow('Failed to fetch orders');
  });
 
});
