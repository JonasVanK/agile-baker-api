import express from "express";
import peopleRouter from "./routes/people";
const app = express();

app.use(express.json());
app.use('/people', peopleRouter );

export default app;
