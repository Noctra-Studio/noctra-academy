"use client";

import { clsx } from "clsx";
import { CheckCircle2, ChevronRight, Trophy } from "lucide-react";
import { PathId, DifficultyLevel } from "@/data/types";
import { PATHS_MAP } from "@/data";

interface TopicHeaderProps {
  title: string;
  difficulty: DifficultyLevel;
  pathId: PathId;
  phaseTitle: string;
  moduleTitle: string;
  isCompleted: boolean;
  onToggleComplete: () => void;
  locale: string;
}

export default function TopicHeader({
  title,
  difficulty,
  pathId,
  phaseTitle,
  moduleTitle,
  isCompleted,
  onToggleComplete,
  locale,
}: TopicHeaderProps) {
  const path = PATHS_MAP[pathId];

  const difficultyColors = {
    beginner: "text-emerald-400 bg-emerald-400/10",
    intermediate: "text-blue-400 bg-blue-400/10",
    advanced: "text-purple-400 bg-purple-400/10",
  };

  return (
    <header className="space-y-6 mb-10">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500">
        <span className="hover:text-white transition-colors capitalize">
          {path.title}
        </span>
        <ChevronRight size={12} />
        <span className="hover:text-white transition-colors line-clamp-1">
          {phaseTitle}
        </span>
        <ChevronRight size={12} />
        <span className="text-gray-400 line-clamp-1">{moduleTitle}</span>
      </nav>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4 max-w-2xl">
          <div
            className={clsx(
              "inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/5",
              difficultyColors[difficulty],
            )}>
            {difficulty}
          </div>
          <h1 className="text-4xl md:text-5xl font-black font-sora tracking-tight leading-tight">
            {title}
          </h1>
        </div>

        <button
          onClick={onToggleComplete}
          className={clsx(
            "flex items-center gap-3 px-6 py-3 rounded-xl font-bold transition-all shadow-lg active:scale-95",
            isCompleted
              ? "bg-emerald-500 text-white shadow-emerald-500/20"
              : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white",
          )}>
          {isCompleted ? (
            <>
              <Trophy size={20} className="animate-bounce" />
              <span>{locale === "es" ? "Completado" : "Completed"}</span>
            </>
          ) : (
            <>
              <CheckCircle2 size={20} />
              <span>
                {locale === "es" ? "Marcar como hecho" : "Mark as done"}
              </span>
            </>
          )}
        </button>
      </div>

      <div className="h-px w-full bg-gradient-to-r from-white/10 to-transparent" />
    </header>
  );
}
