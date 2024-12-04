import { query } from '../database/db';
import { orderResolvers } from '../graphql/resolvers/orderResolvers';

jest.mock('../database/db', () => ({
  query: jest.fn(),
}));

describe('getOrdersByDate', () => {
  // it('should return orders with their associated data of the given date', async () => {
  //   const mockRows = [
  //     {
  //       order_id: 1,
  //       price: 25.50,
  //       paid: true,
  //       completed: false,
  //       order_placed_date: '2024-11-08T14:30:00.000Z',
  //       order_date: '2024-11-09T10:00:00.000Z',
  //       order_handled_date: '2024-11-10T16:00:00.000Z',
  //       payment_type: 'Credit Card',
  //       person_id: 1,
  //       first_name: 'John',
  //       last_name: 'Doe',
  //       created_employee_id: 2,
  //       created_employee_is_admin: false,
  //       created_employee_image: 'https://example.com/employee1.jpg',
  //       created_employee_active: true,
  //       created_employee_difficulty: 3,
  //     },
  //     {
  //       order_id: 2,
  //       price: 25.50,
  //       paid: true,
  //       completed: true,
  //       order_placed_date: '2024-11-08T14:30:00.000Z',
  //       order_date: '2024-11-09T10:00:00.000Z',
  //       order_handled_date: null,
  //       payment_type: 'Credit Card',
  //       created_employee_id: 2,
  //       created_employee_is_admin: false,
  //       created_employee_image: 'https://example.com/employee1.jpg',
  //       created_employee_active: true,
  //       created_employee_difficulty: 3,
  //       handled_employee_id: 3,
  //       handled_employee_is_admin: true,
  //       handled_employee_image: 'https://example.com/employee2.jpg',
  //       handled_employee_active: true,
  //       handled_employee_difficulty: 2,
  //       site_id: 1,
  //       site_name: 'Main Bakery',
  //     },
  //   ];

  //   query.mockResolvedValue({ rows: mockRows });

  //   const result = await orderResolvers.Query.getOrdersByDate(null, { date: "2024-11-08" });
  //   result.forEach((order) => {
  //     expect(order).toHaveProperty('id');
  //     expect(order).toHaveProperty('price');
  //     expect(order).toHaveProperty('paid');
  //     expect(order).toHaveProperty('completed');
  //     expect(order).toHaveProperty('order_placed_date');
  //     expect(order).toHaveProperty('order_handled_date');
  //     expect(order).toHaveProperty('payment_type');

  //     order.products.forEach((product) => {
  //       expect(product).toHaveProperty('id');
  //       expect(product).toHaveProperty('product_name');
  //       expect(product).toHaveProperty('price');
  //       expect(product).toHaveProperty('image');
  //       expect(product).toHaveProperty('day_of_week');
  //       expect(product).toHaveProperty('amount');
  //     })

  //     if (order.people) {
  //       expect(order.people).toHaveProperty('id');
  //       expect(order.people).toHaveProperty('first_name');
  //       expect(order.people).toHaveProperty('last_name');
  //     }

  //     expect(order.employees_created_order).toHaveProperty('people_id');
  //     expect(order.employees_created_order).toHaveProperty('is_admin');
  //     expect(order.employees_created_order).toHaveProperty('image');
  //     expect(order.employees_created_order).toHaveProperty('active');
  //     expect(order.employees_created_order).toHaveProperty('difficulty');

  //     if (order.employees_handled_order) {
  //       expect(order.employees_handled_order).toHaveProperty('people_id');
  //       expect(order.employees_handled_order).toHaveProperty('is_admin');
  //       expect(order.employees_handled_order).toHaveProperty('image');
  //       expect(order.employees_handled_order).toHaveProperty('active');
  //       expect(order.employees_handled_order).toHaveProperty('difficulty');
  //     }
  //     if (order.site) {
  //       expect(order.site).toHaveProperty('id');
  //       expect(order.site).toHaveProperty('name');
  //     }
  //   });
  // });
  // it('should return orders with their associated data even if products are empty', async () => {
  //   const mockRows = [
  //     {
  //       order_id: 1,
  //       price: 25.50,
  //       paid: true,
  //       completed: false,
  //       order_placed_date: '2024-11-08T14:30:00.000Z',
  //       order_date: '2024-11-09T10:00:00.000Z',
  //       order_handled_date: '2024-11-10T16:00:00.000Z',
  //       payment_type: 'Credit Card',
  //       person_id: 1,
  //       first_name: 'John',
  //       last_name: 'Doe',
  //       created_employee_id: 2,
  //       created_employee_is_admin: false,
  //       created_employee_image: 'https://example.com/employee1.jpg',
  //       created_employee_active: true,
  //       created_employee_difficulty: 3,
  //     },
  //     {
  //       order_id: 2,
  //       price: 25.50,
  //       paid: true,
  //       completed: true,
  //       order_placed_date: '2024-11-08T14:30:00.000Z',
  //       order_date: '2024-11-09T10:00:00.000Z',
  //       order_handled_date: null,
  //       payment_type: 'Credit Card',
  //       created_employee_id: 2,
  //       created_employee_is_admin: false,
  //       created_employee_image: 'https://example.com/employee1.jpg',
  //       created_employee_active: true,
  //       created_employee_difficulty: 3,
  //       handled_employee_id: 3,
  //       handled_employee_is_admin: true,
  //       handled_employee_image: 'https://example.com/employee2.jpg',
  //       handled_employee_active: true,
  //       handled_employee_difficulty: 2,
  //       site_id: 1,
  //       site_name: 'Main Bakery',
  //     },
  //   ];

  //   query.mockResolvedValue({ rows: mockRows });

  //   const result = await orderResolvers.Query.getOrdersByDate(null, { date: "2024-11-08" });
  //   result.forEach((order) => {
  //     expect(order).toHaveProperty('id');
  //     expect(order).toHaveProperty('price');
  //     expect(order).toHaveProperty('paid');
  //     expect(order).toHaveProperty('completed');
  //     expect(order).toHaveProperty('order_placed_date');
  //     expect(order).toHaveProperty('order_date');
  //     expect(order).toHaveProperty('order_handled_date');
  //     expect(order).toHaveProperty('payment_type');

  //     expect(order.products).toStrictEqual([]);

  //     if (order.people) {
  //       expect(order.people).toHaveProperty('id');
  //       expect(order.people).toHaveProperty('first_name');
  //       expect(order.people).toHaveProperty('last_name');
  //     }

  //     expect(order.employees_created_order).toHaveProperty('people_id');
  //     expect(order.employees_created_order).toHaveProperty('is_admin');
  //     expect(order.employees_created_order).toHaveProperty('image');
  //     expect(order.employees_created_order).toHaveProperty('active');
  //     expect(order.employees_created_order).toHaveProperty('difficulty');

  //     if (order.employees_handled_order) {
  //       expect(order.employees_handled_order).toHaveProperty('people_id');
  //       expect(order.employees_handled_order).toHaveProperty('is_admin');
  //       expect(order.employees_handled_order).toHaveProperty('image');
  //       expect(order.employees_handled_order).toHaveProperty('active');
  //       expect(order.employees_handled_order).toHaveProperty('difficulty');
  //     }
  //     if (order.site) {
  //       expect(order.site).toHaveProperty('id');
  //       expect(order.site).toHaveProperty('name');
  //     }
  //   });
  // });
  // it('should return no orders to fetch when there are no orders on the given date', async () => {
  //   query.mockResolvedValue({ rows: [] });
  //   await expect(orderResolvers.Query.getOrdersByDate(null, { date: "2024-01-08" })).rejects.toThrow('no orders to fetch');
  // });
  it('should return failed to fetch when the database fails', async () => {
    query.mockRejectedValue(new Error('Database query failed'));
    await expect(orderResolvers.Query.getOrdersByDate(null, { dte: "2024-11-08" })).rejects.toThrow('Failed to fetch orders');
  });
  // it('should add products to orders if product_id is present', async () => {
  //   const mockRows = [
  //     {
  //       order_id: 1,
  //       price: 25.50,
  //       paid: true,
  //       completed: false,
  //       order_placed_date: '2024-11-08T14:30:00.000Z',
  //       order_date: '2024-11-09T10:00:00.000Z',
  //       order_handled_date: '2024-11-10T16:00:00.000Z',
  //       payment_type: 'Credit Card',
  //       person_id: 1,
  //       first_name: 'John',
  //       last_name: 'Doe',
  //       created_employee_id: 2,
  //       created_employee_is_admin: false,
  //       created_employee_image: 'https://example.com/employee1.jpg',
  //       created_employee_active: true,
  //       created_employee_difficulty: 3,
  //       product_id: 101,
  //       product_name: 'Croissant',
  //       product_price: 1.50,
  //       product_image: 'https://example.com/croissant.jpg',
  //       day_of_week: 'monday',
  //       amount: 3
  //     },
  //   ];

  //   query.mockResolvedValue({ rows: mockRows });

  //   const result = await orderResolvers.Query.getOrdersByDate(null, { date: '2024-11-08' }),

  //     order = result.find(order => order.id === 1);
  //   expect(order.products).toHaveLength(1);
  //   expect(order.products[0]).toEqual({
  //     id: 101,
  //     product_name: 'Croissant',
  //     price: 1.50,
  //     image: 'https://example.com/croissant.jpg',
  //     day_of_week: 'monday',
  //     amount: 3
  //   });
  // });
  // it('should throw an unexpected error for unexpected exceptions', async () => {
    
  //   query.mockImplementation(() => {throw new Error('Database connection failed')});
  //   await expect(
  //     orderResolvers.Query.getOrdersByDate(null, { date: '2024-11-08' })
  //   ).rejects.toThrow('Failed to fetch orders, unexpected error occurred');
  // });
});
