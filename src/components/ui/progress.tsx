"use client";

import * as React from "react";
import { Progress as ProgressPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> & {
    animated?: boolean;
    color?: string;
  }
>(({ className, value, animated, color, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    data-slot="progress"
    className={cn(
      "relative h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-surface-2)]",
      className,
    )}
    {...props}>
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className="h-full rounded-full transition-all"
      style={{
        width: `${value ?? 0}%`,
        background: color ?? "var(--color-primary)",
        ...(animated
          ? ({
              animation: "progressFill 0.8s ease-out forwards",
              "--progress-target": `${value ?? 0}%`,
            } as React.CSSProperties)
          : {}),
      }}
    />
  </ProgressPrimitive.Root>
));
Progress.displayName = "Progress";

export { Progress };
