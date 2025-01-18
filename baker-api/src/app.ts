import express, { Request, Response, NextFunction } from "express";
import { schema } from './graphql';
import authRouter from './router/authRouter'
import cookieParser from 'cookie-parser'
import { createHandler } from "graphql-http/lib/use/express";
import { corsOptions } from "./corseConfig"
import cors from "cors"
import { authenticateToken } from "./services/JwtHandler";
import { express as voyagerMiddleware } from 'graphql-voyager/middleware';
import multer from "multer";
import fs from 'fs'
import path from "path";
import parseFileName from './utils/parseFileName'
import { Unique } from "typeorm";


const multerStorage = multer.diskStorage({
    destination(_, file, callback) {
        const { base } = parseFileName(file.originalname)
        fs.promises.mkdir(path.join('./src/images'), { recursive: true }).then(() => {
            callback(null, `./src/images`)
        })
    },
    filename: (_, file, cb) => cb(null, `${new Date().toISOString().replace(/[-:.]/g,"")}${parseFileName(file.originalname).ext}`)
})


const upload = multer({ storage: multerStorage })


const checkFileValidMW = (req: Request, res: Response, next: NextFunction) => {
    if (!req.file || !req.file.filename) {
        res.sendStatus(400);
        return;
    }
    next();
}

const app = express();
app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
app.use('/', authRouter)

app.post('/upload', upload.single('file'), checkFileValidMW, async (req: Request, res: Response) => {
const {file} = req
res.send({message:'File uploaded succesfully.',fileName: file?.filename})
})
app.use('/images', express.static('src/images'));
app.use('/graphql', authenticateToken, createHandler({
    schema,
    context: req => ({
        raw: req.raw
    })
}));
app.use('/voyager', voyagerMiddleware({
    endpointUrl: '/graphql', displayOptions: {
        skipRelay: false,
        skipDeprecated: false,
        rootType: 'Query',
        sortByAlphabet: true,
    },
}));

app.get('/healthCheck', (req, res) => {
    res.status(200).send("Healthy");
});

export default app;
