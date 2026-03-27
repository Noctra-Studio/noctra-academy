"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

type LocaleSwitcherProps = {
  variant?: "pill" | "minimal";
  className?: string;
};

export default function LocaleSwitcher({
  variant = "pill",
  className,
}: LocaleSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname() || "/";
  const [isPending, startTransition] = React.useTransition();
  const currentLocale = pathname.startsWith("/en") ? "en" : "es";

  const getLocalizedHref = (nextLocale: "es" | "en") => {
    const normalizedPath = pathname.replace(/^\/(es|en)(?=\/|$)/, "") || "/";
    return `/${nextLocale}${normalizedPath === "/" ? "" : normalizedPath}`;
  };

  const handleLocaleChange = (nextLocale: "es" | "en") => {
    if (nextLocale === currentLocale) return;

    startTransition(() => {
      router.push(getLocalizedHref(nextLocale));
      router.refresh();
    });
  };

  return (
    <div
      className={cn(
        variant === "pill"
          ? "inline-flex items-center gap-1 rounded-full border border-white/10 bg-[rgba(14,18,22,0.88)] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
          : "inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.24em] text-white/58",
        className,
      )}
      role="navigation"
      aria-label="Locale switcher"
    >
      {(["es", "en"] as const).map((nextLocale, index) => {
        const isActive = currentLocale === nextLocale;

        return (
          <div key={nextLocale} className="contents">
            {variant === "minimal" && index > 0 ? (
              <span className="text-white/28">/</span>
            ) : null}
            <button
              type="button"
              onClick={() => handleLocaleChange(nextLocale)}
              aria-current={isActive ? "page" : undefined}
              disabled={isPending}
              className={cn(
                variant === "pill"
                  ? "rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] transition-all"
                  : "transition-colors hover:text-white",
                variant === "pill" &&
                  (isActive
                    ? "cursor-default border border-emerald-300/30 bg-[linear-gradient(180deg,rgba(52,211,153,0.28),rgba(16,185,129,0.12))] text-white shadow-[0_8px_24px_rgba(16,185,129,0.18)]"
                    : "border border-transparent text-white/42 hover:border-white/10 hover:bg-white/[0.04] hover:text-white/88"),
                variant === "minimal" &&
                  (isActive ? "text-white" : "text-white/58"),
                isPending && "cursor-not-allowed opacity-70",
              )}
            >
              {nextLocale.toUpperCase()}
            </button>
          </div>
        );
      })}
    </div>
  );
}
