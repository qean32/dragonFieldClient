import { useContext } from "react";
import { TagsContext, type TagsContextValue } from "@/store";

export function useTag(): TagsContextValue {
    const ctx = useContext(TagsContext);
    if (!ctx) throw new Error("useTag must be used within <TagsProvider>");
    return ctx;
}
