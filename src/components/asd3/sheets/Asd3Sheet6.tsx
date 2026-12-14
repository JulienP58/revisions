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

export const Asd3Sheet6: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 01 - Récurrence PLSSC */}
    <SectionHeading
      id="a6-rec"
      num="01"
      title="Plus Longue Sous-Séquence Croissante (PLSSC) : Récurrence & Mémoïsation"
      subtitle="Feuille 9 Ex 1 — Passer d'une complexité exponentielle Θ(2^n) à quadratique O(n²)"
    />

    <div className="grid gap-3 md:grid-cols-2">
      <FormulaCard
        title="Relation de récurrence L[i] (débute en i)"
        tex="L[i] = 1 + \max\bigl(\{0\} \cup \{L[j] \mid i < j \le n \text{ et } S[j] > S[i]\}\bigr)"
        cloze={cloze}
        accent="text-emerald-700 dark:text-emerald-400"
        note="Cas de base implicite : L[n] = 1. La longueur globale de la PLSSC est max_{1 ≤ i ≤ n} L[i]."
      />
      <FormulaCard
        title="Explosion sans mémoire vs Mémoïsation"
        tex="T_{\text{naïf}}(n) = 1 + \sum_{k=1}^{n-1} T(k) = 2^{n-1} = \Theta(2^n) \;\longrightarrow\; T_{\text{mémo}}(n) = O(n^2)"
        cloze={cloze}
        accent="text-sky-700 dark:text-sky-400"
        note="Sans mémoïsation, une suite strictement croissante provoque 2^(n−1) appels récursifs !"
      />
    </div>

    <WorkedExample
      tag="Feuille 9 Ex 1"
      title="Tableau complet L[i] sur S = 3 8 12 1 3 9 13 14 15 16"
      prompt={
        <p>
          Calculer <code>L[i]</code> pour tout <code>i ∈ [1..10]</code> sur{' '}
          <code>S = [3, 8, 12, 1, 3, 9, 13, 14, 15, 16]</code> et comparer <code>PLSSCSansMemoire</code> et{' '}
          <code>PLSSCAvecMemoire</code>.
        </p>
      }
    >
      <SheetTable
        headers={['i', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']}
        monoCols={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}
        rows={[
          ['S[i]', '3', '8', '12', '1', '3', '9', '13', '14', '15', '16'],
          [
            'L[i]',
            <Cloze key="l1" active={cloze}><strong>7</strong></Cloze>,
            '6',
            <Cloze key="l3" active={cloze}>5</Cloze>,
            <Cloze key="l4" active={cloze}><strong>7</strong></Cloze>,
            '6',
            '5',
            '4',
            '3',
            '2',
            '1',
          ],
        ]}
      />
      <div className="grid gap-3 md:grid-cols-2">
        <CodeBlock
          label="Sans mémoire — Θ(2^n) au pire cas"
          langColor="text-rose-200"
          code={`Fonction PLSSCSansMemoire(i) -> entier
  best ← 0
  Pour j de i + 1 à n faire
    Si S[j] > S[i] alors
      val ← PLSSCSansMemoire(j)
      Si val > best alors best ← val
  retourner 1 + best`}
        />
        <CodeBlock
          label="Avec mémoïsation (ne retourne rien) — O(n²)"
          langColor="text-emerald-200"
          code={`// Tableau global L[1..n] initialisé à 0
Procédure PLSSCAvecMemoire(i)
  best ← 0
  Pour j de i + 1 à n faire
    Si S[j] > S[i] alors
      Si L[j] = 0 alors PLSSCAvecMemoire(j)
      Si L[j] > best alors best ← L[j]
  L[i] ← 1 + best`}
        />
      </div>
    </WorkedExample>

    <Callout type="trap" title="Piège à l'appel principal de PLSSCAvecMemoire">
      <p>
        Appeler uniquement <code>PLSSCAvecMemoire(1)</code> ne remplit PAS les indices <code>j</code> tels que{' '}
        <code>S[j] ≤ S[1]</code> (par exemple <code>S[4] = 1</code>) ! Pour trouver la longueur globale de la PLSSC, il
        faut toujours boucler :
      </p>
      <p className="font-mono text-xs">
        Pour i de 1 à n faire : Si L[i] = 0 alors PLSSCAvecMemoire(i) ; puis retourner max(L[1..n]).
      </p>
    </Callout>

    <MiniExercise
      title="Calculer L[i] sur une petite suite"
      prompt={
        <p>
          Calculer <code>L[1..6]</code> et la longueur de la PLSSC pour <code>S = [10, 4, 6, 3, 7, 8]</code>.
        </p>
      }
      solution={
        <div className="space-y-1.5">
          <p>
            De droite à gauche : <code>L[6](8) = 1</code>, <code>L[5](7) = 2</code>, <code>L[4](3) = 3</code> (3,7,8),{' '}
            <code>L[3](6) = 3</code> (6,7,8), <code>L[2](4) = 4</code> (4,6,7,8), <code>L[1](10) = 1</code> (aucun
            élément &gt; 10).
          </p>
          <p>
            Tableau <code>L = [1, 4, 3, 3, 2, 1]</code> ⇒ <strong>PLSSC = max(L) = 4</strong> (<code>4, 6, 7, 8</code>).
            Remarquez que <code>L[1] = 1 ≠ 4</code> !
          </p>
        </div>
      }
    />
  </div>
);
