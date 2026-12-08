import { FileValue } from "@/model";
import { FileUploadInput } from "../../../bindings/dragonfieldclient/pkg/service";
import { blobFile } from "./blob-file";

export const isFileUploadInput = (v: unknown): v is FileUploadInput =>
    !!v && typeof v === "object" && "filename" in v && "mimeType" in v;

export const isDataUrl = (s: string): boolean => s.startsWith("data:");

export const isUrlLike = (s: string): boolean =>
    s.startsWith("/") || /^https?:\/\//i.test(s);

export const fileToUploadInput = async (file: File): Promise<FileUploadInput> => {
    const dataUrl = await blobFile(file);
    const base64 = dataUrl.split(",", 2)[1] ?? "";
    return { filename: file.name, mimeType: file.type, content: base64 };
};

export const toUploadInput = async (v: FileValue): Promise<FileUploadInput> =>
    isFileUploadInput(v) ? v : fileToUploadInput(v);

export const fileValueToPreview = (v: FileValue | null | undefined): string | null => {
    if (!v) return null;

    if (v instanceof File) return URL.createObjectURL(v);

    if (isFileUploadInput(v)) {
        if (v.content) {
            if (isDataUrl(v.content)) return v.content;
            return `data:${v.mimeType};base64,${v.content}`;
        }
        if (isUrlLike(v.filename)) return v.filename;
        return null;
    }

    if (typeof v === "string") {
        if (isDataUrl(v)) return v;
        if (isUrlLike(v)) return v;
        return `data:image/png;base64,${v}`;
    }

    return null;
};
