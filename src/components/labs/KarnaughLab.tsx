import React, { useMemo, useState } from 'react';
import { Grid3x3, RotateCcw } from 'lucide-react';

type CellVal = 0 | 1 | 'X';

// Gray code order: 00, 01, 11, 10
const GRAY2 = ['00', '01', '11', '10'];
const GRAY_VAL = [0, 1, 3, 2];

interface Implicant {
  rows: number[];
  cols: number[];
  term: string;
  cells: number[];
}

// Minimal 4-var Karnaugh SOP solver (handles wrap-around / toroidal rectangles!)
function solveKmap4(grid: CellVal[]): { expression: string; groups: Implicant[] } {
  const ones: number[] = [];
  for (let i = 0; i < 16; i++) if (grid[i] === 1) ones.push(i);
  if (ones.length === 0) return { expression: '0', groups: [] };
  if (ones.length === 16 || grid.every((c) => c === 1 || c === 'X')) {
    return {
      expression: '1',
      groups: [{ rows: [0, 1, 2, 3], cols: [0, 1, 2, 3], term: '1', cells: Array.from({ length: 16 }, (_, i) => i) }],
    };
  }

  const rowShapes = [
    [0, 1, 2, 3],
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
    [0],
    [1],
    [2],
    [3],
  ];
  const colShapes = rowShapes;

  const candidates: Implicant[] = [];
  const vars = ['A', 'B', 'C', 'D'];

  const describeTerm = (rows: number[], cols: number[]): string => {
    const bitSets = [new Set<number>(), new Set<number>(), new Set<number>(), new Set<number>()];
    rows.forEach((r) => {
      const ab = GRAY_VAL[r];
      bitSets[0].add((ab >> 1) & 1);
      bitSets[1].add(ab & 1);
    });
    cols.forEach((c) => {
      const cd = GRAY_VAL[c];
      bitSets[2].add((cd >> 1) & 1);
      bitSets[3].add(cd & 1);
    });
    const parts: string[] = [];
    bitSets.forEach((s, idx) => {
      if (s.size === 1) {
        const bit = Array.from(s)[0];
        parts.push(bit === 1 ? vars[idx] : `${vars[idx]}̄`);
      }
    });
    return parts.length ? parts.join('·') : '1';
  };

  for (const rs of rowShapes) {
    for (const cs of colShapes) {
      const cells: number[] = [];
      let valid = true;
      let hasOne = false;
      for (const r of rs) {
        for (const c of cs) {
          const idx = r * 4 + c;
          if (grid[idx] === 0) {
            valid = false;
            break;
          }
          if (grid[idx] === 1) hasOne = true;
          cells.push(idx);
        }
        if (!valid) break;
      }
      if (valid && hasOne) {
        candidates.push({ rows: rs, cols: cs, term: describeTerm(rs, cs), cells });
      }
    }
  }

  // Keep only prime implicants (not strictly contained in another candidate)
  const primes = candidates.filter(
    (c) =>
      !candidates.some(
        (o) =>
          o !== c &&
          o.cells.length > c.cells.length &&
          c.cells.every((cell) => o.cells.includes(cell))
      )
  );

  // Greedy + essential prime implicant cover
  const uncovered = new Set(ones);
  const chosen: Implicant[] = [];

  // Essential primes first
  let changed = true;
  while (changed && uncovered.size > 0) {
    changed = false;
    for (const cell of Array.from(uncovered)) {
      const covering = primes.filter((p) => p.cells.includes(cell));
      if (covering.length === 1 && !chosen.includes(covering[0])) {
        chosen.push(covering[0]);
        covering[0].cells.forEach((x) => uncovered.delete(x));
        changed = true;
      }
    }
  }

  // Remaining uncovered: pick prime covering most uncovered ones (tie-break: largest area)
  while (uncovered.size > 0) {
    let best: Implicant | null = null;
    let bestScore = -1;
    for (const p of primes) {
      if (chosen.includes(p)) continue;
      const cov = p.cells.filter((x) => uncovered.has(x)).length;
      const score = cov * 100 + p.cells.length;
      if (cov > 0 && score > bestScore) {
        bestScore = score;
        best = p;
      }
    }
    if (!best) break;
    chosen.push(best);
    best.cells.forEach((x) => uncovered.delete(x));
  }

  return {
    expression: chosen.map((g) => g.term).join('  +  '),
    groups: chosen,
  };
}

