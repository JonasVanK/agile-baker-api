import { query } from '../database/db';
import { defaultOrderResolvers } from '../graphql/resolvers/defaultOrderResolvers';


jest.mock('../database/db', () => ({
  query: jest.fn(),
}));
describe('get default orders by day of week', () => {

  it('should return invalid day of week error when the given day of week is invalid', async () => {
    const mockRows = [];
    query.mockResolvedValue({ rows: mockRows });
    await expect(defaultOrderResolvers.Query.getDefaultOrdersByDayOfWeek(null, { day_of_week: "-1" })).rejects.toThrow('-1 is an invalid day_of_week')
  })

})