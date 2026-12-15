import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Scale,
  Sparkles,
} from 'lucide-react';
import { getExamMetaEn } from '../data/exams/translations_en';
import { BilingualText, useLanguage } from '../lib/i18n';
import type { Exam, ExamBestRecord } from '../types/exam';
import { HeroMathDecor } from './HeroMathDecor';

interface ExamListProps {
  exams: Exam[];
  examBests: Record<string, ExamBestRecord>;
  examPracticeCounts: Record<string, number>;
  onStartExam: (examId: string) => void;
  onStartPractice: (examId: string) => void;
}

const CARD_ACCENTS = [
  'from-[#1D4ED8] via-[#4F46E5] to-[#0EA5E9]',
  'from-[#047857] via-[#059669] to-[#14B8A6]',
  'from-[#6D28D9] via-[#7C3AED] to-[#EC4899]',
  'from-[#B45309] via-[#D97706] to-[#F59E0B]',
  'from-[#0369A1] via-[#2563EB] to-[#6366F1]',
];

export const ExamList: React.FC<ExamListProps> = ({
  exams,
  examBests,
  examPracticeCounts,
  onStartExam,
  onStartPractice,
}) => {
  const { lang } = useLanguage();

  const attemptedCount = exams.filter((e) => Boolean(examBests[e.id])).length;
  const totalQuestions = exams.reduce((acc, e) => acc + e.totalQuestions, 0);
  const totalPracticed = exams.reduce(
    (acc, e) => acc + (examPracticeCounts[e.id] ?? 0),
    0
  );
  const highestScore = exams.reduce((best, e) => {
    const score = examBests[e.id]?.bestScore ?? 0;
    return score > best ? score : best;
  }, 0);

  return (
    <section className="mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-9">
      {/* Showcase Hero Banner */}
      <div className="hero-mesh relative mb-8 overflow-hidden rounded-3xl bg-[#0F172A] bg-gradient-to-br from-[#0F172A] via-[#1D4ED8] to-[#0284C7] p-6 text-white shadow-[0_20px_50px_-15px_rgba(29,78,216,0.45)] ring-1 ring-white/15 sm:p-8">
        <HeroMathDecor variant="exams" />
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-sky-100 ring-1 ring-white/25 backdrop-blur-xs">
              <FileText className="h-3.5 w-3.5 text-sky-200" aria-hidden="true" />
              <BilingualText
                inline
                variant="hero"
                vi="Ngân hàng 5 đề thi gốc MT1007"
                en="5 Official MT1007 Final Exams"
              />
            </span>
            <h1 className="font-editorial mt-3.5 text-3xl leading-tight font-bold text-white drop-shadow-xs sm:text-4xl">
              <BilingualText
                variant="hero"
                vi="Luyện đề thi Cuối kỳ Đại số tuyến tính"
                en="Linear Algebra Final Exam Practice"
              />
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-blue-100 sm:text-base">
              {lang === 'en' ? (
                <>
                  Choose <strong className="text-white">Practice Mode</strong> (instant
                  grading &amp; step-by-step solutions per question) or{' '}
                  <strong className="text-white">Timed Exam</strong> (
                  <span className="font-mono-num font-semibold text-white">70</span>{' '}
                  minutes with official grading).
                </>
              ) : (
                <>
                  Chọn chế độ <strong className="text-white">Luyện tập</strong> (chấm
                  ngay từng câu không giới hạn thời gian) hoặc{' '}
                  <strong className="text-white">Thi thử</strong> trọn đề{' '}
                  <span className="font-mono-num font-semibold text-white">70</span>{' '}
                  phút kèm lời giải chi tiết.
                </>
              )}
            </p>

            {/* Quick Live Stats Bento Strip */}
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <div className="rounded-2xl bg-white/12 px-3.5 py-3 ring-1 ring-white/20 backdrop-blur-sm transition-colors hover:bg-white/16">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-sky-200">
                  <FileText className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Total Bank' : 'Kho đề thi'}</span>
                </div>
                <div className="font-display font-mono-num mt-1 text-xl font-extrabold text-white">
                  {exams.length}{' '}
                  <span className="text-xs font-medium text-blue-100">
                    ({totalQuestions} {lang === 'en' ? 'qs' : 'câu'})
                  </span>
                </div>
              </div>
              <div className="rounded-2xl bg-white/12 px-3.5 py-3 ring-1 ring-white/20 backdrop-blur-sm transition-colors hover:bg-white/16">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-sky-200">
                  <Clock className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Exams Tested' : 'Đã thi thử'}</span>
                </div>
                <div className="font-display font-mono-num mt-1 text-xl font-extrabold text-white">
                  {attemptedCount}/{exams.length}
                </div>
              </div>
              <div className="rounded-2xl bg-white/12 px-3.5 py-3 ring-1 ring-white/20 backdrop-blur-sm transition-colors hover:bg-white/16">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-sky-200">
                  <BookOpenCheck className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Practiced' : 'Câu đã luyện'}</span>
                </div>
                <div className="font-display font-mono-num mt-1 text-xl font-extrabold text-white">
                  {totalPracticed}/{totalQuestions}
                </div>
              </div>
              <div className="rounded-2xl bg-white/12 px-3.5 py-3 ring-1 ring-white/20 backdrop-blur-sm transition-colors hover:bg-white/16">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-sky-200">
                  <Award className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Top Score' : 'Điểm cao nhất'}</span>
                </div>
                <div className="font-display font-mono-num mt-1 text-xl font-extrabold text-emerald-300">
                  {attemptedCount > 0 ? highestScore.toFixed(2) : '—'}
                </div>
              </div>
            </div>
          </div>

          <div className="shrink-0 rounded-2xl border border-white/25 bg-slate-950/45 px-5 py-4.5 text-xs text-blue-100 shadow-lg backdrop-blur-md sm:text-sm lg:w-76">
            <div className="mb-2.5 flex items-center gap-2 font-semibold text-white">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-sky-400/20 ring-1 ring-sky-300/35">
                <Scale className="h-3.5 w-3.5 text-sky-200" aria-hidden="true" />
              </span>
              <BilingualText
                inline
                variant="hero"
                vi="Quy chế chấm điểm MT1007"
                en="MT1007 Grading Rule"
              />
            </div>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span className="font-mono-num min-w-[3.4rem] rounded-md bg-emerald-500/25 px-2 py-0.5 text-center font-bold text-emerald-200 ring-1 ring-emerald-400/35">
                  +10/22
                </span>
                <span>
                  {lang === 'en' ? 'per correct (≈ +0.45)' : 'mỗi câu đúng (≈ +0.45)'}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="font-mono-num min-w-[3.4rem] rounded-md bg-rose-500/25 px-2 py-0.5 text-center font-bold text-rose-200 ring-1 ring-rose-400/35">
                  −2/22
                </span>
                <span>
                  {lang === 'en'
                    ? 'per wrong (−1/5 penalty)'
                    : 'mỗi câu sai (−1/5 điểm câu)'}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="font-mono-num min-w-[3.4rem] rounded-md bg-amber-500/25 px-2 py-0.5 text-center font-bold text-amber-200 ring-1 ring-amber-400/35">
                  0
                </span>
                <span>
                  {lang === 'en' ? 'if blank · Floor 0.00' : 'bỏ trống · Sàn 0.00'}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Exam Cards Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {exams.map((exam, idx) => {
          const metaEn = getExamMetaEn(exam.id);
          const record = examBests[exam.id];
          const hasAttempt = Boolean(record);
          const practiceDone = examPracticeCounts[exam.id] ?? 0;
          const practicePct = Math.round((practiceDone / exam.totalQuestions) * 100);
          const accent = CARD_ACCENTS[idx % CARD_ACCENTS.length];

          return (
            <article
              key={exam.id}
              style={{ '--stagger': idx } as React.CSSProperties}
              className="card-lift animate-stagger group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E6E1D8] bg-white/95 shadow-xs backdrop-blur-xs hover:border-[#1D4ED8]/40 dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-sky-500/50"
            >
              {/* Subtle Ambient Corner Hover Glow */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-14 -right-14 h-36 w-36 rounded-full bg-gradient-to-br ${accent} opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-15`}
              />

              {/* Colored Top Strip */}
              <div className={`h-2 w-full bg-gradient-to-r ${accent}`} />

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF4FF] px-2.5 py-1 text-xs font-semibold text-[#1D4ED8] dark:bg-sky-950/60 dark:text-sky-300">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      <BilingualText inline vi={exam.semester} en={metaEn?.semester} />
                    </span>
                    <span className="font-mono-num rounded-lg border border-[#E6E1D8] bg-[#FAF8F5] px-2.5 py-0.5 text-xs font-semibold text-[#4B5568] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                      {lang === 'en' ? 'Code' : 'Mã đề'} {exam.examCode}
                    </span>
                  </div>

                  <h2 className="font-editorial mt-3.5 text-2xl leading-snug font-bold text-[#131B2E] dark:text-slate-100">
                    <BilingualText vi={exam.title} en={metaEn?.title} />
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#4B5568] dark:text-slate-400">
                    {lang === 'en' ? 'Source: ' : 'Nguồn: '}
                    <BilingualText inline vi={exam.source} en={metaEn?.source} />
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-[#4B5568] dark:text-slate-300">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FAF8F5] px-2.5 py-1.5 ring-1 ring-[#E6E1D8] dark:bg-slate-800/70 dark:ring-slate-700/80">
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-sky-400"
                        aria-hidden="true"
                      />
                      <span className="font-mono-num font-semibold text-[#131B2E] dark:text-white">
                        {exam.totalQuestions}
                      </span>{' '}
                      {lang === 'en' ? 'questions' : 'câu'} · {exam.choiceCount}{' '}
                      {lang === 'en' ? 'choices' : 'lựa chọn'} (A–
                      {exam.choiceCount === 5 ? 'E' : 'D'})
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FAF8F5] px-2.5 py-1.5 ring-1 ring-[#E6E1D8] dark:bg-slate-800/70 dark:ring-slate-700/80">
                      <Clock
                        className="h-3.5 w-3.5 text-[#4F46E5] dark:text-indigo-400"
                        aria-hidden="true"
                      />
                      <span className="font-mono-num font-semibold text-[#131B2E] dark:text-white">
                        {exam.durationMinutes}
                      </span>{' '}
                      {lang === 'en' ? 'min' : 'phút'}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FAF8F5] px-2.5 py-1.5 ring-1 ring-[#E6E1D8] dark:bg-slate-800/70 dark:ring-slate-700/80">
                      <Calendar
                        className="h-3.5 w-3.5 text-[#4B5568] dark:text-slate-400"
                        aria-hidden="true"
                      />
                      {exam.examDate}
                    </span>
                  </div>
                </div>

                <div className="mt-6 space-y-3.5 border-t border-[#E6E1D8] pt-4 dark:border-slate-800">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    {hasAttempt && record ? (
                      <div className="flex items-center gap-2">
                        <Award
                          className="h-4 w-4 text-[#047857] dark:text-emerald-400"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="text-[#4B5568] dark:text-slate-400">
                            {lang === 'en' ? 'Best: ' : 'Cao nhất: '}
                          </span>
                          <span className="font-mono-num font-bold text-[#047857] dark:text-emerald-400">
                            {record.bestScore.toFixed(2)}
                          </span>
                          <span className="text-[#4B5568] dark:text-slate-400">
                            {' '}
                            ({lang === 'en' ? 'Latest: ' : 'Gần nhất: '}
                            <span className="font-mono-num font-medium text-[#131B2E] dark:text-slate-200">
                              {record.lastScore.toFixed(2)}
                            </span>
                            )
                          </span>
                        </div>
                      </div>
                    ) : (
                      <span className="font-medium text-[#4B5568] dark:text-slate-400">
                        {lang === 'en' ? 'Not timed-tested yet' : 'Chưa thi thử đề này'}
                      </span>
                    )}

                    {practiceDone > 0 && (
                      <span className="font-mono-num rounded-md bg-[#EFF4FF] px-2 py-0.5 text-[11px] font-semibold text-[#1D4ED8] dark:bg-sky-950/60 dark:text-sky-300">
                        {lang === 'en' ? 'Practiced' : 'Luyện tập'}: {practiceDone}/
                        {exam.totalQuestions}
                      </span>
                    )}
                  </div>

                  {practiceDone > 0 && (
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#F3EFE8] dark:bg-slate-800">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${accent} transition-[width] duration-500 ease-out`}
                        style={{ width: `${practicePct}%` }}
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onStartPractice(exam.id)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#1D4ED8]/30 bg-[#EFF4FF] px-3.5 py-2.5 text-sm font-semibold text-[#1D4ED8] transition-all hover:bg-[#DBEAFE] active:scale-[0.98] dark:border-sky-500/35 dark:bg-sky-950/50 dark:text-sky-300 dark:hover:bg-sky-900/60"
                    >
                      <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                      <span>{lang === 'en' ? 'Practice' : 'Luyện tập'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onStartExam(exam.id)}
                      className="btn-shimmer group/cta inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4338CA] px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 hover:opacity-95"
                    >
                      <span>
                        {hasAttempt
                          ? lang === 'en'
                            ? 'Retake Exam'
                            : 'Thi lại'
                          : lang === 'en'
                            ? 'Timed Exam'
                            : 'Thi thử 70 phút'}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
