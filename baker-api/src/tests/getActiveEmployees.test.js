import { query } from '../database/db';
import { employeeResolvers } from '../graphql/resolvers/employeeResolvers';


jest.mock('../database/db', () => ({
    query: jest.fn(),
}));
describe('get active employees', () => {
    it('should return active employees', async () => {
        const mockRows = {
            data: {
                people: [
                    { id: 1, first_name: "Thibe", last_name: "p", difficulty: "true", active: "true", image: "https://test1" },
                    { id: 3, first_name: "Robin", last_name: "b", difficulty: "true", active: "true", image: "https://test3" },
                    { id: 4, first_name: "Jonas", last_name: "v", difficulty: "true", active: "true", image: "https://test4" },
                ]
            }
        };
        query.mockResolvedValue({ rows: mockRows });
        const result = await employeeResolvers.Query.getActiveEmployees();
        expect(result).toHaveProperty('data.people');
        expect(Array.isArray(result.data.people)).toBe(true);
        result.data.people.forEach((employee) => {
            expect(employee).toHaveProperty('id');
            expect(employee).toHaveProperty('first_name');
            expect(employee).toHaveProperty('last_name');
            expect(employee).toHaveProperty('active');
            expect(employee).toHaveProperty('difficulty');
            expect(employee).toHaveProperty('image');
        });
    })
    it('should return a no active employees error when no employees have the active status set to true', async () => {
        const mockRows = []
        query.mockResolvedValue({ rows: mockRows });
        await expect(employeeResolvers.Query.getActiveEmployees()).rejects.toThrow('Failed to fetch employees, no active employees');
    })
    it('should return failed to fetch when the database fails', async () => {
        query.mockRejectedValue(new Error('Database query failed'));
        await expect(employeeResolvers.Query.getActiveEmployees()).rejects.toThrow('Failed to fetch employees');
    })
})