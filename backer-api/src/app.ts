import express from "express";
import peopleRouter from "./routes/people";
import employeeRouter from "./routes/employee";
const app = express();

app.use(express.json());
app.use('/people', peopleRouter );
app.use('/employee', employeeRouter );

export default app;
