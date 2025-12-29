import { Role } from "@prisma/client";
import authService, { AuthService } from "../../auth/auth.service.js";
import ServiceInterface, { PaginatedResult } from "../../interfaces/service.interface.js";
import { UserCreatePersistence, UserModel, userModelToUserReadDto, UserReadDto } from "./user.model.js";
import userRepository, { UserRepository } from "./user.repository.js";
import { CreateUserInput, UpdateUserInput, UserFiltersInput } from "./user.schemas.js";

export class UserService implements ServiceInterface<UserModel, CreateUserInput, UserReadDto, UpdateUserInput> {
    private userRepository: UserRepository;
    private authService: AuthService;

    constructor(userRepository: UserRepository, authService: AuthService) {
        this.userRepository = userRepository;
        this.authService = authService;
    }
    
    async create(objectDto: CreateUserInput): Promise<UserReadDto> {
        objectDto.password = await this.authService.hashPassword(objectDto.password);
        const user: UserCreatePersistence = { 
            ...objectDto,
            role: Role.COMMON
        }
        return userModelToUserReadDto(await this.userRepository.create(user));
    }
    
    async findById(id: number): Promise<UserReadDto> {
        const user: UserModel | null = await this.userRepository.findById(id);
        if (!user) throw new Error("User not found!");
        return userModelToUserReadDto(user);
    }

    async findByEmail(email: string): Promise<UserReadDto> {
        const user: UserModel | null = await this.userRepository.findByEmail(email);
        if (!user) throw new Error("User not found!");
        return userModelToUserReadDto(user);
    }
    
    async findMany(page: number, limit: number, filters: UserFiltersInput): Promise<PaginatedResult<UserReadDto>> {
        const skip: number = (page - 1) * limit;
        const cleanFilters = Object.fromEntries(
            Object.entries(filters).filter(([_, v]) => v !== undefined)
        );
        const [users, total] = await Promise.all([
            this.userRepository.findMany(skip, limit, cleanFilters),
            this.userRepository.count(cleanFilters)
        ]);

        return {
            page,
            limit,
            total,
            data: users.map(userModelToUserReadDto),
        };
    }
    
    async update(id: number, objectDto: UpdateUserInput): Promise<UserReadDto> {
        if (objectDto.password) objectDto.password = await this.authService.hashPassword(objectDto.password);
        else delete objectDto.password;

        const user: UserModel = await this.userRepository.update(id, objectDto as Partial<UserModel>);
        return userModelToUserReadDto(user);
    }
    
    async delete(id: number): Promise<UserReadDto> {
        const user: UserModel = await this.userRepository.delete(id);
        return userModelToUserReadDto(user);
    }
}

const userService: UserService = new UserService(userRepository, authService);
export default userService;