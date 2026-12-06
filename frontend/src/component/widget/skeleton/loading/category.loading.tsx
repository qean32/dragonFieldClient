import { Title } from "@/component/ui/title"
import { Skeleton } from "../skeleton"

export const CategoryLoading: React.FC<{}> = ({
}) => {
    return (
        <div className="py-10">
            <Title as="h1" size="xl" className="text-platinum">
                Загрузка категории…
            </Title>
            <div className="mt-6 flex gap-4">
                <Skeleton h="3rem" w="3rem" className="rounded-full" />
                <div className="flex flex-col gap-2">
                    <Skeleton h="1.5rem" w="60%" />
                    <Skeleton h="1rem" w="40%" />
                </div>
            </div>
        </div>
    )
}
