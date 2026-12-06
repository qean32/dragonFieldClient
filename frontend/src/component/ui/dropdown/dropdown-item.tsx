import React from 'react';
import { cn } from '@/lib/func';

export interface DropdownItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    icon?: React.ReactNode;
    danger?: boolean;
}

export const DropdownItem = ({ icon, danger, children, className, ...rest }: DropdownItemProps) => (
    <button
        type="button"
        role="menuitem"
        className={cn(
            'flex w-full min-w-0 items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors',
            'disabled:pointer-events-none disabled:opacity-50',
            danger
                ? 'text-dragon hover:bg-dragon/20 hover:text-dragon-text-primary'
                : 'text-dragon-text-primary hover:bg-dragon-hover/20',
            className,
        )}
        {...rest}
    >
        {icon && <span className="flex h-4 w-4 shrink-0 items-center justify-center">{icon}</span>}
        <span className="min-w-0 flex-1 truncate">{children}</span>
    </button>
);
