"use client";

import { ArrowRight, Clock3, Layers3 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { ALL_PATHS } from "@/data";

const PATH_TRANSLATION_KEYS = {
  web: {
    title: "dashboard.paths.web.title",
    subtitle: "dashboard.paths.web.subtitle",
  },
  "python-linux": {
    title: "dashboard.paths.pythonLinux.title",
    subtitle: "dashboard.paths.pythonLinux.subtitle",
  },
  "ai-engineering": {
    title: "dashboard.paths.aiEngineering.title",
    subtitle: "dashboard.paths.aiEngineering.subtitle",
  },
  "english-dev": {
    title: "dashboard.paths.englishDev.title",
    subtitle: "dashboard.paths.englishDev.subtitle",
  },
} as const;

export default function PathSelector() {
  const t = useTranslations();

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {ALL_PATHS.map((path) => {
        const translationKeys =
          PATH_TRANSLATION_KEYS[path.id as keyof typeof PATH_TRANSLATION_KEYS] ||
          PATH_TRANSLATION_KEYS.web;
        const firstPhase = path.phases[0];
        const totalModules = path.phases.reduce(
          (sum, phase) => sum + phase.modules.length,
          0,
        );

        return (
          <article
            key={path.id}
            className="group relative overflow-hidden rounded-[26px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition duration-300 hover:-translate-y-0.5 hover:border-white/14">
            <div
              className="absolute inset-x-8 top-0 h-px opacity-80"
              style={{
                background: `linear-gradient(90deg, transparent, ${path.color}, transparent)`,
              }}
            />
            <div
              className="absolute -right-12 top-0 h-32 w-32 rounded-full blur-3xl opacity-40 transition-opacity duration-500 group-hover:opacity-70"
              style={{ backgroundColor: path.color }}
            />

            <div className="relative">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-3)]">
                {t(translationKeys.subtitle)}
              </p>
              <h3 className="mt-2 text-xl font-bold tracking-[-0.03em] text-white">
                {t(translationKeys.title)}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--color-text-2)]">
                {path.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-black/20 px-3 py-1.5 text-xs text-[var(--color-text-2)]">
                  <Clock3 size={14} className="text-[var(--color-primary)]" />
                  {t("dashboard.pathSelector.weeks", { count: path.totalWeeks })}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-black/20 px-3 py-1.5 text-xs text-[var(--color-text-2)]">
                  <Layers3 size={14} className="text-[var(--color-primary)]" />
                  {t("dashboard.pathSelector.modules", { count: totalModules })}
                </span>
              </div>

              <Link
                href={`/learn/${path.id}/${firstPhase?.id || ""}` as any}
                className="mt-6 inline-flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110"
                style={{
                  borderColor: `${path.color}55`,
                  background: `linear-gradient(135deg, ${path.color}33, rgba(255,255,255,0.04))`,
                  boxShadow: `0 12px 32px -24px ${path.color}`,
                }}>
                <span>{t("dashboard.pathSelector.cta")}</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
