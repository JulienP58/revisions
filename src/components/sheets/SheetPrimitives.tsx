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

export const ChapterTldr: React.FC<{
  subject?: 'asd3' | 'gl';
  what: React.ReactNode;
  why: React.ReactNode;
  example: React.ReactNode;
}> = ({ subject = 'asd3', what, why, example }) => {
  const accent =
    subject === 'gl'
      ? {
          wrap: 'border-rose-200/80 dark:border-rose-900/50 bg-gradient-to-br from-rose-50/75 via-white to-pink-50/40 dark:from-rose-950/25 dark:via-zinc-900 dark:to-pink-950/15',
          badge: 'bg-rose-600 text-white',
          label: 'text-rose-700 dark:text-rose-400',
        }
      : {
          wrap: 'border-sky-200/80 dark:border-sky-900/50 bg-gradient-to-br from-sky-50/75 via-white to-cyan-50/40 dark:from-sky-950/25 dark:via-zinc-900 dark:to-cyan-950/15',
          badge: 'bg-sky-600 text-white',
          label: 'text-sky-700 dark:text-sky-400',
        };

  return (
    <div className={`rounded-2xl border p-4 sm:p-5 shadow-2xs space-y-3 ${accent.wrap}`}>
      <div className="flex items-center gap-2">
        <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${accent.badge}`}>
          <Sparkles className="h-3 w-3" /> En 30 secondes
        </span>
        <span className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white">
          C’est quoi ce chapitre concrètement ?
        </span>
      </div>
      <div className="grid gap-3 md:grid-cols-3 text-xs sm:text-[13px] leading-relaxed text-zinc-700 dark:text-zinc-300">
        <div className="rounded-xl border border-zinc-200/70 dark:border-zinc-800/80 bg-white/85 dark:bg-zinc-950/60 p-3 space-y-1">
          <p className={`text-[10px] font-extrabold uppercase tracking-wider ${accent.label}`}>En clair</p>
          <div>{what}</div>
        </div>
        <div className="rounded-xl border border-zinc-200/70 dark:border-zinc-800/80 bg-white/85 dark:bg-zinc-950/60 p-3 space-y-1">
          <p className={`text-[10px] font-extrabold uppercase tracking-wider ${accent.label}`}>À quoi ça sert</p>
          <div>{why}</div>
        </div>
        <div className="rounded-xl border border-zinc-200/70 dark:border-zinc-800/80 bg-white/85 dark:bg-zinc-950/60 p-3 space-y-1">
          <p className={`text-[10px] font-extrabold uppercase tracking-wider ${accent.label}`}>Exemple concret</p>
          <div>{example}</div>
        </div>
      </div>
    </div>
  );
};

export const SectionHeading: React.FC<{
  id?: string;
  num: string;
  title: string;
  subtitle?: string;
}> = ({ id, num, title, subtitle }) => (
  <div id={id} className="scroll-mt-24 pt-5 border-t border-zinc-200/75 dark:border-zinc-800/80 first:border-t-0 first:pt-0">
    <div className="flex items-center gap-3">
      <span className="font-mono text-[11px] font-bold tracking-widest text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800/90 border border-zinc-200/90 dark:border-zinc-700/80 rounded-md px-2 py-0.5 shrink-0">
        {num}
      </span>
      <h3 className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-white tracking-tight">
        {title}
      </h3>
    </div>
    {subtitle && (
      <p className="mt-1.5 ml-11 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
        {subtitle}
      </p>
    )}
  </div>
);

export const CourseBlock: React.FC<{
  title?: string;
  children: React.ReactNode;
}> = ({ title, children }) => (
  <div className="space-y-3 text-sm sm:text-[15px] text-zinc-700 dark:text-zinc-300 leading-7">
    {title && (
      <h4 className="font-display text-sm sm:text-base font-bold text-zinc-950 dark:text-white tracking-tight">
        {title}
      </h4>
    )}
    <div className="space-y-2.5">{children}</div>
  </div>
);

export const KeyPointsList: React.FC<{
  title: string;
  ordered?: boolean;
  items: { lead?: string; text: React.ReactNode }[];
}> = ({ title, ordered = false, items }) => {
  const ListTag = ordered ? 'ol' : 'ul';
  return (
    <div className="rounded-xl border border-zinc-200/85 dark:border-zinc-800 bg-zinc-50/65 dark:bg-zinc-900/50 p-4 sm:p-5 space-y-2.5">
      <h4 className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
        {title}
      </h4>
      <ListTag
        className={`${
          ordered ? 'list-decimal' : 'list-disc'
        } pl-5 space-y-2 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed`}
      >
        {items.map((item, idx) => (
          <li key={idx}>
            {item.lead && (
              <strong className="text-zinc-950 dark:text-white">{item.lead} : </strong>
            )}
            {item.text}
          </li>
        ))}
      </ListTag>
    </div>
  );
};

export const FormulaCard: React.FC<{
  title: string;
  tex: string;
  cloze: boolean;
  note?: React.ReactNode;
  accent?: string;
}> = ({ title, tex, cloze, note, accent = 'text-zinc-700 dark:text-zinc-300' }) => (
  <div className="rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/75 dark:bg-zinc-900/60 p-4 space-y-2.5">
    <p className={`text-[11px] font-bold uppercase tracking-wider ${accent}`}>{title}</p>
    <Cloze active={cloze} block>
      <div className="rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800 px-3.5 py-2.5 shadow-2xs">
        <MathFormula block tex={tex} />
      </div>
    </Cloze>
    {note && <div className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">{note}</div>}
  </div>
);

export const Callout: React.FC<{
  type: 'trap' | 'tip' | 'exam' | 'method';
  title: string;
  children: React.ReactNode;
}> = ({ type, title, children }) => {
  const styles =
    type === 'trap'
      ? 'border-l-rose-500 border-zinc-200/85 dark:border-zinc-800 bg-rose-50/50 dark:bg-rose-950/20 text-zinc-800 dark:text-zinc-200'
      : type === 'exam'
      ? 'border-l-indigo-500 border-zinc-200/85 dark:border-zinc-800 bg-indigo-50/45 dark:bg-indigo-950/20 text-zinc-800 dark:text-zinc-200'
      : type === 'method'
      ? 'border-l-emerald-500 border-zinc-200/85 dark:border-zinc-800 bg-emerald-50/45 dark:bg-emerald-950/20 text-zinc-800 dark:text-zinc-200'
      : 'border-l-amber-500 border-zinc-200/85 dark:border-zinc-800 bg-amber-50/50 dark:bg-amber-950/20 text-zinc-800 dark:text-zinc-200';

  const titleColor =
    type === 'trap'
      ? 'text-rose-700 dark:text-rose-300'
      : type === 'exam'
      ? 'text-indigo-700 dark:text-indigo-300'
      : type === 'method'
      ? 'text-emerald-700 dark:text-emerald-300'
      : 'text-amber-800 dark:text-amber-300';

  const Icon =
    type === 'trap'
      ? AlertTriangle
      : type === 'exam'
      ? Sparkles
      : type === 'method'
      ? Compass
      : Lightbulb;

  return (
    <div className={`rounded-xl border border-l-[3px] p-4 sm:p-5 text-xs sm:text-sm leading-relaxed ${styles}`}>
      <div className={`mb-2 flex items-center gap-2 font-bold ${titleColor}`}>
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
  <div className="rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 overflow-hidden shadow-2xs">
    <div className="flex flex-wrap items-center gap-2 border-b border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-900 px-4 py-2.5">
      <BookMarked className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400 shrink-0" />
      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300 bg-sky-500/10 px-1.5 py-0.5 rounded">
        {tag}
      </span>
      <span className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white">
        {title}
      </span>
    </div>
    <div className="p-4 sm:p-5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 space-y-3.5 leading-relaxed">
      {prompt && (
        <div className="rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-950/70 px-4 py-3 space-y-1">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Énoncé
          </p>
          <div className="text-zinc-900 dark:text-zinc-100 font-medium">{prompt}</div>
        </div>
      )}
      <div className="space-y-2.5">
        {prompt && (
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-400">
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
    <div className="rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 overflow-hidden shadow-2xs">
      <div className="flex items-center justify-between gap-2 border-b border-zinc-200/80 dark:border-zinc-800 bg-emerald-50/50 dark:bg-emerald-950/20 px-4 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <PenTool className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 bg-emerald-500/12 px-1.5 py-0.5 rounded shrink-0">
            À toi de jouer
          </span>
          <span className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white truncate">
            {title}
          </span>
        </div>
        {onOpenCalc && (
          <button
            type="button"
            onClick={onOpenCalc}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1 text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 cursor-pointer"
          >
            <Calculator className="h-3 w-3" /> Calculatrice
          </button>
        )}
      </div>
      <div className="p-4 sm:p-5 space-y-3 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
        <div className="rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/60 px-4 py-3">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
            Énoncé
          </p>
          <div>{prompt}</div>
        </div>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/18 transition cursor-pointer"
        >
          {open ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
          {open ? 'Masquer le corrigé' : 'Voir le corrigé détaillé'}
        </button>
        {open && (
          <div className="rounded-lg border border-emerald-500/25 bg-emerald-50/45 dark:bg-emerald-950/20 p-4 space-y-2 text-xs sm:text-sm">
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
  langColor = 'text-zinc-100',
}) => (
  <div className="overflow-hidden rounded-xl border border-zinc-800/90 bg-[#0c0c0f] shadow-sm">
    {label && (
      <div className="flex items-center justify-between border-b border-zinc-800/80 bg-[#121216] px-3.5 py-2">
        <span className="font-mono text-[11px] font-medium text-zinc-400">{label}</span>
        <div className="flex items-center gap-1.5 opacity-60">
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
        </div>
      </div>
    )}
    <pre className={`overflow-x-auto p-4 font-mono text-xs leading-relaxed ${langColor}`}>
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
  <div className="rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-4 space-y-3">
    <p className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white">{title}</p>
    <div className="grid gap-3 lg:grid-cols-2">
      <CodeBlock label="C++" code={cpp} langColor="text-sky-300" />
      <CodeBlock label="RISC-V (32 bits)" code={asm} langColor="text-emerald-300" />
    </div>
    {note && <div className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">{note}</div>}
  </div>
);

export const SheetTable: React.FC<{
  headers: string[];
  rows: (React.ReactNode)[][];
  monoCols?: number[];
}> = ({ headers, rows, monoCols = [] }) => (
  <div className="overflow-x-auto rounded-xl border border-zinc-200/90 dark:border-zinc-800 shadow-2xs">
    <table className="w-full text-left text-xs sm:text-sm">
      <thead className="bg-zinc-50 dark:bg-zinc-900/90 border-b border-zinc-200/80 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300">
        <tr>
          {headers.map((h, i) => (
            <th key={i} className="px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/70 bg-white dark:bg-zinc-950/60">
        {rows.map((row, ri) => (
          <tr key={ri} className="hover:bg-zinc-50/80 dark:hover:bg-zinc-900/50 transition-colors">
            {row.map((cell, ci) => (
              <td
                key={ci}
                className={`px-4 py-3 ${monoCols.includes(ci) ? 'font-mono text-xs' : ''}`}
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
