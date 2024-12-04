import { query } from '../database/db';
import { defaultOrderResolvers } from '../graphql/resolvers/defaultOrderResolvers';


jest.mock('../database/db', () => ({
  query: jest.fn(),
}));
describe('get default orders', () => {
//   it('should return default orders of a site with a given site id', async () => {
//     const mockRows = [
//       { default_order_id: 1, site_id: 1, day_of_week: "monday", product_id: 1, product_name: "patat", price: 2.5, image: "https://test1", amount: 1 },
//       { default_order_id: 1, site_id: 1, day_of_week: "monday", product_id: 2, product_name: "friet", price: 2, image: "https://test2", amount: 3 },
//       { default_order_id: 2, site_id: 1, day_of_week: "tuesday", product_id: 1, product_name: "patat", price: 2.5, image: "https://test1", amount: 5 },
//       { default_order_id: 3, site_id: 1, day_of_week: "wednesday", product_id: 1, product_name: "patat", price: 2.5, image: "https://test1", amount: 1 },
//     ];
//     query.mockResolvedValue({ rows: mockRows });
//     const result = await defaultOrderResolvers.Query.getDefaultOrdersBySite(null, { id: 1 });
//     expect(Array.isArray(result)).toBe(true);
//     result.forEach((default_order) => {
//       expect(default_order).toHaveProperty('id');
//       expect(default_order).toHaveProperty('site_id');
//       expect(default_order).toHaveProperty('day_of_week');
//       expect(default_order).toHaveProperty('products');
//       expect(Array.isArray(default_order.products)).toBe(true)
//       default_order.products.forEach((product) => {
//         expect(product).toHaveProperty('id');
//         expect(product).toHaveProperty('product_name');
//         expect(product).toHaveProperty('day_of_week');
//         expect(product).toHaveProperty('price');
//         expect(product).toHaveProperty('image');
//         expect(product).toHaveProperty('day_of_week');
//         expect(product).toHaveProperty('amount');
//       })
//     });
//   })
//   it('should return failed to fetch when the database fails', async () => {
//     query.mockRejectedValue(new Error('Database query failed'));
//     await expect(defaultOrderResolvers.Query.getDefaultOrdersBySite(null, { id: 1 })).rejects.toThrow('Failed to fetch default orders');
//   })
//   it('should return no default order exists error when there are no default orders for the requested site', async () => {
//     const mockRows = [];
//     query.mockResolvedValue({ rows: mockRows });
//     await expect(defaultOrderResolvers.Query.getDefaultOrdersBySite(null, { id: 1 })).rejects.toThrow('Failed to fetch default orders, no default orders to fetch')
//   })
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