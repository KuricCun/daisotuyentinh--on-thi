import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { getQuestionWithContext, type QuestionWithContext } from '../data/exams';
import { getExamMetaEn, getGroupEn, getQuestionEn } from '../data/exams/translations_en';
import { BilingualMathText, BilingualText, useLanguage } from '../lib/i18n';
import type { ChoiceKey, TopicId, WrongBankEntry } from '../types/exam';
import { TopicStudyStrip } from './ExamPractice';
import { HeroMathDecor } from './HeroMathDecor';

interface WrongReviewProps {
  wrongBank: WrongBankEntry[];
  onMastered: (questionId: string) => void;
  onGoToExams: () => void;
  onGoToTheory: () => void;
  onNavigateToTheory: (topicId: TopicId, subTab?: 'cards' | 'quiz') => void;
  onNavigateToComputation: (topicId: TopicId) => void;
}

interface ActiveSessionItem {
  entry: WrongBankEntry;
  context: QuestionWithContext;
}

export const WrongReview: React.FC<WrongReviewProps> = ({
  wrongBank,
  onMastered,
  onGoToExams,
  onGoToTheory,
  onNavigateToTheory,
  onNavigateToComputation,
}) => {
  const { lang } = useLanguage();
  const [activeItem, setActiveItem] = useState<ActiveSessionItem | null>(null);
  const [selectedKey, setSelectedKey] = useState<ChoiceKey | null>(null);

  const pickItemById = (
    preferredId: string | undefined,
    pool: WrongBankEntry[]
  ): ActiveSessionItem | null => {
    for (const candidate of pool) {
      if (preferredId && candidate.questionId !== preferredId) continue;
      const ctx = getQuestionWithContext(candidate.questionId);
      if (ctx) return { entry: candidate, context: ctx };
    }
    for (const candidate of pool) {
      const ctx = getQuestionWithContext(candidate.questionId);
      if (ctx) return { entry: candidate, context: ctx };
    }
    return null;
  };

  useEffect(() => {
    if (!activeItem && wrongBank.length > 0) {
      setActiveItem(pickItemById(wrongBank[0].questionId, wrongBank));
      setSelectedKey(null);
    }
  }, [activeItem, wrongBank]);

  if (!activeItem) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="animate-stagger overflow-hidden rounded-3xl border border-[#E6E1D8] bg-white/95 shadow-lg backdrop-blur-xs dark:border-slate-800 dark:bg-slate-900/90">
          <div className="hero-mesh relative overflow-hidden bg-[#047857] bg-gradient-to-r from-[#065F46] via-[#059669] to-[#0284C7] px-6 py-8 text-center text-white">
            <HeroMathDecor variant="wrong-review" />
            <div className="mx-auto flex h-18 w-18 items-center justify-center rounded-2xl bg-white/15 text-emerald-100 shadow-lg ring-8 ring-white/10 backdrop-blur-xs">
              <CheckCircle2 className="h-9 w-9 text-white" aria-hidden="true" />
            </div>
            <h1 className="font-editorial mt-4 text-3xl font-bold text-white drop-shadow-xs">
              <BilingualText
                variant="hero"
                vi="Chưa có câu sai hoặc bỏ trống cần ôn"
                en="No missed or blank questions to review"
              />
            </h1>
          </div>
          <div className="p-7 text-center sm:p-8">
            <p className="mx-auto max-w-md text-sm text-[#4B5568] dark:text-slate-300">
              {lang === 'en' ? (
                <>
                  Whenever you miss a question in <strong>Exams</strong> or leave items blank on
                  a timed test, they are saved here automatically until you solve them
                  correctly.
                </>
              ) : (
                <>
                  Khi bạn nộp đề hoặc làm sai trong mục <strong>Luyện đề</strong>, mọi câu làm
                  sai và bỏ trống sẽ tự động xuất hiện tại đây để bạn luyện lại đến khi làm
                  đúng.
                </>
              )}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={onGoToExams}
                className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4338CA] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                {lang === 'en' ? 'Go to Exams' : 'Về Luyện đề'}
              </button>
              <button
                type="button"
                onClick={onGoToTheory}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E6E1D8] bg-[#FAF8F5] px-5 py-2.5 text-sm font-semibold text-[#131B2E] transition-all hover:bg-[#F3EFE8] active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                {lang === 'en' ? 'Review Theory' : 'Ôn Lý thuyết'}
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const { entry, context } = activeItem;
  const { exam, question, group } = context;
  const metaEn = getExamMetaEn(exam.id);
  const groupEn = group ? getGroupEn(group.id) : undefined;
  const qEn = getQuestionEn(question.id);
  const hasAnswered = selectedKey !== null;
  const isCorrect = selectedKey === question.correctKey;

  const handleChoose = (key: ChoiceKey) => {
    if (hasAnswered) return;
    setSelectedKey(key);
    if (key === question.correctKey) {
      onMastered(entry.questionId);
    }
  };

  const handleNext = () => {
    if (wrongBank.length === 0) {
      setActiveItem(null);
      setSelectedKey(null);
      return;
    }
    const currentIdx = wrongBank.findIndex(
      (item) => item.questionId === entry.questionId
    );
    const nextIdx = currentIdx >= 0 ? (currentIdx + 1) % wrongBank.length : 0;
    const nextEntry = wrongBank[nextIdx];
    setActiveItem(pickItemById(nextEntry.questionId, wrongBank));
    setSelectedKey(null);
  };

  const handleRetrySame = () => {
    setSelectedKey(null);
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="hero-mesh relative mb-6 overflow-hidden rounded-3xl bg-[#881337] bg-gradient-to-br from-[#881337] via-[#BE123C] to-[#DB2777] p-6 text-white shadow-[0_20px_50px_-15px_rgba(190,18,60,0.45)] ring-1 ring-white/15 sm:p-7">
        <HeroMathDecor variant="wrong-review" />
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-editorial text-3xl font-bold text-white drop-shadow-xs">
              <BilingualText
                variant="hero"
                vi="Luyện lại câu sai & bỏ trống"
                en="Review Missed & Blank Questions"
              />
            </h1>
            <p className="mt-1 text-sm text-rose-100">
              <BilingualText
                variant="hero"
                vi="Trả lời đúng để đánh dấu đã nắm vững và tự động xóa câu khỏi danh sách."
                en="Answer correctly to mark as mastered and remove it from your review queue."
              />
            </p>
          </div>
          <div className="font-display font-mono-num rounded-2xl border border-white/25 bg-slate-950/40 px-4 py-3 text-xs font-bold text-white shadow-lg backdrop-blur-md">
            {lang === 'en' ? 'Remaining: ' : 'Còn lại: '}
            <span className="text-base text-rose-200">{wrongBank.length}</span>{' '}
            {lang === 'en' ? 'qs' : 'câu'}
          </div>
        </div>
      </div>

      {group && (
        <div className="mb-4 rounded-2xl border border-[#E6E1D8] border-l-4 border-l-[#1D4ED8] bg-[#F3EFE8]/95 p-5 shadow-xs dark:border-slate-800 dark:border-l-sky-500 dark:bg-slate-900/95">
          <div className="mb-1.5 text-xs font-bold tracking-wide text-[#1D4ED8] uppercase dark:text-sky-400">
            {lang === 'en' ? 'Original Context' : 'Ngữ cảnh gốc'} ·{' '}
            <BilingualText inline vi={group.label} en={groupEn?.label} />
          </div>
          <BilingualMathText
            vi={group.sharedStem}
            en={groupEn?.sharedStem}
            className="text-sm text-[#131B2E] dark:text-slate-100"
          />
        </div>
      )}

      <article
        key={entry.questionId}
        style={{ '--stagger': 1 } as React.CSSProperties}
        className="animate-stagger rounded-2xl border border-[#E6E1D8] bg-white/95 p-5 shadow-xs backdrop-blur-xs sm:p-7 dark:border-slate-800 dark:bg-slate-900/90"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[#F3EFE8] px-2.5 py-1 text-xs font-semibold text-[#131B2E] dark:bg-slate-800 dark:text-slate-200">
              <BilingualText inline vi={exam.semester} en={metaEn?.semester} /> ·{' '}
              {lang === 'en' ? 'Code' : 'Mã đề'} {exam.examCode}
            </span>
            <span className="font-mono-num rounded-lg bg-[#EFF4FF] px-2.5 py-1 text-xs font-bold text-[#1D4ED8] dark:bg-sky-950/60 dark:text-sky-300">
              {lang === 'en' ? `Question ${question.number}` : `Câu ${question.number}`}
            </span>
          </div>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              entry.reason === 'wrong'
                ? 'bg-[#FFF1F2] text-[#BE123C] dark:bg-rose-950/60 dark:text-rose-300'
                : 'bg-[#FFFBEB] text-[#B45309] dark:bg-amber-950/60 dark:text-amber-300'
            }`}
          >
            {entry.reason === 'wrong'
              ? lang === 'en'
                ? `Previously wrong (${entry.lastSelected ?? '?'})`
                : `Lần trước chọn sai (${entry.lastSelected ?? '?'})`
              : lang === 'en'
                ? 'Previously blank'
                : 'Lần trước bỏ trống'}
          </span>
        </div>

        <BilingualMathText
          vi={question.prompt}
          en={qEn?.prompt}
          className="mb-5 text-base font-medium text-[#131B2E] dark:text-slate-100"
        />

        <div className="space-y-2.5">
          {question.choices.map((choice) => {
            const isChoiceSelected = selectedKey === choice.key;
            const isChoiceCorrect = choice.key === question.correctKey;

            let cardStyle =
              'border-[#E6E1D8] bg-[#FAF8F5]/60 text-[#131B2E] hover:border-[#1D4ED8]/50 hover:bg-white dark:border-slate-700/80 dark:bg-slate-950/50 dark:text-slate-100 dark:hover:border-sky-500/60 dark:hover:bg-slate-800/80';
            let keyStyle =
              'bg-white text-[#4B5568] ring-1 ring-[#E6E1D8] dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700';

            if (hasAnswered) {
              if (isChoiceCorrect) {
                cardStyle =
                  'animate-pop border-[#047857] bg-[#ECFDF5] text-[#131B2E] ring-1 ring-[#047857]/20 dark:border-emerald-500/60 dark:bg-emerald-950/45 dark:text-slate-100';
                keyStyle = 'bg-[#047857] text-white dark:bg-emerald-600';
              } else if (isChoiceSelected) {
                cardStyle =
                  'animate-shake border-[#BE123C] bg-[#FFF1F2] text-[#131B2E] ring-1 ring-[#BE123C]/20 dark:border-rose-500/60 dark:bg-rose-950/45 dark:text-slate-100';
                keyStyle = 'bg-[#BE123C] text-white dark:bg-rose-600';
              } else {
                cardStyle =
                  'border-[#E6E1D8] bg-[#FAF8F5]/40 text-[#4B5568] dark:border-slate-800 dark:bg-slate-950/30 dark:text-slate-500';
              }
            }

            return (
              <button
                key={choice.key}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleChoose(choice.key)}
                className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left transition-all ${cardStyle} ${
                  hasAnswered ? 'cursor-default' : 'active:scale-[0.995]'
                }`}
              >
                <span
                  className={`font-mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${keyStyle}`}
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
          <div className="animate-stagger mt-6 space-y-4">
            <div
              className={`flex items-start gap-2.5 rounded-xl border p-4 text-sm font-semibold ${
                isCorrect
                  ? 'border-[#047857]/30 bg-[#ECFDF5] text-[#047857] dark:border-emerald-500/40 dark:bg-emerald-950/45 dark:text-emerald-300'
                  : 'border-[#BE123C]/30 bg-[#FFF1F2] text-[#BE123C] dark:border-rose-500/40 dark:bg-rose-950/45 dark:text-rose-300'
              }`}
            >
              {isCorrect ? (
                <>
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'en'
                      ? 'Correct! This question has been removed from your review list.'
                      : 'Chính xác! Câu này đã được xóa khỏi danh sách cần ôn.'}
                  </span>
                </>
              ) : (
                <>
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'en'
                      ? `Not quite (correct answer is ${question.correctKey}). Kept in your review list.`
                      : `Chưa chính xác (đáp án đúng là ${question.correctKey}). Câu này vẫn được giữ lại để bạn ôn tiếp.`}
                  </span>
                </>
              )}
            </div>

            <div className="rounded-xl border border-[#E6E1D8] bg-[#FAF8F5] p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="mb-1.5 text-xs font-bold tracking-wide text-[#1D4ED8] uppercase dark:text-sky-400">
                {lang === 'en' ? 'Worked Solution' : 'Lời giải chi tiết'}
              </div>
              <BilingualMathText
                vi={question.explanation}
                en={qEn?.explanation}
                className="text-sm text-[#131B2E] dark:text-slate-100"
              />
            </div>

            <TopicStudyStrip
              topicId={question.topic}
              onNavigateToTheory={onNavigateToTheory}
              onNavigateToComputation={onNavigateToComputation}
            />

            <div className="flex flex-wrap justify-end gap-2.5">
              {!isCorrect && (
                <button
                  type="button"
                  onClick={handleRetrySame}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1D8] bg-white px-4 py-2.5 text-sm font-semibold text-[#131B2E] hover:bg-[#FAF8F5] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  {lang === 'en' ? 'Retry this question' : 'Thử lại câu này'}
                </button>
              )}
              <button
                type="button"
                onClick={handleNext}
                className="btn-shimmer inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4338CA] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20"
              >
                <span>
                  {wrongBank.length === 0
                    ? lang === 'en'
                      ? 'Finish Review'
                      : 'Hoàn tất ôn tập'
                    : lang === 'en'
                      ? 'Next Question'
                      : 'Câu tiếp theo'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </article>
    </section>
  );
};
