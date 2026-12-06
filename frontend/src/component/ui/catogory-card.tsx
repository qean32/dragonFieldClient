import { Category } from "@/model";

export const CategoryCard = ({ category }: { category: Category }) => {
    return (
        <div className="animate-fade-up flex items-start gap-4 rounded-2xl bg-darkness p-4 transition-colors hover:bg-dark-primary">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-border-hover">
                <span className="text-lg font-semibold text-text-secondary">
                    {category.name.trim().charAt(0).toUpperCase() || "?"}
                </span>
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="truncate text-sm font-semibold text-platinum">
                    {category.name}
                </span>
                <span className="text-xs text-text-secondary">
                    ID: {category.id}
                </span>
            </div>
        </div>
    );
};
