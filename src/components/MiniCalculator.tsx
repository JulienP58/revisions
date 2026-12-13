import React, { useState } from 'react';
import { Calculator, Delete, X } from 'lucide-react';

interface MiniCalculatorProps {
  open: boolean;
  onClose: () => void;
}

type CalcTab = 'calc' | 'conv';

// Safe arithmetic expression evaluator (supports +, -, *, /, %, parentheses, decimals)
function safeEvaluate(raw: string): number | null {
  const cleaned = raw
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/,/g, '.')
    .replace(/\s+/g, '');
  if (!cleaned || !/^[0-9+\-*/%.()]+$/.test(cleaned)) return null;
  try {
    // eslint-disable-next-line no-new-func
    const fn = new Function(`"use strict"; return (${cleaned});`);
    const res = fn();
    if (typeof res !== 'number' || !Number.isFinite(res)) return null;
    return Math.round(res * 1e8) / 1e8;
  } catch {
    return null;
  }
}

export const MiniCalculator: React.FC<MiniCalculatorProps> = ({ open, onClose }) => {
  const [tab, setTab] = useState<CalcTab>('calc');
  const [expr, setExpr] = useState('');
  const [displayRes, setDisplayRes] = useState<string>('0');
  const [history, setHistory] = useState<{ expr: string; res: string }[]>([]);

  // Converter state
  const [decInput, setDecInput] = useState('42');

  if (!open) return null;

  const append = (tok: string) => {
    setExpr((prev) => prev + tok);
  };

  const clear = () => {
    setExpr('');
    setDisplayRes('0');
  };

  const backspace = () => {
    setExpr((prev) => prev.slice(0, -1));
  };

  const compute = () => {
    const val = safeEvaluate(expr);
    if (val === null) {
      setDisplayRes('Erreur');
      return;
    }
    const formatted = String(val);
    setHistory((h) => [{ expr, res: formatted }, ...h].slice(0, 4));
    setDisplayRes(formatted);
    setExpr(formatted);
  };

  const applyUnary = (label: string, fn: (x: number) => number) => {
    const base = expr ? safeEvaluate(expr) : Number(displayRes);
    if (base === null || Number.isNaN(base)) {
      setDisplayRes('Erreur');
      return;
    }
    const out = Math.round(fn(base) * 1e6) / 1e6;
    if (!Number.isFinite(out)) {
      setDisplayRes('Erreur');
      return;
    }
    const formatted = String(out);
    setHistory((h) => [{ expr: `${label}(${base})`, res: formatted }, ...h].slice(0, 4));
    setDisplayRes(formatted);
    setExpr(formatted);
  };

  // Base converter values
  const parsedDec = parseInt(decInput, 10);
  const validDec = !Number.isNaN(parsedDec);
  const u8 = validDec ? ((parsedDec % 256) + 256) % 256 : 0;
  const binUnsigned = validDec && parsedDec >= 0 ? parsedDec.toString(2) : u8.toString(2).padStart(8, '0');
  const bin8C2 = u8.toString(2).padStart(8, '0').replace(/(.{4})/, '$1 ');
  const hexVal = validDec
    ? (parsedDec >= 0 ? parsedDec.toString(16) : u8.toString(16).padStart(2, '0')).toUpperCase()
    : '—';
  const octVal = validDec && parsedDec >= 0 ? parsedDec.toString(8) : u8.toString(8);
  const base3 = validDec && parsedDec >= 0 ? parsedDec.toString(3) : '—';
  const base3Sum =
    base3 !== '—' ? base3.split('').reduce((s, d) => s + Number(d), 0) : null;

  return (
    <div className="fixed bottom-4 right-4 z-40 w-[320px] sm:w-[345px] rounded-3xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Calculator className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          <span className="font-display text-xs font-bold text-slate-900 dark:text-white">
            Mini Calculatrice Archi
          </span>
        </div>
        <div className="flex items-center gap-1">
          <div className="flex rounded-lg bg-slate-200/70 dark:bg-slate-800 p-0.5 text-[10px] font-bold">
            <button
              onClick={() => setTab('calc')}
              className={`rounded-md px-2 py-0.5 cursor-pointer ${
                tab === 'calc'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                  : 'text-slate-500'
              }`}
            >
              Calcul
            </button>
            <button
              onClick={() => setTab('conv')}
              className={`rounded-md px-2 py-0.5 cursor-pointer ${
                tab === 'conv'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                  : 'text-slate-500'
              }`}
            >
              Bases/C2
            </button>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-white cursor-pointer"
            aria-label="Fermer la calculatrice"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {tab === 'calc' ? (
        <div className="p-3.5 space-y-2.5">
          {/* Display & direct keyboard input */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 text-right space-y-1">
            <input
              type="text"
              value={expr}
              onChange={(e) => setExpr(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  compute();
                } else if (e.key === 'Escape') {
                  onClose();
                }
              }}
              placeholder="Ex: 26%8 ou 1000/133"
              className="w-full bg-transparent text-right font-mono text-xs text-slate-500 dark:text-slate-400 focus:outline-none"
            />
            <p className="font-mono text-2xl font-extrabold text-slate-900 dark:text-white truncate">
              {displayRes}
            </p>
          </div>

          {/* Archi special function strip */}
          <div className="grid grid-cols-5 gap-1 font-mono text-[11px] font-bold">
            <button
              onClick={() => applyUnary('⌈·⌉', Math.ceil)}
              className="rounded-lg bg-teal-500/12 text-teal-700 dark:text-teal-300 py-1.5 hover:bg-teal-500/20 cursor-pointer"
              title="Arrondi supérieur (Wait States)"
            >
              ⌈x⌉
            </button>
            <button
              onClick={() => applyUnary('⌊·⌋', Math.floor)}
              className="rounded-lg bg-teal-500/12 text-teal-700 dark:text-teal-300 py-1.5 hover:bg-teal-500/20 cursor-pointer"
              title="Partie entière (Bloc / Tag Cache)"
            >
              ⌊x⌋
            </button>
            <button
              onClick={() => append('%')}
              className="rounded-lg bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 py-1.5 hover:bg-indigo-500/20 cursor-pointer"
              title="Modulo (Index Cache)"
            >
              mod
            </button>
            <button
              onClick={() => applyUnary('2^', (x) => Math.pow(2, x))}
              className="rounded-lg bg-sky-500/12 text-sky-700 dark:text-sky-300 py-1.5 hover:bg-sky-500/20 cursor-pointer"
              title="Puissance de 2 (2^x)"
            >
              2ˣ
            </button>
            <button
              onClick={() => applyUnary('1000/', (x) => (x === 0 ? NaN : 1000 / x))}
              className="rounded-lg bg-amber-500/12 text-amber-700 dark:text-amber-300 py-1.5 hover:bg-amber-500/20 cursor-pointer"
              title="MHz ↔ ns (1000 / x)"
            >
              1000/x
            </button>
          </div>

          {/* Standard keypad */}
          <div className="grid grid-cols-4 gap-1.5 font-mono text-sm font-bold">
            {[
              { lbl: 'C', action: clear, cls: 'bg-rose-500/12 text-rose-600 dark:text-rose-400' },
              { lbl: '(', action: () => append('('), cls: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300' },
              { lbl: ')', action: () => append(')'), cls: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300' },
              { lbl: '÷', action: () => append('/'), cls: 'bg-indigo-500/12 text-indigo-600 dark:text-indigo-400' },
              { lbl: '7', action: () => append('7') },
              { lbl: '8', action: () => append('8') },
              { lbl: '9', action: () => append('9') },
              { lbl: '×', action: () => append('*'), cls: 'bg-indigo-500/12 text-indigo-600 dark:text-indigo-400' },
              { lbl: '4', action: () => append('4') },
              { lbl: '5', action: () => append('5') },
              { lbl: '6', action: () => append('6') },
              { lbl: '−', action: () => append('-'), cls: 'bg-indigo-500/12 text-indigo-600 dark:text-indigo-400' },
              { lbl: '1', action: () => append('1') },
              { lbl: '2', action: () => append('2') },
              { lbl: '3', action: () => append('3') },
              { lbl: '+', action: () => append('+'), cls: 'bg-indigo-500/12 text-indigo-600 dark:text-indigo-400' },
              { lbl: '0', action: () => append('0') },
              { lbl: '.', action: () => append('.') },
              { lbl: '⌫', action: backspace, cls: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300' },
              { lbl: '=', action: compute, cls: 'bg-indigo-600 text-white hover:bg-indigo-700' },
            ].map((b) => (
              <button
                key={b.lbl}
                onClick={b.action}
                className={`rounded-xl py-2 transition active:scale-95 cursor-pointer ${
                  b.cls ||
                  'bg-slate-50 dark:bg-slate-800/70 text-slate-800 dark:text-slate-100 border border-slate-200/70 dark:border-slate-700/70 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {b.lbl === '⌫' ? <Delete className="mx-auto h-4 w-4" /> : b.lbl}
              </button>
            ))}
          </div>

          {history.length > 0 && (
            <div className="border-t border-slate-100 dark:border-slate-800 pt-2 space-y-1">
              {history.map((h, i) => (
                <button
                  key={i}
                  onClick={() => setExpr(h.res)}
                  className="flex w-full items-center justify-between rounded-lg px-2 py-0.5 font-mono text-[11px] text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <span className="truncate">{h.expr}</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">= {h.res}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="p-4 space-y-3 text-xs">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">
              Entier décimal (positif ou négatif pour C2 8 bits) :
            </label>
            <input
              type="number"
              value={decInput}
              onChange={(e) => setDecInput(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 font-mono text-sm font-bold text-slate-900 dark:text-white"
            />
          </div>

          <div className="space-y-1.5 font-mono">
            <div className="flex justify-between rounded-xl bg-slate-50 dark:bg-slate-950/70 px-3 py-2">
              <span className="text-slate-400">Binaire :</span>
              <strong className="text-sky-600 dark:text-sky-400">{validDec ? binUnsigned : '—'}</strong>
            </div>
            <div className="flex justify-between rounded-xl bg-slate-50 dark:bg-slate-950/70 px-3 py-2">
              <span className="text-slate-400">C2 (8 bits) :</span>
              <strong className="text-indigo-600 dark:text-indigo-400">
                {validDec && parsedDec >= -128 && parsedDec <= 127 ? bin8C2 : 'Hors [-128,127]'}
              </strong>
            </div>
            <div className="flex justify-between rounded-xl bg-slate-50 dark:bg-slate-950/70 px-3 py-2">
              <span className="text-slate-400">Hexa / Octal :</span>
              <strong className="text-emerald-600 dark:text-emerald-400">
                0x{hexVal} &nbsp;|&nbsp; ({octVal})₈
              </strong>
            </div>
            <div className="flex justify-between rounded-xl bg-slate-50 dark:bg-slate-950/70 px-3 py-2">
              <span className="text-slate-400">Base 3 (Σ) :</span>
              <strong className="text-amber-600 dark:text-amber-400">
                {base3 !== '—' ? `(${base3})₃  (Σ=${base3Sum})` : '—'}
              </strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
