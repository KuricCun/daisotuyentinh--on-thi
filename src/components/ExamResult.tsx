import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookCheck,
  BookOpen,
  Calculator,
  CheckCircle2,
  MinusCircle,
  RotateCcw,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import { getExamMetaEn, getGroupEn, getQuestionEn } from '../data/exams/translations_en';
import { getChapterTheme } from '../lib/chapterTheme';
import { CHAPTER_FREQUENCY } from '../lib/examFrequency';
import { BilingualMathText, BilingualText, useLanguage } from '../lib/i18n';
import { buildExamRecommendations } from '../lib/recommendations';
import type { Exam, ExamGradingResult, QuestionGroup, TopicId } from '../types/exam';
import { ProgressRing } from './ProgressRing';

interface ExamResultProps {
  exam: Exam;
  result: ExamGradingResult;
  onRetry: () => void;
  onBackToList: () => void;
  onGoToWrongReview: () => void;
  onNavigateToTheory: (topicId: TopicId, subTab?: 'cards' | 'quiz') => void;
  onNavigateToComputation: (topicId: TopicId) => void;
}

type ReviewFilter = 'all' | 'missed' | 'correct';

export const ExamResult: React.FC<ExamResultProps> = ({
  exam,
  result,
  onRetry,
  onBackToList,
  onGoToWrongReview,
  onNavigateToTheory,
  onNavigateToComputation,
}) => {
  const { lang } = useLanguage();
  const metaEn = getExamMetaEn(exam.id);
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const groupMap = useMemo(
    () => new Map<string, QuestionGroup>(exam.groups.map((g) => [g.id, g])),
    [exam.groups]
  );

  const detailMap = useMemo(
    () => new Map(result.details.map((d) => [d.questionId, d])),
    [result.details]
  );

  const missedCount = result.wrongCount + result.blankCount;

  const recommendations = useMemo(
    () => buildExamRecommendations(exam, result),
    [exam, result]
  );

  const filteredQuestions = useMemo(() => {
    return exam.questions.filter((q) => {
      const d = detailMap.get(q.id);
      if (!d) return false;
      if (filter === 'missed') return d.status !== 'correct';
      if (filter === 'correct') return d.status === 'correct';
      return true;
    });
  }, [exam.questions, detailMap, filter]);

  const wasClamped = result.rawScore < 0;
  const scorePct = Math.max(0, Math.min(100, (result.finalScore / 10) * 100));

  const perfTheme =
    result.finalScore >= 8
      ? {
          strip: 'from-[#059669] via-[#10B981] to-[#06B6D4]',
          ringFrom: '#10B981',
          ringTo: '#06B6D4',
          scoreText: 'text-[#047857] dark:text-emerald-400',
        }
      : result.finalScore >= 5
        ? {
            strip: 'from-[#2563EB] via-[#4F46E5] to-[#0EA5E9]',
            ringFrom: '#2563EB',
            ringTo: '#0EA5E9',
            scoreText: 'text-[#1D4ED8] dark:text-blue-400',
          }
        : {
            strip: 'from-[#BE123C] via-[#E11D48] to-[#F59E0B]',
            ringFrom: '#E11D48',
            ringTo: '#F59E0B',
            scoreText: 'text-[#BE123C] dark:text-rose-400',
          };

  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      {/* Score Summary Card */}
      <div className="animate-stagger mb-8 overflow-hidden rounded-3xl border border-[#E6E1D8] bg-white/95 shadow-sm backdrop-blur-xs dark:border-slate-800 dark:bg-slate-900/95">
        <div className={`h-2 w-full bg-gradient-to-r ${perfTheme.strip}`} />
        <div className="p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EFE8] px-3 py-1 text-xs font-semibold text-[#131B2E] dark:bg-slate-800 dark:text-slate-200">
                <BookCheck
                  className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-blue-400"
                  aria-hidden="true"
                />
                {lang === 'en' ? 'Exam Result' : 'Kết quả bài thi'} ·{' '}
                <BilingualText inline vi={exam.semester} en={metaEn?.semester} /> (
                {lang === 'en' ? 'Code' : 'Mã đề'} {exam.examCode})
              </span>
              <h1 className="font-editorial mt-3 text-3xl font-bold text-[#131B2E] sm:text-4xl dark:text-slate-100">
                <BilingualText vi={exam.title} en={metaEn?.title} />
              </h1>
              {missedCount > 0 ? (
                <p className="mt-2 text-sm text-[#4B5568] dark:text-slate-300">
                  {lang === 'en' ? (
                    <>
                      Automatically saved{' '}
                      <span className="font-mono-num font-bold text-[#BE123C] dark:text-rose-400">
                        {missedCount}
                      </span>{' '}
                      missed/blank questions to <strong>Review Mistakes</strong>.
                    </>
                  ) : (
                    <>
                      Đã tự động lưu{' '}
                      <span className="font-mono-num font-bold text-[#BE123C] dark:text-rose-400">
                        {missedCount}
                      </span>{' '}
                      câu sai và bỏ trống vào mục <strong>Luyện lại câu sai</strong>.
                    </>
                  )}
                </p>
              ) : (
                <p className="mt-2 text-sm font-semibold text-[#047857] dark:text-emerald-400">
                  {lang === 'en'
                    ? `Perfect! You answered all ${exam.totalQuestions} questions correctly.`
                    : `Xuất sắc! Bạn trả lời đúng toàn bộ ${exam.totalQuestions} câu hỏi.`}
                </p>
              )}
            </div>

            <div className="flex shrink-0 flex-col items-center rounded-2xl border border-[#E6E1D8] bg-[#FAF8F5] px-6 py-4 text-center shadow-xs dark:border-slate-700 dark:bg-slate-800/90">
              <div className="mb-2 text-[11px] font-bold tracking-wider text-[#4B5568] uppercase dark:text-slate-400">
                {lang === 'en' ? 'Final Score' : 'Điểm tổng kết'}
              </div>
              <ProgressRing
                value={scorePct}
                size={132}
                strokeWidth={9}
                gradientId="exam-score-gauge"
                fromColor={perfTheme.ringFrom}
                toColor={perfTheme.ringTo}
                trackClassName="stroke-[#E6E1D8] dark:stroke-slate-700"
                label={
                  <div
                    data-testid="final-score"
                    className={`font-display font-mono-num text-3xl font-extrabold sm:text-4xl ${perfTheme.scoreText}`}
                  >
                    {result.finalScore.toFixed(2)}
                  </div>
                }
                sublabel={
                  <div className="font-mono-num mt-1 text-[11px] font-medium text-[#4B5568] dark:text-slate-400">
                    / 10.00
                  </div>
                }
              />
              {wasClamped && (
                <div className="font-mono-num mt-2 rounded-md bg-[#FFF1F2] px-2 py-0.5 text-[11px] font-medium text-[#BE123C] dark:bg-rose-950/60 dark:text-rose-300">
                  {lang === 'en' ? 'Raw' : 'Điểm gốc'} {result.rawScore.toFixed(2)} →{' '}
                  {lang === 'en' ? 'floor 0.00' : 'sàn 0.00'}
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="card-lift flex items-center justify-between rounded-xl border border-[#047857]/25 bg-[#ECFDF5] px-4 py-3 dark:border-emerald-500/30 dark:bg-emerald-950/40">
              <div className="flex items-center gap-2.5">
                <CheckCircle2
                  className="h-5 w-5 text-[#047857] dark:text-emerald-400"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-xs font-medium text-[#047857] dark:text-emerald-300">
                    {lang === 'en' ? 'Correct' : 'Câu đúng'}
                  </div>
                  <div className="font-mono-num text-lg font-bold text-[#131B2E] dark:text-slate-100">
                    {result.correctCount} {lang === 'en' ? 'qs' : 'câu'}
                  </div>
                </div>
              </div>
              <span className="font-mono-num text-sm font-bold text-[#047857] dark:text-emerald-400">
                +{result.earnedPoints.toFixed(2)}
              </span>
            </div>

            <div className="card-lift flex items-center justify-between rounded-xl border border-[#BE123C]/25 bg-[#FFF1F2] px-4 py-3 dark:border-rose-500/30 dark:bg-rose-950/40">
              <div className="flex items-center gap-2.5">
                <XCircle
                  className="h-5 w-5 text-[#BE123C] dark:text-rose-400"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-xs font-medium text-[#BE123C] dark:text-rose-300">
                    {lang === 'en' ? 'Wrong (−1/5)' : 'Câu sai (trừ 1/5)'}
                  </div>
                  <div className="font-mono-num text-lg font-bold text-[#131B2E] dark:text-slate-100">
                    {result.wrongCount} {lang === 'en' ? 'qs' : 'câu'}
                  </div>
                </div>
              </div>
              <span className="font-mono-num text-sm font-bold text-[#BE123C] dark:text-rose-400">
                −{result.deductedPoints.toFixed(2)}
              </span>
            </div>

            <div className="card-lift flex items-center justify-between rounded-xl border border-[#B45309]/25 bg-[#FFFBEB] px-4 py-3 dark:border-amber-500/30 dark:bg-amber-950/40">
              <div className="flex items-center gap-2.5">
                <MinusCircle
                  className="h-5 w-5 text-[#B45309] dark:text-amber-400"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-xs font-medium text-[#B45309] dark:text-amber-300">
                    {lang === 'en' ? 'Blank' : 'Bỏ trống'}
                  </div>
                  <div className="font-mono-num text-lg font-bold text-[#131B2E] dark:text-slate-100">
                    {result.blankCount} {lang === 'en' ? 'qs' : 'câu'}
                  </div>
                </div>
              </div>
              <span className="font-mono-num text-sm font-bold text-[#B45309] dark:text-amber-400">
                0.00
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E6E1D8] pt-5 dark:border-slate-800">
            <button
              type="button"
              onClick={onBackToList}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1D8] bg-white px-4 py-2.5 text-sm font-semibold text-[#131B2E] transition-all hover:bg-[#FAF8F5] active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {lang === 'en' ? 'Exam List' : 'Về danh sách đề'}
            </button>

            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#1D4ED8]/30 bg-[#EFF4FF] px-4 py-2.5 text-sm font-semibold text-[#1D4ED8] transition-all hover:bg-[#1D4ED8] hover:text-white active:scale-[0.98] dark:border-blue-500/40 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-600 dark:hover:text-white"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              {lang === 'en' ? 'Retake Exam' : 'Làm lại đề này'}
            </button>

            {missedCount > 0 && (
              <button
                type="button"
                onClick={onGoToWrongReview}
                className="btn-shimmer ml-auto inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4338CA] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {lang === 'en'
                  ? `Review ${missedCount} Missed`
                  : `Ôn ngay ${missedCount} câu sai / bỏ trống`}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Recommended Study Plan */}
      {recommendations.length > 0 && (
        <section
          data-testid="study-recommendations"
          className="animate-stagger mb-8 overflow-hidden rounded-3xl border border-[#E6E1D8] bg-white/95 shadow-sm backdrop-blur-xs dark:border-slate-800 dark:bg-slate-900/95"
        >
          <div className="border-b border-[#E6E1D8] bg-[#FAF8F5]/90 px-6 py-5 sm:px-7 dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF4FF] text-[#1D4ED8] ring-1 ring-[#1D4ED8]/20 dark:bg-blue-950/70 dark:text-blue-300 dark:ring-blue-500/30">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-editorial text-xl font-bold text-[#131B2E] sm:text-2xl dark:text-slate-100">
                    <BilingualText
                      vi="Gợi ý ôn tập theo chương bị hổng"
                      en="Recommended Study Plan"
                    />
                  </h2>
                  <p className="mt-1 text-xs text-[#4B5568] sm:text-sm dark:text-slate-300">
                    <BilingualText
                      vi="Ưu tiên các chuyên đề sai hoặc bỏ trống nhiều nhất để lấp lỗ hổng nhanh nhất."
                      en="Prioritized by chapters with the most wrong or blank questions to close your biggest gaps first."
                    />
                  </p>
                </div>
              </div>
              <span className="font-mono-num inline-flex items-center rounded-full border border-[#E6E1D8] bg-white px-3 py-1 text-xs font-bold text-[#131B2E] shadow-2xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                {recommendations.length}{' '}
                {lang === 'en' ? 'chapters to review' : 'chương cần ôn'}
              </span>
            </div>
          </div>

          <div className="divide-y divide-[#E6E1D8] dark:divide-slate-800">
            {recommendations.map((rec) => {
              const theme = getChapterTheme(rec.topicId);
              const freq = CHAPTER_FREQUENCY[rec.topicId];
              const qNums = rec.missedQuestionNumbers.join(', ');

              return (
                <div
                  key={rec.topicId}
                  className="flex flex-col gap-4 p-5 transition-colors hover:bg-[#FAF8F5]/60 sm:p-6 lg:flex-row lg:items-center lg:justify-between dark:hover:bg-slate-800/35"
                >
                  <div className="flex min-w-0 flex-1 items-stretch gap-3.5">
                    <div
                      aria-hidden="true"
                      className={`w-1.5 shrink-0 rounded-full bg-gradient-to-b ${theme.barGradient}`}
                    />
                    <div className="min-w-0 flex-1 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: theme.accentHex }}
                        />
                        <h3 className="text-sm font-bold text-[#131B2E] sm:text-base dark:text-slate-100">
                          <BilingualText vi={rec.title} en={rec.titleEn} />
                        </h3>
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${freq.badgeClass}`}
                        >
                          <BilingualText inline vi={freq.labelVi} en={freq.labelEn} />
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono-num rounded-md bg-[#F3EFE8] px-2.5 py-1 font-bold text-[#131B2E] dark:bg-slate-800 dark:text-slate-200">
                          {lang === 'en'
                            ? `${rec.missedCount}/${rec.totalInExam} missed`
                            : `Hổng ${rec.missedCount}/${rec.totalInExam} câu`}
                        </span>
                        <span
                          className={`font-mono-num rounded-md px-2.5 py-1 font-semibold ${
                            rec.wrongCount > 0
                              ? 'bg-[#FFF1F2] text-[#BE123C] ring-1 ring-[#BE123C]/20 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-500/30'
                              : 'bg-[#FAF8F5] text-[#4B5568] dark:bg-slate-800/60 dark:text-slate-400'
                          }`}
                        >
                          <BilingualText
                            inline
                            vi={`${rec.wrongCount} sai`}
                            en={`${rec.wrongCount} wrong`}
                          />
                        </span>
                        <span
                          className={`font-mono-num rounded-md px-2.5 py-1 font-semibold ${
                            rec.blankCount > 0
                              ? 'bg-[#FFFBEB] text-[#B45309] ring-1 ring-[#B45309]/20 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-500/30'
                              : 'bg-[#FAF8F5] text-[#4B5568] dark:bg-slate-800/60 dark:text-slate-400'
                          }`}
                        >
                          <BilingualText
                            inline
                            vi={`${rec.blankCount} bỏ trống`}
                            en={`${rec.blankCount} blank`}
                          />
                        </span>
                        <span className="font-mono-num text-[#4B5568] dark:text-slate-300">
                          <BilingualText
                            inline
                            vi={`Câu ${qNums}`}
                            en={`Q${qNums}`}
                          />
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2.5 pl-5 lg:pl-0">
                    <button
                      type="button"
                      onClick={() => onNavigateToTheory(rec.topicId, 'quiz')}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#1D4ED8]/25 bg-[#EFF4FF] px-3.5 py-2 text-xs font-bold text-[#1D4ED8] transition-all hover:bg-[#1D4ED8] hover:text-white active:scale-[0.98] sm:text-sm dark:border-blue-500/40 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-600 dark:hover:text-white"
                    >
                      <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <BilingualText
                        inline
                        vi="Làm Quiz lý thuyết"
                        en="Theory Quiz"
                      />
                      <span className="font-mono-num rounded-md bg-white/80 px-1.5 py-0.5 text-[11px] font-extrabold text-[#1D4ED8] dark:bg-slate-900/80 dark:text-blue-300">
                        {rec.quizCount}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigateToComputation(rec.topicId)}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#047857]/25 bg-[#ECFDF5] px-3.5 py-2 text-xs font-bold text-[#047857] transition-all hover:bg-[#047857] hover:text-white active:scale-[0.98] sm:text-sm dark:border-emerald-500/40 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-600 dark:hover:text-white"
                    >
                      <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <BilingualText
                        inline
                        vi="Luyện bài tập"
                        en="Practice Exercises"
                      />
                      <span className="font-mono-num rounded-md bg-white/80 px-1.5 py-0.5 text-[11px] font-extrabold text-[#047857] dark:bg-slate-900/80 dark:text-emerald-300">
                        {rec.exerciseCount}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Filter Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-editorial text-2xl font-bold text-[#131B2E] dark:text-slate-100">
          {lang === 'en' ? 'Answer Key & Worked Solutions' : 'Đáp án & Lời giải chi tiết'}
        </h2>
        <div className="flex items-center gap-1 rounded-xl border border-[#E6E1D8] bg-[#F3EFE8] p-1 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`rounded-lg px-3 py-1.5 transition-colors ${
              filter === 'all'
                ? 'bg-white text-[#131B2E] shadow-xs dark:bg-slate-900 dark:text-slate-100'
                : 'text-[#4B5568] hover:text-[#131B2E] dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            {lang === 'en' ? 'All' : 'Tất cả'} ({exam.totalQuestions})
          </button>
          <button
            type="button"
            onClick={() => setFilter('missed')}
            className={`rounded-lg px-3 py-1.5 transition-colors ${
              filter === 'missed'
                ? 'bg-white text-[#BE123C] shadow-xs dark:bg-slate-900 dark:text-rose-400'
                : 'text-[#4B5568] hover:text-[#131B2E] dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            {lang === 'en' ? 'Missed' : 'Sai / Bỏ trống'} ({missedCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter('correct')}
            className={`rounded-lg px-3 py-1.5 transition-colors ${
              filter === 'correct'
                ? 'bg-white text-[#047857] shadow-xs dark:bg-slate-900 dark:text-emerald-400'
                : 'text-[#4B5568] hover:text-[#131B2E] dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            {lang === 'en' ? 'Correct' : 'Đúng'} ({result.correctCount})
          </button>
        </div>
      </div>

      {/* Detailed Solutions */}
      <div className="space-y-5">
        {filteredQuestions.map((question, idx) => {
          const detail = detailMap.get(question.id);
          if (!detail) return null;
          const qEn = getQuestionEn(question.id);
          const group = question.groupId ? groupMap.get(question.groupId) : undefined;
          const prevGroupId =
            idx > 0 ? filteredQuestions[idx - 1].groupId : undefined;
          const showGroupHeader = group && group.id !== prevGroupId;
          const groupEn = group ? getGroupEn(group.id) : undefined;

          const statusMeta =
            detail.status === 'correct'
              ? {
                  label: lang === 'en' ? 'Correct' : 'Đúng',
                  badgeClass:
                    'bg-[#ECFDF5] text-[#047857] ring-1 ring-[#047857]/25 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-500/35',
                  deltaText: `+${detail.delta.toFixed(2)}`,
                }
              : detail.status === 'wrong'
                ? {
                    label:
                      lang === 'en'
                        ? `Wrong (picked ${detail.selected})`
                        : `Sai (chọn ${detail.selected})`,
                    badgeClass:
                      'bg-[#FFF1F2] text-[#BE123C] ring-1 ring-[#BE123C]/25 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-500/35',
                    deltaText: `${detail.delta.toFixed(2)}`,
                  }
                : {
                    label: lang === 'en' ? 'Blank' : 'Bỏ trống',
                    badgeClass:
                      'bg-[#FFFBEB] text-[#B45309] ring-1 ring-[#B45309]/25 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-500/35',
                    deltaText: '0.00',
                  };

          return (
            <React.Fragment key={question.id}>
              {showGroupHeader && (
                <div className="rounded-2xl border border-[#E6E1D8] border-l-4 border-l-[#1D4ED8] bg-[#F3EFE8] p-4 sm:p-5 dark:border-slate-700 dark:border-l-blue-500 dark:bg-slate-800/80">
                  <div className="mb-1.5 text-xs font-bold tracking-wide text-[#1D4ED8] uppercase dark:text-blue-400">
                    <BilingualText inline vi={group.label} en={groupEn?.label} />
                  </div>
                  <BilingualMathText
                    vi={group.sharedStem}
                    en={groupEn?.sharedStem}
                    className="text-sm text-[#131B2E] dark:text-slate-100"
                  />
                </div>
              )}

              <article className="rounded-2xl border border-[#E6E1D8] bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-num rounded-lg bg-[#F3EFE8] px-2.5 py-1 text-xs font-bold text-[#131B2E] dark:bg-slate-800 dark:text-slate-100">
                      {lang === 'en' ? `Question ${question.number}` : `Câu ${question.number}`}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusMeta.badgeClass}`}
                    >
                      {statusMeta.label}
                    </span>
                  </div>
                  <span className="font-mono-num text-xs font-bold text-[#4B5568] dark:text-slate-400">
                    {lang === 'en' ? 'Score' : 'Điểm câu'}: {statusMeta.deltaText} ·{' '}
                    {lang === 'en' ? 'Correct' : 'Đáp án đúng'}:{' '}
                    <span className="text-[#047857] dark:text-emerald-400">{detail.correctKey}</span>
                  </span>
                </div>

                <BilingualMathText
                  vi={question.prompt}
                  en={qEn?.prompt}
                  className="mb-4 text-sm font-medium text-[#131B2E] sm:text-base dark:text-slate-100"
                />

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {question.choices.map((choice) => {
                    const isCorrect = choice.key === detail.correctKey;
                    const isSelectedWrong =
                      detail.status === 'wrong' && choice.key === detail.selected;

                    let boxClass =
                      'border-[#E6E1D8] bg-[#FAF8F5]/60 text-[#4B5568] dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300';
                    let badgeClass =
                      'bg-white text-[#4B5568] ring-1 ring-[#E6E1D8] dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700';

                    if (isCorrect) {
                      boxClass =
                        'border-[#047857] bg-[#ECFDF5] text-[#131B2E] dark:border-emerald-500 dark:bg-emerald-950/45 dark:text-slate-100';
                      badgeClass = 'bg-[#047857] text-white';
                    } else if (isSelectedWrong) {
                      boxClass =
                        'border-[#BE123C] bg-[#FFF1F2] text-[#131B2E] dark:border-rose-500 dark:bg-rose-950/45 dark:text-slate-100';
                      badgeClass = 'bg-[#BE123C] text-white';
                    }

                    return (
                      <div
                        key={choice.key}
                        className={`flex items-start gap-2.5 rounded-xl border px-3 py-2.5 ${boxClass}`}
                      >
                        <span
                          className={`font-mono-num mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded text-[11px] font-bold ${badgeClass}`}
                        >
                          {choice.key}
                        </span>
                        <div className="min-w-0 flex-1 overflow-x-auto">
                          <BilingualMathText
                            vi={choice.content}
                            en={qEn?.choices?.[choice.key]}
                            className="text-xs sm:text-sm"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 rounded-xl border border-[#E6E1D8] bg-[#FAF8F5] p-4 dark:border-slate-700 dark:bg-slate-800/70">
                  <div className="mb-1 text-xs font-bold tracking-wide text-[#1D4ED8] uppercase dark:text-blue-400">
                    {lang === 'en' ? 'Worked Solution' : 'Lời giải chi tiết'}
                  </div>
                  <BilingualMathText
                    vi={question.explanation}
                    en={qEn?.explanation}
                    className="text-xs text-[#131B2E] sm:text-sm dark:text-slate-200"
                  />
                </div>
              </article>
            </React.Fragment>
          );
        })}
      </div>
    </section>
  );
};
