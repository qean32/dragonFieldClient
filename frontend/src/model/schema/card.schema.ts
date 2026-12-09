import z from "zod";
import { FileUploadInput } from "../../../bindings/dragonfieldclient/pkg/service";
import { description, name, subtitle, tags } from "./core";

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

    name: name,
    subtitle: subtitle,
    description: description,

    label: fileValueSchema.nullable(),
    gallery: z.array(fileValueSchema).nullable(),

    tagIds: tags,
    relatedIds: tags,

    attributes: z.string().default("{}")
});

export const commentSchema = z.object({
    cardId: z.number().int().positive(),
    message: z.string().min(1),
    files: z.array(fileValueSchema).nullable().default([]),
});

export type cardFormSchema = z.infer<typeof cardSchema>;
export type commentFormSchema = z.infer<typeof commentSchema>;
