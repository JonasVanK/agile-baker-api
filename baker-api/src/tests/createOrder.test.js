import AppDataSource from '../ormconfig';
import { orderResolvers } from '../graphql/resolvers/orderResolvers';
import { products } from "../entities/productsEntity";
import { orders } from "../entities/ordersEntity";
import { employees } from "../entities/employeesEntity";
import { order_has_products } from "../entities/orderHasProductsEntity";
import { people } from '../entities/peopleEntity';
import { sites } from '../entities/sitesEntity';
jest.mock('../ormconfig', () => ({
  getRepository: jest.fn(),
  manager: {
    transaction: jest.fn().mockImplementation(async (fn) => {
      return await fn({
        save: jest.fn(),
      });
    }),
  },
}));
jest.mock('../database/db', () => ({
  query: jest.fn(),
}));
const mockOrderRepository = {
  create: jest.fn(),
  save: jest.fn(),
  findOne: jest.fn(),
};

const mockPersonRepository = {
  create: jest.fn(),
  save: jest.fn(),
  findOne: jest.fn(),
};

const mockSiteRepository = {
  create: jest.fn(),
  save: jest.fn(),
  findOne: jest.fn(),
};

const mockProductRepository = {
  findOneBy: jest.fn(),
};

const mockEmployeeRepository = {
  findOne: jest.fn(),
};

