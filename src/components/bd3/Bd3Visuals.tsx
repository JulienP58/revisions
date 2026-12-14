import React from 'react';

/* ============ 1. DIAGRAMMES DE VENN (COURS 1 P.3) ============ */
const VennCard: React.FC<{
  title: string;
  subtitle: string;
  fillLeft?: boolean;
  fillMid?: boolean;
  fillRight?: boolean;
}> = ({ title, subtitle, fillLeft, fillMid, fillRight }) => {
  const id = title.replace(/[^a-zA-Z0-9]/g, '');
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 text-center space-y-1">
      <p className="font-mono text-xs font-bold text-violet-700 dark:text-violet-300">{title}</p>
      <svg viewBox="0 0 160 88" className="mx-auto h-20 w-auto">
        <defs>
          <clipPath id={`cl-${id}`}>
            <circle cx="58" cy="44" r="32" />
          </clipPath>
          <clipPath id={`cr-${id}`}>
            <circle cx="102" cy="44" r="32" />
          </clipPath>
        </defs>
        {/* Left exclusive + full left */}
        {fillLeft && <circle cx="58" cy="44" r="32" fill="#8b5cf6" fillOpacity="0.35" />}
        {/* Right exclusive + full right */}
        {fillRight && <circle cx="102" cy="44" r="32" fill="#8b5cf6" fillOpacity="0.35" />}
        {/* Clear middle if NOT fillMid */}
        {!fillMid && (fillLeft || fillRight) && (
          <circle
            cx="102"
            cy="44"
            r="32"
            clipPath={`url(#cl-${id})`}
            className="fill-white dark:fill-slate-900"
          />
        )}
        {/* Fill middle if fillMid */}
        {fillMid && (
          <circle
            cx="102"
            cy="44"
            r="32"
            clipPath={`url(#cl-${id})`}
            fill="#7c3aed"
            fillOpacity="0.55"
          />
        )}
        {/* Outlines */}
        <circle cx="58" cy="44" r="32" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-slate-700 dark:text-slate-300" />
        <circle cx="102" cy="44" r="32" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-slate-700 dark:text-slate-300" />
        <text x="38" y="48" className="fill-slate-700 dark:fill-slate-200 font-mono text-[11px] font-bold">R</text>
        <text x="114" y="48" className="fill-slate-700 dark:fill-slate-200 font-mono text-[11px] font-bold">S</text>
      </svg>
      <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">{subtitle}</p>
    </div>
  );
};

export const VennJoinsGrid: React.FC = () => (
  <div className="grid gap-2.5 grid-cols-2 sm:grid-cols-4">
    <VennCard title="R − S" subtitle="Tuples de R absents de S" fillLeft />
    <VennCard title="S − R" subtitle="Tuples de S absents de R" fillRight />
    <VennCard title="R − (R − S)" subtitle="Identique à R ∩ S" fillMid />
    <VennCard title="R ∩ S" subtitle="Tuples communs" fillMid />
    <VennCard title="R ⋈ S" subtitle="Jointure naturelle" fillMid />
    <VennCard title="R •⋈ S" subtitle="Externe GAUCHE (LEFT)" fillLeft fillMid />
    <VennCard title="R ⋈• S" subtitle="Externe DROITE (RIGHT)" fillMid fillRight />
    <VennCard title="R •⋈• S" subtitle="Externe COMPLÈTE (FULL)" fillLeft fillMid fillRight />
  </div>
);

