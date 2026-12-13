import React from 'react';
import { MathFormula } from '../MathText';
import { Cloze } from '../Cloze';
import {
  Callout,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from './SheetPrimitives';

export const SheetM3: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
    {/* 01 - Algèbre de Boole */}
    <SectionHeading
      id="m3-boole"
      num="01"
      title="Lois d’algèbre de Boole & simplifications algébriques"
      subtitle="L'absorption et De Morgan reviennent dans presque tous les exercices de logique et d'automates."
    />

    <SheetTable
      headers={['Loi', 'Forme OU (+)', 'Forme ET (·)']}
      rows={[
        ['Élément neutre / absorbant', <MathFormula key="n1" tex="A + 0 = A \quad ; \quad A + 1 = 1" />, <MathFormula key="n2" tex="A \cdot 1 = A \quad ; \quad A \cdot 0 = 0" />],
        ['Idempotence & Complément', <MathFormula key="c1" tex="A + A = A \quad ; \quad A + \overline{A} = 1" />, <MathFormula key="c2" tex="A \cdot A = A \quad ; \quad A \cdot \overline{A} = 0" />],
        ['Absorption 1', <Cloze key="a1" active={cloze}><MathFormula tex="A + A \cdot B = A" /></Cloze>, <Cloze key="a2" active={cloze}><MathFormula tex="A \cdot (A + B) = A" /></Cloze>],
        ['Absorption 2 (très utile !)', <Cloze key="b1" active={cloze}><MathFormula tex="A + \overline{A} \cdot B = A + B" /></Cloze>, <Cloze key="b2" active={cloze}><MathFormula tex="A \cdot (\overline{A} + B) = A \cdot B" /></Cloze>],
        ['Lois de De Morgan', <Cloze key="m1" active={cloze}><MathFormula tex="\overline{A + B} = \overline{A} \cdot \overline{B}" /></Cloze>, <Cloze key="m2" active={cloze}><MathFormula tex="\overline{A \cdot B} = \overline{A} + \overline{B}" /></Cloze>],
      ]}
    />

    <WorkedExample
      tag="Exemple 1 · Simplifications"
      title="Simplifier 3 expressions booléennes algébriquement"
      prompt={
        <p>
          À l’aide des lois de Boole (factorisation, absorption, De Morgan), simplifier au maximum :{' '}
          1) <MathFormula tex="F_1 = A\cdot B + A\cdot \overline{B}" /> ·{' '}
          2) <MathFormula tex="F_2 = A + \overline{A}\cdot B + A\cdot C" /> ·{' '}
          3) <MathFormula tex="F_3 = \overline{A\cdot(B + \overline{C})}" />.
        </p>
      }
    >
      <ul className="space-y-2">
        <li>
          1. <MathFormula tex="F_1 = A\cdot B + A\cdot \overline{B} = A\cdot(B + \overline{B}) = A\cdot 1 = \mathbf{A}" /> <em>(factorisation + complément)</em>.
        </li>
        <li>
          2. <MathFormula tex="F_2 = A + \overline{A}\cdot B + A\cdot C = (A + A\cdot C) + \overline{A}\cdot B = A + \overline{A}\cdot B = \mathbf{A + B}" /> <em>(absorption 1 puis absorption 2)</em>.
        </li>
        <li>
          3. <MathFormula tex="F_3 = \overline{A\cdot(B + \overline{C})} = \overline{A} + \overline{B + \overline{C}} = \mathbf{\overline{A} + \overline{B}\cdot C}" /> <em>(De Morgan appliqué 2 fois : « casser la barre, changer l’opérateur »)</em>.
        </li>
      </ul>
    </WorkedExample>

    {/* 02 - Formes canoniques */}
    <SectionHeading
      id="m3-canoniques"
      num="02"
      title="Formes canoniques : FND (Mintermes) vs FNC (Maxtermes)"
    />

    <WorkedExample
      tag="Exemple 2 · FND vs FNC"
      title="Écrire FND et FNC à partir de la même table de vérité"
      prompt={
        <p>
          Soit une fonction booléenne <MathFormula tex="F(A, B)" /> qui vaut <strong>1</strong> pour <code className="font-mono">(0,1)</code> et <code className="font-mono">(1,1)</code>, et <strong>0</strong> pour <code className="font-mono">(0,0)</code> et <code className="font-mono">(1,0)</code>. Écrire sa 1re forme canonique (<strong>FND</strong> / Mintermes) et sa 2e forme canonique (<strong>FNC</strong> / Maxtermes).
        </p>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-500/25 bg-white dark:bg-slate-900 p-3.5 space-y-1">
          <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">FND — Somme de produits (lignes où F = 1)</p>
          <p className="text-xs">• Ligne <code className="font-mono">01</code> → <MathFormula tex="\overline{A}\cdot B" /> · Ligne <code className="font-mono">11</code> → <MathFormula tex="A\cdot B" /></p>
          <MathFormula block tex="F = \overline{A}\cdot B + A\cdot B \quad (= B)" />
        </div>
        <div className="rounded-xl border border-amber-500/25 bg-white dark:bg-slate-900 p-3.5 space-y-1">
          <p className="text-xs font-bold text-amber-600 dark:text-amber-400">FNC — Produit de sommes (lignes où F = 0, inversées !)</p>
          <p className="text-xs">• Ligne <code className="font-mono">00</code> → <MathFormula tex="(A + B)" /> · Ligne <code className="font-mono">10</code> → <MathFormula tex="(\overline{A} + B)" /></p>
          <MathFormula block tex="F = (A + B)\cdot(\overline{A} + B) \quad (= B)" />
        </div>
      </div>
    </WorkedExample>

    {/* 03 - Tableaux de Karnaugh */}
    <SectionHeading
      id="m3-karnaugh"
      num="03"
      title="Tableaux de Karnaugh (4 variables, Tore & Don’t-Care X)"
      subtitle="La méthode visuelle la plus fiable en examen pour simplifier sans erreur."
    />

    <Callout type="exam" title="Les 4 commandements du Tableau de Karnaugh">
      <p>1. <strong>Ordre de Gray obligatoire :</strong> <Cloze active={cloze}><code className="font-mono font-bold">00, 01, 11, 10</code></Cloze> (JAMAIS 10 avant 11 !).</p>
      <p>2. <strong>Tailles autorisées :</strong> uniquement des rectangles de taille puissance de 2 : <Cloze active={cloze}><strong>1, 2, 4, 8 ou 16</strong></Cloze> (jamais 3, 6 ou en L).</p>
      <p>3. <strong>Surface torique :</strong> bord gauche ↔ bord droit, bord haut ↔ bord bas, et les <strong>4 coins</strong> se touchent !</p>
      <p>4. <strong>Élimination :</strong> un groupe de <MathFormula tex="2^k" /> cases élimine <strong>k</strong> variables (1→0, 2→1, 4→2, 8→3). On ne garde que les variables <strong>constantes</strong> dans le groupe. Les <code className="font-mono">X</code> servent uniquement s’ils agrandissent un bloc de <code className="font-mono">1</code>.</p>
    </Callout>

    <WorkedExample
      tag="Exemple 3 · Karnaugh Torique"
      title="Regroupement des 4 coins + utilisation d’un don’t-care X"
      prompt={
        <p>
          Simplifier la fonction à 4 variables <MathFormula tex="F(A,B,C,D)" /> donnée par le tableau de Karnaugh ci-dessous, sachant que la case <code className="font-mono">(AB=01, CD=11)</code> est un état impossible (<code className="font-mono">X</code>).
        </p>
      }
    >
      <div className="grid gap-4 md:grid-cols-2 items-center">
        <div className="overflow-x-auto">
          <table className="mx-auto text-center font-mono text-xs border-collapse">
            <thead>
              <tr>
                <th className="p-2 text-slate-400">AB \ CD</th>
                <th className="p-2 text-slate-500">00</th>
                <th className="p-2 text-slate-500">01</th>
                <th className="p-2 text-amber-600 dark:text-amber-400 font-extrabold">11</th>
                <th className="p-2 text-amber-600 dark:text-amber-400 font-extrabold">10</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['00', ['1', 'c1'], ['0', ''], ['0', ''], ['1', 'c1']],
                ['01', ['0', ''], ['1', 'c2'], ['X', 'c2'], ['0', '']],
                ['11', ['0', ''], ['1', 'c2'], ['1', 'c2'], ['0', '']],
                ['10', ['1', 'c1'], ['0', ''], ['0', ''], ['1', 'c1']],
              ].map(([rowLbl, ...cells]) => (
                <tr key={rowLbl as string}>
                  <td className={`p-2 font-bold ${(rowLbl === '11' || rowLbl === '10') ? 'text-amber-600 dark:text-amber-400' : 'text-slate-500'}`}>
                    {rowLbl as string}
                  </td>
                  {(cells as [string, string][]).map(([val, grp], ci) => (
                    <td
                      key={ci}
                      className={`h-10 w-10 border border-slate-200 dark:border-slate-700 font-bold ${
                        grp === 'c1'
                          ? 'bg-indigo-500/20 text-indigo-700 dark:text-indigo-300'
                          : grp === 'c2'
                          ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                          : 'text-slate-400'
                      }`}
                    >
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="space-y-2.5 text-xs sm:text-sm">
          <p>
            • <span className="font-bold text-indigo-600 dark:text-indigo-400">Bloc bleu (les 4 coins — torique) :</span> lignes <code className="font-mono">00, 10</code> (<MathFormula tex="B=0" /> fixe) et colonnes <code className="font-mono">00, 10</code> (<MathFormula tex="D=0" /> fixe) ⇒ <MathFormula tex="\mathbf{\overline{B}\cdot\overline{D}}" />.
          </p>
          <p>
            • <span className="font-bold text-emerald-600 dark:text-emerald-400">Bloc vert (carré de 4 avec X) :</span> lignes <code className="font-mono">01, 11</code> (<MathFormula tex="B=1" /> fixe) et colonnes <code className="font-mono">01, 11</code> (<MathFormula tex="D=1" /> fixe) ⇒ <MathFormula tex="\mathbf{B\cdot D}" />.
          </p>
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-2 font-bold">
            Résultat minimal : <MathFormula tex="F = \overline{B}\cdot\overline{D} + B\cdot D" />
          </div>
        </div>
      </div>
    </WorkedExample>

    {/* 04 - Circuits combinatoires */}
    <SectionHeading
      id="m3-circuits"
      num="04"
      title="Circuits combinatoires classiques (Gray, Full Adder, Tout-NAND)"
    />

    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4 space-y-2">
        <p className="font-bold text-slate-900 dark:text-white">Code de Gray ↔ Binaire (4 bits, tout XOR)</p>
        <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Binaire → Gray :</p>
        <Cloze active={cloze} block>
          <MathFormula block tex="g_3 = b_3,\; g_2 = b_3 \oplus b_2,\; g_1 = b_2 \oplus b_1,\; g_0 = b_1 \oplus b_0" />
        </Cloze>
        <p className="text-xs font-semibold text-sky-600 dark:text-sky-400">Gray → Binaire (en cascade) :</p>
        <Cloze active={cloze} block>
          <MathFormula block tex="b_3 = g_3,\; b_2 = b_3 \oplus g_2,\; b_1 = b_2 \oplus g_1,\; b_0 = b_1 \oplus g_0" />
        </Cloze>
        <p className="text-xs font-mono text-slate-500">
          Ex : <code className="font-bold">1011₂</code> → g₃=1, g₂=1⊕0=1, g₁=0⊕1=1, g₀=1⊕1=0 ⇒ <code className="font-bold">1110_Gray</code>.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4 space-y-2">
        <p className="font-bold text-slate-900 dark:text-white">Additionneur complet 1 bit (Full Adder)</p>
        <Cloze active={cloze} block>
          <MathFormula block tex="S = A \oplus B \oplus R_e" />
          <MathFormula block tex="R_s = A\cdot B + R_e\cdot(A \oplus B)" />
        </Cloze>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          • <MathFormula tex="S = 1" /> si un nombre <strong>impair</strong> d’entrées vaut 1 (1 ou 3).<br />
          • <MathFormula tex="R_s = 1" /> si <strong>au moins 2</strong> entrées valent 1.<br />
          • <strong>Additionneur n bits (Ripple-Carry) :</strong> on chaîne <em>n</em> Full Adders en branchant le <MathFormula tex="R_s" /> de l’étage <em>i</em> sur le <MathFormula tex="R_e" /> de l’étage <em>i+1</em>.
        </p>
      </div>
    </div>

    <WorkedExample
      tag="Exemple 4 · Portes Universelles"
      title="Convertir F = A·B + C·D en circuit tout-NAND"
      prompt={
        <p>
          Réaliser la fonction combinatoire <MathFormula tex="F = A\cdot B + C\cdot D" /> en utilisant <strong>uniquement des portes NAND à 2 entrées</strong> (nombre minimal de portes).
        </p>
      }
    >
      <p className="text-xs">
        <strong>Briques de base tout-NAND :</strong>{' '}
        <MathFormula tex="\overline{X} = X \text{ NAND } X" /> ·{' '}
        <MathFormula tex="X \cdot Y = \overline{\overline{X\cdot Y}}" /> ·{' '}
        <MathFormula tex="X + Y = \overline{\overline{X}\cdot\overline{Y}}" />.
      </p>
      <p className="text-xs sm:text-sm">
        Pour convertir une Somme de Produits <MathFormula tex="F = A\cdot B + C\cdot D" />, on applique une <strong>double négation</strong> puis <strong>De Morgan</strong> :
      </p>
      <MathFormula block tex="F = \overline{\overline{A\cdot B + C\cdot D}} = \overline{\left(\overline{A\cdot B}\right) \cdot \left(\overline{C\cdot D}\right)} = \text{NAND}\big(\text{NAND}(A, B),\; \text{NAND}(C, D)\big)" />
      <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
        → Astuce magique : une somme de produits (ET suivis d’un OU) se transforme directement en <strong>NAND suivies d’une NAND</strong> (seulement 3 portes NAND ici !).
      </p>
    </WorkedExample>

    <MiniExercise
      title="Synthèse rapide d’un détecteur de majorité (3 bits)"
      prompt={
        <p>
          Une sortie <MathFormula tex="M(A, B, C)" /> vaut 1 si et seulement si <strong>au moins 2 bits parmi A, B, C valent 1</strong>.
          Donner sa forme FND puis sa forme simplifiée (identique à la retenue d’un Full Adder !).
        </p>
      }
      solution={
        <>
          <p>• Lignes à 1 : <code className="font-mono">011, 101, 110, 111</code> ⇒ <MathFormula tex="M = \overline{A}BC + A\overline{B}C + AB\overline{C} + ABC" />.</p>
          <p>• En dupliquant le minterme <MathFormula tex="ABC" /> pour le regrouper avec chacun des 3 autres (3 paires dans Karnaugh) : <MathFormula tex="M = \mathbf{AB + AC + BC}" /> (équivalent à <MathFormula tex="AB + C(A\oplus B)" />).</p>
        </>
      }
    />
  </div>
);
