import { query } from '../database/db';
import { productResolvers } from '../graphql/resolvers/productResolvers';


jest.mock('../database/db', () => ({
    query: jest.fn(),
  }));
describe('get product', () => {
    it('Should return value', async () => {
      const mockRows = {
        data: {
          products: [
            {
              id: 1,
              product_name: "Chocolate Croissant",
              price: 2.50,
              image: "https://example.com/images/chocolate-croissant.jpg",
              day_of_week: "monday"
            },
            {
              id: 2,
              product_name: "Sourdough Bread",
              price: 3.75,
              image: "https://example.com/images/sourdough-bread.jpg",
              day_of_week: "wednesday"
            },
            {
              id: 3,
              product_name: "Apple Pie",
              price: 4.50,
              image: "https://example.com/images/apple-pie.jpg",
              day_of_week: "friday"
            }
          ]
        }
      };
        query.mockResolvedValue({ rows: mockRows });
        const result = await productResolvers.Query.getProduct(null, { id: 1 });
        
            expect(result).toHaveProperty('id');
            expect(result).toHaveProperty('product_name');
            expect(result).toHaveProperty('price');
            expect(result).toHaveProperty('image');
            expect(result).toHaveProperty('day_of_week');        
    })
    it('Should return no product to fetch', async () => {
      const mockRows = [];
      query.mockResolvedValue({ rows: mockRows });
      await expect(productResolvers.Query.getProduct(null, { id: 1 })).rejects.toThrow('no product to fetch');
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