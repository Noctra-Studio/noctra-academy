"use client";

import { Flame, Clock, BookOpen, Target } from "lucide-react";
import { useTranslations } from "next-intl";

export default function StatsGrid({
  stats,
}: {
  stats: {
    completedTopics: number;
    hoursLearned: number;
    streak: number;
    ranking: string;
  };
}) {
  const t = useTranslations("dashboard.stats");

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {/* Completed Topics Tile */}
      <div className="glass-card rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden group">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
            <BookOpen size={18} className="text-blue-400" />
          </div>
          <span className="text-xs font-semibold text-[var(--color-text-3)] uppercase tracking-wider">
            {t("completedTopics")}
          </span>
        </div>
        <div className="flex items-baseline gap-1 relative z-10">
          <span className="text-4xl font-extrabold font-mono text-white tracking-tight">
            {stats.completedTopics}
          </span>
        </div>
        {/* Decorative background element */}
        <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all duration-500" />
      </div>

      {/* Hours Learned Tile */}
      <div className="glass-card rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden group">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
            <Clock size={18} className="text-emerald-400" />
          </div>
          <span className="text-xs font-semibold text-[var(--color-text-3)] uppercase tracking-wider">
            {t("hoursLearned")}
          </span>
        </div>
        <div className="flex items-baseline gap-1 relative z-10">
          <span className="text-4xl font-extrabold font-mono text-white tracking-tight">
            {stats.hoursLearned}
          </span>
          <span className="text-sm text-[var(--color-text-3)] font-medium">
            h
          </span>
        </div>
        <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all duration-500" />
      </div>

      {/* Streak Tile */}
      <div className="glass-card rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden group">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.1)]">
            <Flame size={18} className="text-amber-400" />
          </div>
          <span className="text-xs font-semibold text-[var(--color-text-3)] uppercase tracking-wider">
            {t("currentStreak")}
          </span>
        </div>
        <div className="flex items-baseline gap-1 relative z-10">
          <span className="text-4xl font-extrabold font-mono text-white tracking-tight">
            {stats.streak}
          </span>
          <span className="text-sm text-[var(--color-text-3)] font-medium">
            {t("days", { count: stats.streak })}
          </span>
        </div>
        <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all duration-500" />
      </div>

      {/* Global Rank Tile - Bright Glassmorphic Backing */}
      <div className="glass-card rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden group border-[rgba(139,92,246,0.3)] shadow-[0_0_30px_rgba(139,92,246,0.15)] bg-gradient-to-br from-[#1a1025] to-[#0d0514]">
        <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 via-transparent to-pink-500/5 group-hover:from-purple-500/20 group-hover:to-pink-500/10 transition-colors duration-500" />
        <div className="flex items-center gap-3 mb-4 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-500/30 shadow-[0_0_15px_rgba(139,92,246,0.4)]">
            <Target
              size={18}
              className="text-purple-300 drop-shadow-[0_0_5px_rgba(139,92,246,0.8)]"
            />
          </div>
          <span className="text-xs font-semibold text-purple-200/70 uppercase tracking-wider">
            {t("globalRank")}
          </span>
        </div>
        <div className="flex items-baseline gap-1 relative z-10">
          <span className="text-4xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-purple-200 to-pink-200 tracking-tight">
            {stats.ranking}
          </span>
        </div>
        <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl group-hover:bg-purple-500/30 transition-all duration-500" />
      </div>
    </div>
  );
}
