
jest.mock('../database/db', () => ({
    query: jest.fn(),
  }));
describe('get products by day of week', () => {
    it('should do nothing', () => {
        expect(true).toBe(true)
      })

})