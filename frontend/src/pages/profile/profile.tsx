import { Layout } from '@/component/core';
import { ProfileHeader, ProfileWorks } from '@/component/ui/profile';
import { cards } from '@/config';
import { useGetRequest } from '@/lib/hook';
import type { User } from '@/model';
import { userService } from '@/service';
import { useParams } from 'react-router-dom';

export const MOCK_USER: User = {
    id: 1,
    name: 'Nicolas Cage',
    email: '',
    bio: 'Разработчик миров, автор механик и персонажей. Люблю тёмное фэнтези и сложные системы.',
    role: 'author',
};

export const MOCK_WORKS = cards;

export const Profile = () => {
    const { id } = useParams()
    if (!id) {
        return
    }
    const { data: user } = useGetRequest<{ id: number }, User, { id: number }>({
        buildData: (p) => ({ id: p.id }),
        fetch: (d) => userService.get(d.id),
        params: { id: Number(id) },
        enabled: !!id,
    })

    return (
        <Layout
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Профиль', href: '/profile' },
            ]}
        >
            {user &&
                <ProfileHeader
                    user={user}
                    isOwner
                    stats={{ works: MOCK_WORKS.length }}
                />
            }
            <ProfileWorks works={MOCK_WORKS} className="mt-6 sm:mt-8" />
        </Layout>
    );
};