/* ============ 2. ARBRE B+ FIGURE 1 (TD 5 P.24) ============ */
export const BPlusFig1Svg: React.FC = () => (
  <div className="rounded-xl border border-amber-500/30 bg-white dark:bg-slate-900 p-4 text-center space-y-2 overflow-x-auto">
    <p className="font-mono text-[11px] font-bold text-amber-700 dark:text-amber-400">
      Figure 1 (TD 5) — Arbre B+ initial d’ordre n = 4 (4 clés max / bloc, min 2 clés / feuille)
    </p>
    <svg viewBox="0 0 640 165" className="mx-auto h-40 w-auto min-w-[540px]">
      <defs>
        <marker id="bp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed" />
        </marker>
        <marker id="bp-leaf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
        </marker>
      </defs>

      {/* Root node [14 | 24 | 33 | _] */}
      <g transform="translate(215, 10)">
        <rect x="0" y="0" width="210" height="32" rx="6" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2" />
        {[52, 105, 158].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="32" stroke="#7c3aed" strokeWidth="1.5" />
        ))}
        <text x="26" y="21" textAnchor="middle" className="fill-violet-950 font-mono text-xs font-bold">14</text>
        <text x="78" y="21" textAnchor="middle" className="fill-violet-950 font-mono text-xs font-bold">24</text>
        <text x="131" y="21" textAnchor="middle" className="fill-violet-950 font-mono text-xs font-bold">33</text>
        <text x="184" y="21" textAnchor="middle" className="fill-slate-400 font-mono text-xs">—</text>
      </g>

      {/* Arrows from root to 4 leaves */}
      <line x1="220" y1="42" x2="78" y2="104" stroke="#7c3aed" strokeWidth="1.8" markerEnd="url(#bp-arr)" />
      <line x1="268" y1="42" x2="238" y2="104" stroke="#7c3aed" strokeWidth="1.8" markerEnd="url(#bp-arr)" />
      <line x1="320" y1="42" x2="398" y2="104" stroke="#7c3aed" strokeWidth="1.8" markerEnd="url(#bp-arr)" />
      <line x1="373" y1="42" x2="558" y2="104" stroke="#7c3aed" strokeWidth="1.8" markerEnd="url(#bp-arr)" />

      {/* 4 Leaves */}
      {[
        { x: 10, vals: ['2*', '3*', '5*', '7*'] },
        { x: 170, vals: ['14*', '16*', '19*', '22*'] },
        { x: 330, vals: ['24*', '27*', '29*', '—'] },
        { x: 490, vals: ['33*', '34*', '38*', '39*'] },
      ].map((leaf, li) => (
        <g key={li} transform={`translate(${leaf.x}, 108)`}>
          <rect x="0" y="0" width="136" height="32" rx="6" fill="#d1fae5" stroke="#059669" strokeWidth="1.8" />
          {[34, 68, 102].map((dx) => (
            <line key={dx} x1={dx} y1="0" x2={dx} y2="32" stroke="#059669" strokeWidth="1.2" />
          ))}
          {leaf.vals.map((v, vi) => (
            <text
              key={vi}
              x={17 + vi * 34}
              y="20"
              textAnchor="middle"
              className={`font-mono text-[11px] font-bold ${v === '—' ? 'fill-slate-400' : 'fill-emerald-950'}`}
            >
              {v}
            </text>
          ))}
        </g>
      ))}

      {/* Leaf chain arrows */}
      <line x1="146" y1="124" x2="167" y2="124" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#bp-leaf)" />
      <line x1="306" y1="124" x2="327" y2="124" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#bp-leaf)" />
      <line x1="466" y1="124" x2="487" y2="124" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#bp-leaf)" />
    </svg>
  </div>
);

export const BPlusAfterInsert8Svg: React.FC = () => (
  <div className="rounded-xl border border-emerald-500/30 bg-white dark:bg-slate-900 p-4 text-center space-y-2 overflow-x-auto">
    <p className="font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
      Après insertions successives de 28, 20 et 8 — Hauteur 3 (Split feuille + Split racine Push-Up 19)
    </p>
    <svg viewBox="0 0 680 205" className="mx-auto h-48 w-auto min-w-[580px]">
      <defs>
        <marker id="bp2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed" />
        </marker>
      </defs>
      {/* Root [19] */}
      <g transform="translate(295, 8)">
        <rect x="0" y="0" width="90" height="28" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
        <text x="45" y="18" textAnchor="middle" className="fill-amber-950 font-mono text-xs font-extrabold">19</text>
      </g>
      <line x1="315" y1="36" x2="180" y2="66" stroke="#7c3aed" strokeWidth="1.8" markerEnd="url(#bp2)" />
      <line x1="365" y1="36" x2="500" y2="66" stroke="#7c3aed" strokeWidth="1.8" markerEnd="url(#bp2)" />

      {/* Level 2 internals: [5 | 14] and [24 | 33] */}
      <g transform="translate(115, 70)">
        <rect x="0" y="0" width="130" height="28" rx="6" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.8" />
        <line x1="65" y1="0" x2="65" y2="28" stroke="#7c3aed" strokeWidth="1.4" />
        <text x="32" y="18" textAnchor="middle" className="fill-violet-950 font-mono text-xs font-bold">5</text>
        <text x="97" y="18" textAnchor="middle" className="fill-violet-950 font-mono text-xs font-bold">14</text>
      </g>
      <g transform="translate(435, 70)">
        <rect x="0" y="0" width="130" height="28" rx="6" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.8" />
        <line x1="65" y1="0" x2="65" y2="28" stroke="#7c3aed" strokeWidth="1.4" />
        <text x="32" y="18" textAnchor="middle" className="fill-violet-950 font-mono text-xs font-bold">24</text>
        <text x="97" y="18" textAnchor="middle" className="fill-violet-950 font-mono text-xs font-bold">33</text>
      </g>

      {/* Arrows to 6 leaves */}
      {[
        [125, 98, 56, 142],
        [180, 98, 168, 142],
        [235, 98, 280, 142],
        [445, 98, 392, 142],
        [500, 98, 504, 142],
        [555, 98, 616, 142],
      ].map(([x1, y1, x2, y2], idx) => (
        <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#7c3aed" strokeWidth="1.5" markerEnd="url(#bp2)" />
      ))}

      {/* 6 Leaves */}
      {[
        { x: 6, lbl: '2*, 3*' },
        { x: 118, lbl: '5*, 7*, 8*' },
        { x: 230, lbl: '14*, 16*' },
        { x: 342, lbl: '19*, 20*, 22*' },
        { x: 454, lbl: '24*,27*,28*,29*' },
        { x: 566, lbl: '33*,34*,38*,39*' },
      ].map((lf, i) => (
        <g key={i} transform={`translate(${lf.x}, 146)`}>
          <rect x="0" y="0" width="104" height="30" rx="6" fill="#d1fae5" stroke="#059669" strokeWidth="1.6" />
          <text x="52" y="19" textAnchor="middle" className="fill-emerald-950 font-mono text-[10px] font-bold">
            {lf.lbl}
          </text>
        </g>
      ))}
    </svg>
  </div>
);

