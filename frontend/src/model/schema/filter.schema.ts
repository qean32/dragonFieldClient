import z from "zod";
import { tags, name } from "./core";

export const filterSchema = z.object({
    tags: tags.optional(),
    categoryId: z.number().int().positive().optional(),
    subCategoryId: z.number().int().positive().optional(),
    search: name.optional(),
});

export type filterFormSchema = z.infer<typeof filterSchema>;
