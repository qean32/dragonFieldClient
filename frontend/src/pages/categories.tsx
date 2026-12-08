import { Layout } from "@/component/core";
import { Title } from "@/component/ui/title";
import { Button } from "@/component/ui";
import { useModal } from "@/lib/hook";
import { ConfirmModal } from "@/component/widget/modal";
import { categoryService } from "@/service";
import { handleRequest, toast_ } from "@/lib/func";
import type { Category } from "@/model";
import { useCallback, useEffect, useState } from "react";

export const Categories = () => {
    const { close } = useModal();
    const [categories, setCategories] = useState<Category[] | null>(null);
    const [loading, setLoading] = useState(true);
    const [deletingSubId, setDeletingSubId] = useState<number | null>(null);
    const [subToDelete, setSubToDelete] = useState<{
        categoryId: number;
        subCategoryId: number;
        subCategoryName: string;
    } | null>(null);

    const loadCategories = useCallback(async () => {
        setLoading(true);
        try {
            const res = await categoryService.list();
            setCategories(res.categories ?? []);
        } catch {
            toast_("Не удалось загрузить категории");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadCategories();
    }, [loadCategories]);

    const handleDeleteSub = async () => {
        if (!subToDelete) return;
        setDeletingSubId(subToDelete.subCategoryId);
        try {
            await handleRequest({
                data: { id: subToDelete.subCategoryId },
                fetch: (d) => categoryService.deleteSub(d.id),
                callback: () => {
                    toast_("Подкатегория удалена");
                    setCategories((prev) => {
                        if (!prev) return prev;
                        return prev.map((cat) => {
                            if (cat.id === subToDelete!.categoryId) {
                                return {
                                    ...cat,
                                    subCategories:
                                        cat.subCategories?.filter(
                                            (sc) => sc.id !== subToDelete!.subCategoryId
                                        ) ?? [],
                                };
                            }
                            return cat;
                        });
                    });
                    close();
                },
            });
        } finally {
            setDeletingSubId(null);
            setSubToDelete(null);
        }
    };

    return (
        <Layout
            breadcrumbs={[
                { label: "Главная", href: "/" },
                { label: "Категории", href: "/categories" },
            ]}
        >
            <Title
                as="h1"
                size="xl"
                className="font-bold tracking-tight text-platinum"
            >
                Категории
            </Title>

            <div className="mt-6 space-y-4">
                {loading ? (
                    <div className="flex items-center justify-center h-64 text-text-secondary">
                        Загрузка категорий...
                    </div>
                ) : categories?.length === 0 ? (
                    <div className="flex items-center justify-center h-64 text-text-secondary">
                        Категории не найдены
                    </div>
                ) : (
                    categories!.map((category) => (
                        <div
                            key={category.id}
                            className="rounded-2xl bg-darkness p-4 border border-border-hover"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-lg font-semibold text-platinum">
                                    {category.name}
                                </span>
                                <span className="text-xs text-text-secondary">
                                    ID: {category.id}
                                </span>
                            </div>

                            <div className="space-y-2">
                                {(category.subCategories ?? []).map((sub) => (
                                    <div
                                        key={sub.id}
                                        className="flex items-center justify-between px-2 py-1.5 rounded-lg hover:bg-dark-primary/50 transition-colors"
                                    >
                                        <span className="text-sm text-text-secondary">
                                            {sub.name}
                                        </span>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() =>
                                                setSubToDelete({
                                                    categoryId: category.id,
                                                    subCategoryId: sub.id,
                                                    subCategoryName: sub.name,
                                                })
                                            }
                                            disabled={deletingSubId === sub.id}
                                        >
                                            {deletingSubId === sub.id
                                                ? "Удаление..."
                                                : "Удалить"}
                                        </Button>
                                    </div>
                                ))}
                                {(category.subCategories ?? []).length === 0 && (
                                    <span className="text-xs text-text-secondary italic">
                                        Нет подкатегорий
                                    </span>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>

            {subToDelete && (
                <ConfirmModal
                    title={`Удалить подкатегорию "${subToDelete.subCategoryName}"?`}
                    onConfirm={handleDeleteSub}
                    onClose={() => setSubToDelete(null)}
                />
            )}
        </Layout>
    );
};
