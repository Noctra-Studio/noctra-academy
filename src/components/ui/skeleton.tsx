import * as React from "react";
import { cn } from "@/lib/utils";

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-md bg-[var(--color-surface-2)] overflow-hidden",
        "before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/5 before:to-transparent",
        "before:animate-[shimmer_1.5s_infinite] before:bg-[length:200%_100%]",
        "relative",
        className,
      )}
      {...props}
    />
  );
}

function SkeletonLine({ className }: { className?: string }) {
  return <Skeleton className={cn("h-4 w-full", className)} />;
}
SkeletonLine.displayName = "Skeleton.Line";

function SkeletonCircle({ size = 40 }: { size?: number }) {
  return (
    <Skeleton className="rounded-full" style={{ width: size, height: size }} />
  );
}
SkeletonCircle.displayName = "Skeleton.Circle";

function SkeletonBox({
  width,
  height,
  className,
}: {
  width?: number | string;
  height?: number | string;
  className?: string;
}) {
  return (
    <Skeleton
      className={cn("h-24 w-full", className)}
      style={{ width, height }}
    />
  );
}
SkeletonBox.displayName = "Skeleton.Box";

function SkeletonCard() {
  return (
    <div className="flex flex-col gap-3 p-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="flex items-center gap-3">
        <SkeletonCircle size={36} />
        <div className="flex-1 flex flex-col gap-2">
          <SkeletonLine className="h-4 w-2/3" />
          <SkeletonLine className="h-3 w-1/3" />
        </div>
      </div>
      <SkeletonBox className="h-1.5" />
      <SkeletonLine className="h-3 w-1/2" />
    </div>
  );
}
SkeletonCard.displayName = "Skeleton.Card";

const SkeletonWithSubcomponents = Object.assign(Skeleton, {
  Line: SkeletonLine,
  Circle: SkeletonCircle,
  Box: SkeletonBox,
  Card: SkeletonCard,
});

export { SkeletonWithSubcomponents as Skeleton };
