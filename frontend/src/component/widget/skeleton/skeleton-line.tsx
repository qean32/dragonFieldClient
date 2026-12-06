import { cn } from "@/lib/func";
import { Skeleton } from "./skeleton";

interface SkeletonLineProps {
    className?: string;
    count?: number;
    h?: string;
    w?: string;
    gap?: string;
}

export const SkeletonLine: React.FC<SkeletonLineProps> = ({
    className,
    count = 3,
    h = "1rem",
    w = "100%",
    gap = "0.5rem",
}) => (
    <div className={cn("flex flex-col gap-2", className)}>
        {Array.from({ length: count }).map((_, i) => (
            <Skeleton
                key={i}
                h={h}
                w={i === count - 1 ? "60%" : w}
                className={i < count - 1 ? "" : "mb-0"}
            />
        ))}
    </div>
);
