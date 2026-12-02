import { cn } from "@/lib/utils";

type SkeletonProps = {
  className?: string;
};

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-[1.4rem] border border-line bg-[linear-gradient(135deg,rgba(30,25,22,0.09),rgba(30,25,22,0.04))]",
        className,
      )}
    />
  );
}
