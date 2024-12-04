// import { query } from '../database/db';
// import { productResolvers } from '../graphql/resolvers/productResolvers';


jest.mock('../database/db', () => ({
    query: jest.fn(),
  }));
describe('get products by day of week', () => {
    it('should do nothing', () => {
        expect(true).toBe(true)
      })
    // it('should return products on the given day of the week', async () => {
    //   const mockRows = {
    //     data: {
    //       products: [
    //         {
    //           id: 1,
    //           product_name: "Chocolate Croissant",
    //           price: 2.50,
    //           image: "https://example.com/images/chocolate-croissant.jpg",
    //           day_of_week: "monday"
    //         },
    //         {
    //           id: 2,
    //           product_name: "Sourdough Bread",
    //           price: 3.75,
    //           image: "https://example.com/images/sourdough-bread.jpg",
    //           day_of_week: "wednesday"
    //         },
    //         {
    //           id: 3,
    //           product_name: "Apple Pie",
    //           price: 4.50,
    //           image: "https://example.com/images/apple-pie.jpg",
    //           day_of_week: "friday"
    //         }
    //       ]
    //     }
    //   };
    //     query.mockResolvedValue({ rows: mockRows });
    //     const result = await productResolvers.Query.getProductsByDayOfWeek(null, { day_of_week: 'friday' });
        
    //     expect(result).toHaveProperty('data.products');
    //     expect(Array.isArray(result.data.products)).toBe(true);
    //     result.data.products.forEach((product) => {
    //         expect(product).toHaveProperty('id');
    //         expect(product).toHaveProperty('product_name');
    //         expect(product).toHaveProperty('price');
    //         expect(product).toHaveProperty('image');
    //         expect(product).toHaveProperty('day_of_week');
    //     });
    // })
//     it('should return no products to fetch when there are no products on the given day of the week', async () => {
//       const mockRows = [];
//       query.mockResolvedValue({ rows: mockRows });
//       await expect(productResolvers.Query.getProductsByDayOfWeek(null, { day_of_week: 'friday' })).rejects.toThrow('no products to fetch');
//   })
    // it('should return failed to fetch when the database fails', async () => {
    //     query.mockRejectedValue(new Error('Database query failed'));
    //     await expect(productResolvers.Query.getProductsByDayOfWeek(null, { day_of_week: 'friday' })).rejects.toThrow('Failed to fetch products');
    // })
//     it('should return error when inputting invalid day', async () => {
//       query.mockRejectedValue(new Error('Database query failed'));
//       await expect(productResolvers.Query.getProductsByDayOfWeek(null, { day_of_week: 'friyay' })).rejects.toThrow('Failed to fetch products, friyay is an invalid day_of_week');
//   })
})