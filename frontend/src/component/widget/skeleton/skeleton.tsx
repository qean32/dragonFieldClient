import React from "react";
import { cn } from "@/lib/func";

interface SkeletonProps {
    className?: string;
    h?: string;
    w?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
    className,
    h = "1rem",
    w = "100%",
}) => (
    <div
        className={cn(
            "animate-pulse rounded-md bg-dark-secondary",
            h ? `h-[${h}]` : "",
            w ? `w-[${w}]` : "",
            className,
        )}
    />
);
