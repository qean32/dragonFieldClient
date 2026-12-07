import { useEffect } from "react"
import { useCategory } from "./use-category"
import { handleRequest } from "../func"
import { categoryService } from "@/service"

export const useTrySetCategory = () => {
    const { setCategories } = useCategory()

    useEffect(() => {
        handleRequest({
            data: {},
            fetch: categoryService.list,
            callback: (data) => {
                // @ts-ignore
                setCategories(data.categories)
            }
        })
    }, [setCategories])
}
