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

export const Bd3Sheet4: React.FC<{ cloze: boolean; onOpenCalc?: () => void }> = ({
  cloze,
  onOpenCalc,
}) => (
  <div className="space-y-8">
    {/* 1. Pipeline & Statistiques */}
    <section className="space-y-4">
      <SectionHeading
        id="b4-stats"
        num="01"
        title="Étapes du Traitement de Requêtes & Statistiques SGBD"
        subtitle="Feuille de Cours 2 : où interviennent les statistiques et que mesure le SGBD."
      />

      <FormulaCard
        title="Les 3 étapes du traitement d’une requête SQL"
        tex="\text{Analyse / Traduction} \;\longrightarrow\; \boxed{\textbf{Optimisation (statistiques !)}} \;\longrightarrow\; \text{Exécution}"
        cloze={cloze}
        accent="text-sky-600 dark:text-sky-400"
        note="Seule l’étape d’OPTIMISATION exploite les statistiques collectées par le catalogue SGBD pour estimer le coût des plans candidats."
      />

      <SheetTable
        headers={['Objet', 'Statistiques collectées par le SGBD']}
        rows={[
          [<strong>Relations</strong>, 'Cardinalité |R| (nombre de tuples), nombre de pages disque n, taille moyenne d’un tuple (octets), facteur de blocage (tuples/page).'],
          [<strong>Attributs</strong>, 'Nombre de valeurs distinctes nd(A), valeurs min(A) et max(A), histogrammes de distribution, nombre de NULL, présence et hauteur d’index B+.'],
        ]}
      />
    </section>

    {/* 2. Coûts des opérateurs */}
    <section className="space-y-4">
      <SectionHeading
        id="b4-couts"
        num="02"
        title="Coût des Opérateurs Physiques (Cours 2 p.7)"
        subtitle="Ordres de grandeur en nombre d’accès pages disque (R : n pages, S : m pages)."
      />

      <SheetTable
        headers={['Opérateur & Algorithme', 'Coût estimé', 'Remarque examen']}
        monoCols={[1]}
        rows={[
          ['Sélection sur R avec parcours séquentiel', 'O(n)', 'Lit toutes les n pages de R.'],
          ['Sélection sur R avec index B+ sur A', 'O(log n)', 'Descente de la racine jusqu’aux feuilles.'],
          ['Projection de R sans élimination de doublons', 'O(n)', 'Simple balayage linéaire (pas de DISTINCT).'],
          ['Projection de R avec élimination de doublons et tri', 'O(n log n)', 'Coût dominé par le tri externe.'],
          ['Jointure : boucles imbriquées (Nested Loop)', 'O(n · m)', 'Pour chaque page de R, parcourt tout S (pire cas).'],
          ['Jointure : boucles imbriquées avec index sur S', 'O(n · log m)', 'Mettre la plus petite relation en boucle externe !'],
          ['Jointure : tri-fusion (relations NON triées)', 'O(n log n + m log m)', 'Tri de R + tri de S + fusion linéaire.'],
          ['Jointure : tri-fusion (relations DÉJÀ triées)', 'O(n + m)', 'Une seule passe synchronisée !'],
        ]}
      />
    </section>

    {/* 3. Sélectivité & Tailles intermédiaires */}
    <section className="space-y-4">
      <SectionHeading
        id="b4-selectivite"
        num="03"
        title="Sélectivité Sσ & Taille des Relations Intermédiaires (Cours 2 p.8)"
        subtitle="Sous hypothèse de distribution uniforme et d’indépendance des attributs."
      />

      <div className="grid gap-3 md:grid-cols-2">
        <FormulaCard
          title="Sélectivités (égalité, intervalle, AND, OR)"
          tex="\begin{aligned} S_{\sigma(A = v)} &= \frac{1}{nd(A)} \\ S_{\sigma(A > v)} &= \frac{\max(A) - v}{\max(A) - \min(A)} \\ S(c_1 \land c_2) &= S_1 \times S_2 \\ S(c_1 \lor c_2) &= S_1 + S_2 - S_1 \times S_2 \end{aligned}"
          cloze={cloze}
          accent="text-sky-600 dark:text-sky-400"
          note="Attention en discret inclusif (ex. annee ∈ [2000..2010], annee ≥ 2007) : 4 années sur 11 ⇒ S = 4/11."
        />
        <FormulaCard
          title="Taille d’une jointure R ⋈_{A=B} S & Projection"
          tex="\begin{aligned} |R \bowtie S|_{\text{FK}\to\text{PK}} &= |R| \\ |R \bowtie S|_{\text{général}} &= \frac{|R| \cdot |S|}{\max(nd(R.A),\, nd(S.B))} \\ \text{Octets}(\pi_L(R)) &= |R| \times \sum_{A \in L} \text{taille}(A) \end{aligned}"
          cloze={cloze}
          accent="text-violet-600 dark:text-violet-400"
          note="En jointure naturelle, ne pas compter deux fois l’attribut commun si projection ; en SELECT *, la largeur est taille(R) + taille(S)."
        />
      </div>

      <Callout type="method" title="Heuristique d’optimisation algébrique (TD 4 Ex 3 Q5)">
        <p>
          <strong>Toujours pousser les sélections (σ) puis les projections (π) le plus tôt possible (AVANT les jointures) !</strong>
        </p>
        <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
          <li>Décomposition de conjonction : <MathFormula tex="\sigma_{p_1 \land p_2}(R) \equiv \sigma_{p_1}(\sigma_{p_2}(R))" /></li>
          <li>Commutativité sélection / jointure : <MathFormula tex="\sigma_p(R \bowtie S) \equiv \sigma_p(R) \bowtie S" /> (si <MathFormula tex="p" /> ne porte que sur les attributs de <MathFormula tex="R" />)</li>
          <li>Descente des projections : <MathFormula tex="\pi_L(R \bowtie_c S) \equiv \pi_L\big(\pi_{L_R}(R) \bowtie_c \pi_{L_S}(S)\big)" /> en gardant les attributs de sortie ET ceux utilisés dans <MathFormula tex="c" /> !</li>
        </ul>
      </Callout>

      <WorkedExample
        title="Simplification booléenne & plans d’exécution — TD 4 Ex 1"
        prompt={
          <p>
            Soit <code>SELECT titre FROM livres WHERE annee = 2009 OR (annee = 2009 AND id_auteur = 'Gard')</code> avec
            un index B+ sur <code>annee</code>. Que produit la phase d’analyse/optimisation ?
          </p>
        }
      >
        <p>
          Par loi d’absorption booléenne (<MathFormula tex="A \lor (A \land B) \equiv A" />), le prédicat se simplifie en{' '}
          <Cloze active={cloze}><strong><code>annee = 2009</code></strong></Cloze> ! Deux plans physiques sont alors
          possibles : (1) parcours séquentiel <MathFormula tex="O(n)" /> + projection <MathFormula tex="O(n)" />, ou (2){' '}
          <strong>sélection par index B+ <MathFormula tex="O(\log n)" /></strong> + accès aux tuples correspondants +
          projection (meilleur plan dès que la sélectivité est faible !).
        </p>
      </WorkedExample>

      <MiniExercise
        title="Estimer cardinalité et volume en octets"
        onOpenCalc={onOpenCalc}
        prompt={
          <p>
            Une table <code>auteurs</code> a <MathFormula tex="T_a = 10\,000" /> tuples de 17 octets, avec{' '}
            <MathFormula tex="nd(\text{labo}) = 50" /> (uniforme). Estimer la cardinalité et le volume en octets de{' '}
            <code>SELECT * FROM auteurs WHERE labo = 'LINA'</code>.
          </p>
        }
        solution={
          <p>
            Sélectivité <MathFormula tex="S_\sigma = 1 / 50 = 0{,}02" /> ⇒ cardinalité ={' '}
            <MathFormula tex="10\,000 / 50 = \mathbf{200}" /> tuples ⇒ volume ={' '}
            <MathFormula tex="200 \times 17 = \mathbf{3\,400}" /> octets.
          </p>
        }
      />
    </section>
  </div>
);
