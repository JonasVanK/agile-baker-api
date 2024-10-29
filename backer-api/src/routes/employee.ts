import express from "express";
import { getEmployee } from "../controllers/employeeController";

const employeeRouter = express.Router();

employeeRouter.route('/')
    .get(getEmployee)
export default employeeRouter;