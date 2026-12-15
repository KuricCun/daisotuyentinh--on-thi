import { beforeEach, describe, expect, it } from 'vitest';
import katex from 'katex';
import { EXAMS } from '../../data/exams';
import {
  getExamMetaEn,
  getGroupEn,
  getQuestionEn,
} from '../../data/exams/translations_en';
import { COMPUTATION_CHAPTERS } from '../../data/computations';
import { THEORY_CHAPTERS } from '../../data/theory';
import { renderMathTextToHtml } from '../../components/MathText';
import { getExerciseFrequency, getTheoryQuizFrequency } from '../examFrequency';
import {
  buildExamRecommendations,
  getTopicRecommendationMeta,
} from '../recommendations';
import { gradeExam } from '../scoring';
import {
  COMPUTATION_KEY,
  EXAM_PRACTICE_KEY,
  LANGUAGE_MODE_KEY,
  THEORY_QUIZ_KEY,
  THEME_MODE_KEY,
  WRONG_BANK_KEY,
  loadComputationAnswers,
  loadExamPractice,
  loadLanguageMode,
  loadThemeMode,
  loadTheoryQuizAnswers,
  loadWrongBank,
  removeFromWrongBank,
  saveComputationAnswers,
  saveExamPractice,
  saveLanguageMode,
  saveThemeMode,
  saveTheoryQuizAnswers,
  syncWrongBankFromGrading,
  upsertWrongBankEntry,
} from '../storage';
import type { ChoiceKey, TopicId } from '../../types/exam';

function assertAllLatexValid(label: string, text: string | undefined): void {
  if (!text) return;
  // Extract $$...$$ first, then $...$
  let stripped = text.replace(/\$\$([\s\S]*?)\$\$/g, (_m, expr: string) => {
    katex.renderToString(expr.trim(), {
      displayMode: true,
      throwOnError: true,
      strict: 'ignore',
    });
    return ' ';
  });
  stripped = stripped.replace(/\$([^$\n]+?)\$/g, (_m, expr: string) => {
    katex.renderToString(expr.trim(), {
      displayMode: false,
      throwOnError: true,
      strict: 'ignore',
    });
    return ' ';
  });
  if (stripped.includes('$')) {
    throw new Error(`Unmatched '$' found in ${label}: ${text}`);
  }
}

function assertCleanFormatting(label: string, text: string | undefined): void {
  if (!text) return;
  assertAllLatexValid(label, text);
  if (/[\t\f\r\x08]/.test(text)) {
    throw new Error(`Control escape char (likely single backslash) in ${label}: ${text}`);
  }
  const stripped = text
    .replace(/\$\$([\s\S]*?)\$\$/g, ' ')
    .replace(/\$([^$\n]+?)\$/g, ' ');
  if (/[\^_\\]/.test(stripped)) {
    throw new Error(`Unwrapped math syntax outside $...$ in ${label}: ${stripped}`);
  }
}

describe('MT1007 Scoring Engine', () => {
  const sampleExam = EXAMS[0];

  it('awards 10.00 when all 22 questions are answered correctly', () => {
    const answers: Record<string, ChoiceKey> = {};
    for (const q of sampleExam.questions) {
      answers[q.id] = q.correctKey;
    }
    const res = gradeExam(sampleExam.id, sampleExam.questions, answers);
    expect(res.correctCount).toBe(22);
    expect(res.wrongCount).toBe(0);
    expect(res.blankCount).toBe(0);
    expect(res.finalScore).toBe(10);
  });

  it('deducts 1/5 point per wrong answer and clamps floor at 0.00', () => {
    const answers: Record<string, ChoiceKey> = {};
    for (const q of sampleExam.questions) {
      const wrongChoice = q.choices.find((c) => c.key !== q.correctKey)!;
      answers[q.id] = wrongChoice.key;
    }
    const res = gradeExam(sampleExam.id, sampleExam.questions, answers);
    expect(res.correctCount).toBe(0);
    expect(res.wrongCount).toBe(22);
    expect(res.rawScore).toBeCloseTo(-2, 5);
    expect(res.finalScore).toBe(0);
  });

  it('computes exact mixed score (15 correct, 5 wrong, 2 blank -> 6.36)', () => {
    const answers: Record<string, ChoiceKey | undefined> = {};
    sampleExam.questions.forEach((q, idx) => {
      if (idx < 15) {
        answers[q.id] = q.correctKey;
      } else if (idx < 20) {
        answers[q.id] = q.choices.find((c) => c.key !== q.correctKey)!.key;
      } else {
        answers[q.id] = undefined;
      }
    });
    const res = gradeExam(sampleExam.id, sampleExam.questions, answers);
    expect(res.correctCount).toBe(15);
    expect(res.wrongCount).toBe(5);
    expect(res.blankCount).toBe(2);
    expect(res.finalScore).toBe(6.36);
  });

  it('gives 0.00 for all blank answers', () => {
    const res = gradeExam(sampleExam.id, sampleExam.questions, {});
    expect(res.blankCount).toBe(22);
    expect(res.finalScore).toBe(0);
  });
});

