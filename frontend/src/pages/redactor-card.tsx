import { Layout } from '@/component/core';
import { CardForm, NoFoundNotification } from '@/component/widget';
import { createCardKit } from '@/config';
import { useGetRequest } from '@/lib/hook';
import { Card, cardFormSchema } from '@/model';
import { cardService } from '@/service';
import { useParams, useSearchParams } from 'react-router-dom';

export enum modeEnum {
    update = "update", create = "create"
}
export const RedactorCard = () => {
    const [params] = useSearchParams();
    const id = params.get('id');
    const { category } = useParams()
    const mode: modeEnum = id ? modeEnum.update : modeEnum.create

    const { data: card } = useGetRequest<{ id: number }, Card, { id: number }>({
        buildData: (p) => ({ id: p.id }),
        fetch: (d) => cardService.get(d.id),
        params: { id: Number(id) },
        enabled: !!id,
    })

    if (!card || card == null || !category) {
        return <NoFoundNotification message='Ничего не нашел!' />
    }

    const defaultValues: Partial<cardFormSchema> = {
        categoryId: card.categoryId,
        subCategoryId: card.subCategoryId,
        name: card.name,
        subtitle: card.subtitle,
        description: card.description,
        label: null,
        gallery: null,
        tagIds: card.tags?.map((t) => t.id) ?? [],
        relatedIds: card.related?.map((c) => c.id) ?? [],
        attributes: card.attributes ?? null,
    };

    return (
        <Layout
            maxWidth="max-w-[800px]"
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Персонажи', href: '/characters' },
                { label: 'Редактирование' },
            ]}
        >
            <div className="relative">
                <header className="mb-8 flex flex-col gap-2">
                    <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl min-[900px]:text-5xl">
                        {modeEnum.update ? "Редактирование карточки" : "Создание карточки"}
                    </h1>
                    <div className="mt-1 h-1 w-16 rounded-full bg-linear-to-r from-dragon-magic to-transparent" />
                </header>

                <div className="rounded-2xl bg-dark-primary/60 p-5 shadow-2xl backdrop-blur-sm sm:p-7 2xl:p-9">
                    <CardForm
                        {...{ ...createCardKit[category] }}
                        defaultValues={defaultValues}
                        mode={mode}
                        cardId={card.id}
                    />
                </div>
            </div>
        </Layout>
    );
};
