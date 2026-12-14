import React from 'react';
import { MathFormula } from '../../MathText';
import { Cloze } from '../../Cloze';
import {
  Callout,
  CodeBlock,
  FormulaCard,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { VennJoinsGrid } from '../Bd3Visuals';

export const Bd3Sheet1: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 1. EA vs Relationnel */}
    <section className="space-y-4">
      <SectionHeading
        id="b1-modeles"
        num="01"
        title="Modèle Entité-Association (EA) & Modèle Relationnel"
        subtitle="Toutes les définitions officielles de la Feuille de Cours 1 (Q1 & Q2)."
      />

      <SheetTable
        headers={['Concept EA', 'Définition', 'Équivalent Relationnel', 'Notation / Détail']}
        rows={[
          [<strong>Entité</strong>, 'Objet du monde réel identifiable', <strong>Relation (Table)</strong>, 'Nom + schéma'],
          [<strong>Attribut</strong>, 'Propriété descriptive d’une entité', <strong>Attribut (Colonne)</strong>, 'Degré δ(R) = nb attributs'],
          [<strong>Instance</strong>, 'Occurrence concrète d’entité', <strong>Tuple (Ligne)</strong>, 'Cardinalité |R| = nb tuples'],
          [<strong>Clé</strong>, 'Attribut(s) identifiant une instance unique', <strong>Clé primaire / candidate</strong>, 'Minimale et unique'],
          [<strong>Association</strong>, 'Lien entre entités (peut avoir des attributs)', <strong>Clé étrangère ou Table</strong>, 'Cardinalité (0..N, 1..1…)'],
          [<strong>Domaine</strong>, 'Ensemble nommé de valeurs admissibles', <strong>Type SQL + CHECK</strong>, 'ex. char(6), number(4)'],
        ]}
      />
    </section>

    {/* 2. Algèbre relationnelle & diagrammes de Venn */}
    <section className="space-y-4">
      <SectionHeading
        id="b1-algebre"
        num="02"
        title="Algèbre Relationnelle : 5 Opérations de Base & Jointures"
        subtitle="Ne jamais confondre opérations primitives et opérations dérivées (Cours 1 Q3–Q5)."
      />

      <div className="grid gap-3 md:grid-cols-2">
        <FormulaCard
          title="Les 5 opérations DE BASE (primitives)"
          tex="\{\, \pi \text{ (Projection)},\; \sigma \text{ (Sélection)},\; \cup \text{ (Union)},\; - \text{ (Différence)},\; \times \text{ (Produit cartésien)} \,\}"
          cloze={cloze}
          accent="text-violet-600 dark:text-violet-400"
          note="Toutes les autres (∩, complément, jointure naturelle/interne/externe, auto-jointure, semi-jointure, division) sont DÉRIVÉES de ces 5 !"
        />
        <FormulaCard
          title="Simplifications clés (Cours 1 Q4 & Q5)"
          tex="\begin{aligned} R \cap S &\equiv R - (R - S) \\ \pi_{(R.A,R.B,R.C)\cup(S.A,S.C)}(\sigma_{R.A=S.A \land R.C=S.C}(R\times S)) &\equiv R \bowtie S \\ \pi_{R.A,R.B,R.C}(\sigma_{R.A=S.A \land R.C=S.C}(R\times S)) &\equiv R \ltimes S \end{aligned}"
          cloze={cloze}
          accent="text-fuchsia-600 dark:text-fuchsia-400"
          note="R ⋉ S = semi-jointure gauche (ne garde que les colonnes de R qui ont un match dans S)."
        />
      </div>

      <VennJoinsGrid />
    </section>

    {/* 3. Patrons SQL avancés (TD 1) */}
    <section className="space-y-4">
      <SectionHeading
        id="b1-sql"
        num="03"
        title="Les 4 Patrons SQL Incontournables du TD 1"
        subtitle="Contraintes DDL, division relationnelle, agrégation GROUP BY/HAVING et piège du LEFT JOIN."
      />

      <Callout type="trap" title="Piège SQL n°1 : WHERE tue votre LEFT OUTER JOIN !">
        <p>
          Pour afficher <strong>chaque service, même s’il n’a pas contribué au projet 222</strong> (TD 1 Q3.5), si
          vous placez <code>WHERE t.nuproj = '222'</code> après un <code>LEFT JOIN</code>, les lignes sans travail
          ont <code>t.nuproj = NULL</code> et disparaissent ! Placez le filtre dans la clause{' '}
          <Cloze active={cloze}><strong><code>ON</code> du <code>LEFT JOIN</code></strong></Cloze> (ou dans une
          sous-requête pré-filtrée).
        </p>
      </Callout>

      <WorkedExample
        title="Division relationnelle (« tous les projets du 01/01/2013 ») — TD 1 Q3.2"
        prompt={
          <p>
            Donner le matricule des employés qui travaillent sur <strong>tous</strong> les projets ayant débuté le 1er
            janvier 2013 (tables <code>Employe</code>, <code>Projet</code>, <code>Travail</code>).
          </p>
        }
      >
        <p>
          En logique du 1er ordre : <MathFormula tex="\forall p \in P,\; \text{Travaille}(e, p) \iff \neg\exists p \in P,\; \neg\text{Travaille}(e, p)" /> :
        </p>
        <CodeBlock
          label="SQL — Double NOT EXISTS (Division)"
          langColor="text-violet-300"
          code={`SELECT e.matrempl
FROM Employe e
WHERE NOT EXISTS (
  SELECT 1 FROM Projet p
  WHERE p.datedebut = TO_DATE('01-JAN-2013', 'DD-MON-YYYY')
    AND NOT EXISTS (
      SELECT 1 FROM Travail t
      WHERE t.matrempl = e.matrempl AND t.nuproj = p.nuproj
    )
);`}
        />
      </WorkedExample>

      <MiniExercise
        title="Identifier les opérations dérivées"
        prompt={
          <p>
            Réécrire la jointure naturelle <MathFormula tex="R(A, B) \bowtie S(B, C)" /> en n’utilisant QUE les 5
            opérations de base de l’algèbre relationnelle.
          </p>
        }
        solution={
          <MathFormula block tex="R \bowtie S \;\equiv\; \pi_{R.A,\, R.B,\, S.C}\big(\sigma_{R.B = S.B}(R \times S)\big)" />
        }
      />
    </section>
  </div>
);
