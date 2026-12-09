import { Button, GalleryInput, TextArea } from "@/component/ui";
import { cn, toUploadInput } from "@/lib/func";
import { useMyForm } from "@/lib/hook";
import { commentFormSchema, commentSchema } from "@/model";
import { FormProvider } from "react-hook-form";
import { cardService } from "@/service";
import { handleRequest, toast_ } from "@/lib/func";
import type { Comment } from "@/model";

interface Props {
    cardId: number;
    className?: string;
    onCreated?: (comment: Comment) => void;
}

export const CommentForm = ({
    cardId,
    className,
    onCreated,
}: Props) => {
    const { form, submitHandler } = useMyForm<commentFormSchema>(
        commentSchema,
        async (data: commentFormSchema) => {
            const files = data.files
                ? await Promise.all(data.files.map(toUploadInput))
                : null;

            handleRequest<commentFormSchema, Comment>({
                callback: (comment) => {
                    toast_("Комментарий добавлен");
                    form.reset();
                    onCreated?.(comment);
                },
                data: { cardId, message: data.message, files },
                fetch: (d) => cardService.createComment(d),
            });
        },
        (errors) => { console.log(errors) },
        { cardId, message: "", files: [] },
    );

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler} className={cn("flex flex-col gap-4", className)} noValidate>
                <section className="flex flex-col gap-4">
                    <TextArea name="message" title="Сообщение" />
                    <GalleryInput name="files" title="Файлы" max={5} accept="*/*" />
                </section>

                <Button type="submit" variant="secondary">
                    Отправить комментарий
                </Button>
            </form>
        </FormProvider>
    );
};