const GROUP_COLORS = [
  'ring-indigo-500 bg-indigo-500/18',
  'ring-emerald-500 bg-emerald-500/18',
  'ring-amber-500 bg-amber-500/18',
  'ring-rose-500 bg-rose-500/18',
  'ring-sky-500 bg-sky-500/18',
];

const GROUP_BADGES = [
  'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
  'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
  'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
  'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
];

export const KarnaughLab: React.FC = () => {
  // Default preset: Toroidal 4 corners + center pair
  const [grid, setGrid] = useState<CellVal[]>([
    1, 0, 0, 1,
    0, 1, 1, 0,
    0, 0, 0, 0,
    1, 0, 0, 1,
  ]);
  const [highlightGroup, setHighlightGroup] = useState<number | null>(null);

  // 4-bit Binary <-> Gray
  const [binBits, setBinBits] = useState<[number, number, number, number]>([1, 0, 1, 1]);

  const grayBits = [
    binBits[0],
    binBits[0] ^ binBits[1],
    binBits[1] ^ binBits[2],
    binBits[2] ^ binBits[3],
  ];

  const { expression, groups } = useMemo(() => solveKmap4(grid), [grid]);

  const cycleCell = (idx: number) => {
    setGrid((prev) => {
      const next = [...prev];
      next[idx] = prev[idx] === 0 ? 1 : prev[idx] === 1 ? 'X' : 0;
      return next;
    });
  };

  // Digicode ABD presets (A=q1, B=q0, C=e1, D=e0)
  // Row indices: 0(00), 1(01), 2(11), 3(10)
  // Col indices: 0(00=A), 1(01=B), 2(11=D), 3(10=C)
  const presets: { label: string; cells: CellVal[] }[] = [
    {
      label: '4 Coins Torique',
      cells: [1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
    },
    {
      label: 'Digicode ABD : D₁',
      // D1 = q1'q0 e1'e0 (row 1 col 1) + q1 q0' e1 e0 (row 3 col 2)
      cells: [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
    },
    {
      label: 'Digicode ABD : J₁ (avec X)',
      // q1=0 -> copy D1; q1=1 (rows 2,3) -> X
      cells: [0, 0, 0, 0, 0, 1, 0, 0, 'X', 'X', 'X', 'X', 'X', 'X', 'X', 'X'],
    },
    {
      label: 'Digicode ABD : J₀ (avec X)',
      // q0=0 (rows 0, 3): e1'e0' (col 0) + q1 e1 e0 (row 3 col 2); q0=1 (rows 1,2): X
      cells: [1, 0, 0, 0, 'X', 'X', 'X', 'X', 'X', 'X', 'X', 'X', 1, 0, 1, 0],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Grid3x3 className="h-5 w-5 text-emerald-500" /> Lab 3 — Tableau de Karnaugh Torique & Code de Gray
          </h2>
          <p className="text-xs text-slate-500">
            Clique une case pour cycler <code className="font-mono">0 → 1 → X</code>. Les regroupements toriques (bords + coins) sont simplifiés en temps réel.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {presets.map((p) => (
            <button
              key={p.label}
              onClick={() => {
                setGrid(p.cells);
                setHighlightGroup(null);
              }}
              className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 cursor-pointer"
            >
              {p.label}
            </button>
          ))}
          <button
            onClick={() => {
              setGrid(Array(16).fill(0));
              setHighlightGroup(null);
            }}
            className="rounded-xl border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
            title="Tout mettre à 0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-5">
        {/* K-Map Grid */}
        <div className="lg:col-span-3 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
          <div className="mx-auto max-w-md">
            <div className="grid grid-cols-5 gap-2 items-center text-center font-mono">
              <div className="text-[11px] font-bold text-slate-400">
                AB \ CD
              </div>
              {GRAY2.map((c) => (
                <div
                  key={c}
                  className={`rounded-lg py-1 text-xs font-bold ${
                    c === '11' || c === '10'
                      ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                      : 'text-slate-500'
                  }`}
                >
                  {c}
                </div>
              ))}

              {GRAY2.map((rLabel, rIdx) => (
                <React.Fragment key={rLabel}>
                  <div
                    className={`rounded-lg py-2 text-xs font-bold ${
                      rLabel === '11' || rLabel === '10'
                        ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                        : 'text-slate-500'
                    }`}
                  >
                    {rLabel}
                  </div>
                  {GRAY2.map((_, cIdx) => {
                    const idx = rIdx * 4 + cIdx;
                    const val = grid[idx];
                    const matchingGroups = groups
                      .map((g, gi) => (g.cells.includes(idx) ? gi : -1))
                      .filter((gi) => gi !== -1);
                    const activeColor =
                      highlightGroup !== null
                        ? matchingGroups.includes(highlightGroup)
                          ? GROUP_COLORS[highlightGroup % GROUP_COLORS.length] + ' ring-2 scale-105'
                          : 'opacity-40'
                        : matchingGroups.length > 0
                        ? GROUP_COLORS[matchingGroups[0] % GROUP_COLORS.length] + ' ring-1'
                        : '';

                    return (
                      <button
                        key={cIdx}
                        onClick={() => cycleCell(idx)}
                        className={`h-14 rounded-2xl border text-lg font-extrabold transition cursor-pointer ${
                          val === 1
                            ? 'border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                            : val === 'X'
                            ? 'border-amber-500/40 text-amber-600 dark:text-amber-400 bg-amber-50/40 dark:bg-amber-950/20'
                            : 'border-slate-200 dark:border-slate-800 text-slate-400 bg-slate-50/50 dark:bg-slate-950/40'
                        } ${activeColor}`}
                      >
                        {val}
                      </button>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
            <p className="mt-3 text-center text-[11px] text-slate-400">
              Ordre de Gray surligné : <code className="font-mono font-bold text-amber-500">11</code> avant{' '}
              <code className="font-mono font-bold text-amber-500">10</code> !
            </p>
          </div>
        </div>

        {/* Minimized Result */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Équation minimale (FND)
            </p>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 font-mono text-base font-bold text-slate-900 dark:text-white break-words">
              F = {expression}
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-500">
                Survole ou clique un bloc pour voir sa zone sur le tore ({groups.length} groupe{groups.length > 1 ? 's' : ''}) :
              </p>
              <div className="flex flex-wrap gap-2">
                {groups.map((g, gi) => (
                  <button
                    key={gi}
                    onMouseEnter={() => setHighlightGroup(gi)}
                    onMouseLeave={() => setHighlightGroup(null)}
                    onClick={() => setHighlightGroup(highlightGroup === gi ? null : gi)}
                    className={`rounded-xl border px-3 py-1.5 font-mono text-xs font-bold transition cursor-pointer ${
                      GROUP_BADGES[gi % GROUP_BADGES.length]
                    }`}
                  >
                    {g.term} ({g.cells.length} cases)
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3">
            Astuce : compare <strong>Digicode ABD : D₁</strong> (sans X) avec <strong>J₁ (avec X)</strong> pour voir comment les <code className="font-mono">X</code> de la bascule JK simplifient radicalement l’équation !
          </p>
        </div>
      </div>

      {/* Binary -> Gray XOR interactive */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          Convertisseur Binaire 4 bits → Code de Gray (Chaîne de portes XOR)
        </h3>
        <div className="grid grid-cols-4 gap-3 max-w-lg">
          {binBits.map((b, i) => (
            <div key={i} className="text-center space-y-2">
              <p className="font-mono text-[11px] text-slate-400">b{3 - i}</p>
              <button
                onClick={() =>
                  setBinBits((prev) => {
                    const copy = [...prev] as [number, number, number, number];
                    copy[i] = copy[i] ^ 1;
                    return copy;
                  })
                }
                className={`w-full rounded-xl py-2.5 font-mono text-base font-bold transition cursor-pointer ${
                  b === 1
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {b}
              </button>
              <div className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
                {i === 0 ? 'copie' : `b${4 - i} ⊕ b${3 - i}`}
              </div>
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/12 py-2 font-mono text-base font-extrabold text-emerald-700 dark:text-emerald-300">
                g{3 - i} = {grayBits[i]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
