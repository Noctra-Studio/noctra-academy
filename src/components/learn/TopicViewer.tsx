"use client";

import { Topic, Phase } from "@/data/types";
import TopicHeader from "./TopicHeader";
import ExplanationBlock from "./ExplanationBlock";
import AnalogyCard from "./AnalogyCard";
import ResourcePills from "./ResourcePills";
import MiniProjectCard from "./MiniProjectCard";
import MilestoneAlert from "./MilestoneAlert";
import TopicNavigation from "./TopicNavigation";

interface TopicViewerProps {
  topic: Topic;
  phase: Phase;
  pathId: string;
  isCompleted: boolean;
  onToggleComplete: () => void;
  prevTopic?: { id: string; title: string };
  nextTopic?: { id: string; title: string };
  locale: string;
}

export default function TopicViewer({
  topic,
  phase,
  pathId,
  isCompleted,
  onToggleComplete,
  prevTopic,
  nextTopic,
  locale,
}: TopicViewerProps) {
  // Find current module title
  const module = phase.modules.find((m) =>
    m.topics.some((t) => t.id === topic.id),
  );

  return (
    <div className="max-w-[720px] mx-auto py-10 px-4 md:px-0 animate-in fade-in duration-700">
      <TopicHeader
        title={topic.title}
        difficulty={topic.difficulty}
        pathId={pathId as any}
        phaseTitle={phase.title}
        moduleTitle={module?.title || ""}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        locale={locale}
      />

      <div className="space-y-4">
        <ExplanationBlock explanation={topic.explanation} />

        {topic.analogy && (
          <AnalogyCard analogy={topic.analogy} accentColor={phase.accent} />
        )}

        <ResourcePills resources={topic.resources} />

        <MiniProjectCard project={topic.miniproject} locale={locale} />

        {topic.milestone && (
          <MilestoneAlert message={topic.milestone} locale={locale} />
        )}
      </div>

      <TopicNavigation
        prevTopic={prevTopic}
        nextTopic={nextTopic}
        pathId={pathId}
        phaseId={phase.id}
        locale={locale}
      />
    </div>
  );
}
