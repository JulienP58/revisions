import React, { useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  Lightbulb,
  PenTool,
  Sparkles,
} from 'lucide-react';
import { MathFormula } from '../MathText';
import { Cloze } from '../Cloze';

export const SectionHeading: React.FC<{
  id?: string;
  num: string;
  title: string;
  subtitle?: string;
}> = ({ id, num, title, subtitle }) => (
  <div id={id} className="scroll-mt-20 pt-2 border-t border-slate-100 dark:border-slate-800/80 first:border-t-0 first:pt-0">
    <div className="flex items-baseline gap-3">
      <span className="font-mono text-xs font-extrabold tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-lg px-2 py-0.5 shrink-0">
        {num}
      </span>
      <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight">
        {title}
      </h3>
    </div>
    {subtitle && (
      <p className="mt-1 ml-11 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
        {subtitle}
      </p>
    )}
  </div>
);

export const FormulaCard: React.FC<{
  title: string;
  tex: string;
  cloze: boolean;
  note?: React.ReactNode;
  accent?: string;
}> = ({ title, tex, cloze, note, accent = 'text-indigo-600 dark:text-indigo-400' }) => (
  <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-2">
    <p className={`text-[11px] font-bold uppercase tracking-wider ${accent}`}>{title}</p>
    <Cloze active={cloze} block>
      <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 px-3 py-2">
        <MathFormula block tex={tex} />
      </div>
    </Cloze>
    {note && <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{note}</div>}
  </div>
);

export const Callout: React.FC<{
  type: 'trap' | 'tip' | 'exam' | 'method';
  title: string;
  children: React.ReactNode;
}> = ({ type, title, children }) => {
  const styles =
    type === 'trap'
      ? 'border-rose-500/30 bg-rose-50/75 dark:bg-rose-950/30 text-rose-950 dark:text-rose-200'
      : type === 'exam'
      ? 'border-indigo-500/30 bg-indigo-50/75 dark:bg-indigo-950/30 text-indigo-950 dark:text-indigo-200'
      : type === 'method'
      ? 'border-emerald-500/30 bg-emerald-50/75 dark:bg-emerald-950/25 text-emerald-950 dark:text-emerald-200'
      : 'border-amber-500/30 bg-amber-50/75 dark:bg-amber-950/25 text-amber-950 dark:text-amber-200';
  const Icon =
    type === 'trap'
      ? AlertTriangle
      : type === 'exam'
      ? Sparkles
      : type === 'method'
      ? Compass
      : Lightbulb;

  return (
    <div className={`rounded-2xl border p-4 sm:p-5 text-xs sm:text-sm leading-relaxed ${styles}`}>
      <div className="mb-2 flex items-center gap-2 font-bold">
        <Icon className="h-4 w-4 shrink-0" />
        <span>{title}</span>
      </div>
      <div className="space-y-1.5">{children}</div>
    </div>
  );
};

export const WorkedExample: React.FC<{
  tag?: string;
  title: string;
  prompt?: React.ReactNode;
  children: React.ReactNode;
}> = ({ tag = 'Exemple résolu', title, prompt, children }) => (
  <div className="rounded-2xl border border-sky-500/25 bg-sky-50/35 dark:bg-sky-950/15 overflow-hidden">
    <div className="flex flex-wrap items-center gap-2 border-b border-sky-500/20 bg-sky-500/10 px-4 py-2.5">
      <BookMarked className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400 shrink-0" />
      <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-300">
        {tag}
      </span>
      <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
        — {title}
      </span>
    </div>
    <div className="p-4 sm:p-5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-3.5 leading-relaxed">
      {prompt && (
        <div className="rounded-xl border border-sky-500/25 bg-white/90 dark:bg-slate-900/90 px-4 py-3 space-y-1">
          <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            Énoncé
          </p>
          <div className="text-slate-800 dark:text-slate-200 font-medium">{prompt}</div>
        </div>
      )}
      <div className="space-y-2.5">
        {prompt && (
          <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
            Correction pas à pas
          </p>
        )}
        {children}
      </div>
    </div>
  </div>
);

export const MiniExercise: React.FC<{
  title: string;
  prompt: React.ReactNode;
  solution: React.ReactNode;
  onOpenCalc?: () => void;
}> = ({ title, prompt, solution, onOpenCalc }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-emerald-500/30 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
      <div className="flex items-center justify-between gap-2 border-b border-emerald-500/20 bg-emerald-500/10 px-4 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <PenTool className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 shrink-0">
            À toi de jouer
          </span>
          <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
            — {title}
          </span>
        </div>
        {onOpenCalc && (
          <button
            type="button"
            onClick={onOpenCalc}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-indigo-500/30 bg-white/90 dark:bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 cursor-pointer"
          >
            <Calculator className="h-3 w-3" /> Calculatrice
          </button>
        )}
      </div>
      <div className="p-4 sm:p-5 space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 px-4 py-3">
          <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
            Énoncé
          </p>
          <div>{prompt}</div>
        </div>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 transition cursor-pointer"
        >
          {open ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
          {open ? 'Masquer le corrigé' : 'Voir le corrigé détaillé'}
        </button>
        {open && (
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-50/50 dark:bg-emerald-950/25 p-4 space-y-2 text-xs sm:text-sm">
            <p className="inline-flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" /> Corrigé détaillé
            </p>
            <div className="space-y-2">{solution}</div>
          </div>
        )}
      </div>
    </div>
  );
};

export const CodeBlock: React.FC<{ label?: string; code: string; langColor?: string }> = ({
  label,
  code,
  langColor = 'text-slate-100',
}) => (
  <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
    {label && (
      <div className="border-b border-slate-800 bg-slate-900/90 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </div>
    )}
    <pre className={`overflow-x-auto p-3.5 font-mono text-xs leading-relaxed ${langColor}`}>
      <code>{code}</code>
    </pre>
  </div>
);

export const SideBySideCode: React.FC<{
  title: string;
  cpp: string;
  asm: string;
  note?: React.ReactNode;
}> = ({ title, cpp, asm, note }) => (
  <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4 space-y-3">
    <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{title}</p>
    <div className="grid gap-3 lg:grid-cols-2">
      <CodeBlock label="C++" code={cpp} langColor="text-sky-300" />
      <CodeBlock label="RISC-V (32 bits)" code={asm} langColor="text-emerald-300" />
    </div>
    {note && <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{note}</div>}
  </div>
);

export const SheetTable: React.FC<{
  headers: string[];
  rows: (React.ReactNode)[][];
  monoCols?: number[];
}> = ({ headers, rows, monoCols = [] }) => (
  <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
    <table className="w-full text-left text-xs sm:text-sm">
      <thead className="bg-slate-100/90 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200">
        <tr>
          {headers.map((h, i) => (
            <th key={i} className="px-3.5 py-2.5 font-bold whitespace-nowrap">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 bg-white dark:bg-slate-900">
        {rows.map((row, ri) => (
          <tr key={ri} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
            {row.map((cell, ci) => (
              <td
                key={ci}
                className={`px-3.5 py-2.5 ${monoCols.includes(ci) ? 'font-mono text-xs' : ''}`}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
