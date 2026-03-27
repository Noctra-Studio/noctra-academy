import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth/getUser";
import AppSidebar from "@/components/dashboard/AppSidebar";
import { createClient } from "@/lib/supabase/server";
import { ALL_PATHS, TOTAL_TOPICS_COUNT } from "@/data";
import {
  calculateNoctraScore,
  calculateStreakFromDates,
  calculateStudyHours,
  getRankFromScore,
  getRankTheme,
} from "@/lib/progression";

export default async function AppLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const user = await getUser();
  const supabase = await createClient();

  if (!user) {
    redirect(`/${locale}/login`);
  }

  // Fetch profile to check onboarding status
  const { data: profile } = await supabase
    .from("profiles")
    .select(
      "full_name, avatar_url, professional_role, experience_level, weekly_hours, onboarding_path, rank_theme",
    )
    .eq("id", user.id)
    .single();

  if (!profile?.experience_level) {
    redirect(`/${locale}/onboarding`);
  }

  const { data: completedTopicsData, count: completedCount } = await supabase
    .from("topic_progress")
    .select("topic_id, path_id, phase_id, completed_at", {
      count: "exact",
    })
    .eq("user_id", user.id)
    .eq("completed", true);

  const { data: sessions } = await supabase
    .from("study_sessions")
    .select("started_at, duration_seconds")
    .eq("user_id", user.id);

  const completedTopicIds = new Set(
    completedTopicsData?.map((topic) => topic.topic_id) || [],
  );
  const activityDates = [
    ...(completedTopicsData?.map((topic) => topic.completed_at).filter(Boolean) || []),
    ...(sessions?.map((session) => session.started_at).filter(Boolean) || []),
  ] as string[];
  const activeDays = new Set(
    activityDates.map((value) => {
      const date = new Date(value);
      date.setHours(0, 0, 0, 0);
      return date.getTime();
    }),
  ).size;
  const streak = calculateStreakFromDates(activityDates);
  const hoursLearned = calculateStudyHours(sessions, activeDays);
  const score = calculateNoctraScore({
    completedTopics: completedCount || 0,
    hoursLearned,
    streakDays: streak,
  });
  const rank = getRankFromScore(score, getRankTheme(profile?.rank_theme as any));

  const onboardingPathMap: Record<string, string> = {
    beginner: "web",
    "devops-ai": "ai-engineering",
  };

  const recommendedPathId =
    (profile?.onboarding_path &&
      onboardingPathMap[profile.onboarding_path as string]) ||
    "web";

  const primaryPath =
    ALL_PATHS.map((path) => {
      const topics = path.phases.flatMap((phase) =>
        phase.modules.flatMap((module) => module.topics),
      );
      const completedInPath = topics.filter((topic) =>
        completedTopicIds.has(topic.id),
      ).length;

      return {
        path,
        topics,
        completedInPath,
      };
    })
      .sort((a, b) => b.completedInPath - a.completedInPath)
      .find((entry) => entry.completedInPath > 0) ||
    ALL_PATHS.map((path) => ({
      path,
      topics: path.phases.flatMap((phase) =>
        phase.modules.flatMap((module) => module.topics),
      ),
      completedInPath: 0,
    })).find((entry) => entry.path.id === recommendedPathId) ||
    {
      path: ALL_PATHS[0],
      topics: ALL_PATHS[0].phases.flatMap((phase) =>
        phase.modules.flatMap((module) => module.topics),
      ),
      completedInPath: 0,
    };

  const nextPhase =
    primaryPath.path.phases.find((phase) =>
      phase.modules.some((module) =>
        module.topics.some((topic) => !completedTopicIds.has(topic.id)),
      ),
    ) || primaryPath.path.phases[0];

  const nextTopic =
    nextPhase?.modules
      .flatMap((module) => module.topics)
      .find((topic) => !completedTopicIds.has(topic.id)) || nextPhase?.modules[0]?.topics[0];

  const weeklyHours = Math.max(profile?.weekly_hours || 4, 1);
  const weeklyTargetTopics = Math.max(1, Math.round(weeklyHours / 2));
  const remainingTopics = Math.max(
    primaryPath.topics.length - primaryPath.completedInPath,
    0,
  );
  const projectedCheckpoint = new Date();
  projectedCheckpoint.setDate(
    projectedCheckpoint.getDate() +
      Math.max(3, Math.ceil(Math.max(1, remainingTopics) / weeklyTargetTopics) * 4),
  );
  const checkpointLabel = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
  }).format(projectedCheckpoint);

  return (
    <AppSidebar
      completedCount={completedCount || 0}
      totalCount={TOTAL_TOPICS_COUNT}
      userName={profile?.full_name}
      userEmail={user.email}
      avatarUrl={profile?.avatar_url}
      professionalRole={profile?.professional_role}
      experienceLevel={profile?.experience_level}
      rankTheme={rank.theme}
      rankTitle={rank.title}
      rankLevel={rank.level}
      nextRankTitle={rank.nextTitle}
      score={score}
      pointsToNextLevel={rank.pointsToNextLevel}
      continueHref={`/learn/${primaryPath.path.id}/${nextPhase?.id || primaryPath.path.phases[0]?.id}`}
      continuePathTitle={primaryPath.path.title}
      continuePhaseTitle={nextPhase?.title || primaryPath.path.title}
      continueTopicTitle={nextTopic?.title || primaryPath.path.title}
      weeklyHours={weeklyHours}
      weeklyTargetTopics={weeklyTargetTopics}
      upcomingDeadlineLabel={checkpointLabel}
      remainingTopics={remainingTopics}
      activePathProgress={
        primaryPath.topics.length > 0
          ? Math.round((primaryPath.completedInPath / primaryPath.topics.length) * 100)
          : 0
      }>
      {children}
    </AppSidebar>
  );
}
