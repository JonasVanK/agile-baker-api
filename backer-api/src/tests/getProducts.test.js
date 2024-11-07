import { query } from '../database/db';
import { productResolvers } from '../graphql/resolvers/productResolvers';

//const query2 = jest.fn<typeof query>()

jest.mock('../database/db', () => ({
    query: jest.fn(),
  }));
describe('get products', () => {
    it('Should return values', async () => {
        const mockRows = {
            data: {
              products: [
                { id: 1, productName: "Chocolate Croissant", price: 2.5, image: "https://example.com/images/chocolate-croissant.jpg" },
                { id: 2, productName: "Sourdough Bread", price: 3.75, image: "https://example.com/images/sourdough-bread.jpg" },
                { id: 3, productName: "Apple Pie", price: 4.5, image: "https://example.com/images/apple-pie.jpg" }
              ]
            }
          };
        query.mockResolvedValue({ rows: mockRows });
        const result = await productResolvers.Query.products();
        
        expect(result).toHaveProperty('data.products');
        expect(Array.isArray(result.data.products)).toBe(true);
        result.data.products.forEach((product) => {
            expect(product).toHaveProperty('id');
        });
    })
    it('Should return error', async () => {
        query.mockRejectedValue(new Error('Database query failed'));
        await expect(productResolvers.Query.products()).rejects.toThrow('Failed to fetch products');
    })
})