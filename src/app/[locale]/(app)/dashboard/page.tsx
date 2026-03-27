import { Metadata } from "next";
import {
  ArrowRight,
  BookMarked,
  BrainCircuit,
  CalendarClock,
  Goal,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { getUser } from "@/lib/auth/getUser";
import { createClient } from "@/lib/supabase/server";
import { ALL_PATHS, ALL_TOPICS_MAP } from "@/data";
import {
  calculateNoctraScore,
  calculateStreakFromDates,
  calculateStudyHours,
  getRankFromScore,
  getRankTheme,
} from "@/lib/progression";
import WelcomeBanner from "@/components/dashboard/WelcomeBanner";
import StatsGrid from "@/components/dashboard/StatsGrid";
import PathProgressCard from "@/components/dashboard/PathProgressCard";
import RecentActivity from "@/components/dashboard/RecentActivity";
import PathSelector from "@/components/dashboard/PathSelector";

type PathSummary = {
  id: string;
  title: string;
  subtitle: string;
  color: string;
  completedTopics: number;
  totalTopics: number;
  percentage: number;
  nextTopicTitle: string;
  status: "not_started" | "in_progress" | "completed";
};

function addDays(base: Date, days: number) {
  const next = new Date(base);
  next.setDate(next.getDate() + days);
  return next;
}

function formatDate(date: Date, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
  }).format(date);
}

