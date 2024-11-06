import { buildSchema } from 'graphql';

export const personSchema = buildSchema(`
  type Person {
    id: ID!
    firstname: String!
    lastname: String!
  }

  type Query {
    getPeople: [Person!]
  }
`);