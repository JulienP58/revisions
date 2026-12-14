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

export const Bd3Sheet3: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 1. SPI & SPDF */}
    <section className="space-y-4">
      <SectionHeading
        id="b3-qualite"
        num="01"
        title="Qualité d’une Décomposition : SPI & SPDF"
        subtitle="Les deux propriétés fondamentales évaluées sur toute décomposition (TD 3 Ex 1, 2, 5)."
      />

      <div className="grid gap-3 md:grid-cols-2">
        <FormulaCard
          title="SPI — Sans Perte d’Information"
          tex="\forall r \text{ instance de } R,\quad r = \pi_{R_1}(r) \bowtie \dots \bowtie \pi_{R_n}(r)"
          cloze={cloze}
          accent="text-purple-600 dark:text-purple-400"
          note="Pour 2 relations (critère de Heath) : SPI ⇔ (R1 ∩ R2) → R1  OU  (R1 ∩ R2) → R2. Pour réfuter SPI : exhiber 2 tuples dont la jointure crée des tuples parasites !"
        />
        <FormulaCard
          title="SPDF — Sans Perte de Dépendances"
          tex="(DF_1 \cup DF_2 \cup \dots \cup DF_n)^+ = DF^+"
          cloze={cloze}
          accent="text-violet-600 dark:text-violet-400"
          note="Où DFi est la projection de DF+ sur les attributs de Ri. Si une DF de DF ne peut plus être déduite à partir de ⋃ DFi, la décomposition est NON SPDF."
        />
      </div>
    </section>

    {/* 2. Bernstein vs Décomposition FNBC */}
    <section className="space-y-4">
      <SectionHeading
        id="b3-algos"
        num="02"
        title="Algorithme de Synthèse de Bernstein (3FN) vs Décomposition (FNBCK)"
        subtitle="Connaître les étapes exactes et les garanties de chaque algorithme."
      />

      <SheetTable
        headers={['Critère', 'Synthèse de Bernstein (3FN)', 'Décomposition (FNBCK)']}
        rows={[
          [<strong>Forme normale obtenue</strong>, '3FN garantie (parfois FNBCK)', 'FNBCK garantie'],
          [<strong>SPI (sans perte d’info)</strong>, <strong key="s1" className="text-emerald-600">OUI, toujours garanti</strong>, <strong key="s2" className="text-emerald-600">OUI, toujours garanti</strong>],
          [<strong>SPDF (préserve les DF)</strong>, <strong key="d1" className="text-emerald-600">OUI, toujours garanti</strong>, <strong key="d2" className="text-rose-600">NON garanti ! (peut perdre des DF)</strong>],
          [
            <strong>Étapes clés</strong>,
            '1) Couverture minimale. 2) Regrouper DF de même partie gauche X → Y en R(X, Y). 3) Supprimer schémas inclus. 4) Si aucune table ne contient une clé globale de R, AJOUTER une table formée d’une clé !',
            'Tant qu’une table Ri contient X → Y non triviale avec X non super-clé de Ri : couper Ri en R_a(X ∪ Y) et R_b(Ri − Y) (on garde X dans les deux → Heath ⇒ SPI !).',
          ],
        ]}
      />

      <Callout type="trap" title="Piège classique de Bernstein : oublier l’étape 4 (la table de clé) !">
        <p>
          Si vous créez uniquement une table par groupe de DF et qu’<strong>aucune table ne contient une clé globale de R</strong>,
          votre décomposition est SPDF et 3FN… mais <Cloze active={cloze}><strong>NON SPI</strong></Cloze> ! C’est
          exactement le cas dans TD 3 Ex 1 (ajout de <code>R3(nopers, datevt)</code>), Ex 4 (ajout de{' '}
          <code>R4(TITRE, NOMFEST, NOMACT)</code>) et Ex 5 (ajout de <code>R5(noe, projet)</code>).
        </p>
      </Callout>

      <WorkedExample
        title="Comparer SPI / SPDF sur les 3 cas de TD 3 Ex 2"
        prompt={
          <p>
            Soit <MathFormula tex="R(A,B,C,D)" />. Évaluer SPI et SPDF pour : (1){' '}
            <MathFormula tex="DF_1=\{B\to C;\; D\to A\}" />, <MathFormula tex="R_1(B,C), R_2(A,D)" /> ; (2){' '}
            <MathFormula tex="DF_2=\{AB\to C;\; C\to A;\; C\to D\}" />, <MathFormula tex="R_1(A,C,D), R_2(B,C)" />.
          </p>
        }
      >
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>Cas 1 :</strong> clé <MathFormula tex="\{B, D\}" />. Les deux DF sont dans <MathFormula tex="R_1" /> et{' '}
            <MathFormula tex="R_2" /> (<strong>SPDF</strong>), mais <MathFormula tex="R_1 \cap R_2 = \emptyset" /> ⇒{' '}
            <strong>NON SPI</strong> (il manque <MathFormula tex="R_3(B, D)" />).
          </li>
          <li>
            <strong>Cas 2 :</strong> clés <MathFormula tex="\{A,B\}" /> et <MathFormula tex="\{B,C\}" />.{' '}
            <MathFormula tex="R_1 \cap R_2 = \{C\}" /> et <MathFormula tex="C^+ = \{C,A,D\} = R_1" /> ⇒{' '}
            <strong>SPI (Heath)</strong> ! Mais <MathFormula tex="DF_1 = \{C\to A, C\to D\}" /> et{' '}
            <MathFormula tex="DF_2 = \emptyset" /> ne permettent plus de déduire <MathFormula tex="AB \to C" /> ⇒{' '}
            <strong>NON SPDF</strong> (exemple canonique du compromis FNBCK !).
          </li>
        </ul>
      </WorkedExample>

      <MiniExercise
        title="Appliquer la couverture minimale sur TD 3 Ex 5"
        prompt={
          <p>
            Dans <MathFormula tex="DF = \{noe\to nome,nobur;\; noms\to chef;\; nobur\to bat;\; noe,nobur\to noms;\; bat,projet\to exp\}" />,
            quelle DF simplifier pour obtenir la couverture minimale ?
          </p>
        }
        solution={
          <p>
            Dans <code>noe, nobur → noms</code>, l’attribut <code>nobur</code> est superflu à gauche car{' '}
            <code>noe → nobur</code> appartient déjà à DF ! On obtient donc <code>noe → noms</code>, puis on regroupe
            avec <code>noe → nome, nobur</code> en <strong><code>R1(noe, nome, nobur, noms)</code></strong>.
          </p>
        }
      />
    </section>
  </div>
);
