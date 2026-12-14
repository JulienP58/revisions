import React from 'react';
import {
  Callout,
  CourseBlock,
  FormulaCard,
  KeyPointsList,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { Cloze } from '../../Cloze';

export const Asd3Sheet5: React.FC<{ cloze: boolean; onOpenCalc?: () => void }> = ({
  cloze,
  onOpenCalc,
}) => (
  <div className="space-y-8">
    {/* 01 - Algorithmes gloutons & Sélection d'intervalles */}
    <SectionHeading
      id="a5-gloutons"
      num="01"
      title="Algorithmes gloutons : sélection d’intervalles, stations-service et ACM"
      subtitle="Feuille 7 Exercices 1 à 3 — Comprendre la stratégie gloutonne, ses preuves d’optimalité et ses pièges."
    />

    <CourseBlock title="Principe fondamental d’un algorithme glouton">
      <p>
        Un algorithme <strong>glouton</strong> (<em>greedy</em>) construit une solution globale pas à pas en prenant, à
        chaque décision, le choix qui paraît localement le meilleur selon un critère fixé à l’avance, <strong>sans
        jamais remettre en cause ses décisions passées</strong>. Cette absence de retour arrière rend les algorithmes
        gloutons particulièrement simples et rapides, mais elle impose une vigilance constante : un mauvais critère
        local conduit souvent à une solution sous-optimale.
      </p>
      <p>
        Pour prouver qu’un algorithme glouton est optimal, on vérifie qu’il respecte la propriété du{' '}
        <strong>choix glouton</strong> (il existe toujours une solution optimale qui contient le premier choix glouton)
        ainsi que la <strong>sous-structure optimale</strong> (une fois ce premier choix fixé, le reste du problème se
        ramène à un sous-problème de même nature). À l’inverse, pour montrer qu’un critère glouton échoue, il suffit
        d’exhiber un seul <strong>contre-exemple</strong>.
      </p>
    </CourseBlock>

    <KeyPointsList
      title="Schéma général d’un algorithme glouton (Cours et Feuille 7)"
      ordered
      items={[
        {
          lead: 'Trier les candidats',
          text: 'Ordonner les éléments d’entrée selon le critère glouton choisi (par exemple par date de fin croissante pour des intervalles, ou par poids croissant pour des arêtes).',
        },
        {
          lead: 'Initialiser la solution',
          text: 'Partir d’un ensemble solution vide S ← ∅.',
        },
        {
          lead: 'Sélectionner sans retour arrière',
          text: (
            <>
              Parcourir chaque candidat <code>c</code> dans l’ordre trié : si{' '}
              <Cloze active={cloze}>
                <code>S ∪ {'{c}'}</code> reste une <strong>solution partielle réalisable</strong> (sans chevauchement ni
                cycle)
              </Cloze>
              , alors on ajoute définitivement <code>c</code> à <code>S</code>.
            </>
          ),
        },
      ]}
    />

    <SheetTable
      headers={['Problème (Feuille 7)', 'Critère glouton optimal', 'Critère piège à éviter', 'Complexité']}
      monoCols={[3]}
      rows={[
        [
          'Location de voiture / Intervalles (Exercice 1)',
          <Cloze key="g1" active={cloze}>Trier par date de fin f[j] croissante et accepter si d[j] ≥ dernièreFin</Cloze>,
          'Trier par date de début croissante (échoue sur [5,23], [6,8], [9,11]) ou par durée la plus courte',
          'O(n log n)',
        ],
        [
          'Réseau des 8 villages — ACM (Exercice 2)',
          'Kruskal (arêtes par poids croissant sans créer de cycle) ou Prim (arête minimale reliant l’arbre au reste)',
          'Sélectionner les arêtes les plus légères sans contrôler l’apparition de cycles',
          'O(m log n)',
        ],
        [
          'Stations-service avec autonomie n (Exercice 3)',
          <Cloze key="g2" active={cloze}>Rouler le plus loin possible et ne faire le plein que si le carburant restant est inférieur à d[i+1]</Cloze>,
          'S’arrêter de manière préventive dès que le réservoir atteint la moitié',
          'Θ(k)',
        ],
      ]}
    />

    <Callout type="tip" title="Pourquoi le tri par date de fin fonctionne-t-il pour les intervalles ?">
      <p>
        Choisir en premier la demande qui se termine le plus tôt laisse mécaniquement le <strong>maximum de temps libre
        restant</strong> pour placer toutes les demandes suivantes. Une fois les <code>n</code> intervalles triés en{' '}
        <code>O(n log n)</code>, chaque test de compatibilité <code>d[j] ≥ dernièreFin</code> s’effectue en temps
        constant <code>O(1)</code>.
      </p>
    </Callout>

    {/* 02 - Codage de Huffman & Fibonacci */}
    <SectionHeading
      id="a5-huffman"
      num="02"
      title="Codage de Huffman, suite de Fibonacci et Huffman canonique"
      subtitle="Feuille 8 Exercices 1 à 3 — Compression sans perte par codes préfixes optimaux."
    />

    <CourseBlock title="Pourquoi le codage de Huffman compresse-t-il sans ambiguïté ?">
      <p>
        Dans un codage à longueur fixe, chaque symbole occupe le même nombre de bits quelle que soit sa fréquence
        d’apparition. L’idée du <strong>codage de Huffman</strong> consiste à attribuer des mots de code{' '}
        <strong>courts aux symboles très fréquents</strong> et des mots de code plus longs aux symboles rares, afin de
        minimiser la taille totale du message compressé.
      </p>
      <p>
        Pour pouvoir décoder le flux binaire d’un seul passage sans séparateur, le code doit être{' '}
        <strong>préfixe</strong> : aucun mot de code ne doit être le début d’un autre. Cette propriété correspond
        exactement à un arbre binaire dont tous les symboles sont placés uniquement sur les <strong>feuilles</strong>.
        L’algorithme glouton de Huffman construit cet arbre de bas en haut en fusionnant à chaque étape les{' '}
        <strong>deux arbres de plus faible poids</strong>, jusqu’à obtenir une unique racine.
      </p>
    </CourseBlock>

    <div className="grid gap-3 md:grid-cols-2">
      <FormulaCard
        title="Cas extrême : fréquences de Fibonacci (Feuille 8 Ex. 1)"
        tex="\sum_{i=1}^{k} F(i) = F(k+2) - 1 < F(k+2) \implies \text{arbre peigne de hauteur } n-1"
        cloze={cloze}
        accent="text-indigo-700 dark:text-indigo-400"
        note="Comme la somme des k premiers poids reste toujours inférieure au poids suivant, chaque fusion reste la plus petite : l’arbre dégénère en peigne. Pour n = 8 (total 54 caractères), on passe de 162 bits en codage fixe à 132 bits avec Huffman, soit un gain de 30 bits."
      />
      <FormulaCard
        title="Codage de Huffman canonique (Feuille 8 Ex. 2)"
        tex="\text{code}_{i+1} = (\text{code}_i + 1) \ll (\ell_{i+1} - \ell_i)"
        cloze={cloze}
        accent="text-sky-700 dark:text-sky-400"
        note="Au lieu de transmettre tout l’arbre dans l’en-tête du fichier compressé, on ne transmet que les longueurs des codes. En triant les symboles par longueur croissante puis ordre alphabétique, cette formule reconstruit exactement les mêmes codes binaires côté décodeur."
      />
    </div>

    <WorkedExample
      tag="Feuille 8 · Exercice 2"
      title="Reconstruire le code de Huffman canonique et décoder S = 1110111111100"
      prompt={
        <p>
          Les notes <code>A..F</code> ont pour probabilités <code>C : 0,55</code>, <code>B : 0,20</code>,{' '}
          <code>A : 0,10</code>, <code>E : 0,07</code>, <code>D : 0,06</code> et <code>F : 0,02</code>. L’en-tête
          transmet <code>min = 1</code>, <code>max = 5</code> et la distribution de longueurs{' '}
          <code>1, 1, 1, 1, 2</code>. Reconstruire la table canonique puis décoder le message binaire{' '}
          <code>S = 1110111111100</code>.
        </p>
      }
    >
      <p>
        On classe d’abord les symboles par longueur croissante (les symboles les plus fréquents reçoivent les longueurs
        les plus petites), puis par ordre alphabétique à longueur égale (ici <code>D</code> précède <code>F</code> pour
        la longueur 5). On initialise le premier code à <code>0</code> sur 1 bit, puis on applique systématiquement
        l’incrémentation de 1 suivie du décalage à gauche lorsque la longueur augmente :
      </p>
      <SheetTable
        headers={['Note (fréquence)', 'Longueur ℓ', 'Calcul canonique étape par étape', 'Code binaire']}
        monoCols={[1, 2, 3]}
        rows={[
          ['C (0,55)', '1', 'Initialisation à zéro sur 1 bit', '0'],
          ['B (0,20)', '2', '(0 + 1) << (2 − 1) = 1 << 1 = 10', '10'],
          ['A (0,10)', '3', '(10 + 1) << (3 − 2) = 11 << 1 = 110', '110'],
          ['E (0,07)', '4', '(110 + 1) << (4 − 3) = 111 << 1 = 1110', '1110'],
          ['D (0,06)', '5', '(1110 + 1) << (5 − 4) = 1111 << 1 = 11110', '11110'],
          ['F (0,02)', '5', '11110 + 1 = 11111 (aucun décalage car ℓ ne change pas)', '11111'],
        ]}
      />
      <p>
        <strong>Décodage pas à pas de <code>1110111111100</code> :</strong> en lisant de gauche à droite, les préfixes
        reconnus de manière unique sont <code>1110</code> (qui donne <strong>E</strong>), puis <code>11111</code> (qui
        donne <strong>F</strong>), puis <code>110</code> (qui donne <strong>A</strong>), et enfin <code>0</code> (qui
        donne <strong>C</strong>). Le message décodé est donc{' '}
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
          Calculer la taille compressée par l’algorithme de Huffman pour trois blocs de 2 bits apparaissant avec les
          fréquences suivantes : <code>00 : 25</code>, <code>10 : 24</code> et <code>01 : 1</code> (Feuille 8,
          Exercice 3). Quel pourcentage de bits économise-t-on par rapport à un codage fixe sur 2 bits ?
        </p>
      }
      solution={
        <div className="space-y-1.5">
          <p>
            On fusionne d’abord les deux symboles les moins fréquents : <code>01</code> (poids 1) et <code>10</code>{' '}
            (poids 24), ce qui crée un nœud interne de poids 25. On fusionne ensuite ce nœud de poids 25 avec{' '}
            <code>00</code> (poids 25) pour obtenir la racine de poids 50.
          </p>
          <p>
            Le symbole <code>00</code> est donc codé sur 1 bit, tandis que <code>10</code> et <code>01</code> sont
            codés sur 2 bits. La taille totale compressée vaut{' '}
            <code>25 × 1 + 24 × 2 + 1 × 2 = 25 + 48 + 2 = 75 bits</code> au lieu de <code>50 × 2 = 100 bits</code> en
            codage fixe, soit un gain de <strong>25 %</strong>.
          </p>
        </div>
      }
    />
  </div>
);
