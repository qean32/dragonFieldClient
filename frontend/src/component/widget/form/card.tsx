import {
    Button,
    CropImgInput,
    FormSectionTitle,
    GalleryInput,
    MultipleSelect,
    TextArea,
    TextInput,
} from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { cardFormSchema, cardSchema } from '@/model';
import { FormProvider } from 'react-hook-form';
import { cn } from '@/lib/func';
import { LogoIcon } from '@/assets/icon';
import { MockData2 } from '@/config';
import { cardService } from "@/service";
import { handleRequest, toast_ } from "@/lib/func";
import { useNavigate } from "react-router-dom";
import type { Card } from "@/model";

interface Props {
    defaultValues?: Partial<cardFormSchema>;
    aspect?: number
    className?: string;
}

export const CardForm = ({ className, aspect = 4 / 5 }: Props) => {
    const navigate = useNavigate();
    const { form, submitHandler } = useMyForm<cardFormSchema>(
        cardSchema,
        async (data: cardFormSchema) => {
            handleRequest<cardFormSchema, Card>({
                callback: () => {
                    toast_("Карточка создана");
                    navigate("/");
                },
                data,
                fetch: (d) => cardService.create(d),
            });
        },
        (errors) => {
            const first = Object.values(errors as Record<string, { message?: string }>)[0]?.message;
            toast_(first ?? "Ошибка при создании карточки");
        },
    );

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler} className={cn('flex flex-col gap-8', className)} noValidate>
                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Основное</FormSectionTitle>

                    <div className="flex items-start gap-5">
                        <CropImgInput
                            aspect={aspect}
                            name="label"
                            labelClass="w-50 sm:w-58 bg-dark"
                        />

                        <div className="flex min-w-0 flex-1 flex-col gap-4">
                            <div className="flex flex-col">
                                <TextInput name="name" title="Имя персонажа" placeholder="..." />
                                <TextInput name="name" title="Прочие имена" placeholder="..." />
                            </div>
                            <MultipleSelect
                                name="tags"
                                options={MockData2}
                                icon={<LogoIcon />}
                                title="Теги"
                            />
                        </div>
                    </div>
                </section>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Галерея</FormSectionTitle>
                    <GalleryInput name="gallery" title="" max={10} />
                </section>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Описание</FormSectionTitle>
                    <TextArea name="description" title="" />
                </section>

                <Button type="submit" variant="secondary">Создать карточку</Button>
            </form>
        </FormProvider>
    );
};
