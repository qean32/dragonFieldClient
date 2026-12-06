import { Layout } from '@/component/core';
import { ProfileHeader, ProfileWorks } from '@/component/ui/profile';
import { useGetRequest } from '@/lib/hook';
import type { User } from '@/model';
import { userService } from '@/service';
import { useParams } from 'react-router-dom';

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
                    stats={{ works: 2 }}
                />
            }
            <ProfileWorks works={[]} className="mt-6 sm:mt-8" />
        </Layout>
    );
};
