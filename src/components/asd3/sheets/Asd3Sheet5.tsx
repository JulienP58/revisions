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

export const Asd3Sheet5: React.FC<{ cloze: boolean; onOpenCalc?: () => void }> = ({
  cloze,
  onOpenCalc,
}) => (
  <div className="space-y-8">
    {/* 01 - Algorithmes gloutons & Sélection d'intervalles */}
    <SectionHeading
      id="a5-gloutons"
      num="01"
      title="Algorithmes gloutons : Intervalles, Stations-service & ACM"
      subtitle="Feuille 7 Ex 1 à Ex 3 — Le schéma glouton standard et ses preuves / contre-exemples"
    />

    <Callout type="method" title="Schéma d’un algorithme glouton standard (CM + F7 Ex 1)">
      <ol className="list-decimal pl-5 space-y-1">
        <li>
          <strong>Étape 1 (Tri) :</strong> ordonner les candidats selon le critère glouton (ex. date de fin{' '}
          <code>f[j]</code> croissante, ou poids d’arête croissant).
        </li>
        <li>
          <strong>Étape 2 (Initialisation) :</strong> <code>S ← ∅</code>.
        </li>
        <li>
          <strong>Étape 3 (Sélection gloutonne) :</strong> pour chaque candidat <code>c</code> dans l’ordre, si{' '}
          <Cloze active={cloze}>
            <code>S ∪ {'{c}'}</code> est une <strong>solution partielle réalisable</strong> (sans conflit / sans cycle)
          </Cloze>
          , alors <code>S ← S ∪ {'{c}'}</code>.
        </li>
      </ol>
    </Callout>

    <SheetTable
      headers={['Problème (Feuille 7)', 'Critère glouton OPTIMAL', 'Critère PIÈGE (échoue)', 'Complexité']}
      monoCols={[3]}
      rows={[
        [
          'Location voiture / Intervalles (Ex 1)',
          <Cloze key="g1" active={cloze}>Trier par date de FIN f[j] croissante ; test d[j] ≥ derniereFin</Cloze>,
          'Trier par date de début d[j] (contre-ex. [5,23], [6,8], [9,11])',
          'O(n log n)',
        ],
        [
          'Réseau 8 villages — ACM (Ex 2)',
          'Kruskal (arêtes par poids croissant sans cycle) ou Prim (arête min sortant de l’arbre)',
          'Choisir sans tester les cycles',
          'O(m log n)',
        ],
        [
          'Stations-service autonomie n (Ex 3)',
          <Cloze key="g2" active={cloze}>S’arrêter uniquement si reste &lt; d[i+1]</Cloze>,
          'S’arrêter systématiquement à mi-réservoir',
          'Θ(k)',
        ],
      ]}
    />

    {/* 02 - Codage de Huffman & Fibonacci */}
    <SectionHeading
      id="a5-huffman"
      num="02"
      title="Codage de Huffman, Fibonacci & Huffman Canonique"
      subtitle="Feuille 8 Ex 1, Ex 2 & Ex 3 — Construction, peigne de Fibonacci et décodage sans arbre"
    />

    <div className="grid gap-3 md:grid-cols-2">
      <FormulaCard
        title="Huffman & Fibonacci (Feuille 8 Ex 1)"
        tex="\sum_{i=1}^{k} F(i) = F(k+2) - 1 < F(k+2) \implies \text{peigne de hauteur } n-1"
        cloze={cloze}
        accent="text-indigo-700 dark:text-indigo-400"
        note="Pour n = 8 (a:1..h:21, N = 54) : Fixe = 54×3 = 162 bits vs Huffman = 132 bits ⇒ gain = 30 bits !"
      />
      <FormulaCard
        title="Huffman Canonique (Feuille 8 Ex 2)"
        tex="\text{code}_{i+1} = (\text{code}_i + 1) \ll (\ell_{i+1} - \ell_i)"
        cloze={cloze}
        accent="text-sky-700 dark:text-sky-400"
        note="On trie par (longueur croissante, ordre canonique), on part de 0, on fait +1 puis décalage à gauche quand la longueur augmente."
      />
    </div>

    <WorkedExample
      tag="Feuille 8 Ex 2"
      title="Reconstruire le code canonique & décoder S = 1110111111100"
      prompt={
        <p>
          Notes <code>A..F</code> de probabilités <code>C:0.55, B:0.20, A:0.10, E:0.07, D:0.06, F:0.02</code>. On
          transmet <code>min = 1, max = 5, distribution : 1, 1, 1, 1, 2</code>. Décoder <code>S = 1110111111100</code>.
        </p>
      }
    >
      <SheetTable
        headers={['Note (fréq. décroiss.)', 'Longueur ℓ', 'Calcul canonique', 'Code binaire']}
        monoCols={[1, 2, 3]}
        rows={[
          ['C (0.55)', '1', 'Initialisation : 0 sur 1 bit', '0'],
          ['B (0.20)', '2', '(0 + 1) << 1 = 10', '10'],
          ['A (0.10)', '3', '(10 + 1) << 1 = 110', '110'],
          ['E (0.07)', '4', '(110 + 1) << 1 = 1110', '1110'],
          ['D (0.06)', '5', '(1110 + 1) << 1 = 11110', '11110'],
          ['F (0.02)', '5', '11110 + 1 = 11111 (même longueur)', '11111'],
        ]}
      />
      <p>
        <strong>Décodage de <code>1110111111100</code> :</strong>{' '}
        <code>1110</code> (<strong>E</strong>) · <code>11111</code> (<strong>F</strong>) · <code>110</code> (
        <strong>A</strong>) · <code>0</code> (<strong>C</strong>) ⇒{' '}
        <Cloze active={cloze}>
          <strong><code>EFAC</code></strong>
        </Cloze>{' '}
        !
      </p>
    </WorkedExample>

    <MiniExercise
      title="Compression Huffman sur 4 symboles"
      onOpenCalc={onOpenCalc}
      prompt={
        <p>
          Calculer la taille compressée par Huffman pour les fréquences <code>00 : 25</code>, <code>10 : 24</code>,{' '}
          <code>01 : 1</code> (Feuille 8 Ex 3 : blocs de 2 bits du mot des nombres premiers &lt; 100).
        </p>
      }
      solution={
        <div className="space-y-1.5">
          <p>
            Fusions : <code>01(1) + 10(24) = 25</code>, puis <code>25 + 00(25) = 50</code>.
          </p>
          <p>
            Longueurs : <code>00</code> → 1 bit, <code>10</code> → 2 bits, <code>01</code> → 2 bits. Taille totale ={' '}
            <code>25×1 + 24×2 + 1×2 = 25 + 48 + 2 = 75 bits</code> (au lieu de 100 bits : gain 25 %).
          </p>
        </div>
      }
    />
  </div>
);
