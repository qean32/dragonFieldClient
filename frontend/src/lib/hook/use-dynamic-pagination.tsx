import React from "react";
import { useBoolean } from ".";
import { paginationAttrType } from "@/model";
import { handleRequest } from "../func";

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

        (async () => {
            const res = await handleRequest<typeof param, { data: T[]; limit: number }>({
                data: { ...param, skip },
                // @ts-ignore
                fetch: fn,
            });
            if (res && res.data) {
                const { data, limit } = res;
                setResult((prev) => [...prev, ...data]);
                setSkip((prev) => {
                    const nextSkip = prev + param.take;
                    if (limit <= nextSkip) onEnd();
                    return nextSkip;
                });
                offLoading()
            }
        })();

    }, [_next, param.search])

    return { result, next, loading, end, error }
}
