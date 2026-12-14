import React from 'react';
import {
  Callout,
  CodeBlock,
  CourseBlock,
  FormulaCard,
  KeyPointsList,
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
      title="Programmation dynamique : Plus Longue Sous-Séquence Croissante (PLSSC)"
      subtitle="Feuille 9 Exercice 1 — Comprendre les sous-problèmes chevauchants et passer de Θ(2^n) à O(n²)."
    />

    <CourseBlock title="Quelle est l’intuition de la programmation dynamique ?">
      <p>
        Lorsque l’approche gloutonne échoue parce qu’un choix local ne garantit plus l’optimum global, on peut explorer
        récursivement toutes les possibilités. Toutefois, une récursion naïve recalcule souvent des millions de fois
        exactement les <strong>mêmes sous-problèmes</strong> : on parle de <strong>chevauchement de
        sous-problèmes</strong>. La programmation dynamique consiste précisément à résoudre chaque sous-problème une
        seule fois et à mémoriser son résultat dans un tableau afin de le réutiliser instantanément.
      </p>
      <p>
        Le problème de la <strong>Plus Longue Sous-Séquence Croissante (PLSSC)</strong> illustre parfaitement ce
        mécanisme. Étant donnée une suite d’entiers <MathFormula tex="S[1..n]" />, on cherche la longueur maximale d’une
        sous-séquence strictement croissante extraite de <MathFormula tex="S" /> en conservant l’ordre des indices,{' '}
        <strong>sans exiger que les éléments soient consécutifs</strong> (une sous-séquence peut « sauter » des
        éléments, contrairement à un sous-tableau contigu).
      </p>
    </CourseBlock>

    <KeyPointsList
      title="Démarche en trois étapes pour concevoir la solution par mémoïsation"
      ordered
      items={[
        {
          lead: 'Définir précisément le sous-problème',
          text: (
            <>
              On note <code>L[i]</code> la longueur de la plus longue sous-séquence strictement croissante qui{' '}
              <strong>commence exactement à l’indice <code>i</code></strong> (elle inclut donc obligatoirement{' '}
              <code>S[i]</code> comme premier élément).
            </>
          ),
        },
        {
          lead: 'Établir la relation de récurrence',
          text: (
            <>
              Après avoir choisi <code>S[i]</code>, le second élément de la sous-séquence peut être n’importe quel{' '}
              <code>S[j]</code> situé plus loin (<code>j &gt; i</code>) et strictement plus grand (
              <code>S[j] &gt; S[i]</code>). On choisit celui qui offre la meilleure continuation <code>L[j]</code>, et
              on ajoute <code>1</code> pour compter <code>S[i]</code>. S’il n’existe aucun tel <code>j</code>, la
              sous-séquence s’arrête à <code>S[i]</code> et vaut <code>1</code>.
            </>
          ),
        },
        {
          lead: 'Mémoriser pour éliminer les recalculs',
          text: (
            <>
              On conserve un tableau global <code>L[1..n]</code> initialisé à <code>0</code> (signifiant « pas encore
              calculé »). Avant d’appeler récursivement la procédure sur un indice <code>j</code>, on vérifie si{' '}
              <code>L[j] = 0</code> ; si le résultat est déjà présent, on le lit directement en <code>O(1)</code>.
            </>
          ),
        },
      ]}
    />

    <div className="grid gap-3 md:grid-cols-2">
      <FormulaCard
        title="Relation de récurrence L[i] (débute en i)"
        tex="L[i] = 1 + \max\bigl(\{0\} \cup \{L[j] \mid i < j \le n \text{ et } S[j] > S[i]\}\bigr)"
        cloze={cloze}
        accent="text-emerald-700 dark:text-emerald-400"
        note="Le dernier élément n’ayant aucun successeur, on a toujours L[n] = 1. La solution globale du problème est le maximum sur tous les départs possibles : max_{1 ≤ i ≤ n} L[i]."
      />
      <FormulaCard
        title="Explosion exponentielle sans mémoire contre mémoïsation"
        tex="T_{\text{naïf}}(n) = 1 + \sum_{k=1}^{n-1} T(k) = 2^{n-1} = \Theta(2^n) \;\longrightarrow\; T_{\text{mémo}}(n) = O(n^2)"
        cloze={cloze}
        accent="text-sky-700 dark:text-sky-400"
        note="Sur une suite strictement croissante, l’algorithme sans mémoire effectue 2^(n−1) appels récursifs. Avec mémoïsation, chacune des n cases L[i] n’est remplie qu’une seule fois en parcourant au plus n indices j > i, d’où O(n²) en temps et Θ(n) en espace."
      />
    </div>

    <WorkedExample
      tag="Feuille 9 · Exercice 1"
      title="Dérouler le tableau L[i] sur S = 3 8 12 1 3 9 13 14 15 16"
      prompt={
        <p>
          Calculer <code>L[i]</code> pour chaque indice <code>i ∈ [1..10]</code> sur la suite{' '}
          <code>S = [3, 8, 12, 1, 3, 9, 13, 14, 15, 16]</code>, puis comparer les deux versions{' '}
          <code>PLSSCSansMemoire</code> et <code>PLSSCAvecMemoire</code>.
        </p>
      }
    >
      <p>
        Pour remplir <code>L[i]</code> à la main, le plus simple consiste à raisonner de droite à gauche : pour{' '}
        <code>i = 10</code> (<code>16</code>), aucun élément ne suit donc <code>L[10] = 1</code> ; pour{' '}
        <code>i = 9</code> (<code>15 &lt; 16</code>), on obtient <code>L[9] = 1 + 1 = 2</code>, et ainsi de suite
        jusqu’à <code>i = 1</code> où <code>3</code> peut enchaîner sur <code>8</code> (<code>L[2] = 6</code>), donnant{' '}
        <code>L[1] = 7</code> (la sous-séquence <code>3, 8, 12, 13, 14, 15, 16</code>). On obtient également une
        seconde solution de longueur 7 en démarrant en <code>i = 4</code> (<code>1, 3, 9, 13, 14, 15, 16</code>).
      </p>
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
          label="Version naïve sans mémoire — Θ(2^n) au pire cas"
          langColor="text-rose-200"
          code={`Fonction PLSSCSansMemoire(i) -> entier
  best ← 0
  Pour j de i + 1 à n faire
    Si S[j] > S[i] alors
      val ← PLSSCSansMemoire(j)
      Si val > best alors
        best ← val
  retourner 1 + best`}
        />
        <CodeBlock
          label="Version avec mémoïsation (procédure) — O(n²)"
          langColor="text-emerald-200"
          code={`// Tableau global L[1..n] initialisé à 0
Procédure PLSSCAvecMemoire(i)
  best ← 0
  Pour j de i + 1 à n faire
    Si S[j] > S[i] alors
      Si L[j] = 0 alors
        PLSSCAvecMemoire(j)
      Si L[j] > best alors
        best ← L[j]
  L[i] ← 1 + best`}
        />
      </div>
    </WorkedExample>

    <Callout type="trap" title="Piège classique lors de l’appel principal de PLSSCAvecMemoire">
      <p>
        Un unique appel <code>PLSSCAvecMemoire(1)</code> ne suffit pas à résoudre le problème ! En effet, tous les
        indices <code>j</code> vérifiant <code>S[j] ≤ S[1]</code> (comme <code>S[4] = 1</code> dans l’exemple
        précédent) ne sont jamais visités depuis l’indice 1, alors qu’ils peuvent justement être le point de départ
        d’une sous-séquence plus longue.
      </p>
      <p>
        Le programme principal doit donc impérativement parcourir tous les indices de départ possibles :
      </p>
      <p className="font-mono text-xs">
        Pour i de 1 à n faire : Si L[i] = 0 alors PLSSCAvecMemoire(i) ; puis retourner max(L[1..n]).
      </p>
    </Callout>

    <MiniExercise
      title="Calculer le tableau L[i] sur une suite dont le maximum n’est pas en position 1"
      prompt={
        <p>
          Calculer l’ensemble des valeurs <code>L[1..6]</code> ainsi que la longueur de la PLSSC pour la suite{' '}
          <code>S = [10, 4, 6, 3, 7, 8]</code>.
        </p>
      }
      solution={
        <div className="space-y-2">
          <p>
            En calculant de droite à gauche : <code>L[6] = 1</code> (pour <code>8</code>), <code>L[5] = 2</code> (
            <code>7, 8</code>), <code>L[4] = 3</code> (<code>3, 7, 8</code>), <code>L[3] = 3</code> (
            <code>6, 7, 8</code>), <code>L[2] = 4</code> (<code>4, 6, 7, 8</code>), et enfin <code>L[1] = 1</code>{' '}
            puisqu’aucun élément à droite de <code>10</code> ne lui est strictement supérieur.
          </p>
          <p>
            On obtient donc <code>L = [1, 4, 3, 3, 2, 1]</code>, d’où une longueur optimale{' '}
            <strong>PLSSC = max(L) = 4</strong> (réalisée par <code>4, 6, 7, 8</code>). Cet exemple illustre bien
            pourquoi renvoyer simplement <code>L[1] = 1</code> serait faux.
          </p>
        </div>
      }
    />
  </div>
);