function getPathTranslationKey(pathId: string) {
  return pathId.replace(/-([a-z])/g, (_, letter: string) =>
    letter.toUpperCase(),
  );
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

  const completedTopicIds = new Set(
    completedTopicsData?.map((topic) => topic.topic_id) || [],
  );

  const sortedCompletedTopics = [...(completedTopicsData || [])].sort((a, b) => {
    return (
      new Date(b.completed_at || 0).getTime() -
      new Date(a.completed_at || 0).getTime()
    );
  });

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
    const completedInPath = pathTopics.filter((topic) =>
      completedTopicIds.has(topic.id),
    ).length;
    const percentage =
      pathTopics.length > 0 ? Math.round((completedInPath / pathTopics.length) * 100) : 0;
    const transKey = getPathTranslationKey(path.id);
    const nextTopic = pathTopics.find((topic) => !completedTopicIds.has(topic.id));

    let status: PathSummary["status"] = "not_started";
    if (completedInPath > 0) status = "in_progress";
    if (completedInPath === pathTopics.length && pathTopics.length > 0) {
      status = "completed";
    }

    return {
      id: path.id,
      title: t(`dashboard.paths.${transKey}.title` as any),
      subtitle: t(`dashboard.paths.${transKey}.subtitle` as any),
      color: path.color,
      completedTopics: completedInPath,
      totalTopics: pathTopics.length,
      percentage,
      nextTopicTitle:
        nextTopic?.title || t("dashboard.progress.pathCompletedLabel"),
      status,
    };
  }).sort((a, b) => b.percentage - a.percentage);

  const primaryPath =
    pathSummaries.find((path) => path.completedTopics > 0) ||
    pathSummaries.find((path) => path.id === recommendedPathId) ||
    pathSummaries[0];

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

  const lastCompletedEntry = sortedCompletedTopics[0];
  const lastCompletedTopic = lastCompletedEntry
    ? ALL_TOPICS_MAP[lastCompletedEntry.topic_id]
    : null;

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
  const rankTheme = getRankTheme(profile?.rank_theme as any);
  const rank = getRankFromScore(score, rankTheme);
  const nextMilestone = rank.nextLevelScore;
  const scoreProgress = rank.progress;

  const today = new Date();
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
  const activePaths = pathSummaries.filter((path) => path.completedTopics > 0).length;
  const goalProgress = Math.min(
    100,
    Math.round((primaryPath.completedTopics / primaryPath.totalTopics) * 100),
  );
  return (
    <div className="space-y-8 md:space-y-10">
      <WelcomeBanner
        userName={profile?.full_name}
        streakDays={streak}
        rankTitle={rank.title}
        rankThemeLabel={t(`dashboard.rankTheme.options.${rank.theme}` as any)}
        levelNumber={rank.level}
        score={score}
        scoreProgress={scoreProgress}
        nextMilestone={nextMilestone}
        averageGrade={averageGrade}
        lastTopicTitle={
          lastCompletedTopic?.title || t("dashboard.overview.lastTopicFallback")
        }
        nextTopicTitle={nextTopic?.title || t("dashboard.overview.nextTopicFallback")}
        weeklyHours={weeklyHours}
        primaryPathTitle={primaryPath.title}
      />

      <StatsGrid
        stats={{
          completedTopics: completedTopicIds.size,
          hoursLearned,
          streak,
          activePaths,
          weeklyHours,
          averageGrade,
        }}
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.95fr)]">
        <div className="space-y-6">
          <section
            id="practice"
            className="rounded-[30px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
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
                href={`/learn/${primaryPath.id}` as any}
                className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white transition hover:border-white/16 hover:bg-white/[0.08]">
                <span>{t("dashboard.overview.goToPath")}</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-2">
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

          <section
            id="goals"
            className="rounded-[30px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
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

          <section
            id="progress"
            className="rounded-[30px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-primary)]">
                  {t("dashboard.progress.title")}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-[-0.04em] text-white">
                  {t("dashboard.overview.progressTitle")}
                </h2>
              </div>
              <span className="text-xs text-[var(--color-text-3)]">
                {t("dashboard.progress.activePaths", { count: activePaths })}
              </span>
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {pathSummaries.map((path) => (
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
                  status={path.status}
                  locale={locale}
                />
              ))}
            </div>
          </section>

          <section
            id="paths"
            className="rounded-[30px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            <div className="mb-6">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-primary)]">
                {t("dashboard.overview.pathsEyebrow")}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-[-0.04em] text-white">
                {t("dashboard.overview.pathsTitle")}
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-7 text-[var(--color-text-2)]">
                {t("dashboard.overview.pathsSubtitle")}
              </p>
            </div>
            <PathSelector />
          </section>
        </div>

        <div className="space-y-6">
          <section
            id="deadlines"
            className="rounded-[30px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-400/10 text-amber-200">
                <CalendarClock size={18} />
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-primary)]">
                  {t("dashboard.overview.deadlinesEyebrow")}
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-[-0.04em] text-white">
                  {t("dashboard.overview.deadlinesTitle")}
                </h2>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <article className="rounded-[24px] border border-white/8 bg-black/20 p-5">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-3)]">
                  {t("dashboard.overview.deadlineSprintReview")}
                </p>
                <p className="mt-3 text-xl font-bold text-white">
                  {formatDate(sprintReviewDate, locale)}
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--color-text-2)]">
                  {t("dashboard.overview.deadlineSprintReviewHint")}
                </p>
              </article>

              <article className="rounded-[24px] border border-white/8 bg-black/20 p-5">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-3)]">
                  {t("dashboard.overview.deadlinePhase")}
                </p>
                <p className="mt-3 text-xl font-bold text-white">
                  {formatDate(phaseDeadline, locale)}
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--color-text-2)]">
                  {t("dashboard.overview.deadlinePhaseHint", {
                    phase: currentPhase?.title || primaryPath.title,
                  })}
                </p>
              </article>

              <article className="rounded-[24px] border border-white/8 bg-black/20 p-5">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--color-text-3)]">
                  {t("dashboard.overview.deadlineGraduation")}
                </p>
                <p className="mt-3 text-xl font-bold text-white">
                  {formatDate(projectedFinish, locale)}
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--color-text-2)]">
                  {t("dashboard.overview.deadlineGraduationHint", {
                    path: primaryPath.title,
                  })}
                </p>
              </article>
            </div>
          </section>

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
    </div>
  );
}
