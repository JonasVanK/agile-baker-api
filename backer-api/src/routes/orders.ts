import express from "express";
import { getOrder } from "../controllers/ordersController";

const ordersRouter = express.Router();

ordersRouter.route('/')
    .get(getOrder)
export default ordersRouter;