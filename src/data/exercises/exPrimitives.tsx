import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ModuleId } from '../../types';

export type ExerciseGroup =
  | 'td1'
  | 'td2'
  | 'td3'
  | 'td4'
  | 'td5'
  | 'td6'
  | 'td7'
  | 'annale';

export interface WorkedStep {
  title: string;
  body: React.ReactNode;
}

export interface WorkedExercise {
  id: string;
  group: ExerciseGroup;
  moduleId: ModuleId;
  ref: string;
  title: string;
  needsCalc?: boolean;
  needsRiscv?: boolean;
  prompt: React.ReactNode;
  steps: WorkedStep[];
}

export const ExTable: React.FC<{
  headers: string[];
  rows: React.ReactNode[][];
  monoCols?: number[];
  centerCols?: number[];
  compact?: boolean;
}> = ({ headers, rows, monoCols = [], centerCols = [], compact = false }) => (
  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900">
    <table className={`w-full text-left ${compact ? 'text-[11px]' : 'text-xs'}`}>
      <thead className="bg-slate-100/90 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700">
        <tr>
          {headers.map((h, i) => (
            <th
              key={i}
              className={`${compact ? 'px-2 py-1.5' : 'px-3 py-2'} font-bold whitespace-nowrap ${
                centerCols.includes(i) ? 'text-center' : ''
              }`}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
        {rows.map((row, ri) => (
          <tr key={ri} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
            {row.map((cell, ci) => (
              <td
                key={ci}
                className={`${compact ? 'px-2 py-1.5' : 'px-3 py-2'} ${
                  monoCols.includes(ci) ? 'font-mono' : ''
                } ${centerCols.includes(ci) ? 'text-center' : ''}`}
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

export const ResultBanner: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex items-start gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-300">
    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
    <div>{children}</div>
  </div>
);

export const ExCode: React.FC<{ label?: string; code: string; color?: string }> = ({
  label,
  code,
  color = 'text-emerald-300',
}) => (
  <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
    {label && (
      <div className="border-b border-slate-800 bg-slate-900 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
        {label}
      </div>
    )}
    <pre className={`overflow-x-auto p-3.5 font-mono text-xs leading-relaxed ${color}`}>
      <code>{code}</code>
    </pre>
  </div>
);

export const BitFields: React.FC<{
  caption: string;
  fields: { bits: string; name: string; bin: string; meaning: string; accent?: string }[];
}> = ({ caption, fields }) => (
  <div className="space-y-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3">
    <p className="font-mono text-xs font-bold text-slate-800 dark:text-slate-100">{caption}</p>
    <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${fields.length}, minmax(72px, 1fr))` }}>
      {fields.map((f, i) => (
        <div
          key={i}
          className={`rounded-lg border p-2 text-center font-mono ${
            f.accent || 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60'
          }`}
        >
          <p className="text-[9px] text-slate-400">{f.bits}</p>
          <p className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400">{f.name}</p>
          <p className="mt-0.5 text-xs font-extrabold text-slate-900 dark:text-white tracking-tight">
            {f.bin}
          </p>
          <p className="mt-0.5 font-sans text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
            {f.meaning}
          </p>
        </div>
      ))}
    </div>
  </div>
);

export const KmapMini: React.FC<{
  title: string;
  corner: string;
  cols: string[];
  rows: { label: string; cells: { val: string; cls?: string }[] }[];
  formula?: React.ReactNode;
}> = ({ title, corner, cols, rows, formula }) => (
  <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 space-y-2">
    <p className="font-mono text-xs font-bold text-slate-800 dark:text-slate-100">{title}</p>
    <div className="overflow-x-auto">
      <table className="mx-auto border-collapse font-mono text-xs text-center">
        <thead>
          <tr>
            <th className="px-2 py-1 text-[10px] text-slate-400">{corner}</th>
            {cols.map((c) => (
              <th key={c} className="px-2.5 py-1 text-[11px] font-bold text-slate-500">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <td className="px-2 py-1 text-[11px] font-bold text-slate-500">{r.label}</td>
              {r.cells.map((cell, ci) => (
                <td
                  key={ci}
                  className={`h-8 w-9 border border-slate-200 dark:border-slate-700 font-bold ${
                    cell.cls ||
                    (cell.val === 'X'
                      ? 'text-amber-500 bg-amber-500/10'
                      : cell.val === '1'
                      ? 'text-emerald-700 dark:text-emerald-300 bg-emerald-500/15'
                      : 'text-slate-400')
                  }`}
                >
                  {cell.val}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {formula && (
      <div className="pt-1 text-center text-xs font-semibold text-indigo-700 dark:text-indigo-300">
        {formula}
      </div>
    )}
  </div>
);

const PIPE_BADGE: Record<string, string> = {
  IF: 'bg-sky-500/15 text-sky-700 dark:text-sky-300',
  ID: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300',
  EX: 'bg-amber-500/20 text-amber-800 dark:text-amber-300',
  MEM: 'bg-violet-500/15 text-violet-700 dark:text-violet-300',
  WB: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
  nop: 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-dashed border-rose-400/50',
  flush: 'bg-rose-600/20 text-rose-700 dark:text-rose-300 line-through',
};

export const PipelineGrid: React.FC<{
  title: string;
  cycles: number;
  rows: { inst: string; stages: Record<number, string> }[];
}> = ({ title, cycles, rows }) => (
  <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 space-y-2">
    <p className="text-xs font-bold text-slate-800 dark:text-slate-100">{title}</p>
    <div className="overflow-x-auto">
      <table className="w-full border-separate border-spacing-1 font-mono text-[11px] text-center">
        <thead>
          <tr>
            <th className="text-left px-2 py-1 text-slate-500 min-w-[155px]">Instruction</th>
            {Array.from({ length: cycles }, (_, i) => (
              <th key={i} className="px-1 py-1 text-[10px] text-slate-400 min-w-[34px]">
                C{i + 1}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri}>
              <td className="text-left px-2 py-1 font-bold text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-950/60 rounded whitespace-nowrap">
                {row.inst}
              </td>
              {Array.from({ length: cycles }, (_, ci) => {
                const st = row.stages[ci + 1];
                return (
                  <td key={ci} className="p-0.5">
                    {st && (
                      <div className={`rounded py-1 font-bold ${PIPE_BADGE[st] || 'bg-slate-100'}`}>
                        {st}
                      </div>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export const TagBadge: React.FC<{ kind: 'hit' | 'miss' | 'conflict'; label?: string }> = ({
  kind,
  label,
}) => {
  const cls =
    kind === 'hit'
      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
      : kind === 'conflict'
      ? 'bg-rose-500/15 text-rose-700 dark:text-rose-400'
      : 'bg-amber-500/15 text-amber-700 dark:text-amber-400';
  const text = label || (kind === 'hit' ? 'HIT' : kind === 'conflict' ? 'CONFLIT' : 'MISS');
  return <span className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${cls}`}>{text}</span>;
};
