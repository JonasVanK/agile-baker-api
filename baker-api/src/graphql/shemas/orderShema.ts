import { buildSchema } from 'graphql';

export const orderShema = buildSchema(`
  type Person {
    id: ID!
    first_name: String!
    last_name: String!
  }

  type Employee {
    people_id: ID!
    is_admin: Boolean!
    image: String!
    active: Boolean!
    difficulty: Boolean!
  }

  type Site {
    id: ID!
    name: String!
  }

  type Product {
    id: ID!
    product_name: String!
    price: Float!
    image: String!
    day_of_week: String!
    amount: Int!
  }

  type Order {
    id: ID!
    price: Float!
    paid: Boolean!
    completed: Boolean!
    order_placed_date: String!
    order_date: String!
    order_handled_date: String
    payment_type: String
    people: Person
    employees_created_order: Employee!
    employees_handled_order: Employee
    site: Site
    products: [Product!]!
  }
  
  type Query {
    getOrders: [Order]!
    getOrder(id: ID!): Order!
    getOrdersByDate(date: String!): [Order]!
  }

  input InputProduct {
    id: ID!
    amount: Int!
  }

  input OrderInput {
    price: Float!
    paid: Boolean!
    completed: Boolean!
    payment_type: String
    order_date: String!
    last_name: String
    first_name: String
    site_id: ID
    employee_id: ID!
    products: [InputProduct!]!
  }

  type Mutation {
    createOrder(order: OrderInput!): Order
  }
`);