describe('Exam Bank & Theory Data Integrity + KaTeX Validation', () => {
  it('contains 5 complete exams with 22 questions each (110 total)', () => {
    expect(EXAMS).toHaveLength(5);
    for (const exam of EXAMS) {
      expect(exam.questions).toHaveLength(22);
      const groupIds = new Set(exam.groups.map((g) => g.id));
      exam.questions.forEach((q, idx) => {
        expect(q.number).toBe(idx + 1);
        expect(q.choices).toHaveLength(exam.choiceCount);
        expect(q.choices.some((c) => c.key === q.correctKey)).toBe(true);
        if (q.groupId) {
          expect(groupIds.has(q.groupId)).toBe(true);
        }
      });
    }
  });

  it('parses every LaTeX expression in all 5 exams cleanly in KaTeX', () => {
    for (const exam of EXAMS) {
      for (const grp of exam.groups) {
        assertAllLatexValid(`${exam.id}/${grp.id}`, grp.sharedStem);
      }
      for (const q of exam.questions) {
        assertAllLatexValid(`${q.id}/prompt`, q.prompt);
        assertAllLatexValid(`${q.id}/explanation`, q.explanation);
        for (const c of q.choices) {
          assertAllLatexValid(`${q.id}/${c.key}`, c.content);
        }
      }
    }
  });

  it('covers 6 chapters in theory (90 quizzes total) and parses VI + EN LaTeX cleanly in KaTeX', () => {
    expect(THEORY_CHAPTERS).toHaveLength(6);
    let totalQuizzes = 0;
    for (const ch of THEORY_CHAPTERS) {
      expect(ch.cards.length).toBeGreaterThanOrEqual(4);
      expect(ch.quizzes).toHaveLength(15);
      totalQuizzes += ch.quizzes.length;
      assertCleanFormatting(`${ch.id}/title`, ch.title);
      assertCleanFormatting(`${ch.id}/titleEn`, ch.titleEn);
      assertCleanFormatting(`${ch.id}/subtitle`, ch.subtitle);
      assertCleanFormatting(`${ch.id}/subtitleEn`, ch.subtitleEn);
      for (const card of ch.cards) {
        assertCleanFormatting(`${card.id}/title`, card.title);
        assertCleanFormatting(`${card.id}/titleEn`, card.titleEn);
        assertCleanFormatting(`${card.id}/body`, card.body);
        assertCleanFormatting(`${card.id}/bodyEn`, card.bodyEn);
        assertAllLatexValid(`${card.id}/formula`, card.formula);
        assertAllLatexValid(`${card.id}/formulaEn`, card.formulaEn);
        assertCleanFormatting(`${card.id}/trapNote`, card.trapNote);
        assertCleanFormatting(`${card.id}/trapNoteEn`, card.trapNoteEn);
      }
      for (const quiz of ch.quizzes) {
        expect(quiz.choices).toHaveLength(4);
        expect(quiz.choices.some((c) => c.key === quiz.correctKey)).toBe(true);
        assertAllLatexValid(`${quiz.id}/prompt`, quiz.prompt);
        assertAllLatexValid(`${quiz.id}/promptEn`, quiz.promptEn);
        assertAllLatexValid(`${quiz.id}/explanation`, quiz.explanation);
        assertAllLatexValid(`${quiz.id}/explanationEn`, quiz.explanationEn);
        for (const c of quiz.choices) {
          assertAllLatexValid(`${quiz.id}/${c.key}`, c.content);
          assertAllLatexValid(`${quiz.id}/${c.key}-en`, c.contentEn);
        }
      }
    }
    expect(totalQuizzes).toBe(90);
  });

  it('provides complete English translations and valid KaTeX for all 5 exams, groups, and 110 questions', () => {
    const hasVietnameseLetters = /[À-ỹ]/;
    for (const exam of EXAMS) {
      expect(getExamMetaEn(exam.id)).toBeDefined();
      for (const grp of exam.groups) {
        const grpEn = getGroupEn(grp.id);
        expect(grpEn).toBeDefined();
        assertAllLatexValid(`${grp.id}/en`, grpEn?.sharedStem);
      }
      for (const q of exam.questions) {
        const qEn = getQuestionEn(q.id);
        expect(qEn).toBeDefined();
        expect(qEn?.prompt.length).toBeGreaterThan(0);
        expect(qEn?.explanation.length).toBeGreaterThan(0);
        assertAllLatexValid(`${q.id}/promptEn`, qEn?.prompt);
        assertAllLatexValid(`${q.id}/explanationEn`, qEn?.explanation);
        for (const c of q.choices) {
          if (hasVietnameseLetters.test(c.content)) {
            expect(qEn?.choices?.[c.key]).toBeDefined();
          }
          assertAllLatexValid(`${q.id}/${c.key}-en`, qEn?.choices?.[c.key]);
        }
      }
    }
  });

  it('covers 6 chapters in computation drills (269 exercises total, HK261 aligned) with unique IDs, circuit diagrams, and valid VI + EN KaTeX', () => {
    expect(COMPUTATION_CHAPTERS).toHaveLength(6);
    expect(COMPUTATION_CHAPTERS.map((c) => c.exercises.length)).toEqual([
      100, 40, 55, 23, 28, 23,
    ]);
    const seenIds = new Set<string>();
    const seenCircuits = new Set<string>();
    let totalDrills = 0;
    for (const ch of COMPUTATION_CHAPTERS) {
      totalDrills += ch.exercises.length;
      assertCleanFormatting(`${ch.id}/title`, ch.title);
      assertCleanFormatting(`${ch.id}/titleEn`, ch.titleEn);
      assertCleanFormatting(`${ch.id}/subtitle`, ch.subtitle);
      assertCleanFormatting(`${ch.id}/subtitleEn`, ch.subtitleEn);
      for (const ex of ch.exercises) {
        expect(seenIds.has(ex.id)).toBe(false);
        seenIds.add(ex.id);
        if (ex.circuitId) {
          seenCircuits.add(ex.circuitId);
        }
        expect(ex.choices).toHaveLength(4);
        expect(ex.choices.some((c) => c.key === ex.correctKey)).toBe(true);
        assertCleanFormatting(`${ex.id}/methodTag`, ex.methodTag);
        assertCleanFormatting(`${ex.id}/methodTagEn`, ex.methodTagEn);
        assertCleanFormatting(`${ex.id}/prompt`, ex.prompt);
        assertCleanFormatting(`${ex.id}/promptEn`, ex.promptEn);
        assertCleanFormatting(`${ex.id}/hint`, ex.hint);
        assertCleanFormatting(`${ex.id}/hintEn`, ex.hintEn);
        assertCleanFormatting(`${ex.id}/solution`, ex.solution);
        assertCleanFormatting(`${ex.id}/solutionEn`, ex.solutionEn);
        for (const c of ex.choices) {
          assertCleanFormatting(`${ex.id}/${c.key}`, c.content);
          assertCleanFormatting(`${ex.id}/${c.key}-en`, c.contentEn);
        }
      }
    }
    expect(totalDrills).toBe(269);
    expect(Array.from(seenCircuits).sort()).toEqual([
      'cd5-q24',
      'cd5-q25',
      'cd5-q26',
      'cd5-q27',
    ]);
  });

  it('excludes HK261 reduced items and counts high-frequency (>50%) quizzes and exercises accurately', () => {
    const reducedIds = [
      'comp-eu-4',
      'comp-eu-5',
      'cd9-q09',
      'cd9-q10',
      'cd9-q11',
      'cd9-q12',
      'cd9-q20',
      'cd9-q24',
      'cd9-q27',
      'cd10-q01',
      'cd10-q02',
      'cd10-q03',
      'cd10-q09',
      'cd10-q13',
      'cd10-q19',
      'cd10-q22',
    ];
    const allIds = new Set(
      COMPUTATION_CHAPTERS.flatMap((c) => c.exercises.map((ex) => ex.id))
    );
    for (const rid of reducedIds) {
      expect(allIds.has(rid)).toBe(false);
    }

    const highFreqQuizCount = THEORY_CHAPTERS.reduce(
      (acc, ch) =>
        acc +
        ch.quizzes.filter((q) => getTheoryQuizFrequency(ch.id, q.id).isHighFreq).length,
      0
    );
    expect(highFreqQuizCount).toBe(72);

    const highFreqExerciseCount = COMPUTATION_CHAPTERS.reduce(
      (acc, ch) =>
        acc + ch.exercises.filter((ex) => getExerciseFrequency(ex).isHighFreq).length,
      0
    );
    expect(highFreqExerciseCount).toBe(156);
  });

  it('renders inline LaTeX titles cleanly via renderMathTextToHtml without leaving raw $', () => {
    const html = renderMathTextToHtml(
      'Tọa độ $[x]_E$ & Ma trận chuyển cơ sở $P_{F \\leftarrow E}$'
    );
    expect(html).toContain('class="katex"');
    expect(html).toContain('class="katex-html"');
    expect(html).toContain('←');
    expect(html).not.toContain('$');
  });
});