/* ============ 2b. ARBRE B+ ANNALE CC 2020 Q12 (n = 3) ============ */
export const BPlusAnnale2020Svg: React.FC = () => (
  <div className="rounded-xl border border-rose-500/30 bg-white dark:bg-slate-900 p-4 text-center space-y-2 overflow-x-auto">
    <p className="font-mono text-[11px] font-bold text-rose-700 dark:text-rose-400">
      Annale CC 2020 (Q12) — Arbre B+ initial d’ordre n = 3 (racine [78 | 103 | _], 1re feuille PLEINE)
    </p>
    <svg viewBox="0 0 460 150" className="mx-auto h-36 w-auto min-w-[380px]">
      <defs>
        <marker id="bp-ann" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48" />
        </marker>
        <marker id="bp-ann-l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
        </marker>
      </defs>
      {/* Root [78 | 103 | _] */}
      <g transform="translate(165, 10)">
        <rect x="0" y="0" width="132" height="30" rx="6" fill="#ffe4e6" stroke="#e11d48" strokeWidth="2" />
        <line x1="44" y1="0" x2="44" y2="30" stroke="#e11d48" strokeWidth="1.4" />
        <line x1="88" y1="0" x2="88" y2="30" stroke="#e11d48" strokeWidth="1.4" />
        <text x="22" y="19" textAnchor="middle" className="fill-rose-950 font-mono text-xs font-bold">78</text>
        <text x="66" y="19" textAnchor="middle" className="fill-rose-950 font-mono text-xs font-bold">103</text>
        <text x="110" y="19" textAnchor="middle" className="fill-slate-400 font-mono text-xs">—</text>
      </g>

      <line x1="170" y1="40" x2="78" y2="96" stroke="#e11d48" strokeWidth="1.8" markerEnd="url(#bp-ann)" />
      <line x1="210" y1="40" x2="230" y2="96" stroke="#e11d48" strokeWidth="1.8" markerEnd="url(#bp-ann)" />
      <line x1="252" y1="40" x2="382" y2="96" stroke="#e11d48" strokeWidth="1.8" markerEnd="url(#bp-ann)" />

      {/* 3 Leaves (n=3) */}
      {[
        { x: 18, vals: ['1', '22', '31'], full: true },
        { x: 170, vals: ['78', '82', '—'], full: false },
        { x: 322, vals: ['103', '—', '—'], full: false },
      ].map((lf, li) => (
        <g key={li} transform={`translate(${lf.x}, 100)`}>
          <rect
            x="0"
            y="0"
            width="120"
            height="30"
            rx="6"
            fill={lf.full ? '#fef3c7' : '#d1fae5'}
            stroke={lf.full ? '#d97706' : '#059669'}
            strokeWidth="1.8"
          />
          <line x1="40" y1="0" x2="40" y2="30" stroke={lf.full ? '#d97706' : '#059669'} strokeWidth="1.2" />
          <line x1="80" y1="0" x2="80" y2="30" stroke={lf.full ? '#d97706' : '#059669'} strokeWidth="1.2" />
          {lf.vals.map((v, vi) => (
            <text
              key={vi}
              x={20 + vi * 40}
              y="19"
              textAnchor="middle"
              className={`font-mono text-xs font-bold ${v === '—' ? 'fill-slate-400' : 'fill-slate-900'}`}
            >
              {v}
            </text>
          ))}
        </g>
      ))}
      <line x1="138" y1="115" x2="166" y2="115" stroke="#059669" strokeWidth="1.8" markerEnd="url(#bp-ann-l)" />
      <line x1="290" y1="115" x2="318" y2="115" stroke="#059669" strokeWidth="1.8" markerEnd="url(#bp-ann-l)" />
    </svg>
  </div>
);

