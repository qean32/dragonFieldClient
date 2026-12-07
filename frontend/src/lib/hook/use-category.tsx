import { CategoriesContext, CategoriesContextValue } from "@/store/categories";
import { useContext } from "react";

export function useCategory(): CategoriesContextValue {
    const ctx = useContext(CategoriesContext);
    if (!ctx) throw new Error("useCategory must be used within <CategoriesProvider>");
    return ctx;
}
