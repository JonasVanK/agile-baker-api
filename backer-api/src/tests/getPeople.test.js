const tester = require('graphql-tester').tester;
describe('get people', () => {
    let test
    beforeAll(() => {
        test = tester({
            url: `https://127.0.0.1:3000/graphql`,
            contentType: 'application/json'
        })
    })
    it('Should return x values', done => {
        test(
            JSON.stringify({
                query: '{getPeople{id}}'
            }),
            { jar: true }
        )
        .then(res => {
            expect(res).toHaveProperty('data.getPeople');
            expect(Array.isArray(res.data.getPeople)).toBe(true);

            res.data.getPeople.forEach((person) => {
                expect(person).toHaveProperty('id');
            });
            done()
        })
        .catch((err) => {
            done.fail(err);
        });
        //expect(true).toBe(true)
    })
})