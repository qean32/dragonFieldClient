import { cn } from '@/lib/func';
import { User } from '@/model';
import { Link } from 'react-router-dom';

interface Props {
    author?: User;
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
            <Link
                onClick={onClick}
                to={`/profile/${author.id}`}
                className="cursor-pointer text-magic-light hover:underline"
            >
                {author.name}
            </Link>
        </div>
    );
};
