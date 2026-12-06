import { cn } from '@/lib/func';
import React from 'react';

interface Props {
    className?: string;
}

export const EndNotification: React.FC<Props> = ({ className }) => {
    return <p className={cn("pt-4 text-center", className)}>Конец</p>
};
