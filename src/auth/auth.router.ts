import { Router } from "express";
import authController, { AuthController } from "./auth.controller.js";
import RouterInterface from "../interfaces/router.interface.js";

export class AuthRouter implements RouterInterface {
    public router: Router;
    private authController: AuthController;

    constructor(authController: AuthController) {
        this.router = Router();
        this.authController = authController;
        this.registerRoutes();
    }

    registerRoutes(): void {
        this.router.post("/login", (req, res, next) => this.authController.login(req, res, next));
    }

    getRouter(): Router {
        return this.router;
    }
}

const authRouter: AuthRouter = new AuthRouter(authController);
export default authRouter;
