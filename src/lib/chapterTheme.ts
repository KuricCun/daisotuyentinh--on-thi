import type { TopicId } from '../types/exam';

export interface ChapterTheme {
  id: TopicId;
  badgeText: string;
  badgeBg: string;
  activeBg: string;
  activeText: string;
  activeRing: string;
  stripGradient: string;
  barGradient: string;
  pillActive: string;
  accentHex: string;
}

export const CHAPTER_THEMES: Record<TopicId, ChapterTheme> = {
  'matrix-system': {
    id: 'matrix-system',
    badgeText: 'text-[#1D4ED8] dark:text-sky-300',
    badgeBg: 'bg-[#EFF4FF] dark:bg-sky-950/60',
    activeBg: 'bg-[#EFF4FF] dark:bg-sky-950/50',
    activeText: 'text-[#1D4ED8] dark:text-sky-300',
    activeRing: 'ring-1 ring-[#1D4ED8]/30 dark:ring-sky-400/35',
    stripGradient: 'from-[#1D4ED8] via-[#4F46E5] to-[#0EA5E9]',
    barGradient: 'from-[#1D4ED8] to-[#4F46E5]',
    pillActive: 'bg-[#1D4ED8] dark:bg-sky-600 text-white shadow-xs',
    accentHex: '#1D4ED8',
  },
  applications: {
    id: 'applications',
    badgeText: 'text-[#047857] dark:text-emerald-300',
    badgeBg: 'bg-[#ECFDF5] dark:bg-emerald-950/60',
    activeBg: 'bg-[#ECFDF5] dark:bg-emerald-950/50',
    activeText: 'text-[#047857] dark:text-emerald-300',
    activeRing: 'ring-1 ring-[#047857]/30 dark:ring-emerald-400/35',
    stripGradient: 'from-[#047857] via-[#059669] to-[#14B8A6]',
    barGradient: 'from-[#047857] to-[#10B981]',
    pillActive: 'bg-[#047857] dark:bg-emerald-600 text-white shadow-xs',
    accentHex: '#047857',
  },
  'vector-subspace': {
    id: 'vector-subspace',
    badgeText: 'text-[#6D28D9] dark:text-violet-300',
    badgeBg: 'bg-[#F5F3FF] dark:bg-violet-950/60',
    activeBg: 'bg-[#F5F3FF] dark:bg-violet-950/50',
    activeText: 'text-[#6D28D9] dark:text-violet-300',
    activeRing: 'ring-1 ring-[#6D28D9]/30 dark:ring-violet-400/35',
    stripGradient: 'from-[#6D28D9] via-[#7C3AED] to-[#A855F7]',
    barGradient: 'from-[#6D28D9] to-[#8B5CF6]',
    pillActive: 'bg-[#6D28D9] dark:bg-violet-600 text-white shadow-xs',
    accentHex: '#6D28D9',
  },
  euclidean: {
    id: 'euclidean',
    badgeText: 'text-[#0369A1] dark:text-cyan-300',
    badgeBg: 'bg-[#F0F9FF] dark:bg-cyan-950/60',
    activeBg: 'bg-[#F0F9FF] dark:bg-cyan-950/50',
    activeText: 'text-[#0369A1] dark:text-cyan-300',
    activeRing: 'ring-1 ring-[#0369A1]/30 dark:ring-cyan-400/35',
    stripGradient: 'from-[#0369A1] via-[#0284C7] to-[#06B6D4]',
    barGradient: 'from-[#0369A1] to-[#0EA5E9]',
    pillActive: 'bg-[#0369A1] dark:bg-cyan-600 text-white shadow-xs',
    accentHex: '#0369A1',
  },
  'linear-map': {
    id: 'linear-map',
    badgeText: 'text-[#B45309] dark:text-amber-300',
    badgeBg: 'bg-[#FFFBEB] dark:bg-amber-950/60',
    activeBg: 'bg-[#FFFBEB] dark:bg-amber-950/50',
    activeText: 'text-[#B45309] dark:text-amber-300',
    activeRing: 'ring-1 ring-[#B45309]/30 dark:ring-amber-400/35',
    stripGradient: 'from-[#B45309] via-[#D97706] to-[#F59E0B]',
    barGradient: 'from-[#B45309] to-[#F59E0B]',
    pillActive: 'bg-[#B45309] dark:bg-amber-600 text-white shadow-xs',
    accentHex: '#B45309',
  },
  'eigen-diag': {
    id: 'eigen-diag',
    badgeText: 'text-[#BE123C] dark:text-rose-300',
    badgeBg: 'bg-[#FFF1F2] dark:bg-rose-950/60',
    activeBg: 'bg-[#FFF1F2] dark:bg-rose-950/50',
    activeText: 'text-[#BE123C] dark:text-rose-300',
    activeRing: 'ring-1 ring-[#BE123C]/30 dark:ring-rose-400/35',
    stripGradient: 'from-[#BE123C] via-[#E11D48] to-[#F43F5E]',
    barGradient: 'from-[#BE123C] to-[#F43F5E]',
    pillActive: 'bg-[#BE123C] dark:bg-rose-600 text-white shadow-xs',
    accentHex: '#BE123C',
  },
};

export function getChapterTheme(topicId: TopicId): ChapterTheme {
  return CHAPTER_THEMES[topicId];
}
