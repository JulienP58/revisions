import React from 'react';

const DiagramCard: React.FC<{
  title: string;
  subtitle?: string;
  accent?: string;
  children: React.ReactNode;
}> = ({ title, subtitle, accent = 'text-sky-700 dark:text-sky-400', children }) => (
  <div className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/75 dark:bg-zinc-950/60 p-4 space-y-2.5 overflow-x-auto">
    <div>
      <p className={`text-xs font-bold uppercase tracking-wider ${accent}`}>{title}</p>
      {subtitle && <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">{subtitle}</p>}
    </div>
    {children}
  </div>
);

/* =====================================================================
 * SHEET 1 VISUALS : Dichotomie, Tri Dénombrement, Hauteur/Profondeur
 * ===================================================================== */
export const DichoTraceSvg: React.FC = () => (
  <DiagramCard
    title="Schéma — Recherche dichotomique de x = 23 sur T[1..8]"
    subtitle="Chaque comparaison coupe l’intervalle [g..d] en deux ⇒ au plus ⌊log₂(n)⌋ + 1 comparaisons."
  >
    <svg viewBox="0 0 640 165" className="w-full max-w-2xl mx-auto">
      {[
        { row: 0, label: 'Étape 1 : [1..8], m=4', g: 0, d: 7, m: 3, note: 'T[4]=14 < 23 → droite' },
        { row: 1, label: 'Étape 2 : [5..8], m=6', g: 4, d: 7, m: 5, note: 'T[6]=23 == 23 ✓ TROUVÉ' },
      ].map((st) => {
        const y = 18 + st.row * 74;
        const vals = [3, 7, 11, 14, 19, 23, 31, 42];
        return (
          <g key={st.row}>
            <text x="10" y={y + 12} className="fill-zinc-600 dark:fill-zinc-300 font-mono text-[11px] font-bold">
              {st.label}
            </text>
            <text x="430" y={y + 12} className={`font-mono text-[11px] font-bold ${st.row === 1 ? 'fill-emerald-600 dark:fill-emerald-400' : 'fill-sky-600 dark:fill-sky-400'}`}>
              {st.note}
            </text>
            {vals.map((v, i) => {
              const active = i >= st.g && i <= st.d;
              const isMid = i === st.m;
              const x = 10 + i * 50;
              return (
                <g key={i}>
                  <rect
                    x={x}
                    y={y + 20}
                    width="44"
                    height="30"
                    rx="6"
                    className={
                      isMid
                        ? st.row === 1
                          ? 'fill-emerald-600 stroke-emerald-700'
                          : 'fill-sky-600 stroke-sky-700'
                        : active
                        ? 'fill-white dark:fill-zinc-900 stroke-sky-400'
                        : 'fill-zinc-200/70 dark:fill-zinc-900/40 stroke-zinc-300 dark:stroke-zinc-800'
                    }
                    strokeWidth="1.6"
                  />
                  <text
                    x={x + 22}
                    y={y + 39}
                    textAnchor="middle"
                    className={`font-mono text-xs font-bold ${
                      isMid
                        ? 'fill-white'
                        : active
                        ? 'fill-zinc-900 dark:fill-zinc-100'
                        : 'fill-zinc-400 dark:fill-zinc-600'
                    }`}
                  >
                    {v}
                  </text>
                  <text x={x + 22} y={y + 62} textAnchor="middle" className="fill-zinc-400 font-mono text-[9.5px]">
                    {i === st.g ? 'g' : i === st.m ? 'm' : i === st.d ? 'd' : i + 1}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  </DiagramCard>
);

export const CountingSortSvg: React.FC = () => (
  <DiagramCard
    title="Schéma — Tri par dénombrement optimal (Algo 3) en Θ(n + max)"
    subtitle="Un seul parcours de T incrémente C[T[i]], puis la lecture de C reconstruit T trié sans aucune comparaison."
  >
    <svg viewBox="0 0 640 125" className="w-full max-w-2xl mx-auto">
      {/* T initial */}
      <text x="12" y="20" className="fill-zinc-600 dark:fill-zinc-300 font-mono text-[11px] font-bold">
        1. Entrée T (n=5, max=4)
      </text>
      {[3, 1, 4, 1, 3].map((v, i) => (
        <g key={i}>
          <rect x={12 + i * 36} y="30" width="32" height="30" rx="5" className="fill-white dark:fill-zinc-900 stroke-sky-500" strokeWidth="1.6" />
          <text x={28 + i * 36} y="49" textAnchor="middle" className="fill-zinc-900 dark:fill-white font-mono text-xs font-bold">{v}</text>
        </g>
      ))}

      {/* Arrow 1 */}
      <line x1="200" y1="45" x2="236" y2="45" stroke="#0284c7" strokeWidth="2" />
      <polygon points="236,40 246,45 236,50" fill="#0284c7" />
      <text x="220" y="36" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 font-mono text-[9.5px] font-bold">Θ(n)</text>

      {/* C[1..4] */}
      <text x="255" y="20" className="fill-indigo-700 dark:fill-indigo-400 font-mono text-[11px] font-bold">
        2. Compteurs C[1..4]
      </text>
      {[
        [1, 2],
        [2, 0],
        [3, 2],
        [4, 1],
      ].map(([k, cnt], i) => (
        <g key={k}>
          <rect x={255 + i * 38} y="30" width="34" height="30" rx="5" className="fill-indigo-600 stroke-indigo-700" strokeWidth="1.6" />
          <text x={272 + i * 38} y="49" textAnchor="middle" className="fill-white font-mono text-xs font-bold">{cnt}</text>
          <text x={272 + i * 38} y="74" textAnchor="middle" className="fill-zinc-500 font-mono text-[10px]">C[{k}]</text>
        </g>
      ))}

      {/* Arrow 2 */}
      <line x1="414" y1="45" x2="448" y2="45" stroke="#059669" strokeWidth="2" />
      <polygon points="448,40 458,45 448,50" fill="#059669" />
      <text x="434" y="36" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 font-mono text-[9.5px] font-bold">Θ(n+max)</text>

      {/* T sorted */}
      <text x="464" y="20" className="fill-emerald-700 dark:fill-emerald-400 font-mono text-[11px] font-bold">
        3. Sortie T trié
      </text>
      {[1, 1, 3, 3, 4].map((v, i) => (
        <g key={i}>
          <rect x={464 + i * 34} y="30" width="30" height="30" rx="5" className="fill-emerald-600/15 stroke-emerald-600" strokeWidth="1.6" />
          <text x={479 + i * 34} y="49" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 font-mono text-xs font-bold">{v}</text>
        </g>
      ))}

      <text x="320" y="110" textAnchor="middle" className="fill-zinc-500 font-mono text-[10.5px]">
        Lecture de C : écrire deux « 1 », zéro « 2 », deux « 3 », un « 4 » ⇒ [1, 1, 3, 3, 4] !
      </text>
    </svg>
  </DiagramCard>
);

export const TreeHeightDepthSvg: React.FC = () => (
  <DiagramCard
    title="Schéma — Convention Hauteur vs Profondeur (niveau) en ASD 3"
    subtitle="Toujours retenir : hauteur(VIDE) = −1, hauteur(feuille) = 0, niveau(racine) = 0."
  >
    <svg viewBox="0 0 600 185" className="w-full max-w-xl mx-auto">
      {/* Level bands */}
      {[0, 1, 2].map((lvl) => (
        <g key={lvl}>
          <line x1="95" y1={34 + lvl * 58} x2="540" y2={34 + lvl * 58} stroke="currentColor" strokeDasharray="3 4" className="text-zinc-200 dark:text-zinc-800" />
          <text x="12" y={38 + lvl * 58} className="fill-zinc-500 font-mono text-[10.5px] font-bold">
            niveau = {lvl}
          </text>
        </g>
      ))}

      {/* Edges */}
      <g stroke="currentColor" strokeWidth="1.8" className="text-zinc-400">
        <line x1="300" y1="34" x2="210" y2="92" />
        <line x1="300" y1="34" x2="395" y2="92" />
        <line x1="210" y1="92" x2="160" y2="150" />
        <line x1="210" y1="92" x2="260" y2="150" />
      </g>

      {/* VIDE dashed node */}
      <line x1="395" y1="92" x2="445" y2="145" stroke="currentColor" strokeDasharray="4 3" className="text-rose-400" strokeWidth="1.4" />
      <rect x="415" y="138" width="66" height="24" rx="5" className="fill-rose-500/10 stroke-rose-500" strokeDasharray="3 2" strokeWidth="1.3" />
      <text x="448" y="154" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-mono text-[10px] font-bold">
        VIDE (h=−1)
      </text>

      {/* Nodes */}
      {[
        { x: 300, y: 34, k: 'A', h: 'h=2', fill: 'fill-sky-600' },
        { x: 210, y: 92, k: 'B', h: 'h=1', fill: 'fill-indigo-600' },
        { x: 395, y: 92, k: 'C', h: 'h=0', fill: 'fill-emerald-600' },
        { x: 160, y: 150, k: 'D', h: 'h=0', fill: 'fill-emerald-600' },
        { x: 260, y: 150, k: 'E', h: 'h=0', fill: 'fill-emerald-600' },
      ].map((n) => (
        <g key={n.k}>
          <circle cx={n.x} cy={n.y} r="15" className={n.fill} />
          <text x={n.x} y={n.y + 4} textAnchor="middle" className="fill-white font-mono text-xs font-bold">{n.k}</text>
          <rect x={n.x + 18} y={n.y - 10} width="32" height="18" rx="4" className="fill-white dark:fill-zinc-900 stroke-zinc-300 dark:stroke-zinc-700" />
          <text x={n.x + 34} y={n.y + 3} textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-200 font-mono text-[10px] font-bold">{n.h}</text>
        </g>
      ))}
    </svg>
  </DiagramCard>
);

/* =====================================================================
 * SHEET 2 VISUALS : Pièges ABR, Suppression 2 fils, Successeur, R-Quadtree
 * ===================================================================== */
export const AbrTrapsSvg: React.FC = () => (
  <DiagramCard
    title="Schémas — Les 2 pièges mortels sur la définition d’ABR (max(SAG) ≤ r < min(SAD))"
    subtitle="Un test local sur les fils directs ou un parcours symétrique croissant ne suffisent PAS !"
    accent="text-rose-700 dark:text-rose-400"
  >
    <svg viewBox="0 0 640 175" className="w-full max-w-2xl mx-auto">
      {/* Trap 1: local test fails */}
      <text x="160" y="18" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-mono text-[11px] font-bold">
        Piège 1 : Test local OK mais FAUX ABR !
      </text>
      <g stroke="currentColor" strokeWidth="1.8" className="text-zinc-400">
        <line x1="160" y1="44" x2="105" y2="94" />
        <line x1="160" y1="44" x2="215" y2="94" />
        <line x1="105" y1="94" x2="145" y2="144" />
      </g>
      {[
        [160, 44, '10', 'fill-sky-600'],
        [105, 94, '5', 'fill-sky-600'],
        [215, 94, '15', 'fill-sky-600'],
        [145, 144, '12', 'fill-rose-600'],
      ].map(([x, y, t, fill], i) => (
        <g key={i}>
          <circle cx={x as number} cy={y as number} r="15" className={fill as string} />
          <text x={x as number} y={(y as number) + 4} textAnchor="middle" className="fill-white font-mono text-xs font-bold">{t as string}</text>
        </g>
      ))}
      <text x="160" y="170" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-mono text-[10px]">
        12 &gt; 5 OK localement, mais 12 est dans le SAG de 10 !
      </text>

      {/* Divider */}
      <line x1="320" y1="15" x2="320" y2="168" stroke="currentColor" strokeDasharray="4 4" className="text-zinc-300 dark:text-zinc-700" />

      {/* Trap 2: duplicate on right */}
      <text x="480" y="18" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-mono text-[11px] font-bold">
        Piège 2 : Symétrique croissant mais FAUX ABR !
      </text>
      <g stroke="currentColor" strokeWidth="1.8" className="text-zinc-400">
        <line x1="460" y1="54" x2="515" y2="110" />
      </g>
      <circle cx="460" cy="54" r="16" className="fill-sky-600" />
      <text x="460" y="58" textAnchor="middle" className="fill-white font-mono text-xs font-bold">5</text>
      <circle cx="515" cy="110" r="16" className="fill-rose-600" />
      <text x="515" y="114" textAnchor="middle" className="fill-white font-mono text-xs font-bold">5</text>
      <text x="480" y="148" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 font-mono text-[10.5px]">
        Parcours symétrique : (5, 5) — croissant !
      </text>
      <text x="480" y="168" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-mono text-[10px]">
        Doublon à DROITE viole r &lt; min(SAD) ! (≤ à gauche)
      </text>
    </svg>
  </DiagramCard>
);

export const AbrDeleteTwoChildrenSvg: React.FC = () => (
  <DiagramCard
    title="Schéma — Suppression d’un nœud à 2 fils dans un ABR (remplacement par max(SAG))"
    subtitle="Supprimer 50 : on remonte le maximum du sous-arbre gauche (45), qui n’a jamais de fils droit."
  >
    <svg viewBox="0 0 640 165" className="w-full max-w-2xl mx-auto">
      {/* Before */}
      <text x="130" y="16" textAnchor="middle" className="fill-zinc-500 font-mono text-[11px] font-bold">Avant : supprimer 50</text>
      <g stroke="currentColor" strokeWidth="1.7" className="text-zinc-400">
        <line x1="130" y1="40" x2="75" y2="85" />
        <line x1="130" y1="40" x2="185" y2="85" />
        <line x1="75" y1="85" x2="45" y2="132" />
        <line x1="75" y1="85" x2="112" y2="132" />
      </g>
      {[
        [130, 40, '50', 'fill-rose-600'],
        [75, 85, '30', 'fill-sky-600'],
        [185, 85, '70', 'fill-sky-600'],
        [45, 132, '20', 'fill-sky-600'],
        [112, 132, '45', 'fill-emerald-600'],
      ].map(([x, y, t, fill], i) => (
        <g key={i}>
          <circle cx={x as number} cy={y as number} r="15" className={fill as string} />
          <text x={x as number} y={(y as number) + 4} textAnchor="middle" className="fill-white font-mono text-xs font-bold">{t as string}</text>
        </g>
      ))}
      <text x="112" y="158" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 font-mono text-[9.5px] font-bold">max(SAG)</text>

      {/* Arrow */}
      <line x1="255" y1="85" x2="360" y2="85" stroke="#0891b2" strokeWidth="2.4" />
      <polygon points="360,79 374,85 360,91" fill="#0891b2" />
      <text x="312" y="74" textAnchor="middle" className="fill-cyan-700 dark:fill-cyan-400 font-mono text-[10.5px] font-bold">
        50 ← 45, suppr(45)
      </text>

      {/* After */}
      <text x="500" y="16" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 font-mono text-[11px] font-bold">Après : invariant ABR préservé</text>
      <g stroke="currentColor" strokeWidth="1.7" className="text-zinc-400">
        <line x1="500" y1="40" x2="445" y2="85" />
        <line x1="500" y1="40" x2="555" y2="85" />
        <line x1="445" y1="85" x2="415" y2="132" />
      </g>
      {[
        [500, 40, '45', 'fill-emerald-600'],
        [445, 85, '30', 'fill-sky-600'],
        [555, 85, '70', 'fill-sky-600'],
        [415, 132, '20', 'fill-sky-600'],
      ].map(([x, y, t, fill], i) => (
        <g key={i}>
          <circle cx={x as number} cy={y as number} r="15" className={fill as string} />
          <text x={x as number} y={(y as number) + 4} textAnchor="middle" className="fill-white font-mono text-xs font-bold">{t as string}</text>
        </g>
      ))}
    </svg>
  </DiagramCard>
);

export const RQuadtreeSvg: React.FC = () => (
  <DiagramCard
    title="Schéma — R-quadtree d’une image 4×4 (k = 2) et formule 4^(k − h)"
    subtitle="Quadrants homogènes = feuilles directes ; quadrant mixte SE subdivisé en 4 pixels (niveau h = 2 → 4⁰ = 1 pixel)."
    accent="text-cyan-700 dark:text-cyan-400"
  >
    <svg viewBox="0 0 640 170" className="w-full max-w-2xl mx-auto">
      {/* 4x4 Grid */}
      <text x="95" y="16" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 font-mono text-[11px] font-bold">Image 4×4 (k = 2)</text>
      {[
        // row, col, black?
        [0, 0, false], [0, 1, false], [0, 2, true],  [0, 3, true],
        [1, 0, false], [1, 1, false], [1, 2, true],  [1, 3, true],
        [2, 0, true],  [2, 1, true],  [2, 2, false], [2, 3, true],
        [3, 0, true],  [3, 1, true],  [3, 2, false], [3, 3, false],
      ].map(([r, c, blk], idx) => (
        <rect
          key={idx}
          x={35 + (c as number) * 30}
          y={26 + (r as number) * 30}
          width="30"
          height="30"
          className={blk ? 'fill-zinc-800 dark:fill-zinc-200 stroke-zinc-400' : 'fill-white dark:fill-zinc-900 stroke-zinc-400'}
          strokeWidth="1"
        />
      ))}
      {/* Quadrant thick split */}
      <rect x="35" y="26" width="120" height="120" fill="none" stroke="#0891b2" strokeWidth="2.2" />
      <line x1="95" y1="26" x2="95" y2="146" stroke="#0891b2" strokeWidth="2" />
      <line x1="35" y1="86" x2="155" y2="86" stroke="#0891b2" strokeWidth="2" />
      <text x="65" y="60" textAnchor="middle" className="fill-cyan-600 font-mono text-[10px] font-bold">NO</text>
      <text x="125" y="60" textAnchor="middle" className="fill-cyan-300 dark:fill-cyan-700 font-mono text-[10px] font-bold">NE</text>
      <text x="65" y="120" textAnchor="middle" className="fill-cyan-300 dark:fill-cyan-700 font-mono text-[10px] font-bold">SO</text>
      <text x="125" y="158" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-mono text-[10px] font-bold">SE mixte !</text>

      {/* Arrow */}
      <line x1="175" y1="86" x2="225" y2="86" stroke="#0891b2" strokeWidth="2" />
      <polygon points="225,80 238,86 225,92" fill="#0891b2" />

      {/* Quadtree */}
      <text x="430" y="16" textAnchor="middle" className="fill-cyan-700 dark:fill-cyan-400 font-mono text-[11px] font-bold">Arbre quaternaire T (|T| = 9 nœuds)</text>
      <g stroke="currentColor" strokeWidth="1.6" className="text-zinc-400">
        <line x1="410" y1="38" x2="295" y2="88" />
        <line x1="410" y1="38" x2="365" y2="88" />
        <line x1="410" y1="38" x2="435" y2="88" />
        <line x1="410" y1="38" x2="525" y2="88" />
        <line x1="525" y1="88" x2="460" y2="140" />
        <line x1="525" y1="88" x2="503" y2="140" />
        <line x1="525" y1="88" x2="547" y2="140" />
        <line x1="525" y1="88" x2="590" y2="140" />
      </g>
      <circle cx="410" cy="38" r="13" className="fill-cyan-600" />
      <text x="410" y="42" textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">h=0</text>
      {/* Level 1 */}
      {[
        [295, 'NO', 'B', false],
        [365, 'NE', 'N', true],
        [435, 'SO', 'N', true],
        [525, 'SE', 'mix', null],
      ].map(([x, q, txt, blk]) => (
        <g key={q as string}>
          <circle
            cx={x as number}
            cy={88}
            r="14"
            className={
              blk === null
                ? 'fill-rose-600'
                : blk
                ? 'fill-zinc-800 dark:fill-zinc-200 stroke-zinc-500'
                : 'fill-white dark:fill-zinc-900 stroke-cyan-500'
            }
            strokeWidth="2"
          />
          <text
            x={x as number}
            y={92}
            textAnchor="middle"
            className={`font-mono text-[10px] font-bold ${
              blk === null ? 'fill-white' : blk ? 'fill-white dark:fill-zinc-900' : 'fill-zinc-900 dark:fill-white'
            }`}
          >
            {txt as string}
          </text>
        </g>
      ))}
      <text x="295" y="114" textAnchor="middle" className="fill-cyan-700 dark:fill-cyan-400 font-mono text-[9.5px] font-bold">4¹=4 px</text>
      {/* Level 2 */}
      {[
        [460, false],
        [503, true],
        [547, false],
        [590, false],
      ].map(([x, blk], idx) => (
        <g key={idx}>
          <circle
            cx={x as number}
            cy={140}
            r="11"
            className={blk ? 'fill-zinc-800 dark:fill-zinc-200' : 'fill-white dark:fill-zinc-900 stroke-cyan-500'}
            strokeWidth="1.8"
          />
          <text
            x={x as number}
            y={144}
            textAnchor="middle"
            className={`font-mono text-[9.5px] font-bold ${blk ? 'fill-white dark:fill-zinc-900' : 'fill-zinc-900 dark:fill-white'}`}
          >
            {blk ? 'N' : 'B'}
          </text>
        </g>
      ))}
      <text x="525" y="165" textAnchor="middle" className="fill-zinc-500 font-mono text-[9.5px]">
        Blancs = 4¹ (NO) + 3×4⁰ (SE) = 7 / 16 = 43,75 %
      </text>
    </svg>
  </DiagramCard>
);

/* =====================================================================
 * SHEET 3 VISUALS : LES 4 ROTATIONS AVL (ROTG, ROTD, DROTG, DROTD) + FIBONACCI
 * ===================================================================== */
export const AvlSimpleRotationsSvg: React.FC = () => (
  <DiagramCard
    title="Schémas 1 & 2 — Rotations SIMPLES : ROTG(A) (+2 / +1 ou 0) et ROTD(A) (−2 / −1 ou 0)"
    subtitle="Les signes concordent (ou fils critique à 0 en suppression) : 2 pointeurs réaffectés en O(1), ordre T1 < A < T2 < B < T3 intact !"
    accent="text-blue-700 dark:text-blue-400"
  >
    <div className="grid gap-4 lg:grid-cols-2">
      {/* ROTG(A) */}
      <svg viewBox="0 0 340 168" className="w-full mx-auto">
        <text x="170" y="14" textAnchor="middle" className="fill-blue-700 dark:fill-blue-400 font-mono text-[11px] font-bold">
          ROTG(A) : bal(A)=+2, bal(B)∈&#123;0, +1&#125;
        </text>
        {/* Before */}
        <g stroke="currentColor" strokeWidth="1.6" className="text-zinc-400">
          <line x1="65" y1="42" x2="32" y2="84" />
          <line x1="65" y1="42" x2="105" y2="84" />
          <line x1="105" y1="84" x2="78" y2="128" />
          <line x1="105" y1="84" x2="132" y2="128" />
        </g>
        <circle cx="65" cy="42" r="13" className="fill-rose-600" />
        <text x="65" y="46" textAnchor="middle" className="fill-white font-mono text-xs font-bold">A</text>
        <circle cx="105" cy="84" r="13" className="fill-blue-600" />
        <text x="105" y="88" textAnchor="middle" className="fill-white font-mono text-xs font-bold">B</text>
        <text x="32" y="96" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 font-mono text-[11px] font-bold">T1</text>
        <text x="78" y="142" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 font-mono text-[11px] font-bold">T2</text>
        <text x="132" y="142" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 font-mono text-[11px] font-bold">T3</text>

        {/* Arrow */}
        <line x1="145" y1="84" x2="188" y2="84" stroke="#2563eb" strokeWidth="2.2" />
        <polygon points="188,79 199,84 188,89" fill="#2563eb" />
        <text x="171" y="75" textAnchor="middle" className="fill-blue-600 dark:fill-blue-400 font-mono text-[10px] font-bold">ROTG</text>

        {/* After */}
        <g stroke="currentColor" strokeWidth="1.6" className="text-zinc-400">
          <line x1="275" y1="42" x2="235" y2="84" />
          <line x1="275" y1="42" x2="310" y2="84" />
          <line x1="235" y1="84" x2="208" y2="128" />
          <line x1="235" y1="84" x2="262" y2="128" />
        </g>
        <circle cx="275" cy="42" r="13" className="fill-blue-600" />
        <text x="275" y="46" textAnchor="middle" className="fill-white font-mono text-xs font-bold">B</text>
        <circle cx="235" cy="84" r="13" className="fill-rose-600" />
        <text x="235" y="88" textAnchor="middle" className="fill-white font-mono text-xs font-bold">A</text>
        <text x="208" y="142" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 font-mono text-[11px] font-bold">T1</text>
        <text x="262" y="142" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 font-mono text-[11px] font-bold">T2</text>
        <text x="310" y="96" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 font-mono text-[11px] font-bold">T3</text>
        <text x="170" y="162" textAnchor="middle" className="fill-zinc-500 font-mono text-[9.5px]">
          T2 passe de B.gauche → A.droit · Ordre : T1 &lt; A &lt; T2 &lt; B &lt; T3
        </text>
      </svg>

      {/* ROTD(A) */}
      <svg viewBox="0 0 340 168" className="w-full mx-auto">
        <text x="170" y="14" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 font-mono text-[11px] font-bold">
          ROTD(A) : bal(A)=−2, bal(B)∈&#123;0, −1&#125;
        </text>
        {/* Before */}
        <g stroke="currentColor" strokeWidth="1.6" className="text-zinc-400">
          <line x1="105" y1="42" x2="65" y2="84" />
          <line x1="105" y1="42" x2="138" y2="84" />
          <line x1="65" y1="84" x2="38" y2="128" />
          <line x1="65" y1="84" x2="92" y2="128" />
        </g>
        <circle cx="105" cy="42" r="13" className="fill-rose-600" />
        <text x="105" y="46" textAnchor="middle" className="fill-white font-mono text-xs font-bold">A</text>
        <circle cx="65" cy="84" r="13" className="fill-emerald-600" />
        <text x="65" y="88" textAnchor="middle" className="fill-white font-mono text-xs font-bold">B</text>
        <text x="38" y="142" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 font-mono text-[11px] font-bold">T1</text>
        <text x="92" y="142" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 font-mono text-[11px] font-bold">T2</text>
        <text x="138" y="96" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 font-mono text-[11px] font-bold">T3</text>

        {/* Arrow */}
        <line x1="150" y1="84" x2="192" y2="84" stroke="#059669" strokeWidth="2.2" />
        <polygon points="192,79 203,84 192,89" fill="#059669" />
        <text x="175" y="75" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 font-mono text-[10px] font-bold">ROTD</text>

        {/* After */}
        <g stroke="currentColor" strokeWidth="1.6" className="text-zinc-400">
          <line x1="240" y1="42" x2="208" y2="84" />
          <line x1="240" y1="42" x2="280" y2="84" />
          <line x1="280" y1="84" x2="253" y2="128" />
          <line x1="280" y1="84" x2="307" y2="128" />
        </g>
        <circle cx="240" cy="42" r="13" className="fill-emerald-600" />
        <text x="240" y="46" textAnchor="middle" className="fill-white font-mono text-xs font-bold">B</text>
        <circle cx="280" cy="84" r="13" className="fill-rose-600" />
        <text x="280" y="88" textAnchor="middle" className="fill-white font-mono text-xs font-bold">A</text>
        <text x="208" y="96" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 font-mono text-[11px] font-bold">T1</text>
        <text x="253" y="142" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 font-mono text-[11px] font-bold">T2</text>
        <text x="307" y="142" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 font-mono text-[11px] font-bold">T3</text>
        <text x="170" y="162" textAnchor="middle" className="fill-zinc-500 font-mono text-[9.5px]">
          T2 passe de B.droit → A.gauche · Ordre : T1 &lt; B &lt; T2 &lt; A &lt; T3
        </text>
      </svg>
    </div>
  </DiagramCard>
);

export const AvlDrotdSvg: React.FC = () => (
  <DiagramCard
    title="Schéma 4 — Double Rotation Droite DROTD(A) = ROTG(B) puis ROTD(A) (−2 / +1)"
    subtitle="Symétrique exact de DROTG(A) : C (= B.droit) monte directement à la racine entre B (à gauche) et A (à droite) en O(1)."
    accent="text-indigo-700 dark:text-indigo-400"
  >
    <svg viewBox="0 0 640 190" className="w-full max-w-2xl mx-auto">
      <text x="135" y="16" textAnchor="middle" className="fill-zinc-500 text-[11px] font-bold">
        Avant DROTD(A) : bal(A)=−2, bal(B)=+1
      </text>
      <g stroke="currentColor" strokeWidth="1.6" className="text-zinc-400">
        <line x1="175" y1="42" x2="95" y2="82" />
        <line x1="175" y1="42" x2="215" y2="82" />
        <line x1="95" y1="82" x2="55" y2="122" />
        <line x1="95" y1="82" x2="135" y2="122" />
        <line x1="135" y1="122" x2="112" y2="162" />
        <line x1="135" y1="122" x2="158" y2="162" />
      </g>
      {[
        [175, 42, 'A', 'fill-rose-600'],
        [95, 82, 'B', 'fill-indigo-600'],
        [135, 122, 'C', 'fill-emerald-600'],
      ].map(([x, y, t, fill]) => (
        <g key={t as string}>
          <circle cx={x as number} cy={y as number} r="14" className={fill as string} />
          <text x={x as number} y={(y as number) + 4} textAnchor="middle" className="fill-white font-mono text-xs font-bold">{t as string}</text>
        </g>
      ))}
      {[
        [55, 128, 'T1'],
        [112, 168, 'T2'],
        [158, 168, 'T3'],
        [215, 88, 'T4'],
      ].map(([x, y, t]) => (
        <text key={t as string} x={x as number} y={y as number} textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 font-mono text-xs font-bold">{t as string}</text>
      ))}

      {/* Arrow */}
      <path d="M 265 95 L 345 95" stroke="#4f46e5" strokeWidth="2.5" />
      <polygon points="345,89 358,95 345,101" fill="#4f46e5" />
      <text x="310" y="84" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 font-mono text-[11px] font-bold">DROTD(A)</text>
      <text x="310" y="112" textAnchor="middle" className="fill-zinc-400 font-mono text-[10px]">O(1)</text>

      {/* After */}
      <text x="500" y="16" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold">
        Après : C racine (B à gauche, A à droite)
      </text>
      <g stroke="currentColor" strokeWidth="1.6" className="text-zinc-400">
        <line x1="500" y1="46" x2="435" y2="96" />
        <line x1="500" y1="46" x2="565" y2="96" />
        <line x1="435" y1="96" x2="405" y2="146" />
        <line x1="435" y1="96" x2="465" y2="146" />
        <line x1="565" y1="96" x2="535" y2="146" />
        <line x1="565" y1="96" x2="595" y2="146" />
      </g>
      {[
        [500, 46, 'C', 'fill-emerald-600'],
        [435, 96, 'B', 'fill-indigo-600'],
        [565, 96, 'A', 'fill-rose-600'],
      ].map(([x, y, t, fill]) => (
        <g key={t as string}>
          <circle cx={x as number} cy={y as number} r="14" className={fill as string} />
          <text x={x as number} y={(y as number) + 4} textAnchor="middle" className="fill-white font-mono text-xs font-bold">{t as string}</text>
        </g>
      ))}
      {[
        [405, 156, 'T1'],
        [465, 156, 'T2'],
        [535, 156, 'T3'],
        [595, 156, 'T4'],
      ].map(([x, y, t]) => (
        <text key={t as string} x={x as number} y={y as number} textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 font-mono text-xs font-bold">{t as string}</text>
      ))}
    </svg>
  </DiagramCard>
);

export const AvlFibonacciSvg: React.FC = () => (
  <DiagramCard
    title="Schéma — Arbres AVL minimaux (arbres de Fibonacci) S(0)=1, S(1)=2, S(2)=4, S(3)=7"
    subtitle="Pour atteindre la hauteur h avec le MINIMUM de nœuds : racine + un sous-arbre minimal de hauteur h−1 + un de hauteur h−2."
    accent="text-emerald-700 dark:text-emerald-400"
  >
    <svg viewBox="0 0 640 165" className="w-full max-w-2xl mx-auto">
      {/* h=0 */}
      <text x="55" y="18" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 font-mono text-[11px] font-bold">h=0 : S(0)=1</text>
      <circle cx="55" cy="52" r="10" className="fill-sky-600" />

      {/* h=1 */}
      <text x="165" y="18" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 font-mono text-[11px] font-bold">h=1 : S(1)=2</text>
      <line x1="165" y1="48" x2="142" y2="82" stroke="currentColor" strokeWidth="1.6" className="text-zinc-400" />
      <circle cx="165" cy="48" r="10" className="fill-sky-600" />
      <circle cx="142" cy="82" r="10" className="fill-emerald-600" />

      {/* h=2 */}
      <text x="315" y="18" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 font-mono text-[11px] font-bold">h=2 : S(2)=4</text>
      <g stroke="currentColor" strokeWidth="1.6" className="text-zinc-400">
        <line x1="315" y1="44" x2="280" y2="80" />
        <line x1="315" y1="44" x2="350" y2="80" />
        <line x1="280" y1="80" x2="260" y2="116" />
      </g>
      <circle cx="315" cy="44" r="10" className="fill-sky-600" />
      <circle cx="280" cy="80" r="10" className="fill-blue-600" />
      <circle cx="260" cy="116" r="10" className="fill-blue-600" />
      <circle cx="350" cy="80" r="10" className="fill-emerald-600" />
      <text x="275" y="142" textAnchor="middle" className="fill-blue-600 dark:fill-blue-400 font-mono text-[9.5px]">S(1)=2</text>
      <text x="350" y="106" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 font-mono text-[9.5px]">S(0)=1</text>

      {/* h=3 */}
      <text x="515" y="18" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 font-mono text-[11px] font-bold">h=3 : S(3)=4+2+1=7</text>
      <g stroke="currentColor" strokeWidth="1.6" className="text-zinc-400">
        <line x1="515" y1="40" x2="465" y2="74" />
        <line x1="515" y1="40" x2="568" y2="74" />
        <line x1="465" y1="74" x2="438" y2="110" />
        <line x1="465" y1="74" x2="492" y2="110" />
        <line x1="438" y1="110" x2="422" y2="144" />
        <line x1="568" y1="74" x2="548" y2="110" />
      </g>
      <circle cx="515" cy="40" r="10" className="fill-sky-600" />
      {/* Left S(2)=4 */}
      <circle cx="465" cy="74" r="9.5" className="fill-blue-600" />
      <circle cx="438" cy="110" r="9.5" className="fill-blue-600" />
      <circle cx="492" cy="110" r="9.5" className="fill-blue-600" />
      <circle cx="422" cy="144" r="9.5" className="fill-blue-600" />
      {/* Right S(1)=2 */}
      <circle cx="568" cy="74" r="9.5" className="fill-emerald-600" />
      <circle cx="548" cy="110" r="9.5" className="fill-emerald-600" />
      <text x="462" y="160" textAnchor="middle" className="fill-blue-600 dark:fill-blue-400 font-mono text-[9.5px] font-bold">S(2)=4</text>
      <text x="568" y="132" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 font-mono text-[9.5px] font-bold">S(1)=2</text>
    </svg>
  </DiagramCard>
);

/* =====================================================================
 * SHEET 4 VISUALS : Matrice vs Listes + DAG s.noir vs s.VoitRouge
 * ===================================================================== */
export const GraphRepSvg: React.FC = () => (
  <DiagramCard
    title="Schéma — Même graphe orienté : Matrice d’adjacence vs Listes d’adjacence"
    subtitle="Pour calculer le degré entrant d⁻(2) : lire 1 colonne en Matrice = Θ(n) vs parcourir TOUTES les listes = Θ(n + m)."
    accent="text-teal-700 dark:text-teal-400"
  >
    <svg viewBox="0 0 640 160" className="w-full max-w-2xl mx-auto">
      {/* Graph */}
      <text x="85" y="16" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 font-mono text-[11px] font-bold">Graphe G (n=3, m=3)</text>
      <defs>
        <marker id="arrTeal" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <polygon points="0 0, 7 3.5, 0 7" fill="#0d9488" />
        </marker>
      </defs>
      <line x1="56" y1="54" x2="112" y2="54" stroke="#0d9488" strokeWidth="1.8" markerEnd="url(#arrTeal)" />
      <line x1="48" y1="68" x2="78" y2="114" stroke="#0d9488" strokeWidth="1.8" markerEnd="url(#arrTeal)" />
      <line x1="94" y1="114" x2="122" y2="68" stroke="#0d9488" strokeWidth="1.8" markerEnd="url(#arrTeal)" />
      {[
        [42, 54, '1', 'fill-sky-600'],
        [128, 54, '2', 'fill-teal-600'],
        [85, 126, '3', 'fill-sky-600'],
      ].map(([x, y, t, f]) => (
        <g key={t as string}>
          <circle cx={x as number} cy={y as number} r="14" className={f as string} />
          <text x={x as number} y={(y as number) + 4} textAnchor="middle" className="fill-white font-mono text-xs font-bold">{t as string}</text>
        </g>
      ))}
      <text x="85" y="154" textAnchor="middle" className="fill-teal-700 dark:fill-teal-400 font-mono text-[10px] font-bold">d⁻(2) = 2 (arcs 1→2, 3→2)</text>

      {/* Matrix */}
      <text x="300" y="16" textAnchor="middle" className="fill-sky-700 dark:fill-sky-400 font-mono text-[11px] font-bold">Matrice M (colonne 2 → Θ(n))</text>
      <rect x="288" y="34" width="32" height="92" rx="4" className="fill-teal-500/15 stroke-teal-500" strokeWidth="1.4" />
      {['1', '2', '3'].map((lbl, idx) => (
        <g key={lbl}>
          <text x={268 + idx * 34} y="30" textAnchor="middle" className="fill-zinc-500 font-mono text-[10px] font-bold">{lbl}</text>
          <text x="240" y={54 + idx * 28} textAnchor="middle" className="fill-zinc-500 font-mono text-[10px] font-bold">{lbl}</text>
        </g>
      ))}
      {[
        [0, 1, 1],
        [0, 0, 0],
        [0, 1, 0],
      ].map((row, r) =>
        row.map((val, c) => (
          <text
            key={`${r}-${c}`}
            x={268 + c * 34}
            y={54 + r * 28}
            textAnchor="middle"
            className={`font-mono text-xs font-bold ${c === 1 && val === 1 ? 'fill-teal-700 dark:fill-teal-300' : 'fill-zinc-700 dark:fill-zinc-300'}`}
          >
            {val}
          </text>
        ))
      )}

      {/* Adj lists */}
      <text x="515" y="16" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-400 font-mono text-[11px] font-bold">Listes Adj (tout scanner → Θ(n+m))</text>
      {[
        ['1', ['2', '3']],
        ['2', ['∅']],
        ['3', ['2']],
      ].map(([src, dsts], idx) => (
        <g key={src as string}>
          <rect x="425" y={36 + idx * 34} width="28" height="24" rx="5" className="fill-zinc-200 dark:fill-zinc-800 stroke-zinc-400" />
          <text x="439" y={52 + idx * 34} textAnchor="middle" className="fill-zinc-900 dark:fill-white font-mono text-xs font-bold">{src as string}</text>
          <text x="466" y={52 + idx * 34} className="fill-zinc-400 font-mono text-xs">→</text>
          {(dsts as string[]).map((d, j) => (
            <g key={j}>
              <rect
                x={484 + j * 44}
                y={36 + idx * 34}
                width="34"
                height="24"
                rx="5"
                className={d === '2' ? 'fill-teal-600' : 'fill-white dark:fill-zinc-900 stroke-zinc-300 dark:stroke-zinc-700'}
              />
              <text
                x={501 + j * 44}
                y={52 + idx * 34}
                textAnchor="middle"
                className={`font-mono text-xs font-bold ${d === '2' ? 'fill-white' : 'fill-zinc-700 dark:fill-zinc-300'}`}
              >
                {d}
              </text>
            </g>
          ))}
        </g>
      ))}
    </svg>
  </DiagramCard>
);

export const DagNoirVsVoitRougeSvg: React.FC = () => (
  <DiagramCard
    title="Schéma — DAG : différence critique entre s.noir (longueur ≥ 0) et s.VoitRouge (longueur ≥ 1)"
    subtitle="Regardez le sommet C (rouge sans successeur rouge) : C.noir = Vrai (si C était noir), mais C.VoitRouge = Faux !"
    accent="text-rose-700 dark:text-rose-400"
  >
    <svg viewBox="0 0 640 135" className="w-full max-w-2xl mx-auto">
      <defs>
        <marker id="arrDark" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <polygon points="0 0, 7 3.5, 0 7" fill="#64748b" />
        </marker>
      </defs>
      <line x1="90" y1="54" x2="218" y2="54" stroke="#64748b" strokeWidth="1.8" markerEnd="url(#arrDark)" />
      <line x1="252" y1="54" x2="380" y2="54" stroke="#64748b" strokeWidth="1.8" markerEnd="url(#arrDark)" />
      <line x1="414" y1="54" x2="542" y2="54" stroke="#64748b" strokeWidth="1.8" markerEnd="url(#arrDark)" />
      {[
        { x: 74, k: 'A', fill: 'fill-zinc-400', noir: 'Vrai', vr: 'Vrai (via B→C)' },
        { x: 236, k: 'B', fill: 'fill-zinc-400', noir: 'Vrai', vr: 'Vrai (succ C rouge)' },
        { x: 398, k: 'C', fill: 'fill-rose-600', noir: 'Vrai (s inclus)', vr: 'FAUX (C exclu !)' },
        { x: 560, k: 'D', fill: 'fill-zinc-400', noir: 'Faux', vr: 'Faux' },
      ].map((n) => (
        <g key={n.k}>
          <circle cx={n.x} cy="54" r="16" className={n.fill} />
          <text x={n.x} y="58" textAnchor="middle" className="fill-white font-mono text-xs font-bold">{n.k}</text>
          <text x={n.x} y="92" textAnchor="middle" className="fill-sky-700 dark:fill-sky-400 font-mono text-[10px]">
            noir : {n.noir}
          </text>
          <text x={n.x} y="110" textAnchor="middle" className={`font-mono text-[10px] font-bold ${n.k === 'C' ? 'fill-rose-600 dark:fill-rose-400' : 'fill-emerald-700 dark:fill-emerald-400'}`}>
            VoitRouge : {n.vr}
          </text>
        </g>
      ))}
    </svg>
  </DiagramCard>
);

/* =====================================================================
 * SHEET 5 VISUALS : Arbre Huffman + Somme nœuds internes & Peigne Fibonacci
 * ===================================================================== */
export const HuffmanTreeSvg: React.FC = () => (
  <DiagramCard
    title="Schémas — Arbre de Huffman (coût = somme des nœuds internes) & Peigne de Fibonacci"
    subtitle="Gauche : blocs 00:25, 10:24, 01:1 ⇒ 25 + 50 = 75 bits · Droite : fréquences F(1)..F(5) = 1, 1, 2, 3, 5 ⇒ peigne de hauteur n−1."
    accent="text-indigo-700 dark:text-indigo-400"
  >
    <div className="grid gap-4 md:grid-cols-2">
      {/* Blocks tree */}
      <svg viewBox="0 0 300 185" className="w-full mx-auto">
        <text x="150" y="14" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-400 font-mono text-[11px] font-bold">
          Feuille 8 Ex. 3 : 25 + 50 = 75 bits
        </text>
        <g stroke="currentColor" strokeWidth="1.7" className="text-zinc-400">
          <line x1="150" y1="42" x2="80" y2="95" />
          <line x1="150" y1="42" x2="215" y2="95" />
          <line x1="215" y1="95" x2="170" y2="148" />
          <line x1="215" y1="95" x2="260" y2="148" />
        </g>
        {/* Branch bits */}
        <text x="106" y="66" className="fill-sky-600 font-mono text-xs font-bold">0</text>
        <text x="192" y="66" className="fill-rose-600 font-mono text-xs font-bold">1</text>
        <text x="184" y="122" className="fill-sky-600 font-mono text-xs font-bold">0</text>
        <text x="246" y="122" className="fill-rose-600 font-mono text-xs font-bold">1</text>

        {/* Internal nodes */}
        <circle cx="150" cy="42" r="16" className="fill-indigo-600" />
        <text x="150" y="46" textAnchor="middle" className="fill-white font-mono text-xs font-bold">50</text>
        <circle cx="215" cy="95" r="16" className="fill-indigo-600" />
        <text x="215" y="99" textAnchor="middle" className="fill-white font-mono text-xs font-bold">25</text>

        {/* Leaves */}
        {[
          [80, 95, '00 (25)', 'code 0'],
          [170, 148, '01 (1)', 'code 10'],
          [260, 148, '10 (24)', 'code 11'],
        ].map(([x, y, lbl, code]) => (
          <g key={lbl as string}>
            <rect x={(x as number) - 34} y={(y as number) - 13} width="68" height="24" rx="6" className="fill-white dark:fill-zinc-900 stroke-emerald-500" strokeWidth="1.6" />
            <text x={x as number} y={(y as number) + 3} textAnchor="middle" className="fill-zinc-900 dark:fill-white font-mono text-[10px] font-bold">{lbl as string}</text>
            <text x={x as number} y={(y as number) + 23} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 font-mono text-[9.5px] font-bold">{code as string}</text>
          </g>
        ))}
      </svg>

      {/* Fibonacci comb */}
      <svg viewBox="0 0 300 185" className="w-full mx-auto">
        <text x="150" y="14" textAnchor="middle" className="fill-rose-700 dark:fill-rose-400 font-mono text-[11px] font-bold">
          Fibonacci (1, 1, 2, 3, 5) ⇒ Peigne h = n − 1
        </text>
        <g stroke="currentColor" strokeWidth="1.6" className="text-zinc-400">
          <line x1="175" y1="36" x2="125" y2="68" />
          <line x1="175" y1="36" x2="235" y2="68" />
          <line x1="125" y1="68" x2="85" y2="100" />
          <line x1="125" y1="68" x2="175" y2="100" />
          <line x1="85" y1="100" x2="55" y2="132" />
          <line x1="85" y1="100" x2="125" y2="132" />
          <line x1="55" y1="132" x2="32" y2="164" />
          <line x1="55" y1="132" x2="82" y2="164" />
        </g>
        {/* Internals */}
        {[
          [175, 36, '12'],
          [125, 68, '7'],
          [85, 100, '4'],
          [55, 132, '2'],
        ].map(([x, y, w]) => (
          <g key={w as string}>
            <circle cx={x as number} cy={y as number} r="12" className="fill-indigo-600" />
            <text x={x as number} y={(y as number) + 4} textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">{w as string}</text>
          </g>
        ))}
        {/* Leaves */}
        {[
          [235, 68, '5'],
          [175, 100, '3'],
          [125, 132, '2'],
          [82, 164, '1'],
          [32, 164, '1'],
        ].map(([x, y, w], idx) => (
          <g key={idx}>
            <rect x={(x as number) - 13} y={(y as number) - 11} width="26" height="22" rx="5" className="fill-white dark:fill-zinc-900 stroke-rose-500" strokeWidth="1.5" />
            <text x={x as number} y={(y as number) + 4} textAnchor="middle" className="fill-zinc-900 dark:fill-white font-mono text-[10px] font-bold">{w as string}</text>
          </g>
        ))}
      </svg>
    </div>
  </DiagramCard>
);

/* =====================================================================
 * SHEET 6 VISUALS : Explosion 2^n vs Mémoïsation O(n²) + Reconstruction suiv[]
 * ===================================================================== */
export const PlsscMemoVsNaiveSvg: React.FC = () => (
  <DiagramCard
    title="Schéma — Pourquoi PLSSC naïf explose en Θ(2ⁿ) vs Mémoïsation en O(n²)"
    subtitle="Sur S = [1, 4, 6, 9] : L(3) et L(4) sont recalculés exponentiellement sans cache, mais calculés 1 SEULE fois avec L[]."
    accent="text-emerald-700 dark:text-emerald-400"
  >
    <svg viewBox="0 0 640 165" className="w-full max-w-2xl mx-auto">
      {/* Naive tree */}
      <text x="165" y="16" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-mono text-[11px] font-bold">
        Sans mémoire : 2³ = 8 appels (doublons en rouge !)
      </text>
      <g stroke="currentColor" strokeWidth="1.5" className="text-zinc-400">
        <line x1="165" y1="40" x2="75" y2="82" />
        <line x1="165" y1="40" x2="175" y2="82" />
        <line x1="165" y1="40" x2="265" y2="82" />
        <line x1="75" y1="82" x2="45" y2="128" />
        <line x1="75" y1="82" x2="110" y2="128" />
        <line x1="45" y1="128" x2="45" y2="155" />
        <line x1="175" y1="82" x2="175" y2="128" />
      </g>
      {[
        [165, 40, 'L(1)', 'fill-sky-600'],
        [75, 82, 'L(2)', 'fill-sky-600'],
        [175, 82, 'L(3)', 'fill-rose-600'],
        [265, 82, 'L(4)', 'fill-rose-600'],
        [45, 128, 'L(3)', 'fill-sky-600'],
        [110, 128, 'L(4)', 'fill-rose-600'],
        [175, 128, 'L(4)', 'fill-rose-600'],
      ].map(([x, y, t, fill], i) => (
        <g key={i}>
          <rect x={(x as number) - 20} y={(y as number) - 11} width="40" height="22" rx="6" className={fill as string} />
          <text x={x as number} y={(y as number) + 4} textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">{t as string}</text>
        </g>
      ))}
      <text x="45" y="162" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 font-mono text-[9.5px] font-bold">→ L(4)</text>

      {/* Divider */}
      <line x1="330" y1="14" x2="330" y2="160" stroke="currentColor" strokeDasharray="4 4" className="text-zinc-300 dark:text-zinc-700" />

      {/* Memoized table + suiv arrows */}
      <text x="485" y="16" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 font-mono text-[11px] font-bold">
        Avec cache L[] &amp; suiv[] : 1 seul calcul / indice
      </text>
      <text x="368" y="64" className="fill-zinc-500 font-mono text-[10px] font-bold">S[i]</text>
      <text x="368" y="96" className="fill-emerald-700 dark:fill-emerald-400 font-mono text-[10px] font-bold">L[i]</text>
      <text x="355" y="128" className="fill-sky-700 dark:fill-sky-400 font-mono text-[10px] font-bold">suiv[i]</text>
      {[
        { i: 1, s: 10, l: 1, sv: 'NIL', best: false },
        { i: 2, s: 4, l: 4, sv: '3', best: true },
        { i: 3, s: 6, l: 3, sv: '5', best: true },
        { i: 4, s: 3, l: 3, sv: '5', best: false },
        { i: 5, s: 7, l: 2, sv: '6', best: true },
        { i: 6, s: 8, l: 1, sv: 'NIL', best: true },
      ].map((c, idx) => {
        const x = 405 + idx * 38;
        return (
          <g key={c.i}>
            <text x={x + 16} y="42" textAnchor="middle" className="fill-zinc-400 font-mono text-[9.5px]">i={c.i}</text>
            <rect x={x} y="48" width="32" height="24" rx="4" className={c.best ? 'fill-emerald-600/15 stroke-emerald-600' : 'fill-white dark:fill-zinc-900 stroke-zinc-300 dark:stroke-zinc-700'} />
            <text x={x + 16} y="64" textAnchor="middle" className="fill-zinc-900 dark:fill-white font-mono text-[11px] font-bold">{c.s}</text>
            <rect x={x} y="80" width="32" height="24" rx="4" className={c.i === 2 ? 'fill-emerald-600' : 'fill-zinc-100 dark:fill-zinc-800 stroke-zinc-300 dark:stroke-zinc-700'} />
            <text x={x + 16} y="96" textAnchor="middle" className={`font-mono text-[11px] font-bold ${c.i === 2 ? 'fill-white' : 'fill-zinc-800 dark:fill-zinc-200'}`}>{c.l}</text>
            <rect x={x} y="112" width="32" height="24" rx="4" className="fill-sky-500/10 stroke-sky-500/40" />
            <text x={x + 16} y="128" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 font-mono text-[10px] font-bold">{c.sv}</text>
          </g>
        );
      })}
      <text x="485" y="156" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 font-mono text-[10px] font-bold">
        Départ max L[2]=4 → suiv : 2 → 3 → 5 → 6 ⇒ [4, 6, 7, 8] !
      </text>
    </svg>
  </DiagramCard>
);
