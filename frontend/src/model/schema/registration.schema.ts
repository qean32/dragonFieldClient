import z from "zod";
import { email, password, name } from "./core";

export const registrationSchema = z.object({
    password: password,
    email: email,
    name: name,
})

export type registrationFormSchema = z.infer<typeof registrationSchema>
