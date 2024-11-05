import express from "express";
import { getPersons } from "../controllers/peopleController";

const peopleRouter = express.Router();

peopleRouter.route('/')
    .get(getPersons)
export default peopleRouter;