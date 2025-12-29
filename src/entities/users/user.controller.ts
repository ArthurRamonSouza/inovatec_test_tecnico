import { Request, Response, NextFunction } from "express";
import ControllerInterface from "../../interfaces/controller.interface.js";
import { UserReadDto } from "./user.model.js";
import userService, { UserService } from "./user.service.js";
import { PaginatedResult } from "../../interfaces/service.interface.js";
import { CreateUserInput, CreateUserSchema, IdParamSchema, PaginationSchema, UpdateUserInput, UpdateUserSchema, UserFiltersInput, UserFiltersSchema } from "./user.schemas.js";
import { TokenPayload, TokenPayloadSchema } from "../../auth/auth.schemas.js";

export class UserController implements ControllerInterface {
    private userService: UserService;

    constructor(userService: UserService) {
        this.userService = userService;
    }

    async create(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const userDto: CreateUserInput = CreateUserSchema.parse(req.body);
            const user: UserReadDto = await this.userService.create(userDto);
            res.status(201).json(user);
        } catch (error) {
            next(error);
        }
    }

    async findById(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { id } = IdParamSchema.parse(req.params);
            const user: UserReadDto = await this.userService.findById(id);
            res.status(200).json(user);
        } catch (error) {
            next(error);
        }
    }

    async findAll(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { page, limit } = PaginationSchema.parse(req.query);
            const filters: UserFiltersInput = UserFiltersSchema.parse(req.query);
            const users: PaginatedResult<UserReadDto> = await this.userService.findMany(page, limit, filters);
            res.status(200).json(users);
        } catch (error) {
            next(error);
        }
    }

    async update(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { id } = IdParamSchema.parse(req.params);
            const userDto: UpdateUserInput = UpdateUserSchema.parse(req.body);
            const user: UserReadDto = await this.userService.update(id, userDto);
            res.status(200).json(user);
        } catch (error) {
            next(error);
        }
    }

    async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { id } = IdParamSchema.parse(req.params);
            const user = await this.userService.delete(id);
            res.status(200).json(user);
        } catch (error) {
            next(error);
        }
    }

    async findMe(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const tokenPayload: TokenPayload = TokenPayloadSchema.parse(req.user);
            const user: UserReadDto = await this.userService.findById(tokenPayload.id);
            res.status(200).json(user);
        } catch (error) {
            next(error);
        }
    }
}

const userController: UserController = new UserController(userService);
export default userController;