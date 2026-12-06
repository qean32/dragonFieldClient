import { SkeletonLine } from "../skeleton-line"

export const CategoriesLoading: React.FC<{}> = ({
}) => {
    return (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
                <SkeletonLine key={i} />
            ))}
        </div>
    )
}
