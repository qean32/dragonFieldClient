import { useNavigate } from 'react-router-dom';
import { Layout } from '@/component/core';
import {
    BookIcon,
    ForgeIcon,
    LogoIcon,
    MapIcon,
    PersonIcon,
} from '@/assets/icon';
import { cn } from '@/lib/func';
import { Title } from '@/component/ui/title';
import { Background } from '@/component/widget';

interface CreateItem {
    title: string;
    description: string;
    href: string;
    icon: React.ReactNode;
}

const ITEMS: CreateItem[] = [
    {
        title: 'Персонаж',
        description: 'Герой, NPC или легендарная личность',
        href: '/redactor-card/character/',
        icon: <PersonIcon />,
    },
    {
        title: 'Сущность',
        description: 'Фракция, бог, организация или раса',
        href: '/redactor-card/entity/',
        icon: <BookIcon />,
    },
    {
        title: 'Предмет',
        description: 'Артефакт, оружие или редкий ресурс',
        href: '/redactor-card/item/',
        icon: <ForgeIcon />,
    },
    {
        title: 'Карта',
        description: 'Локация, подземелье или регион',
        href: '/redactor-card/map/',
        icon: <MapIcon />,
    },
    {
        title: 'Механика',
        description: 'Правило, система или способность мира',
        href: '/redactor-card/mechanics/',
        icon: <LogoIcon className='transition duration-300' />,
    },
    {
        title: 'Тэг',
        description: 'Тэг',
        href: '/create-tag/',
        icon: <LogoIcon className='transition duration-300' />,
    },
];

export const Hub = () => {
    const navigate = useNavigate();

    return (
        <Layout
            maxWidth="max-w-[1400px]"
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Создание' },
            ]}
        >
            <Background />
            <div className="flex min-h-[calc(100dvh-12rem)] flex-col items-center justify-center py-10">
                <header className="mb-12 flex flex-col items-center gap-3 text-center">
                    <Title children={"Что создаём?"} size='xl' className='font-extrabold tracking-tight text-white sm:text-4xl min-[900px]:text-5xl 2xl:text-6xl' />
                    <p className="max-w-md text-sm text-smoke-muted sm:text-base">
                        Выберите тип контента, и мы поможем заполнить всё необходимое.
                    </p>
                </header>

                <div className="flex gap-5 flex-wrap justify-center">
                    {ITEMS.map((item) => (
                        <button
                            key={item.href}
                            type="button"
                            onClick={() => navigate(item.href)}
                            className={cn(
                                'group flex flex-col items-center justify-center gap-3 w-50 aspect-square rounded-2xl p-6 bg-dark',
                                'bg-dark-card/60 border-3 border-white/20 backdrop-blur-sm icon-btn-container cursor-pointer',
                                'transition-all duration-300 hover:-translate-y-1 hover:bg-dark-card hover:border-dragon-magic/60',
                                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dragon-magic',
                            )}
                        >
                            {item.icon}
                            <Title
                                as='h2'
                                size='sm'
                                children={item.title} className='text-white transition-colors group-hover:text-dragon-magic'
                            />
                            <p className='text-xs group-hover:text-dragon-magic'>{item.description}</p>
                        </button>
                    ))}
                </div>
            </div>
        </Layout>
    );
};
