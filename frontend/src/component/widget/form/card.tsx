import {
    Button,
    CropImgInput,
    FormSectionTitle,
    GalleryInput,
    SetTags,
    TextArea,
    TextInput,
} from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { cardFormSchema, cardSchema } from '@/model';
import { FormProvider } from 'react-hook-form';
import { cn, toUploadInput } from '@/lib/func';
import { cardService } from "@/service";
import { handleRequest, toast_ } from "@/lib/func";
import { useNavigate } from "react-router-dom";
import type { Card } from "@/model";
import { modeEnum } from '@/pages';
import { SubCategorySelect } from './subсategory-select';

interface Props {
    defaultValues?: Partial<cardFormSchema>;
    aspect?: number;
    className?: string;
    mode?: modeEnum;
    cardId: number;
}

export const CardForm = ({
    className,
    aspect = 4 / 5,
    defaultValues,
    cardId,
    mode,
}: Props) => {
    const navigate = useNavigate();
    const { form, submitHandler } = useMyForm<cardFormSchema>(
        cardSchema,
        async (data: cardFormSchema) => {
            if (mode === modeEnum.update) {
                handleRequest<cardFormSchema, Card>({
                    callback: () => {
                        toast_("Карточка обновлена");
                        navigate(`/card/${cardId}`);
                    },
                    data,
                    fetch: async (d) => {
                        const label = d.label instanceof File ? await toUploadInput(d.label) : null;

                        const galleryFiles = (d.gallery ?? []).filter((v): v is File => v instanceof File);
                        const galleryUrls = (d.gallery ?? [])
                            .map((v) => (v instanceof File ? null : v.filename))
                            .filter((v): v is string => !!v);

                        const gallery = galleryFiles.length
                            ? await Promise.all(galleryFiles.map(toUploadInput))
                            : null;

                        return cardService.update({
                            id: cardId,
                            categoryId: d.categoryId,
                            subCategoryId: d.subCategoryId,
                            name: d.name,
                            subtitle: d.subtitle,
                            description: d.description,
                            label,
                            gallery,
                            galleryUrls,
                            tagIds: d.tagIds ?? [],
                            relatedIds: d.relatedIds ?? [],
                            attributes: d.attributes ?? "",
                        });
                    },
                });
            } else {
                handleRequest<cardFormSchema, Card>({
                    callback: () => {
                        toast_("Карточка создана");
                        navigate("/catalog");
                    },
                    data,
                    fetch: (d) => cardService.create(d),
                });
            }
        },
        (data) => { console.log(data) },
        defaultValues,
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
                                <TextInput name="name" title="Наименование" placeholder="..." />
                                <TextInput name="subtitle" title="Пол заголовок" placeholder="..." />
                            </div>
                            <SetTags name='tagIds' />
                            <SubCategorySelect />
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

                <Button type="submit" variant="secondary">
                    {mode === modeEnum.update ? 'Обновить карточку' : 'Создать карточку'}
                </Button>
            </form>
        </FormProvider>
    );
};
