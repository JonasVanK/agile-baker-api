import { buildSchema } from 'graphql';

export const siteShema = buildSchema(`
    type Site {
        id: ID!
        name: String!
    }

    type Query {
        getSites: [Site!]!
        getSite(id: ID!): Site!
    }
    
    input SiteInput{
        name: String!
    }
    
    type Mutation{
        createSite(site: SiteInput!): Site!
        deleteSite(id: ID!): Site!
    }
`);
