import { createContext, useState, type ReactNode } from "react";
import type { Stat, StatKit } from "@/model";

export type StatContextValue = {
    stats: Stat[] | null;
    setStats: (s: Stat[] | null) => void;

    statKits: StatKit[] | null;
    setStatKits: (k: StatKit[] | null) => void;
};

export const StatContext = createContext<StatContextValue | null>(null);

export function StatProvider({ children }: { children: ReactNode }) {
    const [stats, setStats] = useState<Stat[] | null>(null);
    const [statKits, setStatKits] = useState<StatKit[] | null>(null);

    return (
        <StatContext.Provider value={{ stats, setStats, statKits, setStatKits }}>
            {children}
        </StatContext.Provider>
    );
}
