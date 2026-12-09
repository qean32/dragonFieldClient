import { createContext, useState, type ReactNode } from "react";
import type { Tag } from "@/model";

export type TagsContextValue = {
    tags: Tag[] | null;
    setTags: (u: Tag[] | null) => void;
};

export const TagsContext = createContext<TagsContextValue | null>(null);

export function TagsProvider({ children }: { children: ReactNode }) {
    const [tags, setTags] = useState<Tag[] | null>(null);
    return (
        <TagsContext.Provider value={{ tags, setTags }}>
            {children}
        </TagsContext.Provider>
    );
}
