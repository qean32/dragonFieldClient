import { Layout } from "@/component/core";
import { Title } from "@/component/ui/title";
import { DynamicPagination } from "@/component/core";
import type { Category } from "@/model";
import { categoryService } from "@/service";
import { CategoriesLoading, ErrorNotification } from "@/component/widget";
import { CategoryCard, ControlledSearch } from "@/component/ui";

export const Categories = () => {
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
            </div>

            <div className="mt-4">
                <ControlledSearch setValue={() => { }} value="" />
            </div>

            <DynamicPagination
                ErrorNotification={() => <ErrorNotification
                    title="Категории"
                    message="Не удалось загрузить категории"
                    onRetry={() => window.location.reload()}
                />}
                Loading={CategoriesLoading}
                className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 transition duration-1000"
                fn={categoryService.list}
                param={{
                    search: "",
                    skip: 0,
                    take: 10
                }}
                renderItem={(category: Category) => <CategoryCard category={category} />}
            />
        </Layout>
    );
};
