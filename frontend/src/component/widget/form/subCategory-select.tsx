import { LogoIcon } from "@/assets/icon";
import { Select } from "@/component/ui";
import { useCategory } from "@/lib/hook";
import { useMemo } from "react";
import { useFormContext } from "react-hook-form";

type Props = {
};

export function SubCategorySelect({
}: Props) {
    const { categories } = useCategory();
    const { watch } = useFormContext();

    const categoryId = watch("categoryId");

    const subCategories = useMemo(() => {
        if (!categories || categoryId == null) return [];
        const cat = categories.find((c) => c.id === categoryId);
        return cat?.subCategories ?? [];
    }, [categories, categoryId]);

    return (
        <Select
            icon={<LogoIcon />}
            title={"Под-Категория"}
            options={subCategories.map((item) => ({
                value: item.id,
                label: item.name,
            }))}
            name={"subCategory"}
        />
    );
}
