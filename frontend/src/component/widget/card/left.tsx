import { Button, ImageGallery } from '@/component/ui';
import { EditIcon, FawIcon, TrashIcon } from '@/assets/icon';
import { ViewAuthor } from '@/component/core/protected';
import { cn } from '@/lib/func';
import { Link } from 'react-router-dom';
import { Card } from '@/model';

interface Props {
    card: Card
    className?: string;
}

export const Left = ({
    card,
    className,
}: Props) => {
    return (
        <div className={cn('flex flex-col gap-4', className)}>
            <ImageGallery images={[card.label, ...(card.gallery ?? [])]} />

            <div className="flex flex-wrap gap-3">
                <Button variant="secondary">
                    <FawIcon />
                </Button>

                <ViewAuthor reverse payload_id={card.author?.id ?? null}>
                    <Link to={`/redactor-card/${card.category?.name}/?id=${card.id}`}>
                        <Button variant="secondary">
                            <EditIcon />
                        </Button>
                    </Link>
                    <Button variant="secondary">
                        <TrashIcon />
                    </Button>
                </ViewAuthor>
            </div>
        </div >
    );
};
