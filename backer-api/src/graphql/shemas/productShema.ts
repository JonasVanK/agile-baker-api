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
        getProducts: [Product!]!
        getProductsByDayOfWeek(day_of_week: String!):[Product!]!
        getProduct(id: ID!): Product!
    }
        
    input ProductInput {
        product_name: String!
        price: Float!
        image: String!
        day_of_week: String!
    }

    type Mutation {
        createProduct(product: ProductInput!): Product!
    }
}
`);