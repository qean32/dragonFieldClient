import React from "react";
import { cn } from "@/lib/func";
import { Skeleton } from "./skeleton";

interface UserCardSkeletonProps {
    className?: string;
}

export const SkeletonUser: React.FC<UserCardSkeletonProps> = ({ className }) => (
    <div
        className={cn(
            "flex items-start gap-4 rounded-2xl p-4",
            className,
        )}
    >
        <Skeleton
            h="3rem"
            w="3rem"
            className="shrink-0 rounded-full bg-border-hover"
        />

        <div className="flex min-w-0 flex-1 flex-col gap-1">
            <Skeleton
                h="0.875rem"
                w="40%"
                className="bg-border-hover"
            />
            <Skeleton
                h="0.75rem"
                w="60%"
                className="bg-border-hover"
            />
            <Skeleton
                h="0.75rem"
                w="100%"
                className="mt-1 bg-border-hover"
            />
            <Skeleton
                h="0.75rem"
                w="80%"
                className="bg-border-hover"
            />
            <Skeleton
                h="0.875rem"
                w="3.5rem"
                className="mt-1 rounded-full bg-border-hover"
            />
        </div>
    </div>
);
