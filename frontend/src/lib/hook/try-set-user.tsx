import { User } from "@/model"
import { useEffect } from "react"
import { Load } from "../../../bindings/dragonfieldclient/pkg/service/tokenservice"
import { decodeJwt } from "../func"
import { useUser } from "./use-user"

export const useTrySetUser = () => {
    const { setUser } = useUser()

    useEffect(() => {
        ; (async () => {
            try {
                const [access, refresh] = await Load()
                console.log("DEBUG", access, "/", refresh)
                if (!access) { setUser(null); return }

                const payload = decodeJwt(access) as { exp?: number }
                if (!payload.exp || payload.exp * 1000 < Date.now()) {
                    setUser(null)
                    return
                }
                setUser(payload as unknown as User)
            } catch {
                setUser(null)
            }
        })()
    }, [setUser])
}
