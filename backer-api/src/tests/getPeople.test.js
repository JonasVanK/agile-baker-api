const tester = require('graphql-tester').tester;
describe('get people', () => {
    let test
    beforeAll(() => {
        test = tester({
            url: `http://localhost:3000/graphql`,
            contentType: 'application/json'
        })
    })
    it('Should return x values', async () => {
        try {
            const res = await test(
                JSON.stringify({
                    query: '{people{id}}'
                }),
                { jar: true }
            )
            expect(res).toHaveProperty('data.people');
            expect(Array.isArray(res.data.people)).toBe(true);

            res.data.people.forEach((person) => {
                expect(person).toHaveProperty('id');
            });
        }
        catch (err) {
            throw new Error(`GraphQL request failed: ${err.message}`);
        };
        //expect(true).toBe(true)
    })
})