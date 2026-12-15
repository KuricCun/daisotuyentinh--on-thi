import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Clock,
  Info,
  Send,
} from 'lucide-react';
import type { ChoiceKey, Exam, ExamQuestion, QuestionGroup } from '../types/exam';
import { getExamMetaEn, getGroupEn, getQuestionEn } from '../data/exams/translations_en';
import { BilingualMathText, BilingualText, useLanguage } from '../lib/i18n';

interface ExamRunnerProps {
  exam: Exam;
  onSubmit: (answers: Record<string, ChoiceKey | undefined>) => void;
  onExit: () => void;
}

interface QuestionBlock {
  group?: QuestionGroup;
  questions: ExamQuestion[];
}

function formatTime(totalSeconds: number): string {
  const clamped = Math.max(0, totalSeconds);
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const ExamRunner: React.FC<ExamRunnerProps> = ({
  exam,
  onSubmit,
  onExit,
}) => {
  const { lang } = useLanguage();
  const metaEn = getExamMetaEn(exam.id);
  const [answers, setAnswers] = useState<Record<string, ChoiceKey | undefined>>({});
  const [secondsLeft, setSecondsLeft] = useState(exam.durationMinutes * 60);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const answersRef = useRef(answers);
  answersRef.current = answers;
  const submittedRef = useRef(false);

  const triggerSubmit = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    onSubmit(answersRef.current);
  }, [onSubmit]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (secondsLeft === 0 && !submittedRef.current) {
      triggerSubmit();
    }
  }, [secondsLeft, triggerSubmit]);

  const blocks = useMemo<QuestionBlock[]>(() => {
    const groupMap = new Map<string, QuestionGroup>(
      exam.groups.map((g) => [g.id, g])
    );
    const result: QuestionBlock[] = [];
    for (const q of exam.questions) {
      const grp = q.groupId ? groupMap.get(q.groupId) : undefined;
      const last = result[result.length - 1];
      if (grp && last && last.group?.id === grp.id) {
        last.questions.push(q);
      } else {
        result.push({ group: grp, questions: [q] });
      }
    }
    return result;
  }, [exam]);

  const answeredCount = useMemo(
    () => exam.questions.filter((q) => Boolean(answers[q.id])).length,
    [answers, exam.questions]
  );
  const blankCount = exam.totalQuestions - answeredCount;
  const answeredPct =
    exam.totalQuestions > 0
      ? Math.round((answeredCount / exam.totalQuestions) * 100)
      : 0;

  const handleToggleChoice = (questionId: string, key: ChoiceKey) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: prev[questionId] === key ? undefined : key,
    }));
  };

  const scrollToQuestion = (questionNumber: number) => {
    const el = document.getElementById(`exam-q-${questionNumber}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isLowTime = secondsLeft <= 180;
  const isWarningTime = !isLowTime && secondsLeft <= 600;

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      {/* Sticky Exam Sub-header */}
      <div className="sticky top-[102px] z-20 mb-6 overflow-hidden rounded-2xl border border-[#E6E1D8]/90 bg-white/90 p-3.5 pb-4.5 shadow-sm backdrop-blur-xl sm:px-5 sm:py-4 sm:pb-5 lg:top-[66px] dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (answeredCount > 0) {
                  setShowExitConfirm(true);
                } else {
                  onExit();
                }
              }}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E6E1D8] bg-[#FAF8F5] px-2.5 py-1.5 text-xs font-semibold text-[#4B5568] transition-all hover:bg-[#F3EFE8] hover:text-[#131B2E] active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-slate-100"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {lang === 'en' ? 'Exit' : 'Thoát'}
            </button>
            <div className="min-w-0">
              <h1 className="font-editorial truncate text-lg font-bold text-[#131B2E] sm:text-xl dark:text-slate-100">
                <BilingualText inline vi={exam.title} en={metaEn?.title} />
              </h1>
              <p className="text-xs text-[#4B5568] dark:text-slate-400">
                {lang === 'en' ? 'Code' : 'Mã đề'}{' '}
                <span className="font-mono-num font-semibold">{exam.examCode}</span> ·{' '}
                {lang === 'en' ? 'Answered' : 'Đã chọn'}{' '}
                <span className="font-mono-num font-semibold text-[#131B2E] dark:text-slate-100">
                  {answeredCount}/{exam.totalQuestions}
                </span>{' '}
                {lang === 'en' ? 'questions' : 'câu'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <div
              data-testid="exam-timer"
              className={`font-mono-num inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-bold sm:text-base ${
                isLowTime
                  ? 'animate-pulse bg-[#FFF1F2] text-[#BE123C] ring-1 ring-[#BE123C]/30 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-500/40'
                  : isWarningTime
                    ? 'bg-[#FFFBEB] text-[#B45309] ring-1 ring-[#B45309]/30 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-500/40'
                    : 'bg-[#F3EFE8] text-[#131B2E] dark:bg-slate-800 dark:text-slate-100'
              }`}
            >
              <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
              {formatTime(secondsLeft)}
            </div>

            <button
              type="button"
              onClick={() => setShowSubmitConfirm(true)}
              className="btn-shimmer inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4338CA] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-600/20"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'en' ? 'Submit' : 'Nộp bài'}</span>
            </button>
          </div>
        </div>
        {/* Live Exam Completion Bar */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1 bg-[#F3EFE8] dark:bg-slate-800"
        >
          <div
            className="h-full bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#06B6D4] transition-[width] duration-300 ease-out"
            style={{ width: `${answeredPct}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_272px] lg:items-start">
        {/* Questions Stream */}
        <div className="min-w-0 space-y-6">
          <div className="flex items-start gap-2.5 rounded-xl border border-[#E6E1D8] bg-[#EFF4FF]/70 px-4 py-3 text-xs text-[#131B2E] sm:text-sm dark:border-blue-800/60 dark:bg-blue-950/40 dark:text-slate-200">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-blue-400" aria-hidden="true" />
            <p>
              {lang === 'en' ? (
                <>
                  <strong>MT1007 Exam Tip:</strong> Click the selected choice again to{' '}
                  <strong>deselect</strong> it (blank answers score{' '}
                  <span className="font-mono-num font-semibold">0</span>, avoiding the{' '}
                  <span className="font-mono-num font-semibold text-[#BE123C] dark:text-rose-400">−2/22</span>{' '}
                  guessing penalty).
                </>
              ) : (
                <>
                  <strong>Mẹo làm bài MT1007:</strong> Nhấp lại vào đáp án đang chọn để{' '}
                  <strong>bỏ chọn</strong> (câu bỏ trống nhận{' '}
                  <span className="font-mono-num font-semibold">0</span> điểm, tránh bị
                  trừ{' '}
                  <span className="font-mono-num font-semibold text-[#BE123C] dark:text-rose-400">−2/22</span>{' '}
                  khi đoán bừa).
                </>
              )}
            </p>
          </div>

          {blocks.map((block, bIdx) => {
            const groupEn = block.group ? getGroupEn(block.group.id) : undefined;
            return (
            <div key={block.group?.id ?? `single-${bIdx}`} className="space-y-4">
              {block.group && (
                <div className="rounded-2xl border border-[#E6E1D8] border-l-4 border-l-[#1D4ED8] bg-[#F3EFE8] p-5 dark:border-slate-700 dark:border-l-blue-500 dark:bg-slate-800/80">
                  <div className="mb-2 text-xs font-bold tracking-wide text-[#1D4ED8] uppercase dark:text-blue-400">
                    <BilingualText inline vi={block.group.label} en={groupEn?.label} />
                  </div>
                  <BilingualMathText
                    vi={block.group.sharedStem}
                    en={groupEn?.sharedStem}
                    className="text-sm text-[#131B2E] sm:text-base dark:text-slate-100"
                  />
                </div>
              )}

              {block.questions.map((question) => {
                const selectedKey = answers[question.id];
                const qEn = getQuestionEn(question.id);
                return (
                  <article
                    key={question.id}
                    id={`exam-q-${question.number}`}
                    className="scroll-mt-36 rounded-2xl border border-[#E6E1D8] bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="font-mono-num inline-flex items-center rounded-lg bg-[#F3EFE8] px-2.5 py-1 text-xs font-bold text-[#131B2E] dark:bg-slate-800 dark:text-slate-100">
                        {lang === 'en' ? `Question ${question.number}` : `Câu ${question.number}`}
                      </span>
                      {selectedKey ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] dark:text-blue-400">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          {lang === 'en' ? `Selected ${selectedKey}` : `Đã chọn ${selectedKey}`}
                        </span>
                      ) : (
                        <span className="text-xs text-[#4B5568] dark:text-slate-400">
                          {lang === 'en' ? 'Unanswered' : 'Chưa chọn'}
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
                        const isSelected = selectedKey === choice.key;
                        return (
                          <button
                            key={choice.key}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => handleToggleChoice(question.id, choice.key)}
                            className={`flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-all active:scale-[0.995] ${
                              isSelected
                                ? 'border-[#1D4ED8] bg-[#EFF4FF] text-[#131B2E] ring-1 ring-[#1D4ED8]/20 dark:border-blue-500 dark:bg-blue-950/50 dark:text-slate-100 dark:ring-blue-400/25'
                                : 'border-[#E6E1D8] bg-[#FAF8F5]/60 text-[#131B2E] hover:border-[#1D4ED8]/50 hover:bg-white dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:border-blue-500/60 dark:hover:bg-slate-800'
                            }`}
                          >
                            <span
                              className={`font-mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                                isSelected
                                  ? 'bg-[#1D4ED8] text-white'
                                  : 'bg-white text-[#4B5568] ring-1 ring-[#E6E1D8] dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700'
                              }`}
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
                  </article>
                );
              })}
            </div>
            );
          })}
        </div>

        {/* Sticky 22-question Navigator */}
        <aside className="rounded-2xl border border-[#E6E1D8] bg-white p-5 shadow-xs lg:sticky lg:top-36 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#131B2E] dark:text-slate-100">
              {lang === 'en' ? 'Question Map' : 'Bảng câu hỏi'}
            </h2>
            <span className="font-mono-num text-xs font-semibold text-[#4B5568] dark:text-slate-400">
              {answeredCount}/{exam.totalQuestions}
            </span>
          </div>

          <div className="grid grid-cols-6 gap-2 sm:grid-cols-11 lg:grid-cols-5">
            {exam.questions.map((q) => {
              const sel = answers[q.id];
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => scrollToQuestion(q.number)}
                  title={
                    sel
                      ? lang === 'en'
                        ? `Q${q.number}: Selected ${sel}`
                        : `Câu ${q.number}: Đã chọn ${sel}`
                      : lang === 'en'
                        ? `Q${q.number}: Blank`
                        : `Câu ${q.number}: Chưa chọn`
                  }
                  className={`font-mono-num flex h-9 items-center justify-center rounded-lg text-xs font-bold transition-all hover:scale-105 ${
                    sel
                      ? 'bg-gradient-to-br from-[#2563EB] to-[#4338CA] text-white shadow-xs'
                      : 'border border-[#E6E1D8] bg-[#FAF8F5] text-[#4B5568] hover:border-[#1D4ED8]/50 hover:text-[#131B2E] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-blue-500/60 dark:hover:text-slate-100'
                  }`}
                >
                  {q.number}
                </button>
              );
            })}
          </div>

          <div className="mt-4 space-y-2 border-t border-[#E6E1D8] pt-4 text-xs text-[#4B5568] dark:border-slate-800 dark:text-slate-400">
            <div className="flex items-center justify-between">
              <span>{lang === 'en' ? 'Answered' : 'Đã trả lời'}</span>
              <span className="font-mono-num font-semibold text-[#1D4ED8] dark:text-blue-400">
                {answeredCount} {lang === 'en' ? 'qs' : 'câu'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>{lang === 'en' ? 'Blank' : 'Đang bỏ trống'}</span>
              <span className="font-mono-num font-semibold text-[#131B2E] dark:text-slate-200">
                {blankCount} {lang === 'en' ? 'qs' : 'câu'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowSubmitConfirm(true)}
            className="btn-shimmer mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4338CA] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{lang === 'en' ? 'Submit Now' : 'Nộp bài ngay'}</span>
          </button>
        </aside>
      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#131B2E]/45 p-4 backdrop-blur-[2px] dark:bg-slate-950/75"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E6E1D8] bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-slate-900">
            <h3
              id="submit-dialog-title"
              className="font-editorial text-2xl font-bold text-[#131B2E] dark:text-slate-100"
            >
              {lang === 'en' ? 'Submit exam?' : 'Xác nhận nộp bài?'}
            </h3>
            <p className="mt-2 text-sm text-[#4B5568] dark:text-slate-300">
              {lang === 'en' ? 'You answered ' : 'Bạn đã chọn '}
              <span className="font-mono-num font-bold text-[#131B2E] dark:text-slate-100">
                {answeredCount}/{exam.totalQuestions}
              </span>{' '}
              {lang === 'en' ? 'questions' : 'câu hỏi'}
              {blankCount > 0 && (
                <>
                  {' '}
                  (
                  <span className="font-mono-num font-bold text-[#B45309] dark:text-amber-400">
                    {blankCount}
                  </span>{' '}
                  {lang === 'en'
                    ? 'blank questions will score 0 and be saved to Review Mistakes'
                    : 'câu bỏ trống sẽ tính 0 điểm và lưu vào mục Luyện lại câu sai'}
                  )
                </>
              )}
              .
            </p>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowSubmitConfirm(false)}
                className="rounded-xl border border-[#E6E1D8] bg-white px-4 py-2 text-sm font-semibold text-[#4B5568] hover:bg-[#FAF8F5] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                {lang === 'en' ? 'Continue' : 'Làm tiếp'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowSubmitConfirm(false);
                  triggerSubmit();
                }}
                className="rounded-xl bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E40AF]"
              >
                {lang === 'en' ? 'Confirm Submit' : 'Xác nhận nộp bài'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirmation Modal */}
      {showExitConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#131B2E]/45 p-4 backdrop-blur-[2px] dark:bg-slate-950/75"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E6E1D8] bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-slate-900">
            <div className="mb-2 flex items-center gap-2 text-[#B45309] dark:text-amber-400">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              <h3
                id="exit-dialog-title"
                className="font-editorial text-xl font-bold text-[#131B2E] dark:text-slate-100"
              >
                {lang === 'en' ? 'Leave this exam?' : 'Thoát khỏi đề thi?'}
              </h3>
            </div>
            <p className="text-sm text-[#4B5568] dark:text-slate-300">
              {lang === 'en'
                ? 'Your current answers are not submitted and will not be graded or saved.'
                : 'Bài làm hiện tại chưa được nộp và sẽ không được chấm điểm hay lưu lại.'}
            </p>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="rounded-xl border border-[#E6E1D8] bg-white px-4 py-2 text-sm font-semibold text-[#4B5568] hover:bg-[#FAF8F5] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                {lang === 'en' ? 'Stay' : 'Ở lại làm bài'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowExitConfirm(false);
                  onExit();
                }}
                className="rounded-xl bg-[#BE123C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#9F1239]"
              >
                {lang === 'en' ? 'Exit Exam' : 'Thoát đề'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
