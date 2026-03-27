"use client";

import {
  ArrowRight,
  BookOpen,
  CalendarRange,
  Clock3,
  Flame,
  GraduationCap,
  Route,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type StatsCard = {
  key: string;
  label: string;
  value: string;
  helper: string;
  icon: LucideIcon;
  tone: string;
  glow: string;
  hasData: boolean;
  emptyMessage?: string;
  emptyCta?: string;
  emptyHref?: string;
  isVisible?: boolean;
};

export default function StatsGrid({
  stats,
  ctas,
  layout = "horizontal",
}: {
  stats: {
    completedTopics: number;
    hoursLearned: number;
    streak: number;
    activePaths: number;
    weeklyHours: number;
    averageGrade: number | null;
  };
  ctas: {
    startLearningHref: string;
    pathsHref: string;
  };
  layout?: "horizontal" | "vertical";
}) {
  const t = useTranslations("dashboard.stats");

  const cards: StatsCard[] = [
    {
      key: "weeklyCommitment",
      label: t("weeklyCommitment"),
      value: t("weeklyCommitmentValue", { count: stats.weeklyHours }),
      helper: t("weeklyCommitmentHint"),
      icon: CalendarRange,
      tone: "text-cyan-300 border-cyan-400/15 bg-cyan-400/10",
      glow: "bg-cyan-400/14",
      hasData: true,
    },
    {
      key: "hoursLearned",
      label: t("hoursLearned"),
      value: `${stats.hoursLearned}h`,
      helper: t("hoursLearnedHint"),
      icon: Clock3,
      tone: "text-emerald-300 border-emerald-400/15 bg-emerald-400/10",
      glow: "bg-emerald-400/14",
      hasData: stats.hoursLearned > 0,
      emptyMessage: t("hoursLearnedEmptyMessage"),
      emptyCta: t("hoursLearnedEmptyCta"),
      emptyHref: ctas.startLearningHref,
    },
    {
      key: "completedTopics",
      label: t("completedTopics"),
      value: String(stats.completedTopics),
      helper: t("completedTopicsHint"),
      icon: BookOpen,
      tone: "text-sky-300 border-sky-400/15 bg-sky-400/10",
      glow: "bg-sky-400/14",
      hasData: stats.completedTopics > 0,
      emptyMessage: t("completedTopicsEmptyMessage"),
      emptyCta: t("completedTopicsEmptyCta"),
      emptyHref: ctas.startLearningHref,
    },
    {
      key: "currentStreak",
      label: t("currentStreak"),
      value: t("daysCompact", { count: stats.streak }),
      helper: t("currentStreakHint"),
      icon: Flame,
      tone: "text-amber-300 border-amber-400/15 bg-amber-400/10",
      glow: "bg-amber-400/14",
      hasData: stats.streak > 0,
      emptyMessage: t("currentStreakEmptyMessage"),
      emptyCta: t("currentStreakEmptyCta"),
      emptyHref: ctas.startLearningHref,
    },
    {
      key: "activePaths",
      label: t("activePaths"),
      value: String(stats.activePaths),
      helper: t("activePathsHint"),
      icon: Route,
      tone: "text-fuchsia-300 border-fuchsia-400/15 bg-fuchsia-400/10",
      glow: "bg-fuchsia-400/14",
      hasData: stats.activePaths > 0,
      emptyMessage: t("activePathsEmptyMessage"),
      emptyCta: t("activePathsEmptyCta"),
      emptyHref: ctas.pathsHref,
    },
    {
      key: "assessmentAverage",
      label: t("assessmentAverage"),
      value:
        stats.averageGrade !== null
          ? `${stats.averageGrade}%`
          : t("assessmentAverageEmpty"),
      helper:
        stats.averageGrade !== null
          ? t("assessmentAverageHint")
          : t("assessmentAveragePending"),
      icon: GraduationCap,
      tone: "text-violet-300 border-violet-400/15 bg-violet-400/10",
      glow: "bg-violet-400/14",
      hasData: stats.averageGrade !== null,
      isVisible: stats.averageGrade !== null,
    },
  ];

  return (
    <div
      className={cn(
        "grid gap-4",
        layout === "horizontal"
          ? "md:grid-cols-2 2xl:grid-cols-3"
          : "grid-cols-1"
      )}>
      {cards.map((card) => {
        if (card.isVisible === false) {
          return null;
        }

        return (
          <article
            key={card.key}
            className={cn(
              "group relative overflow-hidden rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]",
              !card.hasData &&
                "border-white/6 bg-[linear-gradient(180deg,rgba(255,255,255,0.025),rgba(255,255,255,0.015))]",
              layout === "horizontal" &&
                card.key === "weeklyCommitment" &&
                "md:col-span-2 2xl:col-span-1"
            )}>
            <div
              className={cn(
                "absolute -right-10 -top-8 h-32 w-32 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100",
                card.glow,
                !card.hasData && "opacity-50",
              )}
            />

            <div className="relative flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-3)]">
                  {card.label}
                </p>

                {card.hasData ? (
                  <>
                    <p className="mt-4 text-3xl font-black tracking-[-0.04em] text-white">
                      {card.value}
                    </p>
                    <p className="mt-2 max-w-[20rem] text-sm leading-6 text-[var(--color-text-2)]">
                      {card.helper}
                    </p>
                  </>
                ) : (
                  <div className="mt-4">
                    <p className="max-w-[20rem] text-sm font-medium leading-6 text-[var(--color-text-2)]">
                      {card.emptyMessage}
                    </p>
                    {card.emptyHref ? (
                      <Link
                        href={card.emptyHref as any}
                        className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-white/90 transition hover:border-white/16 hover:bg-white/[0.08]">
                        <span>{card.emptyCta}</span>
                        <ArrowRight size={13} />
                      </Link>
                    ) : null}
                  </div>
                )}
              </div>

              <span
                className={cn(
                  "relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border",
                  card.hasData
                    ? card.tone
                    : "border-white/10 bg-white/[0.03] text-[var(--color-text-3)] opacity-60",
                )}>
                <card.icon size={18} />
              </span>
            </div>
          </article>
        );
      })}
    </div>
  );
}
