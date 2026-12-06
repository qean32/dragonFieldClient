import { Save } from "../../../bindings/dragonfieldclient/service/tokenservice"

export const setToken = ({
    accessToken,
    refreshToken
}: {
    accessToken: string,
    refreshToken: string
}) => {
    Save(accessToken, refreshToken)
}
