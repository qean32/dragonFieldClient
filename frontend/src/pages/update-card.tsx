import { Layout } from '@/component/core';
import { CardForm } from '@/component/widget';
import { cardService } from '@/service';
import { useGetRequest } from '@/lib/hook';
import { useParams } from 'react-router-dom';
import type { Card as CardModel } from '@/model';
import type { cardFormSchema } from '@/model/schema';

export const UpdateCard = () => {
    const { id } = useParams();
    const cardId = id ? Number(id) : 0;

    if (!id || !cardId) {
        return;
    }

    const { data: card } = useGetRequest<{ id: number }, CardModel, { id: number }>({
        buildData: (p) => ({ id: p.id }),
        fetch: (d) => cardService.get(d.id),
        params: { id: cardId },
        enabled: !!id,
    });

    if (!card) {
        return;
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
                        Редактирование карточки
                    </h1>
                    <div className="mt-1 h-1 w-16 rounded-full bg-linear-to-r from-dragon-magic to-transparent" />
                </header>

                <div className="rounded-2xl bg-dark-primary/60 p-5 shadow-2xl backdrop-blur-sm sm:p-7 2xl:p-9">
                    <CardForm
                        defaultValues={defaultValues}
                        mode="update"
                        cardId={cardId}
                        buttonText="Обновить карточку"
                        successMessage="Карточка обновлена"
                    />
                </div>
            </div>
        </Layout>
    );
};