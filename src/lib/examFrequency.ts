import type { TopicId } from '../types/exam';
import type { ComputationExercise } from '../types/theory';

export type FrequencyTier = 'core-100' | 'trend-new' | 'trend-leslie' | 'foundation';

export interface FrequencyBadgeMeta {
  tier: FrequencyTier;
  isHighFreq: boolean;
  labelVi: string;
  labelEn: string;
  detailVi: string;
  detailEn: string;
  badgeClass: string;
}

const BADGE_CLASSES: Record<FrequencyTier, string> = {
  'core-100':
    'bg-rose-100 text-rose-800 ring-1 ring-rose-300/70 dark:bg-rose-950/70 dark:text-rose-200 dark:ring-rose-500/40',
  'trend-new':
    'bg-violet-100 text-violet-800 ring-1 ring-violet-300/70 dark:bg-violet-950/70 dark:text-violet-200 dark:ring-violet-500/40',
  'trend-leslie':
    'bg-emerald-100 text-emerald-800 ring-1 ring-emerald-300/70 dark:bg-emerald-950/70 dark:text-emerald-200 dark:ring-emerald-500/40',
  foundation:
    'bg-slate-100 text-slate-600 ring-1 ring-slate-300/70 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-600/60',
};

export const CHAPTER_FREQUENCY: Record<TopicId, FrequencyBadgeMeta> = {
  euclidean: {
    tier: 'core-100',
    isHighFreq: true,
    labelVi: 'Ra thi 100%',
    labelEn: '100% Exam Core',
    detailVi: '5/5 đề gần nhất',
    detailEn: '5/5 recent exams',
    badgeClass: BADGE_CLASSES['core-100'],
  },
  'linear-map': {
    tier: 'core-100',
    isHighFreq: true,
    labelVi: 'Ra thi 100%',
    labelEn: '100% Exam Core',
    detailVi: '5/5 đề gần nhất',
    detailEn: '5/5 recent exams',
    badgeClass: BADGE_CLASSES['core-100'],
  },
  'eigen-diag': {
    tier: 'core-100',
    isHighFreq: true,
    labelVi: 'Ra thi 100%',
    labelEn: '100% Exam Core',
    detailVi: '5/5 đề gần nhất',
    detailEn: '5/5 recent exams',
    badgeClass: BADGE_CLASSES['core-100'],
  },
  'vector-subspace': {
    tier: 'trend-new',
    isHighFreq: true,
    labelVi: 'Đề mới 251–253',
    labelEn: 'New Exams 251–253',
    detailVi: '100% ở 3 đề mới',
    detailEn: '100% in last 3 exams',
    badgeClass: BADGE_CLASSES['trend-new'],
  },
  applications: {
    tier: 'core-100',
    isHighFreq: true,
    labelVi: 'Ra thi 100%',
    labelEn: '100% Exam Core',
    detailVi: 'Markov & Leslie (5/5 đề)',
    detailEn: 'Markov & Leslie (5/5 exams)',
    badgeClass: BADGE_CLASSES['core-100'],
  },
  'matrix-system': {
    tier: 'foundation',
    isHighFreq: false,
    labelVi: 'Kiến thức nền',
    labelEn: 'Foundation',
    detailVi: 'Ít ra trực tiếp ở CK',
    detailEn: 'Low direct final freq',
    badgeClass: BADGE_CLASSES.foundation,
  },
};

const LESLIE_META: FrequencyBadgeMeta = {
  tier: 'trend-leslie',
  isHighFreq: true,
  labelVi: 'Đề mới 252–253',
  labelEn: 'New Exams 252–253',
  detailVi: 'Xu hướng 2 đề mới nhất',
  detailEn: '100% in newest 2 exams',
  badgeClass: BADGE_CLASSES['trend-leslie'],
};

const MARKOV_META: FrequencyBadgeMeta = {
  tier: 'core-100',
  isHighFreq: true,
  labelVi: 'Ra thi 100%',
  labelEn: '100% Exam Core',
  detailVi: 'Markov 3/5 đề + kết hợp Chéo hóa',
  detailEn: 'Markov in 3/5 exams + Eigen',
  badgeClass: BADGE_CLASSES['core-100'],
};

const FOUNDATION_META: FrequencyBadgeMeta = CHAPTER_FREQUENCY['matrix-system'];

const LOW_FREQ_APP_QUIZ_IDS = new Set(['app-q6', 'app-q7', 'app-q13']);
const LESLIE_APP_QUIZ_IDS = new Set(['app-q3', 'app-q4', 'app-q5', 'app-q9', 'app-q14']);
const LOW_FREQ_APP_CARD_IDS = new Set(['app-card-4']);

export function getTheoryCardFrequency(
  chapterId: TopicId,
  cardId: string
): FrequencyBadgeMeta {
  if (chapterId === 'applications') {
    if (LOW_FREQ_APP_CARD_IDS.has(cardId)) return FOUNDATION_META;
    if (cardId === 'app-card-3') return LESLIE_META;
    return MARKOV_META;
  }
  return CHAPTER_FREQUENCY[chapterId];
}

export function getTheoryQuizFrequency(
  chapterId: TopicId,
  quizId: string
): FrequencyBadgeMeta {
  if (chapterId === 'applications') {
    if (LOW_FREQ_APP_QUIZ_IDS.has(quizId)) return FOUNDATION_META;
    if (LESLIE_APP_QUIZ_IDS.has(quizId)) return LESLIE_META;
    return MARKOV_META;
  }
  return CHAPTER_FREQUENCY[chapterId];
}

export function getExerciseFrequency(ex: ComputationExercise): FrequencyBadgeMeta {
  if (ex.topic === 'applications') {
    if (ex.subTopic === 'markov') return MARKOV_META;
    if (ex.subTopic === 'leslie') return LESLIE_META;
    return FOUNDATION_META;
  }
  return CHAPTER_FREQUENCY[ex.topic];
}
