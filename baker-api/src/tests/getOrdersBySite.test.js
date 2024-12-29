import { orderResolvers } from "../graphql/resolvers/orderResolvers";
import { orderAccess } from "../services/dependencyInjectionService";

jest.mock("../services/dependencyInjectionService", () => ({
  orderAccess: {
    orderBySite: jest.fn(),
  },
}));

describe('orderResolvers', () => {
  describe('Query: getOrdersBySite', () => {
    it('should return orders when a valid site id is provided', async () => {
      const mockOrders = [
        { id: 1, price: 100, site: { id: 1, name: 'Test Site' } },
        { id: 2, price: 200, site: { id: 1, name: 'Test Site' } },
      ];
      orderAccess.orderBySite.mockResolvedValue(mockOrders);

      const result = await orderResolvers.Query.getOrdersBySite(null, { id: 1 });

      expect(result).toEqual(mockOrders);
      expect(orderAccess.orderBySite).toHaveBeenCalledWith(1);
    });

    it('should throw an error if no orders are found for the site', async () => {
      orderAccess.orderBySite.mockResolvedValue([]);

      try {
        await orderResolvers.Query.getOrdersBySite(null, { id: 1 });
      } catch (err) {
        expect(err.message).toBe('Failed to fetch orders, no orders to fetch');
      }
    });

    it('should throw an error if the site id is invalid', async () => {
      try {
        await orderResolvers.Query.getOrdersBySite(null, { id: 'invalid' });
      } catch (err) {
        expect(err.message).toBe('Failed to fetch orders, invalid is an invalid id');
      }
    });

    /*it('should throw an error if the database query fails', async () => {
      orderAccess.orderBySite.mockRejectedValue(new Error('Database query failed'));

      try {
        await orderResolvers.Query.getOrdersBySite(null, { id: 1 });
      } catch (err) {
        expect(err.message).toBe('Failed to fetch orders');
      }
    });*/
  });
});
