import z from "zod";

export const fileUploadInputSchema = z.object({
    filename: z.string().min(1),
    mimeType: z.string().min(1),
    content: z.string().nullable(),
});

export const cardSchema = z.object({
    categoryId: z.number().int().positive(),
    subCategoryId: z.number().int().positive(),

    name: z.string().min(1).max(255),
    subtitle: z.string().max(255).default(""),
    description: z.string().default(""),

    label: fileUploadInputSchema.nullable(),
    gallery: z.array(fileUploadInputSchema).nullable(),

    tagIds: z.array(z.number().int().positive()).nullable().default([]),
    relatedIds: z.array(z.number().int().positive()).nullable().default([]),

    attributes: z.record(z.string(), z.unknown()).nullable().default(null),
});

export type cardFormSchema = z.infer<typeof cardSchema>;
