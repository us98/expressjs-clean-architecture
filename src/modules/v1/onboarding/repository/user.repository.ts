import prismaDBEcommerce from "@/config/prisma.config.js";
import type { User } from "../domain/user.model.js";
import type { CreateUserDto } from "../dto/createUser.dto.js";
import type { UpdateUserDto } from "../dto/updateUser.dto.js";

export class UserRepository {
    async create(data: CreateUserDto): Promise<User> {
        return prismaDBEcommerce.user.create({
            data,
        });
    }

    async findAll(): Promise<User[]> {
        return prismaDBEcommerce.user.findMany();
    }

    async update(id: number, data: UpdateUserDto): Promise<User> {
        return prismaDBEcommerce.user.update({
            where: { id },
            data,
        });
    }

    async delete(id: number): Promise<User> {
        return prismaDBEcommerce.user.delete({
            where: { id },
        });
    }

    async findById(id: number): Promise<User | null> {
        return prismaDBEcommerce.user.findUnique({
            where: { id },
        });
    }

    async findByEmail(email: string): Promise<User | null> {
        return prismaDBEcommerce.user.findUnique({
            where: {email}
        });
    }
}