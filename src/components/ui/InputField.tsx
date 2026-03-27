import * as React from "react";
import { cn } from "@/lib/utils";
import { Input } from "./input";

export interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftAddon?: React.ReactNode;
  rightAddon?: React.ReactNode;
}

export function InputField({
  label,
  error,
  hint,
  leftAddon,
  rightAddon,
  className,
  ...props
}: InputFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-xs font-medium text-[var(--color-text-2)] tracking-wide">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftAddon && (
          <span className="absolute left-3 flex items-center justify-center text-[var(--color-text-3)]">
            {leftAddon}
          </span>
        )}
        <Input
          className={cn(
            leftAddon && "pl-9",
            rightAddon && "pr-9",
            error &&
              "border-[var(--color-danger)] focus-visible:ring-1 focus-visible:ring-[var(--color-danger)] focus-visible:border-[var(--color-danger)]",
            className,
          )}
          {...props}
        />
        {rightAddon && (
          <span className="absolute right-3 flex items-center justify-center text-[var(--color-text-3)]">
            {rightAddon}
          </span>
        )}
      </div>
      {error && <p className="text-xs text-[var(--color-danger)]">{error}</p>}
      {hint && !error && (
        <p className="text-xs text-[var(--color-text-3)]">{hint}</p>
      )}
    </div>
  );
}