const mockOrderHasProductsRepository = {
  create: jest.fn(),
  save: jest.fn(),
};
describe('createOrder Mutation', () => {

  beforeEach(() => {
    jest.clearAllMocks();
    AppDataSource.getRepository.mockImplementation((entity) => {
      if (entity === orders) return mockOrderRepository;
      if (entity === products) return mockProductRepository;
      if (entity === employees) return mockEmployeeRepository;
      if (entity === order_has_products) return mockOrderHasProductsRepository;
      if (entity === people) return mockPersonRepository;
      if (entity === sites) return mockSiteRepository;
    });

  });
  it("should throw a failed to create error when no recipient is provided", async () => {
    const orderInput = {
      first_name: null,
      last_name: null,
      site_id: null,
    };
    await expect(orderResolvers.Mutation.createOrder(undefined, { order: orderInput })).rejects.toThrow("Failed to create order, no recipient was given set either first_name and last_name or site_id");
  });
  it("should throw a failed to create error when site is not found", async () => {
    let date = new Date()
    date.setDate(date.getDate() + 1)
    const orderInput = {
      payment_type: "cash",
      paid: true,
      order_date: date.toISOString().split("T")[0],
      site_id: 123,
    };
    await expect(orderResolvers.Mutation.createOrder(undefined, { order: orderInput })).rejects.toThrow("Failed to create order, no site with id 123");
  });
  it("should throw a failed to create error when both people_id and site_id are provided", async () => {
    const orderInput = {
      first_name: "1",
      last_name: "1",
      site_id: 1,
    };
    await expect(orderResolvers.Mutation.createOrder(null, { order: orderInput })).rejects.toThrow("Failed to create order, too many recipients were given set either first_name and last_name or site_id not both");
  });
  it("should throw a failed to create error when payment type is invalid", async () => {
    let date = new Date()
    date.setDate(date.getDate() + 1)
    const orderInput = {
      payment_type: "credit_card",
      paid: true,
      order_date: date.toISOString().split("T")[0],
      site_id: 1,
    };
    await expect(orderResolvers.Mutation.createOrder(null, { order: orderInput }))
      .rejects.toThrow("Failed to create order, credit_card is an invalid payment type");
  });

  it("should create an order successfully and create a new customer", async () => {
    let date = new Date()
    date.setDate(date.getDate() + 1)
    const orderInput = {
      first_name: "1",
      last_name: "1",
      price: 100,
      order_date: date.toISOString().split("T")[0],
      paid: true,
      completed: true,
      payment_type: "cash",
      products: [{ id: 1, amount: 2 }],
    };

    const mockCompleteOrder = {
      id: 123,
      price: 100,
      paid: true,
      completed: true,
      order_placed_date: new Date("2024-11-22T10:00:00Z"),
      order_date: new Date("2024-11-23T10:00:00Z"),
      order_handled_date: new Date("2024-11-24T10:00:00Z"),
      payment_type: "cash",
      person: {
        id: 10,
        first_name: "John",
        last_name: "Doe",
      },
      site: null,
      created_by_employee: {
        people_id: 30,
        is_admin: true,
        image: "employee.jpg",
        active: true,
        difficulty: 2,
      },
      handled_by_employee: {
        people_id: 40,
        is_admin: false,
        image: "handler.jpg",
        active: true,
        difficulty: 3,
      },
      orderHasProducts: [
        {
          product: {
            id: 1,
            product_name: "Test Product",
            price: 50,
            image: "product.jpg",
            day_of_week: "monday",
          },
          amount: 2,
        },
      ],
    };
    
    mockEmployeeRepository.findOne.mockResolvedValue({ people_id: 1 });
    mockProductRepository.findOneBy.mockResolvedValue({ id: 1, product_name: "Test Product" });
    mockOrderRepository.findOne.mockResolvedValue(mockCompleteOrder)
    mockOrderRepository.create.mockReturnValue(orderInput);
    mockOrderRepository.save.mockResolvedValue({ id: 123, ...orderInput });

    const result = await orderResolvers.Mutation.createOrder(null, { order: orderInput });
    expect(mockOrderRepository.findOne).toHaveBeenCalledWith({
      where: { id: expect.any(Number) },
      relations: [
        "person",
        "site",
        "created_by_employee",
        "handled_by_employee",
        "orderHasProducts",
        "orderHasProducts.product",
      ],
    });

    expect(result.products).toEqual([
      {
        id: 1,
        product_name: "Test Product",
        price: 50,
        image: "product.jpg",
        day_of_week: "monday",
        amount: 2,
      },
    ]);

    expect(result).toEqual(
      expect.objectContaining({
        id: 123,
        price: 100,
        paid: true,
        completed: true,
        order_placed_date: "2024-11-22T10:00:00.000Z",
        order_date: "2024-11-23T10:00:00.000Z",
        order_handled_date: "2024-11-24T10:00:00.000Z",
        payment_type: "cash",
        people: {
          id: 10,
          first_name: "John",
          last_name: "Doe",
        },
        site: null,
        employees_created_order: {
          people_id: 30,
          is_admin: true,
          image: "employee.jpg",
          active: true,
          difficulty: 2,
        },
        employees_handled_order: {
          people_id: 40,
          is_admin: false,
          image: "handler.jpg",
          active: true,
          difficulty: 3,
        },
      })
    );
  });

  it("should create an order successfully", async () => {
    let date = new Date()
    date.setDate(date.getDate() + 1)
    const orderInput = {
      first_name: "1",
      last_name: "1",
      price: 100,
      order_date: date.toISOString().split("T")[0],
      paid: true,
      completed: true,
      payment_type: "cash",
      products: [{ id: 1, amount: 2 }],
    };

    const mockCompleteOrder = {
      id: 123,
      price: 100,
      paid: true,
      completed: true,
      order_placed_date: new Date("2024-11-22T10:00:00Z"),
      order_date: new Date("2024-11-23T10:00:00Z"),
      order_handled_date: new Date("2024-11-24T10:00:00Z"),
      payment_type: "cash",
      person: {
        id: 10,
        first_name: "John",
        last_name: "Doe",
      },
      site: null,
      created_by_employee: {
        people_id: 30,
        is_admin: true,
        image: "employee.jpg",
        active: true,
        difficulty: 2,
      },
      handled_by_employee: {
        people_id: 40,
        is_admin: false,
        image: "handler.jpg",
        active: true,
        difficulty: 3,
      },
      orderHasProducts: [
        {
          product: {
            id: 1,
            product_name: "Test Product",
            price: 50,
            image: "product.jpg",
            day_of_week: "monday",
          },
          amount: 2,
        },
      ],
    };
    mockPersonRepository.findOne.mockResolvedValue({
      id: 1, first_name: "1",
      last_name: "1"
    });
    mockEmployeeRepository.findOne.mockResolvedValue({ people_id: 1 });
    mockProductRepository.findOneBy.mockResolvedValue({ id: 1, product_name: "Test Product" });
    mockOrderRepository.findOne.mockResolvedValue(mockCompleteOrder)
    mockOrderRepository.create.mockReturnValue(orderInput);
    mockOrderRepository.save.mockResolvedValue({ id: 123, ...orderInput });

    const result = await orderResolvers.Mutation.createOrder(null, { order: orderInput });
    expect(mockOrderRepository.findOne).toHaveBeenCalledWith({
      where: { id: expect.any(Number) },
      relations: [
        "person",
        "site",
        "created_by_employee",
        "handled_by_employee",
        "orderHasProducts",
        "orderHasProducts.product",
      ],
    });

    expect(result.products).toEqual([
      {
        id: 1,
        product_name: "Test Product",
        price: 50,
        image: "product.jpg",
        day_of_week: "monday",
        amount: 2,
      },
    ]);

    expect(result).toEqual(
      expect.objectContaining({
        id: 123,
        price: 100,
        paid: true,
        completed: true,
        order_placed_date: "2024-11-22T10:00:00.000Z",
        order_date: "2024-11-23T10:00:00.000Z",
        order_handled_date: "2024-11-24T10:00:00.000Z",
        payment_type: "cash",
        people: {
          id: 10,
          first_name: "John",
          last_name: "Doe",
        },
        site: null,
        employees_created_order: {
          people_id: 30,
          is_admin: true,
          image: "employee.jpg",
          active: true,
          difficulty: 2,
        },
        employees_handled_order: {
          people_id: 40,
          is_admin: false,
          image: "handler.jpg",
          active: true,
          difficulty: 3,
        },
      })
    );
  });

  it("should create an order successfully when paid is false", async () => {
    let date = new Date()
    date.setDate(date.getDate() + 1)
    const orderInput = {
      site_id: 1,
      price: 100,
      order_date: date.toISOString().split("T")[0],
      paid: false,
      completed: false,
      products: [{ id: 1, amount: 2 }],
    };

    const mockCompleteOrder = {
      id: 123,
      price: 100,
      paid: false,
      completed: false,
      order_placed_date: new Date("2024-11-22T10:00:00Z"),
      order_date: new Date("2024-11-23T10:00:00Z"),
      order_handled_date: undefined,
      payment_type: null,
      person: null,
      site: {
        id: 1,
        name: "Test Site",
      },
      created_by_employee: {
        people_id: 30,
        is_admin: true,
        image: "employee.jpg",
        active: true,
        difficulty: 2,
      },
      handled_by_employee: null,
      orderHasProducts: [
        {
          product: {
            id: 1,
            product_name: "Test Product",
            price: 50,
            image: "product.jpg",
            day_of_week: "monday",
          },
          amount: 2,
        },
      ],
    };

    mockEmployeeRepository.findOne.mockResolvedValue({ people_id: 1 });
    mockSiteRepository.findOne.mockResolvedValue({ id: 1, name: "Test Site" });

    mockProductRepository.findOneBy.mockResolvedValue({ id: 1, product_name: "Test Product" });
    mockOrderRepository.findOne.mockResolvedValue(mockCompleteOrder)
    mockOrderRepository.create.mockReturnValue(orderInput);
    mockOrderRepository.save.mockResolvedValue({ id: 123, ...orderInput });

    const result = await orderResolvers.Mutation.createOrder(null, { order: orderInput });
    expect(mockOrderRepository.findOne).toHaveBeenCalledWith({
      where: { id: expect.any(Number) },
      relations: [
        "person",
        "site",
        "created_by_employee",
        "handled_by_employee",
        "orderHasProducts",
        "orderHasProducts.product",
      ],
    });

    expect(result.products).toEqual([
      {
        id: 1,
        product_name: "Test Product",
        price: 50,
        image: "product.jpg",
        day_of_week: "monday",
        amount: 2,
      },
    ]);

    expect(result).toEqual(
      expect.objectContaining({
        id: 123,
        price: 100,
        paid: false,
        completed: false,
        order_placed_date: "2024-11-22T10:00:00.000Z",
        order_date: "2024-11-23T10:00:00.000Z",
        order_handled_date: null,
        payment_type: null,
        people: null,
        site: {
          id: 1,
          name: "Test Site",
        },
        employees_created_order: {
          people_id: 30,
          is_admin: true,
          image: "employee.jpg",
          active: true,
          difficulty: 2,
        },
        employees_handled_order: null,
        products: [
          {
            amount: 2,
            day_of_week: "monday",
            id: 1,
            image: "product.jpg",
            price: 50,
            product_name: "Test Product",
          },
        ],
      })
    );
  });
  it("should throw a failed to create error when product id does not exist", async () => {
    let date = new Date()
    date.setDate(date.getDate() + 1)
    const orderInput = {
      first_name: "1",
      last_name: "1",
      price: 100,
      order_date: date.toISOString().split("T")[0],
      paid: true,
      completed: true,
      payment_type: "cash",
      products: [{ id: 1, amount: 2 }],
    };

    mockEmployeeRepository.findOne.mockResolvedValue({ people_id: 1 });
    mockProductRepository.findOneBy.mockResolvedValue(undefined);
    mockOrderRepository.create.mockReturnValue(orderInput);
    mockOrderRepository.save.mockResolvedValue({ id: 123, ...orderInput });


    await expect(orderResolvers.Mutation.createOrder(null, { order: orderInput }))
      .rejects.toThrow("Failed to create order, no product with id 1 exists");
  });
  it("should throw a failed to create error when order failed to save", async () => {
    let date = new Date()
    date.setDate(date.getDate() + 1)
    const orderInput = {
      first_name: "1",
      last_name: "1",
      price: 100,
      order_date: date.toISOString().split("T")[0],
      paid: true,
      completed: true,
      payment_type: "cash",
      products: [{ id: 1, amount: 2 }],
    };

    mockEmployeeRepository.findOne.mockResolvedValue({ people_id: 1 });
    mockProductRepository.findOneBy.mockResolvedValue({ id: 1, product_name: "Test Product" });
    mockOrderRepository.findOne.mockResolvedValue(undefined)
    mockOrderRepository.save.mockResolvedValue({ id: 123, ...orderInput });


    await expect(orderResolvers.Mutation.createOrder(null, { order: orderInput }))
      .rejects.toThrow("Failed to create order, an error occurred while saving");
  });
  it("should throw a failed to create error when price is not set", async () => {
    let date = new Date()
    date.setDate(date.getDate() + 1)
    const orderInput = {
      first_name: "1",
      last_name: "1",
      order_date: date.toISOString().split("T")[0],
      paid: true,
      completed: true,
      payment_type: "cash",
      products: [{ id: 1, amount: 2 }],
    };

    mockEmployeeRepository.findOne.mockResolvedValue({ people_id: 1 });
    mockProductRepository.findOneBy.mockResolvedValue({ id: 1, product_name: "Test Product" });
    mockOrderRepository.findOne.mockResolvedValue(undefined)
    mockOrderRepository.save.mockResolvedValue({ id: 123, ...orderInput });


    await expect(orderResolvers.Mutation.createOrder(null, { order: orderInput }))
      .rejects.toThrow("Failed to create order, no price was given");
  });
  it("should throw a failed to create error when employee does not exists", async () => {
    let date = new Date()
    date.setDate(date.getDate() + 1)
    const orderInput = {
      first_name: "1",
      last_name: "1",
      order_date: date.toISOString().split("T")[0],
      paid: true,
      completed: true,
      payment_type: "cash",
      products: [{ id: 1, amount: 2 }],
      employee_id: 100000,
    };

    mockEmployeeRepository.findOne.mockResolvedValue(undefined);
    mockProductRepository.findOneBy.mockResolvedValue({ id: 1, product_name: "Test Product" });
    mockOrderRepository.findOne.mockResolvedValue(undefined)
    mockOrderRepository.save.mockResolvedValue({ id: 123, ...orderInput });


    await expect(orderResolvers.Mutation.createOrder(null, { order: orderInput }))
      .rejects.toThrow("Failed to create order, no employee with id 100000 exists");
  });
  it("should throw an unexpected error for unexpected exceptions", async () => {
    mockPersonRepository.findOne.mockRejectedValue(new Error('Database query failed'));
    mockSiteRepository.findOne.mockRejectedValue(new Error('Database query failed'));
    mockEmployeeRepository.findOne.mockRejectedValue(new Error('Database query failed'));
    mockProductRepository.findOneBy.mockRejectedValue(new Error('Database query failed'));
    mockOrderRepository.findOne.mockRejectedValue(new Error('Database query failed'))
    mockOrderRepository.save.mockRejectedValue(new Error('Database query failed'));
    let date = new Date()
    date.setDate(date.getDate() + 1)
    const orderInput = {
      first_name: "1",
      last_name: "1",
      paid: true,
      price: 1,
      order_date: date.toISOString().split("T")[0],
      completed: true,
      payment_type: "cash",
      products: [{ id: 1, amount: 2 }],
      employee_id: 100000,
    };

    await expect(orderResolvers.Mutation.createOrder(null, { order: orderInput })).rejects.toThrow('Failed to create order, unexpected error occurred');
  });
})