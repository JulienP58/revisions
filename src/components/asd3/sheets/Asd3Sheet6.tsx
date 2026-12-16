import React from 'react';
import {
  Callout,
  ChapterTldr,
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
import { PlsscMemoVsNaiveSvg } from '../Asd3SheetVisuals';

export const Asd3Sheet6: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    <ChapterTldr
      subject="asd3"
      what="Accélérer un algorithme récursif qui recalcule les mêmes sous-problèmes en mémorisant chaque résultat dans un tableau (mémoïsation Top-Down ou boucle Bottom-Up)."
      why="Faire chuter un temps exponentiel inutilisable Θ(2ⁿ) vers un temps polynomial O(n²) — appliqué ici à la Plus Longue Sous-Séquence Croissante (PLSSC)."
      example="Sur S = [10, 4, 6, 3, 7, 8], on remplit L[i] de droite à gauche : L = [1, 4, 3, 3, 2, 1], donc la PLSSC vaut max(L) = 4 (la suite 4, 6, 7, 8 reconstruite via suiv[])."
    />

    {/* 01 - Intuition & Comparaison des paradigmes */}
    <SectionHeading
      id="a6-rec"
      num="01"
      title="Programmation dynamique : intuition, récurrence PLSSC et complexité"
      subtitle="Feuille 9 Exercice 1 — Sous-problèmes chevauchants et passage de Θ(2^n) à O(n²)."
    />

    <CourseBlock title="Quand choisir la programmation dynamique plutôt que diviser-pour-régner ?">
      <p>
        Lorsqu’un problème d’optimisation possède une sous-structure optimale mais qu’une récursion naïve résout des
        millions de fois <strong>les mêmes sous-problèmes</strong>, on parle de{' '}
        <strong>chevauchement de sous-problèmes</strong>. La programmation dynamique consiste à calculer chaque
        sous-problème <strong>une seule fois</strong> et à stocker son résultat dans un tableau pour le relire en{' '}
        <code>O(1)</code>.
      </p>
    </CourseBlock>

    <SheetTable
      headers={['Approche', 'Relation entre sous-problèmes', 'Mémoire / Stockage', 'Exemples vus en ASD 3']}
      rows={[
        [
          <strong>Diviser pour régner</strong>,
          'Sous-problèmes INDÉPENDANTS (disjoints).',
          'Pas de table de mémoïsation nécessaire.',
          'Recherche dichotomique, Tri Fusion, Construction AVL.',
        ],
        [
          <strong>Récursion naïve (sans cache)</strong>,
          'Sous-problèmes CHEVAUCHANTS recalculés à chaque branche.',
          'Pile d’appels uniquement, mais temps souvent exponentiel Θ(2ⁿ).',
          'PLSSC naïf, Fibonacci récursif naïf.',
        ],
        [
          <strong>Programmation dynamique</strong>,
          <Cloze key="pd" active={cloze}>Sous-structure optimale + sous-problèmes CHEVAUCHANTS.</Cloze>,
          'Tableau / cache des solutions déjà calculées (mémoïsation ou bottom-up).',
          'PLSSC (Feuille 9), Fibonacci mémoïsé.',
        ],
      ]}
    />

    <CourseBlock title="Le problème de la Plus Longue Sous-Séquence Croissante (PLSSC)">
      <p>
        Étant donnée une suite d’entiers <MathFormula tex="S[1..n]" />, on cherche la longueur maximale d’une{' '}
        <strong>sous-séquence</strong> strictement croissante extraite en conservant l’ordre des indices (
        <MathFormula tex="i_1 < i_2 < \dots < i_k" /> et <MathFormula tex="S[i_1] < S[i_2] < \dots < S[i_k]" />),{' '}
        <strong>sans exiger que les éléments soient contigus</strong>.
      </p>
      <p>
        On définit le sous-problème <code>L[i]</code> comme la longueur de la plus longue sous-séquence strictement
        croissante <strong>commençant exactement à l’indice <code>i</code></strong> (incluant obligatoirement{' '}
        <code>S[i]</code>).
      </p>
    </CourseBlock>

    <div className="grid gap-3 md:grid-cols-2">
      <FormulaCard
        title="Relation de récurrence L[i] (débute en i)"
        tex="L[i] = 1 + \max\bigl(\{0\} \cup \{L[j] \mid i < j \le n \text{ et } S[j] > S[i]\}\bigr)"
        cloze={cloze}
        accent="text-emerald-700 dark:text-emerald-400"
        note="Cas de base : L[n] = 1 (aucun indice j > n). La solution globale du problème est max_{1 ≤ i ≤ n} L[i] (PAS L[1] seul !)."
      />
      <FormulaCard
        title="Preuve de l’explosion exponentielle vs mémoïsation"
        tex="T_{\text{naïf}}(n) = 1 + \sum_{k=1}^{n-1} T(k) = 2^{n-1} = \Theta(2^n) \;\longrightarrow\; T_{\text{mémo}}(n) = O(n^2)"
        cloze={cloze}
        accent="text-sky-700 dark:text-sky-400"
        note="Preuve par récurrence sur une suite strictement croissante : T(1) = 1 = 2⁰ ; si T(k) = 2^(k−1), alors T(n) = 1 + (1 + 2 + … + 2^(n−2)) = 1 + (2^(n−1) − 1) = 2^(n−1) !"
      />
    </div>

    <PlsscMemoVsNaiveSvg />

    <WorkedExample
      tag="Feuille 9 · Exercice 1"
      title="Dérouler L[i] sur S = [3, 8, 12, 1, 3, 9, 13, 14, 15, 16] : sans mémoire vs mémoïsation"
      prompt={
        <p>
          Calculer <code>L[1..10]</code> pour <code>S = [3, 8, 12, 1, 3, 9, 13, 14, 15, 16]</code> et comparer{' '}
          <code>PLSSCSansMemoire</code> (Θ(2ⁿ)) avec <code>PLSSCAvecMemoire</code> (O(n²)).
        </p>
      }
    >
      <p>
        Pour remplir <code>L[i]</code> à la main sans erreur, on parcourt <strong>de droite à gauche</strong> (de{' '}
        <code>i = 10</code> à <code>i = 1</code>) : <code>L[10] = 1</code> ; <code>L[9] = 2</code> (15 &lt; 16) ;{' '}
        <code>L[8] = 3</code> ; <code>L[7] = 4</code> ; <code>L[6] = 5</code> (9 &lt; 13) ; <code>L[5] = 6</code>{' '}
        (3 &lt; 9) ; <code>L[4] = 7</code> (1 &lt; 3) ; <code>L[3] = 5</code> (12 &lt; 13) ; <code>L[2] = 6</code>{' '}
        (8 &lt; 9) ; <code>L[1] = 7</code> (3 &lt; 8).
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
          label="Version naïve sans mémoire — Θ(2^n)"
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
          label="Version mémoïsée (Top-Down) — O(n²)"
          langColor="text-emerald-200"
          code={`// Tableau global L[1..n] initialisé à 0
Procédure PLSSCAvecMemoire(i)
  best ← 0
  Pour j de i + 1 à n faire
    Si S[j] > S[i] alors
      Si L[j] = 0 alors
        PLSSCAvecMemoire(j)
      Si L[j] > best alors best ← L[j]
  L[i] ← 1 + best`}
        />
      </div>
    </WorkedExample>

    {/* 02 - Top-Down vs Bottom-Up & Reconstruction */}
    <SectionHeading
      id="a6-bottomup"
      num="02"
      title="Mémoïsation (Top-Down), version itérative (Bottom-Up) et reconstruction de la suite"
      subtitle="Comment écrire la version tabulaire en 8 lignes et retrouver les éléments exacts de la PLSSC."
    />

    <CourseBlock title="Passer de la mémoïsation récursive au remplissage itératif + reconstruction">
      <p>
        Puisque <code>L[i]</code> ne dépend que des cases <code>L[j]</code> situées <strong>à sa droite</strong> (
        <code>j &gt; i</code>), on peut supprimer complètement la récursion en remplissant le tableau{' '}
        <code>L[1..n]</code> de <code>i = n</code> jusqu’à <code>1</code> (approche <strong>Bottom-Up / tabulaire</strong>).
      </p>
      <p>
        Si l’énoncé demande en plus d’<strong>afficher les éléments</strong> de la PLSSC (pas seulement sa longueur), il
        suffit de maintenir un second tableau <code>suiv[1..n]</code> mémorisant pour chaque indice <code>i</code>{' '}
        l’indice <code>j</code> qui a donné le maximum (ou <code>NIL</code> si aucun).
      </p>
    </CourseBlock>

    <CodeBlock
      label="Version itérative Bottom-Up + reconstruction exacte en O(n²)"
      langColor="text-emerald-200"
      code={`Procédure PLSSC_Iteratif(S[1..n])
  meilleurDepart ← n
  Pour i de n à 1 par pas de -1 faire
    L[i] ← 1 ;  suiv[i] ← NIL
    Pour j de i + 1 à n faire
      Si S[j] > S[i] ET 1 + L[j] > L[i] alors
        L[i] ← 1 + L[j]
        suiv[i] ← j
    Si L[i] > L[meilleurDepart] alors
      meilleurDepart ← i

  // Affichage de la sous-séquence optimale en O(n) :
  k ← meilleurDepart
  Tant que k ≠ NIL faire
    Afficher(S[k]) ;  k ← suiv[k]`}
    />

    <Callout type="trap" title="Piège classique lors de l’appel principal de PLSSCAvecMemoire">
      <p>
        Lancer uniquement <code>PLSSCAvecMemoire(1)</code> est <strong>faux</strong> ! Tout indice <code>j &gt; 1</code>{' '}
        tel que <code>S[j] ≤ S[1]</code> (comme <code>S[4] = 1</code> dans l’exemple) n’est jamais visité depuis{' '}
        <code>i = 1</code>. Il faut obligatoirement boucler sur tous les départs :{' '}
        <code>Pour i = 1 à n : Si L[i] = 0 alors PLSSCAvecMemoire(i)</code>, puis renvoyer{' '}
        <strong><code>max(L[1..n])</code></strong>.
      </p>
    </Callout>

    <KeyPointsList
      title="Méthode universelle en 4 étapes pour tout exercice de Prog. Dynamique en examen"
      ordered
      items={[
        {
          lead: 'Définir le tableau de sous-problèmes',
          text: 'Écrire en français exact ce que représente T[i] (ou T[i, j]) — par ex. « L[i] = longueur de la PLSSC débutant à l’indice i ».',
        },
        {
          lead: 'Écrire les cas de base et la récurrence',
          text: 'Donner les cas terminaux (ex. L[n] = 1) puis l’équation mathématique reliant T[i] aux sous-problèmes plus petits.',
        },
        {
          lead: 'Préciser l’ordre de calcul (ou la garde de mémoïsation)',
          text: 'Indiquer le sens de parcours (ex. i de n vers 1) et où se lit la réponse finale (ex. max_i L[i]).',
        },
        {
          lead: 'Justifier la complexité temps et espace',
          text: 'Temps = (nb d’états) × (coût de calcul d’un état) = n × O(n) = O(n²) ; espace = taille du tableau = Θ(n).',
        },
      ]}
    />

    <MiniExercise
      title="Calculer L[i] et reconstruire la PLSSC sur S = [10, 4, 6, 3, 7, 8]"
      prompt={
        <p>
          Calculer <code>L[1..6]</code>, <code>suiv[1..6]</code> et la sous-séquence optimale pour{' '}
          <code>S = [10, 4, 6, 3, 7, 8]</code>.
        </p>
      }
      solution={
        <div className="space-y-2">
          <p>
            De droite à gauche : <code>L[6] = 1</code> (<code>suiv = NIL</code>), <code>L[5] = 2</code> (
            <code>suiv = 6</code>), <code>L[4] = 3</code> (<code>suiv = 5</code>), <code>L[3] = 3</code> (
            <code>suiv = 5</code>), <code>L[2] = 4</code> (<code>suiv = 3</code>), et <code>L[1] = 1</code> (aucun
            élément &gt; 10 à droite).
          </p>
          <p>
            Maximum : <strong><code>max(L) = L[2] = 4</code></strong>. En suivant <code>suiv</code> depuis{' '}
            <code>k = 2</code> : <code>2 → 3 → 5 → 6</code> ⇒ sous-séquence <strong><code>4, 6, 7, 8</code></strong>.
          </p>
        </div>
      }
    />

    <Callout type="exam" title="Checklist réflexe d’examen — Chapitre 6 (Prog. Dynamique & PLSSC)">
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Récurrence <code>L[i]</code> :</strong> bien préciser que <code>L[i]</code> débute en <code>i</code>{' '}
          (cas de base <code>L[n] = 1</code>) et que la réponse globale est <strong><code>max_i L[i]</code></strong> (jamais <code>L[1]</code> seul !).
        </li>
        <li>
          <strong>Preuve naïf vs mémoïsé :</strong> naïf = <code>T(n) = 1 + Σ T(k) = 2^(n−1) = Θ(2ⁿ)</code> (suite strictement croissante) ; mémoïsé / Bottom-Up = <strong><code>O(n²)</code> temps, <code>Θ(n)</code> espace</strong>.
        </li>
        <li>
          <strong>Reconstruction :</strong> mémoriser <code>suiv[i] ← j</code> à chaque amélioration puis suivre la chaîne depuis <code>argmax L[i]</code>.
        </li>
      </ul>
    </Callout>
  </div>
);
