import express, { Express } from "express";
import userRouter from "./entities/users/user.router";

const app: Express = express();

app.use(express.json());
app.use("/users", userRouter.getRouter());

export default app;