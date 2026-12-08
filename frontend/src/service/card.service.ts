import {
    CreateCard,
    GetCard,
    GetCards,
    UpdateCard,
    DeleteCard,
} from "../../bindings/dragonfieldclient/pkg/service/cardservice";
import type {
    CardListResult,
    FileUploadInput,
} from "../../bindings/dragonfieldclient/pkg/service/index";
import type { Card } from "../../bindings/dragonfieldclient/pkg/model/models";
import { cardFormSchema } from "@/model";
import { toUploadInput } from "@/lib/func";

export interface CardFilters {
    skip?: number;
    take?: number;
    categoryId?: number | null;
    subCategoryId?: number | null;
    authorId?: number | null;
    search?: string | null;
    tagIds?: number[];
}

export interface UpdateCardInput {
    id: number;
    categoryId?: number;
    subCategoryId?: number;
    name?: string;
    subtitle?: string;
    description?: string;
    label?: FileUploadInput | null;
    gallery?: FileUploadInput[] | null;
    tagIds?: number[];
    relatedIds?: number[];
    attributes?: Record<string, unknown>;
}

export class CardService {
    async create(data: cardFormSchema): Promise<Card> {
        const label = data.label ? await toUploadInput(data.label) : null;
        const gallery = data.gallery
            ? await Promise.all(data.gallery.map(toUploadInput))
            : null;

        return CreateCard({
            categoryId: data.categoryId,
            subCategoryId: data.subCategoryId,
            name: data.name,
            subtitle: data.subtitle,
            description: data.description,
            label,
            gallery,
            tagIds: data.tagIds ?? [],
            relatedIds: data.relatedIds ?? [],
            attributes: data.attributes ?? {},
        });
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

    async update(req: UpdateCardInput): Promise<Card> {
        if (!req.id) {
            throw new Error("update: id is required");
        }
        return UpdateCard({
            id: req.id,
            categoryId: req.categoryId ?? null,
            subCategoryId: req.subCategoryId ?? null,
            name: req.name ?? null,
            subtitle: req.subtitle ?? null,
            description: req.description ?? null,
            label: req.label ?? null,
            gallery: req.gallery ?? [],
            tagIds: req.tagIds ?? [],
            relatedIds: req.relatedIds ?? [],
            attributes: req.attributes ?? null,
        });
    }

    async delete(id: number): Promise<void> {
        if (!id) {
            throw new Error("delete: id is required");
        }
        await DeleteCard(id);
    }
}

export const cardService = new CardService();
