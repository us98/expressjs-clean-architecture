import { z } from "zod";

export const CreateUserSchema = z.object({
    name: z
        .string()
        .min(2, { message: "Name must be at least 2 characters" })
        .nonempty({ message: "Name is required" }),
    email: z
        .string()
        .email({ message: "Invalid email format" })
        .nonempty({ message: "Email is required" }),
});

export type CreateUserInput = z.infer<typeof CreateUserSchema>;
