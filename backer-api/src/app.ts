import express from "express";
import { schema } from './graphql';
import 'reflect-metadata';
import { graphqlHTTP } from "express-graphql";

  const app = express();
  app.use(
    
    '/graphql', 
    graphqlHTTP({
      schema,
      graphiql: true,
    })
  );

export default app;
