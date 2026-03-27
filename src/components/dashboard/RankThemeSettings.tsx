"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Palette, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { updateRankTheme } from "@/lib/actions/profile";
import type { RankTheme } from "@/lib/progression";

const THEMES: RankTheme[] = ["greek", "latin", "persian", "egyptian", "roman"];

export default function RankThemeSettings({
  currentTheme,
  currentRank,
  nextRank,
  currentScore,
  pointsPerLevel,
  pointsToNextLevel,
}: {
  currentTheme: RankTheme;
  currentRank: string;
  nextRank: string;
  currentScore: number;
  pointsPerLevel: number;
  pointsToNextLevel: number;
}) {
  const t = useTranslations("dashboard.rankTheme");
  const router = useRouter();
  const [selectedTheme, setSelectedTheme] = useState<RankTheme>(currentTheme);
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSave = () => {
    setFeedback(null);
    startTransition(async () => {
      const result = await updateRankTheme(selectedTheme);

      if (!result.ok) {
        setFeedback(t("errors.generic"));
        return;
      }

      setFeedback(t("saved"));
      router.refresh();
    });
  };

  return (
    <div className="rounded-[24px] border border-white/8 bg-black/20 p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-400/15 bg-violet-400/10 text-violet-200">
          <Palette size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-base font-semibold text-white">
              {t("title")}
            </h3>
            <span className="rounded-full border border-white/8 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-3)]">
              {pointsPerLevel} XP
            </span>
          </div>
          <p className="mt-2 text-sm leading-7 text-[var(--color-text-2)]">
            {t("subtitle")}
          </p>

          <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_220px]">
            <div className="space-y-3">
              <label className="block text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-3)]">
                {t("fieldLabel")}
              </label>
              <select
                value={selectedTheme}
                onChange={(event) => setSelectedTheme(event.target.value as RankTheme)}
                className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white outline-none transition focus:border-[var(--color-primary)]">
                {THEMES.map((theme) => (
                  <option key={theme} value={theme} className="bg-[#0c0d10] text-white">
                    {t(`options.${theme}` as any)}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleSave}
                disabled={isPending || selectedTheme === currentTheme}
                className="inline-flex h-11 items-center justify-center rounded-2xl border border-[var(--color-primary)]/20 bg-[var(--color-primary)] px-5 text-sm font-semibold text-[#07110d] transition hover:bg-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:opacity-60">
                {isPending ? t("saving") : t("save")}
              </button>

              {feedback && (
                <p className="text-xs text-[var(--color-primary)]">{feedback}</p>
              )}
            </div>

            <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
              <div className="flex items-center gap-2 text-[var(--color-text-3)]">
                <Sparkles size={14} className="text-[var(--color-primary)]" />
                <span className="text-[10px] uppercase tracking-[0.24em]">
                  {t("preview")}
                </span>
              </div>
              <p className="mt-3 text-sm font-semibold text-white">{currentRank}</p>
              <p className="mt-2 text-xs leading-6 text-[var(--color-text-2)]">
                {t("currentScore", { score: currentScore.toLocaleString() })}
              </p>
              <div className="mt-4 rounded-2xl border border-white/8 bg-black/20 p-3">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[var(--color-text-3)]">
                  {t("nextRank")}
                </p>
                <p className="mt-2 text-sm font-semibold text-white">{nextRank}</p>
                <p className="mt-2 text-xs leading-6 text-[var(--color-text-2)]">
                  {t("nextRankHint", {
                    count: pointsToNextLevel.toLocaleString(),
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
