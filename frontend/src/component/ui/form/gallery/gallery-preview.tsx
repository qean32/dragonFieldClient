import { cn, getStaticUrl } from '@/lib/func';

interface Props {
    previews: string[];
    removing: Set<number>;
    onRemove: (idx: number) => void;
}

export const GalleryPreview = ({ previews, removing, onRemove }: Props) => {
    if (previews.length === 0) return null;

    return (
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 2xl:grid-cols-6">
            {previews.map((url, idx) => {
                const isRemoving = removing.has(idx);
                return (
                    <div
                        key={idx}
                        className={cn(
                            'group relative aspect-4/3 overflow-hidden rounded-lg bg-dark-card',
                            'animate-[fadeIn_0.25s_ease-out]',
                            isRemoving && 'animate-[fadeOut_0.2s_ease-in_forwards]',
                        )}
                    >
                        <img
                            src={getStaticUrl(url)}
                            alt={`Фото ${idx + 1}`}
                            loading="lazy"
                            className={cn(
                                'h-full w-full object-cover transition-transform duration-300 group-hover:scale-101',
                                isRemoving && 'scale-95 opacity-0 transition-all duration-200',
                            )}
                        />
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                onRemove(idx);
                            }}
                            aria-label="Удалить фото"
                            className={cn(
                                'absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white',
                                'opacity-0 transition-all duration-200',
                                'hover:scale-110 hover:bg-dragon',
                                'group-hover:opacity-100',
                            )}
                        >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M18 6L6 18M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                );
            })}
        </div>
    );
};
