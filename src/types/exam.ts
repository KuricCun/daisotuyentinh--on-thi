export type ChoiceKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type TopicId =
  | 'matrix-system'
  | 'applications'
  | 'vector-subspace'
  | 'euclidean'
  | 'linear-map'
  | 'eigen-diag';

export interface QuestionChoice {
  key: ChoiceKey;
  content: string;
}

export interface QuestionGroup {
  id: string;
  label: string;
  sharedStem: string;
}

export interface ExamQuestion {
  id: string;
  number: number;
  groupId?: string;
  prompt: string;
  choices: QuestionChoice[];
  correctKey: ChoiceKey;
  explanation: string;
  topic: TopicId;
}

export interface Exam {
  id: string;
  title: string;
  semester: string;
  examDate: string;
  examCode: string;
  source: string;
  durationMinutes: number;
  totalQuestions: number;
  choiceCount: 4 | 5;
  groups: QuestionGroup[];
  questions: ExamQuestion[];
}

export interface QuestionGradeDetail {
  questionId: string;
  questionNumber: number;
  status: 'correct' | 'wrong' | 'blank';
  selected?: ChoiceKey;
  correctKey: ChoiceKey;
  delta: number;
}

export interface ExamGradingResult {
  examId: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  earnedPoints: number;
  deductedPoints: number;
  rawScore: number;
  finalScore: number;
  pointPerQuestion: number;
  penaltyPerWrong: number;
  details: QuestionGradeDetail[];
}

export interface WrongBankEntry {
  questionId: string;
  examId: string;
  reason: 'wrong' | 'blank';
  lastSelected?: ChoiceKey;
  updatedAt: number;
}

export interface ExamBestRecord {
  examId: string;
  lastScore: number;
  bestScore: number;
  lastAttemptAt: number;
}
