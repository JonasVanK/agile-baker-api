import { buildSchema } from 'graphql';

export const productShema = buildSchema(`
    type Product {
        id: ID!
        product_name: String!
        price: Float!
        image: String!
        day_of_week: String!
    }

    type Query {
        products: [Product!]!
        products(day_of_week: String!):[Product!]!
    }
`);