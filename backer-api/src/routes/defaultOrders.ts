import express from "express";
import { getDefaultOrder } from "../controllers/defaultOrdersController";

const defaultOrdersRouter = express.Router();

defaultOrdersRouter.route('/')
    .get(getDefaultOrder)
export default defaultOrdersRouter;