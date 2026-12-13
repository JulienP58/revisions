import React from 'react';

export const HasseEx14Before: React.FC = () => (
  <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 text-center space-y-2">
    <p className="font-mono text-[11px] font-bold text-slate-500">
      Diagramme de Hasse (Ex 1.4 — Ordre non treillis)
    </p>
    <svg viewBox="0 0 220 190" className="mx-auto h-44 w-auto text-slate-800 dark:text-slate-100">
      {/* Edges */}
      <g stroke="currentColor" strokeWidth="2" strokeOpacity="0.65">
        <line x1="110" y1="162" x2="65" y2="118" />
        <line x1="110" y1="162" x2="155" y2="118" />
        <line x1="65" y1="118" x2="65" y2="72" />
        <line x1="65" y1="72" x2="65" y2="26" />
        <line x1="155" y1="118" x2="155" y2="72" />
      </g>
      {/* Nodes */}
      {[
        { x: 110, y: 162, lbl: '0', fill: '#0d9488' },
        { x: 65, y: 118, lbl: '1', fill: '#334155' },
        { x: 155, y: 118, lbl: '2', fill: '#334155' },
        { x: 65, y: 72, lbl: '3', fill: '#334155' },
        { x: 155, y: 72, lbl: '4', fill: '#e11d48' },
        { x: 65, y: 26, lbl: '5', fill: '#e11d48' },
      ].map((n) => (
        <g key={n.lbl}>
          <circle cx={n.x} cy={n.y} r="14" fill={n.fill} />
          <text
            x={n.x}
            y={n.y + 4.5}
            textAnchor="middle"
            className="fill-white font-mono text-xs font-bold"
          >
            {n.lbl}
          </text>
        </g>
      ))}
    </svg>
    <p className="text-[11px] text-rose-600 dark:text-rose-400 font-medium">
      4 et 5 sont maximaux incomparables ⇒ sup{'{4, 5}'} n’existe pas !
    </p>
  </div>
);

export const HasseEx14After: React.FC = () => (
  <div className="rounded-xl border border-emerald-500/30 bg-white dark:bg-slate-900 p-4 text-center space-y-2">
    <p className="font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
      Diagramme complété (+ arête 4 ≤ 5 → Treillis !)
    </p>
    <svg viewBox="0 0 220 190" className="mx-auto h-44 w-auto text-slate-800 dark:text-slate-100">
      <g stroke="currentColor" strokeWidth="2" strokeOpacity="0.65">
        <line x1="110" y1="162" x2="65" y2="118" />
        <line x1="110" y1="162" x2="155" y2="118" />
        <line x1="65" y1="118" x2="65" y2="72" />
        <line x1="65" y1="72" x2="110" y2="26" />
        <line x1="155" y1="118" x2="155" y2="72" />
      </g>
      {/* Added edge 4 -> 5 */}
      <line x1="155" y1="72" x2="110" y2="26" stroke="#10b981" strokeWidth="3" strokeDasharray="5 3" />
      {[
        { x: 110, y: 162, lbl: '0', fill: '#0d9488' },
        { x: 65, y: 118, lbl: '1', fill: '#334155' },
        { x: 155, y: 118, lbl: '2', fill: '#334155' },
        { x: 65, y: 72, lbl: '3', fill: '#334155' },
        { x: 155, y: 72, lbl: '4', fill: '#059669' },
        { x: 110, y: 26, lbl: '5', fill: '#059669' },
      ].map((n) => (
        <g key={n.lbl}>
          <circle cx={n.x} cy={n.y} r="14" fill={n.fill} />
          <text
            x={n.x}
            y={n.y + 4.5}
            textAnchor="middle"
            className="fill-white font-mono text-xs font-bold"
          >
            {n.lbl}
          </text>
        </g>
      ))}
    </svg>
    <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
      Avec 4 ≤ 5 (et 2 ≤ 5 par transitivité), 5 devient le max ⇒ c’est un treillis !
    </p>
  </div>
);

