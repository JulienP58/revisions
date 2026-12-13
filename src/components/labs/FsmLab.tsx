import React, { useState } from 'react';
import { Lock, LockOpen, Play, RotateCcw, Workflow } from 'lucide-react';

type FsmTab = 'digicode' | 'johnson' | 'excitation';

const KEYS: { label: 'A' | 'B' | 'C' | 'D'; e1: number; e0: number }[] = [
  { label: 'A', e1: 0, e0: 0 },
  { label: 'B', e1: 0, e0: 1 },
  { label: 'C', e1: 1, e0: 0 },
  { label: 'D', e1: 1, e0: 1 },
];

const JOHNSON_STATES = ['000', '100', '110', '111', '011', '001'];

export const FsmLab: React.FC = () => {
  const [tab, setTab] = useState<FsmTab>('digicode');

  // Digicode ABD state (q1, q0)
  const [q1, setQ1] = useState(0);
  const [q0, setQ0] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const [lastKey, setLastKey] = useState<string | null>(null);

  // Johnson counter state
  const [jIdx, setJIdx] = useState(0);

  // Excitation mini-drill
  const [drill, setDrill] = useState(() => ({
    ff: 'JK' as 'D' | 'T' | 'JK',
    q: 1,
    qNext: 0,
  }));
  const [drillResult, setDrillResult] = useState<'idle' | 'ok' | 'err'>('idle');

  const pressKey = (k: (typeof KEYS)[number]) => {
    const { e1, e0 } = k;
    // Exact equations from Ex 4.1:
    // D1 = q1' q0 e1' e0 + q1 q0' e1 e0
    // D0 = e1' e0' + q1 q0' e1 e0
    const nextQ1 =
      (q1 === 0 && q0 === 1 && e1 === 0 && e0 === 1) ||
      (q1 === 1 && q0 === 0 && e1 === 1 && e0 === 1)
        ? 1
        : 0;
    const nextQ0 =
      (e1 === 0 && e0 === 0) || (q1 === 1 && q0 === 0 && e1 === 1 && e0 === 1)
        ? 1
        : 0;

    setQ1(nextQ1);
    setQ0(nextQ0);
    setLastKey(k.label);
    setHistory((h) => [...h.slice(-9), k.label]);
  };

  const stateIndex = q1 * 2 + q0; // 0:E0, 1:E1, 2:E2, 3:E3
  const doorOpen = q1 === 1 && q0 === 1;

  const nextDrill = () => {
    const ffs: ('D' | 'T' | 'JK')[] = ['D', 'T', 'JK'];
    setDrill({
      ff: ffs[Math.floor(Math.random() * ffs.length)],
      q: Math.round(Math.random()),
      qNext: Math.round(Math.random()),
    });
    setDrillResult('idle');
  };

  const expectedExcitation = () => {
    if (drill.ff === 'D') return `${drill.qNext}`;
    if (drill.ff === 'T') return `${drill.q ^ drill.qNext}`;
    const map: Record<string, string> = { '00': '0, X', '01': '1, X', '10': 'X, 1', '11': 'X, 0' };
    return map[`${drill.q}${drill.qNext}`];
  };

  const drillOptions =
    drill.ff === 'JK' ? ['0, X', '1, X', 'X, 1', 'X, 0'] : ['0', '1'];

  const jBits = JOHNSON_STATES[jIdx].split('').map(Number);
  const jNextBits = JOHNSON_STATES[(jIdx + 1) % JOHNSON_STATES.length].split('').map(Number);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Workflow className="h-5 w-5 text-amber-500" /> Lab 4 — Automates (Digicode ABD, Johnson) & Bascules
          </h2>
          <p className="text-xs text-slate-500">
            Exécute l’automate de Moore pas à pas sur les fronts d’horloge et entraîne-toi sur les tables d’excitation D / T / JK.
          </p>
        </div>

        <div className="flex gap-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
          {[
            { id: 'digicode' as FsmTab, label: 'Digicode ABD (Ex 4.1)' },
            { id: 'johnson' as FsmTab, label: 'Johnson (Ex 4.2)' },
            { id: 'excitation' as FsmTab, label: 'Drill D / T / JK' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                tab === t.id
                  ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: DIGICODE ABD */}
      {tab === 'digicode' && (
        <div className="grid gap-5 lg:grid-cols-5">
          <div className="lg:col-span-2 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Clavier + Top CLOCK
              </span>
              <button
                onClick={() => {
                  setQ1(0);
                  setQ0(0);
                  setHistory([]);
                  setLastKey(null);
                }}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset E₀
              </button>
            </div>

            <div
              className={`flex items-center justify-between rounded-2xl border p-4 transition ${
                doorOpen
                  ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 text-slate-700 dark:text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                {doorOpen ? <LockOpen className="h-6 w-6" /> : <Lock className="h-6 w-6" />}
                <div>
                  <p className="text-sm font-extrabold">
                    {doorOpen ? 'PORTE OUVERTE (S = 1) !' : 'Porte verrouillée (S = 0)'}
                  </p>
                  <p className="font-mono text-xs opacity-80">
                    État : E{stateIndex} (q₁={q1}, q₀={q0}) · S = q₁·q₀ = {q1 & q0}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {KEYS.map((k) => (
                <button
                  key={k.label}
                  onClick={() => pressKey(k)}
                  className="flex flex-col items-center rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 py-3.5 hover:border-amber-500 hover:bg-amber-500/10 active:scale-95 transition cursor-pointer"
                >
                  <span className="text-xl font-extrabold text-slate-900 dark:text-white">
                    {k.label}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    e₁e₀ = {k.e1}{k.e0}
                  </span>
                </button>
              ))}
            </div>

            <div className="text-xs text-slate-500 font-mono">
              Séquence saisie : {history.length ? history.join(' → ') : '(Tape A → B → D)'}
            </div>
          </div>

          {/* SVG Moore State Diagram */}
          <div className="lg:col-span-3 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Diagramme d’états (Automate de Moore — Ex 4.1)
              </span>
              {lastKey && (
                <span className="font-mono text-xs font-semibold text-amber-600 dark:text-amber-400">
                  Dernière touche : {lastKey}
                </span>
              )}
            </div>

            <svg viewBox="0 0 600 220" className="w-full h-auto">
              <defs>
                <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill="#94a3b8" />
                </marker>
                <marker id="arrow-active" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill="#f59e0b" />
                </marker>
              </defs>

              {/* Forward transitions */}
              <line x1="115" y1="110" x2="185" y2="110" stroke={stateIndex === 1 ? '#f59e0b' : '#94a3b8'} strokeWidth="2.5" markerEnd={stateIndex === 1 ? 'url(#arrow-active)' : 'url(#arrow)'} />
              <text x="150" y="98" textAnchor="middle" className="fill-slate-500 text-xs font-mono font-bold">A (00)</text>

              <line x1="265" y1="110" x2="335" y2="110" stroke={stateIndex === 2 ? '#f59e0b' : '#94a3b8'} strokeWidth="2.5" markerEnd={stateIndex === 2 ? 'url(#arrow-active)' : 'url(#arrow)'} />
              <text x="300" y="98" textAnchor="middle" className="fill-slate-500 text-xs font-mono font-bold">B (01)</text>

              <line x1="415" y1="110" x2="485" y2="110" stroke={stateIndex === 3 ? '#10b981' : '#94a3b8'} strokeWidth="2.5" markerEnd="url(#arrow)" />
              <text x="450" y="98" textAnchor="middle" className="fill-emerald-600 text-xs font-mono font-bold">D (11)</text>

              {/* Reset arcs back to E0 / E1 */}
              <path d="M 375 150 Q 225 210 75 150" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrow)" />
              <text x="225" y="196" textAnchor="middle" className="fill-slate-400 text-[10px] font-mono">Autre touche → E₀ (ou A → E₁)</text>

              {/* State bubbles */}
              {[
                { idx: 0, x: 75, name: 'E₀', code: '00', sub: 'Rien', s: 0 },
                { idx: 1, x: 225, name: 'E₁', code: '01', sub: 'Reçu A', s: 0 },
                { idx: 2, x: 375, name: 'E₂', code: '10', sub: 'Reçu AB', s: 0 },
                { idx: 3, x: 525, name: 'E₃', code: '11', sub: 'ABD !', s: 1 },
              ].map((st) => {
                const active = st.idx === stateIndex;
                return (
                  <g key={st.name}>
                    <circle
                      cx={st.x}
                      cy="110"
                      r="40"
                      className={
                        active
                          ? st.s === 1
                            ? 'fill-emerald-500/20 stroke-emerald-500'
                            : 'fill-amber-500/20 stroke-amber-500'
                          : 'fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700'
                      }
                      strokeWidth={active ? 3.5 : 2}
                    />
                    <text x={st.x} y="98" textAnchor="middle" className="fill-slate-900 dark:fill-white text-sm font-bold">
                      {st.name} ({st.code})
                    </text>
                    <text x={st.x} y="116" textAnchor="middle" className="fill-slate-500 text-[11px]">
                      {st.sub}
                    </text>
                    <text
                      x={st.x}
                      y="133"
                      textAnchor="middle"
                      className={`text-[11px] font-mono font-bold ${st.s === 1 ? 'fill-emerald-600' : 'fill-slate-400'}`}
                    >
                      S = {st.s}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-3.5 text-xs font-mono space-y-1 text-slate-600 dark:text-slate-300">
              <p><strong>Bascules D :</strong> D₁ = q̄₁·q₀·ē₁·e₀ + q₁·q̄₀·e₁·e₀ &nbsp;|&nbsp; D₀ = ē₁·ē₀ + q₁·q̄₀·e₁·e₀</p>
              <p><strong>Bascules JK :</strong> J₁ = q₀·ē₁·e₀ ; K₁ = q₀ + ē₁ + ē₀ &nbsp;|&nbsp; J₀ = ē₁·ē₀ + q₁·e₁·e₀ ; K₀ = e₁ + e₀</p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: JOHNSON COUNTER */}
      {tab === 'johnson' && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Compteur de Johnson 3 bits (Ex 4.2) — Registre à décalage rebouclé
              </h3>
              <p className="text-xs text-slate-500">
                D_x = z̄ (1 porte NOT !) · D_y = x · D_z = y — Cycle de 6 états, états 010 et 101 inutilisés (X).
              </p>
            </div>
            <button
              onClick={() => setJIdx((i) => (i + 1) % JOHNSON_STATES.length)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-white hover:bg-amber-600 cursor-pointer"
            >
              <Play className="h-3.5 w-3.5" /> Top CLOCK suivant
            </button>
          </div>

          {/* 3 Flip-Flops Visual */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            {[
              { name: 'Bascule X', val: jBits[0], dExpr: `D_x = z̄ = ${1 - jBits[2]}`, tExpr: `T_x = ${jBits[0] ^ jNextBits[0]}` },
              { name: 'Bascule Y', val: jBits[1], dExpr: `D_y = x = ${jBits[0]}`, tExpr: `T_y = ${jBits[1] ^ jNextBits[1]}` },
              { name: 'Bascule Z', val: jBits[2], dExpr: `D_z = y = ${jBits[1]}`, tExpr: `T_z = ${jBits[2] ^ jNextBits[2]}` },
            ].map((ff) => (
              <div
                key={ff.name}
                className={`rounded-2xl border-2 p-4 text-center space-y-2 transition ${
                  ff.val === 1
                    ? 'border-amber-500 bg-amber-500/12'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/40'
                }`}
              >
                <p className="text-xs font-bold text-slate-500">{ff.name}</p>
                <p className="font-mono text-4xl font-extrabold text-slate-900 dark:text-white">
                  {ff.val}
                </p>
                <p className="font-mono text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold">
                  {ff.dExpr}
                </p>
                <p className="font-mono text-[11px] text-slate-400">{ff.tExpr}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs">
            {JOHNSON_STATES.map((st, idx) => (
              <button
                key={st}
                onClick={() => setJIdx(idx)}
                className={`rounded-xl px-3 py-1.5 font-bold transition cursor-pointer ${
                  idx === jIdx
                    ? 'bg-amber-500 text-white scale-105'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: EXCITATION DRILL */}
      {tab === 'excitation' && (
        <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5 text-center">
          <span className="rounded-full bg-amber-500/15 px-3 py-1 font-mono text-xs font-bold text-amber-700 dark:text-amber-300">
            Réflexe Table d’Excitation · Bascule {drill.ff}
          </span>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
            q = {drill.q} &nbsp;→&nbsp; q' = {drill.qNext}
          </h3>
          <p className="text-xs text-slate-500">
            Quelle(s) entrée(s) {drill.ff === 'JK' ? '(J, K)' : drill.ff} faut-il appliquer avant le front d’horloge ?
          </p>

          <div className="grid grid-cols-2 gap-3">
            {drillOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => setDrillResult(opt === expectedExcitation() ? 'ok' : 'err')}
                className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 py-3 font-mono text-base font-bold hover:border-amber-500 hover:bg-amber-500/10 transition cursor-pointer"
              >
                {opt}
              </button>
            ))}
          </div>

          {drillResult !== 'idle' && (
            <div
              className={`rounded-2xl p-3.5 text-xs font-semibold space-y-2 ${
                drillResult === 'ok'
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
              }`}
            >
              <p>
                {drillResult === 'ok'
                  ? `Exact ! Réponse : ${expectedExcitation()}`
                  : `Non ! La réponse attendue est ${expectedExcitation()}.`}
              </p>
              <button
                onClick={nextDrill}
                className="rounded-xl bg-slate-900 dark:bg-white px-4 py-1.5 text-white dark:text-slate-900 cursor-pointer"
              >
                Transition suivante →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
