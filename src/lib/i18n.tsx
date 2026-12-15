import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { MathText } from '../components/MathText';
import {
  loadLanguageMode,
  saveLanguageMode,
  type LanguageMode,
} from './storage';

interface LanguageContextValue {
  lang: LanguageMode;
  setLang: (mode: LanguageMode) => void;
  t: (vi: string, en?: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<LanguageMode>(() => loadLanguageMode());

  const setLang = useCallback((mode: LanguageMode) => {
    setLangState(mode);
    saveLanguageMode(mode);
  }, []);

  const t = useCallback(
    (vi: string, en?: string): string => {
      if (lang === 'en') return en ?? vi;
      if (lang === 'bilingual' && en && en.trim() !== vi.trim()) {
        return `${vi} / ${en}`;
      }
      return vi;
    },
    [lang]
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      lang: 'vi',
      setLang: () => {},
      t: (vi: string) => vi,
    };
  }
  return ctx;
}

interface BilingualTextProps {
  vi: string;
  en?: string;
  className?: string;
  enClassName?: string;
  inline?: boolean;
}

export const BilingualText: React.FC<BilingualTextProps> = ({
  vi,
  en,
  className = '',
  enClassName = '',
  inline = false,
}) => {
  const { lang } = useLanguage();
  const hasDistinctEn = Boolean(en && en.trim() !== '' && en.trim() !== vi.trim());

  if (lang === 'en') {
    return <span className={className}>{hasDistinctEn ? en : vi}</span>;
  }

  if (lang === 'bilingual' && hasDistinctEn) {
    if (inline) {
      return (
        <span className={className}>
          {vi} <span className="opacity-70">/ {en}</span>
        </span>
      );
    }
    return (
      <span className={`block ${className}`}>
        <span className="block">{vi}</span>
        <span
          className={`mt-1 block border-l-2 border-[#1D4ED8]/30 pl-2.5 text-[0.9em] font-normal text-[#4B5568] ${enClassName}`}
        >
          {en}
        </span>
      </span>
    );
  }

  return <span className={className}>{vi}</span>;
};

interface BilingualMathTextProps {
  vi: string;
  en?: string;
  className?: string;
  enClassName?: string;
}

export const BilingualMathText: React.FC<BilingualMathTextProps> = ({
  vi,
  en,
  className = '',
  enClassName = '',
}) => {
  const { lang } = useLanguage();
  const hasDistinctEn = Boolean(en && en.trim() !== '' && en.trim() !== vi.trim());

  if (lang === 'en') {
    return <MathText text={hasDistinctEn ? (en as string) : vi} className={className} />;
  }

  if (lang === 'bilingual' && hasDistinctEn) {
    return (
      <div className={`space-y-1.5 ${className}`}>
        <MathText text={vi} className="block" />
        <div
          className={`border-l-2 border-[#1D4ED8]/30 pl-2.5 text-[0.92em] text-[#4B5568] ${enClassName}`}
        >
          <MathText text={en as string} />
        </div>
      </div>
    );
  }

  return <MathText text={vi} className={className} />;
};
