import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/func';
import { useClickOutside } from '@/lib/hook';

export interface DropdownProps {
    trigger: React.ReactNode;
    children: React.ReactNode;
    className?: string;
    align?: 'start' | 'end';
}

const CLOSE_DURATION = 150;
const GAP = 6;
const VIEWPORT_PADDING = 8;

export const Dropdown = ({ trigger, children, className, align = 'start' }: DropdownProps) => {
    const [open, setOpen] = useState(false);
    const [state, setState] = useState<'closed' | 'open'>('closed');
    const [pos, setPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 });
    const triggerRef = useRef<HTMLDivElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const clearCloseTimer = () => {
        if (closeTimerRef.current) {
            clearTimeout(closeTimerRef.current);
            closeTimerRef.current = null;
        }
    };

    const recalc = useCallback(() => {
        const rect = triggerRef.current?.getBoundingClientRect();
        if (!rect) return;

        const panel = panelRef.current;
        const panelWidth = panel?.offsetWidth ?? 180;
        const panelHeight = panel?.offsetHeight ?? 0;

        let left = align === 'end' ? rect.right - panelWidth : rect.left;
        left = Math.max(VIEWPORT_PADDING, Math.min(left, window.innerWidth - panelWidth - VIEWPORT_PADDING));

        let top = rect.bottom + GAP;
        if (top + panelHeight > window.innerHeight - VIEWPORT_PADDING) {
            top = Math.max(VIEWPORT_PADDING, rect.top - GAP - panelHeight);
        }

        setPos({ top, left });
    }, [align]);

    const openMenu = useCallback(() => {
        clearCloseTimer();
        recalc();
        setOpen(true);
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                recalc();
                setState('open');
            });
        });
    }, [recalc]);

    const close = useCallback(() => {
        setState('closed');
        clearCloseTimer();
        closeTimerRef.current = setTimeout(() => setOpen(false), CLOSE_DURATION);
    }, []);

    useClickOutside(panelRef, (e) => {
        if (triggerRef.current?.contains(e.target as Node)) return;
        close();
    }, open);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [open, close]);

    useLayoutEffect(() => {
        if (!open) return;
        const onScrollOrResize = () => recalc();
        window.addEventListener('resize', onScrollOrResize);
        window.addEventListener('scroll', onScrollOrResize, true);
        return () => {
            window.removeEventListener('resize', onScrollOrResize);
            window.removeEventListener('scroll', onScrollOrResize, true);
        };
    }, [open, recalc]);

    useEffect(() => () => clearCloseTimer(), []);

    return (
        <>
            <div
                ref={triggerRef}
                onClick={() => (open ? close() : openMenu())}
                className="inline-flex cursor-pointer"
            >
                {trigger}
            </div>

            {open &&
                createPortal(
                    <div
                        ref={panelRef}
                        role="menu"
                        style={{ position: 'fixed', top: pos.top, left: pos.left }}
                        className={cn(
                            'z-60 min-w-45 max-w-[calc(100vw-1rem)] rounded-lg bg-darkness p-1 shadow-2xl',
                            'transition-all duration-150 ease-out origin-top',
                            state === 'open'
                                ? 'opacity-100 scale-100 translate-y-0'
                                : 'opacity-0 scale-95 -translate-y-1',
                            className,
                        )}
                    >
                        {children}
                    </div>,
                    document.body,
                )}
        </>
    );
};
