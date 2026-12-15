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
    badgeText: 'text-[#1D4ED8]',
    badgeBg: 'bg-[#EFF4FF]',
    activeBg: 'bg-[#EFF4FF]',
    activeText: 'text-[#1D4ED8]',
    activeRing: 'ring-1 ring-[#1D4ED8]/30',
    stripGradient: 'from-[#1D4ED8] via-[#4F46E5] to-[#0EA5E9]',
    barGradient: 'from-[#1D4ED8] to-[#4F46E5]',
    pillActive: 'bg-[#1D4ED8] text-white shadow-xs',
    accentHex: '#1D4ED8',
  },
  applications: {
    id: 'applications',
    badgeText: 'text-[#047857]',
    badgeBg: 'bg-[#ECFDF5]',
    activeBg: 'bg-[#ECFDF5]',
    activeText: 'text-[#047857]',
    activeRing: 'ring-1 ring-[#047857]/30',
    stripGradient: 'from-[#047857] via-[#059669] to-[#14B8A6]',
    barGradient: 'from-[#047857] to-[#10B981]',
    pillActive: 'bg-[#047857] text-white shadow-xs',
    accentHex: '#047857',
  },
  'vector-subspace': {
    id: 'vector-subspace',
    badgeText: 'text-[#6D28D9]',
    badgeBg: 'bg-[#F5F3FF]',
    activeBg: 'bg-[#F5F3FF]',
    activeText: 'text-[#6D28D9]',
    activeRing: 'ring-1 ring-[#6D28D9]/30',
    stripGradient: 'from-[#6D28D9] via-[#7C3AED] to-[#A855F7]',
    barGradient: 'from-[#6D28D9] to-[#8B5CF6]',
    pillActive: 'bg-[#6D28D9] text-white shadow-xs',
    accentHex: '#6D28D9',
  },
  euclidean: {
    id: 'euclidean',
    badgeText: 'text-[#0369A1]',
    badgeBg: 'bg-[#F0F9FF]',
    activeBg: 'bg-[#F0F9FF]',
    activeText: 'text-[#0369A1]',
    activeRing: 'ring-1 ring-[#0369A1]/30',
    stripGradient: 'from-[#0369A1] via-[#0284C7] to-[#06B6D4]',
    barGradient: 'from-[#0369A1] to-[#0EA5E9]',
    pillActive: 'bg-[#0369A1] text-white shadow-xs',
    accentHex: '#0369A1',
  },
  'linear-map': {
    id: 'linear-map',
    badgeText: 'text-[#B45309]',
    badgeBg: 'bg-[#FFFBEB]',
    activeBg: 'bg-[#FFFBEB]',
    activeText: 'text-[#B45309]',
    activeRing: 'ring-1 ring-[#B45309]/30',
    stripGradient: 'from-[#B45309] via-[#D97706] to-[#F59E0B]',
    barGradient: 'from-[#B45309] to-[#F59E0B]',
    pillActive: 'bg-[#B45309] text-white shadow-xs',
    accentHex: '#B45309',
  },
  'eigen-diag': {
    id: 'eigen-diag',
    badgeText: 'text-[#BE123C]',
    badgeBg: 'bg-[#FFF1F2]',
    activeBg: 'bg-[#FFF1F2]',
    activeText: 'text-[#BE123C]',
    activeRing: 'ring-1 ring-[#BE123C]/30',
    stripGradient: 'from-[#BE123C] via-[#E11D48] to-[#F43F5E]',
    barGradient: 'from-[#BE123C] to-[#F43F5E]',
    pillActive: 'bg-[#BE123C] text-white shadow-xs',
    accentHex: '#BE123C',
  },
};

export function getChapterTheme(topicId: TopicId): ChapterTheme {
  return CHAPTER_THEMES[topicId];
}