describe('Wrong Bank Storage Synchronization', () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    const memoryStorage: Storage = {
      get length() {
        return store.size;
      },
      clear: () => store.clear(),
      getItem: (key: string) => store.get(key) ?? null,
      key: (index: number) => Array.from(store.keys())[index] ?? null,
      removeItem: (key: string) => {
        store.delete(key);
      },
      setItem: (key: string, value: string) => {
        store.set(key, String(value));
      },
    };
    Object.defineProperty(window, 'localStorage', {
      value: memoryStorage,
      configurable: true,
      writable: true,
    });
  });

  it('saves wrong and blank questions, removes on retry correct or explicit mastery', () => {
    const exam = EXAMS[0];
    const answers1: Record<string, ChoiceKey | undefined> = {};
    // Q1 wrong, Q2 blank, Q3..Q22 correct
    answers1[exam.questions[0].id] = exam.questions[0].choices.find(
      (c) => c.key !== exam.questions[0].correctKey
    )!.key;
    answers1[exam.questions[1].id] = undefined;
    for (let i = 2; i < exam.questions.length; i++) {
      answers1[exam.questions[i].id] = exam.questions[i].correctKey;
    }

    const res1 = gradeExam(exam.id, exam.questions, answers1);
    const saved = syncWrongBankFromGrading(exam.id, res1);
    expect(saved).toHaveLength(2);
    expect(saved.map((e) => e.questionId)).toEqual([
      exam.questions[0].id,
      exam.questions[1].id,
    ]);
    expect(saved[0].reason).toBe('wrong');
    expect(saved[1].reason).toBe('blank');
    expect(window.localStorage.getItem(WRONG_BANK_KEY)).not.toBeNull();

    // Master Q1 via WrongReview removal
    const afterMaster = removeFromWrongBank(exam.questions[0].id);
    expect(afterMaster).toHaveLength(1);
    expect(afterMaster[0].questionId).toBe(exam.questions[1].id);
    expect(loadWrongBank()).toHaveLength(1);

    // Retry exam and answer Q2 correctly -> Q2 removed automatically
    const answers2: Record<string, ChoiceKey> = {};
    for (const q of exam.questions) {
      answers2[q.id] = q.correctKey;
    }
    const res2 = gradeExam(exam.id, exam.questions, answers2);
    const afterExam2 = syncWrongBankFromGrading(exam.id, res2);
    expect(afterExam2).toHaveLength(0);
  });

  it('persists and resets theory quiz answers in localStorage', () => {
    expect(loadTheoryQuizAnswers()).toEqual({});

    saveTheoryQuizAnswers({ 'ms-q1': 'B', 'app-q1': 'A' });
    expect(window.localStorage.getItem(THEORY_QUIZ_KEY)).not.toBeNull();
    expect(loadTheoryQuizAnswers()).toEqual({ 'ms-q1': 'B', 'app-q1': 'A' });

    // Ignores invalid entries written manually to storage
    window.localStorage.setItem(
      THEORY_QUIZ_KEY,
      JSON.stringify({ 'ms-q1': 'C', bad: 'Z', num: 123 })
    );
    expect(loadTheoryQuizAnswers()).toEqual({ 'ms-q1': 'C' });

    // Clearing chapter entry removes only that entry
    saveTheoryQuizAnswers({ 'app-q1': 'A' });
    expect(loadTheoryQuizAnswers()).toEqual({ 'app-q1': 'A' });
  });

  it('persists language mode, exam practice answers, computation drills, and practice mistakes', () => {
    expect(loadLanguageMode()).toBe('vi');
    saveLanguageMode('bilingual');
    expect(window.localStorage.getItem(LANGUAGE_MODE_KEY)).toBe('bilingual');
    expect(loadLanguageMode()).toBe('bilingual');

    saveExamPractice('hk241-1111', { 'hk241-1111-q01': 'C', 'hk241-1111-q02': 'A' });
    expect(window.localStorage.getItem(EXAM_PRACTICE_KEY)).not.toBeNull();
    expect(loadExamPractice('hk241-1111')).toEqual({
      'hk241-1111-q01': 'C',
      'hk241-1111-q02': 'A',
    });

    saveComputationAnswers({ 'comp-ms-1': 'B', 'comp-ed-5': 'B' });
    expect(window.localStorage.getItem(COMPUTATION_KEY)).not.toBeNull();
    expect(loadComputationAnswers()).toEqual({ 'comp-ms-1': 'B', 'comp-ed-5': 'B' });

    const updated = upsertWrongBankEntry('hk241-1111', 'hk241-1111-q02', 'A');
    expect(updated).toHaveLength(1);
    expect(updated[0].reason).toBe('wrong');
    expect(updated[0].lastSelected).toBe('A');
  });

  it('persists light and dark theme mode in localStorage', () => {
    expect(loadThemeMode()).toBe('light');

    saveThemeMode('dark');
    expect(window.localStorage.getItem(THEME_MODE_KEY)).toBe('dark');
    expect(loadThemeMode()).toBe('dark');

    saveThemeMode('light');
    expect(window.localStorage.getItem(THEME_MODE_KEY)).toBe('light');
    expect(loadThemeMode()).toBe('light');

    // Ignores invalid stored values and falls back cleanly
    window.localStorage.setItem(THEME_MODE_KEY, 'sepia');
    expect(loadThemeMode()).toBe('light');
  });
});

