import express from "express";
import { schema } from './graphql';
import authRouter from './router/authRouter'
import cookieParser from 'cookie-parser'
import { createHandler } from "graphql-http/lib/use/express";
import { corsOptions } from "./corseConfig"
import cors from "cors"
import { authenticateToken } from "./services/JwtHandler";

const app = express();
app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
app.use('/', authRouter)
app.use('/graphql', authenticateToken, createHandler({
    schema,
    context: req => ({
        raw: req.raw
    })
}));

export default app;
