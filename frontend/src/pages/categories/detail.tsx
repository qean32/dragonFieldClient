import { useState, useEffect } from "react";
import { Layout } from "@/component/core";
import { Title } from "@/component/ui/title";
import { categoryService } from "@/service";
import { useParams } from "react-router-dom";
import { Skeleton } from "@/component/ui";
import type { Category as CategoryModel } from "@/model";

export const Category = () => {
    const { id } = useParams();

    if (!id) {
        return null;
    }

    const categoryId = Number(id);

    const [category, setCategory] = useState<CategoryModel | null>(null);
    const [subs, setSubs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        let cancelled = false;
        const load = async () => {
            try {
                setLoading(true);
                setError(false);
                const { category: cats } = await categoryService.list();
                const found = (cats ?? []).find((c) => c.id === categoryId);
                if (!cancelled) {
                    setCategory(found ?? null);
                    if (!found) setError(true);
                }
            } catch {
                if (!cancelled) setError(true);
            } finally {
                if (!cancelled) setLoading(false);
            }
        };
        load();

        // подкатегории
        const loadSubs = async () => {
            try {
                const { subcategory } = await categoryService.listSub(categoryId);
                if (!cancelled) setSubs(subcategory ?? []);
            } catch {
                // игнорируем ошибку подкатегорий — не críticaльно
            }
        };
        loadSubs();

        return () => { cancelled = true };
    }, [categoryId]);

    if (loading) {
        return (
            <div className="py-10">
                <Title as="h1" size="xl" className="text-platinum">
                    Загрузка категории…
                </Title>
                <div className="mt-6 flex gap-4">
                    <Skeleton h="3rem" w="3rem" className="rounded-full" />
                    <div className="flex flex-col gap-2">
                        <Skeleton h="1.5rem" w="60%" />
                        <Skeleton h="1rem" w="40%" />
                    </div>
                </div>
            </div>
        );
    }

    if (error || !category) {
        return (
            <div className="py-10 text-center">
                <Title as="h1" size="xl" className="text-platinum">
                    Ошибка загрузки
                </Title>
                <p className="mt-4 text-dragon">
                    Категория не найдена
                </p>
                <button
                    onClick={() => window.location.reload()}
                    className="mt-6 inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-dragon-text-primary outline-2 outline-dragon/70 hover:bg-dragon/10"
                >
                    Повторить
                </button>
            </div>
        );
    }

    return (
        <Layout
            breadcrumbs={[
                { label: "Главная", href: "/" },
                { label: "Категории", href: "/categories" },
                { label: category.name, href: `/categories/${id}` },
            ]}
        >
            <div className="mb-8">
                <div className="flex items-center gap-4">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-border-hover">
                        <span className="text-2xl font-semibold text-text-secondary">
                            {category.name.trim().charAt(0).toUpperCase() || "?"}
                        </span>
                    </div>
                    <div>
                        <Title as="h1" size="xl" className="text-platinum">
                            {category.name}
                        </Title>
                        <p className="mt-1 text-xs text-text-secondary">
                            ID: {category.id}
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {subs.length ? (
                    subs.map((sub: any) => (
                        <div
                            key={sub.id}
                            className="rounded-2xl bg-darkness p-4 border border-border/30"
                        >
                            <span className="text-sm font-semibold text-platinum">
                                {sub.name}
                            </span>
                            <p className="mt-1 text-xs text-text-secondary">
                                Подкатегория • ID: {sub.id}
                            </p>
                        </div>
                    ))
                ) : (
                    <div className="col-span-3 py-10 text-center">
                        <p className="text-sm text-smoke-muted">
                            Подкатегории не найдены
                        </p>
                    </div>
                )}
            </div>
        </Layout>
    );
};
