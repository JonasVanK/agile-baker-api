import express from "express";
import { getPerson } from "../controllers/peopleController";

const peopleRouter = express.Router();

peopleRouter.route('/')
    .get(getPerson)
export default peopleRouter;