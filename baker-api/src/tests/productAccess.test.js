import { ProductAccessImplementation } from "../dataAccess/productAccess";
import { WeekDay } from "../types";

describe('ProductAccessImplementation', () => {
  let productRepository;
  let productAccess;
  let manager;

  beforeEach(() => {
    productRepository = {
      create: jest.fn(),
      save: jest.fn(),
      findOne: jest.fn(),
      find: jest.fn(),
    };

    manager = {
      transaction: jest.fn(),
    };
    
    productAccess = new ProductAccessImplementation(productRepository, manager);
  });

  describe('createProducts', () => {
    it('should create and save a product successfully', async () => {
      const mockProductInput = {
        product_name: "Mock Product",
        price: 100,
        image: "mock-image.jpg",
        day_of_week: "monday",
      };

      const mockProduct = {
        id: 1,
        product_name: "Mock Product",
        price: 100,
        image: "mock-image.jpg",
        day_of_week: WeekDay.monday,
      };

      productRepository.create.mockReturnValue(mockProduct);
      productRepository.save.mockResolvedValue(mockProduct);

      const result = await productAccess.createProducts(mockProductInput);

      expect(result).toEqual(mockProduct);
      expect(productRepository.create).toHaveBeenCalledWith(mockProductInput);
      expect(productRepository.save).toHaveBeenCalledWith(mockProduct);
    });
  });

  describe('productById', () => {
    it('should fetch a product by id', async () => {
      const mockProduct = {
        id: 1,
        product_name: "Mock Product",
        price: 100,
        image: "mock-image.jpg",
        day_of_week: WeekDay.monday,
      };

      productRepository.findOne.mockResolvedValue(mockProduct);

      const result = await productAccess.productById(1);

      expect(result).toEqual(mockProduct);
      expect(productRepository.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
    });

    it('should throw an error if product not found', async () => {
      productRepository.findOne.mockResolvedValue(null);

      await expect(productAccess.productById(999)).rejects.toThrow('Failed to fetch product, no product with id 999 exists');
    });
  });

  describe('products', () => {
    it('should fetch all products', async () => {
      const mockProducts = [
        { id: 1, product_name: "Product 1", price: 100, image: "image1.jpg", day_of_week: WeekDay.monday },
        { id: 2, product_name: "Product 2", price: 150, image: "image2.jpg", day_of_week: WeekDay.tuesday },
      ];

      productRepository.find.mockResolvedValue(mockProducts);

      const result = await productAccess.products();

      expect(result).toEqual(mockProducts);
      expect(productRepository.find).toHaveBeenCalled();
    });

    it('should throw an error if no products are found', async () => {
      productRepository.find.mockResolvedValue([]);

      await expect(productAccess.products()).rejects.toThrow('Failed to fetch products, no products to fetch');
    });
  });

  describe('productsByDayOfWeek', () => {
    it('should fetch products by day of the week', async () => {
      const mockProducts = [
        { id: 1, product_name: "Product 1", price: 100, image: "image1.jpg", day_of_week: WeekDay.monday },
        { id: 2, product_name: "Product 2", price: 150, image: "image2.jpg", day_of_week: WeekDay.monday },
      ];

      productRepository.find.mockResolvedValue(mockProducts);

      const result = await productAccess.productsByDayOfWeek('monday');

      expect(result).toEqual(mockProducts);
      expect(productRepository.find).toHaveBeenCalledWith({ where: { day_of_week: WeekDay.monday.toString() } });
    });

    it('should throw an error if no products are found for the given day of week', async () => {
      productRepository.find.mockResolvedValue([]);

      await expect(productAccess.productsByDayOfWeek('sunday')).rejects.toThrow('Failed to fetch products, no products to fetch');
    });
  });
});
