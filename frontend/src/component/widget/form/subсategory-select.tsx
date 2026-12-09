import { LogoIcon } from "@/assets/icon";
import { Select } from "@/component/ui";
import { useCategory } from "@/lib/hook";
import { useEffect, useMemo } from "react";
import { useFormContext } from "react-hook-form";

type Props = {};

export function SubCategorySelect({ }: Props) {
    const { categories } = useCategory();
    const { watch, setValue, getValues } = useFormContext();

    const categoryId = watch("categoryId");
    const subCategory = watch("subCategory");

    const subCategories = useMemo(() => {
        if (!categories || categoryId == null) return [];
        const cat = categories.find((c) => c.id === categoryId);
        return cat?.subCategories ?? [];
    }, [categories, categoryId]);

    console.log(categoryId, subCategories)
    useEffect(() => {
        const currentSub = getValues("subCategory");

        if (categoryId == null) {
            if (currentSub != null) {
                setValue("subCategory", undefined, {
                    shouldValidate: true,
                    shouldDirty: true,
                });
            }
            return;
        }

        if (
            currentSub != null &&
            !subCategories.some((s) => Number(s.id) === Number(currentSub))
        ) {
            setValue("subCategory", undefined, {
                shouldValidate: true,
                shouldDirty: true,
            });
        }
    }, [categoryId, subCategories, setValue, getValues]);

    const subCategoryValue =
        subCategory == null || subCategory === ''
            ? undefined
            : String(subCategory);

    return (
        <Select
            key={categoryId ?? 'none'}
            icon={<LogoIcon />}
            title={"Под-Категория"}
            options={subCategories.map((item) => ({
                value: item.id,
                label: item.name,
            }))}
            name={"subCategoryId"}
            value={subCategoryValue}
            anyLabel={"Любая"}
        />
    );
}
