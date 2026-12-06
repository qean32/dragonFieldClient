import {
    CreateCard,
    GetCard,
    GetCards,
    UpdateCard,
    DeleteCard,
} from "../../bindings/dragonfieldclient/pkg/service/cardservice";
import { CardListResult } from "../../bindings/dragonfieldclient/pkg/service/index";
import type { Card } from "../../bindings/dragonfieldclient/pkg/model/models";
import type { cardFormSchema } from "@/model/schema";

export interface CardFilters {
    skip?: number;
    take?: number;
    categoryId?: number | null;
    subCategoryId?: number | null;
    authorId?: number | null;
    search?: string | null;
    tagIds?: number[];
}

export class CardService {
    async create(data: cardFormSchema): Promise<Card> {
        return CreateCard(
            data.categoryId,
            data.subCategoryId,
            data.name,
            data.subtitle,
            data.description,
            "",              // label — см. примечание ниже
            [],              // gallery — файлы грузятся отдельным RPC, см. ниже
            [],              // tagIds
            [],              // relatedIds
            data.attributes ?? {},
        );
    }

    async get(id: number): Promise<Card> {
        return GetCard(id);
    }

    async list(filters: CardFilters = {}): Promise<CardListResult> {
        return GetCards(
            filters.skip ?? 0,
            filters.take ?? 20,
            filters.categoryId ?? null,
            filters.subCategoryId ?? null,
            filters.authorId ?? null,
            filters.search ?? null,
            filters.tagIds ?? [],
        );
    }

    async update(req: {
        id: number;
        categoryId?: number;
        subCategoryId?: number;
        authorId?: number;
        name?: string;
        subtitle?: string;
        description?: string;
        label?: string;
        gallery?: string[];
        tagIds?: number[];
        relatedIds?: number[];
        attributes?: Record<string, unknown>;
    }): Promise<Card> {
        return UpdateCard({
            id: req.id,
            categoryId: req.categoryId ?? null,
            subCategoryId: req.subCategoryId ?? null,
            authorId: req.authorId ?? null,
            name: req.name ?? null,
            subtitle: req.subtitle ?? null,
            description: req.description ?? null,
            label: req.label ?? null,
            gallery: req.gallery ?? [],
            tagIds: req.tagIds ?? [],
            relatedIds: req.relatedIds ?? [],
            attributes: req.attributes ?? {},
        });
    }

    async delete(id: number): Promise<void> {
        await DeleteCard(id);
    }
}

export const cardService = new CardService();
