import type {
  ChoiceKey,
  ExamBestRecord,
  ExamGradingResult,
  WrongBankEntry,
} from '../types/exam';

export const WRONG_BANK_KEY = 'dstt_wrong_bank_v1';
export const EXAM_BEST_KEY = 'dstt_exam_best_v1';
export const THEORY_QUIZ_KEY = 'dstt_theory_quiz_v1';
export const LANGUAGE_MODE_KEY = 'dstt_lang_mode_v1';
export const EXAM_PRACTICE_KEY = 'dstt_exam_practice_v1';
export const COMPUTATION_KEY = 'dstt_computation_v1';
export const THEME_MODE_KEY = 'dstt_theme_mode_v1';

export type TheoryQuizChoiceKey = 'A' | 'B' | 'C' | 'D';
export type LanguageMode = 'vi' | 'bilingual' | 'en';
export type ThemeMode = 'light' | 'dark';

function safeGetStorage(): Storage | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

export function loadWrongBank(): WrongBankEntry[] {
  const storage = safeGetStorage();
  if (!storage) return [];
  try {
    const raw = storage.getItem(WRONG_BANK_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is WrongBankEntry =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.questionId === 'string' &&
        typeof item.examId === 'string' &&
        (item.reason === 'wrong' || item.reason === 'blank')
    );
  } catch {
    return [];
  }
}

