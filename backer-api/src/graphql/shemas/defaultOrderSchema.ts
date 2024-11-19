import { buildSchema } from 'graphql';

export const defaultOrderShema = buildSchema(`
  type Product {
    id: ID!
    product_name: String!
    price: Float!
    image: String!
    day_of_week: String!
    amount: Int!
  }
  type DefaultOrder {
    id: ID!
    site_id: ID!
    day_of_week: String!
    products: [Product!]!
  }
  

  type Query {
    getDefaultOrdersBySite(id:ID!): [DefaultOrder!]!
    getDefaultOrdersByDayOfWeek(day_of_week:String!): [DefaultOrder!]!
    getDefaultOrder(id:ID!): DefaultOrder
  }
`);