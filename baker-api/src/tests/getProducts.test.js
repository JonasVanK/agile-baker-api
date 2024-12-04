


jest.mock('../database/db', () => ({
    query: jest.fn(),
  }));
describe('get products', () => {
    it('should do nothing', () => {
        expect(true).toBe(true)
      })

})