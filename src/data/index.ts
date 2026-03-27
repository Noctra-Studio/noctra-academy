import { webPath } from "./web";
import { pythonLinuxPath } from "./python-linux";
import { aiEngineeringPath } from "./ai-engineering";
import { englishDevPath } from "./english-dev";
import { LearningPath, PathId, Topic, Phase } from "./types";

export const ALL_PATHS: LearningPath[] = [
  webPath,
  pythonLinuxPath,
  aiEngineeringPath,
  englishDevPath
];

export const PATHS_MAP: Record<PathId, LearningPath> = {
  web: webPath,
  'python-linux': pythonLinuxPath,
  'ai-engineering': aiEngineeringPath,
  'english-dev': englishDevPath,
};

// Index all topics for fast lookup
export const ALL_TOPICS_MAP: Record<string, Topic> = ALL_PATHS.reduce((acc, path) => {
  path.phases.forEach(phase => {
    phase.modules.forEach(module => {
      module.topics.forEach(topic => {
        acc[topic.id] = topic;
      });
    });
  });
  return acc;
}, {} as Record<string, Topic>);

// Index all phases
export const ALL_PHASES_MAP: Record<string, Phase> = ALL_PATHS.reduce((acc, path) => {
  path.phases.forEach(phase => {
    acc[phase.id] = phase;
  });
  return acc;
}, {} as Record<string, Phase>);

export const TOTAL_TOPICS_COUNT = Object.keys(ALL_TOPICS_MAP).length;

export function getTopicsByPath(pathId: PathId): Topic[] {
  const path = PATHS_MAP[pathId];
  if (!path) return [];
  const topics: Topic[] = [];
  path.phases.forEach(phase => {
    phase.modules.forEach(module => {
      topics.push(...module.topics);
    });
  });
  return topics;
}

export function getPhaseById(phaseId: string): Phase | undefined {
  return ALL_PHASES_MAP[phaseId];
}

export function getTopicById(topicId: string): Topic | undefined {
  return ALL_TOPICS_MAP[topicId];
}
