"use client";

import {
  ArrowUpRight,
  Clock3,
  Flame,
  Sparkles,
  Trophy,
} from "lucide-react";
import { useTranslations } from "next-intl";

export default function WelcomeBanner({
  userName,
  streakDays = 0,
  rankTitle,
  rankThemeLabel,
  levelNumber,
  score,
  scoreProgress,
  nextMilestone,
  averageGrade,
  lastTopicTitle,
  nextTopicTitle,
  weeklyHours,
  primaryPathTitle,
}: {
  userName: string | null | undefined;
  streakDays?: number;
  rankTitle: string;
  rankThemeLabel: string;
  levelNumber: number;
  score: number;
  scoreProgress: number;
  nextMilestone: number;
  averageGrade: number | null;
  lastTopicTitle: string;
  nextTopicTitle: string;
  weeklyHours: number;
  primaryPathTitle: string;
}) {
  const t = useTranslations("dashboard.banner");
  const greeting = t("greeting", {
    name: userName?.split(" ")[0] || "Scholar",
  });

  return (
    <section className="relative overflow-hidden rounded-[32px] border border-white/8 bg-[linear-gradient(180deg,rgba(12,12,12,0.92),rgba(9,11,14,0.92))] p-6 shadow-[0_24px_80px_-50px_rgba(0,0,0,0.95)] md:p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.14),transparent_24%),radial-gradient(circle_at_80%_20%,rgba(56,189,248,0.12),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.08),transparent_18%)]" />

      <div className="relative grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_360px] xl:items-stretch">
        <div className="min-w-0">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-primary-dim)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--color-primary)]">
            <Sparkles size={14} />
            <span>Noctra Academy · Dashboard</span>
          </div>

          <h1 className="max-w-3xl text-4xl font-black tracking-[-0.05em] text-white md:text-6xl">
            {greeting}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--color-text-2)] md:text-lg">
            {t("motivation", { path: primaryPathTitle.toLowerCase() })}
          </p>

          <div className="mt-7 grid gap-3 md:grid-cols-3">
            <div className="rounded-[24px] border border-white/8 bg-white/[0.04] p-4">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-3)]">
                {t("focusLabel")}
              </p>
              <p className="mt-2 text-sm font-semibold text-white">
                {nextTopicTitle}
              </p>
              <p className="mt-2 text-xs leading-6 text-[var(--color-text-2)]">
                {t("focusHint")}
              </p>
            </div>

            <div className="rounded-[24px] border border-white/8 bg-white/[0.04] p-4">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-3)]">
                {t("lastTopicLabel")}
              </p>
              <p className="mt-2 text-sm font-semibold text-white">
                {lastTopicTitle}
              </p>
              <p className="mt-2 text-xs leading-6 text-[var(--color-text-2)]">
                {t("lastTopicHint")}
              </p>
            </div>

            <div className="rounded-[24px] border border-white/8 bg-white/[0.04] p-4">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-3)]">
                {t("cadenceLabel")}
              </p>
              <p className="mt-2 text-sm font-semibold text-white">
                {t("cadenceValue", { count: weeklyHours })}
              </p>
              <p className="mt-2 text-xs leading-6 text-[var(--color-text-2)]">
                {t("cadenceHint")}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-3)]">
                {t("scoreLabel")}
              </p>
              <div className="mt-3 flex items-end gap-2">
                <span className="text-5xl font-black tracking-[-0.05em] text-white">
                  {score.toLocaleString()}
                </span>
                <span className="pb-2 text-sm font-semibold text-[var(--color-primary)]">
                  XP
                </span>
              </div>
            </div>

            <div className="rounded-[20px] border border-amber-400/20 bg-amber-400/10 px-3 py-2 text-right text-xs text-amber-100">
              <p className="font-semibold">{t("levelBadge", { count: levelNumber })}</p>
              <p className="mt-1 text-[11px] text-amber-200/80">{rankThemeLabel}</p>
            </div>
          </div>

          <div className="mt-6 rounded-[24px] border border-white/8 bg-black/30 p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm text-[var(--color-text-2)]">
                <ArrowUpRight size={16} className="text-[var(--color-primary)]" />
                <span>{t("nextMilestone")}</span>
              </div>
              <span className="font-mono text-sm text-white">
                {nextMilestone.toLocaleString()} XP
              </span>
            </div>

            <p className="mt-3 text-sm font-semibold text-white">{rankTitle}</p>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/[0.05]">
              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,var(--color-primary),#38bdf8)] shadow-[0_0_24px_rgba(16,185,129,0.45)]"
                style={{ width: `${scoreProgress}%` }}
              />
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[24px] border border-white/8 bg-black/25 p-4">
              <div className="flex items-center gap-2 text-[var(--color-text-3)]">
                <Trophy size={15} className="text-sky-300" />
                <span className="text-[10px] uppercase tracking-[0.24em]">
                  {t("averageLabel")}
                </span>
              </div>
              <p className="mt-3 text-2xl font-bold text-white">
                {averageGrade !== null ? `${averageGrade}%` : "--"}
              </p>
              <p className="mt-1 text-xs text-[var(--color-text-2)]">
                {averageGrade !== null
                  ? t("averageHint")
                  : t("averageEmpty")}
              </p>
            </div>

            <div className="rounded-[24px] border border-white/8 bg-black/25 p-4">
              <div className="flex items-center gap-2 text-[var(--color-text-3)]">
                <Flame size={15} className="text-amber-300" />
                <span className="text-[10px] uppercase tracking-[0.24em]">
                  {t("streakLabel")}
                </span>
              </div>
              <p className="mt-3 text-2xl font-bold text-white">
                {t("streakValue", { count: streakDays })}
              </p>
              <div className="mt-2 flex items-center gap-2 text-xs text-[var(--color-text-2)]">
                <Clock3 size={13} className="text-[var(--color-primary)]" />
                <span>{t("streakHint")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
