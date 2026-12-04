'use client';

// Componentes animados (estilo Magic UI / React Bits) hechos con Motion.
import { animate, AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

const ease = [0.2, 0.7, 0.2, 1] as const;

/** Palabras que aparecen una a una, de borroso a nítido. */
export function BlurWords({ words, delay = 0, className }: { words: { text: string; className?: string }[]; delay?: number; className?: string }) {
  return (
    <span className={className}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          className={`inline-block ${w.className ?? ''}`}
          initial={{ opacity: 0, filter: 'blur(12px)', y: 18 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{ duration: 0.9, ease, delay: delay + i * 0.13 }}
        >
          {w.text}
          {i < words.length - 1 && ' '}
        </motion.span>
      ))}
    </span>
  );
}

/** Texto que rota entre varias opciones. */
export function RotatingText({ items, interval = 2200, className }: { items: string[]; interval?: number; className?: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (items.length < 2) return;
    const id = setInterval(() => setI((n) => (n + 1) % items.length), interval);
    return () => clearInterval(id);
  }, [items.length, interval]);
  return (
    <span className={`relative inline-grid overflow-hidden ${className ?? ''}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={i}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease }}
          className="truncate"
        >
          {items[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Número que cuenta desde 0 cuando entra en pantalla. */
export function NumberTicker({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (reduce) {
      el.textContent = String(value);
      return;
    }
    const c = animate(0, value, { duration: 1.2, ease: 'easeOut', onUpdate: (v) => (el.textContent = String(Math.round(v))) });
    return () => c.stop();
  }, [inView, value, reduce]);
  return (
    <span ref={ref} className={className}>
      0
    </span>
  );
}

/** Aparece suavemente al entrar en pantalla. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Tarjeta con una luz suave que sigue al mouse. */
export function SpotlightCard({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}
      className={`relative ${className ?? ''}`}
      style={{ backgroundImage: 'radial-gradient(420px circle at var(--mx, 30%) var(--my, 30%), rgb(255 255 255 / 0.07), transparent 60%)' }}
    >
      {children}
    </div>
  );
}
