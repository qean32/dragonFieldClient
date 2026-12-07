import { createContext, useState, type ReactNode } from "react";
import type { User } from "@/model";

type localUser = User & { user_id: number }
export type UserContextValue = {
    user: localUser | null | User;
    setUser: (u: localUser | null | User) => void;
    clear: () => void;
};

export const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<localUser | null | User>(null);
    return (
        <UserContext.Provider value={{ user, setUser, clear: () => setUser(null) }}>
            {children}
        </UserContext.Provider>
    );
}
