"use client";

import { EnglishTopic } from "@/data/english-dev";
import { Phase } from "@/data/types";
import TopicHeader from "../TopicHeader";
import ExplanationBlock from "../ExplanationBlock";
import AnalogyCard from "../AnalogyCard";
import ResourcePills from "../ResourcePills";
import MiniProjectCard from "../MiniProjectCard";
import MilestoneAlert from "../MilestoneAlert";
import TopicNavigation from "../TopicNavigation";
import { VocabGrid } from "./VocabGrid";
import { CodeInContext } from "./CodeInContext";
import { FillInBlankExercise } from "./FillInBlankExercise";
import { CommonMistakes } from "./CommonMistakes";

interface EnglishTopicViewerProps {
  topic: EnglishTopic;
  phase: Phase;
  pathId: string;
  isCompleted: boolean;
  onToggleComplete: () => void;
  prevTopic?: { id: string; title: string };
  nextTopic?: { id: string; title: string };
  locale: string;
}

export default function EnglishTopicViewer({
  topic,
  phase,
  pathId,
  isCompleted,
  onToggleComplete,
  prevTopic,
  nextTopic,
  locale,
}: EnglishTopicViewerProps) {
  // Find current module title
  const module = phase.modules.find((m) =>
    m.topics.some((t) => t.id === topic.id),
  );

  const handleExerciseComplete = (score: number) => {
    // Optionally auto-complete or save score via API
    // console.log("Score saved:", score)
  };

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

      <div className="space-y-10 mt-8">
        {/* Core Explanation */}
        <div className="space-y-4">
          <ExplanationBlock explanation={topic.explanation} />
          {topic.analogy && (
            <AnalogyCard analogy={topic.analogy} accentColor={phase.accent} />
          )}
        </div>

        {/* Vocabulary Grid */}
        {topic.vocabulary && topic.vocabulary.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-[var(--color-text)]">
              Technical Vocabulary
            </h3>
            <VocabGrid words={topic.vocabulary} topicId={topic.id} />
          </div>
        )}

        {/* Code Scenarios */}
        {topic.exampleCode && (
          <div className="space-y-4">
            <CodeInContext
              code={topic.exampleCode}
              vocabulary={topic.vocabulary || []}
            />
          </div>
        )}

        {/* Interactive Exercises */}
        {topic.fillInBlanks && topic.fillInBlanks.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-[var(--color-text)]">
              Practice in Context
            </h3>
            <FillInBlankExercise
              exercises={topic.fillInBlanks}
              topicId={topic.id}
              onComplete={handleExerciseComplete}
            />
          </div>
        )}

        {/* Common Mistakes */}
        {topic.commonMistakes && topic.commonMistakes.length > 0 && (
          <CommonMistakes mistakes={topic.commonMistakes} />
        )}

        {/* Projects & Resources */}
        <div className="space-y-4 pt-4 border-t border-[var(--color-border-2)]">
          <ResourcePills resources={topic.resources} />

          <MiniProjectCard project={topic.miniproject} locale={locale} />

          {topic.milestone && (
            <MilestoneAlert message={topic.milestone} locale={locale} />
          )}
        </div>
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
