import { cn } from '@/lib/func';

interface Props {
    author?: string;
    onClick?: () => void;
    className?: string;
}

export const Credits = ({ author, onClick, className }: Props) => {
    if (!author) return null;

    return (
        <div
            className={cn(
                'mt-4 flex w-fit items-center justify-end gap-2 text-sm text-smoke-muted',
                className,
            )}
        >
            Автор:{' '}
            <span
                onClick={onClick}
                className="cursor-pointer text-magic-light hover:underline"
            >
                {author}
            </span>
        </div>
    );
};
