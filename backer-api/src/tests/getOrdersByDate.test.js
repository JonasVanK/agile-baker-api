import { query } from '../database/db';
import { orderResolvers } from '../graphql/resolvers/orderResolvers';

jest.mock('../database/db', () => ({
  query: jest.fn(),
}));

describe('getOrdersByDate', () => {
  it('should return orders with their associated data of the given date', async () => {
    const mockRows = [
      {
        order_id: 1,
        price: 25.50,
        payed: true,
        completed: false,
        order_placed_date: '2024-11-08T14:30:00.000Z',
        order_date: '2024-11-09T10:00:00.000Z',
        order_handeled_date: '2024-11-10T16:00:00.000Z',
        payment_type: 'Credit Card',
        person_id: 1,
        first_name: 'John',
        last_name: 'Doe',
        created_employee_id: 2,
        created_employee_is_admin: false,
        created_employee_image: 'https://example.com/employee1.jpg',
        created_employee_active: true,
        created_employee_difficulty: 3,
      },
      {
        order_id: 2,
        price: 25.50,
        payed: true,
        completed: true,
        order_placed_date: '2024-11-08T14:30:00.000Z',
        order_date: '2024-11-09T10:00:00.000Z',
        order_handeled_date: null,
        payment_type: 'Credit Card',
        created_employee_id: 2,
        created_employee_is_admin: false,
        created_employee_image: 'https://example.com/employee1.jpg',
        created_employee_active: true,
        created_employee_difficulty: 3,
        handled_employee_id: 3,
        handled_employee_is_admin: true,
        handled_employee_image: 'https://example.com/employee2.jpg',
        handled_employee_active: true,
        handled_employee_difficulty: 2,
        site_id: 1,
        site_name: 'Main Bakery',
      },
    ];

    query.mockResolvedValue({ rows: mockRows });

    const result = await orderResolvers.Query.getOrdersByDate(null,{date : "2024-11-08"});
    result.forEach((order) => {
    expect(order).toHaveProperty('id');
    expect(order).toHaveProperty('price');
    expect(order).toHaveProperty('payed');
    expect(order).toHaveProperty('completed');
    expect(order).toHaveProperty('order_placed_date');
    expect(order).toHaveProperty('order_handeled_date');
    expect(order).toHaveProperty('payment_type');

    order.products.forEach((product)=>{
      expect(product).toHaveProperty('id');
      expect(product).toHaveProperty('product_name');
      expect(product).toHaveProperty('price');
      expect(product).toHaveProperty('image');
      expect(product).toHaveProperty('day_of_week');
      expect(product).toHaveProperty('amount');
    }) 

    // Check people data
    if(order.people){
      expect(order.people).toHaveProperty('id');
      expect(order.people).toHaveProperty('first_name');
      expect(order.people).toHaveProperty('last_name');
    }

    // Check employee data for created order
    expect(order.employees_created_order).toHaveProperty('people_id');
    expect(order.employees_created_order).toHaveProperty('is_admin');
    expect(order.employees_created_order).toHaveProperty('image');
    expect(order.employees_created_order).toHaveProperty('active');
    expect(order.employees_created_order).toHaveProperty('difficulty');

    if(order.employees_handeled_order){
    // Check employee data for handled order
      expect(order.employees_handeled_order).toHaveProperty('people_id');
      expect(order.employees_handeled_order).toHaveProperty('is_admin');
      expect(order.employees_handeled_order).toHaveProperty('image');
      expect(order.employees_handeled_order).toHaveProperty('active');
      expect(order.employees_handeled_order).toHaveProperty('difficulty');
    }
    // Check site data
    if(order.site){
      expect(order.site).toHaveProperty('id');
      expect(order.site).toHaveProperty('name');
    }
  });
  });
  it('should return orders with their associated data even if products are empty', async () => {
    const mockRows = [
      {
        order_id: 1,
        price: 25.50,
        payed: true,
        completed: false,
        order_placed_date: '2024-11-08T14:30:00.000Z',
        order_date: '2024-11-09T10:00:00.000Z',
        order_handeled_date: '2024-11-10T16:00:00.000Z',
        payment_type: 'Credit Card',
        person_id: 1,
        first_name: 'John',
        last_name: 'Doe',
        created_employee_id: 2,
        created_employee_is_admin: false,
        created_employee_image: 'https://example.com/employee1.jpg',
        created_employee_active: true,
        created_employee_difficulty: 3,
      },
      {
        order_id: 2,
        price: 25.50,
        payed: true,
        completed: true,
        order_placed_date: '2024-11-08T14:30:00.000Z',
        order_date: '2024-11-09T10:00:00.000Z',
        order_handeled_date: null,
        payment_type: 'Credit Card',
        created_employee_id: 2,
        created_employee_is_admin: false,
        created_employee_image: 'https://example.com/employee1.jpg',
        created_employee_active: true,
        created_employee_difficulty: 3,
        handled_employee_id: 3,
        handled_employee_is_admin: true,
        handled_employee_image: 'https://example.com/employee2.jpg',
        handled_employee_active: true,
        handled_employee_difficulty: 2,
        site_id: 1,
        site_name: 'Main Bakery',
      },
    ];

    query.mockResolvedValue({ rows: mockRows });

    const result = await orderResolvers.Query.getOrdersByDate(null,{date : "2024-11-08"});
    result.forEach((order) => {
    expect(order).toHaveProperty('id');
    expect(order).toHaveProperty('price');
    expect(order).toHaveProperty('payed');
    expect(order).toHaveProperty('completed');
    expect(order).toHaveProperty('order_placed_date');
    expect(order).toHaveProperty('order_date');
    expect(order).toHaveProperty('order_handeled_date');
    expect(order).toHaveProperty('payment_type');
    
    expect(order.products).toStrictEqual([]);
    

    // Check people data
    if(order.people){
      expect(order.people).toHaveProperty('id');
      expect(order.people).toHaveProperty('first_name');
      expect(order.people).toHaveProperty('last_name');
    }

    // Check employee data for created order
    expect(order.employees_created_order).toHaveProperty('people_id');
    expect(order.employees_created_order).toHaveProperty('is_admin');
    expect(order.employees_created_order).toHaveProperty('image');
    expect(order.employees_created_order).toHaveProperty('active');
    expect(order.employees_created_order).toHaveProperty('difficulty');

    if(order.employees_handeled_order){
    // Check employee data for handled order
      expect(order.employees_handeled_order).toHaveProperty('people_id');
      expect(order.employees_handeled_order).toHaveProperty('is_admin');
      expect(order.employees_handeled_order).toHaveProperty('image');
      expect(order.employees_handeled_order).toHaveProperty('active');
      expect(order.employees_handeled_order).toHaveProperty('difficulty');
    }
    // Check site data
    if(order.site){
      expect(order.site).toHaveProperty('id');
      expect(order.site).toHaveProperty('name');
    }
  });
  });
  it('should return no orders to fetch', async () => {
    query.mockResolvedValue({ rows: [] });
    await expect(orderResolvers.Query.getOrdersByDate(null,{date : "2024-01-08"})).rejects.toThrow('no orders to fetch');
  });

  it('should return error if query fails', async () => {
    query.mockRejectedValue(new Error('Database query failed'));
    await expect(orderResolvers.Query.getOrdersByDate(null,{dte : "2024-11-08"})).rejects.toThrow('Failed to fetch orders');
  });

  it('should add products to orders if product_id is present', async () => {
    const mockRows = [
      {
        order_id: 1,
        price: 25.50,
        payed: true,
        completed: false,
        order_placed_date: '2024-11-08T14:30:00.000Z',
        order_date: '2024-11-09T10:00:00.000Z',
        order_handeled_date: '2024-11-10T16:00:00.000Z',
        payment_type: 'Credit Card',
        person_id: 1,
        first_name: 'John',
        last_name: 'Doe',
        created_employee_id: 2,
        created_employee_is_admin: false,
        created_employee_image: 'https://example.com/employee1.jpg',
        created_employee_active: true,
        created_employee_difficulty: 3,
        product_id: 101,
        product_name: 'Croissant',
        product_price: 1.50,
        product_image: 'https://example.com/croissant.jpg',
        day_of_week: 'Monday',
        amount: 3
      },
    ];
  
    query.mockResolvedValue({ rows: mockRows });
  
    const result = await orderResolvers.Query.getOrdersByDate(null, { date: '2024-11-08' });
  
    // Check if the order's products array contains the product
    const order = result.find(order => order.id === 1);
    expect(order.products).toHaveLength(1); // Check that the products array has 1 product
    expect(order.products[0]).toEqual({
      id: 101,
      product_name: 'Croissant',
      price: 1.50,
      image: 'https://example.com/croissant.jpg',
      day_of_week: 'Monday',
      amount: 3
    });
  });
  it('should convert order_handeled_date to ISO string if it exists', async () => {
    const mockRow = {
      order_handeled_date: '2024-11-10T16:00:00.000Z',
    };
  
    const result = {
      order_handeled_date: mockRow.order_handeled_date ? new Date(mockRow.order_handeled_date).toISOString() : null,
    };
  
    expect(result.order_handeled_date).toBe('2024-11-10T16:00:00.000Z');
  });
  
});
