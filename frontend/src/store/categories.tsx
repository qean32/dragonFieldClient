import { createContext, useState, type ReactNode } from "react";
import type { Category, SubCategory } from "@/model";

type localCategory = Category & {
    subCategories: SubCategory[]
}
export type CategoriesContextValue = {
    categories: localCategory[] | null;
    setCategories: (u: localCategory[] | null) => void;
};

export const CategoriesContext = createContext<CategoriesContextValue | null>(null);

export function CategoriesProvider({ children }: { children: ReactNode }) {
    const [categories, setCategories] = useState<localCategory[] | null>(null);
    return (
        <CategoriesContext.Provider value={{ categories, setCategories }}>
            {children}
        </CategoriesContext.Provider>
    );
}
