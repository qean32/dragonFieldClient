import { authService } from "@/service"

export const refreshToken = async () => {
    authService.refresh().then(() => {
    })
}