describe('Study Recommendations Engine', () => {
  const sampleExam = EXAMS[0];

  it('returns empty array when all 22 questions are answered correctly', () => {
    const answers: Record<string, ChoiceKey> = {};
    for (const q of sampleExam.questions) {
      answers[q.id] = q.correctKey;
    }
    const result = gradeExam(sampleExam.id, sampleExam.questions, answers);
    expect(buildExamRecommendations(sampleExam, result)).toEqual([]);
  });

  it('aggregates wrong and blank questions, sorts by missedCount desc then wrongCount desc, and includes counts', () => {
    const answers: Record<string, ChoiceKey | undefined> = {};
    for (const q of sampleExam.questions) {
      answers[q.id] = q.correctKey;
    }

    const wrongNums = new Set([6, 8, 13, 17]);
    const blankNums = new Set([1, 5, 20, 22]);

    for (const q of sampleExam.questions) {
      if (wrongNums.has(q.number)) {
        answers[q.id] = q.choices.find((c) => c.key !== q.correctKey)!.key;
      } else if (blankNums.has(q.number)) {
        answers[q.id] = undefined;
      }
    }

    const result = gradeExam(sampleExam.id, sampleExam.questions, answers);
    const recs = buildExamRecommendations(sampleExam, result);

    expect(recs.map((r) => r.topicId)).toEqual([
      'linear-map',
      'eigen-diag',
      'euclidean',
      'applications',
    ]);

    const theoryMap = new Map(THEORY_CHAPTERS.map((c) => [c.id, c]));
    const compMap = new Map(COMPUTATION_CHAPTERS.map((c) => [c.id, c]));

    expect(recs[0]).toMatchObject({
      topicId: 'linear-map',
      totalInExam: 8,
      correctCount: 5,
      wrongCount: 2,
      blankCount: 1,
      missedCount: 3,
      missedQuestionNumbers: [6, 8, 22],
      quizCount: theoryMap.get('linear-map')!.quizzes.length,
      exerciseCount: compMap.get('linear-map')!.exercises.length,
    });

    expect(recs[1]).toMatchObject({
      topicId: 'eigen-diag',
      totalInExam: 6,
      correctCount: 4,
      wrongCount: 1,
      blankCount: 1,
      missedCount: 2,
      missedQuestionNumbers: [13, 20],
      quizCount: theoryMap.get('eigen-diag')!.quizzes.length,
      exerciseCount: compMap.get('eigen-diag')!.exercises.length,
    });

    expect(recs[2]).toMatchObject({
      topicId: 'euclidean',
      totalInExam: 4,
      correctCount: 2,
      wrongCount: 0,
      blankCount: 2,
      missedCount: 2,
      missedQuestionNumbers: [1, 5],
      quizCount: theoryMap.get('euclidean')!.quizzes.length,
      exerciseCount: compMap.get('euclidean')!.exercises.length,
    });

    expect(recs[3]).toMatchObject({
      topicId: 'applications',
      totalInExam: 3,
      correctCount: 2,
      wrongCount: 1,
      blankCount: 0,
      missedCount: 1,
      missedQuestionNumbers: [17],
      quizCount: theoryMap.get('applications')!.quizzes.length,
      exerciseCount: compMap.get('applications')!.exercises.length,
    });
  });

  it('breaks exact missedCount and wrongCount ties using THEORY_CHAPTERS order', () => {
    const answers: Record<string, ChoiceKey | undefined> = {};
    for (const q of sampleExam.questions) {
      answers[q.id] = q.correctKey;
    }
    // 1 wrong in euclidean (Q1) and 1 wrong in applications (Q17)
    const q1 = sampleExam.questions.find((q) => q.number === 1)!;
    const q17 = sampleExam.questions.find((q) => q.number === 17)!;
    answers[q1.id] = q1.choices.find((c) => c.key !== q1.correctKey)!.key;
    answers[q17.id] = q17.choices.find((c) => c.key !== q17.correctKey)!.key;

    const result = gradeExam(sampleExam.id, sampleExam.questions, answers);
    const recs = buildExamRecommendations(sampleExam, result);

    const expectedOrder = THEORY_CHAPTERS.filter(
      (c) => c.id === 'euclidean' || c.id === 'applications'
    ).map((c) => c.id);
    expect(recs.map((r) => r.topicId)).toEqual(expectedOrder);
  });

  it('returns accurate metadata for all 6 TopicId values', () => {
    const allTopics: TopicId[] = [
      'matrix-system',
      'applications',
      'vector-subspace',
      'euclidean',
      'linear-map',
      'eigen-diag',
    ];
    for (const topicId of allTopics) {
      const theory = THEORY_CHAPTERS.find((c) => c.id === topicId)!;
      const comp = COMPUTATION_CHAPTERS.find((c) => c.id === topicId)!;
      const meta = getTopicRecommendationMeta(topicId);

      expect(meta).toEqual({
        topicId,
        title: theory.title,
        titleEn: theory.titleEn,
        quizCount: theory.quizzes.length,
        exerciseCount: comp.exercises.length,
      });
      expect(meta.title.length).toBeGreaterThan(0);
      expect(meta.titleEn.length).toBeGreaterThan(0);
      expect(meta.quizCount).toBe(15);
      expect(meta.exerciseCount).toBeGreaterThan(0);
    }
  });
});
