import React from 'react';
import {
  Callout,
  CodeBlock,
  FormulaCard,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { Cloze } from '../../Cloze';
import { MathFormula } from '../../MathText';

export const Asd3Sheet3: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 01 - Définition & Tableau des 4 rotations */}
    <SectionHeading
      id="a3-rotations"
      num="01"
      title="Arbres AVL : Convention de balance & Tableau des 4 rotations"
      subtitle="Feuille 4 & Feuille 10 Ex 5 & Ex 7 — Convention bal(X) = h(D) − h(G), feuille = hauteur 0, vide = −1"
    />

    <Callout type="method" title="Mémo infaillible des 4 rotations AVL (bal = h(D) − h(G))">
      <SheetTable
        headers={['Déséquilibre racine A', 'Balance du fils critique', 'Rotation à effectuer', 'Remarque']}
        monoCols={[0, 1, 2]}
        rows={[
          [
            'bal(A) = +2 (penche à droite)',
            'bal(A.droit) ∈ {0, +1}',
            <Cloze key="r1" active={cloze}>ROTG(A)</Cloze>,
            'Même signe (ou 0 en suppression) ⇒ simple !',
          ],
          [
            'bal(A) = +2 (penche à droite)',
            'bal(A.droit) = −1',
            <Cloze key="r2" active={cloze}>DROTG(A) = ROTD(A.droit) puis ROTG(A)</Cloze>,
            'Signes opposés (coude D–G) ⇒ double !',
          ],
          [
            'bal(A) = −2 (penche à gauche)',
            'bal(A.gauche) ∈ {0, −1}',
            <Cloze key="r3" active={cloze}>ROTD(A)</Cloze>,
            'Même signe (ou 0 en suppression) ⇒ simple !',
          ],
          [
            'bal(A) = −2 (penche à gauche)',
            'bal(A.gauche) = +1',
            <Cloze key="r4" active={cloze}>DROTD(A) = ROTG(A.gauche) puis ROTD(A)</Cloze>,
            'Signes opposés (coude G–D) ⇒ double !',
          ],
        ]}
      />
    </Callout>

    {/* SVG Diagram of DROTG(A) */}
    <div className="rounded-2xl border border-blue-200/80 dark:border-slate-800 bg-blue-50/40 dark:bg-slate-950/50 p-4 space-y-2">
      <p className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
        Schéma de la Double Rotation Gauche DROTG(A) en O(1) (Feuille 10 Ex 7)
      </p>
      <svg viewBox="0 0 640 190" className="w-full max-w-2xl mx-auto">
        {/* Before: A -> (T1, B -> (C -> (T2, T3), T4)) */}
        <text x="125" y="16" textAnchor="middle" className="fill-slate-500 text-[11px] font-bold">
          Avant DROTG(A) : bal(A)=+2, bal(B)=−1
        </text>
        <g stroke="currentColor" strokeWidth="1.6" className="text-slate-400">
          <line x1="95" y1="42" x2="55" y2="82" />
          <line x1="95" y1="42" x2="175" y2="82" />
          <line x1="175" y1="82" x2="135" y2="122" />
          <line x1="175" y1="82" x2="215" y2="122" />
          <line x1="135" y1="122" x2="112" y2="162" />
          <line x1="135" y1="122" x2="158" y2="162" />
        </g>
        {[
          [95, 42, 'A', 'fill-rose-600'],
          [175, 82, 'B', 'fill-blue-600'],
          [135, 122, 'C', 'fill-emerald-600'],
        ].map(([x, y, t, fill]) => (
          <g key={t as string}>
            <circle cx={x as number} cy={y as number} r="14" className={fill as string} />
            <text x={x as number} y={(y as number) + 4} textAnchor="middle" className="fill-white font-mono text-xs font-bold">
              {t as string}
            </text>
          </g>
        ))}
        {[
          [55, 88, 'T1'],
          [112, 168, 'T2'],
          [158, 168, 'T3'],
          [215, 128, 'T4'],
        ].map(([x, y, t]) => (
          <text key={t as string} x={x as number} y={y as number} textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-mono text-xs font-bold">
            {t as string}
          </text>
        ))}

        {/* Arrow */}
        <path d="M 265 95 L 345 95" stroke="#2563eb" strokeWidth="2.5" markerEnd="none" />
        <polygon points="345,89 358,95 345,101" fill="#2563eb" />
        <text x="310" y="84" textAnchor="middle" className="fill-blue-600 dark:fill-blue-400 font-mono text-[11px] font-bold">
          DROTG(A)
        </text>
        <text x="310" y="112" textAnchor="middle" className="fill-slate-400 font-mono text-[10px]">
          O(1)
        </text>

        {/* After: C -> (A -> (T1, T2), B -> (T3, T4)) */}
        <text x="500" y="16" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold">
          Après : C racine, hauteurs A &amp; B puis C
        </text>
        <g stroke="currentColor" strokeWidth="1.6" className="text-slate-400">
          <line x1="500" y1="46" x2="435" y2="96" />
          <line x1="500" y1="46" x2="565" y2="96" />
          <line x1="435" y1="96" x2="405" y2="146" />
          <line x1="435" y1="96" x2="465" y2="146" />
          <line x1="565" y1="96" x2="535" y2="146" />
          <line x1="565" y1="96" x2="595" y2="146" />
        </g>
        {[
          [500, 46, 'C', 'fill-emerald-600'],
          [435, 96, 'A', 'fill-rose-600'],
          [565, 96, 'B', 'fill-blue-600'],
        ].map(([x, y, t, fill]) => (
          <g key={t as string}>
            <circle cx={x as number} cy={y as number} r="14" className={fill as string} />
            <text x={x as number} y={(y as number) + 4} textAnchor="middle" className="fill-white font-mono text-xs font-bold">
              {t as string}
            </text>
          </g>
        ))}
        {[
          [405, 156, 'T1'],
          [465, 156, 'T2'],
          [535, 156, 'T3'],
          [595, 156, 'T4'],
        ].map(([x, y, t]) => (
          <text key={t as string} x={x as number} y={y as number} textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-mono text-xs font-bold">
            {t as string}
          </text>
        ))}
      </svg>
    </div>

    <WorkedExample
      tag="Feuille 10 Ex 7"
      title="Implémentation exacte de DROTG(A) en O(1) avec X.hauteur et X.bal"
      prompt={
        <p>
          Écrire <code>DROTG(A)</code> effectuant la double rotation gauche, mettant à jour les hauteurs puis les
          balances <em>en utilisant les hauteurs</em>, le tout en temps constant O(1).
        </p>
      }
    >
      <CodeBlock
        label="DROTG(A) — Temps strictement O(1)"
        langColor="text-sky-200"
        code={`Fonction H(X) -> entier
  Si X = VIDE alors retourner -1 sinon retourner X.hauteur

Fonction DROTG(A) -> Noeud
  B ← A.droit
  C ← B.gauche
  // 1. Rotation (4 réaffectations de pointeurs)
  A.droit  ← C.gauche
  B.gauche ← C.droit
  C.gauche ← A
  C.droit  ← B
  // 2. Mise à jour des hauteurs (A et B D'ABORD, puis C !)
  A.hauteur ← 1 + max(H(A.gauche), H(A.droit))
  B.hauteur ← 1 + max(H(B.gauche), H(B.droit))
  C.hauteur ← 1 + max(A.hauteur,   B.hauteur)
  // 3. Mise à jour des balances à partir des hauteurs
  A.bal ← H(A.droit) - H(A.gauche)
  B.bal ← H(B.droit) - H(B.gauche)
  C.bal ← B.hauteur  - A.hauteur
  retourner C`}
      />
    </WorkedExample>

    {/* 02 - Complexités & Construction O(n) & Preuve h < 2 log2 n */}
    <SectionHeading
      id="a3-preuves"
      num="02"
      title="Preuve de hauteur h < 2 log₂ n, Test AVL & Construction Θ(n)"
      subtitle="Feuille 4 Ex 2, Ex 3, Ex 4 & Ex 5 — Tous les résultats théoriques d'examen"
    />

    <div className="grid gap-3 md:grid-cols-2">
      <FormulaCard
        title="Nombre minimal de sommets S(h) (Feuille 4 Ex 5)"
        tex="S(0)=1,\; S(1)=2,\; S(h) = S(h-1) + S(h-2) + 1"
        cloze={cloze}
        accent="text-blue-700 dark:text-blue-400"
        note="S(2)=4, S(3)=7, S(4)=12, S(5)=20... C'est F(h+3) − 1 !"
      />
      <FormulaCard
        title="Borne logarithmique immédiate"
        tex="S(h) > 2 S(h-2) > 2^{h/2} \;\implies\; n \ge S(h) > 2^{h/2} \;\implies\; h < 2\log_2 n"
        cloze={cloze}
        accent="text-emerald-700 dark:text-emerald-400"
        note="Borne exacte avec φ = (1+√5)/2 : h < 1,44 log₂(n+2)."
      />
    </div>

    <Callout type="trap" title="3 pièges classiques sur les AVL en examen">
      <ul className="list-disc pl-4 space-y-1">
        <li>
          <strong>Test <code>EstAVL(A)</code> (F4 Ex 2) :</strong> il faut vérifier <strong>à la fois</strong> l’ordre{' '}
          <strong>ABR global</strong> (bornes ou min/max) ET <code>|hD − hG| ≤ 1</code> en un seul parcours Θ(n) !
        </li>
        <li>
          <strong><code>ROTGbruteforce</code> (F4 Ex 3) :</strong> recalculer les hauteurs par <code>Hauteur()</code>{' '}
          coûte <strong>O(n)</strong> et dégrade l’ajout AVL de O(log n) à <strong>O(n)</strong> !
        </li>
        <li>
          <strong>Insertion vs Suppression :</strong> au plus <strong>1 rotation</strong> à l’insertion, mais jusqu’à{' '}
          <strong>O(log n) rotations</strong> en cascade à la suppression (F10 Ex 5 Q3) !
        </li>
      </ul>
    </Callout>

    <MiniExercise
      title="Construire un AVL en Θ(n) depuis un tableau trié (F4 Ex 4)"
      prompt={
        <p>
          Donner l’algorithme qui construit un AVL contenant toutes les valeurs d’un tableau trié <code>S[1..n]</code>{' '}
          sans insertion ni rotation, et justifier sa complexité.
        </p>
      }
      solution={
        <div className="space-y-2">
          <CodeBlock
            langColor="text-emerald-200"
            code={`Fonction ConstruireAVL(S, g, d) -> Noeud
  Si g > d alors retourner VIDE
  m ← (g + d) div 2
  G ← ConstruireAVL(S, g, m - 1)
  D ← ConstruireAVL(S, m + 1, d)
  retourner NouveauNoeud(S[m], G, D)
// Appel initial : ConstruireAVL(S, 1, n)`}
          />
          <p>
            À chaque niveau, les sous-tableaux gauche et droit diffèrent d’au plus 1 élément ⇒ leurs hauteurs diffèrent
            d’au plus 1 (AVL garanti) et l’ordre trié garantit l’ABR. Chaque case crée exactement 1 nœud en O(1) ⇒{' '}
            <strong>Θ(n)</strong> !
          </p>
        </div>
      }
    />
  </div>
);
