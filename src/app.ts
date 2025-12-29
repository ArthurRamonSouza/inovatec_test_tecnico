import express, { Express, Request, Response, NextFunction } from "express";
import cors from "cors";
import userRouter from "./entities/users/user.router.js";
import authRouter from "./auth/auth.router.js";
import { authenticate } from "./auth/auth.middleware.js";
import { ZodError } from "zod";

const app: Express = express();

app.use(cors({ origin: "*" }));
app.use(express.json());

app.use("/users", authenticate, userRouter.getRouter());
app.use("/", authRouter.getRouter());

app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
  if (error instanceof ZodError) {
    return res.status(400).json({
      message: "Validation error",
      errors: error.issues
    });
  }

  console.error(error);
  return res.status(500).json({
    message: error.message || "Internal server error"
  });
});

export default app;