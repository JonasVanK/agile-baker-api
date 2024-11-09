import { buildSchema } from 'graphql';

export const personShema = buildSchema(`
  type Person {
    id: ID!
    first_name: String!
    last_name: String!
  }

  type Query {
    getPeople: [Person!]
  }
`);