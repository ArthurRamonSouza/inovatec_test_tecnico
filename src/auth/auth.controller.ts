import { Request, Response, NextFunction } from "express";
import authService, { AuthService } from "./auth.service.js";
import { UserLoginInput, UserLoginSchema } from "./auth.schemas.js";

export class AuthController {
    private authService: AuthService;

    constructor(authService: AuthService) {
        this.authService = authService;
    }

    async login(req: Request, res: Response, next: NextFunction) {
        try {
            const userLogin: UserLoginInput = UserLoginSchema.parse(req.body);
            const { token, tokenPayload } = await this.authService.login(userLogin);
            res.status(200).json({ token, user: tokenPayload });
        } catch (err) {
            res.status(401).json({ message: "Invalid credentials" });
        }
    }
}

const authController: AuthController = new AuthController(authService);
export default authController;
