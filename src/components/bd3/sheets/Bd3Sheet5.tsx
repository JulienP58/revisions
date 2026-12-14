import React from 'react';
import { MathFormula } from '../../MathText';
import { Cloze } from '../../Cloze';
import {
  Callout,
  FormulaCard,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { BPlusAfterInsert8Svg, BPlusFig1Svg } from '../Bd3Visuals';

export const Bd3Sheet5: React.FC<{ cloze: boolean; onOpenCalc?: () => void }> = ({
  cloze,
  onOpenCalc,
}) => (
  <div className="space-y-8">
    {/* 1. Taxonomie des index */}
    <section className="space-y-4">
      <SectionHeading
        id="b5-types"
        num="01"
        title="Les 5 Types d’Index (TD 5 Ex 1)"
        subtitle="Primaire vs Secondaire, Dense vs Clairsemé, et Multiniveaux."
      />

      <SheetTable
        headers={['Type d’index', 'Définition précise', 'Exemple / Contrainte']}
        rows={[
          [<strong>Index primaire</strong>, 'Index construit sur l’attribut (clé) selon lequel le fichier de données est physiquement TRIÉ.', 'Au plus 1 index primaire par table (ex. trié par id_auteur).'],
          [<strong>Index secondaire</strong>, 'Index sur un attribut selon lequel le fichier de données N’est PAS trié.', 'Plusieurs possibles par table (ex. index sur nom ou labo). Obligatoirement DENSE !'],
          [<strong>Index dense</strong>, 'Contient une entrée (clé, pointeur) pour CHAQUE tuple (ou valeur de clé) du fichier.', 'Indispensable pour tout index secondaire ; répond plus vite aux tests d’existence.'],
          [<strong>Index clairsemé</strong>, 'Contient une seule entrée par BLOC disque (la 1re clé du bloc).', 'Beaucoup plus compact, mais exige un fichier physiquement trié (donc primaire) !'],
          [<strong>Index multiniveaux</strong>, 'Index construit par-dessus un autre index (pour réduire le nb d’accès disque sur un gros index).', 'L’arbre B+ est un index multiniveaux équilibré et dynamique !'],
        ]}
      />
    </section>

    {/* 2. Formules Arbres B+ */}
    <section className="space-y-4">
      <SectionHeading
        id="b5-bplus"
        num="02"
        title="Arbres B+ (Garcia-Molina, Ullman & Widom) : Formules Min / Max"
        subtitle="Soit n le nombre maximal de clés stockées dans un bloc (nœud) de l’arbre B+."
      />

      <SheetTable
        headers={['Type de nœud', 'Nb pointeurs MAX', 'Nb pointeurs MIN', 'Nb clés MIN']}
        monoCols={[1, 2, 3]}
        rows={[
          [<strong>Racine (non feuille)</strong>, 'n + 1', '2', '1'],
          [<strong>Nœud intermédiaire</strong>, 'n + 1', '⌈(n + 1) / 2⌉', '⌈(n + 1) / 2⌉ − 1'],
          [<strong>Feuille</strong>, 'n données + 1 suiv.', '⌊(n + 1) / 2⌋ données (+1 suiv.)', '⌊(n + 1) / 2⌋ (= ⌈n / 2⌉)'],
        ]}
      />

      <div className="grid gap-3 md:grid-cols-2">
        <FormulaCard
          title="Capacité d’un bloc disque B octets (TD 5 Q10)"
          tex="k\cdot n + p\cdot (n + 1) \le B \implies n = \left\lfloor \frac{B - p}{k + p} \right\rfloor"
          cloze={cloze}
          accent="text-amber-600 dark:text-amber-400"
          note="k = taille d’une clé, p = taille d’un pointeur. Ex. B = 8192 o, k = 4, p = 4 ⇒ 8n + 4 ≤ 8192 ⇒ n = 1023 clés !"
        />
        <FormulaCard
          title="Routage dans un bloc interne [k1 | k2 | k3] (TD 5 Q7)"
          tex="P_0 : k < k_1 \quad|\quad P_1 : k_1 \le k < k_2 \quad|\quad P_2 : k_2 \le k < k_3 \quad|\quad P_3 : k \ge k_3"
          cloze={cloze}
          accent="text-violet-600 dark:text-violet-400"
          note="Règle d’or B+ : la valeur égale au séparateur part toujours vers le pointeur de DROITE (≥) !"
        />
      </div>

      <Callout type="trap" title="Piège classique B+ : Copy-Up (feuille) vs Push-Up (nœud interne) !">
        <p>
          Quand une <strong>FEUILLE</strong> déborde et éclate en deux, la plus petite clé de la moitié droite est{' '}
          <Cloze active={cloze}><strong>COPIÉE</strong></Cloze> dans le parent (elle RESTE présente dans la feuille, car
          les feuilles contiennent TOUTES les clés !). Quand un <strong>NŒUD INTERNE ou la RACINE</strong> éclate, la clé
          médiane est <Cloze active={cloze}><strong>DÉPLACÉE (Push-Up)</strong></Cloze> vers le parent sans rester dans
          ses fils internes !
        </p>
      </Callout>
    </section>

    {/* 3. Exemple visuel Fig 1 */}
    <section className="space-y-4">
      <SectionHeading
        id="b5-fig1"
        num="03"
        title="Insertions & Suppressions sur la Figure 1 (TD 5 Q11–Q14)"
        subtitle="Visualisation exacte avant et après insertions successives de 28, 20 et 8."
      />

      <BPlusFig1Svg />

      <WorkedExample
        title="Insertions successives de 28, 20 puis 8 — TD 5 Q11"
        prompt={
          <p>
            Partir de l’arbre B+ de la Figure 1 (<MathFormula tex="n = 4" />) et insérer successivement les clés{' '}
            <strong>28</strong>, <strong>20</strong> puis <strong>8</strong>.
          </p>
        }
      >
        <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm">
          <li><strong>Insert 28 :</strong> entre dans la 3e feuille <code>[24*, 27*, 29*, _]</code> → <code>[24*, 27*, 28*, 29*]</code> (pas de split).</li>
          <li><strong>Insert 20 :</strong> la 2e feuille <code>[14*, 16*, 19*, 22*]</code> déborde → split en <code>[14*, 16*]</code> et <code>[19*, 20*, 22*]</code> ; <strong>Copy-Up de 19</strong> → racine devient <code>[14 | 19 | 24 | 33]</code> (désormais pleine !).</li>
          <li><strong>Insert 8 :</strong> la 1re feuille <code>[2*, 3*, 5*, 7*]</code> déborde → split en <code>[2*, 3*]</code> et <code>[5*, 7*, 8*]</code> ; Copy-Up de <strong>5</strong> dans la racine pleine <code>[5 | 14 | 19 | 24 | 33]</code> → <strong>Push-Up de 19</strong> dans une nouvelle racine <code>[19]</code> pointant sur <code>[5 | 14]</code> et <code>[24 | 33]</code> !</li>
        </ol>
        <BPlusAfterInsert8Svg />
      </WorkedExample>

      <MiniExercise
        title="Capacité d’un arbre B+ à 3 niveaux (TD 5 Q8–Q9)"
        onOpenCalc={onOpenCalc}
        prompt={
          <p>
            Un arbre B+ possède 2 niveaux <em>sans compter la racine</em> (donc racine → internes → feuilles) avec{' '}
            <MathFormula tex="n = 5" /> clés par bloc. Calculer le nombre maximal et minimal de clés indexées.
          </p>
        }
        solution={
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Max :</strong> racine = 6 ptrs → 6 internes × 6 ptrs = 36 feuilles × 5 clés ={' '}
              <strong>180 clés</strong>.
            </li>
            <li>
              <strong>Min :</strong> racine = 2 ptrs → 2 internes × <MathFormula tex="\lceil 6/2 \rceil = 3" /> ptrs = 6
              feuilles × <MathFormula tex="\lfloor 6/2 \rfloor = 3" /> clés = <strong>18 clés</strong>.
            </li>
          </ul>
        }
      />
    </section>
  </div>
);
