import { CardSkeleton } from "../skeleton-card"

export const CatalogLoading: React.FC<{}> = ({
}) => {
    return (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 min-[900px]:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
                <CardSkeleton key={i} />
            ))}
        </div>
    )
}
