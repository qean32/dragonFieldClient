import { useUser } from '@/lib/hook'
import React from 'react'

interface Props {
    reverse?: boolean
    children: React.ReactNode
    payload_id: number | string
}


export const ViewAuthor: React.FC<Props> = ({ children, payload_id, reverse = false }: Props) => {
    const { user } = useUser()

    if (!user || !payload_id) {
        return
    }

    // @ts-ignore
    if (reverse && payload_id != user?.user_id) {
        return (
            <>
                {children}
            </>
        )
    }

    // @ts-ignore
    if (user && payload_id == user?.user_id) {
        return (
            <>
                {children}
            </>
        )
    }
}
