import express from "express";
import { getSite } from "../controllers/sitesController";

const sitessRouter = express.Router();

sitessRouter.route('/')
    .get(getSite)
export default sitessRouter;