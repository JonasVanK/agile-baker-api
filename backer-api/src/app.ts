import express from "express";
import { graphqlHTTP } from "express-graphql";
import { buildSchema } from "graphql";
import { createHandler } from "graphql-http/lib/use/express";



const schema = buildSchema(`
    type Query {
      hello: String
    }
  `)
   
const root = {
    hello() {
      return "Hello world!"
    },
  }
  const app = express();
  app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
  }))

export default app;
