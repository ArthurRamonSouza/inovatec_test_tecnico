import { Router } from "express";
import { Role } from "@prisma/client";
import RouterInterface from "../../interfaces/router.interface.js";
import userController, { UserController } from "./user.controller.js";
import { authorize } from "../../auth/auth.middleware.js";


export class UserRouter implements RouterInterface {
    private router: Router;
    private userController: UserController;

    constructor(userController: UserController) {
        this.router = Router();
        this.userController = userController;
        this.registerRoutes();
    }

    registerRoutes(): void {
        this.router.post("/", authorize([Role.ADMIN]), (req, res, next) => this.userController.create(req, res, next));
        this.router.get("/", authorize([Role.ADMIN]), (req, res, next) => this.userController.findAll(req, res, next));
        // Rota '/me' ficou '/users/me' devido o sistema de roteamento utilizado
        this.router.get("/me", (req, res, next) => this.userController.findMe(req, res, next));
        this.router.get("/:id", authorize([Role.ADMIN], true), (req, res, next) => this.userController.findById(req, res, next));
        this.router.put("/:id", authorize([Role.ADMIN], true), (req, res, next) => this.userController.update(req, res, next));
        this.router.delete("/:id", authorize([Role.ADMIN]), (req, res, next) => this.userController.delete(req, res, next));
    }

    getRouter(): Router {
        return this.router;
    }
}

const userRouter: UserRouter = new UserRouter(userController);
export default userRouter;
