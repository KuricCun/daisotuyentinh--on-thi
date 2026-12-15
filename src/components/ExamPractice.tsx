import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { getExamMetaEn, getGroupEn, getQuestionEn } from '../data/exams/translations_en';
import { getChapterTheme } from '../lib/chapterTheme';
import { CHAPTER_FREQUENCY } from '../lib/examFrequency';
import { BilingualMathText, BilingualText, useLanguage } from '../lib/i18n';
import { getTopicRecommendationMeta } from '../lib/recommendations';
import { loadExamPractice, saveExamPractice } from '../lib/storage';
import type { ChoiceKey, Exam, ExamQuestion, QuestionGroup, TopicId } from '../types/exam';

interface TopicStudyStripProps {
  topicId: TopicId;
  onNavigateToTheory: (topicId: TopicId, subTab?: 'cards' | 'quiz') => void;
  onNavigateToComputation: (topicId: TopicId) => void;
}

export const TopicStudyStrip: React.FC<TopicStudyStripProps> = ({
  topicId,
  onNavigateToTheory,
  onNavigateToComputation,
}) => {
  const meta = getTopicRecommendationMeta(topicId);
  const theme = getChapterTheme(topicId);
  const freq = CHAPTER_FREQUENCY[topicId];

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-[#E6E1D8] bg-[#F3EFE8]/80 px-4 py-3 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700/80 dark:bg-slate-800/60">
      <div className="flex min-w-0 items-center gap-2.5">
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 shrink-0 rounded-full"
          style={{ backgroundColor: theme.accentHex }}
        />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold tracking-wide text-[#4B5568] uppercase dark:text-slate-400">
            <BilingualText
              inline
              vi="Ôn lại chuyên đề này"
              en="Review this chapter"
            />
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold tracking-normal normal-case ${freq.badgeClass}`}
            >
              <BilingualText inline vi={freq.labelVi} en={freq.labelEn} />
            </span>
          </div>
          <div className="mt-0.5 text-xs font-bold text-[#131B2E] sm:text-sm dark:text-slate-100">
            <BilingualText inline vi={meta.title} en={meta.titleEn} />
          </div>
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onNavigateToTheory(topicId, 'quiz')}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#1D4ED8]/25 bg-[#EFF4FF] px-3 py-1.5 text-xs font-bold text-[#1D4ED8] transition-all hover:bg-[#1D4ED8] hover:text-white active:scale-[0.98] dark:border-blue-500/40 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-600 dark:hover:text-white"
        >
          <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <BilingualText inline vi="Quiz lý thuyết" en="Theory Quiz" />
          <span className="font-mono-num rounded bg-white/80 px-1.5 py-0.5 text-[10px] font-extrabold text-[#1D4ED8] dark:bg-slate-900/80 dark:text-blue-300">
            {meta.quizCount}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigateToComputation(topicId)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#047857]/25 bg-[#ECFDF5] px-3 py-1.5 text-xs font-bold text-[#047857] transition-all hover:bg-[#047857] hover:text-white active:scale-[0.98] dark:border-emerald-500/40 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-600 dark:hover:text-white"
        >
          <Calculator className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <BilingualText inline vi="Bài tập chương này" en="Chapter Drills" />
          <span className="font-mono-num rounded bg-white/80 px-1.5 py-0.5 text-[10px] font-extrabold text-[#047857] dark:bg-slate-900/80 dark:text-emerald-300">
            {meta.exerciseCount}
          </span>
        </button>
      </div>
    </div>
  );
};

interface ExamPracticeProps {
  exam: Exam;
  onRecordPracticeResult: (
    examId: string,
    questionId: string,
    isCorrect: boolean,
    selected: ChoiceKey
  ) => void;
  onExit: () => void;
  onNavigateToTheory: (topicId: TopicId, subTab?: 'cards' | 'quiz') => void;
  onNavigateToComputation: (topicId: TopicId) => void;
}

type PracticeFilter = 'all' | 'unanswered' | 'wrong' | 'correct';

export const ExamPractice: React.FC<ExamPracticeProps> = ({
  exam,
  onRecordPracticeResult,
  onExit,
  onNavigateToTheory,
  onNavigateToComputation,
}) => {
  const { lang } = useLanguage();
  const [answers, setAnswers] = useState<Record<string, ChoiceKey>>(() =>
    loadExamPractice(exam.id)
  );
  const [filter, setFilter] = useState<PracticeFilter>('all');

  const metaEn = getExamMetaEn(exam.id);
  const groupMap = useMemo(
    () => new Map<string, QuestionGroup>(exam.groups.map((g) => [g.id, g])),
    [exam.groups]
  );

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    for (const q of exam.questions) {
      const picked = answers[q.id];
      if (picked) {
        answered += 1;
        if (picked === q.correctKey) correct += 1;
        else wrong += 1;
      }
    }
    return { answered, correct, wrong, unanswered: exam.totalQuestions - answered };
  }, [answers, exam.questions, exam.totalQuestions]);

  const filteredQuestions = useMemo<ExamQuestion[]>(() => {
    return exam.questions.filter((q) => {
      const picked = answers[q.id];
      if (filter === 'unanswered') return !picked;
      if (filter === 'correct') return picked === q.correctKey;
      if (filter === 'wrong') return Boolean(picked && picked !== q.correctKey);
      return true;
    });
  }, [answers, exam.questions, filter]);

  const handleSelectChoice = (question: ExamQuestion, choiceKey: ChoiceKey) => {
    if (answers[question.id]) return;
    const next = { ...answers, [question.id]: choiceKey };
    setAnswers(next);
    saveExamPractice(exam.id, next);
    onRecordPracticeResult(
      exam.id,
      question.id,
      choiceKey === question.correctKey,
      choiceKey
    );
  };

  const handleRetryQuestion = (questionId: string) => {
    const next = { ...answers };
    delete next[questionId];
    setAnswers(next);
    saveExamPractice(exam.id, next);
  };

  const handleResetAll = () => {
    setAnswers({});
    saveExamPractice(exam.id, {});
    setFilter('all');
  };

  const scrollToQuestion = (questionNumber: number) => {
    const el = document.getElementById(`practice-q-${questionNumber}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const answeredPct =
    exam.totalQuestions > 0
      ? Math.round((stats.answered / exam.totalQuestions) * 100)
      : 0;

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      {/* Sticky Sub-header */}
      <div className="sticky top-[102px] z-20 mb-6 overflow-hidden rounded-2xl border border-[#E6E1D8]/90 bg-white/90 p-3.5 pb-4.5 shadow-sm backdrop-blur-xl sm:px-5 sm:py-4 sm:pb-5 lg:top-[66px] dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E6E1D8] bg-[#FAF8F5] px-2.5 py-1.5 text-xs font-semibold text-[#4B5568] transition-colors hover:bg-[#F3EFE8] hover:text-[#131B2E] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-slate-100"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {lang === 'en' ? 'Back' : 'Thoát'}
            </button>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[#EFF4FF] px-2 py-0.5 text-[11px] font-bold text-[#1D4ED8] dark:bg-blue-950/60 dark:text-blue-300">
                  {lang === 'en' ? 'Practice Mode' : 'Chế độ Luyện tập'}
                </span>
                <span className="font-mono-num text-xs text-[#4B5568] dark:text-slate-400">
                  {lang === 'en' ? 'Code' : 'Mã đề'} {exam.examCode}
                </span>
              </div>
              <h1 className="font-editorial truncate text-lg font-bold text-[#131B2E] sm:text-xl dark:text-slate-100">
                <BilingualText inline vi={exam.title} en={metaEn?.title} />
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="font-mono-num rounded-xl bg-[#F3EFE8] px-3 py-1.5 text-xs font-semibold text-[#131B2E] dark:bg-slate-800 dark:text-slate-100">
              <span className="text-[#047857] dark:text-emerald-400">{stats.correct} ✓</span>
              <span className="mx-1.5 opacity-40">·</span>
              <span className="text-[#BE123C] dark:text-rose-400">{stats.wrong} ✕</span>
              <span className="mx-1.5 opacity-40">·</span>
              <span>
                {stats.answered}/{exam.totalQuestions}
              </span>
            </div>

            {stats.answered > 0 && (
              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1D8] bg-white px-3 py-1.5 text-xs font-semibold text-[#4B5568] transition-all hover:bg-[#FAF8F5] hover:text-[#131B2E] active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {lang === 'en' ? 'Reset' : 'Làm lại'}
              </button>
            )}
          </div>
        </div>
        {/* Live Practice Completion Bar */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1 bg-[#F3EFE8] dark:bg-slate-800"
        >
          <div
            className="h-full bg-gradient-to-r from-[#10B981] via-[#2563EB] to-[#06B6D4] transition-[width] duration-300 ease-out"
            style={{ width: `${answeredPct}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_272px] lg:items-start">
        <div className="min-w-0 space-y-5">
          {/* Info & Filter Bar */}
          <div className="flex flex-col gap-3 rounded-2xl border border-[#E6E1D8] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-xs text-[#4B5568] sm:text-sm dark:text-slate-300">
              <Sparkles className="h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-blue-400" aria-hidden="true" />
              <span>
                {lang === 'en'
                  ? 'No timer — select any option for instant feedback and solution.'
                  : 'Không tính giờ — chọn đáp án để xem đúng/sai và lời giải ngay từng câu.'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[#E6E1D8] bg-[#F3EFE8] p-1 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`rounded-lg px-2.5 py-1 transition-colors ${
                  filter === 'all'
                    ? 'bg-white text-[#131B2E] shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-[#4B5568] hover:text-[#131B2E] dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {lang === 'en' ? 'All' : 'Tất cả'} ({exam.totalQuestions})
              </button>
              <button
                type="button"
                onClick={() => setFilter('unanswered')}
                className={`rounded-lg px-2.5 py-1 transition-colors ${
                  filter === 'unanswered'
                    ? 'bg-white text-[#1D4ED8] shadow-xs dark:bg-slate-900 dark:text-blue-400'
                    : 'text-[#4B5568] hover:text-[#131B2E] dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {lang === 'en' ? 'Todo' : 'Chưa làm'} ({stats.unanswered})
              </button>
              <button
                type="button"
                onClick={() => setFilter('wrong')}
                className={`rounded-lg px-2.5 py-1 transition-colors ${
                  filter === 'wrong'
                    ? 'bg-white text-[#BE123C] shadow-xs dark:bg-slate-900 dark:text-rose-400'
                    : 'text-[#4B5568] hover:text-[#131B2E] dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {lang === 'en' ? 'Wrong' : 'Sai'} ({stats.wrong})
              </button>
              <button
                type="button"
                onClick={() => setFilter('correct')}
                className={`rounded-lg px-2.5 py-1 transition-colors ${
                  filter === 'correct'
                    ? 'bg-white text-[#047857] shadow-xs dark:bg-slate-900 dark:text-emerald-400'
                    : 'text-[#4B5568] hover:text-[#131B2E] dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {lang === 'en' ? 'Correct' : 'Đúng'} ({stats.correct})
              </button>
            </div>
          </div>

          {filteredQuestions.length === 0 ? (
            <div className="rounded-2xl border border-[#E6E1D8] bg-white p-8 text-center text-sm text-[#4B5568] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              {lang === 'en'
                ? 'No questions match this filter.'
                : 'Không có câu hỏi nào trong mục lọc này.'}
            </div>
          ) : (
            filteredQuestions.map((question, idx) => {
              const picked = answers[question.id];
              const hasAnswered = Boolean(picked);
              const isCorrect = picked === question.correctKey;
              const qEn = getQuestionEn(question.id);
              const group = question.groupId ? groupMap.get(question.groupId) : undefined;
              const prevGroupId =
                idx > 0 ? filteredQuestions[idx - 1].groupId : undefined;
              const showGroup = group && group.id !== prevGroupId;
              const groupEn = group ? getGroupEn(group.id) : undefined;

              return (
                <React.Fragment key={question.id}>
                  {showGroup && (
                    <div className="rounded-2xl border border-[#E6E1D8] border-l-4 border-l-[#1D4ED8] bg-[#F3EFE8] p-5 dark:border-slate-700 dark:border-l-blue-500 dark:bg-slate-800/80">
                      <div className="mb-2 text-xs font-bold tracking-wide text-[#1D4ED8] uppercase dark:text-blue-400">
                        <BilingualText inline vi={group.label} en={groupEn?.label} />
                      </div>
                      <BilingualMathText
                        vi={group.sharedStem}
                        en={groupEn?.sharedStem}
                        className="text-sm text-[#131B2E] sm:text-base dark:text-slate-100"
                      />
                    </div>
                  )}

                  <article
                    id={`practice-q-${question.number}`}
                    className="scroll-mt-40 rounded-2xl border border-[#E6E1D8] bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-num rounded-lg bg-[#F3EFE8] px-2.5 py-1 text-xs font-bold text-[#131B2E] dark:bg-slate-800 dark:text-slate-100">
                        {lang === 'en' ? `Question ${question.number}` : `Câu ${question.number}`}
                      </span>
                      {hasAnswered ? (
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-semibold ${
                            isCorrect
                              ? 'text-[#047857] dark:text-emerald-400'
                              : 'text-[#BE123C] dark:text-rose-400'
                          }`}
                        >
                          {isCorrect ? (
                            <>
                              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                              {lang === 'en' ? 'Correct' : 'Chính xác'}
                            </>
                          ) : (
                            <>
                              <XCircle className="h-4 w-4" aria-hidden="true" />
                              {lang === 'en'
                                ? `Incorrect (Answer: ${question.correctKey})`
                                : `Chưa đúng (Đáp án ${question.correctKey})`}
                            </>
                          )}
                        </span>
                      ) : (
                        <span className="text-xs text-[#4B5568] dark:text-slate-400">
                          {lang === 'en' ? 'Select an answer' : 'Chọn một đáp án'}
                        </span>
                      )}
                    </div>

                    <BilingualMathText
                      vi={question.prompt}
                      en={qEn?.prompt}
                      className="mb-4 text-sm font-medium text-[#131B2E] sm:text-base dark:text-slate-100"
                    />

                    <div className="space-y-2.5">
                      {question.choices.map((choice) => {
                        const isThisSelected = picked === choice.key;
                        const isThisCorrect = choice.key === question.correctKey;

                        let boxCls =
                          'border-[#E6E1D8] bg-[#FAF8F5]/60 text-[#131B2E] hover:border-[#1D4ED8]/50 hover:bg-white dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:border-blue-500/60 dark:hover:bg-slate-800';
                        let keyCls =
                          'bg-white text-[#4B5568] ring-1 ring-[#E6E1D8] dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700';

                        if (hasAnswered) {
                          if (isThisCorrect) {
                            boxCls =
                              'animate-pop border-[#047857] bg-[#ECFDF5] text-[#131B2E] ring-1 ring-[#047857]/20 dark:border-emerald-500 dark:bg-emerald-950/45 dark:text-slate-100';
                            keyCls = 'bg-[#047857] text-white';
                          } else if (isThisSelected) {
                            boxCls =
                              'animate-shake border-[#BE123C] bg-[#FFF1F2] text-[#131B2E] ring-1 ring-[#BE123C]/20 dark:border-rose-500 dark:bg-rose-950/45 dark:text-slate-100';
                            keyCls = 'bg-[#BE123C] text-white';
                          } else {
                            boxCls =
                              'border-[#E6E1D8] bg-[#FAF8F5]/40 text-[#4B5568] dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400';
                          }
                        }

                        return (
                          <button
                            key={choice.key}
                            type="button"
                            disabled={hasAnswered}
                            onClick={() => handleSelectChoice(question, choice.key)}
                            className={`flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-all ${boxCls} ${
                              hasAnswered ? 'cursor-default' : 'active:scale-[0.995]'
                            }`}
                          >
                            <span
                              className={`font-mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${keyCls}`}
                            >
                              {choice.key}
                            </span>
                            <div className="min-w-0 flex-1 overflow-x-auto">
                              <BilingualMathText
                                vi={choice.content}
                                en={qEn?.choices?.[choice.key]}
                                className="text-sm sm:text-[15px]"
                              />
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {hasAnswered && (
                      <div className="animate-stagger mt-4 space-y-3">
                        <div className="rounded-xl border border-[#E6E1D8] bg-[#FAF8F5] p-4 dark:border-slate-700 dark:bg-slate-800/70">
                          <div className="mb-1 text-xs font-bold tracking-wide text-[#1D4ED8] uppercase dark:text-blue-400">
                            {lang === 'en' ? 'Worked Solution' : 'Lời giải chi tiết'}
                          </div>
                          <BilingualMathText
                            vi={question.explanation}
                            en={qEn?.explanation}
                            className="text-xs text-[#131B2E] sm:text-sm dark:text-slate-200"
                          />
                        </div>

                        {!isCorrect && (
                          <div className="space-y-3">
                            <TopicStudyStrip
                              topicId={question.topic}
                              onNavigateToTheory={onNavigateToTheory}
                              onNavigateToComputation={onNavigateToComputation}
                            />
                            <div className="flex justify-end">
                              <button
                                type="button"
                                onClick={() => handleRetryQuestion(question.id)}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1D8] bg-white px-3.5 py-2 text-xs font-semibold text-[#131B2E] hover:bg-[#FAF8F5] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                              >
                                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                                {lang === 'en' ? 'Retry this question' : 'Thử lại câu này'}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                </React.Fragment>
              );
            })
          )}
        </div>

        {/* Sticky 22-question Navigator */}
        <aside className="rounded-2xl border border-[#E6E1D8] bg-white p-5 shadow-xs lg:sticky lg:top-36 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#131B2E] dark:text-slate-100">
              {lang === 'en' ? 'Question Map' : 'Bảng câu hỏi'}
            </h2>
            <span className="font-mono-num text-xs font-semibold text-[#4B5568] dark:text-slate-400">
              {stats.answered}/{exam.totalQuestions}
            </span>
          </div>

          <div className="grid grid-cols-6 gap-2 sm:grid-cols-11 lg:grid-cols-5">
            {exam.questions.map((q) => {
              const sel = answers[q.id];
              let tileCls =
                'border border-[#E6E1D8] bg-[#FAF8F5] text-[#4B5568] hover:border-[#1D4ED8]/50 hover:text-[#131B2E] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-blue-500/60 dark:hover:text-slate-100';
              if (sel === q.correctKey) {
                tileCls = 'bg-[#047857] text-white';
              } else if (sel) {
                tileCls = 'bg-[#BE123C] text-white';
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => scrollToQuestion(q.number)}
                  className={`font-mono-num flex h-9 items-center justify-center rounded-lg text-xs font-bold transition-all hover:scale-105 ${tileCls}`}
                >
                  {q.number}
                </button>
              );
            })}
          </div>

          <div className="mt-4 space-y-1.5 border-t border-[#E6E1D8] pt-4 text-xs text-[#4B5568] dark:border-slate-800 dark:text-slate-400">
            <div className="flex items-center justify-between">
              <span>{lang === 'en' ? 'Correct' : 'Làm đúng'}</span>
              <span className="font-mono-num font-semibold text-[#047857] dark:text-emerald-400">
                {stats.correct}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>{lang === 'en' ? 'Incorrect' : 'Làm sai'}</span>
              <span className="font-mono-num font-semibold text-[#BE123C] dark:text-rose-400">
                {stats.wrong}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>{lang === 'en' ? 'Remaining' : 'Chưa làm'}</span>
              <span className="font-mono-num font-semibold text-[#131B2E] dark:text-slate-200">
                {stats.unanswered}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};
