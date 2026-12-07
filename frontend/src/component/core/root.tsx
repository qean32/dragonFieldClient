import { CategoriesProvider, UserProvider } from "@/store";
import { ModalProvider } from "@/store/modal";
import React from "react"
import { Toaster } from 'react-hot-toast';

export const Root: React.FC<{ children: React.ReactNode }> = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            {/* <React.StrictMode> */}
            <ModalProvider>
                <UserProvider>
                    <CategoriesProvider>
                        {children}
                    </CategoriesProvider>
                </UserProvider>
                <Toaster />
            </ModalProvider>
            {/* </React.StrictMode> */}
        </>
    )
}
