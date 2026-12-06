import React from "react";
import { useBoolean } from ".";
import { paginationAttrType } from "@/model";

type AttrType = {
    fn: Function,
    param: {
        search: string
    } & paginationAttrType
}

export const useDynamicPagination = <T,>({
    fn, param
}: AttrType) => {
    const { boolean: _next, swap: next } = useBoolean()
    const [skip, setSkip] = React.useState<number>(param.skip)
    const [result, setResult] = React.useState<T[]>([])

    const { boolean: end, on: onEnd, off: offEnd } = useBoolean()
    const { boolean: error } = useBoolean()
    const { boolean: loading, off: offLoading } = useBoolean(true)

    React.useEffect(() => {
        offEnd()
        setSkip(0)
        setResult([])
    }, [param.search])

    React.useEffect(() => {
        const { data, limit } = fn({ ...param, skip })
        if (data) {
            setSkip(prev => prev + param.take)
            setResult(prev => [...prev, ...data])
            offLoading()
            if (limit <= skip + param.take) {
                onEnd()
            }
        }
    }, [_next, param.search])

    return { result, next, loading, end, error }
}
