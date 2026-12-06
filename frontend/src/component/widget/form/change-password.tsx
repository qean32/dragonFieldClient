import { Button, FormSectionTitle, TextInput } from '@/component/ui';
import { cn } from '@/lib/func';
import { useMyForm } from '@/lib/hook';
import { changePasswordSchema, type changePasswordFormSchema } from '@/model';
import { useState } from 'react';
import { FormProvider } from 'react-hook-form';
import { authService } from '@/service';
import { handleRequest, toast_ } from '@/lib/func';

interface Props {
    className?: string;
}

export const ChangePasswordForm = ({ className }: Props) => {
    const [saved, setSaved] = useState(false);

    const { form, submitHandler } = useMyForm<changePasswordFormSchema>(
        changePasswordSchema,
        async (data: changePasswordFormSchema) => {
            handleRequest<changePasswordFormSchema, void>({
                callback: () => {
                    toast_("Пароль обновлён");
                    setSaved(true);
                },
                data,
                fetch: () => authService.changePassword(data),
            });
        },
        (errors) => {
            const first = Object.values(errors as Record<string, { message?: string }>)[0]?.message;
            toast_(first ?? "Ошибка смены пароля");
        },
    );

    if (saved) {
        return (
            <div className={cn('flex flex-col gap-6', className)}>
                <div className="rounded-xl border border-dragon-magic/40 bg-dragon-magic/10 p-5">
                    <p className="text-sm font-semibold text-text-primary">
                        Пароль обновлён
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                        Используйте новый пароль при следующем входе.
                    </p>
                </div>
                <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                        form.reset();
                        setSaved(false);
                    }}
                >
                    Сменить ещё раз
                </Button>
            </div>
        );
    }

    return (
        <FormProvider {...form}>
            <form
                onSubmit={submitHandler}
                className={cn('flex flex-col gap-2', className)}
                noValidate
            >
                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Новый пароль</FormSectionTitle>
                    <TextInput
                        name="password"
                        type="password"
                        placeholder="••••••••"
                        autoComplete="new-password"
                    />
                </section>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Повторите пароль</FormSectionTitle>
                    <TextInput
                        name="confirmPassword"
                        type="password"
                        placeholder="••••••••"
                        autoComplete="new-password"
                    />
                </section>

                <Button type="submit" variant="secondary">
                    Сохранить пароль
                </Button>
            </form>
        </FormProvider>
    );
};

