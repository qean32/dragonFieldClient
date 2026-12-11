import { Button, FormSectionTitle, TextInput } from '@/component/ui';
import { SetStats } from '@/component/widget';
import { useMyForm } from '@/lib/hook';
import { statKitSchema, type statKitFormSchema, type StatKit } from '@/model';
import { FormProvider } from 'react-hook-form';
import { statKitService } from '@/service';
import { handleRequest, toast_, cn } from '@/lib/func';
import { useNavigate } from 'react-router-dom';
import { modeEnum } from '@/pages';

interface Props {
    defaultValues?: Partial<statKitFormSchema>;
    className?: string;
    mode?: modeEnum;
    statKitId: number;
}

export const StatKitForm = ({
    className,
    defaultValues,
    statKitId,
    mode,
}: Props) => {
    const navigate = useNavigate();

    const { form, submitHandler } = useMyForm<statKitFormSchema>(
        statKitSchema,
        async (data: statKitFormSchema) => {
            if (mode === modeEnum.update) {
                handleRequest<statKitFormSchema, StatKit>({
                    data,
                    callback: () => {
                        toast_('Набор статов обновлён');
                        navigate(`/stat-kit/${statKitId}`);
                    },
                    fetch: (d) =>
                        statKitService.update({
                            id: statKitId,
                            name: d.name,
                            statIds: d.statIds ?? [],
                        }),
                });
            } else {
                handleRequest<statKitFormSchema, StatKit>({
                    data,
                    callback: () => {
                        toast_('Набор статов создан');
                        navigate('/stat-kits');
                    },
                    fetch: (d) =>
                        statKitService.create({
                            name: d.name,
                            statIds: d.statIds ?? [],
                        }),
                });
            }
        },
        (data) => console.log(data),
        defaultValues,
    );

    return (
        <FormProvider {...form}>
            <form
                onSubmit={submitHandler}
                className={cn('flex flex-col gap-8', className)}
                noValidate
            >
                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Основное</FormSectionTitle>
                    <TextInput
                        name="name"
                        title="Название набора"
                        placeholder="Например, Базовые статы"
                    />
                </section>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Статы</FormSectionTitle>
                    <SetStats name="statIds" title="Статы" />
                    <p className="text-sm text-white/50">
                        Статы добавляются как теги. Порядок выбора сохраняется.
                    </p>
                </section>

                <Button type="submit" variant="secondary">
                    {mode === modeEnum.update ? 'Обновить набор' : 'Создать набор'}
                </Button>
            </form>
        </FormProvider>
    );
};
