import { OrderMapperImplementation } from "../services/mappers/orderMapper";

describe('OrderMapperImplementation', () => {
  let orderMapper;

  beforeEach(() => {
    orderMapper = new OrderMapperImplementation();
  });

  it('should map a single order to Order', () => {
    const mockOrder = {
      id: 1,
      price: 100,
      paid: true,
      completed: true,
      order_placed_date: '2024-01-01T00:00:00Z',
      order_date: '2024-01-01T00:00:00Z',
      order_handled_date: '2024-01-01T01:00:00Z',
      payment_type: 'credit',
      person: undefined,
      site: {
        id: 1,
        name: 'Site 1',
      },
      created_by_employee: {
        people_id: 1,
        is_admin: true,
        image: 'employee1.jpg',
        active: true,
        difficulty: 'medium',
        person: {
          first_name: 'Alice',
          last_name: 'Smith',
        },
      },
      handled_by_employee: {
        people_id: 2,
        is_admin: false,
        image: 'employee2.jpg',
        active: true,
        difficulty: 'high',
        person: {
          first_name: 'Bob',
          last_name: 'Johnson',
        },
      },
      orderHasProducts: [
        {
          product: {
            id: 1,
            product_name: 'Product 1',
            price: 50,
            image: 'product1.jpg',
            day_of_week: 1,
          },
          amount: 2,
        },
        {
          product: {
            id: 2,
            product_name: 'Product 2',
            price: 30,
            image: 'product2.jpg',
            day_of_week: 2,
          },
          amount: 1,
        },
      ],
    };

    const mappedOrder = orderMapper.orderMapper(mockOrder);

    expect(mappedOrder.id).toBe(mockOrder.id);
    expect(mappedOrder.price).toBe(mockOrder.price);
    expect(mappedOrder.paid).toBe(mockOrder.paid);
    expect(mappedOrder.completed).toBe(mockOrder.completed);
    expect(mappedOrder.order_placed_date).toBe(new Date(mockOrder.order_placed_date).toISOString());
    expect(mappedOrder.order_date).toBe(new Date(mockOrder.order_date).toISOString());
    expect(mappedOrder.order_handled_date).toBe(new Date(mockOrder.order_handled_date).toISOString());
    expect(mappedOrder.payment_type).toBe(mockOrder.payment_type);
    expect(mappedOrder.people?.id).toBe(mockOrder.person?.id);
    expect(mappedOrder.site?.id).toBe(mockOrder.site?.id);
    expect(mappedOrder.employees_created_order.first_name).toBe(mockOrder.created_by_employee.person.first_name);
    expect(mappedOrder.employees_handled_order.first_name).toBe(mockOrder.handled_by_employee?.person.first_name);
    expect(mappedOrder.products).toHaveLength(2);
    expect(mappedOrder.products[0].product_name).toBe(mockOrder.orderHasProducts[0].product.product_name);
    expect(mappedOrder.products[1].product_name).toBe(mockOrder.orderHasProducts[1].product.product_name);
  });

  it('should map multiple orders correctly', () => {
    const mockOrders = [
      {
        id: 1,
        price: 100,
        paid: true,
        completed: true,
        order_placed_date: '2024-01-01T00:00:00Z',
        order_date: '2024-01-01T00:00:00Z',
        order_handled_date: '2024-01-01T01:00:00Z',
        payment_type: 'credit',
        person: {
          id: 1,
          first_name: 'John',
          last_name: 'Doe',
        },
        site: {
          id: 1,
          name: 'Site 1',
        },
        created_by_employee: {
          people_id: 1,
          is_admin: true,
          image: 'employee1.jpg',
          active: true,
          difficulty: 'medium',
          person: {
            first_name: 'Alice',
            last_name: 'Smith',
          },
        },
        handled_by_employee: {
          people_id: 2,
          is_admin: false,
          image: 'employee2.jpg',
          active: true,
          difficulty: 'high',
          person: {
            first_name: 'Bob',
            last_name: 'Johnson',
          },
        },
        orderHasProducts: [
          {
            product: {
              id: 1,
              product_name: 'Product 1',
              price: 50,
              image: 'product1.jpg',
              day_of_week: 1,
            },
            amount: 2,
          },
        ],
      },
      {
        id: 2,
        price: 200,
        paid: false,
        completed: false,
        order_placed_date: '2024-01-02T00:00:00Z',
        order_date: '2024-01-02T00:00:00Z',
        order_handled_date: null,
        payment_type: 'cash',
        person: {
          id: 2,
          first_name: 'Jane',
          last_name: 'Doe',
        },
        site: undefined,
        created_by_employee: {
          people_id: 3,
          is_admin: false,
          image: 'employee3.jpg',
          active: true,
          difficulty: 'low',
          person: {
            first_name: 'Charlie',
            last_name: 'Brown',
          },
        },
        handled_by_employee: null,
        orderHasProducts: [],
      },
    ];

    const mappedOrders = orderMapper.ordersMapper(mockOrders);

    expect(mappedOrders).toHaveLength(2);

    expect(mappedOrders[0].id).toBe(mockOrders[0].id);
    expect(mappedOrders[0].price).toBe(mockOrders[0].price);
    expect(mappedOrders[0].products).toHaveLength(1);
    expect(mappedOrders[0].products[0].product_name).toBe(mockOrders[0].orderHasProducts[0].product.product_name);

    expect(mappedOrders[1].id).toBe(mockOrders[1].id);
    expect(mappedOrders[1].price).toBe(mockOrders[1].price);
    expect(mappedOrders[1].products).toHaveLength(0);
  });
});
