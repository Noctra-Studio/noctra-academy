"use client";

import {
  BookOpen,
  CalendarRange,
  Clock3,
  Flame,
  GraduationCap,
  Route,
} from "lucide-react";
import { useTranslations } from "next-intl";

export default function StatsGrid({
  stats,
}: {
  stats: {
    completedTopics: number;
    hoursLearned: number;
    streak: number;
    activePaths: number;
    weeklyHours: number;
    averageGrade: number | null;
  };
}) {
  const t = useTranslations("dashboard.stats");

  const cards = [
    {
      key: "completedTopics",
      label: t("completedTopics"),
      value: String(stats.completedTopics),
      helper: t("completedTopicsHint"),
      icon: BookOpen,
      tone: "text-sky-300 border-sky-400/15 bg-sky-400/10",
      glow: "bg-sky-400/14",
    },
    {
      key: "hoursLearned",
      label: t("hoursLearned"),
      value: `${stats.hoursLearned}h`,
      helper: t("hoursLearnedHint"),
      icon: Clock3,
      tone: "text-emerald-300 border-emerald-400/15 bg-emerald-400/10",
      glow: "bg-emerald-400/14",
    },
    {
      key: "currentStreak",
      label: t("currentStreak"),
      value: t("daysCompact", { count: stats.streak }),
      helper: t("currentStreakHint"),
      icon: Flame,
      tone: "text-amber-300 border-amber-400/15 bg-amber-400/10",
      glow: "bg-amber-400/14",
    },
    {
      key: "activePaths",
      label: t("activePaths"),
      value: String(stats.activePaths),
      helper: t("activePathsHint"),
      icon: Route,
      tone: "text-fuchsia-300 border-fuchsia-400/15 bg-fuchsia-400/10",
      glow: "bg-fuchsia-400/14",
    },
    {
      key: "weeklyCommitment",
      label: t("weeklyCommitment"),
      value: t("weeklyCommitmentValue", { count: stats.weeklyHours }),
      helper: t("weeklyCommitmentHint"),
      icon: CalendarRange,
      tone: "text-cyan-300 border-cyan-400/15 bg-cyan-400/10",
      glow: "bg-cyan-400/14",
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
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
      {cards.map((card) => (
        <article
          key={card.key}
          className="group relative overflow-hidden rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
          <div
            className={`absolute -right-10 -top-8 h-32 w-32 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${card.glow}`}
          />

          <div className="relative flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-3)]">
                {card.label}
              </p>
              <p className="mt-4 text-3xl font-black tracking-[-0.04em] text-white">
                {card.value}
              </p>
              <p className="mt-2 max-w-[20rem] text-sm leading-6 text-[var(--color-text-2)]">
                {card.helper}
              </p>
            </div>

            <span
              className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${card.tone}`}>
              <card.icon size={18} />
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}
