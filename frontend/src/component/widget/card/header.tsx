import { cn } from '@/lib/func';
import type { Card as CardModel } from '@/model';

interface Props {
    data: CardModel;
    className?: string;
}

export const Header = ({ data, className }: Props) => {
    const breadcrumb = [data.category?.name, data.subCategory?.name]
        .filter(Boolean)
        .join(' · ');

    return (
        <header className={cn(className)}>
            <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl min-[900px]:text-5xl 2xl:text-6xl">
                {data.name}
            </h1>
            <p className="text-base text-smoke-dark sm:text-lg">{data.subtitle}</p>
            {breadcrumb && (
                <p className="mt-1 text-sm text-smoke-muted">{breadcrumb}</p>
            )}
        </header>
    );
};
