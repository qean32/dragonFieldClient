import { useContext } from "react";
import { StatContext } from "@/context/stat-context";

export const useStat = () => {
    const ctx = useContext(StatContext);
    if (!ctx) {
        throw new Error("useStat must be used within <StatProvider>");
    }
    return ctx;
};
