import express from "express";
import { getEmployee } from "../controllers/employeesController";

const employeesRouter = express.Router();

employeesRouter.route('/')
    .get(getEmployee)
export default employeesRouter;