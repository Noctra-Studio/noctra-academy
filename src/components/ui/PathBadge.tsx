import * as React from "react";
import { cn } from "@/lib/utils";

type PathId = "web" | "python-linux" | "ai-engineering" | "english-dev";

const PATH_CONFIG: Record<
  PathId,
  { label: string; emoji: string; color: string; dimColor: string }
> = {
  web: {
    label: "Web Dev",
    emoji: "🌐",
    color: "#38bdf8",
    dimColor: "rgba(56,189,248,0.12)",
  },
  "python-linux": {
    label: "Python+Linux",
    emoji: "🐍",
    color: "#facc15",
    dimColor: "rgba(250,204,21,0.12)",
  },
  "ai-engineering": {
    label: "AI Engineering",
    emoji: "🤖",
    color: "#e879f9",
    dimColor: "rgba(232,121,249,0.12)",
  },
  "english-dev": {
    label: "English Dev",
    emoji: "🇺🇸",
    color: "#4ade80",
    dimColor: "rgba(74,222,128,0.12)",
  },
};

interface PathBadgeProps {
  pathId: PathId;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export function PathBadge({
  pathId,
  size = "md",
  showLabel = true,
}: PathBadgeProps) {
  const config = PATH_CONFIG[pathId];
  const sizeClasses = {
    sm: "h-6 px-2 text-[10px] gap-1.5",
    md: "h-8 px-3 text-xs gap-2",
    lg: "h-10 px-4 text-sm gap-2.5",
  };
  return (
    <div
      className={cn(
        "inline-flex items-center font-bold rounded-full border border-transparent transition-all",
        sizeClasses[size],
      )}
      style={{
        backgroundColor: config.dimColor,
        color: config.color,
        borderColor: `${config.color}40`,
      }}>
      <span>{config.emoji}</span>
      {showLabel && <span>{config.label}</span>}
    </div>
  );
}
