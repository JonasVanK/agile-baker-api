import { query } from '../database/db';
import { defaultOrderResolvers } from '../graphql/resolvers/defaultOrderResolvers';


jest.mock('../database/db', () => ({
  query: jest.fn(),
}));
describe('get default orders', () => {

  it('should return invalid id error when the id is invalid', async () => {
    const mockRows = [];
    query.mockResolvedValue({ rows: mockRows });
    await expect(defaultOrderResolvers.Query.getDefaultOrdersBySite(null, { id: -1 })).rejects.toThrow('-1 is an invalid id')
  })
  it('should return invalid id error when id is not given', async () => {
    const mockRows = [];
    query.mockResolvedValue({ rows: mockRows });
    await expect(defaultOrderResolvers.Query.getDefaultOrdersBySite(null, { i: 1 })).rejects.toThrow('Failed to fetch default orders, undefined is an invalid id')
  })
})