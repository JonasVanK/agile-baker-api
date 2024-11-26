import { query } from '../database/db';
import { productResolvers } from '../graphql/resolvers/productResolvers';


jest.mock('../database/db', () => ({
    query: jest.fn(),
  }));
describe('get product', () => {
    it('Should return value', async () => {
      const mockRows = [
            {
              id: 1,
              product_name: "Chocolate Croissant",
              price: 2.50,
              image: "https://example.com/images/chocolate-croissant.jpg",
              day_of_week: "monday"
            },
          ];
        query.mockResolvedValue({ rows: mockRows });
        const result = await productResolvers.Query.getProduct(null, { id: 1 });
            expect(result).toHaveProperty('id');
            expect(result).toHaveProperty('product_name');
            expect(result).toHaveProperty('price');
            expect(result).toHaveProperty('image');
            expect(result).toHaveProperty('day_of_week');   
            expect(result.id).toBe(1);     
    })
    it('Should return no product to fetch', async () => {
      const mockRows = [];
      query.mockResolvedValue({ rows: mockRows });
      await expect(productResolvers.Query.getProduct(null, { id: 1 })).rejects.toThrow('Failed to fetch product, no product with id 1 exists');
  })
    it('Should return error', async () => {
        query.mockRejectedValue(new Error('Database query failed'));
        await expect(productResolvers.Query.getProduct(null, { id: 1 })).rejects.toThrow('Failed to fetch product');
    })
    it('Should return error when inputting invalid id', async () => {
      query.mockRejectedValue(new Error('Database query failed'));
      await expect(productResolvers.Query.getProduct(null, { id: -69 })).rejects.toThrow('-69 is an invalid id');
  })
})