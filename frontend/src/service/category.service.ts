import {
    CreateCategory,
    GetCategories,
    DeleteCategory,
    CreateSubCategory,
    DeleteSubCategory,
} from "../../bindings/dfclient/pkg/service/categoryservice";
import type { Category, SubCategory } from "../../bindings/dfclient/pkg/model/models";
import { CategoryListResult } from "../../bindings/dfclient/pkg/service";

export class CategoryService {
    async create(name: string): Promise<Category> {
        return CreateCategory(name);
    }

    async list(): Promise<CategoryListResult> {
        return GetCategories();
    }

    async delete(id: number): Promise<void> {
        await DeleteCategory(id);
    }

    async createSub(categoryId: number, name: string): Promise<SubCategory> {
        return CreateSubCategory(categoryId, name);
    }

    async deleteSub(id: number): Promise<void> {
        await DeleteSubCategory(id);
    }
}

export const categoryService = new CategoryService();
