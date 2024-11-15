import { query } from '../database/db';
import { employeeResolvers } from '../graphql/resolvers/employeeResolvers';

//Const query2 = jest.fn<typeof query>()

jest.mock('../database/db', () => ({
    query: jest.fn(),
  }));
describe('get employee', () => {
    it('Should return value with id', async () => {
        const mockRows = [
            { id: 1, first_name: "Thibe", last_name: "p", difficulty: "true", active: "true", image: "https://test1" },
          ];
        query.mockResolvedValue({ rows: mockRows });
        const result = await employeeResolvers.Query.getEmployee(null, { id: 1 });
        expect(result).toHaveProperty('id');
        expect(result).toHaveProperty('first_name');
        expect(result).toHaveProperty('last_name');
        expect(result).toHaveProperty('active');
        expect(result).toHaveProperty('difficulty');
        expect(result).toHaveProperty('image');
        expect(result.id).toBe(1)
    })
    it('Should return There is no employee with id', async () => {
        const mockRows = []
        query.mockResolvedValue({ rows: mockRows });
        await expect(employeeResolvers.Query.getEmployee(null, { id: 1 })).rejects.toThrow('There is no employee with id 1');
    })
    it('Should return invalid id', async () => {
        const mockRows = []
        query.mockResolvedValue({ rows: mockRows });
        await expect(employeeResolvers.Query.getEmployee(null, { id: -1 })).rejects.toThrow('-1 is an invalid id');
    })
    it('Should return error', async () => {
        query.mockRejectedValue(new Error('Database query failed'));
        await expect(employeeResolvers.Query.getEmployee(null, { id: 1 })).rejects.toThrow('Failed to fetch employee');
    })
})