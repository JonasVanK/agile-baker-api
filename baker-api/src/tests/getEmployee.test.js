import { query } from '../database/db';
import { employeeResolvers } from '../graphql/resolvers/employeeResolvers';


jest.mock('../database/db', () => ({
    query: jest.fn(),
}));
describe('get employee', () => {
    it('should return an employee with given id', async () => {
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
    it('should return there is no employee with given id', async () => {
        const mockRows = []
        query.mockResolvedValue({ rows: mockRows });
        await expect(employeeResolvers.Query.getEmployee(null, { id: 1 })).rejects.toThrow('Failed to fetch employee, no employee with id 1 exists');
    })
    it('should return invalid id when id is invalid', async () => {
        const mockRows = []
        query.mockResolvedValue({ rows: mockRows });
        await expect(employeeResolvers.Query.getEmployee(null, { id: -1 })).rejects.toThrow('-1 is an invalid id');
    })
    it('should return failed to fetch when the database fails', async () => {
        query.mockRejectedValue(new Error('Database query failed'));
        await expect(employeeResolvers.Query.getEmployee(null, { id: 1 })).rejects.toThrow('Failed to fetch employee');
    })
})