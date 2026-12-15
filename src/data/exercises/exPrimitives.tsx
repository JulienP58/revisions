import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export interface WorkedStep {
  title: string;
  body: React.ReactNode;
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