/* ============ 3. GRAPHES DE DEPENDANCES (TD 6 O3 vs O4) ============ */
export const PrecedenceGraphsSvg: React.FC = () => (
  <div className="grid gap-3 sm:grid-cols-2">
    <div className="rounded-xl border border-emerald-500/30 bg-white dark:bg-slate-900 p-4 text-center space-y-1.5">
      <p className="font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
        O3 : Acyclique ⇒ Conflit-sérialisable (T1 ; T2 ; T3)
      </p>
      <svg viewBox="0 0 260 110" className="mx-auto h-28 w-auto">
        <defs>
          <marker id="g-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
          </marker>
        </defs>
        <line x1="60" y1="68" x2="112" y2="68" stroke="#059669" strokeWidth="2.2" markerEnd="url(#g-ok)" />
        <line x1="148" y1="68" x2="200" y2="68" stroke="#059669" strokeWidth="2.2" markerEnd="url(#g-ok)" />
        <path d="M 52 52 Q 130 8 208 52" fill="none" stroke="#059669" strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#g-ok)" />
        <text x="86" y="61" textAnchor="middle" className="fill-slate-500 font-mono text-[10px] font-bold">x</text>
        <text x="174" y="61" textAnchor="middle" className="fill-slate-500 font-mono text-[10px] font-bold">y</text>
        <text x="130" y="22" textAnchor="middle" className="fill-slate-500 font-mono text-[10px] font-bold">z</text>
        {[
          { x: 42, lbl: 'T1' },
          { x: 130, lbl: 'T2' },
          { x: 218, lbl: 'T3' },
        ].map((n) => (
          <g key={n.lbl}>
            <circle cx={n.x} cy="68" r="16" fill="#059669" />
            <text x={n.x} y="72" textAnchor="middle" className="fill-white font-mono text-xs font-bold">{n.lbl}</text>
          </g>
        ))}
      </svg>
    </div>

    <div className="rounded-xl border border-rose-500/30 bg-white dark:bg-slate-900 p-4 text-center space-y-1.5">
      <p className="font-mono text-[11px] font-bold text-rose-700 dark:text-rose-400">
        O4 : CYCLE T4 ↔ T5 ⇒ NON conflit-sérialisable !
      </p>
      <svg viewBox="0 0 260 110" className="mx-auto h-28 w-auto">
        <defs>
          <marker id="g-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48" />
          </marker>
          <marker id="g-neu" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
          </marker>
        </defs>
        <path d="M 58 55 Q 92 26 122 55" fill="none" stroke="#e11d48" strokeWidth="2.4" markerEnd="url(#g-bad)" />
        <path d="M 122 81 Q 92 104 58 81" fill="none" stroke="#e11d48" strokeWidth="2.4" markerEnd="url(#g-bad)" />
        <line x1="154" y1="68" x2="202" y2="68" stroke="#64748b" strokeWidth="2" markerEnd="url(#g-neu)" />
        <text x="90" y="34" textAnchor="middle" className="fill-rose-600 font-mono text-[10px] font-bold">x</text>
        <text x="90" y="102" textAnchor="middle" className="fill-rose-600 font-mono text-[10px] font-bold">y</text>
        <text x="178" y="61" textAnchor="middle" className="fill-slate-500 font-mono text-[10px] font-bold">z</text>
        {[
          { x: 44, lbl: 'T4', fill: '#e11d48' },
          { x: 136, lbl: 'T5', fill: '#e11d48' },
          { x: 220, lbl: 'T3', fill: '#475569' },
        ].map((n) => (
          <g key={n.lbl}>
            <circle cx={n.x} cy="68" r="16" fill={n.fill} />
            <text x={n.x} y="72" textAnchor="middle" className="fill-white font-mono text-xs font-bold">{n.lbl}</text>
          </g>
        ))}
      </svg>
    </div>
  </div>
);
