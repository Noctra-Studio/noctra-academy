"use client";

import {
  ArrowRight,
  CalendarRange,
  CheckCircle2,
  Layers3,
  Sparkles,
} from "lucide-react";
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
  estimatedWeeks,
  totalModules,
  isActive = false,
  isStarted = false,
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
  estimatedWeeks: number;
  totalModules: number;
  isActive?: boolean;
  isStarted?: boolean;
}) {
  const t = useTranslations("dashboard.progress");
  const pathMeta = useTranslations("dashboard.pathSelector");

  const labelKey =
    status === "completed"
      ? "completed"
      : status === "in_progress"
        ? "inProgress"
        : "notStarted";
  const actionLabel =
    status === "completed"
      ? t("reviewButton")
      : isStarted
        ? t("continueButton")
        : t("exploreButton");
  const href = `/${locale}/learn/${id}`;
  const cardBorder = isActive ? "var(--color-primary)" : `${color}30`;
  const cardGlow = isActive ? "var(--color-primary)" : color;

  return (
    <article
      className={[
        "group relative overflow-hidden border bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition duration-300",
        isActive
          ? "rounded-[32px] p-6 hover:-translate-y-1 md:p-7"
          : "rounded-[26px] p-5 hover:-translate-y-0.5",
      ].join(" ")}
      style={{
        borderColor: cardBorder,
        boxShadow: `0 24px 60px -42px ${cardGlow}, inset 0 1px 0 rgba(255,255,255,0.05)`,
      }}>
      <div
        className="absolute inset-x-8 top-0 h-px opacity-70"
        style={{
          background: `linear-gradient(90deg, transparent, ${isActive ? "var(--color-primary)" : color}, transparent)`,
        }}
      />
      <div
        className={[
          "absolute top-0 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-70",
          isActive
            ? "-right-8 h-40 w-40 opacity-45"
            : "-right-10 h-32 w-32 opacity-35",
        ].join(" ")}
        style={{ backgroundColor: cardGlow }}
      />

      <div className="relative flex flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-text-3)]">
                {pathMeta("routeLabel")}
              </span>
              {isActive ? (
                <span className="inline-flex rounded-full border border-[var(--color-primary)]/35 bg-[var(--color-primary)]/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-primary)]">
                  {t("activeBadge")}
                </span>
              ) : null}
            </div>

            <h3
              className={[
                "mt-4 font-bold tracking-[-0.03em] text-white",
                isActive ? "text-2xl md:text-[2rem]" : "text-lg",
              ].join(" ")}>
              {title}
            </h3>
            <p
              className={[
                "mt-2 text-[var(--color-text-2)]",
                isActive ? "max-w-2xl text-sm leading-7" : "text-sm leading-6",
              ].join(" ")}>
              {subtitle}
            </p>
          </div>

          <div
            className="shrink-0 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]"
            style={{
              color: isActive ? "var(--color-primary)" : color,
              borderColor: isActive ? "rgba(132, 204, 22, 0.24)" : `${color}55`,
              backgroundColor: isActive ? "rgba(132, 204, 22, 0.1)" : `${color}18`,
            }}>
            {t(labelKey)}
          </div>
        </div>

        <div
          className={[
            "grid gap-3 text-xs text-[var(--color-text-2)]",
            isActive ? "mt-6 md:grid-cols-3" : "mt-5",
          ].join(" ")}>
          <div className="flex items-center gap-2 rounded-2xl border border-white/8 bg-black/20 px-3 py-2.5">
            <Sparkles
              size={14}
              style={{ color: isActive ? "var(--color-primary)" : color }}
            />
            <span>{t("topicsCount", { completed: completedTopics, total: totalTopics })}</span>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-white/8 bg-black/20 px-3 py-2.5">
            <CalendarRange size={14} className="text-[var(--color-primary)]" />
            <span>{pathMeta("weeks", { count: estimatedWeeks })}</span>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-white/8 bg-black/20 px-3 py-2.5">
            <Layers3 size={14} className="text-[var(--color-primary)]" />
            <span>{pathMeta("modules", { count: totalModules })}</span>
          </div>
        </div>

        {isStarted ? (
          <div className="mt-5 space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                <span className="text-[var(--color-text-3)]">
                  {t("progressLabel")}
                </span>
                <span className="font-mono text-white">{percentage}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/[0.05]">
                <div
                  className="h-full rounded-full shadow-[0_0_20px_currentColor]"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: isActive ? "var(--color-primary)" : color,
                    color: isActive ? "var(--color-primary)" : color,
                  }}
                />
              </div>
            </div>

            <div
              className={[
                "rounded-[22px] border border-white/8 bg-black/20",
                isActive ? "p-4" : "p-3.5",
              ].join(" ")}>
              <div className="flex items-center gap-2 text-[var(--color-text-3)]">
                {status === "completed" ? (
                  <CheckCircle2
                    size={15}
                    className="text-[var(--color-primary)]"
                  />
                ) : (
                  <Sparkles
                    size={15}
                    style={{ color: isActive ? "var(--color-primary)" : color }}
                  />
                )}
                <span className="text-[10px] uppercase tracking-[0.24em]">
                  {t("nextTopic")}
                </span>
              </div>
              <p
                className={[
                  "mt-3 font-semibold text-white",
                  isActive ? "text-sm" : "text-[13px] leading-6",
                ].join(" ")}>
                {nextTopicTitle}
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-5 rounded-[22px] border border-dashed border-white/10 bg-black/20 p-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[var(--color-text-3)]">
              {t("availableLabel")}
            </p>
            <p className="mt-2 text-sm leading-6 text-[var(--color-text-2)]">
              {t("availableHint")}
            </p>
          </div>
        )}

        <Link
          href={href}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110"
          style={{
            borderColor: isActive ? "rgba(132, 204, 22, 0.28)" : `${color}55`,
            background: `linear-gradient(135deg, ${isActive ? "rgba(132, 204, 22, 0.24)" : `${color}33`}, rgba(255,255,255,0.04))`,
            boxShadow: `0 12px 32px -24px ${cardGlow}`,
          }}>
          <span>{actionLabel}</span>
          <ArrowRight size={15} />
        </Link>

        {!isStarted ? (
          <p className="mt-3 text-center text-xs text-[var(--color-text-3)]">
            {t("estimatedDurationLabel", {
              duration: pathMeta("weeks", { count: estimatedWeeks }),
            })}
          </p>
        ) : null}
      </div>
    </article>
  );
}
