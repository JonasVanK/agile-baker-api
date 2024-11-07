import { buildSchema } from 'graphql';

export const productShema = buildSchema(`
    type Product {
        id: ID!
        product_name: String!
        price: Float!
        image: String!
    }

    type Query {
        products: [Product!]!
    }
`);