import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
  inline?: boolean;
}

type Segment =
  | { type: 'text'; content: string }
  | { type: 'math'; content: string; displayMode: boolean };

function splitMathSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  const regex = /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\\])+\$)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: 'text',
        content: input.slice(lastIndex, match.index),
      });
    }
    const token = match[0];
    if (token.startsWith('$$') && token.endsWith('$$')) {
      segments.push({
        type: 'math',
        content: token.slice(2, -2).trim(),
        displayMode: true,
      });
    } else {
      segments.push({
        type: 'math',
        content: token.slice(1, -1).trim(),
        displayMode: false,
      });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({
      type: 'text',
      content: input.slice(lastIndex),
    });
  }

  return segments;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatPlainText(raw: string): string {
  // Support minimal **bold** emphasis inside text segments cleanly
  const escaped = escapeHtml(raw);
  const withBold = escaped.replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold">$1</strong>');
  return withBold.replace(/\n/g, '<br />');
}

export function renderMathTextToHtml(text: string): string {
  const segments = splitMathSegments(text);
  return segments
    .map((seg) => {
      if (seg.type === 'text') {
        return formatPlainText(seg.content);
      }
      const html = katex.renderToString(seg.content, {
        displayMode: seg.displayMode,
        throwOnError: false,
        strict: false,
      });
      return seg.displayMode
        ? `<div class="max-w-full overflow-x-auto">${html}</div>`
        : `<span class="math-inline-wrap">${html}</span>`;
    })
    .join('');
}

export const MathText: React.FC<MathTextProps> = React.memo(
  ({ text, className = '', inline = false }) => {
    const html = useMemo(() => renderMathTextToHtml(text), [text]);

    return (
      <span
        className={`${inline ? '' : 'leading-relaxed '}break-words ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }
);

MathText.displayName = 'MathText';
