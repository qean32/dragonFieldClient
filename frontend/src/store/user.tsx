import { createContext, useState, type ReactNode } from "react";
import type { User } from "@/model";

export type UserContextValue = {
    user: User | null;
    setUser: (u: User | null) => void;
    clear: () => void;
};

export const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    return (
        <UserContext.Provider value={{ user, setUser, clear: () => setUser(null) }}>
            {children}
        </UserContext.Provider>
    );
}
