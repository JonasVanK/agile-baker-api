import express from "express";
import { getProduct } from "../controllers/productsController";

const productsRouter = express.Router();

productsRouter.route('/')
    .get(getProduct)
export default productsRouter;