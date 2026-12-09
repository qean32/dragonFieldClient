import { Card as CardItem, GalleryCard, Slider } from '@/component/ui';
import { Layout } from '@/component/core';
import { Credits, Description, Header, Left, Stats } from '@/component/widget/card/index';
import { Comments } from '@/component/widget/comment';
import type { Card as CardModel } from '@/model';
import { cardService } from '@/service';
import { useGetRequest } from '@/lib/hook';
import { useParams } from 'react-router-dom';

interface Props {
    card?: CardModel;
}

export const Card = ({ }: Props) => {
    const { id } = useParams()
    if (!id) {
        return
    }
    const { data: card } = useGetRequest<{ id: number }, CardModel, { id: number }>({
        buildData: (p) => ({ id: p.id }),
        fetch: (d) => cardService.get(d.id),
        params: { id: Number(id) },
        enabled: !!id,
    })
    if (!card) {
        return
    }
    console.log(card)

    return (
        <Layout
            maxWidth="max-w-[1400px]"
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Персонажи', href: '/cards' },
                { label: card.name },
            ]}
        >
            <div className="grid grid-cols-1 gap-6 min-[900px]:grid-cols-[260px_1fr] min-[900px]:gap-8 2xl:grid-cols-[320px_1fr] 2xl:gap-10">
                <Left card={card} />

                <div className="flex min-w-0 flex-col gap-6">
                    <Header data={card} />

                    <Stats
                        rating={1}
                        votes={1}
                        tags={card.tags ?? []}
                    />

                    <Description description={card.description} />


                    {card?.gallery && card.gallery.length > 0 && (
                        <Slider title="Галерея">
                            {card.gallery.map((image, index) => (
                                <GalleryCard
                                    key={index}
                                    image={image}
                                    alt={`${card.name} - ${index + 1}`}
                                />
                            ))}
                        </Slider>
                    )}

                    {card.related && card.related.length > 0 && (
                        <Slider title="Связанное">
                            {card.related.map((item) => (
                                <CardItem key={item.id} data={item} variant="slider" />
                            ))}
                        </Slider>
                    )}

                    {card.author && (
                        <Credits author={card.author} />
                    )}

                    <Comments cardId={card.id} initialComments={card.comments ?? undefined} />
                </div>
            </div>
        </Layout>
    );
};
