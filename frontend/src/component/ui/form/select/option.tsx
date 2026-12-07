import * as React from 'react';
import { cn } from '@/lib/func';

interface Props {
    label: string;
    isActive: boolean;
    onClick: () => void;
    multiple?: boolean;
}

export interface optionInterface {
    value: number;
    label: string;
}

export const Option = React.memo(({ label, isActive, onClick, multiple = false }: Props) => {
    return (
        <button
            type="button"
            role="option"
            aria-selected={isActive}
            onClick={onClick}
            className={cn(
                'flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors',
                multiple && 'bg-darkness',
                !multiple && 'hover:bg-darkness',
                isActive
                    ? 'text-dragon-text-primary'
                    : 'text-dragon-text-secondary hover:text-dragon-text-primary',
                multiple && isActive && 'outline-1 outline-dragon ring-1 ring-dragon-magic',
                !multiple && isActive && 'bg-dragon-magic/20',
            )}
        >
            <span className={cn('text-left', !multiple && 'truncate')}>{label}</span>
            {isActive && (
                <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#8B1E1E"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0"
                >
                    <polyline points="20 6 9 17 4 12" />
                </svg>
            )}
        </button>
    );
});

Option.displayName = 'Option';
