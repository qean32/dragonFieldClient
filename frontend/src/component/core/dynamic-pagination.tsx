import { cn } from "@/lib/func"
import { useDynamicPagination } from "@/lib/hook"
import { idType, paginationAttrType } from "@/model"
import { Fragment } from "react/jsx-runtime"
import { Button } from "../ui"
import { NoFoundNotification } from "../widget"

interface Props<T extends idType> {
    className?: string
    renderItem(item: T): React.ReactNode
    fn: Function
    param: { search: string } & paginationAttrType
    Loading: React.ComponentType | Element | any
    ErrorNotification: React.ComponentType | Element | any
}

export const DynamicPagination = <T extends idType>({
    className, renderItem, fn, param, ErrorNotification, Loading,
}: Props<T>) => {
    const { result, loading, end, next, error } = useDynamicPagination<T>({ fn, param })

    return (
        <div className={cn('flex flex-col', className)}>
            {result.map(item => (
                <Fragment key={item.id}>{renderItem(item)}</Fragment>
            ))}
            {result.length === 0 && !loading && (
                <NoFoundNotification message="Ничего не найдено!" />
            )}
            {end && <p className="pt-3 px-7">Конец</p>}
            {error && <ErrorNotification />}
            {loading && <Loading />}
            {!end && (
                <Button className="mt-5"
                    size="lg"
                    variant="secondary"
                    onClick={next}
                    disabled={loading}
                >
                    Дальше
                </Button>
            )}
        </div>
    )
}
