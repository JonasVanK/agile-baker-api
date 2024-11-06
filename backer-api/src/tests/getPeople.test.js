import {tester} from 'graphql-tester'
import { query } from '../database/db';
import { personResolvers } from '../graphql/resolvers/personResolvers';

//const query2 = jest.fn<typeof query>()

jest.mock('../database/db', () => ({
    query: jest.fn(),
  }));
describe('get people', () => {
    it('Should return values', async () => {
        const mockRows = {data:{people:[
            { id: 1, firstname: "Thibe", lastname: "p" },
            { id: 2, firstname: "Pjot", lastname: "b" },
          ]}};
        query.mockResolvedValue({ rows: mockRows });
        const result = await personResolvers.Query.people();
        
        expect(result).toHaveProperty('data.people');
        expect(Array.isArray(result.data.people)).toBe(true);
        result.data.people.forEach((person) => {
            expect(person).toHaveProperty('id');
        });
    })
    it('Should return error', async () => {
        query.mockRejectedValue(new Error('Database query failed'));
        await expect(personResolvers.Query.people()).rejects.toThrow('Failed to fetch people');
    })
})