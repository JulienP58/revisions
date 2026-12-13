import React, { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';

interface ClozeProps {
  active: boolean;
  children: React.ReactNode;
  block?: boolean;
}

export const Cloze: React.FC<ClozeProps> = ({ active, children, block = false }) => {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!active) setRevealed(false);
  }, [active]);

  if (!active || revealed) {
    return (
      <span
        onClick={() => active && setRevealed(false)}
        className={
          active
            ? 'inline-block rounded-md bg-emerald-500/12 px-1.5 py-0.5 ring-1 ring-emerald-500/30 cursor-pointer transition-all'
            : block
            ? 'block'
            : 'inline'
        }
        title={active ? 'Cliquer pour masquer à nouveau' : undefined}
      >
        {children}
      </span>
    );
  }

  if (block) {
    return (
      <button
        type="button"
        onClick={() => setRevealed(true)}
        className="group relative my-1.5 w-full rounded-xl border border-dashed border-indigo-400/50 bg-indigo-50/70 dark:bg-indigo-950/30 p-3 text-left transition hover:border-indigo-500 hover:bg-indigo-100/70 dark:hover:bg-indigo-950/50"
      >
        <div className="cloze-hidden pointer-events-none opacity-40">{children}</div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white shadow-sm group-hover:scale-105 transition">
            <Eye className="h-3.5 w-3.5" /> Révéler la formule / réponse
          </span>
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setRevealed(true)}
      className="inline-flex items-center gap-1 rounded-md border border-dashed border-indigo-400/60 bg-indigo-500/10 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/20 transition align-baseline"
      title="Cliquer pour révéler"
    >
      <Eye className="h-3 w-3" />
      <span>???</span>
    </button>
  );
};
