import z from "zod";
import { FileUploadInput } from "../../../bindings/dragonfieldclient/pkg/service";

export type FileValue = File | FileUploadInput;

export const fileUploadInputSchema = z.object({
    filename: z.string().min(1),
    mimeType: z.string().min(1),
    content: z.string().nullable(),
});

export const fileValueSchema = z.union([
    z.instanceof(File),
    fileUploadInputSchema,
]);

export const cardSchema = z.object({
    categoryId: z.number().int().positive(),
    subCategoryId: z.number().int().positive(),

    name: z.string().min(1).max(255),
    subtitle: z.string().max(255).default(""),
    description: z.string().default(""),

    label: fileValueSchema.nullable(),
    gallery: z.array(fileValueSchema).nullable(),

    tagIds: z.array(z.number().int().positive()).nullable().default([]),
    relatedIds: z.array(z.number().int().positive()).nullable().default([]),

    attributes: z.record(z.string(), z.unknown()).nullable().default(null),
});

export type cardFormSchema = z.infer<typeof cardSchema>;
