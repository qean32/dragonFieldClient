import { Link, useLocation, useNavigate } from 'react-router-dom';
import { cn, handleRequest } from '@/lib/func';
import { SidebarItem } from './sidebar-item';
import { ArrowIcon, BookIcon, CommunityIcon, ForgeIcon, HomeIcon, LogoIcon } from '@/assets/icon';
import { useBack, useTrySetUser, useUser } from '@/lib/hook';
import { ProfileAvatar } from '@/component/ui/profile/profile-avatar';
import { authService } from '@/service';

interface Props {
    className?: string;
}

export const Sidebar = ({ className }: Props) => {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const { clear } = useUser()
    const goBack = useBack()
    useTrySetUser()

    const isActive = (path: string) =>
        path === '/' ? pathname === '/' : pathname.startsWith(path);

    return (
        <aside
            className={cn(
                'fixed left-0 top-0 z-40 flex h-dvh w-16 flex-col items-center',
                'gap-2 bg-darkness px-2 py-4',
                className,
            )}
        >
            <nav
                className="flex min-h-0 w-full flex-1 flex-col items-center gap-2 scrollbar-none"
                aria-label="Основная навигация"
            >
                <SidebarItem
                    icon={<ArrowIcon className='rotate-90' />}
                    label="Назад"
                    onClick={() => goBack()}
                />
                <SidebarItem
                    icon={<ArrowIcon className='rotate-90' />}
                    label="Выход"
                    onClick={() => handleRequest<null, void>({
                        data: null,
                        fetch: authService.logout,
                        callback: () => {
                            clear()
                        }
                    })}
                />
                <SidebarItem
                    icon={<HomeIcon />}
                    label="Главная"
                    onClick={() => navigate('/')}
                    active={isActive('/')}
                />
                <SidebarItem
                    icon={<ForgeIcon />}
                    label="Создать"
                    onClick={() => navigate('/hub')}
                    active={isActive('/hub')}
                />
                <SidebarItem
                    icon={<ForgeIcon />}
                    label="ПОльзователи"
                    onClick={() => navigate('/users')}
                    active={isActive('/users')}
                />
                <SidebarItem
                    icon={<BookIcon />}
                    label="Каталог"
                    onClick={() => navigate('/catalog')}
                    active={isActive('/catalog')}
                />

                -

                <SidebarItem
                    icon={<CommunityIcon />}
                    label="auth"
                    onClick={() => navigate('/auth')}
                    active={isActive('/auth')}
                />
                <SidebarItem
                    icon={<CommunityIcon />}
                    label="reset-psw"
                    onClick={() => navigate('/reset-psw')}
                    active={isActive('/reset-psw')}
                />
                <SidebarItem
                    icon={<CommunityIcon />}
                    label="change-psw"
                    onClick={() => navigate('/change-psw')}
                    active={isActive('/change-psw')}
                />
                -
                <SidebarItem
                    icon={<CommunityIcon />}
                    label="categories"
                    onClick={() => navigate('/categories')}
                    active={isActive('/categories')}
                />
            </nav>

            <div className="flex shrink-0 flex-col items-center gap-2">
                <SidebarItem
                    icon={<LogoIcon />}
                    label="Настройки"
                />
                <Link to={"/profile/26"}><ProfileAvatar name='' size='xs' /></Link>
            </div>
        </aside>
    );
};
