import { Layout } from '@/component/core';
import { Title } from '@/component/ui/title';
import { DynamicPagination } from '@/component/core';
import type { User } from '@/model';
import { userService } from '@/service';
import { ErrorNotification, UsersLoading } from '@/component/widget';
import { ControlledSearch, UserCard } from '@/component/ui';

export const Users = () => {
    return (
        <Layout
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Пользователи' },
            ]}
        >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <Title
                    as="h1"
                    size="xl"
                    className="font-bold tracking-tight text-platinum"
                >
                    Пользователи
                </Title>
            </div>

            <div className="mt-4">
                <ControlledSearch setValue={() => { }} value="" />
            </div>

            <DynamicPagination
                ErrorNotification={() => <ErrorNotification
                    title="Пользователи"
                    message="Не удалось загрузить пользователей"
                    onRetry={() => window.location.reload()}
                />}
                Loading={UsersLoading}
                className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 transition duration-1000"
                fn={userService.list}
                arrayKey='users'
                param={{
                    search: "",
                    skip: 0,
                    take: 10
                }}
                renderItem={(user: User) => <UserCard user={user} />}
            />
        </Layout>
    );
};
