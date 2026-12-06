import { useMemo, useState, useEffect } from "react";
import { Layout } from "@/component/core";
import { Title } from "@/component/ui/title";
import { DynamicPagination } from "@/component/core";
import { cn } from "@/lib/func";
import type { Category } from "@/model";
import { categoryService } from "@/service";
import { Skeleton } from "@/component/ui";
import { CategoryForm } from "@/component/widget";

export const Categories = () => {
    const [search, setSearch] = useState("");
    const [openCreate, setOpenCreate] = useState(false);
    const [all, setAll] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                setLoading(true);
                setError(false);
                const { category } = await categoryService.list();
                if (!cancelled) setAll(category ?? []);
            } catch {
                if (!cancelled) setError(true);
            } finally {
                if (!cancelled) setLoading(false);
            }
        })();
        return () => { cancelled = true };
    }, []);

    const param = useMemo(
        () => ({ search, skip: 0, take: 12 }),
        [search],
    );

    const fetchCategories = ({
        search: s,
        skip,
        take,
    }: {
        search: string;
        skip: number;
        take: number;
    }) => {
        const items = all.filter((c) =>
            c.name.toLowerCase().includes(s.toLowerCase()),
        );
        const page = items.slice(skip, skip + take);
        return { data: page, limit: items.length };
    };

    if (loading) {
        return (
            <Layout
                breadcrumbs={[
                    { label: "Главная", href: "/" },
                    { label: "Категории", href: "/categories" },
                ]}
            >
                <div className="py-10">
                    <Title as="h1" size="xl" className="text-platinum">
                        Категории
                    </Title>
                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <SkeletonLine key={i} />
                        ))}
                    </div>
                </div>
            </Layout>
        );
    }

    if (error) {
        return (
            <Layout
                breadcrumbs={[
                    { label: "Главная", href: "/" },
                    { label: "Категории", href: "/categories" },
                ]}
            >
                <div className="py-10 text-center">
                    <Title as="h1" size="xl" className="text-platinum">
                        Категории
                    </Title>
                    <div className="mt-8 flex flex-col items-center gap-3">
                        <p className="text-dragon">
                            Не удалось загрузить категории
                        </p>
                        <button
                            onClick={() => window.location.reload()}
                            className="inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-dragon-text-primary outline-2 outline-dragon/70 hover:bg-dragon/10"
                        >
                            Повторить
                        </button>
                    </div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout
            breadcrumbs={[
                { label: "Главная", href: "/" },
                { label: "Категории", href: "/categories" },
            ]}
        >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <Title
                    as="h1"
                    size="xl"
                    className="font-bold tracking-tight text-platinum"
                >
                    Категории
                </Title>

                <button
                    onClick={() => setOpenCreate(true)}
                    className={cn(
                        "inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium",
                        "text-dragon-text-primary outline-2 outline-dragon/70 hover:bg-dragon/10",
                    )}
                >
                    + Категорию
                </button>
            </div>

            <div className="mt-4">
                <input
                    type="text"
                    placeholder="Поиск категорий..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full max-w-md rounded-md px-3 py-2 text-sm outline-1 outline-platinum/50 focus:outline-dragon transition-colors"
                />
            </div>

            {all.length === 0 && !error && (
                <div className="mt-6 flex flex-col items-center justify-center gap-8 py-10">
                    <p className="text-sm text-smoke-muted">
                        Категории не найдены
                    </p>
                </div>
            )}

            {all.length > 0 && (
                <DynamicPagination
                    key={search}
                    className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 transition duration-1000"
                    fn={fetchCategories}
                    param={param}
                    renderItem={(category: Category) => (
                        <CategoryCard category={category} />
                    )}
                />
            )}

            {openCreate && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                    <div className="w-full max-w-md p-4">
                        <CategoryForm onSuccess={() => setOpenCreate(false)} />
                    </div>
                </div>
            )}
        </Layout>
    );
};

const SkeletonLine = () => (
    <div className="flex gap-4">
        <Skeleton h="1rem" w="40%" />
        <Skeleton h="1rem" w="60%" />
    </div>
);

const CategoryCard = ({ category }: { category: Category }) => {
    return (
        <div className="animate-fade-up flex items-start gap-4 rounded-2xl bg-darkness p-4 transition-colors hover:bg-dark-primary">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-border-hover">
                <span className="text-lg font-semibold text-text-secondary">
                    {category.name.trim().charAt(0).toUpperCase() || "?"}
                </span>
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="truncate text-sm font-semibold text-platinum">
                    {category.name}
                </span>
                <span className="text-xs text-text-secondary">
                    ID: {category.id}
                </span>
            </div>
        </div>
    );
};
