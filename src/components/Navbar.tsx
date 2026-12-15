import React from 'react';
import {
  BookOpen,
  Calculator,
  GraduationCap,
  Languages,
  RotateCcw,
  Sigma,
} from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import type { LanguageMode } from '../lib/storage';

export type AppTab = 'exams' | 'wrong-review' | 'theory' | 'computations';

interface NavbarProps {
  activeTab: AppTab;
  wrongCount: number;
  onSelectTab: (tab: AppTab) => void;
}

const LANG_OPTIONS: { mode: LanguageMode; label: string; short: string }[] = [
  { mode: 'vi', label: 'VI', short: 'VI' },
  { mode: 'bilingual', label: 'Song ngữ', short: 'VI+EN' },
  { mode: 'en', label: 'EN', short: 'EN' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  wrongCount,
  onSelectTab,
}) => {
  const { lang, setLang, t } = useLanguage();

  const tabs: {
    id: AppTab;
    label: string;
    shortLabel: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    {
      id: 'exams',
      label: lang === 'en' ? 'Exams' : 'Luyện đề',
      shortLabel: lang === 'en' ? 'Exams' : 'Luyện đề',
      icon: <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />,
    },
    {
      id: 'wrong-review',
      label: lang === 'en' ? 'Review Mistakes' : 'Luyện lại câu sai',
      shortLabel: lang === 'en' ? 'Mistakes' : 'Câu sai',
      icon: <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />,
      badge: wrongCount,
    },
    {
      id: 'theory',
      label: lang === 'en' ? 'Theory' : 'Luyện lý thuyết',
      shortLabel: lang === 'en' ? 'Theory' : 'Lý thuyết',
      icon: <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />,
    },
    {
      id: 'computations',
      label: lang === 'en' ? 'Computation' : 'Bài tập tính toán',
      shortLabel: lang === 'en' ? 'Practice' : 'Tính toán',
      icon: <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />,
    },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#E6E1D8]/90 bg-white/85 shadow-[0_1px_12px_rgba(19,27,46,0.04)] backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl flex-col gap-2.5 px-4 py-2.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-3 lg:py-3">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onSelectTab('exams')}
            className="flex min-w-0 items-center gap-2.5 text-left transition-opacity hover:opacity-90"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#1D4ED8] via-[#4F46E5] to-[#0EA5E9] text-white shadow-sm">
              <Sigma className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="font-editorial block truncate text-lg leading-tight font-bold text-[#131B2E] sm:text-xl">
                {lang === 'en' ? 'Linear Algebra' : 'Đại số tuyến tính'}
              </span>
              <span className="block truncate text-[11px] font-semibold tracking-wider text-[#4F46E5] uppercase">
                {lang === 'en' ? 'MT1007 · HCMUT Studio' : 'MT1007 · ĐH Bách Khoa'}
              </span>
            </span>
          </button>

          {/* Compact Language Switcher visible on mobile/tablet beside brand */}
          <div
            role="group"
            aria-label={t('Chọn ngôn ngữ hiển thị', 'Display language')}
            className="flex shrink-0 items-center gap-0.5 rounded-xl border border-[#E6E1D8] bg-[#F3EFE8]/85 p-0.5 lg:hidden"
          >
            <Languages className="mx-1 h-3.5 w-3.5 text-[#4B5568]" aria-hidden="true" />
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.mode;
              return (
                <button
                  key={opt.mode}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setLang(opt.mode)}
                  className={`rounded-lg px-2 py-1 text-[11px] font-bold transition-colors ${
                    active
                      ? 'bg-white text-[#1D4ED8] shadow-xs ring-1 ring-[#1D4ED8]/15'
                      : 'text-[#4B5568] hover:text-[#131B2E]'
                  }`}
                >
                  {opt.short}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <nav
            aria-label={t('Điều hướng chính', 'Main navigation')}
            className="grid w-full grid-cols-4 gap-1 rounded-xl border border-[#E6E1D8] bg-[#F3EFE8]/85 p-1 sm:flex sm:w-auto sm:items-center sm:gap-1"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onSelectTab(tab.id)}
                  className={`flex items-center justify-center gap-1 rounded-lg px-1.5 py-1.5 text-[11px] font-semibold transition-all sm:justify-start sm:gap-1.5 sm:px-3 sm:py-2 sm:text-sm ${
                    isActive
                      ? 'bg-gradient-to-r from-[#1D4ED8] to-[#4338CA] text-white shadow-xs'
                      : 'text-[#4B5568] hover:bg-white/75 hover:text-[#131B2E]'
                  }`}
                >
                  {tab.icon}
                  <span className="hidden md:inline">{tab.label}</span>
                  <span className="truncate md:hidden">{tab.shortLabel}</span>
                  {typeof tab.badge === 'number' && (
                    <span
                      data-testid="wrong-count-badge"
                      className={`font-mono-num inline-flex min-w-[1.25rem] items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] leading-none font-bold sm:text-[11px] ${
                        tab.badge > 0
                          ? isActive
                            ? 'bg-white text-[#BE123C]'
                            : 'bg-[#FFF1F2] text-[#BE123C] ring-1 ring-[#BE123C]/25'
                          : isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-[#E6E1D8] text-[#4B5568]'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Language Switcher */}
          <div
            role="group"
            aria-label={t('Chọn ngôn ngữ hiển thị', 'Display language')}
            className="hidden shrink-0 items-center gap-0.5 rounded-xl border border-[#E6E1D8] bg-[#F3EFE8]/85 p-1 lg:flex"
          >
            <Languages className="mx-1.5 h-3.5 w-3.5 text-[#4B5568]" aria-hidden="true" />
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.mode;
              return (
                <button
                  key={opt.mode}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setLang(opt.mode)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-white text-[#1D4ED8] shadow-xs ring-1 ring-[#1D4ED8]/15'
                      : 'text-[#4B5568] hover:text-[#131B2E]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};
