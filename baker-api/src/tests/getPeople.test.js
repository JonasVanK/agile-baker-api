import { query } from '../database/db';
import { personResolvers } from '../graphql/resolvers/personResolvers';


jest.mock('../database/db', () => ({
    query: jest.fn(),
}));
describe('get people', () => {
    it('should return people', async () => {
        const mockRows = {
            data: {
                people: [
                    { id: 1, first_name: "Thibe", last_name: "p" },
                    { id: 2, first_name: "Pjot", last_name: "b" },
                ]
            }
        };
        query.mockResolvedValue({ rows: mockRows });
        const result = await personResolvers.Query.getPeople();

        expect(result).toHaveProperty('data.people');
        expect(Array.isArray(result.data.people)).toBe(true);
        result.data.people.forEach((person) => {
            expect(person).toHaveProperty('id');
            expect(person).toHaveProperty('first_name');
            expect(person).toHaveProperty('last_name');
        });
    })
    it('should return no people to fetch when there are no people in the database', async () => {
        const mockRows = []
        query.mockResolvedValue({ rows: mockRows });
        await expect(personResolvers.Query.getPeople()).rejects.toThrow('no people to fetch');
    })
    it('should return failed to fetch when the database fails', async () => {
        query.mockRejectedValue(new Error('Database query failed'));
        await expect(personResolvers.Query.getPeople()).rejects.toThrow('Failed to fetch people');
    })
})