import { buildSchema } from 'graphql';

export const employeeShema = buildSchema(`
  type Employee {
    id: ID!
    first_name: String!
    last_name: String!
    is_admin: Boolean!
    image: String!
    active: Boolean!
    difficulty: Boolean!
  }

  type Query {
    getEmployees: [Employee!]!
    getActiveEmployees: [Employee!]!
    getEmployee(id: ID!): Employee!
  }

  input EmployeeInput{
    first_name: String!
    last_name: String!
    password : String!
    is_admin: Boolean!
    image: String!
    active: Boolean!
    difficulty: Boolean!
  }
  
  type Mutation {
    createEmployee(employee: EmployeeInput!) : Employee!
  }
`);