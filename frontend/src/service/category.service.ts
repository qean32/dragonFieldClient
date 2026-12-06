import {
    CreateCategory,
    GetCategories,
    DeleteCategory,
    CreateSubCategory,
    GetSubCategories,
    DeleteSubCategory,
} from "../../bindings/dragonfieldclient/pkg/service/categoryservice";
import type { Category, SubCategory } from "../../bindings/dragonfieldclient/pkg/model/models";
import { CategoryListResult, SubCategoryListResult } from "../../bindings/dragonfieldclient/pkg/service";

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

    async listSub(categoryId?: number | null): Promise<SubCategoryListResult> {
        return GetSubCategories(categoryId ?? null);
    }

    async deleteSub(id: number): Promise<void> {
        await DeleteSubCategory(id);
    }
}

export const categoryService = new CategoryService();
