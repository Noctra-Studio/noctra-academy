"use client";

import { ALL_PATHS } from "@/data";
import { Link } from "@/i18n/routing";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

export default function PathSelector() {
  const t = useTranslations("common");

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      {ALL_PATHS.map((path) => (
        <Link
          key={path.id}
          href={`/learn/${path.id}` as any}
          className="glass-card group relative flex flex-col p-5 rounded-2xl border border-[rgba(255,255,255,0.05)] no-underline overflow-hidden transition-all duration-300 hover:border-white/10 hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)]">
          {/* Dynamic background glow based on path color */}
          <div
            className="absolute top-0 right-0 w-32 h-32 blur-[50px] opacity-20 group-hover:opacity-40 transition-opacity duration-500 rounded-full"
            style={{ backgroundColor: `var(--color-${path.id.split("-")[0]})` }}
          />

          {/* 3D Isometric Icon */}
          <div className="w-20 h-20 mb-3 relative z-10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3 drop-shadow-[0_10px_15px_rgba(0,0,0,0.5)]">
            <img
              src={`/images/paths/${path.id}.png`}
              alt={path.title}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="flex-1 relative z-10">
            <h4 className="text-[16px] font-bold text-[var(--color-text)] mb-1 leading-tight tracking-tight group-hover:text-white transition-colors">
              {path.title}
            </h4>
            <p className="text-[12px] text-[var(--color-text-3)] leading-relaxed line-clamp-2">
              {path.description}
            </p>
          </div>

          {/* Pill-shaped CTA Button */}
          <div className="mt-4 pt-4 border-t border-[rgba(255,255,255,0.05)] relative z-10">
            <div className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full text-[11px] font-semibold tracking-wider text-white uppercase transition-all duration-300 shadow-[0_4px_15px_rgba(0,0,0,0.3)] bg-[rgba(255,255,255,0.03)] group-hover:bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.05)]">
              <span>{t("open")}</span>
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
