import { Button, FormSectionTitle, TextInput } from '@/component/ui';
import { cn } from '@/lib/func';
import { useMyForm } from '@/lib/hook';
import { resetPasswordSchema, type resetPasswordFormSchema } from '@/model';
import { useState } from 'react';
import { FormProvider } from 'react-hook-form';
import { authService } from '@/service';
import { handleRequest, toast_ } from '@/lib/func';

interface Props {
    className?: string;
}

export const ResetPasswordForm = ({ className }: Props) => {
    const [sent, setSent] = useState(false);

    const { form, submitHandler } = useMyForm<resetPasswordFormSchema>(
        resetPasswordSchema,
        async (data: resetPasswordFormSchema) => {
            handleRequest<resetPasswordFormSchema, void>({
                callback: () => {
                    toast_("Ссылка отправлена");
                    setSent(true);
                },
                data,
                fetch: () => authService.resetPassword(data),
            });
        },
        (errors) => {
            const first = Object.values(errors as Record<string, { message?: string }>)[0]?.message;
            toast_(first ?? "Ошибка при отправке ссылки");
        },
    );

    if (sent) {
        return (
            <div className={cn('flex flex-col gap-6', className)}>
                <div className="rounded-xl border border-dragon-magic/40 bg-dragon-magic/10 p-5">
                    <p className="text-sm font-semibold text-text-primary">
                        Письмо отправлено
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                        Если такой email зарегистрирован, на него придёт ссылка
                        для сброса пароля. Проверьте папку «Спам», если письма
                        нет в течение пары минут.
                    </p>
                </div>
                <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setSent(false)}
                >
                    Отправить ещё раз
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
                    <FormSectionTitle>Email</FormSectionTitle>
                    <TextInput
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                    />
                </section>

                <Button type="submit" variant="secondary">
                    Отправить ссылку
                </Button>
            </form>
        </FormProvider>
    );
};

