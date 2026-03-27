"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { ArrowRight, CalendarClock, CheckCircle2, Sparkles } from "lucide-react";

export default function ContinueCard({
  continueHref,
  continuePathTitle,
  continuePhaseTitle,
  weeklyTargetTopics,
  upcomingDeadlineLabel,
  remainingTopics,
  activePathProgress,
}: {
  continueHref: string;
  continuePathTitle: string;
  continuePhaseTitle: string;
  weeklyTargetTopics: number;
  upcomingDeadlineLabel: string;
  remainingTopics: number;
  activePathProgress: number;
}) {
  const t = useTranslations();

  return (
    <div className="relative overflow-hidden rounded-[32px] border border-emerald-500/15 bg-[linear-gradient(135deg,rgba(16,185,129,0.06),rgba(6,182,212,0.02)_100%)] p-6 md:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
      {/* Decorative gradient orb */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-500/10 blur-[80px]" />
      
      <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        
        {/* Left Side: Path & Topic Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-primary-dim)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-primary)]">
              {t("dashboard.sidebar.utility.eyebrow")}
            </span>
            <div className="h-1 w-1 rounded-full bg-white/20" />
            <span className="text-[11px] font-medium text-[var(--color-text-3)] uppercase tracking-wider">
              {continuePathTitle}
            </span>
          </div>
          
          <h2 className="mt-4 text-2xl md:text-3xl font-bold tracking-tight text-white leading-tight">
            {t("dashboard.sidebar.utility.eyebrow")}
          </h2>
          <p className="mt-2 text-sm md:text-base text-[var(--color-text-2)] flex items-center gap-1.5 flex-wrap">
            Estás en el módulo: <strong className="text-white font-medium">{continuePhaseTitle}</strong>
          </p>

          <div className="mt-6 flex max-w-sm items-center gap-4">
            <div className="flex-1">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-[var(--color-text-2)] font-medium">Progreso de la Ruta</span>
                <span className="font-bold text-white">{activePathProgress}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/40">
                <div
                  className="h-full rounded-full bg-[linear-gradient(90deg,var(--color-primary),#38bdf8)] shadow-[0_0_24px_rgba(16,185,129,0.35)]"
                  style={{ width: `${activePathProgress}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Stats & CTA */}
        <div className="flex w-full flex-col gap-4 md:w-80 shrink-0">
          
          <div className="grid grid-cols-2 gap-3">
            {/* Stat: Weekly Target */}
            <div className="flex flex-col gap-1.5 rounded-2xl border border-white/8 bg-black/20 p-3.5">
              <div className="flex items-center gap-2 text-[var(--color-text-3)]">
                <Sparkles size={14} className="text-cyan-400" />
                <span className="text-[10px] uppercase tracking-wider font-medium">Meta Semanal</span>
              </div>
              <span className="text-sm font-semibold text-white">
                {t("dashboard.sidebar.utility.weeklyTargetValue", { count: weeklyTargetTopics })}
              </span>
            </div>
            
            {/* Stat: Remaining Topics */}
            <div className="flex flex-col gap-1.5 rounded-2xl border border-white/8 bg-black/20 p-3.5">
              <div className="flex items-center gap-2 text-[var(--color-text-3)]">
                <CheckCircle2 size={14} className="text-emerald-400" />
                <span className="text-[10px] uppercase tracking-wider font-medium">Restante</span>
              </div>
              <span className="text-sm font-semibold text-white">
                {t("dashboard.sidebar.utility.remainingValue", { count: remainingTopics })}
              </span>
            </div>
          </div>

          <Link
            href={continueHref as any}
            className="group relative flex w-full items-center justify-between rounded-2xl border border-emerald-500/30 bg-[linear-gradient(135deg,#059669,#10b981)] px-5 py-3.5 overflow-hidden transition-all hover:border-emerald-400 hover:shadow-[0_0_40px_-10px_rgba(16,185,129,0.4)]"
          >
            <span className="relative z-10 text-sm font-bold text-white tracking-wide shadow-sm">
              {t("dashboard.sidebar.utility.continueCta")}
            </span>
            <div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-transform group-hover:translate-x-1">
              <ArrowRight size={16} strokeWidth={2.5} />
            </div>
            {/* Hover glare effect */}
            <div className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none" />
          </Link>

        </div>
      </div>
    </div>
  );
}