export function saveWrongBank(entries: WrongBankEntry[]): void {
  const storage = safeGetStorage();
  if (!storage) return;
  try {
    storage.setItem(WRONG_BANK_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors
  }
}

export function syncWrongBankFromGrading(
  examId: string,
  result: ExamGradingResult
): WrongBankEntry[] {
  const existing = loadWrongBank();
  const map = new Map<string, WrongBankEntry>();
  for (const entry of existing) {
    map.set(entry.questionId, entry);
  }

  const now = Date.now();
  for (const detail of result.details) {
    if (detail.status === 'correct') {
      map.delete(detail.questionId);
    } else {
      map.set(detail.questionId, {
        questionId: detail.questionId,
        examId,
        reason: detail.status,
        lastSelected: detail.selected,
        updatedAt: now,
      });
    }
  }

  const updated = Array.from(map.values()).sort((a, b) => a.updatedAt - b.updatedAt);
  saveWrongBank(updated);
  return updated;
}

export function removeFromWrongBank(questionId: string): WrongBankEntry[] {
  const existing = loadWrongBank();
  const updated = existing.filter((entry) => entry.questionId !== questionId);
  saveWrongBank(updated);
  return updated;
}

export function loadExamBests(): Record<string, ExamBestRecord> {
  const storage = safeGetStorage();
  if (!storage) return {};
  try {
    const raw = storage.getItem(EXAM_BEST_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return {};
    }
    return parsed as Record<string, ExamBestRecord>;
  } catch {
    return {};
  }
}

export function saveExamBest(
  examId: string,
  score: number
): Record<string, ExamBestRecord> {
  const current = loadExamBests();
  const prev = current[examId];
  const updated: Record<string, ExamBestRecord> = {
    ...current,
    [examId]: {
      examId,
      lastScore: score,
      bestScore: prev ? Math.max(prev.bestScore, score) : score,
      lastAttemptAt: Date.now(),
    },
  };
  const storage = safeGetStorage();
  if (storage) {
    try {
      storage.setItem(EXAM_BEST_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  }
  return updated;
}

function isTheoryQuizChoiceKey(value: unknown): value is TheoryQuizChoiceKey {
  return value === 'A' || value === 'B' || value === 'C' || value === 'D';
}

export function loadTheoryQuizAnswers(): Record<string, TheoryQuizChoiceKey> {
  const storage = safeGetStorage();
  if (!storage) return {};
  try {
    const raw = storage.getItem(THEORY_QUIZ_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return {};
    }
    const result: Record<string, TheoryQuizChoiceKey> = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (typeof key === 'string' && isTheoryQuizChoiceKey(val)) {
        result[key] = val;
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function saveTheoryQuizAnswers(
  answers: Record<string, TheoryQuizChoiceKey>
): void {
  const storage = safeGetStorage();
  if (!storage) return;
  try {
    storage.setItem(THEORY_QUIZ_KEY, JSON.stringify(answers));
  } catch {
    // Ignore storage quota errors
  }
}

export function upsertWrongBankEntry(
  examId: string,
  questionId: string,
  selected: ChoiceKey
): WrongBankEntry[] {
  const existing = loadWrongBank();
  const map = new Map<string, WrongBankEntry>();
  for (const entry of existing) {
    map.set(entry.questionId, entry);
  }
  map.set(questionId, {
    questionId,
    examId,
    reason: 'wrong',
    lastSelected: selected,
    updatedAt: Date.now(),
  });
  const updated = Array.from(map.values()).sort((a, b) => a.updatedAt - b.updatedAt);
  saveWrongBank(updated);
  return updated;
}

export function loadLanguageMode(): LanguageMode {
  const storage = safeGetStorage();
  if (!storage) return 'vi';
  try {
    const raw = storage.getItem(LANGUAGE_MODE_KEY);
    if (raw === 'vi' || raw === 'bilingual' || raw === 'en') {
      return raw;
    }
    return 'vi';
  } catch {
    return 'vi';
  }
}

export function saveLanguageMode(mode: LanguageMode): void {
  const storage = safeGetStorage();
  if (!storage) return;
  try {
    storage.setItem(LANGUAGE_MODE_KEY, mode);
  } catch {
    // Ignore storage quota errors
  }
}

function isChoiceKey(value: unknown): value is ChoiceKey {
  return (
    value === 'A' ||
    value === 'B' ||
    value === 'C' ||
    value === 'D' ||
    value === 'E'
  );
}

export function loadExamPracticeMap(): Record<string, Record<string, ChoiceKey>> {
  const storage = safeGetStorage();
  if (!storage) return {};
  try {
    const raw = storage.getItem(EXAM_PRACTICE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return {};
    }
    const result: Record<string, Record<string, ChoiceKey>> = {};
    for (const [examId, mapVal] of Object.entries(parsed)) {
      if (typeof mapVal !== 'object' || mapVal === null || Array.isArray(mapVal)) {
        continue;
      }
      const examAnswers: Record<string, ChoiceKey> = {};
      for (const [qId, choice] of Object.entries(mapVal)) {
        if (typeof qId === 'string' && isChoiceKey(choice)) {
          examAnswers[qId] = choice;
        }
      }
      result[examId] = examAnswers;
    }
    return result;
  } catch {
    return {};
  }
}

export function loadExamPractice(examId: string): Record<string, ChoiceKey> {
  const all = loadExamPracticeMap();
  return all[examId] ?? {};
}

export function saveExamPractice(
  examId: string,
  answers: Record<string, ChoiceKey>
): Record<string, Record<string, ChoiceKey>> {
  const all = loadExamPracticeMap();
  const next = { ...all, [examId]: answers };
  const storage = safeGetStorage();
  if (storage) {
    try {
      storage.setItem(EXAM_PRACTICE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  return next;
}

export function loadComputationAnswers(): Record<string, TheoryQuizChoiceKey> {
  const storage = safeGetStorage();
  if (!storage) return {};
  try {
    const raw = storage.getItem(COMPUTATION_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return {};
    }
    const result: Record<string, TheoryQuizChoiceKey> = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (typeof key === 'string' && isTheoryQuizChoiceKey(val)) {
        result[key] = val;
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function saveComputationAnswers(
  answers: Record<string, TheoryQuizChoiceKey>
): void {
  const storage = safeGetStorage();
  if (!storage) return;
  try {
    storage.setItem(COMPUTATION_KEY, JSON.stringify(answers));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadThemeMode(): ThemeMode {
  const storage = safeGetStorage();
  if (storage) {
    try {
      const raw = storage.getItem(THEME_MODE_KEY);
      if (raw === 'light' || raw === 'dark') {
        return raw;
      }
    } catch {
      // Fall through to system preference
    }
  }
  try {
    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    ) {
      return 'dark';
    }
  } catch {
    // Ignore matchMedia errors
  }
  return 'light';
}

export function saveThemeMode(mode: ThemeMode): void {
  const storage = safeGetStorage();
  if (!storage) return;
  try {
    storage.setItem(THEME_MODE_KEY, mode);
  } catch {
    // Ignore storage quota errors
  }
}