export const HasseEx15Cross: React.FC = () => (
  <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 text-center space-y-2">
    <p className="font-mono text-[11px] font-bold text-slate-500">
      Diagramme de Hasse « Sablier / Croix » (Ex 1.5 — Pas un treillis !)
    </p>
    <svg viewBox="0 0 220 200" className="mx-auto h-48 w-auto text-slate-800 dark:text-slate-100">
      <g stroke="currentColor" strokeWidth="2" strokeOpacity="0.65">
        {/* Bottom f -> d, e */}
        <line x1="110" y1="172" x2="60" y2="125" />
        <line x1="110" y1="172" x2="160" y2="125" />
        {/* Middle complete bipartite d,e -> b,c */}
        <line x1="60" y1="125" x2="60" y2="75" />
        <line x1="160" y1="125" x2="160" y2="75" />
        <line x1="60" y1="125" x2="160" y2="75" stroke="#e11d48" strokeWidth="2.2" />
        <line x1="160" y1="125" x2="60" y2="75" stroke="#e11d48" strokeWidth="2.2" />
        {/* Top b,c -> a */}
        <line x1="60" y1="75" x2="110" y2="28" />
        <line x1="160" y1="75" x2="110" y2="28" />
      </g>
      {[
        { x: 110, y: 28, lbl: 'a', fill: '#0d9488' },
        { x: 60, y: 75, lbl: 'b', fill: '#e11d48' },
        { x: 160, y: 75, lbl: 'c', fill: '#e11d48' },
        { x: 60, y: 125, lbl: 'd', fill: '#d97706' },
        { x: 160, y: 125, lbl: 'e', fill: '#d97706' },
        { x: 110, y: 172, lbl: 'f', fill: '#0d9488' },
      ].map((n) => (
        <g key={n.lbl}>
          <circle cx={n.x} cy={n.y} r="14" fill={n.fill} />
          <text
            x={n.x}
            y={n.y + 4.5}
            textAnchor="middle"
            className="fill-white font-mono text-xs font-bold"
          >
            {n.lbl}
          </text>
        </g>
      ))}
    </svg>
    <p className="text-[11px] text-rose-600 dark:text-rose-400 font-medium">
      Min = f et Max = a existent, MAIS inf{'{b,c}'} et sup{'{d,e}'} n’existent pas !
    </p>
  </div>
);

export const NewmanCounterexampleSvg: React.FC = () => (
  <div className="rounded-xl border border-amber-500/30 bg-white dark:bg-slate-900 p-4 text-center space-y-2">
    <p className="font-mono text-[11px] font-bold text-amber-700 dark:text-amber-400">
      Contre-exemple Ex 4.5 — Localement confluent MAIS pas confluent (non terminant !)
    </p>
    <svg viewBox="0 0 320 96" className="mx-auto h-24 w-auto">
      <defs>
        <marker id="arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
        </marker>
        <marker id="arr-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48" />
        </marker>
      </defs>
      {/* a -> c */}
      <line x1="115" y1="48" x2="62" y2="48" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#arr-teal)" />
      {/* b -> d */}
      <line x1="205" y1="48" x2="258" y2="48" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#arr-teal)" />
      {/* a -> b (top arc) */}
      <path d="M 135 36 Q 160 12 185 36" fill="none" stroke="#e11d48" strokeWidth="2.5" markerEnd="url(#arr-rose)" />
      {/* b -> a (bottom arc) */}
      <path d="M 185 60 Q 160 84 135 60" fill="none" stroke="#e11d48" strokeWidth="2.5" markerEnd="url(#arr-rose)" />

      {[
        { x: 42, y: 48, lbl: 'c', fill: '#059669' },
        { x: 126, y: 48, lbl: 'a', fill: '#0f172a' },
        { x: 194, y: 48, lbl: 'b', fill: '#0f172a' },
        { x: 278, y: 48, lbl: 'd', fill: '#059669' },
      ].map((n) => (
        <g key={n.lbl}>
          <circle cx={n.x} cy={n.y} r="16" fill={n.fill} />
          <text x={n.x} y={n.y + 5} textAnchor="middle" className="fill-white font-mono text-sm font-bold">
            {n.lbl}
          </text>
        </g>
      ))}
    </svg>
    <p className="text-[11px] text-slate-600 dark:text-slate-400">
      <strong>c</strong> et <strong>d</strong> sont des formes normales distinctes : <code>a → c</code> et <code>a → b → d</code> ne se rejoignent jamais, à cause du cycle <code>a ⇄ b</code> !
    </p>
  </div>
);

