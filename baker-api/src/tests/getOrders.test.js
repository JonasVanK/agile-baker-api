
jest.mock('../database/db', () => ({
  query: jest.fn(),
}));

describe('getOrders', () => {
  it('should do nothing', () => {
    expect(true).toBe(true)
  })
  
});
