import React from 'react';
import { MathFormula } from '../../MathText';
import { Cloze } from '../../Cloze';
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

export const Bd3Sheet3: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-10">
    {/* 1. SPI & SPDF */}
    <section className="space-y-5">
      <SectionHeading
        id="b3-qualite"
        num="01"
        title="Qualité d’une décomposition : les propriétés SPI et SPDF"
        subtitle="Avant de découper une table mal normalisée en plusieurs relations plus propres, il faut s’assurer de ne perdre ni les données ni les règles métier."
      />

      <CourseBlock title="Pourquoi une décomposition quelconque peut être dangereuse ?">
        <p>
          Lorsqu’une relation <MathFormula tex="R(U)" /> n’est pas en 3FN ou en FNBCK, on la remplace par un ensemble
          de relations plus petites <MathFormula tex="R_1, R_2, \dots, R_n" /> dont la réunion des attributs recouvre{' '}
          <MathFormula tex="U" />. Cependant, on ne peut pas découper une table n’importe comment : si l’on sépare des
          attributs sans conserver un lien fiable entre eux, on risque de ne plus pouvoir reconstruire la table initiale
          par jointure naturelle, ou encore de ne plus pouvoir vérifier certaines dépendances fonctionnelles sans
          recalculer des jointures coûteuses à chaque insertion.
        </p>
        <p>
          Pour évaluer rigoureusement une décomposition, on vérifie systématiquement deux propriétés indépendantes : la
          propriété <strong>Sans Perte d’Information (SPI)</strong>, qui garantit l’exactitude des données reconstruites,
          et la propriété <strong>Sans Perte de Dépendances Fonctionnelles (SPDF)</strong>, qui garantit la préservation
          des contraintes métier dans les tables obtenues.
        </p>
      </CourseBlock>

      <div className="grid gap-4 md:grid-cols-2">
        <FormulaCard
          title="SPI — Décomposition Sans Perte d’Information"
          tex="\forall r \text{ instance valide de } R,\quad r = \pi_{R_1}(r) \bowtie \dots \bowtie \pi_{R_n}(r)"
          cloze={cloze}
          accent="text-purple-600 dark:text-purple-400"
          note="Une jointure naturelle contient toujours au moins les tuples d’origine (r ⊆ jointure). L’erreur d’une décomposition non SPI consiste à générer des tuples parasites (faux tuples) lors de la jointure !"
        />
        <FormulaCard
          title="SPDF — Décomposition Sans Perte de Dépendances"
          tex="(DF_1 \cup DF_2 \cup \dots \cup DF_n)^+ = DF^+"
          cloze={cloze}
          accent="text-violet-600 dark:text-violet-400"
          note="Chaque ensemble DFi correspond à la projection de la fermeture DF+ sur les attributs de Ri (toutes les DF X → Y de DF+ telles que X ∪ Y ⊆ Ri). Si une dépendance de DF ne peut plus être retrouvée par fermeture, la décomposition n’est pas SPDF."
        />
      </div>

      <KeyPointsList
        title="Comment tester rapidement SPI et SPDF en exercice ?"
        items={[
          {
            lead: 'Critère de Heath (pour une décomposition en deux relations R1 et R2)',
            text: (
              <span>
                Une décomposition en deux tables <MathFormula tex="\{R_1, R_2\}" /> est sans perte d’information si et
                seulement si leur intersection détermine l’une des deux tables :{' '}
                <MathFormula tex="(R_1 \cap R_2) \to R_1 \;\lor\; (R_1 \cap R_2) \to R_2" /> appartient à{' '}
                <MathFormula tex="DF^+" />. Autrement dit, les attributs communs doivent former une super-clé dans au
                moins une des deux sous-relations.
              </span>
            ),
          },
          {
            lead: 'Réfuter la propriété SPI par un contre-exemple',
            text: (
              <span>
                Lorsque le critère échoue, on peut prouver concrètement la perte d’information en construisant une
                petite instance <MathFormula tex="r" /> de deux tuples qui respecte toutes les dépendances de{' '}
                <MathFormula tex="DF" />, mais dont la jointure{' '}
                <MathFormula tex="\pi_{R_1}(r) \bowtie \pi_{R_2}(r)" /> produit quatre tuples au lieu de deux.
              </span>
            ),
          },
          {
            lead: 'Vérifier la propriété SPDF sans calculer tout DF+',
            text: (
              <span>
                Il suffit de vérifier que chaque dépendance <MathFormula tex="X \to Y" /> de l’ensemble initial{' '}
                <MathFormula tex="DF" /> est encore déductible à partir de la réunion{' '}
                <MathFormula tex="\bigcup_i DF_i" /> (en calculant la fermeture de <MathFormula tex="X" /> uniquement
                avec les dépendances projetées dans les tables).
              </span>
            ),
          },
        ]}
      />
    </section>

    {/* 2. Bernstein vs Décomposition FNBC */}
    <section className="space-y-5">
      <SectionHeading
        id="b3-algos"
        num="02"
        title="Algorithme de synthèse de Bernstein (3FN) et décomposition en FNBCK"
        subtitle="Connaître le déroulement exact des deux algorithmes de normalisation et comprendre le compromis fondamental entre 3FN et FNBCK."
      />

      <CourseBlock title="Le compromis théorique de la normalisation">
        <p>
          Un théorème fondamental de la théorie relationnelle montre qu’il existe <strong>toujours</strong> une
          décomposition en <strong>3FN</strong> qui soit à la fois <strong>SPI et SPDF</strong> : elle est construite
          par l’<strong>algorithme de synthèse de Bernstein</strong>, qui part des dépendances fonctionnelles pour
          bâtir directement les bonnes tables.
        </p>
        <p>
          En revanche, si l’on exige la <strong>FNBCK</strong>, l’<strong>algorithme de décomposition</strong> garantit
          toujours la propriété <strong>SPI</strong> (grâce au critère de Heath appliqué à chaque découpe), mais il ne
          garantit pas la propriété <strong>SPDF</strong> : pour certains schémas, il est mathématiquement impossible
          d’atteindre la FNBCK sans sacrifier la préservation d’au moins une dépendance fonctionnelle.
        </p>
      </CourseBlock>

      <SheetTable
        headers={['Critère de comparaison', 'Synthèse de Bernstein (3FN)', 'Algorithme de décomposition (FNBCK)']}
        rows={[
          [
            <strong>Forme normale atteinte</strong>,
            'Garantit toujours la 3FN (et atteint parfois la FNBCK sans effort supplémentaire).',
            'Garantit systématiquement la FNBCK sur chacune des relations produites.',
          ],
          [
            <strong>Sans perte d’information (SPI)</strong>,
            <strong key="s1" className="text-emerald-600 dark:text-emerald-400">Oui, toujours garantie (grâce à l’étape 4)</strong>,
            <strong key="s2" className="text-emerald-600 dark:text-emerald-400">Oui, toujours garantie (critère de Heath)</strong>,
          ],
          [
            <strong>Sans perte de dépendances (SPDF)</strong>,
            <strong key="d1" className="text-emerald-600 dark:text-emerald-400">Oui, toujours garantie</strong>,
            <strong key="d2" className="text-rose-600 dark:text-rose-400">Non garantie (certaines DF peuvent être perdues)</strong>,
          ],
          [
            <strong>Principe de fonctionnement</strong>,
            'Approche ascendante (synthèse) : on simplifie les DF puis on construit une table par groupe de DF de même partie gauche.',
            'Approche descendante (découpe) : tant qu’une relation viole la FNBCK à cause d’une DF, on la scinde en deux relations plus petites.',
          ],
        ]}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <KeyPointsList
          title="Les 4 étapes de l’algorithme de Bernstein (3FN)"
          ordered
          items={[
            {
              lead: 'Calculer une couverture minimale',
              text: 'Rendre toutes les parties droites atomiques (un seul attribut), éliminer les attributs superflus en partie gauche, puis supprimer les dépendances redondantes déductibles des autres.',
            },
            {
              lead: 'Regrouper par partie gauche identique',
              text: (
                <span>
                  Pour chaque partie gauche <MathFormula tex="X" />, rassembler toutes les règles{' '}
                  <MathFormula tex="X \to A_1, \dots, X \to A_k" /> en une seule relation{' '}
                  <MathFormula tex="R_i(X, A_1, \dots, A_k)" /> de clé <MathFormula tex="X" />.
                </span>
              ),
            },
            {
              lead: 'Supprimer les schémas inclus',
              text: (
                <span>
                  Si tous les attributs d’une relation <MathFormula tex="R_i" /> sont déjà contenus dans une autre
                  relation <MathFormula tex="R_j" />, supprimer <MathFormula tex="R_i" />.
                </span>
              ),
            },
            {
              lead: 'Assurer la propriété SPI',
              text: (
                <span>
                  Vérifier qu’au moins une relation générée contient une clé globale de <MathFormula tex="R" />. Si ce
                  n’est pas le cas, <strong>ajouter une table supplémentaire</strong> contenant exactement les attributs
                  d’une clé candidate de <MathFormula tex="R" />.
                </span>
              ),
            },
          ]}
        />

        <KeyPointsList
          title="Déroulement de l’algorithme de décomposition (FNBCK)"
          ordered
          items={[
            {
              lead: 'Initialisation',
              text: (
                <span>
                  On démarre avec l’ensemble contenant uniquement la relation globale{' '}
                  <MathFormula tex="\mathcal{D} = \{R\}" />.
                </span>
              ),
            },
            {
              lead: 'Repérer une violation de la FNBCK',
              text: (
                <span>
                  Tant qu’il existe une relation <MathFormula tex="R_i \in \mathcal{D}" /> et une dépendance non
                  triviale <MathFormula tex="X \to Y" /> (dans la projection <MathFormula tex="DF_i" />) telle que{' '}
                  <MathFormula tex="X" /> n’est pas une super-clé de <MathFormula tex="R_i" /> :
                </span>
              ),
            },
            {
              lead: 'Scinder en deux relations compatibles avec Heath',
              text: (
                <span>
                  Remplacer <MathFormula tex="R_i" /> par deux tables : <MathFormula tex="R_a(X \cup Y)" /> et{' '}
                  <MathFormula tex="R_b(R_i \setminus Y)" />. L’ensemble <MathFormula tex="X" /> reste présent dans les
                  deux tables, ce qui satisfait le critère de Heath (<MathFormula tex="R_a \cap R_b = X \to R_a" />) et
                  garantit la propriété SPI à chaque découpe.
                </span>
              ),
            },
            {
              lead: 'Arrêt',
              text: 'L’algorithme termine lorsque toutes les relations obtenues respectent la FNBCK. Selon l’ordre des découpes choisies, plusieurs résultats différents sont parfois possibles.',
            },
          ]}
        />
      </div>

      <Callout type="trap" title="Le piège le plus fréquent sur Bernstein : oublier l’étape 4 (la table de clé)">
        <p>
          Si vous vous arrêtez après avoir créé une table par groupe de dépendances sans vérifier la présence d’une clé
          globale de <MathFormula tex="R" />, votre décomposition sera bien en 3FN et SPDF, mais elle sera{' '}
          <Cloze active={cloze}>
            <strong>non SPI (perte d’information)</strong>
          </Cloze>{' '}
          car aucune jointure ne permettra de relier correctement les morceaux. C’est précisément la raison pour
          laquelle, dans le TD 3, on ajoute systématiquement la table de clé manquante :{' '}
          <code>R3(nopers, datevt)</code> dans l’exercice 1, <code>R4(TITRE, NOMFEST, NOMACT)</code> dans l’exercice 4
          et <code>R5(noe, projet)</code> dans l’exercice 5.
        </p>
      </Callout>

      <WorkedExample
        tag="TD 3 · Exercice 2"
        title="Diagnostiquer SPI et SPDF sur deux décompositions typiques"
        prompt={
          <p>
            Soit la relation <MathFormula tex="R(A, B, C, D)" />. Évaluez les propriétés SPI et SPDF pour chacun des
            deux cas suivants : (1) <MathFormula tex="DF_1 = \{B \to C;\; D \to A\}" /> avec la décomposition{' '}
            <MathFormula tex="R_1(B, C)" /> et <MathFormula tex="R_2(A, D)" /> ; (2){' '}
            <MathFormula tex="DF_2 = \{AB \to C;\; C \to A;\; C \to D\}" /> avec la décomposition{' '}
            <MathFormula tex="R_1(A, C, D)" /> et <MathFormula tex="R_2(B, C)" />.
          </p>
        }
      >
        <ol className="list-decimal pl-5 space-y-2.5">
          <li>
            <strong>Premier cas (<MathFormula tex="DF_1" />) :</strong> la clé globale est{' '}
            <MathFormula tex="\{B, D\}" />. Les deux dépendances <MathFormula tex="B \to C" /> et{' '}
            <MathFormula tex="D \to A" /> sont intégralement contenues respectivement dans <MathFormula tex="R_1" /> et{' '}
            <MathFormula tex="R_2" />, donc la décomposition est <strong>SPDF</strong>. En revanche,{' '}
            <MathFormula tex="R_1 \cap R_2 = \emptyset" /> : les deux tables n’ont aucun attribut commun et leur
            jointure revient à un produit cartésien. La décomposition est donc <strong>non SPI</strong> (il manque la
            table de clé <MathFormula tex="R_3(B, D)" /> de l’étape 4 de Bernstein).
          </li>
          <li>
            <strong>Second cas (<MathFormula tex="DF_2" />) :</strong> les clés candidates de <MathFormula tex="R" />{' '}
            sont <MathFormula tex="\{A, B\}" /> et <MathFormula tex="\{B, C\}" />. Ici, l’intersection des deux tables
            vaut <MathFormula tex="R_1 \cap R_2 = \{C\}" />, et la fermeture de <MathFormula tex="C" /> donne{' '}
            <MathFormula tex="C^+ = \{C, A, D\} = R_1" /> : d’après le critère de Heath, la décomposition est bien{' '}
            <strong>SPI</strong>. En revanche, les dépendances projetées valent{' '}
            <MathFormula tex="DF_{R_1} = \{C \to A;\; C \to D\}" /> et <MathFormula tex="DF_{R_2} = \emptyset" />. À
            partir de leur réunion, la fermeture de <MathFormula tex="\{A, B\}" /> reste bloquée à{' '}
            <MathFormula tex="\{A, B\}" /> : la dépendance <MathFormula tex="AB \to C" /> est perdue. La décomposition
            est donc en FNBCK et SPI, mais <strong>non SPDF</strong> (c’est l’exemple canonique du compromis FNBCK).
          </li>
        </ol>
      </WorkedExample>

      <MiniExercise
        title="Simplifier une dépendance pour obtenir la couverture minimale (TD 3, exercice 5)"
        prompt={
          <p>
            On considère l’ensemble de dépendances{' '}
            <MathFormula tex="DF = \{noe \to nome, nobur;\; noms \to chef;\; nobur \to bat;\; noe, nobur \to noms;\; bat, projet \to exp\}" />.
            Quelle dépendance possède un attribut superflu en partie gauche, et quelle relation obtient-on après
            regroupement à l’étape 2 de Bernstein ?
          </p>
        }
        solution={
          <p>
            Dans la dépendance <code>noe, nobur → noms</code>, l’attribut <code>nobur</code> est superflu en partie
            gauche. En effet, comme la règle <code>noe → nobur</code> appartient déjà à l’ensemble, la fermeture de{' '}
            <code>noe</code> seul permet déjà de retrouver <code>nobur</code> puis <code>noms</code>. On remplace donc
            cette règle par <code>noe → noms</code>. Après regroupement des règles ayant <code>noe</code> pour partie
            gauche, l’étape 2 de Bernstein produit la relation <strong><code>R1(noe, nome, nobur, noms)</code></strong>.
          </p>
        }
      />
    </section>
  </div>
);
