import { Link } from 'react-router-dom';
import { Title } from '@/component/ui/title';
import { HiddenButton } from '@/component/ui';

const AUTHORS = [
    { id: 1, name: 'Элара Вейн', role: 'Архитектор миров', works: 42, quote: 'Мир начинается с одной карты и одного вопроса: «а что за горизонтом?»' },
    { id: 2, name: 'Торн Кай', role: 'Мастер бестиария', works: 87, quote: 'Хороший монстр — это не статблок, а история, которую страшно встретить.' },
    { id: 3, name: 'Мира Соль', role: 'Летописец', works: 31, quote: 'Механики — это скелет. Всё остальное — плоть и кровь кампании.' },
    { id: 4, name: 'Рейн Олл', role: 'Картограф', works: 24, quote: 'Если игроки спорят о карте — значит, карта удалась.' },
];

export const FeaturedAuthors = () => {
    return (
        <section className="flex w-full justify-center bg-darkness py-20">
            <div className="w-8/12">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <Title as="h2" size="lg" className="font-bold tracking-tight text-platinum">
                            Авторы, которые уже творят
                        </Title>
                        <p className="mt-2 text-sm text-text-secondary">
                            Присоединяйтесь к сообществу — или найдите соавтора
                        </p>
                    </div>
                    <Link to={"/community"}>
                        <HiddenButton>
                            Все авторы →
                        </HiddenButton>
                    </Link>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    {AUTHORS.map((a) => (
                        <article
                            key={a.id}
                            className="group flex gap-4 rounded-2xl border border-border bg-dark-primary p-5 transition-colors hover:border-dragon-magic"
                        >
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-darkness text-lg font-bold text-dragon">
                                {a.name.charAt(0)}
                            </div>
                            <div className="min-w-0">
                                <p className="text-sm font-semibold text-text-primary group-hover:text-dragon-hover">
                                    {a.name}
                                </p>
                                <p className="text-xs text-text-muted">
                                    {a.role} · {a.works} работ
                                </p>
                                <p className="mt-2 line-clamp-2 text-sm italic leading-relaxed text-text-secondary">
                                    «{a.quote}»
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};
