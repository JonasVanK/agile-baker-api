import express from "express";
import peopleRouter from "./routes/people";
import employeesRouter from "./routes/employees";
import ordersRouter from "./routes/orders";

const app = express();

app.use(express.json());
app.use('/people', peopleRouter );
app.use('/employees', employeesRouter );
app.use('/orders', ordersRouter );


export default app;
