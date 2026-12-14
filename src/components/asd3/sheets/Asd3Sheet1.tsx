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

export const Asd3Sheet1: React.FC<{ cloze: boolean; onOpenCalc?: () => void }> = ({
  cloze,
  onOpenCalc,
}) => (
  <div className="space-y-8">
    {/* 01 - Structures & Tableau des complexités */}
    <SectionHeading
      id="a1-structures"
      num="01"
      title="Complexités des structures de base & Recherche dichotomique"
      subtitle="Feuille 1 Ex 1 & Ex 3 — Tableau de référence au pire cas et preuve O(log n)"
    />

    <SheetTable
      headers={['Structure', 'Tester vide', 'Ajouter / Enlever', 'Chercher un élém.', 'Calcul Min / Max']}
      monoCols={[1, 2, 3, 4]}
      rows={[
        ['Tableau non trié', 'O(1)', 'O(1)* / O(n)', 'O(n)', 'O(n)'],
        [
          'Tableau trié',
          'O(1)',
          <Cloze key="tt1" active={cloze}>O(n) (décalages)</Cloze>,
          <Cloze key="tt2" active={cloze}>O(log n) (dicho.)</Cloze>,
          <Cloze key="tt3" active={cloze}>O(1) (T[1], T[n])</Cloze>,
        ],
        ['Liste chaînée', 'O(1)', 'O(1)* (tête)', 'O(n)', 'O(n)'],
        [
          'Table de hachage (taille B)',
          <Cloze key="h1" active={cloze}>O(B)</Cloze>,
          'O(1) moy.',
          'O(1) moy.',
          <Cloze key="h2" active={cloze}>O(n) (non ordonnée !)</Cloze>,
        ],
        [
          'Objectif (Arbre équilibré AVL)',
          'O(1)',
          'O(log n)',
          'O(log n)',
          'O(log n)',
        ],
      ]}
    />
    <p className="text-xs text-slate-500">
      * Sans test d’appartenance préalable. Les logarithmes sont toujours en base 2 (<MathFormula tex="\log_2 n" />).
    </p>

    <div className="grid gap-3 md:grid-cols-2">
      <FormulaCard
        title="Récurrence de la recherche dichotomique"
        tex="C(n) \le C\!\left(\lfloor n/2 \rfloor\right) + 1, \quad C(1)=1 \;\implies\; C(n) \le \lfloor \log_2 n \rfloor + 1 = O(\log n)"
        cloze={cloze}
        accent="text-sky-700 dark:text-sky-400"
        note="Chaque comparaison élimine au moins la moitié des éléments restants."
      />
      <FormulaCard
        title="Borne inférieure du tri par comparaisons"
        tex="h \ge \lceil \log_2(n!) \rceil = \Omega(n \log_2 n)"
        cloze={cloze}
        accent="text-indigo-700 dark:text-indigo-400"
        note="Un arbre de décision binaire doit distinguer n! permutations ⇒ tout tri par comparaisons est au mieux en Ω(n log n)."
      />
    </div>

    {/* 02 - Tri par dénombrement */}
    <SectionHeading
      id="a1-denombrement"
      num="02"
      title="Tri par dénombrement : 3 algorithmes vs Ω(n log n)"
      subtitle="Feuille 1 Ex 2 — Trier T[1..n] d'entiers dans [1..max] sans comparaisons"
    />

    <SheetTable
      headers={['Variante (F1 Ex 2)', 'Principe', 'Temps (pire cas)', 'Espace aux.']}
      monoCols={[2, 3]}
      rows={[
        [
          'Algo 1 (Itératif naïf)',
          'Pour chaque v = 1..max, parcourir tout T pour compter nb[v], puis remplir T.',
          <Cloze key="d1" active={cloze}>Θ(n · max)</Cloze>,
          'Θ(max)',
        ],
        [
          'Algo 2 (Récursif + tab A)',
          'Compter les v, écrire v dans A, recopier les > v dans A, recopier A→T, vider A, récurser.',
          <Cloze key="d2" active={cloze}>Θ(n · max)</Cloze>,
          'Θ(n + max)',
        ],
        [
          'Algo 3 (Itératif optimal)',
          'Un SEUL parcours de T incrémentant C[T[i]], puis remplissage de T depuis C[1..max].',
          <Cloze key="d3" active={cloze}>Θ(n + max)</Cloze>,
          'Θ(max)',
        ],
      ]}
    />

    <Callout type="exam" title="Question classique d'examen : pourquoi Algo 3 bat-il Ω(n log n) ?">
      <p>
        Lorsque <code>max = O(n)</code>, l’Algo 3 tourne en temps linéaire <strong>Θ(n)</strong>, ce qui est
        asymptotiquement meilleur que <MathFormula tex="\Omega(n \log n)" />. Il n’y a aucune contradiction car{' '}
        <Cloze active={cloze}>
          <strong>le tri par dénombrement n’est PAS un tri par comparaisons</strong> : il exploite l’hypothèse que les
          clés sont des entiers dans <code>[1..max]</code> pour indexer directement le tableau <code>C</code> !
        </Cloze>{' '}
        En revanche, si <code>max ≫ n log n</code> (ex. <code>max = n²</code>), il devient moins bon qu’un tri fusion.
      </p>
    </Callout>

    {/* 03 - Arbres binaires & Parcours */}
    <SectionHeading
      id="a1-arbres"
      num="03"
      title="Arbres binaires, Parcours (récursifs & itératif) et Calculs en 1 passe"
      subtitle="Feuille 2 Ex 1 à Ex 4 — Préfixe, Symétrique, Suffixe, Hauteurs & Pile LIFO"
    />

    <div className="grid gap-3 md:grid-cols-2">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
          Figure 1 (Feuille 2) — Expression ((c*(a+b))−(a−d))
        </p>
        <svg viewBox="0 0 320 185" className="w-full max-w-xs mx-auto">
          {/* Edges */}
          <g stroke="currentColor" strokeWidth="1.8" className="text-slate-400 dark:text-slate-600">
            <line x1="160" y1="24" x2="95" y2="68" />
            <line x1="160" y1="24" x2="235" y2="68" />
            <line x1="95" y1="68" x2="50" y2="115" />
            <line x1="95" y1="68" x2="135" y2="115" />
            <line x1="135" y1="115" x2="105" y2="160" />
            <line x1="135" y1="115" x2="165" y2="160" />
            <line x1="235" y1="68" x2="205" y2="115" />
            <line x1="235" y1="68" x2="265" y2="115" />
          </g>
          {/* Nodes */}
          {[
            [160, 24, '−', true],
            [95, 68, '*', true],
            [235, 68, '−', true],
            [50, 115, 'c', false],
            [135, 115, '+', true],
            [105, 160, 'a', false],
            [165, 160, 'b', false],
            [205, 115, 'a', false],
            [265, 115, 'd', false],
          ].map(([cx, cy, label, op], idx) => (
            <g key={idx}>
              <circle
                cx={cx as number}
                cy={cy as number}
                r="14"
                className={
                  op
                    ? 'fill-sky-600 stroke-sky-700'
                    : 'fill-white dark:fill-slate-900 stroke-sky-500'
                }
                strokeWidth="2"
              />
              <text
                x={cx as number}
                y={(cy as number) + 4}
                textAnchor="middle"
                className={`font-mono text-xs font-bold ${
                  op ? 'fill-white' : 'fill-slate-800 dark:fill-slate-100'
                }`}
              >
                {label as string}
              </text>
            </g>
          ))}
        </svg>
        <div className="text-xs space-y-1 font-mono text-slate-700 dark:text-slate-300">
          <p><strong>Préfixe :</strong> <Cloze active={cloze}>− * c + a b − a d</Cloze></p>
          <p><strong>Symétrique :</strong> c * a + b − a − d</p>
          <p><strong>Suffixe :</strong> c a b + * a d − −</p>
        </div>
      </div>

      <Callout type="method" title="Le réflexe ASD 3 : calculer en UN SEUL parcours suffixe Θ(n)">
        <p>
          Comme souligné en Feuille 2 Ex 3, <strong>ne jamais</strong> appeler une fonction <code>Hauteur(B)</code> dans
          chaque nœud (ce qui donne <MathFormula tex="O(n^2)" />) ! À la place, faire un{' '}
          <strong>unique parcours suffixe (post-ordre)</strong> :
        </p>
        <ul className="list-disc pl-4 space-y-1">
          <li>
            Convention : <strong>hauteur(VIDE) = −1</strong>, <strong>hauteur(feuille) = 0</strong>.
          </li>
          <li>
            On descend dans <code>G</code> et <code>D</code>, puis on calcule en <strong>O(1)</strong> la hauteur{' '}
            <code>1 + max(hG, hD)</code> et le booléen (<code>Sympa</code>, <code>estPlein</code>, <code>estAVL</code>,{' '}
            <code>nonDiscriminatoire</code>) qu’on remonte à la racine !
          </li>
        </ul>
      </Callout>
    </div>

    <WorkedExample
      tag="Feuille 2 Ex 3 & Ex 4"
      title="Hauteurs + Sympa en 1 passe & Parcours préfixe itératif"
      prompt={
        <p>
          1) Écrire <code>HauteursSympa(A)</code> calculant <code>B.hauteur</code> et retournant <code>Sympa</code>{' '}
          (<MathFormula tex="\forall B,\; h(G(B)) \le h(D(B))" />) en un seul parcours. 2) Écrire le parcours préfixe
          itératif pour un arbre d’arité arbitraire.
        </p>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <CodeBlock
          label="Post-ordre Θ(n) — Hauteurs + Sympa"
          langColor="text-sky-200"
          code={`Fonction HauteursSympa(A) -> booléen
  Si A = VIDE alors
    retourner Vrai
  sG ← HauteursSympa(A.gauche)
  sD ← HauteursSympa(A.droit)
  hG ← si A.gauche=VIDE alors -1 sinon A.gauche.hauteur
  hD ← si A.droit=VIDE  alors -1 sinon A.droit.hauteur
  A.hauteur ← 1 + max(hG, hD)
  retourner sG ET sD ET (hG <= hD)`}
        />
        <CodeBlock
          label="Préfixe itératif (Pile LIFO) — Θ(n)"
          langColor="text-cyan-200"
          code={`Procédure PrefixeIteratif(A)
  Si A = VIDE alors retourner
  P ← PileVide() ; Empiler(P, A)
  Tant que NON EstVide(P) faire
    u ← Dépiler(P)
    Traiter(u)
    Pour i de nbFils(u) à 1 pas -1 faire
      Empiler(P, u.fils[i])   // DROITE -> GAUCHE !`}
        />
      </div>
    </WorkedExample>

    <MiniExercise
      title="Dichotomie & Complexité d’un parcours"
      onOpenCalc={onOpenCalc}
      prompt={
        <p>
          1) Combien de comparaisons au maximum effectue une recherche dichotomique sur un tableau trié de{' '}
          <code>n = 1024</code> éléments (<MathFormula tex="C(n) \le \lfloor \log_2 n \rfloor + 1" />) ?<br />
          2) Quelle est la complexité d’un parcours préfixe d’un arbre à <code>n</code> nœuds si l’action dans chaque
          nœud compte jusqu’à 64 ? Et si elle compte jusqu’à <code>n</code> ?
        </p>
      }
      solution={
        <div className="space-y-1.5">
          <p>
            1) <MathFormula tex="\log_2(1024) = 10" /> ⇒ au plus <strong>11 comparaisons</strong> !
          </p>
          <p>
            2) Compter jusqu’à 64 = O(1) par nœud ⇒ <strong>Θ(n)</strong>. Compter jusqu’à n = Θ(n) par nœud ⇒{' '}
            <strong>Θ(n²)</strong>.
          </p>
        </div>
      }
    />
  </div>
);
