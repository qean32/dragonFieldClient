import { createContext, useState, type ReactNode } from "react";
import type { Category } from "@/model";

export type CategoriesContextValue = {
    categories: Category[] | null;
    setCategories: (u: Category[] | null) => void;
};

export const CategoriesContext = createContext<CategoriesContextValue | null>(null);

export function CategoriesProvider({ children }: { children: ReactNode }) {
    const [categories, setCategories] = useState<Category[] | null>(null);
    return (
        <CategoriesContext.Provider value={{ categories, setCategories }}>
            {children}
        </CategoriesContext.Provider>
    );
}
