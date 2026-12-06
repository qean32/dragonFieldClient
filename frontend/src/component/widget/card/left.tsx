import { Button, ImageGallery } from '@/component/ui';
import { EditIcon, FawIcon, TrashIcon } from '@/assets/icon';
import { ViewAuthor } from '@/component/core/protected';
import { cn } from '@/lib/func';

interface Props {
    images: string[];
    entityId: number;
    onEdit?: () => void;
    onDelete?: () => void;
    className?: string;
}

export const Left = ({
    images,
    entityId,
    onEdit,
    onDelete,
    className,
}: Props) => {
    return (
        <div className={cn('flex flex-col gap-4', className)}>
            <ImageGallery images={images} />

            <div className="flex flex-wrap gap-3">
                <Button variant="secondary">
                    <FawIcon />
                </Button>

                <ViewAuthor payload_id={entityId}>
                    <Button variant="secondary" onClick={onEdit}>
                        <EditIcon />
                    </Button>
                    <Button variant="secondary" onClick={onDelete}>
                        <TrashIcon />
                    </Button>
                </ViewAuthor>
            </div>
        </div>
    );
};
