import {
    GetUser,
    GetUsers,
    UpdateUser,
} from "../../bindings/dragonfieldclient/pkg/service/userservice";
import type { User } from "../../bindings/dragonfieldclient/pkg/model/models";
import { paginationAttrType } from "@/model";
import { UserListResult } from "../../bindings/dragonfieldclient/pkg/service";

export class UserService {
    async get(id: number): Promise<User> {
        return GetUser(id);
    }

    async list({ skip = 0, take = 50 }: paginationAttrType): Promise<UserListResult> {
        const { users, total } = await GetUsers(skip, take);
        return { users, total };
    }

    async update(name?: string, email?: string, bio?: string): Promise<User> {
        return UpdateUser(name ?? null, email ?? null, bio ?? null);
    }
}

export const userService = new UserService();
