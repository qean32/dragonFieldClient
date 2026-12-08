import { Layout } from "@/component/core";
import { SubCategoryForm } from "@/component/widget";
import { useParams } from "react-router-dom";

export const CreateSubCategory = () => {
    const { id } = useParams();
    const categoryId = id ? Number(id) : 0;

    if (!id || !categoryId) {
        return;
    }

    return (
        <Layout
            maxWidth="max-w-[800px]"
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Категории', href: '/categories' },
                { label: 'Создание подкатегории' },
            ]}
        >
            <div className="relative">
                <header className="mb-8 flex flex-col gap-2">
                    <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl min-[900px]:text-5xl">
                        Новая подкатегория
                    </h1>
                    <div className="mt-1 h-1 w-16 rounded-full bg-linear-to-r from-dragon-magic to-transparent" />
                </header>

                <div className="rounded-2xl bg-dark-primary/60 p-5 shadow-2xl backdrop-blur-sm sm:p-7 2xl:p-9">
                    <SubCategoryForm categoryId={categoryId} />
                </div>
            </div>
        </Layout>
    );
};