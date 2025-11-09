import { UserRepository } from "../repository/user.repository.js";
import type { CreateUserDto } from "../dto/createUser.dto.js";
import type { UpdateUserDto } from "../dto/updateUser.dto.js";

export class UserService {
    private userRepository = new UserRepository();
    
    async getAllUsers() {
        this.userRepository = new UserRepository();
        return this.userRepository.findAll();
    }

    async getUserById(id: number) {
        this.userRepository = new UserRepository();
        return this.userRepository.findById(id);
    }

    async updateUser(id: number, data: UpdateUserDto) {
        this.userRepository = new UserRepository();
        return this.userRepository.update(id, data);
    }

    async deleteUser(id: number) {
        this.userRepository = new UserRepository();
        return this.userRepository.delete(id);
    }
}