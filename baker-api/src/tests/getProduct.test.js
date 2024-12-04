import { query } from '../database/db';
import { productResolvers } from '../graphql/resolvers/productResolvers';


jest.mock('../database/db', () => ({
  query: jest.fn(),
}));
describe('get product', () => {

  it('should return error when inputing invalid id', async () => {
    query.mockRejectedValue(new Error('Database query failed'));
    await expect(productResolvers.Query.getProduct(null, { id: -69 })).rejects.toThrow('-69 is an invalid id');
  })
})