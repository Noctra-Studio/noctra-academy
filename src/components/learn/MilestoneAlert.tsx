"use client";

import { Trophy, Sparkles } from "lucide-react";

export default function MilestoneAlert({
  message,
  locale,
}: {
  message: string;
  locale: string;
}) {
  return (
    <div className="my-10 animate-in slide-in-from-bottom-4 fade-in duration-700">
      <div className="relative overflow-hidden p-6 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-emerald-500/5 border border-emerald-500/20 shadow-xl group">
        <div className="relative z-10 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-400 shadow-inner group-hover:scale-110 transition-transform">
            <Trophy size={28} />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles size={14} className="text-emerald-400 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400/80">
                {locale === "es" ? "Hito Alcanzado" : "Milestone Reached"}
              </span>
            </div>
            <p className="text-xl font-bold font-sora text-white">{message}</p>
          </div>
        </div>

        {/* Animated background element */}
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-500/10 blur-3xl rounded-full" />
      </div>
    </div>
  );
}
