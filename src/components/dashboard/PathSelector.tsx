"use client";

import { ALL_PATHS } from "@/data";
import { Link } from "@/i18n/routing";
import { ArrowRight, CalendarRange, Layers3 } from "lucide-react";
import { useTranslations } from "next-intl";

export default function PathSelector() {
  const t = useTranslations("dashboard.pathSelector");

  return (
    <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-4">
      {ALL_PATHS.map((path) => {
        const totalModules = path.phases.reduce(
          (sum, phase) => sum + phase.modules.length,
          0,
        );

        return (
          <Link
            key={path.id}
            href={`/learn/${path.id}` as any}
            className="group relative overflow-hidden rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-5 no-underline transition duration-300 hover:-translate-y-1 hover:border-white/12 hover:shadow-[0_20px_60px_-30px_rgba(0,0,0,0.95)]">
            <div
              className="absolute -right-12 top-0 h-32 w-32 rounded-full blur-3xl opacity-30 transition-opacity duration-500 group-hover:opacity-60"
              style={{ backgroundColor: path.color }}
            />

            <div className="relative flex items-start justify-between gap-4">
              <div className="min-w-0">
                <span className="inline-flex rounded-full border border-white/8 bg-black/25 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-text-3)]">
                  {path.emoji} {t("routeLabel")}
                </span>
                <h4 className="mt-4 text-xl font-bold tracking-[-0.03em] text-white">
                  {path.title}
                </h4>
                <p className="mt-2 text-sm leading-6 text-[var(--color-text-2)]">
                  {path.description}
                </p>
              </div>

              <div className="h-18 w-18 relative z-10 shrink-0">
                <img
                  src={`/images/paths/${path.id}.png`}
                  alt={path.title}
                  className="h-18 w-18 object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)] transition duration-500 group-hover:scale-110 group-hover:-rotate-3"
                />
              </div>
            </div>

            <div className="relative mt-6 grid gap-3 text-xs text-[var(--color-text-2)]">
              <div className="flex items-center gap-2">
                <CalendarRange size={14} className="text-[var(--color-primary)]" />
                <span>{t("weeks", { count: path.totalWeeks })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers3 size={14} className="text-[var(--color-primary)]" />
                <span>{t("modules", { count: totalModules })}</span>
              </div>
            </div>

            <div className="relative mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white transition group-hover:border-white/16 group-hover:bg-white/[0.08]">
              <span>{t("cta")}</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
