import { Router } from "express";
import { Role } from "@prisma/client";
import RouterInterface from "../../interfaces/router.interface";
import userController, { UserController } from "./user.controller";
import {  authorize } from "../../auth/auth.middleware";


export class UserRouter implements RouterInterface {
    private router: Router;
    private userController: UserController;

    constructor(userController: UserController) {
        this.router = Router();
        this.userController = userController;
        this.registerRoutes();
    }

    registerRoutes(): void {
        this.router.post("/users", authorize([Role.ADMIN]), userController.create);
        this.router.get("/users", authorize([Role.ADMIN]), userController.findAll);
        this.router.get("/users/:id", authorize([Role.ADMIN], true), userController.findById);
        this.router.put("/users/:id", authorize([Role.ADMIN], true), userController.update);
        this.router.delete("/users/:id", authorize([Role.ADMIN]), userController.delete);
    }

    getRouter(): Router {
        return this.router;
    }
}

const userRouter: UserRouter = new UserRouter(userController);
export default userRouter;
