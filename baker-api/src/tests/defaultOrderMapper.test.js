import { DefaultOrderMapperImplementation } from "../services/mappers/defaultOrderMapper";
import { WeekDay } from "../types/index";

describe('DefaultOrderMapperImplementation', () => {
  let defaultOrderMapper;

  beforeEach(() => {
    defaultOrderMapper = new DefaultOrderMapperImplementation();
  });

  it('should map a single default order to DefaultOrder', () => {
    const mockOrder = {
      id: 1,
      site: { id: 123 },
      day_of_week: 'Monday',
      defaultOrderProducts: [
        {
          product: {
            id: 456,
            product_name: 'Product 1',
            price: 100,
            image: 'product1.jpg',
          },
          amount: 2,
        },
        {
          product: {
            id: 789,
            product_name: 'Product 2',
            price: 50,
            image: 'product2.jpg',
          },
          amount: 1,
        },
      ],
    };

    const mappedOrder = defaultOrderMapper.defaultOrderMapper(mockOrder);

    expect(mappedOrder.id).toBe(mockOrder.id);
    expect(mappedOrder.site_id).toBe(mockOrder.site.id);
    expect(mappedOrder.day_of_week).toBe(WeekDay['Monday']);
    expect(mappedOrder.products).toHaveLength(2);

    expect(mappedOrder.products[0].id).toBe(mockOrder.defaultOrderProducts[0].product.id);
    expect(mappedOrder.products[0].product_name).toBe(mockOrder.defaultOrderProducts[0].product.product_name);
    expect(mappedOrder.products[0].price).toBe(mockOrder.defaultOrderProducts[0].product.price);
    expect(mappedOrder.products[0].amount).toBe(mockOrder.defaultOrderProducts[0].amount);

    expect(mappedOrder.products[1].id).toBe(mockOrder.defaultOrderProducts[1].product.id);
    expect(mappedOrder.products[1].product_name).toBe(mockOrder.defaultOrderProducts[1].product.product_name);
    expect(mappedOrder.products[1].price).toBe(mockOrder.defaultOrderProducts[1].product.price);
    expect(mappedOrder.products[1].amount).toBe(mockOrder.defaultOrderProducts[1].amount);
  });

  it('should map multiple default orders correctly', () => {
    const mockOrders = [
      {
        id: 1,
        site: { id: 123 },
        day_of_week: 'Monday',
        defaultOrderProducts: [
          {
            product: {
              id: 456,
              product_name: 'Product 1',
              price: 100,
              image: 'product1.jpg',
            },
            amount: 2,
          },
        ],
      },
      {
        id: 2,
        site: { id: 456 },
        day_of_week: 'Tuesday',
        defaultOrderProducts: [
          {
            product: {
              id: 789,
              product_name: 'Product 2',
              price: 50,
              image: 'product2.jpg',
            },
            amount: 3,
          },
        ],
      },
    ];

    const mappedOrders = defaultOrderMapper.defaultOrdersMapper(mockOrders);

    expect(mappedOrders).toHaveLength(2);

    expect(mappedOrders[0].id).toBe(mockOrders[0].id);
    expect(mappedOrders[0].site_id).toBe(mockOrders[0].site.id);
    expect(mappedOrders[0].day_of_week).toBe(WeekDay['Monday']);
    expect(mappedOrders[0].products).toHaveLength(1);

    expect(mappedOrders[1].id).toBe(mockOrders[1].id);
    expect(mappedOrders[1].site_id).toBe(mockOrders[1].site.id);
    expect(mappedOrders[1].day_of_week).toBe(WeekDay['Tuesday']);
    expect(mappedOrders[1].products).toHaveLength(1);
  });
  it('should fall back on site id 0 if site id is not set', () => {
    const mockOrder = {
      id: 1,
      site: { },
      day_of_week: 'Monday',
      defaultOrderProducts: [
        {
          product: {
            id: 456,
            product_name: 'Product 1',
            price: 100,
            image: 'product1.jpg',
          },
          amount: 2,
        },
        {
          product: {
            id: 789,
            product_name: 'Product 2',
            price: 50,
            image: 'product2.jpg',
          },
          amount: 1,
        },
      ],
    };

    const mappedOrder = defaultOrderMapper.defaultOrderMapper(mockOrder);

    expect(mappedOrder.id).toBe(mockOrder.id);
    expect(mappedOrder.site_id).toBe(0);
    expect(mappedOrder.day_of_week).toBe(WeekDay['Monday']);
    expect(mappedOrder.products).toHaveLength(2);

    expect(mappedOrder.products[0].id).toBe(mockOrder.defaultOrderProducts[0].product.id);
    expect(mappedOrder.products[0].product_name).toBe(mockOrder.defaultOrderProducts[0].product.product_name);
    expect(mappedOrder.products[0].price).toBe(mockOrder.defaultOrderProducts[0].product.price);
    expect(mappedOrder.products[0].amount).toBe(mockOrder.defaultOrderProducts[0].amount);

    expect(mappedOrder.products[1].id).toBe(mockOrder.defaultOrderProducts[1].product.id);
    expect(mappedOrder.products[1].product_name).toBe(mockOrder.defaultOrderProducts[1].product.product_name);
    expect(mappedOrder.products[1].price).toBe(mockOrder.defaultOrderProducts[1].product.price);
    expect(mappedOrder.products[1].amount).toBe(mockOrder.defaultOrderProducts[1].amount);
  });
  it('should fall back on site id 0 if site is not set', () => {
    const mockOrder = {
      id: 1,
      day_of_week: 'Monday',
      defaultOrderProducts: [
        {
          product: {
            id: 456,
            product_name: 'Product 1',
            price: 100,
            image: 'product1.jpg',
          },
          amount: 2,
        },
        {
          product: {
            id: 789,
            product_name: 'Product 2',
            price: 50,
            image: 'product2.jpg',
          },
          amount: 1,
        },
      ],
    };

    const mappedOrder = defaultOrderMapper.defaultOrderMapper(mockOrder);

    expect(mappedOrder.id).toBe(mockOrder.id);
    expect(mappedOrder.site_id).toBe(0);
    expect(mappedOrder.day_of_week).toBe(WeekDay['Monday']);
    expect(mappedOrder.products).toHaveLength(2);

    expect(mappedOrder.products[0].id).toBe(mockOrder.defaultOrderProducts[0].product.id);
    expect(mappedOrder.products[0].product_name).toBe(mockOrder.defaultOrderProducts[0].product.product_name);
    expect(mappedOrder.products[0].price).toBe(mockOrder.defaultOrderProducts[0].product.price);
    expect(mappedOrder.products[0].amount).toBe(mockOrder.defaultOrderProducts[0].amount);

    expect(mappedOrder.products[1].id).toBe(mockOrder.defaultOrderProducts[1].product.id);
    expect(mappedOrder.products[1].product_name).toBe(mockOrder.defaultOrderProducts[1].product.product_name);
    expect(mappedOrder.products[1].price).toBe(mockOrder.defaultOrderProducts[1].product.price);
    expect(mappedOrder.products[1].amount).toBe(mockOrder.defaultOrderProducts[1].amount);
  });
});
