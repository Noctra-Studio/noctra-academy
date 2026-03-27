import { ALL_TOPICS_MAP } from "@/data";
import { CheckCircle2, Clock } from "lucide-react";
import { useTranslations } from "next-intl";

interface Activity {
  topicId: string;
  completedAt: string;
}

export default function RecentActivity({
  activities,
  locale,
}: {
  activities: Activity[];
  locale: string;
}) {
  const t = useTranslations("dashboard.recentActivity");

  return (
    <div className="glass-panel p-5 rounded-2xl flex flex-col h-full border border-[rgba(255,255,255,0.05)] shadow-[0_4px_20px_rgba(0,0,0,0.2)] relative overflow-hidden group">
      {/* Decorative gradient corner */}
      <div className="absolute -right-10 -top-10 w-32 h-32 bg-[var(--color-primary-dim)] rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="flex items-center gap-2 mb-6 relative z-10">
        <Clock size={16} className="text-[var(--color-primary)]" />
        <h3 className="text-[15px] font-semibold text-[var(--color-text)] tracking-tight">
          {t("title")}
        </h3>
      </div>

      <div className="flex flex-col gap-2 relative z-10 flex-1">
        {activities.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center h-full">
            {/* Wireframe empty state illustration */}
            <div className="relative w-16 h-16 mb-4 opacity-40">
              <div className="absolute inset-0 border-2 border-dashed border-[var(--color-text-3)] rounded-full animate-[spin_12s_linear_infinite]" />
              <div className="absolute inset-3 border border-t-[var(--color-primary-dim)] border-r-[var(--color-primary-dim)] border-b-transparent border-l-transparent rounded-full animate-[spin_4s_linear_infinite]" />
              <div className="absolute inset-1/2 -ml-1 -mt-1 w-2 h-2 bg-[var(--color-text-3)] rounded-full shadow-[0_0_8px_var(--color-text-3)]" />
            </div>
            <p className="text-sm font-medium text-[var(--color-text-3)] max-w-[150px] leading-relaxed">
              {t("empty")}
            </p>
          </div>
        ) : (
          activities.map((activity, idx) => {
            const topic = ALL_TOPICS_MAP[activity.topicId];
            const date = new Date(activity.completedAt);
            const formattedDate = new Intl.RelativeTimeFormat(locale, {
              numeric: "auto",
            }).format(
              Math.ceil((date.getTime() - Date.now()) / (1000 * 60 * 60 * 24)),
              "day",
            );

            return (
              <div
                key={`${activity.topicId}-${idx}`}
                className="flex items-start gap-3 p-3 rounded-xl bg-[var(--color-surface-2)] border border-[rgba(255,255,255,0.02)] transition-all hover:bg-[var(--color-surface-3)] group/item">
                <div className="mt-0.5 shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-[var(--color-primary-dim)] border border-[var(--color-primary)]/20 shadow-[0_0_10px_rgba(16,185,129,0.1)] group-hover/item:shadow-[0_0_15px_rgba(16,185,129,0.2)] transition-shadow">
                  <CheckCircle2
                    size={12}
                    className="text-[var(--color-primary)]"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-medium text-[var(--color-text)] leading-snug truncate">
                    {topic?.title || activity.topicId}
                  </div>
                  <div className="text-[11px] text-[var(--color-text-3)] mt-1 capitalize font-mono">
                    {formattedDate}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
