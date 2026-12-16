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

export const Asd3Sheet5: React.FC<{ cloze: boolean; onOpenCalc?: () => void }> = ({
  cloze,
  onOpenCalc,
}) => (
  <div className="space-y-8">
    {/* 01 - Algorithmes gloutons & Sélection d'intervalles */}
    <SectionHeading
      id="a5-gloutons"
      num="01"
      title="Algorithmes gloutons : sélection d’intervalles, preuve d’échange et stations-service"
      subtitle="Feuille 7 Exercices 1 et 3 — Critère glouton optimal, contre-exemples et preuve d’optimalité."
    />

    <CourseBlock title="Principe fondamental d’un algorithme glouton">
      <p>
        Un algorithme <strong>glouton</strong> (<em>greedy</em>) construit une solution pas à pas en choisissant à
        chaque étape l’option localement la plus prometteuse selon un critère fixé à l’avance, <strong>sans jamais
        revenir en arrière</strong>. C’est rapide et simple à coder, mais dangereux : un mauvais critère glouton produit
        une solution sous-optimale.
      </p>
      <p>
        En examen, retenez la règle asymétrique suivante : pour <strong>réfuter</strong> un critère glouton (ex. trier
        des intervalles par début croissant ou durée croissante), un seul <strong>contre-exemple</strong> suffit ; pour{' '}
        <strong>prouver</strong> qu’un critère glouton est optimal, on utilise la méthode d’<strong>échange</strong>{' '}
        (montrer qu’on peut remplacer le premier choix d’une solution optimale quelconque par le choix glouton sans
        dégrader la solution).
      </p>
    </CourseBlock>

    <SheetTable
      headers={['Problème (Feuille 7)', 'Critère glouton optimal', 'Critère piège à éviter (contre-exemple)', 'Complexité']}
      monoCols={[3]}
      rows={[
        [
          'Location de voiture / Intervalles (Ex. 1)',
          <Cloze key="g1" active={cloze}>Trier par date de FIN f[j] croissante et prendre si d[j] ≥ dernièreFin</Cloze>,
          'Tri par début ([5,23], [6,8], [9,11]) ou tri par durée ([1,6], [5,7], [6,11])',
          'O(n log n)',
        ],
        [
          'Arbre Couvrant Minimum — ACM (Ex. 2)',
          'Kruskal (arêtes par poids croissant sans cycle) ou Prim (arête min sortant de l’arbre)',
          'Prendre les arêtes les plus légères sans tester les cycles',
          'O(m log n)',
        ],
        [
          'Stations-service, autonomie n (Ex. 3)',
          <Cloze key="g2" active={cloze}>Rouler au maximum et ne s’arrêter qu’avant une étape dépassant l’autonomie restante</Cloze>,
          'S’arrêter systématiquement à mi-réservoir ou à chaque station',
          'Θ(k)',
        ],
      ]}
    />

    <WorkedExample
      tag="Feuille 7 · Exercice 1"
      title="Algorithme et preuve d’optimalité (argument d’échange) pour la sélection d’intervalles"
      prompt={
        <p>
          Écrire l’algorithme glouton maximisant le nombre d’intervalles compatibles <code>[d[j], f[j]]</code> et
          rédiger en 3 points l’argument d’échange prouvant son optimalité.
        </p>
      }
    >
      <CodeBlock
        label="Sélection d’intervalles — Tri par fin croissante en O(n log n)"
        langColor="text-sky-200"
        code={`Fonction SelectionIntervalles(I[1..n]) -> ensemble
  Trier I par date de fin f[j] croissante        // O(n log n)
  S ← { I[1] }
  derniereFin ← f[1]
  Pour j de 2 à n faire                          // Θ(n)
    Si d[j] ≥ derniereFin alors
      S ← S ∪ { I[j] }
      derniereFin ← f[j]
  retourner S`}
      />
      <KeyPointsList
        title="Comment rédiger la preuve d’échange en examen (4 lignes imparables)"
        ordered
        items={[
          {
            lead: 'Premier choix glouton',
            text: 'Soit g₁ l’intervalle choisi en premier par l’algorithme glouton (celui qui finit le plus tôt : f(g₁) minimal).',
          },
          {
            lead: 'Solution optimale quelconque',
            text: 'Soit O = {o₁, o₂, …, o_k} une solution optimale triée par date de fin croissante.',
          },
          {
            lead: 'Échange sans conflit',
            text: 'Comme f(g₁) ≤ f(o₁) ≤ d(o₂), remplacer o₁ par g₁ donne O’ = {g₁, o₂, …, o_k}, qui reste compatible et conserve exactement la même taille k (donc reste optimale).',
          },
          {
            lead: 'Récurrence sur le reste',
            text: 'Par sous-structure optimale, on répète cet échange sur le sous-problème des intervalles démarrant après f(g₁) jusqu’à obtenir la solution gloutonne.',
          },
        ]}
      />
    </WorkedExample>

    {/* 02 - Arbre Couvrant Minimum : Kruskal vs Prim */}
    <SectionHeading
      id="a5-acm"
      num="02"
      title="Arbre Couvrant de Poids Minimum (ACM) : Kruskal contre Prim"
      subtitle="Feuille 7 Exercice 2 — Deux stratégies gloutonnes optimales pour relier n sommets au coût minimal."
    />

    <CourseBlock title="Kruskal ou Prim : même résultat optimal, deux façons de construire l’arbre">
      <p>
        Étant donné un graphe connexe non orienté pondéré à <MathFormula tex="n" /> sommets et <MathFormula tex="m" />{' '}
        arêtes, un <strong>Arbre Couvrant Minimum (ACM)</strong> est un sous-graphe connexe sans cycle contenant tous
        les sommets — il possède donc toujours exactement <strong><MathFormula tex="n - 1" /> arêtes</strong> — dont la
        somme des poids est minimale.
      </p>
    </CourseBlock>

    <SheetTable
      headers={['Critère', 'Algorithme de Kruskal', 'Algorithme de Prim']}
      rows={[
        [
          <strong>Idée gloutonne</strong>,
          'Trier TOUTES les arêtes par poids croissant et ajouter chaque arête reliant deux composantes différentes (pas de cycle).',
          'Partir d’un sommet source s₀ et ajouter à chaque étape l’arête la plus légère reliant un sommet déjà dans l’arbre à un sommet hors de l’arbre.',
        ],
        [
          <strong>Forme intermédiaire</strong>,
          'Une forêt (plusieurs arbres séparés qui fusionnent progressivement).',
          'Toujours un unique arbre connexe qui grandit sommet par sommet.',
        ],
        [
          <strong>Structure clé</strong>,
          'Tri des arêtes + Union-Find (classes d’équivalence pour détecter les cycles en quasi O(1)).',
          'File de priorité (tas binaire) des sommets hors de l’arbre, priorisés par la meilleure arête incidente.',
        ],
        [
          <strong>Complexité</strong>,
          <Cloze key="ck" active={cloze}>O(m log m) = O(m log n) — idéal sur graphes CREUX</Cloze>,
          <Cloze key="cp" active={cloze}>O(m log n) avec tas binaire (ou O(n²) sans tas sur graphes DENSES)</Cloze>,
        ],
      ]}
    />

    {/* 03 - Codage de Huffman & Fibonacci */}
    <SectionHeading
      id="a5-huffman"
      num="03"
      title="Codage de Huffman, suite de Fibonacci et Huffman canonique"
      subtitle="Feuille 8 Exercices 1 à 3 — Codes préfixes optimaux, construction en O(n log n) et décodage."
    />

    <CourseBlock title="Pourquoi le codage de Huffman compresse-t-il sans ambiguïté ?">
      <p>
        L’idée du <strong>codage de Huffman</strong> est d’attribuer des mots de code <strong>courts aux symboles
        fréquents</strong> et des codes plus longs aux symboles rares. Pour décoder un flux binaire en une seule passe
        sans séparateur, le code doit être <strong>préfixe</strong> : aucun mot de code n’est le préfixe d’un autre, ce
        qui revient à placer tous les symboles uniquement aux <strong>feuilles</strong> d’un arbre binaire.
      </p>
      <p>
        <strong>Astuce de calcul ultra-rapide en examen :</strong> la longueur totale compressée{' '}
        <MathFormula tex="\sum f_i \cdot \ell_i" /> est toujours exactement égale à la{' '}
        <strong>somme des poids de tous les nœuds internes</strong> créés lors des fusions !
      </p>
    </CourseBlock>

    <CodeBlock
      label="Algorithme de Huffman — Construction avec file de priorité (tas min) en O(n log n)"
      langColor="text-indigo-200"
      code={`Fonction Huffman(symboles[1..n], freq[1..n]) -> Arbre
  T ← TasMin()
  Pour i de 1 à n faire
    Inserer(T, Feuille(symboles[i], poids = freq[i]))   // n insertions
  Tant que Taille(T) > 1 faire                          // n - 1 fusions
    a ← ExtraireMin(T)                                  // O(log n)
    b ← ExtraireMin(T)                                  // O(log n)
    Inserer(T, Noeud(gauche = a, droite = b, poids = a.poids + b.poids))
  retourner ExtraireMin(T)`}
    />

    <div className="grid gap-3 md:grid-cols-2">
      <FormulaCard
        title="Cas extrême : fréquences de Fibonacci (Feuille 8 Ex. 1)"
        tex="\sum_{i=1}^{k} F(i) = F(k+2) - 1 < F(k+2) \implies \text{peigne de hauteur } n-1"
        cloze={cloze}
        accent="text-indigo-700 dark:text-indigo-400"
        note="La somme des k premiers poids reste toujours strictement inférieure au poids suivant : l’arbre dégénère en peigne ! Pour n = 8 (54 caractères), on passe de 162 bits (fixe sur 3 bits) à 132 bits (gain de 30 bits)."
      />
      <FormulaCard
        title="Codage de Huffman canonique (Feuille 8 Ex. 2)"
        tex="\text{code}_{i+1} = (\text{code}_i + 1) \ll (\ell_{i+1} - \ell_i)"
        cloze={cloze}
        accent="text-sky-700 dark:text-sky-400"
        note="On ne transmet que les longueurs ℓ (pas l’arbre). En triant par longueur croissante puis ordre alphabétique, cette formule reconstruit exactement les codes côté décodeur."
      />
    </div>

    <WorkedExample
      tag="Feuille 8 · Exercice 2"
      title="Reconstruire le code de Huffman canonique et décoder S = 1110111111100"
      prompt={
        <p>
          Notes <code>C : 0,55</code>, <code>B : 0,20</code>, <code>A : 0,10</code>, <code>E : 0,07</code>,{' '}
          <code>D : 0,06</code>, <code>F : 0,02</code>. L’en-tête transmet <code>min = 1</code>, <code>max = 5</code> et
          les effectifs par longueur <code>1, 1, 1, 1, 2</code>. Reconstruire les codes et décoder{' '}
          <code>S = 1110111111100</code>.
        </p>
      }
    >
      <SheetTable
        headers={['Note (fréquence)', 'Longueur ℓ', 'Calcul canonique', 'Code binaire']}
        monoCols={[1, 2, 3]}
        rows={[
          ['C (0,55)', '1', 'Initialisation à 0 sur 1 bit', '0'],
          ['B (0,20)', '2', '(0 + 1) << (2 − 1) = 1 << 1', '10'],
          ['A (0,10)', '3', '(10 + 1) << (3 − 2) = 11 << 1', '110'],
          ['E (0,07)', '4', '(110 + 1) << (4 − 3) = 111 << 1', '1110'],
          ['D (0,06)', '5', '(1110 + 1) << (5 − 4) = 1111 << 1', '11110'],
          ['F (0,02)', '5', '11110 + 1 (même longueur ⇒ pas de décalage)', '11111'],
        ]}
      />
      <p>
        <strong>Décodage de <code>1110111111100</code> :</strong> <code>1110</code> (<strong>E</strong>) ·{' '}
        <code>11111</code> (<strong>F</strong>) · <code>110</code> (<strong>A</strong>) · <code>0</code> (
        <strong>C</strong>) ⇒{' '}
        <Cloze active={cloze}>
          <strong><code>EFAC</code></strong>
        </Cloze>
        .
      </p>
    </WorkedExample>

    <MiniExercise
      title="Calculer le gain d’une compression de Huffman sur trois symboles"
      onOpenCalc={onOpenCalc}
      prompt={
        <p>
          Calculer la taille compressée par Huffman pour trois blocs de 2 bits de fréquences{' '}
          <code>00 : 25</code>, <code>10 : 24</code> et <code>01 : 1</code> (Feuille 8, Ex. 3), et le pourcentage de
          bits économisé par rapport au codage fixe sur 2 bits.
        </p>
      }
      solution={
        <div className="space-y-1.5">
          <p>
            Fusion 1 : <code>01</code> (1) + <code>10</code> (24) = nœud interne de poids <strong>25</strong>. Fusion 2 :
            ce nœud (25) + <code>00</code> (25) = racine de poids <strong>50</strong>.
          </p>
          <p>
            Taille compressée = somme des nœuds internes = <code>25 + 50 = 75 bits</code> (ou{' '}
            <code>25×1 + 24×2 + 1×2 = 75</code>) contre <code>50 × 2 = 100 bits</code> en codage fixe, soit un gain de{' '}
            <strong>25 %</strong>.
          </p>
        </div>
      }
    />

    <Callout type="exam" title="Checklist réflexe d’examen — Chapitre 5 (Gloutons, ACM & Huffman)">
      <ul className="list-disc pl-5 space-y-1">
        <li>Intervalles : toujours trier par <strong>fin croissante</strong> (jamais par début ni par durée !).</li>
        <li>ACM : vérifier à la fin que votre arbre contient exactement <strong>n − 1 arêtes</strong> et aucun cycle.</li>
        <li>Huffman : toujours vérifier que le coût total = somme des <code>freq × longueur</code> = somme des poids des <strong>nœuds internes</strong>.</li>
      </ul>
    </Callout>
  </div>
);
