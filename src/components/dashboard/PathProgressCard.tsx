"use client";

import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function PathProgressCard({
  id,
  title,
  subtitle,
  percentage,
  color,
  completedTopics,
  totalTopics,
  nextTopicTitle,
  status = "not_started",
  locale = "es",
}: {
  id: string;
  title: string;
  subtitle: string;
  percentage: number;
  color: string;
  completedTopics: number;
  totalTopics: number;
  nextTopicTitle: string;
  status?: "not_started" | "in_progress" | "completed";
  locale?: string;
}) {
  const t = useTranslations("dashboard.progress");

  const labelKey =
    status === "completed"
      ? "completed"
      : status === "in_progress"
        ? "inProgress"
        : "notStarted";

  return (
    <article className="group relative overflow-hidden rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition duration-300 hover:-translate-y-0.5 hover:border-white/12">
      <div
        className="absolute inset-x-8 top-0 h-px opacity-70"
        style={{
          background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
        }}
      />
      <div
        className="absolute -right-10 top-0 h-32 w-32 rounded-full blur-3xl opacity-40 transition-opacity duration-500 group-hover:opacity-70"
        style={{ backgroundColor: color }}
      />

      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-3)]">
            {subtitle}
          </p>
          <h3 className="mt-2 text-xl font-bold tracking-[-0.03em] text-white">
            {title}
          </h3>
        </div>

        <div
          className="rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]"
          style={{
            color,
            borderColor: `${color}55`,
            backgroundColor: `${color}18`,
          }}>
          {t(labelKey)}
        </div>
      </div>

      <div className="relative mt-6 space-y-4">
        <div>
          <div className="mb-2 flex items-center justify-between gap-3 text-xs">
            <span className="text-[var(--color-text-2)]">
              {t("topicsCount", {
                completed: completedTopics,
                total: totalTopics,
              })}
            </span>
            <span className="font-mono text-white">{percentage}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/[0.05]">
            <div
              className="h-full rounded-full shadow-[0_0_20px_currentColor]"
              style={{
                width: `${percentage}%`,
                backgroundColor: color,
                color,
              }}
            />
          </div>
        </div>

        <div className="rounded-[22px] border border-white/8 bg-black/20 p-4">
          <div className="flex items-center gap-2 text-[var(--color-text-3)]">
            {status === "completed" ? (
              <CheckCircle2 size={15} className="text-[var(--color-primary)]" />
            ) : (
              <Sparkles size={15} style={{ color }} />
            )}
            <span className="text-[10px] uppercase tracking-[0.24em]">
              {t("nextTopic")}
            </span>
          </div>
          <p className="mt-3 text-sm font-semibold text-white">
            {nextTopicTitle}
          </p>
        </div>

        <Link
          href={`/${locale}/learn/${id}`}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110"
          style={{
            borderColor: `${color}55`,
            background: `linear-gradient(135deg, ${color}33, rgba(255,255,255,0.04))`,
            boxShadow: `0 12px 32px -24px ${color}`,
          }}>
          <span>
            {status === "completed" ? t("reviewButton") : t("continueButton")}
          </span>
          <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
}
