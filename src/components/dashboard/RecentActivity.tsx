import { ALL_TOPICS_MAP } from "@/data";
import { CheckCircle2, Clock3 } from "lucide-react";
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
    <section className="relative overflow-hidden rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] h-full flex flex-col">
      <div className="absolute -right-10 top-0 h-28 w-28 rounded-full bg-[var(--color-primary-dim)] blur-3xl opacity-60" />

      <div className="relative flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--color-primary)]/20 bg-[var(--color-primary-dim)] text-[var(--color-primary)]">
          <Clock3 size={18} />
        </span>
        <div>
          <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-3)]">
            {t("eyebrow")}
          </p>
          <h3 className="text-lg font-semibold tracking-[-0.03em] text-white">
            {t("title")}
          </h3>
        </div>
      </div>

      <div className="relative mt-6 flex flex-col gap-3 flex-1 justify-center">
        {activities.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-white/8 bg-black/20 px-5 py-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-dashed border-white/12 text-[var(--color-text-3)]">
              <Clock3 size={18} />
            </div>
            <p className="mt-4 text-sm font-medium text-white">{t("empty")}</p>
            <p className="mt-2 text-xs leading-6 text-[var(--color-text-2)]">
              {t("emptyHint")}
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
                className="flex items-start gap-3 rounded-[22px] border border-white/8 bg-black/20 p-4 transition hover:border-white/12 hover:bg-white/[0.03]">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-[var(--color-primary)]/20 bg-[var(--color-primary-dim)] text-[var(--color-primary)]">
                  <CheckCircle2 size={15} />
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold leading-6 text-white">
                    {topic?.title || activity.topicId}
                  </p>
                  <div className="mt-2 flex items-center gap-2 text-xs text-[var(--color-text-2)]">
                    <span className="rounded-full border border-white/8 px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-3)]">
                      {t("completedBadge")}
                    </span>
                    <span className="font-mono capitalize">{formattedDate}</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
