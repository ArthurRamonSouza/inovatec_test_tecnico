import { Role } from "@prisma/client";

// Model/Database
export type UserModel = {
  id: number;
  name: string;
  email: string;
  password: string;
  role: Role;
};

// Persistence/Respository
export type UserCreatePersistence = {
  name: string;
  email: string;
  password: string;
  role: Role;
};

// DTO/Controller <-> Service Service
export type UserReadDto = {
  id: number;
  name: string;
  email: string;
  role: Role;
};

export function userModelToUserReadDto(user: UserModel): UserReadDto {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}
