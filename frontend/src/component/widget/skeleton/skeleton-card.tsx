import React from "react";
import { cn } from "@/lib/func";
import { Skeleton } from "./skeleton";

interface CardSkeletonProps {
    className?: string;
}

export const CardSkeleton: React.FC<CardSkeletonProps> = ({ className }) => (
    <div className={cn("group flex flex-col cursor-pointer text-left w-full", className)}>
        <div
            className="relative mb-2 w-full shrink-0 overflow-hidden rounded-xl bg-dark-secondary"
            style={{ aspectRatio: "2 / 3" }}
        >
            <Skeleton h="100%" w="100%" className="rounded-xl" />
        </div>
        <div className="flex min-h-14 flex-col items-center">
            <Skeleton h="1rem" w="60%" className="mb-2" />
            <Skeleton h="0.75rem" w="40%" />
        </div>
    </div>
);
