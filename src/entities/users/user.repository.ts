import { Prisma, PrismaClient } from "@prisma/client";
import RepositoryInterface from "../../interfaces/repository.interface";
import { UserCreatePersistence, UserModel } from "./user.model";
import { prisma } from "../../database/orm";

export class UserRepository implements RepositoryInterface<UserModel, UserCreatePersistence> {
    private prismaClient: PrismaClient;

    constructor(prismaClient: PrismaClient) {
        this.prismaClient = prismaClient;
    }

    async create(data: UserCreatePersistence): Promise<UserModel> {
        return await this.prismaClient.user.create({ data });
    }

    async findById(id: number): Promise<UserModel | null> {
        return await this.prismaClient.user.findUnique({ where: { id } });
    }

    async findByEmail(email: string): Promise<UserModel | null> {
        return await this.prismaClient.user.findUnique({ where: { email } });
    }

    async findMany(skip: number, take: number, filters?: Prisma.UserWhereInput): Promise<UserModel[]> {
        return await this.prismaClient.user.findMany({ 
            skip,
            take,
            where : { ...filters }
        });
    }

    async count(filters?: Prisma.UserWhereInput): Promise<number> {
        return await this.prismaClient.user.count({ where: { ...filters } });
    }

    async update(id: number, data: Prisma.UserUpdateInput): Promise<UserModel> {
        return await this.prismaClient.user.update({ where: { id }, data })
    }
    
    async delete(id: number): Promise<UserModel> {
        return await this.prismaClient.user.delete({ where : { id }});
    }
}

const userRepository: UserRepository = new UserRepository(prisma);
export default userRepository;