import express, { RequestHandler } from "express";
import { schema } from './graphql';
import authRoute from './router/authRouter'
import coockieParser from 'cookie-parser'
import { createHandler } from "graphql-http/lib/use/express";

  const app = express();
  app.use(coockieParser())
  app.use('/', authRoute)
  app.use('/graph2', createHandler({schema}))

export default app;
