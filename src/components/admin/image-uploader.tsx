'use client';

import { uploadPresigned } from '@vercel/blob/client';
import { useRef, useState } from 'react';

type Props = {
  value: string[];
  onChange: (urls: string[]) => void;
  folder: 'projects' | 'profile' | 'tech' | 'docs';
  multiple?: boolean;
  accept?: string;
  shape?: 'wide' | 'round' | 'square';
};

/** Sube imágenes directo a Vercel Blob y permite ordenarlas o quitarlas. */
export function ImageUploader({ value, onChange, folder, multiple = false, accept = 'image/*', shape = 'wide' }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  async function handleFiles(files: FileList | File[]) {
    const list = Array.from(files).slice(0, multiple ? 20 : 1);
    if (!list.length) return;
    setError(null);
    const uploaded: string[] = [];
    try {
      for (const [i, file] of list.entries()) {
        setBusy(`Subiendo ${i + 1} de ${list.length}...`);
        const safe = file.name.toLowerCase().replace(/[^a-z0-9.\-_]/g, '-');
        const blob = await uploadPresigned(`${folder}/${safe}`, file, { access: 'public', handleUploadUrl: '/api/upload' });
        uploaded.push(blob.url);
      }
      onChange(multiple ? [...value, ...uploaded] : uploaded);
    } catch (e) {
      setError((e as Error).message || 'No se pudo subir el archivo');
    } finally {
      setBusy(null);
      if (input.current) input.current.value = '';
    }
  }

  const move = (from: number, to: number) => {
    if (to < 0 || to >= value.length) return;
    const next = [...value];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    onChange(next);
  };

  const thumb = shape === 'round' ? 'size-28 rounded-full' : shape === 'square' ? 'size-20 rounded-xl' : 'aspect-[16/10] w-44 rounded-xl';
  const isPdf = (u: string) => u.toLowerCase().endsWith('.pdf');

  return (
    <div className="space-y-3">
      {value.length > 0 && (
        <ul className="flex flex-wrap gap-3">
          {value.map((url, i) => (
            <li key={url} className="group relative">
              {isPdf(url) ? (
                <a href={url} target="_blank" rel="noreferrer" className="grid h-20 w-44 place-items-center rounded-xl border border-line bg-ink-2 text-xs text-cyan">
                  PDF subido ↗
                </a>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={url} alt="" className={`${thumb} border border-line bg-ink-2 object-cover object-top`} />
              )}
              {multiple && i === 0 && (
                <span className="absolute left-2 top-2 rounded-md bg-cyan px-1.5 py-0.5 text-[10px] font-bold text-ink">PORTADA</span>
              )}
              <div className="absolute inset-x-1 bottom-1 flex justify-center gap-1 opacity-0 transition group-hover:opacity-100">
                {multiple && (
                  <>
                    <IconBtn label="Mover a la izquierda" onClick={() => move(i, i - 1)}>←</IconBtn>
                    <IconBtn label="Mover a la derecha" onClick={() => move(i, i + 1)}>→</IconBtn>
                  </>
                )}
                <IconBtn label="Quitar" danger onClick={() => onChange(value.filter((_, j) => j !== i))}>✕</IconBtn>
              </div>
            </li>
          ))}
        </ul>
      )}

      {(multiple || value.length === 0) && (
        <button
          type="button"
          onClick={() => input.current?.click()}
          onDragOver={(e) => (e.preventDefault(), setDragOver(true))}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            handleFiles(e.dataTransfer.files);
          }}
          disabled={!!busy}
          className={`flex w-full flex-col items-center justify-center gap-1 rounded-xl border border-dashed px-4 py-6 text-sm transition ${dragOver ? 'border-cyan bg-cyan/5' : 'border-white/15 hover:border-cyan/50'}`}
        >
          <span className="font-medium">{busy ?? (multiple ? 'Arrastra imágenes o haz clic para subir' : 'Arrastra un archivo o haz clic para subir')}</span>
          <span className="text-xs text-dim">Se guardan en Vercel Blob · máx. 10 MB</span>
        </button>
      )}
      {!multiple && value.length > 0 && (
        <button type="button" onClick={() => input.current?.click()} className="text-xs font-medium text-cyan hover:underline" disabled={!!busy}>
          {busy ?? 'Cambiar archivo'}
        </button>
      )}
      <input ref={input} type="file" accept={accept} multiple={multiple} hidden onChange={(e) => e.target.files && handleFiles(e.target.files)} />
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}

function IconBtn({ children, label, onClick, danger }: { children: React.ReactNode; label: string; onClick: () => void; danger?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`grid size-7 place-items-center rounded-lg bg-ink/90 text-xs backdrop-blur ${danger ? 'text-red-400 hover:bg-red-500/20' : 'hover:bg-white/10'}`}
    >
      {children}
    </button>
  );
}
