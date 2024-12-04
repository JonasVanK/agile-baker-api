import { query } from '../database/db';
import { defaultOrderResolvers } from '../graphql/resolvers/defaultOrderResolvers';


jest.mock('../database/db', () => ({
  query: jest.fn(),
}));
describe('get default order', () => {

  it('should return invalid id error when an invalid id is given', async () => {
    const mockRows = [];
    query.mockResolvedValue({ rows: mockRows });
    await expect(defaultOrderResolvers.Query.getDefaultOrder(null, { id: -1 })).rejects.toThrow('-1 is an invalid id')
  })
  it('should return invalid id error when id is not given', async () => {
    const mockRows = [];
    query.mockResolvedValue({ rows: mockRows });
    await expect(defaultOrderResolvers.Query.getDefaultOrder(null, { i: 1 })).rejects.toThrow('Failed to fetch default order, undefined is an invalid id')
  })
})