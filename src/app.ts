import express, { Express } from "express";
import userRouter from "./entities/users/user.router";
import authRouter from "./auth/auth.router";
import { authenticate } from "./auth/auth.middleware";

const app: Express = express();

app.use(express.json());
app.use("/users", authenticate, userRouter.getRouter());
app.use("/", authRouter.getRouter());

export default app;