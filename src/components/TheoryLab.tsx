import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  CheckCircle2,
  Flame,
  FunctionSquare,
  Lightbulb,
  ListChecks,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { THEORY_CHAPTERS } from '../data/theory';
import { getChapterTheme } from '../lib/chapterTheme';
import {
  CHAPTER_FREQUENCY,
  getTheoryCardFrequency,
  getTheoryQuizFrequency,
} from '../lib/examFrequency';
import { BilingualMathText, BilingualText, useLanguage } from '../lib/i18n';
import {
  loadTheoryQuizAnswers,
  saveTheoryQuizAnswers,
  type TheoryQuizChoiceKey,
} from '../lib/storage';
import type { TopicId } from '../types/exam';
import { HeroMathDecor } from './HeroMathDecor';
import { ProgressRing } from './ProgressRing';

type TheorySubTab = 'cards' | 'quiz';

export interface TheoryNavigationTarget {
  topicId: TopicId;
  subTab: 'cards' | 'quiz';
  requestId: number;
}

export const TheoryLab: React.FC<{
  navigationTarget?: TheoryNavigationTarget | null;
}> = ({ navigationTarget } = {}) => {
  const { lang } = useLanguage();
  const [highFreqOnly, setHighFreqOnly] = useState<boolean>(() =>
    navigationTarget && !CHAPTER_FREQUENCY[navigationTarget.topicId].isHighFreq
      ? false
      : true
  );
  const [selectedChapterId, setSelectedChapterId] = useState<TopicId>(
    () =>
      navigationTarget?.topicId ??
      THEORY_CHAPTERS.find((c) => CHAPTER_FREQUENCY[c.id].isHighFreq)?.id ??
      THEORY_CHAPTERS[0].id
  );
  const [subTab, setSubTab] = useState<TheorySubTab>(
    () => navigationTarget?.subTab ?? 'cards'
  );
  const [quizAnswers, setQuizAnswers] = useState<Record<string, TheoryQuizChoiceKey>>(
    () => loadTheoryQuizAnswers()
  );

  useEffect(() => {
    if (!navigationTarget) return;
    setSelectedChapterId(navigationTarget.topicId);
    setSubTab(navigationTarget.subTab);
    if (!CHAPTER_FREQUENCY[navigationTarget.topicId].isHighFreq) {
      setHighFreqOnly(false);
    }
  }, [navigationTarget?.requestId]);

  const visibleChapters = useMemo(
    () =>
      highFreqOnly
        ? THEORY_CHAPTERS.filter((ch) => CHAPTER_FREQUENCY[ch.id].isHighFreq)
        : THEORY_CHAPTERS,
    [highFreqOnly]
  );

  const activeChapter = useMemo(
    () =>
      visibleChapters.find((c) => c.id === selectedChapterId) ??
      visibleChapters[0] ??
      THEORY_CHAPTERS[0],
    [visibleChapters, selectedChapterId]
  );

  const activeTheme = getChapterTheme(activeChapter.id);
  const activeFreq = CHAPTER_FREQUENCY[activeChapter.id];

  const visibleCards = useMemo(
    () =>
      highFreqOnly
        ? activeChapter.cards.filter(
            (card) => getTheoryCardFrequency(activeChapter.id, card.id).isHighFreq
          )
        : activeChapter.cards,
    [activeChapter, highFreqOnly]
  );

  const visibleQuizzes = useMemo(
    () =>
      highFreqOnly
        ? activeChapter.quizzes.filter(
            (q) => getTheoryQuizFrequency(activeChapter.id, q.id).isHighFreq
          )
        : activeChapter.quizzes,
    [activeChapter, highFreqOnly]
  );

  const quizTotals = useMemo(() => {
    let all = 0;
    let highFreq = 0;
    for (const ch of THEORY_CHAPTERS) {
      all += ch.quizzes.length;
      for (const q of ch.quizzes) {
        if (getTheoryQuizFrequency(ch.id, q.id).isHighFreq) {
          highFreq += 1;
        }
      }
    }
    return { all, highFreq };
  }, []);

  const globalStats = useMemo(() => {
    let total = 0;
    let answered = 0;
    let correct = 0;
    for (const ch of visibleChapters) {
      for (const q of ch.quizzes) {
        if (highFreqOnly && !getTheoryQuizFrequency(ch.id, q.id).isHighFreq) {
          continue;
        }
        total += 1;
        const picked = quizAnswers[q.id];
        if (picked) {
          answered += 1;
          if (picked === q.correctKey) correct += 1;
        }
      }
    }
    return { total, answered, correct };
  }, [visibleChapters, highFreqOnly, quizAnswers]);

  const chapterStats = useMemo(() => {
    const total = visibleQuizzes.length;
    let answered = 0;
    let correct = 0;
    for (const q of visibleQuizzes) {
      const picked = quizAnswers[q.id];
      if (picked) {
        answered += 1;
        if (picked === q.correctKey) correct += 1;
      }
    }
    return { total, answered, correct };
  }, [visibleQuizzes, quizAnswers]);

  const handleToggleHighFreq = () => {
    setHighFreqOnly((prev) => {
      const next = !prev;
      if (next && !CHAPTER_FREQUENCY[selectedChapterId].isHighFreq) {
        const firstHigh = THEORY_CHAPTERS.find(
          (ch) => CHAPTER_FREQUENCY[ch.id].isHighFreq
        );
        if (firstHigh) setSelectedChapterId(firstHigh.id);
      }
      return next;
    });
  };

  const handleSelectQuizAnswer = (quizId: string, choice: TheoryQuizChoiceKey) => {
    setQuizAnswers((prev) => {
      const next = { ...prev, [quizId]: choice };
      saveTheoryQuizAnswers(next);
      return next;
    });
  };

  const handleResetChapterQuiz = () => {
    setQuizAnswers((prev) => {
      const next = { ...prev };
      for (const q of visibleQuizzes) {
        delete next[q.id];
      }
      saveTheoryQuizAnswers(next);
      return next;
    });
  };

  const globalPct =
    globalStats.total > 0
      ? Math.round((globalStats.answered / globalStats.total) * 100)
      : 0;

  return (
    <section className="mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-9">
      {/* Showcase Hero Banner */}
      <div className="hero-mesh relative mb-7 overflow-hidden rounded-3xl bg-[#312E81] bg-gradient-to-br from-[#1E1B4B] via-[#4338CA] to-[#7C3AED] p-6 text-white shadow-[0_20px_50px_-15px_rgba(67,56,202,0.5)] ring-1 ring-white/15 sm:p-8">
        <HeroMathDecor variant="theory" />
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-indigo-100 ring-1 ring-white/25 backdrop-blur-xs">
              <BookMarked className="h-3.5 w-3.5 text-fuchsia-200" aria-hidden="true" />
              <BilingualText
                inline
                variant="hero"
                vi="Tổng hợp trọng tâm từ Slide Chủ đề 2–10 · 90 câu Quiz"
                en="Key Concepts from Slides 2–10 · 90 Theory Quizzes"
              />
            </span>
            <h1 className="font-editorial mt-3.5 text-3xl leading-tight font-bold text-white drop-shadow-xs sm:text-4xl">
              <BilingualText
                variant="hero"
                vi="Luyện lý thuyết & Bẫy đề thi"
                en="Theory Summary & Exam Traps"
              />
            </h1>
            <p className="mt-2 text-sm text-indigo-100 sm:text-base">
              <BilingualText
                variant="hero"
                vi="Chọn từng chương để ôn lại công thức cốt lõi, nhận diện lỗi dễ mất điểm và làm 15 câu trắc nghiệm lý thuyết mỗi chương."
                en="Select any chapter to review core theorems, common pitfalls, and 15 conceptual quiz questions per chapter."
              />
            </p>

            {/* HK261 High-Frequency Filter Toggle */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                data-testid="theory-highfreq-toggle"
                aria-pressed={highFreqOnly}
                onClick={handleToggleHighFreq}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all active:scale-[0.98] ${
                  highFreqOnly
                    ? 'bg-gradient-to-r from-amber-400 to-rose-500 text-slate-950 shadow-md shadow-rose-950/30 ring-1 ring-white/40'
                    : 'bg-white/15 text-white ring-1 ring-white/25 hover:bg-white/25'
                }`}
              >
                <Flame className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'en'
                    ? 'High-Freq Exam Only (>50%)'
                    : 'Chỉ hiện dạng ra thi (>50%)'}
                </span>
                <span
                  className={`font-mono-num rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                    highFreqOnly
                      ? 'bg-slate-950/20 text-slate-950'
                      : 'bg-white/20 text-white'
                  }`}
                >
                  {highFreqOnly
                    ? `${quizTotals.highFreq}/${quizTotals.all}`
                    : `${quizTotals.all}`}
                </span>
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-3 py-1.5 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-300/30 backdrop-blur-xs">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {lang === 'en' ? 'HK261 Syllabus Aligned' : 'Chuẩn giảm tải HK261'}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-white/25 bg-slate-950/45 p-4 text-xs shadow-lg backdrop-blur-md lg:w-80">
            <ProgressRing
              value={globalPct}
              size={76}
              strokeWidth={7}
              gradientId="theory-mastery-ring"
              fromColor="#34D399"
              toColor="#38BDF8"
              label={
                <span className="font-display font-mono-num text-base font-extrabold text-white">
                  {globalPct}%
                </span>
              }
              sublabel={
                <span className="text-[9px] font-semibold tracking-wider text-indigo-200 uppercase">
                  Quiz
                </span>
              }
            />
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="text-xs font-bold text-white">
                {lang === 'en' ? 'Quiz Mastery' : 'Tiến độ Quiz tổng'}
              </div>
              <div className="font-mono-num text-sm font-bold text-indigo-100">
                {globalStats.answered}/{globalStats.total}{' '}
                <span className="text-[11px] font-medium text-indigo-200">
                  {lang === 'en' ? 'done' : 'câu'}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-white/15 pt-1.5 text-[11px] text-indigo-200">
                <span>
                  {lang === 'en' ? 'Correct' : 'Đúng'}:{' '}
                  <strong className="font-mono-num text-emerald-300">
                    {globalStats.correct}
                  </strong>
                </span>
                <span>
                  {lang === 'en' ? 'Acc' : 'Chuẩn'}:{' '}
                  <strong className="font-mono-num text-white">
                    {globalStats.answered > 0
                      ? `${Math.round((globalStats.correct / globalStats.answered) * 100)}%`
                      : '—'}
                  </strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[290px_minmax(0,1fr)] lg:items-start">
        {/* Chapter Selector */}
        <aside className="rounded-2xl border border-[#E6E1D8] bg-white/95 p-3 shadow-xs backdrop-blur-xs lg:sticky lg:top-24 dark:border-slate-800 dark:bg-slate-900/90">
          <div className="flex items-center justify-between gap-2 px-2.5 py-2">
            <span className="text-xs font-bold tracking-wide text-[#4B5568] uppercase dark:text-slate-400">
              {visibleChapters.length}{' '}
              {lang === 'en' ? 'Chapters' : 'Chuyên đề'}
            </span>
            <span className="rounded-full bg-[#EFF4FF] px-2 py-0.5 text-[10px] font-bold text-[#1D4ED8] dark:bg-sky-950/60 dark:text-sky-300">
              {highFreqOnly
                ? lang === 'en'
                  ? '>50% Exam'
                  : 'Trọng tâm thi'
                : lang === 'en'
                  ? 'All'
                  : 'Tất cả'}
            </span>
          </div>
          <div className="space-y-1.5">
            {visibleChapters.map((chapter, idx) => {
              const isSelected = chapter.id === activeChapter.id;
              const theme = getChapterTheme(chapter.id);
              const freq = CHAPTER_FREQUENCY[chapter.id];
              const chapterQuizzes = highFreqOnly
                ? chapter.quizzes.filter(
                    (q) => getTheoryQuizFrequency(chapter.id, q.id).isHighFreq
                  )
                : chapter.quizzes;
              let answered = 0;
              let correct = 0;
              for (const q of chapterQuizzes) {
                const picked = quizAnswers[q.id];
                if (picked) {
                  answered += 1;
                  if (picked === q.correctKey) correct += 1;
                }
              }
              const pct =
                chapterQuizzes.length > 0
                  ? Math.round((answered / chapterQuizzes.length) * 100)
                  : 0;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setSelectedChapterId(chapter.id)}
                  className={`w-full rounded-xl px-3 py-2.5 text-left transition-all ${
                    isSelected
                      ? `${theme.activeBg} ${theme.activeText} ${theme.activeRing}`
                      : 'text-[#131B2E] hover:bg-[#FAF8F5] dark:text-slate-200 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-num text-[11px] font-bold uppercase opacity-80">
                      {lang === 'en' ? `Part ${idx + 1}` : `Phần ${idx + 1}`} ·{' '}
                      {(lang === 'en' ? chapter.slideRefEn : chapter.slideRef)
                        .split('·')[0]
                        .trim()}
                    </span>
                    <span className="font-mono-num text-[11px] font-semibold">
                      {answered > 0 ? (
                        <span className="text-[#047857] dark:text-emerald-400">
                          {correct}/{chapterQuizzes.length}{' '}
                          {lang === 'en' ? 'ok' : 'đúng'}
                        </span>
                      ) : (
                        <span className="opacity-70">
                          {chapterQuizzes.length} {lang === 'en' ? 'qs' : 'câu'}
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="mt-0.5 text-sm leading-snug font-semibold">
                    <BilingualText
                      vi={chapter.title}
                      en={chapter.titleEn}
                      enClassName="mt-0.5 text-xs"
                    />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${freq.badgeClass}`}
                    >
                      {lang === 'en' ? freq.labelEn : freq.labelVi}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/5 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${theme.barGradient} transition-[width] duration-500 ease-out`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Chapter Content */}
        <div className="min-w-0 space-y-5">
          <div className="overflow-hidden rounded-2xl border border-[#E6E1D8] bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
            <div className={`h-1.5 w-full bg-gradient-to-r ${activeTheme.stripGradient}`} />
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${activeTheme.badgeBg} ${activeTheme.badgeText}`}
                  >
                    <BilingualText
                      inline
                      vi={activeChapter.slideRef}
                      en={activeChapter.slideRefEn}
                    />
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${activeFreq.badgeClass}`}
                  >
                    <Flame className="h-3 w-3 shrink-0" aria-hidden="true" />
                    {lang === 'en' ? activeFreq.labelEn : activeFreq.labelVi}
                    <span className="opacity-75">
                      · {lang === 'en' ? activeFreq.detailEn : activeFreq.detailVi}
                    </span>
                  </span>
                </div>
                <h2 className="font-editorial mt-2 text-2xl font-bold text-[#131B2E] sm:text-3xl dark:text-slate-100">
                  <BilingualText vi={activeChapter.title} en={activeChapter.titleEn} />
                </h2>
                <p className="mt-1 text-sm text-[#4B5568] dark:text-slate-400">
                  <BilingualText
                    vi={activeChapter.subtitle}
                    en={activeChapter.subtitleEn}
                  />
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1 rounded-xl border border-[#E6E1D8] bg-[#F3EFE8] p-1 dark:border-slate-800 dark:bg-slate-950">
                <button
                  type="button"
                  onClick={() => setSubTab('cards')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    subTab === 'cards'
                      ? `bg-white ${activeTheme.activeText} shadow-xs dark:bg-slate-800`
                      : 'text-[#4B5568] hover:text-[#131B2E] dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                  {lang === 'en' ? 'Key Notes' : 'Trọng tâm'} ({visibleCards.length})
                </button>
                <button
                  type="button"
                  onClick={() => setSubTab('quiz')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    subTab === 'quiz'
                      ? `bg-white ${activeTheme.activeText} shadow-xs dark:bg-slate-800`
                      : 'text-[#4B5568] hover:text-[#131B2E] dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  <ListChecks className="h-4 w-4" aria-hidden="true" />
                  Quiz ({visibleQuizzes.length})
                </button>
              </div>
            </div>
          </div>

          {subTab === 'cards' ? (
            <div className="space-y-4">
              {visibleCards.map((card, cIdx) => {
                const cardFreq = getTheoryCardFrequency(activeChapter.id, card.id);
                const badge =
                  card.kind === 'trap'
                    ? {
                        label: lang === 'en' ? 'Exam Trap' : 'Bẫy đề thi',
                        icon: <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />,
                        cls: 'bg-[#FFF1F2] text-[#BE123C] ring-1 ring-[#BE123C]/20 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-500/30',
                      }
                    : card.kind === 'formula'
                      ? {
                          label: lang === 'en' ? 'Core Formula' : 'Công thức cốt lõi',
                          icon: <FunctionSquare className="h-3.5 w-3.5" aria-hidden="true" />,
                          cls: 'bg-[#ECFDF5] text-[#047857] ring-1 ring-[#047857]/20 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-500/30',
                        }
                      : {
                          label: lang === 'en' ? 'Key Concept' : 'Kiến thức trọng tâm',
                          icon: <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />,
                          cls: `${activeTheme.badgeBg} ${activeTheme.badgeText}`,
                        };

                return (
                  <article
                    key={card.id}
                    style={{ '--stagger': Math.min(cIdx, 6) } as React.CSSProperties}
                    className="card-lift animate-stagger rounded-2xl border border-[#E6E1D8] bg-white/95 p-5 shadow-xs backdrop-blur-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900/90"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${badge.cls}`}
                      >
                        {badge.icon}
                        {badge.label}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${cardFreq.badgeClass}`}
                      >
                        <Flame className="h-3 w-3 shrink-0" aria-hidden="true" />
                        {lang === 'en' ? cardFreq.labelEn : cardFreq.labelVi}
                      </span>
                    </div>

                    <h3 className="font-editorial mt-3 text-xl font-bold text-[#131B2E] sm:text-2xl dark:text-slate-100">
                      <BilingualText vi={card.title} en={card.titleEn} />
                    </h3>

                    <BilingualMathText
                      vi={card.body}
                      en={card.bodyEn}
                      className="mt-2 text-sm text-[#131B2E] sm:text-[15px] dark:text-slate-200"
                    />

                    {card.formula && (
                      <div className="mt-3.5 overflow-x-auto rounded-xl border border-[#E6E1D8] border-l-4 border-l-[#10B981] bg-[#FAF8F5] px-4 py-3 dark:border-slate-800 dark:border-l-emerald-400 dark:bg-slate-950/75">
                        <BilingualMathText
                          vi={card.formula}
                          en={card.formulaEn}
                          className="text-sm text-[#131B2E] dark:text-slate-100"
                        />
                      </div>
                    )}

                    {card.trapNote && (
                      <div className="mt-3.5 rounded-xl border border-[#B45309]/25 border-l-4 border-l-[#B45309] bg-[#FFFBEB] p-3.5 dark:border-amber-500/35 dark:border-l-amber-400 dark:bg-amber-950/35">
                        <div className="mb-1 flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#B45309] uppercase dark:text-amber-300">
                          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                          {lang === 'en' ? 'Watch Out' : 'Lưu ý tránh mất điểm'}
                        </div>
                        <BilingualMathText
                          vi={card.trapNote}
                          en={card.trapNoteEn}
                          className="text-xs text-[#131B2E] sm:text-sm dark:text-amber-100"
                        />
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E6E1D8] bg-white/95 px-4 py-3 text-sm shadow-xs backdrop-blur-xs dark:border-slate-800 dark:bg-slate-900/90">
                <div className="text-[#131B2E] dark:text-slate-200">
                  {lang === 'en' ? 'Chapter progress: ' : 'Tiến độ chương: '}
                  <span className={`font-mono-num font-bold ${activeTheme.badgeText}`}>
                    {chapterStats.answered}/{chapterStats.total}
                  </span>{' '}
                  {lang === 'en' ? 'answered' : 'câu'} ·{' '}
                  {lang === 'en' ? 'Correct: ' : 'Đúng '}
                  <span className="font-mono-num font-bold text-[#047857] dark:text-emerald-400">
                    {chapterStats.correct}
                  </span>{' '}
                  {lang === 'en' ? '' : 'câu'}
                </div>
                {chapterStats.answered > 0 && (
                  <button
                    type="button"
                    onClick={handleResetChapterQuiz}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E1D8] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-[#131B2E] transition-all hover:bg-[#F3EFE8] active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    {lang === 'en' ? 'Reset Chapter Quiz' : 'Làm lại Quiz chương này'}
                  </button>
                )}
              </div>

              {visibleQuizzes.map((quiz, qIdx) => {
                const picked = quizAnswers[quiz.id];
                const isAnswered = Boolean(picked);
                const isRight = picked === quiz.correctKey;
                const qFreq = getTheoryQuizFrequency(activeChapter.id, quiz.id);

                return (
                  <article
                    key={quiz.id}
                    style={{ '--stagger': Math.min(qIdx, 6) } as React.CSSProperties}
                    className="animate-stagger rounded-2xl border border-[#E6E1D8] bg-white/95 p-5 shadow-xs backdrop-blur-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900/90"
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`font-mono-num rounded-lg px-2.5 py-1 text-xs font-bold ${activeTheme.badgeBg} ${activeTheme.badgeText}`}
                        >
                          {lang === 'en' ? `Question ${qIdx + 1}` : `Câu ${qIdx + 1}`}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${qFreq.badgeClass}`}
                        >
                          <Flame className="h-3 w-3 shrink-0" aria-hidden="true" />
                          {lang === 'en' ? qFreq.labelEn : qFreq.labelVi}
                        </span>
                      </div>
                      {isAnswered && (
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-semibold ${
                            isRight
                              ? 'text-[#047857] dark:text-emerald-400'
                              : 'text-[#BE123C] dark:text-rose-400'
                          }`}
                        >
                          {isRight ? (
                            <>
                              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                              {lang === 'en' ? 'Correct' : 'Chính xác'}
                            </>
                          ) : (
                            <>
                              <XCircle className="h-4 w-4" aria-hidden="true" />
                              {lang === 'en'
                                ? `Incorrect (Answer ${quiz.correctKey})`
                                : `Sai (Đáp án ${quiz.correctKey})`}
                            </>
                          )}
                        </span>
                      )}
                    </div>

                    <BilingualMathText
                      vi={quiz.prompt}
                      en={quiz.promptEn}
                      className="mb-4 text-sm font-medium text-[#131B2E] sm:text-base dark:text-slate-100"
                    />

                    <div className="space-y-2">
                      {quiz.choices.map((choice) => {
                        const isThisSelected = picked === choice.key;
                        const isThisCorrect = choice.key === quiz.correctKey;

                        let boxCls =
                          'border-[#E6E1D8] bg-[#FAF8F5]/60 text-[#131B2E] hover:border-[#1D4ED8]/50 hover:bg-white dark:border-slate-700/80 dark:bg-slate-950/50 dark:text-slate-100 dark:hover:border-sky-500/60 dark:hover:bg-slate-800/80';
                        let keyCls =
                          'bg-white text-[#4B5568] ring-1 ring-[#E6E1D8] dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700';

                        if (isAnswered) {
                          if (isThisCorrect) {
                            boxCls =
                              'animate-pop border-[#047857] bg-[#ECFDF5] text-[#131B2E] ring-1 ring-[#047857]/20 dark:border-emerald-500/60 dark:bg-emerald-950/45 dark:text-slate-100';
                            keyCls = 'bg-[#047857] text-white dark:bg-emerald-600';
                          } else if (isThisSelected) {
                            boxCls =
                              'animate-shake border-[#BE123C] bg-[#FFF1F2] text-[#131B2E] ring-1 ring-[#BE123C]/20 dark:border-rose-500/60 dark:bg-rose-950/45 dark:text-slate-100';
                            keyCls = 'bg-[#BE123C] text-white dark:bg-rose-600';
                          } else {
                            boxCls =
                              'border-[#E6E1D8] bg-[#FAF8F5]/40 text-[#4B5568] dark:border-slate-800 dark:bg-slate-950/30 dark:text-slate-500';
                          }
                        }

                        return (
                          <button
                            key={choice.key}
                            type="button"
                            disabled={isAnswered}
                            onClick={() => handleSelectQuizAnswer(quiz.id, choice.key)}
                            className={`flex w-full items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all ${boxCls} ${
                              isAnswered ? 'cursor-default' : 'active:scale-[0.995]'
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
                                en={choice.contentEn}
                                className="text-sm"
                              />
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div className="animate-stagger mt-4 rounded-xl border border-[#E6E1D8] bg-[#FAF8F5] p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                        <div className="mb-1 text-xs font-bold tracking-wide text-[#1D4ED8] uppercase dark:text-sky-400">
                          {lang === 'en' ? 'Explanation' : 'Giải thích'}
                        </div>
                        <BilingualMathText
                          vi={quiz.explanation}
                          en={quiz.explanationEn}
                          className="text-xs sm:text-sm dark:text-slate-200"
                        />
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
