"use client";

import { Sparkles, Trophy, Flame } from "lucide-react";
import { useTranslations } from "next-intl";

export default function WelcomeBanner({
  userName,
  streakDays = 0,
  experienceLevel,
}: {
  userName: string | null | undefined;
  streakDays?: number;
  experienceLevel?: "beginner" | "intermediate" | "advanced" | null;
}) {
  const t = useTranslations("dashboard.banner");
  const greeting = t("greeting", {
    name: userName?.split(" ")[0] || "Scholar",
  });

  return (
    <div className="py-10 md:py-12 mb-8 border-b border-[rgba(255,255,255,0.05)]">
      <div className="font-mono text-xs tracking-widest uppercase text-[var(--color-primary)] mb-4">
        Noctra Academy · Dashboard
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-4">
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-100 via-white to-slate-400 leading-tight mb-3">
            {greeting}
          </h2>
          <p className="text-base text-[var(--color-text-2)] max-w-2xl leading-relaxed">
            {t("motivation")}
          </p>
        </div>

        <div className="flex gap-3 self-start md:self-end">
          {/* Racha - Brushed Gold Experience */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-br from-[#2a2000] to-[#1a1500] border border-[#d4af37]/30 shadow-[0_4px_12px_rgba(212,175,55,0.15),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md">
            <Flame
              size={16}
              className="text-[#fcd34d] fill-[#f59e0b] drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]"
            />
            <span className="text-sm font-bold bg-clip-text text-transparent bg-gradient-to-b from-[#fef3c7] to-[#d4af37]">
              {t("streak", { count: streakDays })}
            </span>
          </div>

          {/* Rango - Metallic Bronze/Blue */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-br from-[#101b2b] to-[#080d15] border border-[#38bdf8]/30 shadow-[0_4px_12px_rgba(56,189,248,0.15),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-md">
            <Trophy
              size={16}
              className="text-[#bae6fd] fill-[#38bdf8] drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]"
            />
            <span className="text-sm font-bold bg-clip-text text-transparent bg-gradient-to-b from-[#e0f2fe] to-[#38bdf8]">
              {experienceLevel
                ? t(`rank.${experienceLevel}` as any)
                : t("rank.beginner" as any)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
