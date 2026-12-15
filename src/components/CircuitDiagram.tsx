import React from 'react';
import type { CircuitDiagramId } from '../types/theory';

interface CircuitDiagramProps {
  circuitId: CircuitDiagramId;
}

export const CircuitDiagram: React.FC<CircuitDiagramProps> = ({ circuitId }) => {
  if (circuitId === 'cd5-q24') {
    return (
      <div className="my-3 flex justify-center rounded-xl border border-[#E6E1D8] bg-[#FAF8F5] p-3 text-[#131B2E] dark:border-slate-800 dark:bg-slate-950/75 dark:text-slate-100">
        <svg viewBox="0 0 360 190" className="h-44 w-auto max-w-full" role="img" aria-label="Sơ đồ mạch điện Câu 24">
          <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Outer loop */}
            <path d="M55 38 H140" />
            <path d="M140 38 l5 -9 10 18 10 -18 10 18 10 -18 5 9 H245" />
            {/* V1 (+ left long, - right short) */}
            <line x1="252" y1="22" x2="252" y2="54" stroke="#D97706" strokeWidth="2.5" />
            <line x1="262" y1="29" x2="262" y2="47" stroke="#D97706" strokeWidth="3.5" />
            <path d="M262 38 H305 V158 H262" />
            {/* Middle branch */}
            <path d="M55 98 H140 l5 -9 10 18 10 -18 10 18 10 -18 5 9 H305" />
            {/* Bottom branch */}
            <path d="M55 38 V158 H140 l5 -9 10 18 10 -18 10 18 10 -18 5 9 H252" />
            {/* V2 (+ left long, - right short) */}
            <line x1="252" y1="142" x2="252" y2="174" stroke="#D97706" strokeWidth="2.5" />
            <line x1="262" y1="149" x2="262" y2="167" stroke="#D97706" strokeWidth="3.5" />
          </g>
          {/* Current arrows */}
          <polygon points="55,75 50,65 60,65" fill="#E11D48" />
          <polygon points="95,98 85,93 85,103" fill="#E11D48" />
          <polygon points="55,134 50,124 60,124" fill="#E11D48" />
          <g fill="currentColor" fontSize="13" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            <text x="155" y="21">R₁ = 2Ω</text>
            <text x="242" y="17" fill="#D97706">V₁ = 12V (+/−)</text>
            <text x="155" y="81">R₂ = 3Ω</text>
            <text x="155" y="141">R₃ = 1Ω</text>
            <text x="242" y="186" fill="#D97706">V₂ = 4V (+/−)</text>
            <text x="26" y="72" fill="#E11D48">I₁</text>
            <text x="72" y="116" fill="#E11D48">I₂</text>
            <text x="26" y="132" fill="#E11D48">I₃</text>
          </g>
        </svg>
      </div>
    );
  }

  if (circuitId === 'cd5-q25') {
    return (
      <div className="my-3 flex justify-center rounded-xl border border-[#E6E1D8] bg-[#FAF8F5] p-3 text-[#131B2E] dark:border-slate-800 dark:bg-slate-950/75 dark:text-slate-100">
        <svg viewBox="0 0 380 190" className="h-44 w-auto max-w-full" role="img" aria-label="Sơ đồ mạch điện Câu 25">
          <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Top rail with R1 and R2 */}
            <path d="M55 38 H100 l5 -9 10 18 10 -18 10 18 10 -18 5 9 H230 l5 -9 10 18 10 -18 10 18 10 -18 5 9 H325" />
            {/* Bottom rail */}
            <path d="M55 158 H325" />
            {/* Left V1 (+ top long, - bot short) */}
            <path d="M55 38 V90" />
            <line x1="39" y1="90" x2="71" y2="90" stroke="#D97706" strokeWidth="2.5" />
            <line x1="46" y1="100" x2="64" y2="100" stroke="#D97706" strokeWidth="3.5" />
            <path d="M55 100 V158" />
            {/* Middle R3 */}
            <path d="M190 38 V72 l9 5 -18 10 18 10 -18 10 18 10 -9 5 V158" />
            {/* Right V2 (+ top long, - bot short) */}
            <path d="M325 38 V90" />
            <line x1="309" y1="90" x2="341" y2="90" stroke="#D97706" strokeWidth="2.5" />
            <line x1="316" y1="100" x2="334" y2="100" stroke="#D97706" strokeWidth="3.5" />
            <path d="M325 100 V158" />
          </g>
          {/* Current arrows */}
          <polygon points="175,38 165,33 165,43" fill="#E11D48" />
          <polygon points="300,38 310,33 310,43" fill="#E11D48" />
          <polygon points="190,145 185,135 195,135" fill="#E11D48" />
          <g fill="currentColor" fontSize="13" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            <text x="108" y="21">R₁ = 4Ω</text>
            <text x="238" y="21">R₂ = 2Ω</text>
            <text x="205" y="102">R₃ = 6Ω</text>
            <text x="8" y="99" fill="#D97706">V₁=10V</text>
            <text x="342" y="99" fill="#D97706">V₂=5V</text>
            <text x="163" y="26" fill="#E11D48">I₁</text>
            <text x="303" y="26" fill="#E11D48">I₂</text>
            <text x="202" y="143" fill="#E11D48">I₃</text>
          </g>
        </svg>
      </div>
    );
  }

  if (circuitId === 'cd5-q26') {
    return (
      <div className="my-3 flex justify-center rounded-xl border border-[#E6E1D8] bg-[#FAF8F5] p-3 text-[#131B2E] dark:border-slate-800 dark:bg-slate-950/75 dark:text-slate-100">
        <svg viewBox="0 0 380 205" className="h-48 w-auto max-w-full" role="img" aria-label="Sơ đồ mạch điện Câu 26">
          <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Top rail R1, R3 */}
            <path d="M55 38 H100 l5 -9 10 18 10 -18 10 18 10 -18 5 9 H230 l5 -9 10 18 10 -18 10 18 10 -18 5 9 H325" />
            {/* Bottom rail */}
            <path d="M55 175 H325" />
            {/* Left V1 (+ top) */}
            <path d="M55 38 V96" />
            <line x1="39" y1="96" x2="71" y2="96" stroke="#D97706" strokeWidth="2.5" />
            <line x1="46" y1="106" x2="64" y2="106" stroke="#D97706" strokeWidth="3.5" />
            <path d="M55 106 V175" />
            {/* Middle R2 + V2 (- top, + bottom) */}
            <path d="M190 38 V60 l9 5 -18 9 18 9 -18 9 18 9 -9 5 V132" />
            <line x1="181" y1="132" x2="199" y2="132" stroke="#D97706" strokeWidth="3.5" />
            <line x1="174" y1="142" x2="206" y2="142" stroke="#D97706" strokeWidth="2.5" />
            <path d="M190 142 V175" />
            {/* Right V3 (+ top) */}
            <path d="M325 38 V96" />
            <line x1="309" y1="96" x2="341" y2="96" stroke="#D97706" strokeWidth="2.5" />
            <line x1="316" y1="106" x2="334" y2="106" stroke="#D97706" strokeWidth="3.5" />
            <path d="M325 106 V175" />
          </g>
          {/* Current arrows */}
          <polygon points="175,38 165,33 165,43" fill="#E11D48" />
          <polygon points="300,38 310,33 310,43" fill="#E11D48" />
          <polygon points="190,124 185,114 195,114" fill="#E11D48" />
          <g fill="currentColor" fontSize="13" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            <text x="108" y="21">R₁ = 1Ω</text>
            <text x="238" y="21">R₃ = 3Ω</text>
            <text x="204" y="88">R₂ = 2Ω</text>
            <text x="12" y="105" fill="#D97706">V₁=6V</text>
            <text x="208" y="142" fill="#D97706">V₂=4V (−/+)</text>
            <text x="342" y="105" fill="#D97706">V₃=2V</text>
            <text x="163" y="26" fill="#E11D48">I₁</text>
            <text x="303" y="26" fill="#E11D48">I₃</text>
            <text x="202" y="120" fill="#E11D48">I₂</text>
          </g>
        </svg>
      </div>
    );
  }

  // cd5-q27
  return (
    <div className="my-3 flex justify-center rounded-xl border border-[#E6E1D8] bg-[#FAF8F5] p-3 text-[#131B2E] dark:border-slate-800 dark:bg-slate-950/75 dark:text-slate-100">
      <svg viewBox="0 0 380 250" className="h-56 w-auto max-w-full" role="img" aria-label="Sơ đồ mạch điện 3 mắt lưới Câu 27">
        <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Top A-B (7V: - left, + right) and B-C (4 ohm) */}
          <path d="M55 34 H120" />
          <line x1="120" y1="25" x2="120" y2="43" stroke="#D97706" strokeWidth="3.5" />
          <line x1="130" y1="18" x2="130" y2="50" stroke="#D97706" strokeWidth="2.5" />
          <path d="M130 34 H220 l5 -8 8 16 8 -16 8 16 8 -16 5 8 H310" />
          {/* Middle D-E (1 ohm) */}
          <path d="M55 128 H100 l5 -8 8 16 8 -16 8 16 8 -16 5 8 H185" />
          {/* Bottom F-G (7 ohm) and G-H (8 ohm) */}
          <path d="M55 222 H100 l5 -8 8 16 8 -16 8 16 8 -16 5 8 H220 l5 -8 8 16 8 -16 8 16 8 -16 5 8 H310" />
          {/* Left vertical A-D (5 ohm) and D-F (15V: + top, - bot) */}
          <path d="M55 34 V56 l8 5 -16 8 16 8 -16 8 16 8 -8 5 V165" />
          <line x1="41" y1="165" x2="69" y2="165" stroke="#D97706" strokeWidth="2.5" />
          <line x1="47" y1="175" x2="63" y2="175" stroke="#D97706" strokeWidth="3.5" />
          <path d="M55 175 V222" />
          {/* Middle vertical B-E (3 ohm) and E-G (4 ohm) */}
          <path d="M185 34 V56 l8 5 -16 8 16 8 -16 8 16 8 -8 5 V150 l8 5 -16 8 16 8 -16 8 16 8 -8 5 V222" />
          {/* Right vertical C-H (10V: + top, - bot and 1 ohm) */}
          <path d="M310 34 V78" />
          <line x1="296" y1="78" x2="324" y2="78" stroke="#D97706" strokeWidth="2.5" />
          <line x1="302" y1="88" x2="318" y2="88" stroke="#D97706" strokeWidth="3.5" />
          <path d="M310 88 V150 l8 5 -16 8 16 8 -16 8 16 8 -8 5 V222" />
          {/* Loop arrows I1, I2, I3 */}
          <path d="M108 72 A15 15 0 1 1 106 86" stroke="#E11D48" />
          <path d="M108 166 A15 15 0 1 1 106 180" stroke="#E11D48" />
          <path d="M244 118 A15 15 0 1 1 242 132" stroke="#E11D48" />
        </g>
        <g fill="currentColor" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          <text x="115" y="14" fill="#D97706">7V (−/+)</text>
          <text x="234" y="18">4Ω</text>
          <text x="112" y="114">1Ω</text>
          <text x="112" y="242">7Ω</text>
          <text x="236" y="242">8Ω</text>
          <text x="20" y="84">5Ω</text>
          <text x="14" y="174" fill="#D97706">15V</text>
          <text x="197" y="84">3Ω</text>
          <text x="197" y="176">4Ω</text>
          <text x="328" y="88" fill="#D97706">10V</text>
          <text x="328" y="176">1Ω</text>
          <text x="114" y="84" fill="#E11D48">I₁</text>
          <text x="114" y="178" fill="#E11D48">I₂</text>
          <text x="250" y="130" fill="#E11D48">I₃</text>
        </g>
      </svg>
    </div>
  );
};
