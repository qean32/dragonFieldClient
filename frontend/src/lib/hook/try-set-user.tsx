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
                const [access, _] = await Load()
                if (!access) { setUser(null); return }

                const payload = decodeJwt(access) as { exp?: number }
                setUser(payload as User)
            } catch {
                setUser(null)
            }
        })()
    }, [setUser])
}
