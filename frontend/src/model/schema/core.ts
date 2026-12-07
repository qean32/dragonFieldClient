import z from "zod";

export const password = z
    .string({
        error: (issue) =>
            issue.input === undefined ? "Пароль обязателен" : undefined,
    })
    .regex(/^[A-Za-z0-9]+$/, "Пароль должен состоять из латиницы и цифр")
    .max(20, { message: "Максимальная длина - 20" })
    .min(8, { message: "Минимальная длина - 8" });

export const email = z.email({ message: "Не валидная почта" });

export const tags = z
    .array(z.string().min(1, { message: "Тег не может быть пустым" }))
    .default([]);

export const name = z
    .string({
        error: (issue) =>
            issue.input === undefined ? "Название обязательно" : undefined,
    })
    .min(2, { message: "Минимальная длина - 2" })
    .max(60, { message: "Максимальная длина - 60" });

export const subtitle = z
    .string()
    .max(120, { message: "Максимальная длина - 120" })
    .optional()
    .default("");

export const description = z
    .string()
    .max(2000, { message: "Максимальная длина - 2000" })
    .optional()
    .default("");

export const attributes = z.record(z.string(), z.unknown()).default({});

export const confirmPassword = (
    { confirmPassword, password }: { confirmPassword: string; password: string },
    ctx: z.RefinementCtx,
) => {
    if (confirmPassword !== password) {
        ctx.addIssue({
            code: "custom",
            message: "Пароли не совпадают",
            path: ["confirmPassword"],
        });
    }
};

export const labelFile = z
    .instanceof(File)
    .nullable()
    .refine((f) => !f || f.type.startsWith("image/"), "label must be an image");

export const galleryFiles = z
    .array(z.instanceof(File).refine((f) => f.type.startsWith("image/"), "gallery items must be images"))
    .nullable();
