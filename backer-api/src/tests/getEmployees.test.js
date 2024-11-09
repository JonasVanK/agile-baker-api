import { query } from '../database/db';
import { employeeResolvers } from '../graphql/resolvers/employeeResolvers';

//const query2 = jest.fn<typeof query>()

jest.mock('../database/db', () => ({
    query: jest.fn(),
  }));
describe('get employees', () => {
    it('Should return values', async () => {
        const mockRows = {data:{people:[
            { id: 1, first_name: "Thibe", last_name: "p", difficulty: "true", active: "true", image: "https://test1" },
            { id: 2, first_name: "Pjot", last_name: "b", difficulty: "true", active: "true", image: "https://test2" },
            { id: 3, first_name: "Robin", last_name: "b", difficulty: "true", active: "true", image: "https://test3" },
            { id: 4, first_name: "Jonas", last_name: "v", difficulty: "true", active: "true", image: "https://test4" },
          ]}};
        query.mockResolvedValue({ rows: mockRows });
        const result = await employeeResolvers.Query.getEmployees();
        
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
    it('Should return no employees to fetch', async () => {
        const mockRows = []
        query.mockResolvedValue({ rows: mockRows });
        await expect(employeeResolvers.Query.getEmployees()).rejects.toThrow('no employees to fetch');
    })
    it('Should return error', async () => {
        query.mockRejectedValue(new Error('Database query failed'));
        await expect(employeeResolvers.Query.getEmployees()).rejects.toThrow('Failed to fetch employees');
    })
})