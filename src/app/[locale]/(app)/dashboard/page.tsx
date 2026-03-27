import { Metadata } from "next";
import { getUser } from "@/lib/auth/getUser";
import { createClient } from "@/lib/supabase/server";
import { ALL_PATHS } from "@/data";
import WelcomeBanner from "@/components/dashboard/WelcomeBanner";
import StatsGrid from "@/components/dashboard/StatsGrid";
import PathProgressCard from "@/components/dashboard/PathProgressCard";
import RecentActivity from "@/components/dashboard/RecentActivity";
import PathSelector from "@/components/dashboard/PathSelector";
import { getTranslations } from "next-intl/server";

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

  // 1. Fetch user profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, experience_level")
    .eq("id", user.id)
    .single();

  // 2. Fetch completed topics
  const { data: completedTopicsData } = await supabase
    .from("topic_progress")
    .select("topic_id, completed_at")
    .eq("user_id", user.id)
    .eq("completed", true);

  const completedTopicIds = new Set(
    completedTopicsData?.map((t) => t.topic_id) || [],
  );

  // 3. Fetch study sessions for stats (simplified for now)
  const { data: sessions } = await supabase
    .from("study_sessions")
    .select("started_at")
    .eq("user_id", user.id);

  // Calculate Stats
  const topicsCompletedCount = completedTopicIds.size;
  const uniqueDays = new Set(
    sessions?.map((s) => new Date(s.started_at).toDateString()) || [],
  );
  const daysActive = uniqueDays.size;

  // Calculate which paths are "in involved" (at least one topic done)
  const involvedPaths = ALL_PATHS.filter((path) => {
    return path.phases.some((phase) =>
      phase.modules.some((module) =>
        module.topics.some((topic) => completedTopicIds.has(topic.id)),
      ),
    );
  });

  const t = await getTranslations({ locale });

  const stats = {
    completedTopics: topicsCompletedCount,
    hoursLearned: Math.round(daysActive * 1.5), // Placeholder
    streak: daysActive > 0 ? 1 : 0, // Simplified streak logic
    ranking: "1,240", // Placeholder
  };

  return (
    <div>
      {/* Hero / Welcome */}
      <WelcomeBanner
        userName={profile?.full_name}
        streakDays={stats.streak}
        experienceLevel={profile?.experience_level}
      />

      {/* Stats Row */}
      <StatsGrid stats={stats} />

      {/* Tus Cursos + Activity */}
      <div style={{ display: "flex", gap: "24px", marginBottom: "48px" }}>
        {/* Courses Column */}
        <div style={{ flex: 2, minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "12px",
            }}>
            <h3
              style={{
                fontSize: "16px",
                fontWeight: 700,
                color: "var(--text)",
                letterSpacing: "-.02em",
              }}>
              {t("dashboard.progress.title")}
            </h3>
            <span
              style={{
                fontSize: "11px",
                color: "var(--text3)",
                fontFamily:
                  "var(--font-jetbrains, 'JetBrains Mono'), monospace",
              }}>
              {t("dashboard.progress.activePaths", {
                count: involvedPaths.length,
              })}
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "12px",
            }}>
            {involvedPaths.length > 0 ? (
              involvedPaths.map((path) => {
                const pathTopics: any[] = [];
                path.phases.forEach((p) =>
                  p.modules.forEach((m) => pathTopics.push(...m.topics)),
                );
                const completedInPath = pathTopics.filter((t) =>
                  completedTopicIds.has(t.id),
                ).length;

                // Safely map path ID to translation keys
                const transKey = path.id.replace(/-/g, "") as any;
                const pathTitle = t(`dashboard.paths.${transKey}.title` as any);
                const pathSubtitle = t(
                  `dashboard.paths.${transKey}.subtitle` as any,
                );

                return (
                  <PathProgressCard
                    key={path.id}
                    id={path.id}
                    title={pathTitle}
                    subtitle={pathSubtitle}
                    color={path.color}
                    percentage={Math.round(
                      (completedInPath / pathTopics.length) * 100,
                    )}
                    status={
                      completedInPath === pathTopics.length
                        ? "completed"
                        : "in_progress"
                    }
                    locale={locale}
                  />
                );
              })
            ) : (
              <div
                style={{
                  gridColumn: "1 / -1",
                  padding: "32px",
                  background: "var(--bg2)",
                  border: "1px dashed var(--border)",
                  borderRadius: "10px",
                  textAlign: "center",
                }}>
                <p
                  style={{
                    color: "var(--text2)",
                    fontSize: "13px",
                    marginBottom: "8px",
                  }}>
                  {t("dashboard.progress.exploreMore")}
                </p>
                <p style={{ fontSize: "12px", color: "var(--text3)" }}>
                  {t("dashboard.progress.exploreSubtitle")}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Activity Sidebar */}
        <div style={{ flex: 1, minWidth: "240px" }}>
          <RecentActivity
            activities={
              completedTopicsData?.slice(0, 10).map((t) => ({
                topicId: t.topic_id,
                completedAt: t.completed_at,
              })) || []
            }
            locale={locale}
          />
        </div>
      </div>

      {/* Explore Paths */}
      <div
        style={{
          paddingTop: "24px",
          borderTop: "1px solid var(--border)",
        }}>
        <h3
          style={{
            fontSize: "16px",
            fontWeight: 700,
            color: "var(--text)",
            letterSpacing: "-.02em",
            marginBottom: "16px",
          }}>
          {t("nav.paths")}
        </h3>
        <PathSelector />
      </div>
    </div>
  );
}
