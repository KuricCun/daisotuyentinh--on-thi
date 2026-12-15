import type { TopicId } from './exam';

export interface TheoryCard {
  id: string;
  title: string;
  titleEn: string;
  kind: 'concept' | 'formula' | 'trap';
  body: string;
  bodyEn: string;
  formula?: string;
  formulaEn?: string;
  trapNote?: string;
  trapNoteEn?: string;
}

export interface TheoryQuizQuestion {
  id: string;
  prompt: string;
  promptEn: string;
  choices: { key: 'A' | 'B' | 'C' | 'D'; content: string; contentEn?: string }[];
  correctKey: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  explanationEn: string;
}

export interface TheoryChapter {
  id: TopicId;
  slideRef: string;
  slideRefEn: string;
  title: string;
  titleEn: string;
  subtitle: string;
  subtitleEn: string;
  cards: TheoryCard[];
  quizzes: TheoryQuizQuestion[];
}

export type CircuitDiagramId = 'cd5-q24' | 'cd5-q25' | 'cd5-q26' | 'cd5-q27';

export interface ComputationExercise {
  id: string;
  topic: TopicId;
  subTopic?: string;
  subTopicLabel?: string;
  subTopicLabelEn?: string;
  circuitId?: CircuitDiagramId;
  methodTag: string;
  methodTagEn: string;
  difficulty: 'basic' | 'medium' | 'advanced';
  prompt: string;
  promptEn: string;
  hint: string;
  hintEn: string;
  choices: { key: 'A' | 'B' | 'C' | 'D'; content: string; contentEn?: string }[];
  correctKey: 'A' | 'B' | 'C' | 'D';
  solution: string;
  solutionEn: string;
}

export interface ComputationChapter {
  id: TopicId;
  title: string;
  titleEn: string;
  subtitle: string;
  subtitleEn: string;
  exercises: ComputationExercise[];
}
