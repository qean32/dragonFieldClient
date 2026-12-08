import React from 'react';
import { useFormContext } from 'react-hook-form';
import { fileValueToPreview } from '@/lib/func';
import type { FileValue } from '@/model';

interface Options {
    name: string;
    max?: number;
}

export const useGallery = ({ name, max = 10 }: Options) => {
    const { watch, setValue } = useFormContext();
    const inputRef = React.useRef<HTMLInputElement>(null);

    const raw = watch(name) as FileValue[] | null | undefined;
    const files = React.useMemo(() => raw ?? [], [raw]);

    const [dragOver, setDragOver] = React.useState(false);
    const [removing, setRemoving] = React.useState<Set<number>>(new Set());
    const [error, setError] = React.useState<string | null>(null);

    const previews = React.useMemo(
        () => files.map((v) => fileValueToPreview(v) ?? ''),
        [files],
    );

    React.useEffect(() => {
        return () => {
            files.forEach((v, i) => {
                if (v instanceof File && previews[i]) URL.revokeObjectURL(previews[i]);
            });
        };
    }, [files, previews]);

    const applyFiles = (incoming: File[]) => {
        if (!incoming.length) return;
        const next = [...files, ...incoming].slice(0, max);
        setValue(name, next, { shouldValidate: true, shouldDirty: true });
        setError(null);
    };

    const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
        const list = e.target.files;
        if (!list) return;
        applyFiles(Array.from(list));
        e.target.value = '';
    };

    const handleDrop = (e: React.DragEvent<HTMLElement>) => {
        e.preventDefault();
        setDragOver(false);
        const dropped = Array.from(e.dataTransfer.files).filter((f) =>
            f.type.startsWith('image/'),
        );
        applyFiles(dropped);
    };

    const remove = (index: number) => {
        setRemoving((prev) => new Set(prev).add(index));
        const next = files.filter((_, i) => i !== index);
        setValue(name, next, { shouldValidate: true, shouldDirty: true });
        setRemoving((prev) => {
            const copy = new Set(prev);
            copy.delete(index);
            return copy;
        });
    };

    return {
        files,
        previews,
        error,
        inputRef,
        dragOver,
        removing,
        setDragOver,
        handleFiles,
        handleDrop,
        remove,
    };
};
