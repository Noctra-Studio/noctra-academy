"use client";

import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function PathProgressCard({
  id,
  title,
  subtitle,
  percentage,
  color,
  status = "not_started",
  locale = "es",
}: {
  id: string;
  title: string;
  subtitle: string;
  percentage: number;
  color: string;
  status?: "not_started" | "in_progress" | "completed";
  locale?: string;
}) {
  const t = useTranslations("dashboard.progress");

  return (
    <div className="glass-panel p-5 rounded-2xl flex flex-col gap-4 border border-[rgba(255,255,255,0.05)] shadow-[0_4px_20px_rgba(0,0,0,0.2)] relative overflow-hidden group transition-all hover:bg-[rgba(30,30,35,0.5)]">
      {/* Decorative gradient corner */}
      <div
        className="absolute -right-10 -bottom-10 w-32 h-32 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"
        style={{ backgroundColor: color }}
      />

      <div className="flex flex-col gap-1 relative z-10">
        <h3 className="text-[16px] font-bold text-[var(--color-text)] tracking-tight">
          {title}
        </h3>
        <p className="text-[12px] text-[var(--color-text-3)] font-medium">
          {subtitle}
        </p>
      </div>

      <div className="relative z-10 py-2">
        {status === "not_started" ? (
          <div className="flex flex-col gap-3 opacity-60">
            <div className="flex justify-between items-center text-[10px] font-mono text-[var(--color-text-3)]">
              <span className="flex items-center gap-1.5 uppercase tracking-widest">
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-text-3)] animate-pulse" />{" "}
                {t("startButton")}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full border-2 border-dashed border-[var(--color-text-3)] flex items-center justify-center animate-[spin_8s_linear_infinite]" />
              <div className="flex-1 h-1.5 rounded-full bg-[var(--color-surface-3)] overflow-hidden relative">
                {/* Wireframe inner dash */}
                <div className="absolute top-0 left-0 h-full w-1/4 bg-[var(--color-text-3)]/30 rounded-full animate-pulse" />
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center text-[10px] font-mono text-[var(--color-text-3)] tracking-widest">
              <span>
                {percentage}% {t("completed").toUpperCase()}
              </span>
            </div>
            <div className="flex items-center gap-3">
              {status === "completed" ? (
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0 border border-emerald-500/30">
                  <CheckCircle2
                    size={14}
                    className="text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                  />
                </div>
              ) : (
                <div
                  className="w-6 h-6 rounded-full animate-pulse border-2 border-dashed shrink-0"
                  style={{ borderColor: color }}
                />
              )}

              <div className="flex-1 h-1.5 rounded-full bg-[rgba(255,255,255,0.05)] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out shadow-[0_0_10px_currentColor]"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: status === "completed" ? "#10b981" : color,
                    color: status === "completed" ? "#10b981" : color,
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <Link
        href={`/${locale}/learn/${id}`}
        className="relative z-10 flex items-center justify-center gap-2 w-full p-2.5 rounded-xl text-xs font-bold transition-all"
        style={{
          color: status !== "not_started" ? "#fff" : "var(--color-text-2)",
          background:
            status !== "not_started" ? color : "rgba(255,255,255,0.03)",
          border:
            status === "not_started"
              ? "1px solid rgba(255,255,255,0.08)"
              : `1px solid ${color}`,
          boxShadow:
            status !== "not_started" ? `0 4px 15px ${color}40` : "none",
        }}
        onMouseEnter={(e) => {
          if (status !== "not_started")
            e.currentTarget.style.filter = "brightness(1.15)";
          else e.currentTarget.style.background = "rgba(255,255,255,0.06)";
        }}
        onMouseLeave={(e) => {
          if (status !== "not_started")
            e.currentTarget.style.filter = "brightness(1)";
          else e.currentTarget.style.background = "rgba(255,255,255,0.03)";
        }}>
        <span>
          {status === "not_started" ? t("startButton") : t("continueButton")}
        </span>
        <ArrowRight size={14} />
      </Link>
    </div>
  );
}
