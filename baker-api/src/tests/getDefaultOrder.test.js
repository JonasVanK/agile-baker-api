import { query } from '../database/db';
import { defaultOrderResolvers } from '../graphql/resolvers/defaultOrderResolvers';


jest.mock('../database/db', () => ({
  query: jest.fn(),
}));
describe('get default order', () => {
//   it('should return a default order with id 1', async () => {
//     const mockRows = [
//       { default_order_id: 1, site_id: 1, day_of_week: "monday", product_id: 1, product_name: "patat", price: 2.5, image: "https://test1", amount: 1 },
//     ];
//     query.mockResolvedValue({ rows: mockRows });
//     const result = await defaultOrderResolvers.Query.getDefaultOrder(null, { id: 1 });
//     expect(result).toHaveProperty('id');
//     expect(result).toHaveProperty('site_id');
//     expect(result).toHaveProperty('day_of_week');
//     expect(result.day_of_week).toBe('monday')
//     expect(result).toHaveProperty('products');
//     expect(Array.isArray(result.products)).toBe(true)
//     result.products.forEach((product) => {
//       expect(product).toHaveProperty('id');
//       expect(product).toHaveProperty('product_name');
//       expect(product).toHaveProperty('day_of_week');
//       expect(product).toHaveProperty('price');
//       expect(product).toHaveProperty('image');
//       expect(product).toHaveProperty('day_of_week');
//       expect(product).toHaveProperty('amount');
//     })
//   })
//   it('should return failed to fetch when the database fails', async () => {
//     query.mockRejectedValue(new Error('Database query failed'));
//     await expect(defaultOrderResolvers.Query.getDefaultOrder(null, { id: 1 })).rejects.toThrow('Failed to fetch default order');
//   })
//   it('should return no default order with id 1 exists error when id does not exists', async () => {
//     const mockRows = [];
//     query.mockResolvedValue({ rows: mockRows });
//     await expect(defaultOrderResolvers.Query.getDefaultOrder(null, { id: 1 })).rejects.toThrow('Failed to fetch default order, no default order with id 1 exists')
//   })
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