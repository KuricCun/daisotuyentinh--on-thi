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
  variant?: 'default' | 'hero';
}

function renderTextWithMath(text: string): React.ReactNode {
  return text.includes('$') ? <MathText text={text} inline /> : text;
}

export const BilingualText: React.FC<BilingualTextProps> = ({
  vi,
  en,
  className = '',
  enClassName = '',
  inline = false,
  variant = 'default',
}) => {
  const { lang } = useLanguage();
  const hasDistinctEn = Boolean(en && en.trim() !== '' && en.trim() !== vi.trim());

  if (lang === 'en') {
    const activeText = hasDistinctEn ? (en as string) : vi;
    return <span className={className}>{renderTextWithMath(activeText)}</span>;
  }

  if (lang === 'bilingual' && hasDistinctEn) {
    if (inline) {
      return (
        <span className={className}>
          {renderTextWithMath(vi)}{' '}
          <span className={variant === 'hero' ? 'opacity-85' : 'opacity-70'}>
            / {renderTextWithMath(en as string)}
          </span>
        </span>
      );
    }
    const subBlockCls =
      variant === 'hero'
        ? 'mt-1 block border-l-2 border-white/35 pl-2.5 text-[0.9em] font-normal text-white/85'
        : 'mt-1 block border-l-2 border-[#1D4ED8]/30 pl-2.5 text-[0.9em] font-normal text-[#4B5568] dark:border-sky-400/40 dark:text-slate-400';
    return (
      <span className={`block ${className}`}>
        <span className="block">{renderTextWithMath(vi)}</span>
        <span className={`${subBlockCls} ${enClassName}`}>
          {renderTextWithMath(en as string)}
        </span>
      </span>
    );
  }

  return <span className={className}>{renderTextWithMath(vi)}</span>;
};

interface BilingualMathTextProps {
  vi: string;
  en?: string;
  className?: string;
  enClassName?: string;
  variant?: 'default' | 'hero';
}

export const BilingualMathText: React.FC<BilingualMathTextProps> = ({
  vi,
  en,
  className = '',
  enClassName = '',
  variant = 'default',
}) => {
  const { lang } = useLanguage();
  const hasDistinctEn = Boolean(en && en.trim() !== '' && en.trim() !== vi.trim());

  if (lang === 'en') {
    return <MathText text={hasDistinctEn ? (en as string) : vi} className={className} />;
  }

  if (lang === 'bilingual' && hasDistinctEn) {
    const subCls =
      variant === 'hero'
        ? 'border-l-2 border-white/35 pl-2.5 text-[0.92em] text-white/85'
        : 'border-l-2 border-[#1D4ED8]/30 pl-2.5 text-[0.92em] text-[#4B5568] dark:border-sky-400/40 dark:text-slate-400';
    return (
      <div className={`space-y-1.5 ${className}`}>
        <MathText text={vi} className="block" />
        <div className={`${subCls} ${enClassName}`}>
          <MathText text={en as string} />
        </div>
      </div>
    );
  }

  return <MathText text={vi} className={className} />;
};
