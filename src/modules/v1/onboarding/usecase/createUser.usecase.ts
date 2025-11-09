import { UserRepository } from "../repository/user.repository.js";
import type { CreateUserDto } from "../dto/createUser.dto.js";
import type { UpdateUserDto } from "../dto/updateUser.dto.js";
import { da } from "zod/locales";

export class CreateUserUsecase {
    private userRepository = new UserRepository();

    async execute(data: CreateUserDto) {
        const existing = await this.userRepository.findByEmail(data.email)

        // Validate error
        if (existing) {
            throw new Error("Email sudah terdaftar")
        }

        this.userRepository.create(data)
    }

    async createUser(data: CreateUserDto) {
        this.userRepository = new UserRepository();
        return this.userRepository.create(data);
    }
}