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
import { cardService } from "@/service";
import { handleRequest, toast_ } from "@/lib/func";
import { useNavigate } from "react-router-dom";
import type { Card } from "@/model";

interface Props {
    defaultValues?: Partial<cardFormSchema>;
    aspect?: number;
    className?: string;
    mode?: 'create' | 'update';
    cardId?: number;
    buttonText?: string;
    successMessage?: string;
    onSuccess?: (card: Card) => void;
}

export const CardForm = ({
    className,
    aspect = 4 / 5,
    mode = 'create',
    cardId,
    buttonText,
    successMessage,
    onSuccess,
}: Props) => {
    const navigate = useNavigate();
    const { form, submitHandler } = useMyForm<cardFormSchema>(
        cardSchema,
        async (data: cardFormSchema) => {
            if (mode === 'update') {
                if (!cardId) {
                    toast_("Ошибка: не указан ID карточки");
                    return;
                }
                handleRequest<cardFormSchema, Card>({
                    callback: (updatedCard) => {
                        toast_(successMessage ?? "Карточка обновлена");
                        onSuccess?.(updatedCard);
                        navigate(`/card/${cardId}`);
                    },
                    data,
                    fetch: (d) => cardService.update({
                        id: cardId,
                        categoryId: d.categoryId,
                        subCategoryId: d.subCategoryId,
                        name: d.name,
                        subtitle: d.subtitle,
                        description: d.description,
                        label: undefined,
                        gallery: [],
                        tagIds: d.tagIds ?? [],
                        relatedIds: d.relatedIds ?? [],
                        attributes: d.attributes ?? undefined,
                    }),
                });
            } else {
                handleRequest<cardFormSchema, Card>({
                    callback: () => {
                        toast_(successMessage ?? "Карточка создана");
                        onSuccess?.(undefined as unknown as Card);
                        navigate("/");
                    },
                    data,
                    fetch: (d) => cardService.create(d),
                });
            }
        },
        (errors) => {
            const first = Object.values(errors as Record<string, { message?: string }>)[0]?.message;
            toast_(first ?? (mode === 'update' ? "Ошибка при обновлении карточки" : "Ошибка при создании карточки"));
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
                                options={[]}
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

                <Button type="submit" variant="secondary">{buttonText ?? (mode === 'update' ? 'Обновить карточку' : 'Создать карточку')}</Button>
            </form>
        </FormProvider>
    );
};
