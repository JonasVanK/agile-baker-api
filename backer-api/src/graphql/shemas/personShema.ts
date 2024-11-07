import { buildSchema } from 'graphql';

export const personShema = buildSchema(`
  type Person {
    id: ID!
    firstname: String!
    lastname: String!
  }

  type Query {
    people: [Person!]
  }
`);