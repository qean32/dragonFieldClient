import { UserContext, type UserContextValue } from "@/store";
import { useContext } from "react";

export function useUser(): UserContextValue {
    const ctx = useContext(UserContext);
    if (!ctx) throw new Error("useUser must be used within <UserProvider>");
    return ctx;
}
