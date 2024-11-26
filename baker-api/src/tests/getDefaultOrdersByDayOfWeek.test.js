import { query } from '../database/db';
import {defaultOrderResolvers} from '../graphql/resolvers/defaultOrderResolvers';


jest.mock('../database/db', () => ({
    query: jest.fn(),
  }));
describe('get default orders by day of week', () => {
    it('Should return value', async () => {
      const mockRows = [
        { default_order_id: 1, site_id: 1, day_of_week: "monday", product_id: 1, product_name: "patat", price: 2.5, image: "https://test1", amount: 1 },
        { default_order_id: 1, site_id: 2, day_of_week: "monday", product_id: 2, product_name: "friet", price: 2, image: "https://test2", amount: 3 },
        { default_order_id: 2, site_id: 3, day_of_week: "monday", product_id: 1, product_name: "patat", price: 2.5, image: "https://test1", amount: 5 },
        { default_order_id: 3, site_id: 4, day_of_week: "monday", product_id: 1, product_name: "patat", price: 2.5, image: "https://test1", amount: 1 },
      ];
        query.mockResolvedValue({ rows: mockRows });
        const result = await defaultOrderResolvers.Query.getDefaultOrdersByDayOfWeek(null, { day_of_week: "monday" });
        expect(Array.isArray(result)).toBe(true);
        result.forEach((default_order) => {
            expect(default_order).toHaveProperty('id');
            expect(default_order).toHaveProperty('site_id');
            expect(default_order).toHaveProperty('day_of_week');
            expect(default_order.day_of_week).toBe('monday')
            expect(default_order).toHaveProperty('products');
            expect(Array.isArray(default_order.products)).toBe(true)
            default_order.products.forEach((product) => {
                expect(product).toHaveProperty('id');
                expect(product).toHaveProperty('product_name');
                expect(product).toHaveProperty('day_of_week');
                expect(product).toHaveProperty('price');
                expect(product).toHaveProperty('image');
                expect(product).toHaveProperty('day_of_week');
                expect(product).toHaveProperty('amount');
            })
        });    
    })
    it('Should return error', async () => {
        query.mockRejectedValue(new Error('Database query failed'));
        await expect(defaultOrderResolvers.Query.getDefaultOrdersByDayOfWeek(null, { day_of_week: "monday" })).rejects.toThrow('Failed to fetch default orders');
    })
    it('Should return no default orders error', async () => {
        const mockRows = [];
          query.mockResolvedValue({ rows: mockRows });
          await expect(defaultOrderResolvers.Query.getDefaultOrdersByDayOfWeek(null, { day_of_week: "monday" })).rejects.toThrow('Failed to fetch default orders, no default orders to fetch')
    })
    it('Should return invalid day of week error', async () => {
        const mockRows = [];
          query.mockResolvedValue({ rows: mockRows });
          await expect(defaultOrderResolvers.Query.getDefaultOrdersByDayOfWeek(null, { day_of_week: "-1" })).rejects.toThrow('-1 is an invalid day_of_week')
    })
    it('Should return invalid day of week error when day of week is not given', async () => {
        const mockRows = [];
          query.mockResolvedValue({ rows: mockRows });
          await expect(defaultOrderResolvers.Query.getDefaultOrdersByDayOfWeek(null, { i: 1 })).rejects.toThrow('Failed to fetch default orders, set day_of_week to fetch default orders')
    })
})