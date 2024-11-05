import express from "express";
import peopleRouter from "./routes/people";
import employeesRouter from "./routes/employees";
import ordersRouter from "./routes/orders";
import sitessRouter from "./routes/sites"
import defaultOrdersRouter from "./routes/defaultOrders"
import productsRouter from "./routes/products"

const app = express();

app.use(express.json());
app.use('/people', peopleRouter );
app.use('/employees', employeesRouter );
app.use('/orders', ordersRouter );
app.use('/sitess', sitessRouter );
app.use('/defaultOrders', defaultOrdersRouter);
app.use('/products', productsRouter);




export default app;
