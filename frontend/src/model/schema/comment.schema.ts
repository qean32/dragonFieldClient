import z from "zod";
import { fileValueSchema } from "./card.schema";

export const commentSchema = z.object({
    cardId: z.number().int().positive(),
    message: z.string().min(1),
    files: z.array(fileValueSchema).nullable().default([]),
});

export type commentFormSchema = z.infer<typeof commentSchema>;
