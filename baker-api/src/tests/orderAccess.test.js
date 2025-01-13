import { OrderAccessImplementation } from "../dataAccess/orderAccess";
import {
  employeeAccess,
  productAccess,
  siteAccess,
  orderHasProductAccess,
  personAccess,
} from "../services/dependencyInjectionService";

jest.mock("../services/dependencyInjectionService", () => ({
  siteAccess: {
    siteById: jest.fn(),
  },
  personAccess: {
    personByFirstLastName: jest.fn(),
    createPerson: jest.fn(),
  },
  employeeAccess: {
    employeeById: jest.fn(),
    getOneEmployee: jest.fn(),
  },
  productAccess: {
    productById: jest.fn(),
  },
  orderHasProductAccess: {
    createOrderHasProduct: jest.fn(),
  },
}));
jest.mock("typeorm");

describe("OrderAccessImplementation", () => {
  let orderRepository;
  let manager;
  let mapper;
  let orderAccess;

  beforeEach(() => {
    orderRepository = {
      create: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      find: jest.fn(),
      findOne: jest.fn(),
    };

    manager = {
      transaction: jest.fn().mockImplementation((cb) => cb()),
    };

    mapper = {
      ordersMapper: jest.fn(),
      orderMapper: jest.fn(),
    };

    orderAccess = new OrderAccessImplementation(
      mapper,
      orderRepository,
      manager
    );
  });

  describe("createOrder", () => {
    it("should successfully create an order when provided with valid data", async () => {
      const orderInput = {
        price: 100,
        paid: true,
        completed: true,
        order_date: new Date(),
        payment_type: "credit_card",
        employee_id: 1,
        site_id: 1,
        products: [{ id: 1, amount: 2 }],
      };

      const mockEmployee = { id: 1, name: "John Doe" };
      const mockSite = { id: 1, name: "Test Site" };
      const mockProduct = { id: 1, price: 50 };
      const mockSavedOrder = { id: 1, ...orderInput };

      siteAccess.siteById.mockResolvedValue(mockSite);
      employeeAccess.employeeById.mockResolvedValue(mockEmployee);
      employeeAccess.getOneEmployee.mockResolvedValue(mockEmployee);
      productAccess.productById.mockResolvedValue(mockProduct);

      orderRepository.create.mockReturnValue(mockSavedOrder);
      orderRepository.save.mockResolvedValue(mockSavedOrder);
      orderRepository.findOne.mockResolvedValue(mockSavedOrder);
      orderHasProductAccess.createOrderHasProduct.mockResolvedValue(undefined);
      mapper.orderMapper.mockReturnValue(mockSavedOrder);

      const result = await orderAccess.createOrder(orderInput);

      expect(result).toEqual(mockSavedOrder);
      expect(orderRepository.save).toHaveBeenCalledWith(mockSavedOrder);
      expect(orderHasProductAccess.createOrderHasProduct).toHaveBeenCalledWith({
        orderId: 1,
        productId: 1,
        amount: 2,
      });
    });
    it("should successfully create an order without site_id and create a new customer if not found", async () => {
      const orderInput = {
        price: 100,
        paid: true,
        completed: true,
        order_date: new Date(),
        payment_type: "credit_card",
        employee_id: 1,
        first_name: "John",
        last_name: "Doe",
        products: [{ id: 1, amount: 2 }],
      };

      const mockEmployee = { id: 1, name: "John Doe" };
      const mockProduct = { id: 1, price: 50 };
      const mockCustomer = { id: 2, first_name: "John", last_name: "Doe" };
      const mockSavedOrder = {
        id: 1,
        price: 100,
        paid: true,
        completed: true,
        order_date: new Date(),
        payment_type: "credit_card",
        created_by_employee: mockEmployee,
        person: mockCustomer,
      };

      employeeAccess.employeeById.mockResolvedValue(mockEmployee);
      productAccess.productById.mockResolvedValue(mockProduct);
      personAccess.personByFirstLastName.mockResolvedValue(undefined);
      employeeAccess.getOneEmployee.mockResolvedValue(mockEmployee);
      personAccess.createPerson.mockResolvedValue(mockCustomer);

      orderRepository.create.mockReturnValue(mockSavedOrder);
      orderRepository.save.mockResolvedValue(mockSavedOrder);

      orderRepository.findOne.mockResolvedValue(mockSavedOrder);

      mapper.orderMapper.mockReturnValue(mockSavedOrder);

      const result = await orderAccess.createOrder(orderInput);

      expect(result).toEqual(mockSavedOrder);
      expect(personAccess.personByFirstLastName).toHaveBeenCalledWith(
        "john",
        "doe"
      );
      expect(personAccess.createPerson).toHaveBeenCalledWith({
        firstName: "john",
        lastName: "doe",
      });
      expect(orderRepository.save).toHaveBeenCalledWith(mockSavedOrder);
    });
    it("should fail to create an order and throw a failed to create order error", async () => {
      const orderInput = {
        price: 100,
        paid: true,
        completed: true,
        order_date: new Date(),
        payment_type: "credit_card",
        employee_id: 1,
        first_name: "John",
        last_name: "Doe",
        products: [{ id: 1, amount: 2 }],
      };

      const mockEmployee = { id: 1, name: "John Doe" };
      const mockProduct = { id: 1, price: 50 };
      const mockCustomer = { id: 2, first_name: "John", last_name: "Doe" };
      const mockSavedOrder = {
        id: 1,
        price: 100,
        paid: true,
        completed: true,
        order_date: new Date(),
        payment_type: "credit_card",
        created_by_employee: mockEmployee,
        person: mockCustomer,
      };

      employeeAccess.employeeById.mockResolvedValue(mockEmployee);
      productAccess.productById.mockResolvedValue(mockProduct);
      personAccess.personByFirstLastName.mockResolvedValue(undefined);
      employeeAccess.getOneEmployee.mockResolvedValue(mockEmployee);
      personAccess.createPerson.mockResolvedValue(mockCustomer);

      orderRepository.create.mockReturnValue(mockSavedOrder);
      orderRepository.save.mockResolvedValue(mockSavedOrder);

      orderRepository.findOne.mockResolvedValue(null);

      mapper.orderMapper.mockReturnValue(mockSavedOrder);

      await expect(orderAccess.createOrder(orderInput)).rejects.toThrow(
        "Failed to create order, an error occurred while saving"
      );
    });
    it("should fail to create an order and throw a failed to create order error when customer is set", async () => {
        const orderInput = {
          price: 100,
          paid: true,
          completed: true,
          order_date: new Date(),
          payment_type: "credit_card",
          employee_id: 1,
          first_name: "John",
          last_name: "Doe",
          products: [{ id: 1, amount: 2 }],
        };
  
        const mockEmployee = { id: 1, name: "John Doe" };
        const mockProduct = { id: 1, price: 50 };
        const mockCustomer = { id: 2, first_name: "John", last_name: "Doe" };
        const mockSavedOrder = {
          id: 1,
          price: 100,
          paid: true,
          completed: true,
          order_date: new Date(),
          payment_type: "credit_card",
          created_by_employee: mockEmployee,
          person: mockCustomer,
        };
  
        employeeAccess.employeeById.mockResolvedValue(mockEmployee);
        productAccess.productById.mockResolvedValue(mockProduct);
        personAccess.personByFirstLastName.mockResolvedValue({firstName: "test", lastName:"test2"});
        employeeAccess.getOneEmployee.mockResolvedValue(mockEmployee);
        personAccess.createPerson.mockResolvedValue(mockCustomer);
  
        orderRepository.create.mockReturnValue(mockSavedOrder);
        orderRepository.save.mockResolvedValue(mockSavedOrder);
  
        orderRepository.findOne.mockResolvedValue(null);
  
        mapper.orderMapper.mockReturnValue(mockSavedOrder);
  
        await expect(orderAccess.createOrder(orderInput)).rejects.toThrow(
          "Failed to create order, an error occurred while saving"
        );
      });
    it("should fail to create an order and throw a failed to create order error when price is not set", async () => {
        const orderInput = {
          paid: true,
          completed: true,
          order_date: new Date(),
          payment_type: "credit_card",
          employee_id: 1,
          first_name: "John",
          last_name: "Doe",
          products: [{ id: 1, amount: 2 }],
        };
  
        const mockEmployee = { id: 1, name: "John Doe" };
        const mockProduct = { id: 1, price: 50 };
        const mockCustomer = { id: 2, first_name: "John", last_name: "Doe" };
        const mockSavedOrder = {
          id: 1,
          price: 100,
          paid: true,
          completed: true,
          order_date: new Date(),
          payment_type: "credit_card",
          created_by_employee: mockEmployee,
          person: mockCustomer,
        };
  
        employeeAccess.employeeById.mockResolvedValue(mockEmployee);
        productAccess.productById.mockResolvedValue(mockProduct);
        personAccess.personByFirstLastName.mockResolvedValue(mockEmployee);
        employeeAccess.getOneEmployee.mockResolvedValue(mockEmployee);
        personAccess.createPerson.mockResolvedValue(mockCustomer);
  
        orderRepository.create.mockReturnValue(mockSavedOrder);
        orderRepository.save.mockResolvedValue(mockSavedOrder);
  
        orderRepository.findOne.mockResolvedValue(null);
  
        mapper.orderMapper.mockReturnValue(mockSavedOrder);
  
        await expect(orderAccess.createOrder(orderInput)).rejects.toThrow(
          "Failed to create order, no price was given"
        );
      });
    it("should throw an error if site is not found", async () => {
      const orderInput = {
        price: 100,
        paid: true,
        completed: true,
        order_date: new Date(),
        payment_type: "credit_card",
        employee_id: 1,
        site_id: 999,
        products: [{ id: 1, amount: 2 }],
      };

      siteAccess.siteById.mockResolvedValue(undefined);

      await expect(orderAccess.createOrder(orderInput)).rejects.toThrow(
        "Failed to create order, no site with id 999"
      );
    });

    it("should throw an error if employee is not found", async () => {
      const orderInput = {
        price: 100,
        paid: true,
        completed: true,
        order_date: new Date(),
        payment_type: "credit_card",
        employee_id: 999,
        site_id: 1,
        products: [{ id: 1, amount: 2 }],
      };

      siteAccess.siteById.mockResolvedValue({ id: 1, name: "Test Site" });
      employeeAccess.employeeById.mockResolvedValue(undefined);
      employeeAccess.getOneEmployee.mockResolvedValue(undefined);

      await expect(orderAccess.createOrder(orderInput)).rejects.toThrow(
        "Failed to create order, no employee with id 999 exists"
      );
    });

    it("should throw an error if product is not found", async () => {
      const orderInput = {
        price: 100,
        paid: true,
        completed: true,
        order_date: new Date(),
        payment_type: "credit_card",
        employee_id: 1,
        site_id: 1,
        products: [{ id: 999, amount: 2 }],
      };

      siteAccess.siteById.mockResolvedValue({ id: 1, name: "Test Site" });
      employeeAccess.employeeById.mockResolvedValue({
        id: 1,
        name: "John Doe",
      });
      employeeAccess.getOneEmployee.mockResolvedValue({
        id: 1,
        name: "John Doe",
      });
      productAccess.productById.mockResolvedValue(undefined);

      await expect(orderAccess.createOrder(orderInput)).rejects.toThrow(
        "Failed to create order, no product with id 999 exists"
      );
    });
  });

  describe("updateSiteOfOrderToNull", () => {
    it("should update the site of orders to null for the given site id", async () => {
      const siteId = 1;

      orderRepository.update.mockResolvedValue({ affected: 1 });

      await orderAccess.updateSiteOfOrderToNull(siteId);

      expect(orderRepository.update).toHaveBeenCalledWith(
        { site: { id: siteId } },
        { site: undefined }
      );
    });
  });

  describe("orderBySite", () => {
    it("should return orders for the specified site", async () => {
      const siteId = 1;
      const mockOrders = [{ id: 1, site: { id: siteId } }];
      const mockMappedOrders = [{ id: 1, site_id: siteId }];

      orderRepository.find.mockResolvedValue(mockOrders);
      mapper.ordersMapper.mockReturnValue(mockMappedOrders);

      const result = await orderAccess.orderBySite(siteId);

      expect(result).toEqual(mockMappedOrders);
      expect(orderRepository.find).toHaveBeenCalledWith({
        where: { site: { id: siteId } },
        relations: expect.anything(),
      });
    });

    it("should throw an error if no orders are found for the site", async () => {
      const siteId = 999;

      orderRepository.find.mockResolvedValue([]);

      await expect(orderAccess.orderBySite(siteId)).rejects.toThrow(
        "Failed to fetch orders, no orders to fetch"
      );
    });
  });

  describe("orders", () => {
    it("should return all orders", async () => {
      const mockOrders = [{ id: 1 }];
      const mockMappedOrders = [{ id: 1 }];

      orderRepository.find.mockResolvedValue(mockOrders);
      mapper.ordersMapper.mockReturnValue(mockMappedOrders);

      const result = await orderAccess.orders();

      expect(result).toEqual(mockMappedOrders);
      expect(orderRepository.find).toHaveBeenCalledWith({
        relations: expect.anything(),
      });
    });

    it("should throw an error if no orders are found", async () => {
      orderRepository.find.mockResolvedValue([]);

      await expect(orderAccess.orders()).rejects.toThrow(
        "Failed to fetch orders, no orders to fetch"
      );
    });
  });

  describe("ordersByDate", () => {
    it("should return orders for the specified date", async () => {
      const mockDate = "2024-12-01";
      const order_date = new Date(mockDate)
      order_date.setUTCHours(0, 0, 0, 101);
      const mockOrders = [{ id: 1, order_date: order_date }];
      const mockMappedOrders = [{ id: 1, order_date: mockDate }];

      orderRepository.find.mockResolvedValue(mockOrders);
      mapper.ordersMapper.mockReturnValue(mockMappedOrders);

      const result = await orderAccess.ordersByDate(mockDate);

      expect(result).toEqual(mockMappedOrders);
      expect(orderRepository.find).toHaveBeenCalledWith({
        where: { order_date: order_date },
        relations: expect.anything(),
      });
    });

    it("should throw an error if no orders are found for the specified date", async () => {
      const mockDate = "2024-12-01";
      orderRepository.find.mockResolvedValue([]);

      await expect(orderAccess.ordersByDate(mockDate)).rejects.toThrow(
        "Failed to fetch orders, no orders to fetch"
      );
    });
  });

  describe("orderById", () => {
    it("should return an order by id", async () => {
      const mockOrder = { id: 1, price: 100 };
      const mockMappedOrder = { id: 1, price: 100 };

      orderRepository.findOne.mockResolvedValue(mockOrder);
      mapper.orderMapper.mockReturnValue(mockMappedOrder);

      const result = await orderAccess.orderById(1);

      expect(result).toEqual(mockMappedOrder);
      expect(orderRepository.findOne).toHaveBeenCalledWith({
        where: { id: 1 },
        relations: expect.anything(),
      });
    });

    it("should throw an error if no order is found by id", async () => {
      orderRepository.findOne.mockResolvedValue(undefined);

      await expect(orderAccess.orderById(1)).rejects.toThrow(
        "Failed to fetch order, no order with id 1 exists"
      );
    });
  });
});
