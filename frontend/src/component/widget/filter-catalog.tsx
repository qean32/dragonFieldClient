import { cn } from '@/lib/func';
import { LogoIcon, ThreePointIcon } from '@/assets/icon';
import { HiddenButton, MultipleSelect, Search, Select } from '@/component/ui';
import { useMyForm, useCategory, useTrySetCategory } from '@/lib/hook';
import { filterFormSchema, filterSchema } from '@/model';
import { FormProvider } from 'react-hook-form';
import { Title } from '../ui/title';
import { SubCategorySelect } from './form';

interface Props {
    className?: string;
}

export const FilterCatalog = ({ className }: Props) => {
    const { form, clear } = useMyForm<filterFormSchema>(
        filterSchema,
        (data: filterFormSchema) => { },
        () => { },
    );
    useTrySetCategory()
    const { categories } = useCategory()
    console.log(categories?.category)

    return (
        <FormProvider {...form}>
            <form onSubmit={form.handleSubmit(() => { })}>
                <aside
                    className={cn(
                        'flex w-full flex-col gap-5 rounded-2xl bg-darkness px-5 pt-5 pb-8 sm:gap-6 sm:pb-10 2xl:gap-7 2xl:p-6',
                        'sm:w-74 2xl:w-86',
                        className,
                    )}
                >
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-2">
                            <ThreePointIcon className="w-5 shrink-0 translate-y-1 rotate-90" />
                            <Title size="sm" className="mt-0 truncate">Фильтры</Title>
                        </div>
                        <HiddenButton onClick={() => clear()} className="shrink-0">
                            Сбросить
                        </HiddenButton>
                    </div>

                    <Search name="name" />

                    <div className="grid grid-cols-2 gap-3">
                        <Select
                            icon={<LogoIcon />}
                            title="Категория"
                            options={categories?.category?.length ? categories?.category?.map(item => {
                                return {
                                    value: item.id,
                                    label: item.name
                                }
                            }) : []}
                            name="categoryId"
                        />
                        <SubCategorySelect />
                    </div>

                    <Select
                        icon={<LogoIcon />}
                        title="Мой список"
                        options={[]}
                        name="myList"
                    />

                    <MultipleSelect
                        icon={<LogoIcon />}
                        title="Жанры"
                        options={[]}
                        name="genres"
                    />

                    <MultipleSelect
                        icon={<LogoIcon />}
                        title="Темы"
                        options={[]}
                        name="themes"
                    />
                </aside>
            </form>
        </FormProvider>
    );
};
