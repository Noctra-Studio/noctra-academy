export type ResourceType = 'video' | 'article' | 'course' | 'tool' | 'book';
export type PathId = 'web' | 'python-linux' | 'ai-engineering' | 'english-dev';
export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export interface Resource {
  type: ResourceType;
  label: string;
  url: string;
  free: boolean;
  language: 'es' | 'en' | 'both';
}

export interface Topic {
  id: string;
  title: string;
  explanation: string;
  analogy?: string;
  resources: Resource[];
  miniproject: string;
  milestone?: string;
  difficulty: DifficultyLevel;
}

export interface Module {
  id: string;
  title: string;
  weeks: string;
  overview: string;
  topics: Topic[];
}

export interface Phase {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  weeks: string;
  accent: string;
  emoji: string;
  tagline: string;
  salary: string | null;
  freelance: string | null;
  description: string;
  paths: PathId[];
  modules: Module[];
  difficulty: DifficultyLevel;
}

export interface LearningPath {
  id: PathId;
  emoji: string;
  title: string;
  subtitle: string;
  color: string;
  description: string;
  phases: Phase[];
  totalWeeks: number;
  targetAudience: string;
}

export interface UserTopicProgress {
  topicId: string;
  completed: boolean;
  completedAt?: string;
}

export interface UserPathProgress {
  pathId: PathId;
  completedTopics: number;
  totalTopics: number;
  percentage: number;
  lastActivity?: string;
}
