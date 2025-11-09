import type { Request } from "express";
import type { Response } from "express";
import { UserService } from "../usecase/user.service.js";
import { CreateUserUsecase } from "../usecase/createUser.usecase.js";

export class UserController {
    private userService = new UserService();
    private createUserUsecase = new CreateUserUsecase();

    create = async (req: Request, res: Response) => {
        const user = await this.createUserUsecase.execute(req.body);
        res.status(201).json(user);
    };

    getAll = async (req: Request, res: Response) => {
        const users = await this.userService.getAllUsers();
        res.status(200).json(users);
    };

    getById = async (req: Request, res: Response) => {
        const user = await this.userService.getUserById(Number(req.params.id)); 
        if (user) {
            res.status(200).json(user);
        }
    };

    update = async (req: Request, res: Response) => {
        const user = await this.userService.updateUser(Number(req.params.id), req.body);
        res.status(200).json(user);
    };

    delete = async (req: Request, res: Response) => {
        const user = await this.userService.deleteUser(Number(req.params.id));
        res.status(200).json(user);
    };
}