export const ConfluenceDiamondsSvg: React.FC = () => (
  <div className="grid gap-3 sm:grid-cols-2">
    <div className="rounded-xl border border-teal-500/25 bg-white dark:bg-slate-900 p-4 text-center space-y-1.5">
      <p className="font-mono text-[11px] font-bold text-teal-700 dark:text-teal-400">
        Confluence LOCALE (1 pas →)
      </p>
      <svg viewBox="0 0 200 150" className="mx-auto h-36 w-auto">
        <defs>
          <marker id="m-solid" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
          </marker>
          <marker id="m-dash" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
          </marker>
        </defs>
        <line x1="90" y1="30" x2="48" y2="68" stroke="#0d9488" strokeWidth="2.2" markerEnd="url(#m-solid)" />
        <line x1="110" y1="30" x2="152" y2="68" stroke="#0d9488" strokeWidth="2.2" markerEnd="url(#m-solid)" />
        <line x1="48" y1="88" x2="90" y2="124" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#m-dash)" />
        <line x1="152" y1="88" x2="110" y2="124" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#m-dash)" />
        <text x="58" y="45" className="fill-teal-600 font-mono text-[11px] font-bold">1</text>
        <text x="136" y="45" className="fill-teal-600 font-mono text-[11px] font-bold">1</text>
        <text x="54" y="114" className="fill-slate-500 font-mono text-[11px] font-bold">*</text>
        <text x="138" y="114" className="fill-slate-500 font-mono text-[11px] font-bold">*</text>
        <circle cx="100" cy="20" r="14" fill="#0d9488" />
        <text x="100" y="24" textAnchor="middle" className="fill-white font-mono text-xs font-bold">M</text>
        <circle cx="38" cy="78" r="14" fill="#334155" />
        <text x="38" y="82" textAnchor="middle" className="fill-white font-mono text-xs font-bold">N₁</text>
        <circle cx="162" cy="78" r="14" fill="#334155" />
        <text x="162" y="82" textAnchor="middle" className="fill-white font-mono text-xs font-bold">N₂</text>
        <circle cx="100" cy="132" r="14" fill="#059669" />
        <text x="100" y="136" textAnchor="middle" className="fill-white font-mono text-xs font-bold">∃P</text>
      </svg>
    </div>

    <div className="rounded-xl border border-amber-500/25 bg-white dark:bg-slate-900 p-4 text-center space-y-1.5">
      <p className="font-mono text-[11px] font-bold text-amber-700 dark:text-amber-400">
        Confluence GLOBALE (n pas →*)
      </p>
      <svg viewBox="0 0 200 150" className="mx-auto h-36 w-auto">
        <defs>
          <marker id="m-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706" />
          </marker>
        </defs>
        <line x1="90" y1="30" x2="48" y2="68" stroke="#d97706" strokeWidth="2.2" markerEnd="url(#m-amb)" />
        <line x1="110" y1="30" x2="152" y2="68" stroke="#d97706" strokeWidth="2.2" markerEnd="url(#m-amb)" />
        <line x1="48" y1="88" x2="90" y2="124" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#m-dash)" />
        <line x1="152" y1="88" x2="110" y2="124" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#m-dash)" />
        <text x="58" y="45" className="fill-amber-600 font-mono text-[11px] font-bold">*</text>
        <text x="136" y="45" className="fill-amber-600 font-mono text-[11px] font-bold">*</text>
        <text x="54" y="114" className="fill-slate-500 font-mono text-[11px] font-bold">*</text>
        <text x="138" y="114" className="fill-slate-500 font-mono text-[11px] font-bold">*</text>
        <circle cx="100" cy="20" r="14" fill="#d97706" />
        <text x="100" y="24" textAnchor="middle" className="fill-white font-mono text-xs font-bold">M</text>
        <circle cx="38" cy="78" r="14" fill="#334155" />
        <text x="38" y="82" textAnchor="middle" className="fill-white font-mono text-xs font-bold">N₁</text>
        <circle cx="162" cy="78" r="14" fill="#334155" />
        <text x="162" y="82" textAnchor="middle" className="fill-white font-mono text-xs font-bold">N₂</text>
        <circle cx="100" cy="132" r="14" fill="#059669" />
        <text x="100" y="136" textAnchor="middle" className="fill-white font-mono text-xs font-bold">∃P</text>
      </svg>
    </div>
  </div>
);
