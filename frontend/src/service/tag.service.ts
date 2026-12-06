import {
    CreateTag,
    GetTags,
    DeleteTag,
} from "../../bindings/dragonfieldclient/pkg/service/tagservice";
import type { Tag } from "../../bindings/dragonfieldclient/pkg/model/models";
import { TagListResult } from "../../bindings/dragonfieldclient/pkg/service";

export class TagService {
    async create(name: string): Promise<Tag> {
        return CreateTag(name);
    }

    async list(search: string | null = null): Promise<TagListResult> {
        return GetTags(search);
    }

    async delete(id: number): Promise<void> {
        await DeleteTag(id);
    }
}

export const tagService = new TagService();
