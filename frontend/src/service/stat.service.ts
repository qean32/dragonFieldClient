import {
    CreateStat,
    UpdateStat,
    DeleteStat,
    GetStat,
    GetStats,
} from '../../bindings/dfclient/pkg/service/statservice';
import type { StatListResult } from '../../bindings/dfclient/pkg/service/index';
import type { Stat } from '@/model';

export interface StatFilters {
    skip?: number;
    take?: number;
    search?: string | null;
}

export interface CreateStatInput {
    name: string;
    description?: string;
    formula: string;
}

export interface UpdateStatInput {
    id: number;
    name?: string | null;
    description?: string | null;
    formula?: string | null;
}

export class StatService {
    async create(data: CreateStatInput): Promise<Stat> {
        return CreateStat({
            name: data.name,
            description: data.description ?? '',
            formula: data.formula,
        });
    }

    async update(req: UpdateStatInput): Promise<Stat> {
        return UpdateStat({
            id: req.id,
            name: req.name ?? null,
            description: req.description ?? null,
            formula: req.formula ?? null,
        });
    }

    async delete(id: number): Promise<void> {
        if (!id) {
            throw new Error('delete: id is required');
        }
        await DeleteStat(id);
    }

    async get(id: number): Promise<Stat> {
        return GetStat(id);
    }

    async list(filters: StatFilters = {}): Promise<StatListResult> {
        return GetStats(
            filters.skip ?? 0,
            filters.take ?? 20,
            filters.search ?? null,
        );
    }
}

export const statService = new StatService();
