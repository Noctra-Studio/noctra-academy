import * as React from "react";
import { cn } from "@/lib/utils";

interface MonoLabelProps {
  children: React.ReactNode;
  size?: "xs" | "sm" | "base";
  color?: string;
  className?: string;
}

export function MonoLabel({
  children,
  size = "sm",
  color,
  className,
}: MonoLabelProps) {
  const sizeClasses = { xs: "text-[10px]", sm: "text-xs", base: "text-sm" };
  return (
    <span
      className={cn(
        "font-mono font-medium tabular-nums",
        sizeClasses[size],
        className,
      )}
      style={color ? { color } : undefined}>
      {children}
    </span>
  );
}
