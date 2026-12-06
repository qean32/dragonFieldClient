import {
    UpdateUser,
    GetUser,
} from "../../bindings/dragonfieldclient/pkg/service/userservice";
import {
    Registration,
    Auth,
    Refresh,
    Logout,
    ResetPassword,
    ChangePassword,
} from "../../bindings/dragonfieldclient/pkg/service/authservice";
import type { User } from "../../bindings/dragonfieldclient/pkg/model/models";
import type {
    registrationFormSchema,
    authFormSchema,
    changePasswordFormSchema,
    resetPasswordFormSchema,
} from "@/model/schema";

export interface AuthResult {
    accessToken: string;
    refreshToken: string;
    user: User;
}

export class AuthService {
    async registration(data: registrationFormSchema): Promise<AuthResult> {
        return Registration(data.email, data.email, data.password);
    }

    async auth(data: authFormSchema): Promise<AuthResult> {
        return Auth(data.email, data.password);
    }

    async refresh(): Promise<AuthResult> {
        return Refresh();
    }

    async logout(): Promise<void> {
        await Logout();
    }

    async resetPassword(data: resetPasswordFormSchema): Promise<void> {
        await ResetPassword(data.email);
    }

    async changePassword(data: changePasswordFormSchema): Promise<void> {
        await ChangePassword(data.password);
    }

    async updateProfile(name?: string, email?: string, bio?: string): Promise<User> {
        return UpdateUser(name ?? null, email ?? null, bio ?? null);
    }

    async me(id: number): Promise<User> {
        return GetUser(id);
    }
}

export const authService = new AuthService();
