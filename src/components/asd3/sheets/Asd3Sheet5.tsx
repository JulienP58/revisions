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
import { HuffmanTreeSvg } from '../Asd3SheetVisuals';

export const Asd3Sheet5: React.FC<{ cloze: boolean; onOpenCalc?: () => void }> = ({
  cloze,
  onOpenCalc,
}) => (
  <div className="space-y-8">
    <ChapterTldr
      subject="asd3"
      what="Compresser des données sans perte en donnant des codes binaires courts aux symboles fréquents et longs aux symboles rares via un arbre binaire préfixe optimal."
      why="Réduire drastiquement la taille d’un fichier tout en garantissant un décodage unique bit par bit sans séparateur (et sans même transmettre l’arbre en version canonique)."
      example="Pour les blocs 00 (25×), 10 (24×) et 01 (1×), Huffman donne 0, 11 et 10 : le fichier passe de 100 bits (codage fixe) à 75 bits (somme des nœuds internes 25 + 50), soit 25 % de gain."
    />

    {/* 01 - Codage de Huffman : principe & construction */}
    <SectionHeading
      id="a5-huffman"
      num="01"
      title="Codage de Huffman : codes préfixes et construction en O(n log n)"
      subtitle="Feuille 8 — Attribuer les codes courts aux symboles fréquents sans ambiguïté de décodage."
    />

    <CourseBlock title="Pourquoi le codage de Huffman compresse-t-il sans ambiguïté ?">
      <p>
        L’idée du <strong>codage de Huffman</strong> est d’attribuer des mots de code <strong>courts aux symboles
        fréquents</strong> et des codes plus longs aux symboles rares. Pour décoder un flux binaire en une seule passe
        sans séparateur, le code doit être <strong>préfixe</strong> : aucun mot de code n’est le préfixe d’un autre, ce
        qui revient exactement à placer tous les symboles uniquement aux <strong>feuilles</strong> d’un arbre binaire
        (branche gauche = <code>0</code>, branche droite = <code>1</code>).
      </p>
      <p>
        <strong>Astuce de calcul ultra-rapide en examen :</strong> la longueur totale compressée{' '}
        <MathFormula tex="\sum_{i=1}^n f_i \cdot \ell_i" /> est toujours exactement égale à la{' '}
        <strong>somme des poids de tous les nœuds internes</strong> créés lors des <MathFormula tex="n - 1" /> fusions !
      </p>
    </CourseBlock>

    <HuffmanTreeSvg />

    <div className="grid gap-3 md:grid-cols-2">
      <CodeBlock
        label="Construction de l’arbre de Huffman (Tas min) — O(n log n)"
        langColor="text-indigo-200"
        code={`Fonction Huffman(symboles[1..n], freq[1..n]) -> Arbre
  T ← TasMin()
  Pour i de 1 à n faire
    Inserer(T, Feuille(symboles[i], poids = freq[i]))
  Tant que Taille(T) > 1 faire            // n - 1 fusions
    a ← ExtraireMin(T)                    // O(log n)
    b ← ExtraireMin(T)                    // O(log n)
    Inserer(T, Noeud(a, b, a.poids + b.poids))
  retourner ExtraireMin(T)`}
      />
      <CodeBlock
        label="Décodage d’un flux binaire en une passe — O(|bits|)"
        langColor="text-emerald-200"
        code={`Fonction Decoder(racine, bits[1..L]) -> Texte
  cur ← racine ;  sortie ← ""
  Pour i de 1 à L faire
    Si bits[i] = '0' alors cur ← cur.gauche
    Sinon                  cur ← cur.droit
    Si EstFeuille(cur) alors
      sortie ← sortie + cur.symbole
      cur ← racine                        // Retour à la racine !
  retourner sortie`}
      />
    </div>

    <KeyPointsList
      title="Propriétés fondamentales de l’arbre de Huffman"
      items={[
        {
          lead: 'Arbre binaire strict (localement complet)',
          text: 'Chaque nœud interne possède exactement 2 fils. Un arbre de Huffman à n feuilles possède donc exactement n − 1 nœuds internes et 2n − 1 nœuds au total.',
        },
        {
          lead: 'Complexité temporelle',
          text: 'Avec un tas min (file de priorité), chaque extraction et insertion coûte O(log n), soit Θ(n log n) au total. Sans tas (recherche linéaire du min à chaque fusion), le coût monte à Θ(n²).',
        },
        {
          lead: 'Optimalité du code préfixe',
          text: 'Parmi tous les codes préfixes binaires pour une distribution de fréquences donnée, l’arbre de Huffman minimise la longueur moyenne pondérée Σ fᵢ · ℓᵢ.',
        },
      ]}
    />

    {/* 02 - Fibonacci, Huffman canonique & Compression par blocs */}
    <SectionHeading
      id="a5-canonique"
      num="02"
      title="Fréquences de Fibonacci, Huffman canonique et compression par blocs"
      subtitle="Feuille 8 Exercices 1 à 3 — Cas dégénéré en peigne, reconstruction sans transmettre l’arbre et blocs."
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
      title="Calculer le gain d’une compression de Huffman par blocs de 2 bits"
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

    <Callout type="exam" title="Checklist réflexe d’examen — Chapitre 5 (Codage de Huffman)">
      <ul className="list-disc pl-5 space-y-1">
        <li>Toujours fusionner les <strong>2 plus petits poids</strong> disponibles dans la file de priorité (tas min → <code>O(n log n)</code>).</li>
        <li>Double vérification systématique : <strong>coût total</strong> = <code>Σ freq × longueur</code> = <strong>somme des poids des nœuds internes</strong>.</li>
        <li>Huffman canonique : trier par <strong>longueur croissante</strong> puis <strong>ordre alphabétique</strong> avant d’appliquer <code>(code + 1) &lt;&lt; (ℓᵢ₊₁ − ℓᵢ)</code>.</li>
      </ul>
    </Callout>
  </div>
);
