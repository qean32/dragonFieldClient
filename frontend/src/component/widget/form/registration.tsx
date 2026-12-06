import { Button, Checkbox, GoogleButton, HiddenButton, TextInput } from '@/component/ui';
import { registrationFormSchema, registrationSchema } from '@/model';
import { useMyForm, useUser } from '@/lib/hook';
import { FormProvider } from 'react-hook-form';
import { AuthResult, authService } from '@/service';
import { handleRequest, setToken, toast_ } from '@/lib/func';
import { useNavigate } from 'react-router-dom';

interface Props {
    onSwitch: () => void;
}

export const RegistrationForm = ({ onSwitch }: Props) => {
    const { setUser } = useUser()
    const navigate = useNavigate()
    const { form, submitHandler } =
        useMyForm<registrationFormSchema>(
            registrationSchema,
            async (data: registrationFormSchema) => {
                handleRequest<registrationFormSchema, AuthResult>({
                    callback: (r) => {
                        setToken({
                            accessToken: r.accessToken,
                            refreshToken: r.refreshToken
                        })
                        setUser(r.user)
                        toast_("Успех!")
                        navigate("/")
                    },
                    data,
                    fetch: authService.registration,
                })
            },
            () => { },
            { confirmPassword: "zxczxc123", email: "zxc@zxc.zxc", password: "zxczxc123" }
        );

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler} noValidate className="flex flex-1 flex-col gap-2">
                <TextInput name="email" type="email" title="Почта" autoComplete="email" maxLength={64} />
                <TextInput name="password" type="password" title="Пароль" autoComplete="new-password" />
                <TextInput name="confirmPassword" type="password" title="Повторите пароль" autoComplete="new-password" />

                <Checkbox
                    name="terms"
                    title="Мне больше 18 лет и я согласен с условиями конфиденциальности"
                />

                <div className="mt-auto flex flex-col gap-2">
                    <Button type="submit" variant="secondary" size="md" fullWidth>Зарегистрироваться</Button>
                    <GoogleButton mode="register" />
                    <HiddenButton onClick={onSwitch} className='pt-1' >Уже есть аккаунт? Войти</HiddenButton>
                </div>
            </form>
        </FormProvider>
    );
};
