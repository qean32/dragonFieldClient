import { Layout } from '@/component/core';
import { Title } from '@/component/ui/title';
import { Button } from '@/component/ui';
import { useModal } from '@/lib/hook';
import { ConfirmModal } from '@/component/widget/modal';
import { statService } from '@/service';
import { handleRequest, toast_ } from '@/lib/func';
import type { Stat } from '@/model';
import { useCallback, useEffect, useState } from 'react';

export const Stats = () => {
    const { close } = useModal();
    const [stats, setStats] = useState<Stat[] | null>(null);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [statToDelete, setStatToDelete] = useState<{
        id: number;
        name: string;
    } | null>(null);

    const loadStats = useCallback(async () => {
        setLoading(true);
        try {
            const res = await statService.listStats();
            setStats(res.stats ?? []);
        } catch {
            toast_('Не удалось загрузить статы');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadStats();
    }, [loadStats]);

    const handleDelete = async () => {
        if (!statToDelete) return;
        setDeletingId(statToDelete.id);
        try {
            await handleRequest({
                data: { id: statToDelete.id },
                fetch: (d) => statService.delete(d.id),
                callback: () => {
                    toast_('Стат удалён');
                    setStats((prev) =>
                        prev ? prev.filter((s) => s.id !== statToDelete.id) : prev
                    );
                    close();
                },
            });
        } finally {
            setDeletingId(null);
            setStatToDelete(null);
        }
    };

    return (
        <Layout
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Статы', href: '/stats' },
            ]}
        >
            <Title
                as="h1"
                size="xl"
                className="font-bold tracking-tight text-platinum"
            >
                Статы
            </Title>

            <div className="mt-6 space-y-4">
                {loading ? (
                    <div className="flex items-center justify-center h-64 text-text-secondary">
                        Загрузка статов...
                    </div>
                ) : stats?.length === 0 ? (
                    <div className="flex items-center justify-center h-64 text-text-secondary">
                        Статы не найдены
                    </div>
                ) : (
                    stats!.map((stat) => (
                        <div
                            key={stat.id}
                            className="rounded-2xl bg-darkness p-4 border border-border-hover"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-lg font-semibold text-platinum">
                                    {stat.name}
                                </span>
                                <span className="text-xs text-text-secondary">
                                    ID: {stat.id}
                                </span>
                            </div>

                            {stat.description && (
                                <p className="mb-2 text-sm text-text-secondary">
                                    {stat.description}
                                </p>
                            )}

                            <div className="flex items-center justify-between px-2 py-1.5 rounded-lg hover:bg-dark-primary/50 transition-colors">
                                <span className="text-sm text-text-secondary font-mono break-all">
                                    {stat.formula}
                                </span>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() =>
                                        setStatToDelete({
                                            id: stat.id,
                                            name: stat.name,
                                        })
                                    }
                                    disabled={deletingId === stat.id}
                                >
                                    {deletingId === stat.id
                                        ? 'Удаление...'
                                        : 'Удалить'}
                                </Button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {statToDelete && (
                <ConfirmModal
                    title={`Удалить стат "${statToDelete.name}"?`}
                    onConfirm={handleDelete}
                    onClose={() => setStatToDelete(null)}
                />
            )}
        </Layout>
    );
};
