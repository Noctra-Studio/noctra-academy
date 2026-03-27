import { Metadata } from "next";
import {
  ArrowRight,
  BookMarked,
  CalendarDays,
  BrainCircuit,
  CalendarClock,
  Goal,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { getUser } from "@/lib/auth/getUser";
import { createClient } from "@/lib/supabase/server";
import { ALL_PATHS } from "@/data";
import {
  calculateNoctraScore,
  calculateStreakFromDates,
  calculateStudyHours,
  getRankFromScore,
  getRankTheme,
  type RankTheme,
} from "@/lib/progression";
import ContinueCard from "@/components/dashboard/ContinueCard";
import StatsGrid from "@/components/dashboard/StatsGrid";
import PathProgressCard from "@/components/dashboard/PathProgressCard";
import RecentActivity from "@/components/dashboard/RecentActivity";

type PathSummary = {
  id: string;
  title: string;
  subtitle: string;
  color: string;
  completedTopics: number;
  totalTopics: number;
  percentage: number;
  nextTopicTitle: string;
  estimatedWeeks: number;
  totalModules: number;
  isStarted: boolean;
  lastActivityAt: number | null;
  status: "not_started" | "in_progress" | "completed";
};

type DeadlineItem = {
  id: string;
  label: string;
  hint: string;
  date: Date;
};

const PATH_TRANSLATION_KEYS = {
  web: {
    title: "dashboard.paths.web.title",
    subtitle: "dashboard.paths.web.subtitle",
  },
  "python-linux": {
    title: "dashboard.paths.pythonLinux.title",
    subtitle: "dashboard.paths.pythonLinux.subtitle",
  },
  "ai-engineering": {
    title: "dashboard.paths.aiEngineering.title",
    subtitle: "dashboard.paths.aiEngineering.subtitle",
  },
  "english-dev": {
    title: "dashboard.paths.englishDev.title",
    subtitle: "dashboard.paths.englishDev.subtitle",
  },
} as const;

function addDays(base: Date, days: number) {
  const next = new Date(base);
  next.setDate(next.getDate() + days);
  return next;
}

function startOfDay(base: Date) {
  const next = new Date(base);
  next.setHours(0, 0, 0, 0);
  return next;
}

function getDaysUntil(date: Date, today: Date) {
  const diff = startOfDay(date).getTime() - today.getTime();
  return Math.round(diff / (1000 * 60 * 60 * 24));
}

function formatDate(date: Date, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
  }).format(date);
}

