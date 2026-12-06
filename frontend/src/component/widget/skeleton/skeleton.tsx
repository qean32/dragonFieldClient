import React from "react";
import { cn } from "@/lib/func";

interface SkeletonProps {
    className?: string;
    h?: string | number;
    w?: string | number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
    className,
    h = "1rem",
    w = "100%",
}) => (
    <div
        className={cn("animate-pulse skeleton rounded-md bg-dark-secondary", className)}
        style={{ height: h, width: w }}
    />
);
