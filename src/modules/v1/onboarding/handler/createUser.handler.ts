import type { Request, Response } from "express";

import { CreateUserUsecase } from "../usecase/createUser.usecase.js";
import { ok, fail } from "@/helpers/response.helper.js";
import { HTTP_CODE } from "@/constant/response.constant.js";
import { FEATURE, ERROR } from "../constant/onboarding.constant.js";

export class CreateUserHandler {
    private createUserUsecase = new CreateUserUsecase();

    async execute(req: Request, res: Response) {
        try {
            const user = await this.createUserUsecase.execute(req.body)
            
            return res
                    .status(HTTP_CODE.OK)
                    .json(ok(user))
        } catch (err) {
            return res
                    .status(HTTP_CODE.OK)
                    .json(fail(ERROR.E001.errorMessage, ERROR.E001.errorMessage))
        }
    }
}