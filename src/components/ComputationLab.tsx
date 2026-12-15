import React, { useEffect, useMemo, useState } from 'react';
import {
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  Grid2x2,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { COMPUTATION_CHAPTERS } from '../data/computations';
import { getChapterTheme } from '../lib/chapterTheme';
import { CHAPTER_FREQUENCY, getExerciseFrequency } from '../lib/examFrequency';
import { BilingualMathText, BilingualText, useLanguage } from '../lib/i18n';
import {
  loadComputationAnswers,
  saveComputationAnswers,
  type TheoryQuizChoiceKey,
} from '../lib/storage';
import type { TopicId } from '../types/exam';
import { CircuitDiagram } from './CircuitDiagram';
import { HeroMathDecor } from './HeroMathDecor';
import { ProgressRing } from './ProgressRing';

type StatusFilter = 'all' | 'unanswered' | 'correct' | 'wrong';

const PAGE_SIZE = 10;

export interface ComputationNavigationTarget {
  topicId: TopicId;
  requestId: number;
}

export const ComputationLab: React.FC<{
  navigationTarget?: ComputationNavigationTarget | null;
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
      COMPUTATION_CHAPTERS.find((c) => CHAPTER_FREQUENCY[c.id].isHighFreq)?.id ??
      COMPUTATION_CHAPTERS[0].id
  );
  const [selectedSubTopic, setSelectedSubTopic] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [page, setPage] = useState<number>(1);
  const [showJumpMap, setShowJumpMap] = useState<boolean>(true);
  const [answers, setAnswers] = useState<Record<string, TheoryQuizChoiceKey>>(
    () => loadComputationAnswers()
  );
  const [hintVisible, setHintVisible] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!navigationTarget) return;
    setSelectedChapterId(navigationTarget.topicId);
    setSelectedSubTopic('all');
    setStatusFilter('all');
    setPage(1);
    if (!CHAPTER_FREQUENCY[navigationTarget.topicId].isHighFreq) {
      setHighFreqOnly(false);
    }
  }, [navigationTarget?.requestId]);

  const visibleChapters = useMemo(
    () =>
      highFreqOnly
        ? COMPUTATION_CHAPTERS.filter((ch) => CHAPTER_FREQUENCY[ch.id].isHighFreq)
        : COMPUTATION_CHAPTERS,
    [highFreqOnly]
  );

  const activeChapter = useMemo(
    () =>
      visibleChapters.find((c) => c.id === selectedChapterId) ??
      visibleChapters[0] ??
      COMPUTATION_CHAPTERS[0],
    [visibleChapters, selectedChapterId]
  );

  const activeTheme = getChapterTheme(activeChapter.id);
  const activeFreq = CHAPTER_FREQUENCY[activeChapter.id];

  const chapterVisibleExercises = useMemo(
    () =>
      highFreqOnly
        ? activeChapter.exercises.filter((ex) => getExerciseFrequency(ex).isHighFreq)
        : activeChapter.exercises,
    [activeChapter, highFreqOnly]
  );

  const exerciseTotals = useMemo(() => {
    let all = 0;
    let highFreq = 0;
    for (const ch of COMPUTATION_CHAPTERS) {
      all += ch.exercises.length;
      for (const ex of ch.exercises) {
        if (getExerciseFrequency(ex).isHighFreq) {
          highFreq += 1;
        }
      }
    }
    return { all, highFreq };
  }, []);

  // Global stats across visible scope
  const globalStats = useMemo(() => {
    let total = 0;
    let answered = 0;
    let correct = 0;
    for (const ch of visibleChapters) {
      for (const ex of ch.exercises) {
        if (highFreqOnly && !getExerciseFrequency(ex).isHighFreq) {
          continue;
        }
        total += 1;
        const picked = answers[ex.id];
        if (picked) {
          answered += 1;
          if (picked === ex.correctKey) correct += 1;
        }
      }
    }
    return { total, answered, correct };
  }, [visibleChapters, highFreqOnly, answers]);

  // Sub-topics available in chapterVisibleExercises
  const subTopics = useMemo(() => {
    const map = new Map<
      string,
      { id: string; label: string; labelEn: string; count: number }
    >();
    for (const ex of chapterVisibleExercises) {
      if (!ex.subTopic) continue;
      const existing = map.get(ex.subTopic);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(ex.subTopic, {
          id: ex.subTopic,
          label: ex.subTopicLabel ?? ex.subTopic,
          labelEn: ex.subTopicLabelEn ?? ex.subTopicLabel ?? ex.subTopic,
          count: 1,
        });
      }
    }
    return Array.from(map.values());
  }, [chapterVisibleExercises]);

  // Exercises matching selectedSubTopic
  const subTopicFiltered = useMemo(() => {
    if (selectedSubTopic === 'all') return chapterVisibleExercises;
    return chapterVisibleExercises.filter((ex) => ex.subTopic === selectedSubTopic);
  }, [chapterVisibleExercises, selectedSubTopic]);

  // Status counts inside subTopicFiltered
  const statusCounts = useMemo(() => {
    let unanswered = 0;
    let correct = 0;
    let wrong = 0;
    for (const ex of subTopicFiltered) {
      const picked = answers[ex.id];
      if (!picked) unanswered += 1;
      else if (picked === ex.correctKey) correct += 1;
      else wrong += 1;
    }
    return {
      all: subTopicFiltered.length,
      unanswered,
      correct,
      wrong,
    };
  }, [subTopicFiltered, answers]);

  // Final filtered list
  const filteredExercises = useMemo(() => {
    if (statusFilter === 'all') return subTopicFiltered;
    return subTopicFiltered.filter((ex) => {
      const picked = answers[ex.id];
      if (statusFilter === 'unanswered') return !picked;
      if (statusFilter === 'correct') return picked === ex.correctKey;
      return Boolean(picked) && picked !== ex.correctKey;
    });
  }, [subTopicFiltered, statusFilter, answers]);

  const totalPages = Math.max(1, Math.ceil(filteredExercises.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageExercises = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredExercises.slice(start, start + PAGE_SIZE);
  }, [filteredExercises, safePage]);

  const chapterStats = useMemo(() => {
    const total = chapterVisibleExercises.length;
    let answered = 0;
    let correct = 0;
    for (const ex of chapterVisibleExercises) {
      const picked = answers[ex.id];
      if (picked) {
        answered += 1;
        if (picked === ex.correctKey) correct += 1;
      }
    }
    return { total, answered, correct };
  }, [chapterVisibleExercises, answers]);

  const handleToggleHighFreq = () => {
    setHighFreqOnly((prev) => {
      const next = !prev;
      if (next && !CHAPTER_FREQUENCY[selectedChapterId].isHighFreq) {
        const firstHigh = COMPUTATION_CHAPTERS.find(
          (ch) => CHAPTER_FREQUENCY[ch.id].isHighFreq
        );
        if (firstHigh) setSelectedChapterId(firstHigh.id);
      }
      return next;
    });
    setSelectedSubTopic('all');
    setStatusFilter('all');
    setPage(1);
  };

  const handleSelectChapter = (chapterId: TopicId) => {
    setSelectedChapterId(chapterId);
    setSelectedSubTopic('all');
    setStatusFilter('all');
    setPage(1);
  };

  const handleSelectSubTopic = (subId: string) => {
    setSelectedSubTopic(subId);
    setPage(1);
  };

  const handleSelectStatus = (status: StatusFilter) => {
    setStatusFilter(status);
    setPage(1);
  };

  const handleSelectChoice = (exId: string, key: TheoryQuizChoiceKey) => {
    setAnswers((prev) => {
      const next = { ...prev, [exId]: key };
      saveComputationAnswers(next);
      return next;
    });
  };

  const handleResetChapter = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      for (const ex of chapterVisibleExercises) {
        delete next[ex.id];
      }
      saveComputationAnswers(next);
      return next;
    });
  };

  const handleJumpToExercise = (idx: number, exId: string) => {
    const targetPage = Math.floor(idx / PAGE_SIZE) + 1;
    setPage(targetPage);
    window.setTimeout(() => {
      const el = document.getElementById(`ex-${exId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 30);
  };

  const diffBadge = (diff: 'basic' | 'medium' | 'advanced') => {
    if (diff === 'basic') {
      return {
        label: lang === 'en' ? 'Basic' : 'Cơ bản',
        cls: 'bg-[#ECFDF5] text-[#047857] dark:bg-emerald-950/60 dark:text-emerald-300',
      };
    }
    if (diff === 'medium') {
      return {
        label: lang === 'en' ? 'Medium' : 'Trung bình',
        cls: 'bg-[#EFF4FF] text-[#1D4ED8] dark:bg-sky-950/60 dark:text-sky-300',
      };
    }
    return {
      label: lang === 'en' ? 'Advanced' : 'Vận dụng',
      cls: 'bg-[#FFFBEB] text-[#B45309] dark:bg-amber-950/60 dark:text-amber-300',
    };
  };

  const globalPct =
    globalStats.total > 0
      ? Math.round((globalStats.answered / globalStats.total) * 100)
      : 0;

  return (
    <section className="mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-9">
      {/* Showcase Hero Banner */}
      <div className="hero-mesh relative mb-7 overflow-hidden rounded-3xl bg-[#0C4A6E] bg-gradient-to-br from-[#082F49] via-[#1D4ED8] to-[#4F46E5] p-6 text-white shadow-[0_20px_50px_-15px_rgba(29,78,216,0.45)] ring-1 ring-white/15 sm:p-8">
        <HeroMathDecor variant="computations" />
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-sky-100 ring-1 ring-white/25 backdrop-blur-xs">
              <Calculator className="h-3.5 w-3.5 text-cyan-200" aria-hidden="true" />
              <BilingualText
                inline
                variant="hero"
                vi={`Kho ${globalStats.total} bài tập Chủ đề 2–10 · Có gợi ý & lời giải`}
                en={`${globalStats.total} Exercises (Topics 2–10) · Hints & Solutions`}
              />
            </span>
            <h1 className="font-editorial mt-3.5 text-3xl leading-tight font-bold text-white drop-shadow-xs sm:text-4xl">
              <BilingualText
                variant="hero"
                vi="Ôn tập bài tập tính toán từng chương"
                en="Chapter-by-Chapter Computation Practice"
              />
            </h1>
            <p className="mt-2 text-sm text-sky-100 sm:text-base">
              <BilingualText
                variant="hero"
                vi="Lọc theo chủ đề con, trạng thái câu hỏi và tra cứu gợi ý phương pháp trước khi giải chi tiết."
                en="Filter by sub-topic or mastery status, toggle method hints, and verify step-by-step solutions."
              />
            </p>

            {/* HK261 High-Frequency Filter Toggle */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                data-testid="comp-highfreq-toggle"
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
                    ? `${exerciseTotals.highFreq}/${exerciseTotals.all}`
                    : `${exerciseTotals.all}`}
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
              gradientId="comp-progress-ring"
              fromColor="#2DD4BF"
              toColor="#38BDF8"
              label={
                <span className="font-display font-mono-num text-base font-extrabold text-white">
                  {globalPct}%
                </span>
              }
              sublabel={
                <span className="text-[9px] font-semibold tracking-wider text-sky-200 uppercase">
                  Done
                </span>
              }
            />
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="text-xs font-bold text-white">
                {lang === 'en' ? 'Overall Progress' : 'Tiến độ toàn bộ'}
              </div>
              <div className="font-mono-num text-sm font-bold text-sky-100">
                {globalStats.answered}/{globalStats.total}{' '}
                <span className="text-[11px] font-medium text-sky-200">
                  {lang === 'en' ? 'ex' : 'bài'}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-white/15 pt-1.5 text-[11px] text-sky-100">
                <span>
                  {lang === 'en' ? 'Solved' : 'Đúng'}:{' '}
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
              const chExercises = highFreqOnly
                ? chapter.exercises.filter((ex) => getExerciseFrequency(ex).isHighFreq)
                : chapter.exercises;
              let answered = 0;
              let correct = 0;
              for (const ex of chExercises) {
                const picked = answers[ex.id];
                if (picked) {
                  answered += 1;
                  if (picked === ex.correctKey) correct += 1;
                }
              }
              const pct =
                chExercises.length > 0
                  ? Math.round((answered / chExercises.length) * 100)
                  : 0;

              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => handleSelectChapter(chapter.id)}
                  className={`w-full rounded-xl px-3 py-2.5 text-left transition-all ${
                    isSelected
                      ? `${theme.activeBg} ${theme.activeText} ${theme.activeRing}`
                      : 'text-[#131B2E] hover:bg-[#FAF8F5] dark:text-slate-200 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-num text-[11px] font-bold uppercase opacity-80">
                      {lang === 'en' ? `Topic ${idx + 1}` : `Chương ${idx + 1}`}
                    </span>
                    <span className="font-mono-num text-[11px] font-semibold">
                      {answered > 0 ? (
                        <span className="text-[#047857] dark:text-emerald-400">
                          {correct}/{chExercises.length}{' '}
                          {lang === 'en' ? 'ok' : 'đúng'}
                        </span>
                      ) : (
                        <span className="opacity-70">
                          {chExercises.length} {lang === 'en' ? 'ex' : 'bài'}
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

        {/* Active Chapter Exercises */}
        <div className="min-w-0 space-y-4">
          {/* Chapter Header + Progress */}
          <div className="overflow-hidden rounded-2xl border border-[#E6E1D8] bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
            <div className={`h-1.5 w-full bg-gradient-to-r ${activeTheme.stripGradient}`} />
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${activeTheme.badgeBg} ${activeTheme.badgeText}`}
                    >
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      <span className="font-mono-num">
                        {chapterVisibleExercises.length}{' '}
                        {lang === 'en' ? 'exercises' : 'bài tập'}
                      </span>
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
                    <BilingualText
                      vi={activeChapter.title}
                      en={activeChapter.titleEn}
                    />
                  </h2>
                  <p className="mt-1 text-sm text-[#4B5568] dark:text-slate-400">
                    <BilingualText
                      vi={activeChapter.subtitle}
                      en={activeChapter.subtitleEn}
                    />
                  </p>
                </div>

                {chapterStats.answered > 0 && (
                  <button
                    type="button"
                    onClick={handleResetChapter}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#E6E1D8] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#131B2E] hover:bg-[#F3EFE8] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    {lang === 'en' ? 'Reset Chapter' : 'Làm lại chương'}
                  </button>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E6E1D8] bg-[#FAF8F5] px-4 py-2.5 text-xs sm:text-sm dark:border-slate-800 dark:bg-slate-950/60">
                <div className="text-[#131B2E] dark:text-slate-200">
                  {lang === 'en' ? 'Chapter progress: ' : 'Đã làm: '}
                  <span className={`font-mono-num font-bold ${activeTheme.badgeText}`}>
                    {chapterStats.answered}/{chapterStats.total}
                  </span>{' '}
                  · {lang === 'en' ? 'Correct: ' : 'Đúng: '}
                  <span className="font-mono-num font-bold text-[#047857] dark:text-emerald-400">
                    {chapterStats.correct}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowJumpMap((v) => !v)}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#4B5568] hover:text-[#131B2E] dark:text-slate-300 dark:hover:text-white"
                >
                  <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {showJumpMap
                    ? lang === 'en'
                      ? 'Hide map'
                      : 'Ẩn bảng câu'
                    : lang === 'en'
                      ? 'Question map'
                      : 'Hiện bảng câu'}
                </button>
              </div>

              {/* Sub-topic Filter Pills */}
              {subTopics.length > 1 && (
                <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleSelectSubTopic('all')}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                      selectedSubTopic === 'all'
                        ? activeTheme.pillActive
                        : 'bg-[#F3EFE8] text-[#4B5568] hover:text-[#131B2E] dark:bg-slate-800 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {lang === 'en' ? 'All topics' : 'Tất cả'} ({chapterVisibleExercises.length})
                  </button>
                  {subTopics.map((sub) => {
                    const isSub = selectedSubTopic === sub.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => handleSelectSubTopic(sub.id)}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                          isSub
                            ? activeTheme.pillActive
                            : 'bg-[#F3EFE8] text-[#4B5568] hover:text-[#131B2E] dark:bg-slate-800 dark:text-slate-300 dark:hover:text-white'
                        }`}
                      >
                        {lang === 'en' ? sub.labelEn : sub.label} ({sub.count})
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Status Filter Pills */}
              <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-[#E6E1D8] pt-3 dark:border-slate-800">
                {(
                  [
                    {
                      id: 'all',
                      vi: `Tất cả (${statusCounts.all})`,
                      en: `All (${statusCounts.all})`,
                    },
                    {
                      id: 'unanswered',
                      vi: `Chưa làm (${statusCounts.unanswered})`,
                      en: `Unanswered (${statusCounts.unanswered})`,
                    },
                    {
                      id: 'correct',
                      vi: `Đúng (${statusCounts.correct})`,
                      en: `Correct (${statusCounts.correct})`,
                    },
                    {
                      id: 'wrong',
                      vi: `Sai (${statusCounts.wrong})`,
                      en: `Incorrect (${statusCounts.wrong})`,
                    },
                  ] as const
                ).map((st) => {
                  const isSt = statusFilter === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => handleSelectStatus(st.id)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                        isSt
                          ? 'bg-[#131B2E] text-white dark:bg-sky-500 dark:text-slate-950'
                          : 'border border-[#E6E1D8] bg-white text-[#4B5568] hover:bg-[#FAF8F5] hover:text-[#131B2E] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                      }`}
                    >
                      {lang === 'en' ? st.en : st.vi}
                    </button>
                  );
                })}
              </div>

              {/* Compact Question Jump Map */}
              {showJumpMap && filteredExercises.length > 0 && (
                <div className="mt-3.5 rounded-xl border border-[#E6E1D8] bg-[#FAF8F5] p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-[#4B5568] dark:text-slate-400">
                    <span>
                      {lang === 'en'
                        ? 'Quick Jump Map (click to open)'
                        : 'Bảng chọn nhanh câu hỏi'}
                    </span>
                    <span className="font-mono-num">
                      {lang === 'en' ? 'Page' : 'Trang'} {safePage}/{totalPages}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {filteredExercises.map((ex, idx) => {
                      const picked = answers[ex.id];
                      const onThisPage = Math.floor(idx / PAGE_SIZE) + 1 === safePage;
                      let tileCls =
                        'border-[#E6E1D8] bg-white text-[#4B5568] hover:border-[#1D4ED8]/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-sky-500/60';
                      if (picked === ex.correctKey) {
                        tileCls =
                          'border-[#047857]/40 bg-[#ECFDF5] text-[#047857] dark:border-emerald-500/50 dark:bg-emerald-950/60 dark:text-emerald-300';
                      } else if (picked) {
                        tileCls =
                          'border-[#BE123C]/40 bg-[#FFF1F2] text-[#BE123C] dark:border-rose-500/50 dark:bg-rose-950/60 dark:text-rose-300';
                      }
                      return (
                        <button
                          key={ex.id}
                          type="button"
                          onClick={() => handleJumpToExercise(idx, ex.id)}
                          className={`font-mono-num h-7 min-w-[1.9rem] rounded-md border px-1.5 text-[11px] font-bold transition-all hover:scale-105 ${tileCls} ${
                            onThisPage ? 'ring-2 ring-[#1D4ED8]/45 dark:ring-sky-400/60' : ''
                          }`}
                        >
                          {idx + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Empty state when filter has 0 results */}
          {pageExercises.length === 0 ? (
            <div className="rounded-2xl border border-[#E6E1D8] bg-white p-8 text-center shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
              <p className="text-sm font-medium text-[#4B5568] dark:text-slate-400">
                {lang === 'en'
                  ? 'No exercises match the selected filter.'
                  : 'Không có bài tập nào khớp bộ lọc hiện tại.'}
              </p>
              <button
                type="button"
                onClick={() => handleSelectStatus('all')}
                className="mt-3 rounded-xl bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
              >
                {lang === 'en' ? 'Show All Exercises' : 'Xem lại tất cả'}
              </button>
            </div>
          ) : (
            <>
              {/* Exercise Cards (10 per page) */}
              {pageExercises.map((ex, idxOnPage) => {
                const displayIndex = (safePage - 1) * PAGE_SIZE + idxOnPage + 1;
                const picked = answers[ex.id];
                const isAnswered = Boolean(picked);
                const isRight = picked === ex.correctKey;
                const isHintShown = Boolean(hintVisible[ex.id]);
                const diff = diffBadge(ex.difficulty);
                const exFreq = getExerciseFrequency(ex);

                return (
                  <article
                    key={ex.id}
                    id={`ex-${ex.id}`}
                    style={{ '--stagger': Math.min(idxOnPage, 6) } as React.CSSProperties}
                    className="card-lift animate-stagger rounded-2xl border border-[#E6E1D8] bg-white/95 p-5 shadow-xs backdrop-blur-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900/90"
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`font-mono-num rounded-lg px-2.5 py-1 text-xs font-bold ${activeTheme.badgeBg} ${activeTheme.badgeText}`}
                        >
                          {lang === 'en' ? `Ex ${displayIndex}` : `Bài ${displayIndex}`}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${exFreq.badgeClass}`}
                        >
                          <Flame className="h-3 w-3 shrink-0" aria-hidden="true" />
                          {lang === 'en' ? exFreq.labelEn : exFreq.labelVi}
                        </span>
                        {ex.subTopicLabel && (
                          <span className="rounded-full bg-[#F3EFE8] px-2.5 py-0.5 text-[11px] font-semibold text-[#4B5568] dark:bg-slate-800 dark:text-slate-300">
                            {lang === 'en'
                              ? (ex.subTopicLabelEn ?? ex.subTopicLabel)
                              : ex.subTopicLabel}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F5] px-2.5 py-0.5 text-xs font-semibold text-[#131B2E] ring-1 ring-[#E6E1D8] dark:bg-slate-800/80 dark:text-slate-200 dark:ring-slate-700">
                          <Compass
                            className="h-3 w-3 text-[#1D4ED8] dark:text-sky-400"
                            aria-hidden="true"
                          />
                          <BilingualText
                            inline
                            vi={ex.methodTag}
                            en={ex.methodTagEn}
                          />
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${diff.cls}`}
                        >
                          {diff.label}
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
                                ? `Incorrect (Answer ${ex.correctKey})`
                                : `Sai (Đáp án ${ex.correctKey})`}
                            </>
                          )}
                        </span>
                      )}
                    </div>

                    <BilingualMathText
                      vi={ex.prompt}
                      en={ex.promptEn}
                      className="mb-4 text-sm font-medium text-[#131B2E] sm:text-base dark:text-slate-100"
                    />

                    {ex.circuitId && <CircuitDiagram circuitId={ex.circuitId} />}

                    {/* Method Hint Toggle */}
                    <div className="mb-4">
                      <button
                        type="button"
                        onClick={() =>
                          setHintVisible((prev) => ({
                            ...prev,
                            [ex.id]: !prev[ex.id],
                          }))
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#B45309]/30 bg-[#FFFBEB] px-3 py-1.5 text-xs font-semibold text-[#B45309] transition-colors hover:bg-[#FEF3C7] dark:border-amber-500/35 dark:bg-amber-950/45 dark:text-amber-300 dark:hover:bg-amber-950/70"
                      >
                        <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                        {isHintShown
                          ? lang === 'en'
                            ? 'Hide Method Hint'
                            : 'Ẩn gợi ý phương pháp'
                          : lang === 'en'
                            ? 'Show Method Hint'
                            : 'Xem gợi ý phương pháp'}
                      </button>

                      {isHintShown && (
                        <div className="animate-stagger mt-2 rounded-xl border border-[#B45309]/25 bg-[#FFFBEB]/80 p-3 text-xs sm:text-sm dark:border-amber-500/30 dark:bg-amber-950/30 dark:text-amber-100">
                          <BilingualMathText vi={ex.hint} en={ex.hintEn} />
                        </div>
                      )}
                    </div>

                    {/* Choices */}
                    <div className="space-y-2">
                      {ex.choices.map((choice) => {
                        const isThisSelected = picked === choice.key;
                        const isThisCorrect = choice.key === ex.correctKey;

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
                            onClick={() => handleSelectChoice(ex.id, choice.key)}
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
                      <div className="animate-stagger mt-4 rounded-xl border border-[#1D4ED8]/20 bg-[#EFF4FF]/60 p-4 dark:border-sky-500/25 dark:bg-sky-950/35">
                        <div className="mb-1 text-xs font-bold tracking-wide text-[#1D4ED8] uppercase dark:text-sky-400">
                          {lang === 'en'
                            ? 'Step-by-Step Solution'
                            : 'Hướng dẫn giải chi tiết'}
                        </div>
                        <BilingualMathText
                          vi={ex.solution}
                          en={ex.solutionEn}
                          className="text-xs sm:text-sm dark:text-slate-200"
                        />
                      </div>
                    )}
                  </article>
                );
              })}

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <nav
                  aria-label={lang === 'en' ? 'Exercise pagination' : 'Phân trang bài tập'}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6E1D8] bg-white px-4 py-3 shadow-xs dark:border-slate-800 dark:bg-slate-900/90"
                >
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => {
                      setPage((p) => Math.max(1, p - 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#E6E1D8] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-[#131B2E] disabled:cursor-not-allowed disabled:opacity-45 hover:enabled:bg-[#F3EFE8] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:enabled:bg-slate-700"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    {lang === 'en' ? 'Prev' : 'Trước'}
                  </button>

                  <div className="flex flex-wrap items-center gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => {
                      const active = pg === safePage;
                      return (
                        <button
                          key={pg}
                          type="button"
                          onClick={() => {
                            setPage(pg);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`font-mono-num h-8 min-w-[2rem] rounded-lg px-2 text-xs font-bold transition-colors ${
                            active
                              ? activeTheme.pillActive
                              : 'text-[#4B5568] hover:bg-[#F3EFE8] hover:text-[#131B2E] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                          }`}
                        >
                          {pg}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => {
                      setPage((p) => Math.min(totalPages, p + 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#E6E1D8] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-[#131B2E] disabled:cursor-not-allowed disabled:opacity-45 hover:enabled:bg-[#F3EFE8] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:enabled:bg-slate-700"
                  >
                    {lang === 'en' ? 'Next' : 'Sau'}
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
};
