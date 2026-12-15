import React from 'react';

export type HeroDecorVariant = 'exams' | 'theory' | 'computations' | 'wrong-review';

interface HeroMathDecorProps {
  variant: HeroDecorVariant;
}

/**
 * Pure decorative SVG linear-algebra motif backdrop for showcase hero banners.
 * Positioned in the background so foreground text keeps full contrast.
 */
export const HeroMathDecor: React.FC<HeroMathDecorProps> = ({ variant }) => {
  const glowTopRight =
    variant === 'wrong-review'
      ? 'bg-pink-400/25'
      : variant === 'theory'
        ? 'bg-fuchsia-400/25'
        : variant === 'computations'
          ? 'bg-cyan-300/25'
          : 'bg-sky-300/25';

  const glowBottomLeft =
    variant === 'wrong-review'
      ? 'bg-amber-300/20'
      : variant === 'theory'
        ? 'bg-sky-400/20'
        : variant === 'computations'
          ? 'bg-indigo-400/25'
          : 'bg-indigo-400/25';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Ambient luminous orbs */}
      <div
        className={`animate-float-slow absolute -top-20 right-6 h-64 w-64 rounded-full blur-3xl ${glowTopRight}`}
      />
      <div
        className={`absolute -bottom-24 -left-10 h-56 w-56 rounded-full blur-3xl ${glowBottomLeft}`}
      />

      {/* Crisp geometric linear algebra line-art on the right edge */}
      <svg
        viewBox="0 0 360 240"
        fill="none"
        className="animate-float-slow absolute top-1/2 -right-4 hidden h-[115%] w-auto -translate-y-1/2 text-white/16 md:block"
      >
        {/* Subtle orthogonal vector basis & parallelogram span */}
        <polygon
          points="160,175 245,145 290,70 205,100"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />

        {/* Coordinate Axes */}
        <line x1="120" y1="175" x2="335" y2="175" stroke="currentColor" strokeWidth="1" />
        <line x1="160" y1="215" x2="160" y2="25" stroke="currentColor" strokeWidth="1" />

        {/* Basis / Eigenvector arrows */}
        <line
          x1="160"
          y1="175"
          x2="245"
          y2="145"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="245" cy="145" r="3.5" fill="currentColor" />

        <line
          x1="160"
          y1="175"
          x2="205"
          y2="100"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="205" cy="100" r="3.5" fill="currentColor" />

        <line
          x1="160"
          y1="175"
          x2="290"
          y2="70"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
        />
        <circle cx="290" cy="70" r="4.5" fill="currentColor" />

        {/* 3x3 Matrix Brackets */}
        <path
          d="M 48 48 L 36 48 L 36 132 L 48 132"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 106 48 L 118 48 L 118 132 L 106 132"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Matrix entries as geometric nodes */}
        {[64, 90, 116].map((cy, rIdx) =>
          [54, 77, 100].map((cx, cIdx) => (
            <circle
              key={`${rIdx}-${cIdx}`}
              cx={cx}
              cy={cy}
              r={rIdx === cIdx ? 4.2 : 2.6}
              fill="currentColor"
              fillOpacity={rIdx === cIdx ? 0.95 : 0.45}
            />
          ))
        )}

        {/* Outer transformation arc */}
        <circle
          cx="290"
          cy="70"
          r="26"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 5"
          strokeOpacity="0.65"
        />
      </svg>
    </div>
  );
};
