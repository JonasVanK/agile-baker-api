import { buildSchema } from 'graphql';

export const productShema = buildSchema(`
  type Person {
    id: ID!
    firstname: String!
    lastname: String!
  }

  type Query {
    people: [Person!]
  }
`);