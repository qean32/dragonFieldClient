import React from 'react';
import { cn, getBetweenNumber } from '@/lib/func';
import { Logo } from '@/component/ui';
import { useBoolean } from '@/lib/hook';
import { tip } from '@/config';
import { Portal } from '@/component/core';

interface Props {
    infinity?: boolean;
    duration?: number;
}

export const GlobalLoading: React.FC<Props> = ({
    infinity = false,
    duration = 2000,
}) => {
    const { boolean, off } = useBoolean(true);

    const [phrase] = React.useState(() =>
        tip?.[getBetweenNumber(0, (tip?.length ?? 1) - 1)] ?? tip?.[0] ?? '',
    );

    if (infinity) return;
    if (boolean) return;
    React.useEffect(() => {
        const timer = setTimeout(off, duration);
        return () => clearTimeout(timer);
    }, [off, duration, infinity]);

    return (
        <Portal>
            <div
                role="status"
                aria-live="polite"
                className={cn(
                    'fixed inset-0 z-100 flex flex-col items-center justify-center gap-7',
                    'bg-dark',
                    'transition-opacity duration-300',
                    !boolean && 'pointer-events-none opacity-0',
                )}
            >
                <Logo size="icon-2xl" />
                <p className="max-w-[min(33%,20rem)] text-center text-base text-dragon-text-primary">
                    {phrase}
                </p>
            </div>
        </Portal>
    );
};
