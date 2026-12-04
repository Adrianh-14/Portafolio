'use client';

import { useEffect, useMemo, useState } from 'react';

const VISIBLE = 30;
const START = 160; // caracteres ya escritos al cargar

/**
 * Fondo estilo editor: números de línea, minimapa y un HTML que se va
 * escribiendo a medida que bajas por la página.
 */
export function EditorBackground({ lines }: { lines: string[] }) {
  const total = useMemo(() => lines.reduce((n, l) => n + l.length + 1, 0), [lines]);
  const [budget, setBudget] = useState(START);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = document.scrollingElement ?? document.documentElement;
      const max = Math.max(1, el.scrollHeight - window.innerHeight);
      const prog = Math.min(1, Math.max(0, window.scrollY / max));
      setBudget(Math.round(START + prog * (total - START)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [total]);

  const typed = useMemo(() => {
    const out: string[] = [];
    let left = budget;
    for (const line of lines) {
      if (left <= 0) break;
      out.push(line.slice(0, left));
      left -= line.length + 1;
    }
    return out.slice(-VISIBLE);
  }, [budget, lines]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden">
      {/* números de línea */}
      <div className="absolute inset-y-0 left-0 hidden w-[72px] overflow-hidden whitespace-pre-line border-r border-[#1A1A1D] pr-3.5 pt-6 text-right font-mono text-xs leading-7 text-[#2C2C31] lg:block">
        {GUTTER}
      </div>

      {/* código que se escribe */}
      <div className="absolute inset-x-3 bottom-0 top-0 flex flex-col justify-end overflow-hidden whitespace-pre pb-14 font-mono text-[11px] leading-7 opacity-40 sm:opacity-55 sm:text-sm lg:inset-x-24 lg:opacity-100">
        {typed.map((text, i) => {
          const t = text.trim();
          const color = t.startsWith('<!--') ? 'text-[#2E2E34]' : t.startsWith('<') ? 'text-[color-mix(in_oklab,var(--color-cyan)_34%,#0A0A0B)]' : 'text-[#3E3E46]';
          return (
            <div key={i} className={`h-7 ${color}`}>
              {text}
              {i === typed.length - 1 && <span className="ml-0.5 inline-block h-4 w-2 animate-blink bg-cyan align-[-3px]" />}
            </div>
          );
        })}
      </div>

      {/* minimapa */}
      <div className="absolute inset-y-0 right-0 hidden w-[72px] flex-col gap-[5px] overflow-hidden border-l border-[#1A1A1D] px-[18px] py-24 lg:flex">
        {MINIMAP.map((w, i) => (
          <span key={i} className="block h-[3px] shrink-0 rounded-sm bg-[#232327]" style={{ width: w }} />
        ))}
      </div>
    </div>
  );
}

const GUTTER = Array.from({ length: 140 }, (_, i) => i + 1).join('\n');
const MINIMAP = Array.from({ length: 90 }, (_, i) => `${20 + ((i * 37) % 70)}%`);
