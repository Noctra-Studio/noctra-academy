"use client";

import { Link } from "@/i18n/routing";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { clsx } from "clsx";

interface TopicNavProps {
  prevTopic?: { id: string; title: string };
  nextTopic?: { id: string; title: string };
  pathId: string;
  phaseId: string;
  locale: string;
}

export default function TopicNavigation({
  prevTopic,
  nextTopic,
  pathId,
  phaseId,
  locale,
}: TopicNavProps) {
  return (
    <nav className="mt-20 pt-10 border-t border-white/5 grid grid-cols-2 gap-4">
      {prevTopic ? (
        <Link
          href={`/learn/${pathId}/${phaseId}?topic=${prevTopic.id}` as any}
          className="flex flex-col items-start p-6 rounded-2xl border border-white/5 hover:border-white/10 hover:bg-white/[0.02] transition-all group">
          <span className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">
            <ChevronLeft size={12} />
            {locale === "es" ? "Anterior" : "Previous"}
          </span>
          <span className="font-bold text-gray-300 group-hover:text-white transition-colors line-clamp-1">
            {prevTopic.title}
          </span>
        </Link>
      ) : (
        <div />
      )}

      {nextTopic ? (
        <Link
          href={`/learn/${pathId}/${phaseId}?topic=${nextTopic.id}` as any}
          className="flex flex-col items-end p-6 rounded-2xl border border-white/5 bg-accent/5 hover:bg-accent/10 border-accent/20 hover:border-accent/40 transition-all group text-right">
          <span className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-accent mb-2">
            {locale === "es" ? "Siguiente Tema" : "Next Topic"}
            <ChevronRight size={12} />
          </span>
          <span className="font-bold text-white group-hover:text-accent transition-colors line-clamp-1">
            {nextTopic.title}
          </span>
        </Link>
      ) : (
        <Link
          href="/dashboard"
          className="flex flex-col items-end p-6 rounded-2xl border border-white/5 bg-emerald-500/10 hover:bg-emerald-500/20 border-emerald-500/20 hover:border-emerald-500/40 transition-all group text-right">
          <span className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-emerald-400 mb-2">
            {locale === "es" ? "Fase Completada" : "Phase Completed"}
            <ArrowRight size={12} />
          </span>
          <span className="font-bold text-white transition-colors">
            {locale === "es" ? "Volver al Dashboard" : "Back to Dashboard"}
          </span>
        </Link>
      )}
    </nav>
  );
}
