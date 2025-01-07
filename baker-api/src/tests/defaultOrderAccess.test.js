import { DefaultOrderAccessImplementation } from "../dataAccess/defaultOrderAccess";
import { Repository } from "typeorm";
import {
  defaultOrderAccess,
  defaultOrderHasProductsAccess,
  siteAccess,
} from "../services/dependencyInjectionService";
import { WeekDay } from "../types/index";
import { afterEach, describe, mock } from "node:test";

jest.mock("typeorm", () => ({
  Repository: jest.fn().mockImplementation(() => ({
    find: jest.fn(),
    findOne: jest.fn(),
    delete: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
  })),
}));

jest.mock("../services/dependencyInjectionService", () => ({
  defaultOrderHasProductsAccess: {
    deleteDefaultOrderHasProduct: jest.fn(),
    createOrderHasProduct: jest.fn(),
  },
  siteAccess: {
    siteById: jest.fn(),
  },
}));

describe("DefaultOrderAccessImplementation", () => {
  let defaultOrderRepository;
  let defaultOrderMapper;
  let defaultOrderAccess;

  beforeEach(() => {
    defaultOrderRepository = new Repository();
    defaultOrderMapper = {
      defaultOrdersMapper: jest.fn(),
      defaultOrderMapper: jest.fn(),
    };
    defaultOrderAccess = new DefaultOrderAccessImplementation(
      defaultOrderMapper,
      defaultOrderRepository
    );
  });
  describe("defaultOrdersBySite", () => {
    it("should fetch default orders by site and return mapped result", async () => {
      const siteId = 1;
      const mockOrders = [{ id: 1 }, { id: 2 }];
      const mappedOrders = [{ id: 1 }, { id: 2 }];

      defaultOrderRepository.find.mockResolvedValue(mockOrders);
      defaultOrderMapper.defaultOrdersMapper.mockReturnValue(mappedOrders);

      const result = await defaultOrderAccess.defaultOrdersBySite(siteId);

      expect(result).toEqual(mappedOrders);
      expect(defaultOrderRepository.find).toHaveBeenCalledWith({
        where: { site: { id: siteId } },
        relations: [
          "site",
          "defaultOrderProducts",
          "defaultOrderProducts.product",
        ],
      });
      expect(defaultOrderMapper.defaultOrdersMapper).toHaveBeenCalledWith(
        mockOrders
      );
    });
  });

  describe("defaultOrdersByDayOfWeek", () => {
    it("should fetch default orders by day of the week and return mapped result", async () => {
      const weekDay = WeekDay.Monday;
      const numericValue = WeekDay[weekDay];
      const mockOrders = [{ id: 1 }, { id: 2 }];
      const mappedOrders = [{ id: 1 }, { id: 2 }];

      defaultOrderRepository.find.mockResolvedValue(mockOrders);

      defaultOrderMapper.defaultOrdersMapper.mockReturnValue(mappedOrders);

      const result = await defaultOrderAccess.defaultOrdersByDayOfWeek(weekDay);

      expect(result).toEqual(mappedOrders);
      expect(defaultOrderRepository.find).toHaveBeenCalledWith({
        where: { day_of_week: numericValue },
        relations: [
          "site",
          "defaultOrderProducts",
          "defaultOrderProducts.product",
        ],
      });
      expect(defaultOrderMapper.defaultOrdersMapper).toHaveBeenCalledWith(
        mockOrders
      );
    });
  });

  describe("defaultOrderById", () => {
    it("should fetch default order by ID and return mapped result", async () => {
      const id = 1;
      const mockOrder = { id: 1 };
      const mappedOrder = { id: 1 };

      defaultOrderRepository.findOne.mockResolvedValue(mockOrder);

      defaultOrderMapper.defaultOrderMapper.mockReturnValue(mappedOrder);

      const result = await defaultOrderAccess.defaultOrderById(id);

      expect(result).toEqual(mappedOrder);
      expect(defaultOrderRepository.findOne).toHaveBeenCalledWith({
        where: { id },
        relations: [
          "site",
          "defaultOrderProducts",
          "defaultOrderProducts.product",
        ],
      });
      expect(defaultOrderMapper.defaultOrderMapper).toHaveBeenCalledWith(
        mockOrder
      );
    });
    it("should not call the functions", async () => {
      const id = 1;
      const mappedOrder = { id: 1 };

      defaultOrderRepository.findOne.mockResolvedValue(undefined);

      defaultOrderMapper.defaultOrderMapper.mockReturnValue(mappedOrder);

      const result = await defaultOrderAccess.defaultOrderById(id);

      expect(result).toEqual(undefined);
      expect(defaultOrderMapper.defaultOrderMapper).not.toHaveBeenCalledWith();
    });
  });

  describe("deleteDefaultOrder", () => {
    it("should delete the default order and call deleteDefaultOrderHasProduct", async () => {
      const id = 1;

      defaultOrderRepository.delete.mockResolvedValue(undefined);
      defaultOrderHasProductsAccess.deleteDefaultOrderHasProduct.mockResolvedValue(
        undefined
      );

      await defaultOrderAccess.deleteDefaultOrder(id);

      expect(
        defaultOrderHasProductsAccess.deleteDefaultOrderHasProduct
      ).toHaveBeenCalledWith(id);
      expect(defaultOrderRepository.delete).toHaveBeenCalledWith(id);
    });
  });
  describe("createDefaultOrder", () => {
    it("should create a default order successfully", async () => {
      const input = {
        site_id: 1,
        day_of_week: "monday",
        products: [
          { id: 101, amount: 5 },
          { id: 102, amount: 3 },
        ],
      };
      jest
        .spyOn(defaultOrderAccess, "defaultOrderForWeekdayExists")
        .mockResolvedValue(undefined);
      const siteMock = { id: 1, name: "Test Site" };
      const savedOrderMock = { id: 1001, day_of_week: 1, site: siteMock };
      jest.spyOn(defaultOrderAccess, "idExists").mockResolvedValue(siteMock);
      defaultOrderRepository.create.mockReturnValue(savedOrderMock);
      defaultOrderRepository.save.mockResolvedValue(savedOrderMock);
      jest
        .spyOn(defaultOrderAccess, "defaultOrderById")
        .mockResolvedValue(savedOrderMock);

      const result = await defaultOrderAccess.createDefaultOrder(input);

      expect(defaultOrderAccess.idExists).toHaveBeenCalledWith(input.site_id);
      expect(
        defaultOrderAccess.defaultOrderForWeekdayExists
      ).toHaveBeenCalledWith(input.site_id, input.day_of_week);
      expect(defaultOrderRepository.create).toHaveBeenCalledWith({
        day_of_week: 1,
        site: siteMock,
      });
      expect(defaultOrderRepository.save).toHaveBeenCalledWith(savedOrderMock);
      expect(
        defaultOrderHasProductsAccess.createOrderHasProduct
      ).toHaveBeenCalledTimes(2);
      expect(
        defaultOrderHasProductsAccess.createOrderHasProduct
      ).toHaveBeenCalledWith({
        defaultOrderId: savedOrderMock.id,
        productId: 101,
        amount: 5,
      });
      expect(
        defaultOrderHasProductsAccess.createOrderHasProduct
      ).toHaveBeenCalledWith({
        defaultOrderId: savedOrderMock.id,
        productId: 102,
        amount: 3,
      });
      expect(result).toEqual(savedOrderMock);
    });

    it("should throw an error if the site does not exist", async () => {
      const input = {
        site_id: 99,
        day_of_week: "Monday",
        products: [],
      };
      jest
        .spyOn(defaultOrderAccess, "defaultOrderForWeekdayExists")
        .mockResolvedValue(undefined);
      jest
        .spyOn(defaultOrderAccess, "idExists")
        .mockRejectedValue(
          new Error("Failed to create default order, no site with id 99 exists")
        );
      await expect(
        defaultOrderAccess.createDefaultOrder(input)
      ).rejects.toThrow(
        "Failed to create default order, no site with id 99 exists"
      );

      expect(defaultOrderAccess.idExists).toHaveBeenCalledWith(input.site_id);
      expect(
        defaultOrderAccess.defaultOrderForWeekdayExists
      ).not.toHaveBeenCalled();
      expect(defaultOrderRepository.create).not.toHaveBeenCalled();
    });

    it("should throw an error if a default order already exists for the same site and day", async () => {
      const input = {
        site_id: 1,
        day_of_week: "monday",
        products: [],
      };
      const siteMock = { id: 1, name: "Test Site" };
      jest.spyOn(defaultOrderAccess, "idExists").mockResolvedValue(siteMock);
      jest
        .spyOn(defaultOrderAccess, "defaultOrderForWeekdayExists")
        .mockRejectedValueOnce(
          new Error("default order for Monday already exists")
        );
      await expect(
        defaultOrderAccess.createDefaultOrder(input)
      ).rejects.toThrow("default order for Monday already exists");

      expect(
        defaultOrderAccess.defaultOrderForWeekdayExists
      ).toHaveBeenCalledWith(input.site_id, input.day_of_week);
      expect(defaultOrderRepository.create).not.toHaveBeenCalled();
    });

    it("should throw an error if saving the default order fails", async () => {
      const input = {
        site_id: 1,
        day_of_week: "monday",
        products: [],
      };
      const siteMock = { id: 1, name: "Test Site" };
      jest
        .spyOn(defaultOrderAccess, "defaultOrderForWeekdayExists")
        .mockResolvedValue(undefined);
      jest.spyOn(defaultOrderAccess, "idExists").mockResolvedValue(siteMock);
      defaultOrderRepository.find.mockReturnValue(undefined);
      defaultOrderRepository.save.mockRejectedValue(
        new Error("Failed to save default order")
      );

      await expect(
        defaultOrderAccess.createDefaultOrder(input)
      ).rejects.toThrow("Failed to save default order");

      expect(defaultOrderAccess.idExists).toHaveBeenCalledWith(input.site_id);
      expect(
        defaultOrderAccess.defaultOrderForWeekdayExists
      ).toHaveBeenCalledWith(input.site_id, input.day_of_week);
      expect(defaultOrderRepository.save).toHaveBeenCalled();
    });
  });
  describe("idExists", () => {
    it("should return a site object if the ID exists", async () => {
      const siteMock = { id: 1, name: "Test Site" };
      siteAccess.siteById.mockResolvedValue(siteMock);

      const result = await defaultOrderAccess.idExists(1);

      expect(siteAccess.siteById).toHaveBeenCalledWith(1);
      expect(result).toEqual(siteMock);
    });

    it("should throw an error if the ID does not exist", async () => {
      siteAccess.siteById.mockResolvedValue(null);
      await expect(defaultOrderAccess.idExists(99)).rejects.toThrow(
        "Failed to create default order, no site with id 99 exists"
      );
    });
  });
  describe("defaultOrderForWeekdayExists", () => {
    it("should not throw an error if no default order exists for the site and weekday", async () => {
      defaultOrderRepository.find.mockResolvedValue([]);

      await expect(
        defaultOrderAccess.defaultOrderForWeekdayExists(1, WeekDay.monday)
      ).resolves.not.toThrow();
    });

    it("should throw an error if a default order already exists for the site and weekday", async () => {
      defaultOrderRepository.find.mockResolvedValue([
        {
          id: 1,
          day_of_week: WeekDay.monday,
          site: { id: 1, name: "Test Site" },
        },
      ]);

      await expect(
        defaultOrderAccess.defaultOrderForWeekdayExists(1, WeekDay.monday)
      ).rejects.toThrow("Failed to create default order, default order for monday already exists");
    });
  });
  describe("defaultOrderExists", () => {
    it("should return a default order object if the ID exists", async () => {
      const defaultOrderMock = {
        "id": "2",
        "day_of_week": "tuesday",
        "products": [
          {
            "id": "1",
            "product_name": "Bread",
            "price": 2.5,
            "amount": 3,
            "image": "bread.png",
            "day_of_week": "tuesday"
          },
        ]
      };
      jest
        .spyOn(defaultOrderAccess, "defaultOrderById")
        .mockResolvedValue(defaultOrderMock);
      const result = await defaultOrderAccess.defaultOrderExists(1);

      expect(defaultOrderAccess.defaultOrderById).toHaveBeenCalledWith(1);
      expect(result).toEqual(defaultOrderMock);
    });

    it("should throw an error if the ID does not exist", async () => {
      jest
        .spyOn(defaultOrderAccess, "defaultOrderById")
        .mockResolvedValue(undefined);
      await expect(defaultOrderAccess.defaultOrderExists(99)).rejects.toThrow(
        `Failed to update default order, no default order with id 99 exists`
      );
    });
  });

  describe("UpdateDefaultOrder", () => {
    it("should update a default order successfully", async () => {
      const input = {
        id: 1,
        products: [
          { id: 101, amount: 5 },
          { id: 102, amount: 3 },
        ],
      };
      const defaultOrderMock = {
        "id": "2",
        "day_of_week": "tuesday",
        "products": [
          {
            "id": "1",
            "product_name": "Bread",
            "price": 2.5,
            "amount": 3,
            "image": "bread.png",
            "day_of_week": "tuesday"
          },
        ]
      };
      jest
        .spyOn(defaultOrderAccess, "defaultOrderExists")
        .mockResolvedValue(defaultOrderMock);
      defaultOrderHasProductsAccess.deleteDefaultOrderHasProduct.mockResolvedValue()
      defaultOrderHasProductsAccess.createOrderHasProduct.mockReturnValue();
      jest
        .spyOn(defaultOrderAccess, "defaultOrderById")
        .mockResolvedValue(defaultOrderMock);

      const result = await defaultOrderAccess.updateDefaultOrder(input);

      expect(defaultOrderAccess.defaultOrderExists).toHaveBeenCalledWith(input.id);
      
      expect(
        defaultOrderHasProductsAccess.createOrderHasProduct
      ).toHaveBeenCalledWith({
        defaultOrderId: defaultOrderMock.id,
        productId: 101,
        amount: 5,
      });
      expect(
        defaultOrderHasProductsAccess.createOrderHasProduct
      ).toHaveBeenCalledWith({
        defaultOrderId: defaultOrderMock.id,
        productId: 102,
        amount: 3,
      });
      expect(result).toEqual(defaultOrderMock);
    });
  });

});