function getStartOfWeek(base: Date) {
  const next = new Date(base);
  const day = next.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  next.setDate(next.getDate() + diff);
  next.setHours(0, 0, 0, 0);
  return next;
}

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  const user = await getUser();
  const t = await getTranslations({ locale, namespace: "dashboard" });

  return {
    title: `${t("meta.title")} | ${user?.email || "Noctra Academy"}`,
  };
};

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const user = await getUser();
  const supabase = await createClient();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select(
      "full_name, avatar_url, experience_level, weekly_hours, professional_role, known_tech, onboarding_path, rank_theme",
    )
    .eq("id", user.id)
    .single();

  const { data: completedTopicsData } = await supabase
    .from("topic_progress")
    .select("topic_id, path_id, phase_id, completed_at")
    .eq("user_id", user.id)
    .eq("completed", true);

  const { data: sessions } = await supabase
    .from("study_sessions")
    .select("started_at, duration_seconds, path_id, phase_id")
    .eq("user_id", user.id);

  const t = await getTranslations({ locale });
  const pathActivityTimestamps = new Map<string, number>();

  for (const topic of completedTopicsData || []) {
    if (!topic.path_id || !topic.completed_at) continue;
    const timestamp = new Date(topic.completed_at).getTime();
    const previousTimestamp = pathActivityTimestamps.get(topic.path_id) ?? 0;

    if (timestamp > previousTimestamp) {
      pathActivityTimestamps.set(topic.path_id, timestamp);
    }
  }

  for (const session of sessions || []) {
    if (!session.path_id || !session.started_at) continue;
    const timestamp = new Date(session.started_at).getTime();
    const previousTimestamp = pathActivityTimestamps.get(session.path_id) ?? 0;

    if (timestamp > previousTimestamp) {
      pathActivityTimestamps.set(session.path_id, timestamp);
    }
  }

  const completedTopicIds = new Set(
    completedTopicsData?.map((topic) => topic.topic_id) || [],
  );

  const activityDates = [
    ...(completedTopicsData?.map((topic) => topic.completed_at).filter(Boolean) ||
      []),
    ...(sessions?.map((session) => session.started_at).filter(Boolean) || []),
  ] as string[];

  const streak = calculateStreakFromDates(activityDates);
  const daysActive = new Set(
    activityDates.map((value) => {
      const date = new Date(value);
      date.setHours(0, 0, 0, 0);
      return date.getTime();
    }),
  ).size;

  const hoursLearned = calculateStudyHours(sessions, daysActive);

  const onboardingPathMap: Record<string, string> = {
    beginner: "web",
    "devops-ai": "ai-engineering",
  };

  const recommendedPathId =
    (profile?.onboarding_path &&
      onboardingPathMap[profile.onboarding_path as string]) ||
    "web";

  const pathSummaries: PathSummary[] = ALL_PATHS.map((path) => {
    const pathTopics = path.phases.flatMap((phase) =>
      phase.modules.flatMap((module) => module.topics),
    );
    const totalModules = path.phases.reduce(
      (sum, phase) => sum + phase.modules.length,
      0
    );
    const completedInPath = pathTopics.filter((topic) =>
      completedTopicIds.has(topic.id),
    ).length;
    const percentage =
      pathTopics.length > 0 ? Math.round((completedInPath / pathTopics.length) * 100) : 0;
    const translationKeys =
      PATH_TRANSLATION_KEYS[path.id as keyof typeof PATH_TRANSLATION_KEYS] ||
      PATH_TRANSLATION_KEYS.web;
    const nextTopic = pathTopics.find((topic) => !completedTopicIds.has(topic.id));
    const isStarted = pathActivityTimestamps.has(path.id);

    let status: PathSummary["status"] = "not_started";
    if (completedInPath === pathTopics.length && pathTopics.length > 0) {
      status = "completed";
    } else if (completedInPath > 0 || isStarted) {
      status = "in_progress";
    }

    return {
      id: path.id,
      title: t(translationKeys.title),
      subtitle: t(translationKeys.subtitle),
      color: path.color,
      completedTopics: completedInPath,
      totalTopics: pathTopics.length,
      percentage,
      nextTopicTitle:
        nextTopic?.title || t("dashboard.progress.pathCompletedLabel"),
      estimatedWeeks: path.totalWeeks,
      totalModules,
      isStarted,
      lastActivityAt: pathActivityTimestamps.get(path.id) ?? null,
      status,
    };
  }).sort((a, b) => {
    if (Number(b.isStarted) !== Number(a.isStarted)) {
      return Number(b.isStarted) - Number(a.isStarted);
    }

    if ((b.lastActivityAt ?? 0) !== (a.lastActivityAt ?? 0)) {
      return (b.lastActivityAt ?? 0) - (a.lastActivityAt ?? 0);
    }

    return b.percentage - a.percentage;
  });

  const featuredPathId = pathSummaries.find((path) => path.isStarted)?.id ?? null;

  const primaryPath =
    pathSummaries.find((path) => path.id === featuredPathId) ||
    pathSummaries.find((path) => path.id === recommendedPathId) ||
    pathSummaries[0];
  const featuredPath =
    pathSummaries.find((path) => path.id === featuredPathId) || null;
  const secondaryPaths = pathSummaries.filter((path) => path.id !== featuredPathId);

  const primaryPathData =
    ALL_PATHS.find((path) => path.id === primaryPath.id) || ALL_PATHS[0];

  const nextTopic =
    primaryPathData.phases
      .flatMap((phase) => phase.modules.flatMap((module) => module.topics))
      .find((topic) => !completedTopicIds.has(topic.id)) || null;

  const currentPhase =
    primaryPathData.phases.find((phase) =>
      phase.modules.some((module) =>
        module.topics.some((topic) => !completedTopicIds.has(topic.id)),
      ),
    ) || primaryPathData.phases.at(-1);

  const currentPhaseTopics =
    currentPhase?.modules.flatMap((module) => module.topics) || [];
  const currentPhaseCompleted = currentPhaseTopics.filter((topic) =>
    completedTopicIds.has(topic.id),
  ).length;
  const currentPhaseRemaining = Math.max(
    currentPhaseTopics.length - currentPhaseCompleted,
    0,
  );

  const weeklyHours = Math.max(profile?.weekly_hours || 4, 1);
  const weeklyTargetTopics = Math.max(1, Math.round(weeklyHours / 2));
  const pendingTopicsPrimary = Math.max(
    primaryPath.totalTopics - primaryPath.completedTopics,
    0,
  );
  const score = calculateNoctraScore({
    completedTopics: primaryPath.completedTopics,
    hoursLearned,
    streakDays: streak,
  });
  const rankTheme = getRankTheme(
    profile?.rank_theme as RankTheme | null | undefined,
  );
  const rank = getRankFromScore(score, rankTheme);
  const nextMilestone = rank.nextLevelScore;

  const today = startOfDay(new Date());
  const startOfWeek = getStartOfWeek(today);
  const sprintReviewDate = addDays(today, 3);
  const phaseDeadline = addDays(
    today,
    Math.max(4, Math.ceil(currentPhaseRemaining / weeklyTargetTopics) * 7),
  );
  const projectedFinish = addDays(
    today,
    Math.max(7, Math.ceil(pendingTopicsPrimary / weeklyTargetTopics) * 7),
  );

  const averageGrade = null;
  const activePaths = pathSummaries.filter((path) => path.isStarted).length;
  const goalProgress = Math.min(
    100,
    Math.round(
      primaryPath.totalTopics > 0
        ? (primaryPath.completedTopics / primaryPath.totalTopics) * 100
        : 0,
    ),
  );
  const topicsCompletedThisWeek =
    completedTopicsData?.filter((topic) => {
      if (!topic.completed_at) return false;
      return new Date(topic.completed_at).getTime() >= startOfWeek.getTime();
    }).length || 0;
  const nextStepHref = `/learn/${primaryPath.id}/${currentPhase?.id || primaryPathData.phases[0]?.id || ""}`;
  const deadlineItems: DeadlineItem[] = [
    nextTopic
      ? {
          id: "review",
          label: t("dashboard.overview.deadlineSprintReview"),
          hint: t("dashboard.overview.deadlineSprintReviewHint"),
          date: sprintReviewDate,
        }
      : null,
    currentPhaseRemaining > 0
      ? {
          id: "phase",
          label: t("dashboard.overview.deadlinePhase"),
          hint: t("dashboard.overview.deadlinePhaseHint", {
            phase: currentPhase?.title || primaryPath.title,
          }),
          date: phaseDeadline,
        }
      : null,
    pendingTopicsPrimary > 0
      ? {
          id: "path",
          label: t("dashboard.overview.deadlineGraduation"),
          hint: t("dashboard.overview.deadlineGraduationHint", {
            path: primaryPath.title,
          }),
          date: projectedFinish,
        }
      : null,
  ].filter((item): item is DeadlineItem => item !== null)
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  return (
    <div className="space-y-8 md:space-y-10 max-w-7xl mx-auto w-full">
      <ContinueCard
        continueHref={nextStepHref}
        continuePathTitle={primaryPath.title}
        continuePhaseTitle={currentPhase?.title || primaryPath.title}
        weeklyTargetTopics={weeklyTargetTopics}
        upcomingDeadlineLabel={deadlineItems[0] ? formatDate(deadlineItems[0].date, locale) : t("dashboard.overview.deadlinesEmpty")}
        remainingTopics={pendingTopicsPrimary}
        activePathProgress={goalProgress}
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.95fr)] xl:items-stretch">
        <div className="min-w-0 xl:col-start-1 flex flex-col">
          <section
            id="practice"
            className="rounded-[30px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] h-full">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-primary)]">
                  {t("dashboard.overview.practiceEyebrow")}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-[-0.04em] text-white">
                  {t("dashboard.overview.practiceTitle")}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--color-text-2)]">
                  {t("dashboard.overview.practiceSubtitle", {
                    path: primaryPath.title,
                  })}
                </p>
              </div>

              <Link
                href={`/learn/${primaryPath.id}`}
                className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white transition hover:border-white/16 hover:bg-white/[0.08]">
                <span>{t("dashboard.overview.goToPath")}</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-2 lg:items-stretch">
              <article className="rounded-[26px] border border-cyan-400/12 bg-[linear-gradient(180deg,rgba(34,211,238,0.08),rgba(255,255,255,0.02))] p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-200">
                    <BrainCircuit size={18} />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-cyan-200/70">
                      {t("dashboard.overview.theoryChallengeLabel")}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-white">
                      {nextTopic?.title || t("dashboard.overview.challengeFallback")}
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-[var(--color-text-2)]">
                  {t("dashboard.overview.theoryChallengeHint")}
                </p>
                <div className="mt-5 rounded-[22px] border border-white/8 bg-black/20 p-4 text-sm text-[var(--color-text-2)]">
                  <span className="block text-[10px] uppercase tracking-[0.24em] text-[var(--color-text-3)]">
                    {t("dashboard.overview.focusTag")}
                  </span>
                  <span className="mt-2 block text-white">
                    {currentPhase?.title || primaryPath.title}
                  </span>
                </div>
              </article>

              <article className="rounded-[26px] border border-emerald-400/12 bg-[linear-gradient(180deg,rgba(16,185,129,0.08),rgba(255,255,255,0.02))] p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-200">
                    <BookMarked size={18} />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-emerald-200/70">
                      {t("dashboard.overview.practiceChallengeLabel")}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-white">
                      {t("dashboard.overview.practiceChallengeTitle")}
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-[var(--color-text-2)]">
                  {nextTopic?.miniproject ||
                    t("dashboard.overview.practiceChallengeFallback")}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/8 px-3 py-1 text-[11px] text-[var(--color-text-2)]">
                    {t("dashboard.overview.pathChip", { path: primaryPath.title })}
                  </span>
                  <span className="rounded-full border border-white/8 px-3 py-1 text-[11px] text-[var(--color-text-2)]">
                    {t("dashboard.overview.cadenceChip", { count: weeklyHours })}
                  </span>
                </div>
              </article>
            </div>
          </section>
        </div>

        <div className="xl:col-start-2 min-w-0">
          <div className="xl:sticky xl:top-6">
            <StatsGrid
              layout="vertical"
              stats={{
                completedTopics: completedTopicIds.size,
                hoursLearned,
                streak,
                activePaths,
                weeklyHours,
                averageGrade,
              }}
              ctas={{
                startLearningHref: nextStepHref,
                pathsHref: "/rutas",
              }}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch">
        <section
          id="deadlines"
          className="h-full rounded-[30px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] flex flex-col">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-400/10 text-amber-200">
              <CalendarClock size={18} />
            </span>
            <div>
              <h2 className="text-2xl font-bold tracking-[-0.04em] text-white">
                {t("dashboard.overview.deadlinesEyebrow")}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[var(--color-text-2)]">
                {t("dashboard.overview.deadlinesTitle")}
              </p>
            </div>
          </div>

          <div className="flex-1">
            {deadlineItems.length > 0 ? (
              <div className="relative mt-6 pl-4 before:absolute before:bottom-4 before:left-[1.4rem] before:top-4 before:w-px before:bg-white/8">
                <div className="space-y-3">
                  {deadlineItems.map((item) => {
                    const daysUntil = getDaysUntil(item.date, today);
                    const isPast = daysUntil < 0;
                    const isUrgent = daysUntil >= 0 && daysUntil <= 3;
                    const dateClassName = isPast
                      ? "text-[var(--color-text-3)] line-through"
                      : isUrgent
                        ? "text-amber-300"
                        : "text-white";

                    return (
                      <article
                        key={item.id}
                        className="relative rounded-[22px] border border-white/8 bg-black/20 px-4 py-3">
                        <div className="flex items-start gap-3">
                          <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[var(--color-surface-2)] text-[var(--color-text-2)] shadow-[0_0_0_6px_rgba(10,10,10,0.96)]">
                            <CalendarDays size={15} />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-col gap-2">
                              <span className="inline-flex w-fit rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--color-text-3)]">
                                {item.label}
                              </span>
                              <p className={`text-lg font-bold tracking-[-0.03em] ${dateClassName}`}>
                                {formatDate(item.date, locale)}
                              </p>
                            </div>
                            <p className="mt-2 text-xs leading-6 text-[var(--color-text-2)]">
                              {item.hint}
                            </p>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="mt-6 rounded-[22px] border border-dashed border-white/10 bg-black/20 px-4 py-5 text-sm text-[var(--color-text-2)]">
                {t("dashboard.overview.deadlinesEmpty")}
              </div>
            )}
          </div>
        </section>

        <div className="h-full flex flex-col">
          <RecentActivity
            activities={
              completedTopicsData?.slice(0, 8).map((topic) => ({
                topicId: topic.topic_id,
                completedAt: topic.completed_at,
              })) || []
            }
            locale={locale}
          />
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.95fr)] xl:items-stretch">
        <section
          id="progress"
          className="xl:col-start-1 min-w-0 rounded-[30px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] h-full">
          <div id="paths" className="relative -top-24 block h-0 w-0" />
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-[-0.04em] text-white">
                {t("dashboard.progress.title")}
              </h2>
              <p className="mt-2 text-sm leading-7 text-[var(--color-text-2)]">
                {t("dashboard.progress.sectionSubtitle")}
              </p>
            </div>
            <span className="text-xs text-[var(--color-text-3)]">
              {t("dashboard.progress.activePaths", { count: activePaths })}
            </span>
          </div>

          {featuredPath ? (
            <div className="mt-6">
              <PathProgressCard
                id={featuredPath.id}
                title={featuredPath.title}
                subtitle={featuredPath.subtitle}
                color={featuredPath.color}
                percentage={featuredPath.percentage}
                completedTopics={featuredPath.completedTopics}
                totalTopics={featuredPath.totalTopics}
                nextTopicTitle={featuredPath.nextTopicTitle}
                estimatedWeeks={featuredPath.estimatedWeeks}
                totalModules={featuredPath.totalModules}
                status={featuredPath.status}
                isActive
                isStarted={featuredPath.isStarted}
                locale={locale}
              />
            </div>
          ) : null}

          <div className="mt-4 grid gap-4 md:grid-cols-2 items-start">
            {(featuredPath ? secondaryPaths : pathSummaries).slice(0, 2).map((path) => (
              <PathProgressCard
                key={path.id}
                id={path.id}
                title={path.title}
                subtitle={path.subtitle}
                color={path.color}
                percentage={path.percentage}
                completedTopics={path.completedTopics}
                totalTopics={path.totalTopics}
                nextTopicTitle={path.nextTopicTitle}
                estimatedWeeks={path.estimatedWeeks}
                totalModules={path.totalModules}
                status={path.status}
                isStarted={path.isStarted}
                locale={locale}
              />
            ))}
          </div>

          {(featuredPath ? secondaryPaths : pathSummaries).length > 2 && (
            <div className="mt-4 flex justify-center">
              <Link
                href="/rutas"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/16 hover:bg-white/[0.08]">
                Ver todas las rutas
                <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </section>

        <section
          id="goals"
          className="xl:col-start-2 min-w-0 rounded-[30px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] h-full">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-200">
              <Goal size={18} />
            </span>
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-primary)]">
                {t("dashboard.overview.goalsEyebrow")}
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-[-0.04em] text-white">
                {t("dashboard.overview.goalsTitle")}
              </h2>
            </div>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <article className="rounded-[24px] border border-white/8 bg-black/20 p-5">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-3)]">
                {t("dashboard.overview.goalWeeklyTarget")}
              </p>
              <p className="mt-3 text-3xl font-black tracking-[-0.04em] text-white">
                {weeklyTargetTopics}
              </p>
              <p className="mt-2 text-sm leading-7 text-[var(--color-text-2)]">
                {t("dashboard.overview.goalWeeklyTargetHint")}
              </p>
            </article>

            <article className="rounded-[24px] border border-white/8 bg-black/20 p-5">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-3)]">
                {t("dashboard.overview.goalXp")}
              </p>
              <p className="mt-3 text-3xl font-black tracking-[-0.04em] text-white">
                {(nextMilestone - score).toLocaleString()}
              </p>
              <p className="mt-2 text-sm leading-7 text-[var(--color-text-2)]">
                {t("dashboard.overview.goalXpHint")}
              </p>
            </article>

            <article className="rounded-[24px] border border-white/8 bg-black/20 p-5">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-3)]">
                {t("dashboard.overview.goalProgress")}
              </p>
              <p className="mt-3 text-3xl font-black tracking-[-0.04em] text-white">
                {goalProgress}%
              </p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/[0.05]">
                <div
                  className="h-full rounded-full bg-[linear-gradient(90deg,var(--color-primary),#38bdf8)]"
                  style={{ width: `${goalProgress}%` }}
                />
              </div>
              <p className="mt-3 text-sm leading-7 text-[var(--color-text-2)]">
                {t("dashboard.overview.goalProgressHint")}
              </p>
            </article>
          </div>
        </section>
      </div>
    </div>
  );
}
