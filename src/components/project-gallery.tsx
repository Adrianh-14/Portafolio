'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';

export function ProjectGallery({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const go = useCallback((d: number) => setIndex((i) => (i + d + images.length) % images.length), [images.length]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, go]);

  return (
    <div className="space-y-4">
      <button
        onClick={() => setOpen(true)}
        className="relative block aspect-[16/9] w-full cursor-zoom-in overflow-hidden rounded-3xl border border-line bg-ink-2"
      >
        <Image src={images[index]} alt={`${title} — captura ${index + 1}`} fill sizes="(min-width: 1152px) 1152px, 100vw" className="object-contain" priority />
      </button>
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setIndex(i)}
              className={`relative aspect-[16/10] w-36 shrink-0 overflow-hidden rounded-xl border transition ${i === index ? 'border-cyan' : 'border-line opacity-60 hover:opacity-100'}`}
            >
              <Image src={src} alt={`${title}, miniatura ${i + 1}`} fill sizes="144px" className="object-cover object-top" />
            </button>
          ))}
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-ink/95 p-4 backdrop-blur" onClick={() => setOpen(false)}>
          <div className="relative h-[85vh] w-full max-w-7xl" onClick={(e) => e.stopPropagation()}>
            <Image src={images[index]} alt={`${title} — captura ${index + 1}`} fill sizes="100vw" className="object-contain" />
          </div>
          <span className="absolute left-1/2 top-6 -translate-x-1/2 font-mono text-sm text-dim">
            {index + 1} / {images.length}
          </span>
          <button onClick={() => setOpen(false)} className="absolute right-6 top-4 text-4xl text-dim hover:text-fg" aria-label="Cerrar">
            ×
          </button>
          {images.length > 1 && (
            <>
              <NavBtn side="left" onClick={(e) => (e.stopPropagation(), go(-1))} />
              <NavBtn side="right" onClick={(e) => (e.stopPropagation(), go(1))} />
            </>
          )}
        </div>
      )}
    </div>
  );
}

function NavBtn({ side, onClick }: { side: 'left' | 'right'; onClick: (e: React.MouseEvent) => void }) {
  return (
    <button
      onClick={onClick}
      aria-label={side === 'left' ? 'Anterior' : 'Siguiente'}
      className={`absolute top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-line bg-ink/80 text-xl hover:border-cyan ${side === 'left' ? 'left-4' : 'right-4'}`}
    >
      {side === 'left' ? '‹' : '›'}
    </button>
  );
}
