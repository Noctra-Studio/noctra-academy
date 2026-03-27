"use client";

import { ArrowRight, CalendarClock, Sparkles, Target } from "lucide-react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";

export default function WelcomeBanner({
  userName,
  nextTopicTitle,
  pathTitle,
  phaseTitle,
  nextStepHref,
  upcomingDeadlineLabel,
  topicsCompletedThisWeek,
  weeklyTargetTopics,
}: {
  userName: string | null | undefined;
  nextTopicTitle: string;
  pathTitle: string;
  phaseTitle: string;
  nextStepHref: string;
  upcomingDeadlineLabel: string;
  topicsCompletedThisWeek: number;
  weeklyTargetTopics: number;
}) {
  const t = useTranslations("dashboard.banner");
  const greeting = t("greetingCompact", {
    name: userName?.split(" ")[0] || "Scholar",
  });

  return (
    <section className="relative overflow-hidden rounded-[32px] border border-white/8 bg-[linear-gradient(180deg,rgba(10,11,13,0.96),rgba(8,10,12,0.92))] p-6 shadow-[0_28px_90px_-58px_rgba(0,0,0,0.95)] md:p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.14),transparent_24%),radial-gradient(circle_at_78%_18%,rgba(56,189,248,0.1),transparent_22%)]" />
      <div className="absolute inset-x-10 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(16,185,129,0.65),transparent)]" />

      <div className="relative">
        <p className="text-sm font-medium tracking-[-0.01em] text-[var(--color-text-2)]">
          {greeting}
        </p>

        <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_240px]">
          <article className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] md:p-6">
            <div className="absolute -right-16 top-0 h-40 w-40 rounded-full bg-[var(--color-primary)]/12 blur-3xl transition-opacity duration-500 group-hover:opacity-80" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)]/18 bg-[var(--color-primary-dim)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--color-primary)]">
                <Sparkles size={13} />
                <span>{t("eyebrow")}</span>
              </div>

              <p className="mt-5 text-[11px] uppercase tracking-[0.28em] text-[var(--color-text-3)]">
                {t("cardLabel")}
              </p>

              <h1 className="mt-3 max-w-3xl text-2xl font-black tracking-[-0.045em] text-white md:text-[2.45rem] md:leading-[1.04]">
                {nextTopicTitle}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-[var(--color-text-2)]">
                  {pathTitle}
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-[var(--color-text-2)]">
                  {phaseTitle}
                </span>
              </div>

              <div className="mt-6">
                <Link
                  href={nextStepHref as any}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[linear-gradient(135deg,var(--color-primary),#38bdf8)] px-5 py-3 text-sm font-semibold text-[#03120d] shadow-[0_20px_50px_-24px_rgba(16,185,129,0.85)] transition hover:translate-y-[-1px] hover:brightness-105">
                  <span>{t("continueButton")}</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </article>

          <div className="grid gap-3">
            <article className="rounded-[24px] border border-white/8 bg-black/20 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-amber-400/16 bg-amber-400/10 text-amber-200">
                  <CalendarClock size={16} />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[var(--color-text-3)]">
                    {t("deadlineChip")}
                  </p>
                  <p className="mt-2 text-base font-semibold tracking-[-0.02em] text-white">
                    {upcomingDeadlineLabel}
                  </p>
                  <p className="mt-1 text-xs leading-6 text-[var(--color-text-2)]">
                    {t("deadlineHint", { phase: phaseTitle })}
                  </p>
                </div>
              </div>
            </article>

            <article className="rounded-[24px] border border-white/8 bg-black/20 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/16 bg-emerald-400/10 text-emerald-200">
                  <Target size={16} />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[var(--color-text-3)]">
                    {t("weeklyGoalChip")}
                  </p>
                  <p className="mt-2 text-base font-semibold tracking-[-0.02em] text-white">
                    {t("weeklyGoalValue", {
                      completed: topicsCompletedThisWeek,
                      target: weeklyTargetTopics,
                    })}
                  </p>
                  <p className="mt-1 text-xs leading-6 text-[var(--color-text-2)]">
                    {t("weeklyGoalHint")}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
