import AppDataSource from '../ormconfig';
import { orderResolvers } from '../graphql/resolvers/orderResolvers';
import { products } from "../entities/productEntity";
import { orders } from "../entities/orderEntity";
import { employees } from "../entities/employeeEntity";
import { order_has_product } from "../entities/orderHasProductEntity";
jest.mock('../ormconfig', () => ({
  getRepository: jest.fn(),
}));
jest.mock('../database/db', () => ({
    query: jest.fn(),
  }));
const mockOrderRepository = {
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
describe('createOrder Mutation', () =>{

  beforeEach(() => {
    jest.clearAllMocks();
    AppDataSource.getRepository.mockImplementation((entity) => {
        if (entity === orders) return mockOrderRepository;
        if (entity === products) return mockProductRepository;
        if (entity === employees) return mockEmployeeRepository;
        if (entity === order_has_product) return mockOrderHasProductsRepository;
    });

  });

  test("throws error when no recipient is provided", async () => {
    const orderInput = {
        people_id: null,
        site_id: null,
        // other required fields...
    };
    await expect(orderResolvers.Mutation.createOrder(undefined, { order: orderInput })).rejects.toThrow("No recipient was given, set either people_id or site_id");
  });
  test("throws error when both people_id and site_id are provided", async () => {
    const orderInput = {
        people_id: 1,
        site_id: 1,
        // other required fields...
    };
    await expect(orderResolvers.Mutation.createOrder(null, { order: orderInput })).rejects.toThrow("To many recipients are given, either set people_id or site_id");
});

test("throws error when payment type is invalid", async () => {
    const orderInput = {
        payment_type: "credit_card",
        payed: true,
        site_id: 1,
        // other required fields...
    };
    await expect(orderResolvers.Mutation.createOrder(null, { order: orderInput }))
        .rejects.toThrow("Failed to create order, Invalid payment type");
});
test("creates order successfully", async () => {
    const orderInput = {
        people_id: 1,
        price: 100,
        payed: true,
        completed: true,
        payment_type: "cash",
        products: [{ id: 1, amount: 2 }],
      };
    
      const mockCompleteOrder = {
        id: 123,
        price: 100,
        payed: true,
        completed: true,
        order_placed_date: new Date("2024-11-22T10:00:00Z"),
        order_date: new Date("2024-11-23T10:00:00Z"),
        order_handeled_date: new Date("2024-11-24T10:00:00Z"),
        payment_type: "cash",
        person: {
          id: 10,
          first_name: "John",
          last_name: "Doe",
        },
        site: {
          id: 20,
          name: "Test Site",
        },
        created_by_employee: {
          people_id: 30,
          is_admin: true,
          image: "employee.jpg",
          active: true,
          difficulty: 2,
        },
        handeled_by_employee: {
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
              day_of_week: "Monday",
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
          "handeled_by_employee",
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
          day_of_week: "Monday",
          amount: 2,
        },
      ]);
    
      // Validate the returned complete order
      expect(result).toEqual(
        expect.objectContaining({
          id: 123,
          price: 100,
          payed: true,
          completed: true,
          order_placed_date: "2024-11-22T10:00:00.000Z",
          order_date: "2024-11-23T10:00:00.000Z",
          order_handeled_date: "2024-11-24T10:00:00.000Z",
          payment_type: "cash",
          people: {
            id: 10,
            first_name: "John",
            last_name: "Doe",
          },
          site: {
            id: 20,
            name: "Test Site",
          },
          employees_created_order: {
            people_id: 30,
            is_admin: true,
            image: "employee.jpg",
            active: true,
            difficulty: 2,
          },
          employees_handeled_order: {
            people_id: 40,
            is_admin: false,
            image: "handler.jpg",
            active: true,
            difficulty: 3,
          },
        })
      );
});
test("creates order successfully with payed is false", async () => {
    const orderInput = {
        site_id: 1,
        price: 100,
        payed: false,
        completed: false,
        products: [{ id: 1, amount: 2 }],
      };
    
      const mockCompleteOrder = {
        id: 123,
        price: 100,
        payed: false,
        completed: false,
        order_placed_date: new Date("2024-11-22T10:00:00Z"),
        order_date: new Date("2024-11-23T10:00:00Z"),
        order_handeled_date: undefined,
        payment_type: null,
        person: {},
        site: {
          id: 20,
          name: "Test Site",
        },
        created_by_employee: {
          people_id: 30,
          is_admin: true,
          image: "employee.jpg",
          active: true,
          difficulty: 2,
        },
        handeled_by_employee: {
        },
        orderHasProducts: [
          {
            product: {
              id: 1,
              product_name: "Test Product",
              price: 50,
              image: "product.jpg",
              day_of_week: "Monday",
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
          "handeled_by_employee",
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
          day_of_week: "Monday",
          amount: 2,
        },
      ]);
    
      // Validate the returned complete order
      expect(result).toEqual(
        expect.objectContaining({
          id: 123,
          price: 100,
          payed: false,
          completed: false,
          order_placed_date: "2024-11-22T10:00:00.000Z",
          order_date: "2024-11-23T10:00:00.000Z",
          order_handeled_date: null,
          payment_type: null,
          people: {
            first_name: undefined,
            id: undefined,
            last_name: undefined,
          },
          site: {
            id: 20,
            name: "Test Site",
          },
          employees_created_order: {
            people_id: 30,
            is_admin: true,
            image: "employee.jpg",
            active: true,
            difficulty: 2,
          },
          employees_handeled_order: {
            active: undefined,
            difficulty: undefined,
            image: undefined,
            is_admin: undefined,
            people_id: undefined,
          },
          products: [
           {
               amount: 2,
               day_of_week: "Monday",
               id: 1,
               image: "product.jpg",
               price: 50,
               product_name: "Test Product",
           },
        ],
        })
      );
});
test("product id does not exist", async () => {
    const orderInput = {
        people_id: 1,
        price: 100,
        payed: true,
        completed: true,
        payment_type: "cash",
        products: [{ id: 1, amount: 2 }],
        // other required fields...
    };

    mockEmployeeRepository.findOne.mockResolvedValue({ people_id: 1 });
    mockProductRepository.findOneBy.mockResolvedValue(undefined);
    mockOrderRepository.create.mockReturnValue(orderInput);
    mockOrderRepository.save.mockResolvedValue({ id: 123, ...orderInput });


    await expect(orderResolvers.Mutation.createOrder(null, { order: orderInput }))
        .rejects.toThrow("Product with ID 1 does not exist");
});
test("Order failed to save", async () => {
    const orderInput = {
        people_id: 1,
        price: 100,
        payed: true,
        completed: true,
        payment_type: "cash",
        products: [{ id: 1, amount: 2 }],
    };

    mockEmployeeRepository.findOne.mockResolvedValue({ people_id: 1 });
    mockProductRepository.findOneBy.mockResolvedValue({ id: 1, product_name: "Test Product" });
    mockOrderRepository.findOne.mockResolvedValue(undefined)
    mockOrderRepository.save.mockResolvedValue({ id: 123, ...orderInput });


    await expect(orderResolvers.Mutation.createOrder(null, { order: orderInput }))
        .rejects.toThrow("Failed to save order");
});
test("Price is not set", async () => {
    const orderInput = {
        people_id: 1,
        payed: true,
        completed: true,
        payment_type: "cash",
        products: [{ id: 1, amount: 2 }],
    };

    mockEmployeeRepository.findOne.mockResolvedValue({ people_id: 1 });
    mockProductRepository.findOneBy.mockResolvedValue({ id: 1, product_name: "Test Product" });
    mockOrderRepository.findOne.mockResolvedValue(undefined)
    mockOrderRepository.save.mockResolvedValue({ id: 123, ...orderInput });


    await expect(orderResolvers.Mutation.createOrder(null, { order: orderInput }))
        .rejects.toThrow("No price is given");
});
test("Employee does not exists", async () => {
    const orderInput = {
        people_id: 1,
        payed: true,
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
        .rejects.toThrow("No employee with id 100000 exists");
});
})