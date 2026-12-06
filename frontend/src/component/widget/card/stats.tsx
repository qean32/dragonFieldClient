import { Tag } from '@/component/ui';
import { cn } from '@/lib/func';
import type { Tag as TagModel } from '@/model';

interface Props {
    rating?: number;
    votes?: number;
    tags?: (TagModel | string)[];
    className?: string;
}

export const Stats = ({ rating, votes, tags, className }: Props) => {
    const hasRating = typeof rating === 'number';
    const hasVotes = typeof votes === 'number';
    const hasTags = !!tags && tags.length > 0;

    if (!hasRating && !hasVotes && !hasTags) return null;

    return (
        <div className={cn('flex flex-col gap-2', className)}>
            {(hasRating || hasVotes) && (
                <div className="flex flex-wrap items-center gap-3">
                    {hasRating && (
                        <Tag className="flex items-center gap-1.5 border-dragon bg-dragon-soft text-smoke">
                            {rating}
                        </Tag>
                    )}
                    {hasVotes && <Tag>{votes} голосов</Tag>}
                </div>
            )}

            {hasTags && (
                <div className="flex flex-wrap items-center gap-3">
                    {tags!.map((tag) => {
                        const label = typeof tag === 'string' ? tag : tag.name;
                        const key = typeof tag === 'string' ? tag : tag.id;
                        return <Tag key={key}>{label}</Tag>;
                    })}
                </div>
            )}
        </div>
    );
};
