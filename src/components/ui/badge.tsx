import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
  {
    variants: {
      variant: {
        default:
          "border-[var(--color-border-2)] bg-[var(--color-surface-2)] text-[var(--color-text-2)]",
        // Paths
        web: "border-[var(--color-web)]/30 bg-[var(--color-web-dim)] text-[var(--color-web)]",
        python:
          "border-[var(--color-python)]/30 bg-[var(--color-python-dim)] text-[var(--color-python)]",
        ai: "border-[var(--color-ai)]/30 bg-[var(--color-ai-dim)] text-[var(--color-ai)]",
        english:
          "border-[var(--color-english)]/30 bg-[var(--color-english-dim)] text-[var(--color-english)]",
        // Estados
        success:
          "border-[var(--color-primary)]/30 bg-[var(--color-primary-dim)] text-[var(--color-primary)]",
        warning:
          "border-[var(--color-warning)]/30 bg-[var(--color-warning)]/10 text-[var(--color-warning)]",
        danger:
          "border-[var(--color-danger)]/30 bg-[var(--color-danger-dim)] text-[var(--color-danger)]",
        // shadcn default overrides
        secondary:
          "border-transparent bg-[var(--color-surface-2)] text-[var(--color-text-2)]",
        outline: "border-[var(--color-border)] text-[var(--color-text-2)]",
        destructive:
          "border-[var(--color-danger)]/30 bg-[var(--color-danger-dim)] text-[var(--color-danger)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

interface BadgeProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
  asChild?: boolean;
}

function Badge({
  className,
  variant = "default",
  dot,
  asChild = false,
  children,
  ...props
}: BadgeProps) {
  const Comp = asChild ? Slot.Root : "div";

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...(props as Record<string, unknown>)}>
      {dot && (
        <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current shrink-0" />
      )}
      {children}
    </Comp>
  );
}

export { Badge, badgeVariants };
