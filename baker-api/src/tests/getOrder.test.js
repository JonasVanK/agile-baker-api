// import { query } from '../database/db';
import { orderResolvers } from '../graphql/resolvers/orderResolvers';

jest.mock('../database/db', () => ({
  query: jest.fn(),
}));

describe('getOrder', () => {

  it('should return an invalid id error', async () => {
    await expect(orderResolvers.Query.getOrder(null, { id: -1 })).rejects.toThrow('Failed to fetch order, -1 is an invalid id');
  });

});
