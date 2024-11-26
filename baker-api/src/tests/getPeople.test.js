import { query } from '../database/db';
import { personResolvers } from '../graphql/resolvers/personResolvers';

//Const query2 = jest.fn<typeof query>()

jest.mock('../database/db', () => ({
    query: jest.fn(),
  }));
describe('get people', () => {
    it('Should return values', async () => {
        const mockRows = {data:{people:[
            { id: 1, first_name: "Thibe", last_name: "p" },
            { id: 2, first_name: "Pjot", last_name: "b" },
          ]}};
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
    it('Should return no people to fetch', async () => {
        const mockRows = []
        query.mockResolvedValue({ rows: mockRows });
        await expect(personResolvers.Query.getPeople()).rejects.toThrow('no people to fetch');
    })
    it('Should return error', async () => {
        query.mockRejectedValue(new Error('Database query failed'));
        await expect(personResolvers.Query.getPeople()).rejects.toThrow('Failed to fetch people');
    })
})