import { buildSchema } from 'graphql';

export const sitesShema = buildSchema(`
    type Site {
        id: ID!
        name: String!
    }

    type Query {
        getSites: [Site!]!
        getSite(id: ID!): Site!
    }
`);
