import { notFound, redirect } from "next/navigation";
import { getUser } from "@/lib/auth/getUser";
import { createClient } from "@/lib/supabase/server";
import { PATHS_MAP } from "@/data";
import ModuleCard from "@/components/learn/ModuleCard";
import TopicCard from "@/components/learn/TopicCard";
import { PathId, LearningPath, Phase, Module, Topic } from "@/data/types";

const COLOR_MAP: Record<string, string> = {
  web: "#38bdf8",
  "python-linux": "#facc15",
  "ai-engineering": "#e879f9",
  "english-dev": "#4ade80",
};

const ACCENT_MAP: Record<string, string> = {
  web: "#0ea5e9",
  "python-linux": "#eab308",
  "ai-engineering": "#d946ef",
  "english-dev": "#22c55e",
};

export default async function PhasePage({
  params,
}: {
  params: Promise<{ locale: string; path: string; phase: string }>;
}) {
  const { locale, path: pathId, phase: phaseId } = await params;
  const user = await getUser();
  const supabase = await createClient();

  if (!user) redirect(`/${locale}/login`);

  const path = PATHS_MAP[pathId as PathId];
  if (!path) notFound();

  const phase = path.phases.find((p: any) => p.id === phaseId);
  if (!phase) notFound();

  const phaseColor = COLOR_MAP[pathId as any] || "#3b82f6";
  const phaseAccent = ACCENT_MAP[pathId as any] || "#3b82f6";

  // Fetch completed topics
  const { data: progressData } = await supabase
    .from("topic_progress")
    .select("topic_id")
    .eq("user_id", user.id)
    .eq("completed", true);

  const completedIds = new Set(progressData?.map((p: any) => p.topic_id) || []);

  return (
    <section
      style={
        {
          //@ts-ignore
          "--phase-color": phaseColor,
          //@ts-ignore
          "--phase-accent": phaseAccent,
          marginBottom: "56px",
        } as React.CSSProperties
      }>
      <div
        style={{
          display: "flex",
          gap: "16px",
          alignItems: "flex-start",
          marginBottom: "16px",
        }}>
        {/* Badge de fase */}
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: ".08em",
            color: "var(--phase-color)",
            background: `rgba(${parseInt(phaseColor.slice(1, 3), 16)}, ${parseInt(phaseColor.slice(3, 5), 16)}, ${parseInt(phaseColor.slice(5, 7), 16)}, 0.12)`,
            border: `1px solid rgba(${parseInt(phaseColor.slice(1, 3), 16)}, ${parseInt(phaseColor.slice(3, 5), 16)}, ${parseInt(phaseColor.slice(5, 7), 16)}, 0.3)`,
            borderRadius: "6px",
            padding: "4px 10px",
            whiteSpace: "nowrap",
            marginTop: "4px",
          }}>
          FASE {phaseId.toUpperCase()}
        </div>

        <div>
          <h2
            style={{
              fontSize: "22px",
              fontWeight: 700,
              color: "#e2e8f0",
              letterSpacing: "-.02em",
              marginBottom: "4px",
            }}>
            {phase.title}
          </h2>
          <p
            style={{
              fontSize: "11px",
              color: "#64748b",
              fontFamily: "'JetBrains Mono', monospace",
              marginBottom: "8px",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}>
            {phase.modules
              .map((m: any) => m.title.split(" ").slice(0, 2).join(" "))
              .join(" · ")}
          </p>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <span style={{ fontSize: "12px", color: "#64748b" }}>
              📅 Semanas 1–3
            </span>
          </div>
        </div>
      </div>

      {/* Descripción con borde izquierdo del color de la fase */}
      <p
        style={{
          fontSize: "13px",
          color: "#94a3b8",
          marginBottom: "24px",
          borderLeft: "2px solid var(--phase-color)",
          paddingLeft: "12px",
          lineHeight: 1.6,
        }}>
        {phase.description}
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {phase.modules.map((module: any, mIdx: number) => {
          const flatTopics = phase.modules.flatMap((m: any) => m.topics);
          return (
            <ModuleCard
              key={module.id}
              module={module}
              accentColor={phaseAccent}>
              {module.topics.map((topic: any) => {
                const globalIdx = flatTopics.findIndex(
                  (t: any) => t.id === topic.id,
                );
                const prevTopic =
                  globalIdx > 0
                    ? {
                        id: flatTopics[globalIdx - 1].id,
                        title: flatTopics[globalIdx - 1].title,
                      }
                    : undefined;
                const nextTopic =
                  globalIdx < flatTopics.length - 1
                    ? {
                        id: flatTopics[globalIdx + 1].id,
                        title: flatTopics[globalIdx + 1].title,
                      }
                    : undefined;

                if (pathId === "english-dev") {
                  const EnglishTopicViewer =
                    require("@/components/learn/english/EnglishTopicViewer").default;
                  return (
                    <div
                      key={topic.id}
                      className="mt-6 border border-[var(--color-border-2)] rounded-xl overflow-hidden shadow-sm">
                      <EnglishTopicViewer
                        topic={topic}
                        phase={phase}
                        pathId={pathId}
                        isCompleted={completedIds.has(topic.id)}
                        onToggleComplete={() => {}}
                        prevTopic={prevTopic}
                        nextTopic={nextTopic}
                        locale={locale}
                      />
                    </div>
                  );
                }

                return (
                  <TopicCard
                    key={topic.id}
                    topic={topic}
                    isCompleted={completedIds.has(topic.id)}
                    accentColor={phaseAccent}
                    locale={locale}
                  />
                );
              })}
            </ModuleCard>
          );
        })}
      </div>
    </section>
  );
}
