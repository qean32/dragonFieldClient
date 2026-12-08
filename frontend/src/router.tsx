import { BrowserRouter, Route, Routes } from "react-router-dom"
import * as page from '@/pages'
import { Sidebar } from "./component/widget/sidebar/sidebar"
import { ProtectedRouteAuth } from "./pages/protected-route"
import { GlobalLoading } from '@/component/widget'
import { useTrySetUser } from "./lib/hook"

export const Router = () => {
    useTrySetUser()
    return (
        <BrowserRouter>
            <GlobalLoading />
            <Sidebar />

            <Routes>
                <Route element={<page.Main />} path="/" />
                <Route element={<page.Test />} path="/test" />
                <Route element={<page.Catalog />} path="/catalog" />
                <Route element={<page.Hub />} path="/hub" />
                <Route element={<page.Users />} path="/users" />
                <Route element={<page.Categories />} path="/categories" />

                <Route element={<page.Card />} path="/card/:id" />

                <Route element={<ProtectedRouteAuth><page.CreateCard /></ProtectedRouteAuth>} path="/create-card/:category" />
                <Route element={<ProtectedRouteAuth><page.UpdateCard /></ProtectedRouteAuth>} path="/update-card/:id" />
                <Route element={<ProtectedRouteAuth><page.CreateTag /></ProtectedRouteAuth>} path="/create-tag" />
                <Route element={<ProtectedRouteAuth><page.CreateCategory /></ProtectedRouteAuth>} path="/create-category" />
                <Route element={<ProtectedRouteAuth><page.CreateSubCategory /></ProtectedRouteAuth>} path="/create-subcategory/:id" />

                <Route element={<page.Profile />} path="/profile/:id" />
                <Route element={<page.Auth />} path="/auth" />
                <Route element={<page.ChangePassword />} path="/change-psw" />
                <Route element={<page.ResetPassword />} path="/reset-psw" />

                <Route element={<page._404 />} path="*" />
            </Routes>
        </BrowserRouter>
    )
}
