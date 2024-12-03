import express from "express";
import { schema } from './graphql';
import authRouter from './router/authRouter'
import cookieParser from 'cookie-parser'
import { createHandler } from "graphql-http/lib/use/express";
import { authenticateToken } from "./services/JwtHandler";
import { corsOptions } from "./corseConfig"
import cors from "cors"
import { express as voyagerMiddleware } from 'graphql-voyager/middleware';

const app = express();
app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
app.use('/', authRouter)
app.use('/graphql',authenticateToken, createHandler({
    schema,
    context: req => ({
        raw: req.raw
    })
}));
app.use('/voyager', voyagerMiddleware({ endpointUrl: '/graphql',displayOptions: {
    skipRelay: false,
    skipDeprecated: false,
    rootType: 'Query',
    sortByAlphabet: true,
  }, }));

export default app;
