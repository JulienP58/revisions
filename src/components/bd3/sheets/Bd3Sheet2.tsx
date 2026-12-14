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

export const Bd3Sheet2: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-10">
    {/* 1. Dépendances fonctionnelles & Armstrong */}
    <section className="space-y-5">
      <SectionHeading
        id="b2-df"
        num="01"
        title="Dépendances fonctionnelles (DF) et axiomes d’Armstrong"
        subtitle="Comprendre comment les règles métier s’expriment formellement sur un schéma relationnel et comment en déduire toutes les conséquences logiques."
      />

      <CourseBlock title="Qu’est-ce qu’une dépendance fonctionnelle ?">
        <p>
          Lorsqu’on conçoit une base de données relationnelle, les données ne sont pas indépendantes les unes des
          autres : elles obéissent à des règles métier strictes. Par exemple, dans une table d’étudiants, connaître un
          numéro d’étudiant détermine de manière unique son nom et sa date de naissance. En théorie relationnelle, cette
          contrainte s’écrit sous la forme d’une <strong>dépendance fonctionnelle (DF)</strong>, notée{' '}
          <MathFormula tex="X \to Y" />, où <MathFormula tex="X" /> et <MathFormula tex="Y" /> sont deux ensembles
          d’attributs d’une même relation <MathFormula tex="R(U)" />.
        </p>
        <p>
          Formellement, une instance de <MathFormula tex="R" /> satisfait la dépendance{' '}
          <MathFormula tex="X \to Y" /> si et seulement si, pour toute paire de tuples{' '}
          <MathFormula tex="t_1" /> et <MathFormula tex="t_2" /> de la relation, le fait d’avoir la même valeur sur les
          attributs de <MathFormula tex="X" /> impose d’avoir également la même valeur sur les attributs de{' '}
          <MathFormula tex="Y" />. Une dépendance est dite <strong>triviale</strong> lorsque{' '}
          <MathFormula tex="Y \subseteq X" />, car elle est toujours satisfaite quelle que soit l’instance de la base.
        </p>
        <p>
          À partir d’un ensemble initial <MathFormula tex="DF" /> de dépendances données par le cahier des charges, on
          peut déduire mécaniquement de nouvelles dépendances qui en sont des conséquences logiques : leur ensemble
          complet forme la <strong>fermeture</strong> <MathFormula tex="DF^+" />. Les <strong>trois axiomes
          d’Armstrong</strong> (réflexivité, augmentation et transitivité) forment un système à la fois{' '}
          <em>correct</em> et <em>complet</em> : ils permettent d’engendrer exactement toutes les dépendances de{' '}
          <MathFormula tex="DF^+" />, ainsi que trois règles dérivées très pratiques au quotidien.
        </p>
      </CourseBlock>

      <SheetTable
        headers={['Règle de dérivation', 'Hypothèses', 'Conclusion', 'Explication intuitive']}
        rows={[
          [
            <strong>Réflexivité (Axiome)</strong>,
            <MathFormula key="r1" tex="X \subseteq Y" />,
            <MathFormula key="r2" tex="Y \to X" />,
            'Un ensemble d’attributs détermine toujours n’importe lequel de ses sous-ensembles (dépendance triviale).',
          ],
          [
            <strong>Augmentation (Axiome)</strong>,
            <MathFormula key="a1" tex="X \to Y" />,
            <MathFormula key="a2" tex="X, Z \to Y, Z" />,
            'On peut enrichir simultanément la partie gauche et la partie droite par un même ensemble d’attributs Z.',
          ],
          [
            <strong>Transitivité (Axiome)</strong>,
            <MathFormula key="t1" tex="X \to Y \;\land\; Y \to Z" />,
            <MathFormula key="t2" tex="X \to Z" />,
            'Les dépendances s’enchaînent par étapes successives : si X détermine Y et que Y détermine Z, alors X détermine Z.',
          ],
          [
            <strong>Union (Règle dérivée)</strong>,
            <MathFormula key="u1" tex="X \to Y \;\land\; X \to Z" />,
            <MathFormula key="u2" tex="X \to Y, Z" />,
            'Deux dépendances ayant exactement la même partie gauche peuvent être fusionnées en une seule.',
          ],
          [
            <strong>Pseudo-transitivité (Dérivée)</strong>,
            <MathFormula key="p1" tex="X \to Y \;\land\; W, Y \to Z" />,
            <MathFormula key="p2" tex="X, W \to Z" />,
            'On peut remplacer un attribut ou groupe Y en partie gauche d’une règle par un ensemble X qui le détermine.',
          ],
          [
            <strong>Décomposition / Split (Dérivée)</strong>,
            <MathFormula key="d1" tex="X \to Y \;\land\; Z \subseteq Y" />,
            <MathFormula key="d2" tex="X \to Z" />,
            'Une dépendance vers un ensemble d’attributs se scinde en autant de dépendances élémentaires que d’attributs à droite.',
          ],
        ]}
      />

      <CourseBlock title="Fermeture d’attributs, super-clé et clé candidate">
        <p>
          En pratique, plutôt que de calculer l’ensemble immense <MathFormula tex="DF^+" />, on calcule la{' '}
          <strong>fermeture d’un ensemble d’attributs</strong> <MathFormula tex="X^+" /> : c’est l’ensemble de tous les
          attributs de <MathFormula tex="U" /> que l’on peut atteindre en partant de <MathFormula tex="X" /> et en
          appliquant de manière répétée les dépendances de <MathFormula tex="DF" /> dont la partie gauche est déjà
          incluse dans l’ensemble courant.
        </p>
        <p>
          Cette notion permet de caractériser immédiatement les identifiants d’une relation : un ensemble{' '}
          <MathFormula tex="K \subseteq U" /> est une <strong>super-clé</strong> dès lors que{' '}
          <MathFormula tex="K^+ = U" /> (il détermine tous les attributs de la table). Il s’agit d’une{' '}
          <strong>clé candidate</strong> (ou simplement d’une <em>clé</em>) si, en plus, il est{' '}
          <strong>minimal par inclusion</strong>, c’est-à-dire qu’aucun de ses sous-ensembles stricts ne détermine tous
          les attributs de la relation.
        </p>
      </CourseBlock>

      <KeyPointsList
        title="Méthode systématique pour trouver toutes les clés candidates d’un schéma R(U)"
        ordered
        items={[
          {
            lead: 'Isoler les attributs indispensables (ensemble L)',
            text: (
              <span>
                Repérez d’abord tous les attributs qui n’apparaissent <strong>jamais en partie droite</strong> d’une
                dépendance non triviale (y compris ceux qui n’apparaissent dans aucune règle). Puisqu’aucune règle ne
                peut les produire, ils appartiennent obligatoirement à toutes les clés candidates.
              </span>
            ),
          },
          {
            lead: 'Tester immédiatement la fermeture de L',
            text: (
              <span>
                Calculez la fermeture <MathFormula tex="L^+" />. Si <MathFormula tex="L^+ = U" />, la recherche est
                terminée :{' '}
                <Cloze active={cloze}>
                  <strong>
                    <MathFormula tex="L" /> est l’unique clé candidate
                  </strong>
                </Cloze>{' '}
                du schéma, car toute autre super-clé contiendrait strictement <MathFormula tex="L" /> et ne serait donc
                pas minimale.
              </span>
            ),
          },
          {
            lead: 'Compléter avec les attributs mixtes (ensemble M)',
            text: (
              <span>
                Si <MathFormula tex="L^+ \neq U" />, identifiez l’ensemble <MathFormula tex="M" /> des attributs qui
                apparaissent à la fois <strong>à gauche et à droite</strong> des dépendances (les attributs présents
                uniquement à droite ne servent jamais dans une clé). Complétez progressivement{' '}
                <MathFormula tex="L" /> avec des sous-ensembles de <MathFormula tex="M" /> de taille croissante, en
                vérifiant à chaque étape que <MathFormula tex="K^+ = U" /> et qu’aucun sous-ensemble strict de{' '}
                <MathFormula tex="K" /> n’est déjà une clé.
              </span>
            ),
          },
        ]}
      />
    </section>

    {/* 2. Hiérarchie des Formes Normales */}
    <section className="space-y-5">
      <SectionHeading
        id="b2-fn"
        num="02"
        title="Hiérarchie des formes normales : 1FN, 2FN, 3FN et FNBCK"
        subtitle="Identifier les redondances et anomalies de mise à jour, puis diagnostiquer précisément le niveau de normalisation d’un schéma."
      />

      <CourseBlock title="Pourquoi normaliser un schéma relationnel ?">
        <p>
          Un schéma mal conçu mélange dans une même table plusieurs concepts indépendants (par exemple un employé et le
          bâtiment de son service). Ce mélange provoque de la <strong>redondance</strong> et engendre trois grands types
          d’anomalies : des <em>anomalies de modification</em> (changer une information répétée à plusieurs endroits
          risque de créer des incohérences), des <em>anomalies d’insertion</em> (impossibilité d’enregistrer une
          information tant qu’une autre n’existe pas) et des <em>anomalies de suppression</em> (effacer la dernière
          ligne d’un groupe fait perdre une information annexe).
        </p>
        <p>
          Les formes normales constituent une échelle de qualité de plus en plus exigeante : chaque niveau inclut le
          précédent (<MathFormula tex="\text{FNBCK} \subset \text{3FN} \subset \text{2FN} \subset \text{1FN}" />) et
          élimine une famille précise de dépendances problématiques. Un attribut est dit <strong>attribut clé</strong>{' '}
          (ou <em>attribut primaire</em>) s’il appartient à au moins une clé candidate, et <strong>attribut
          non-clé</strong> dans le cas contraire.
        </p>
      </CourseBlock>

      <SheetTable
        headers={['Forme normale', 'Définition formelle', 'Anomalies éliminées et tolérances']}
        rows={[
          [
            <strong>1FN (Première)</strong>,
            'Chaque attribut prend uniquement des valeurs atomiques, c’est-à-dire monovaluées et indécomposables.',
            'Élimine les listes, les tableaux et les groupes répétitifs stockés à l’intérieur d’une même cellule.',
          ],
          [
            <strong>2FN (Deuxième)</strong>,
            'Le schéma est en 1FN et aucun attribut non-clé ne dépend fonctionnellement d’une partie stricte d’une clé candidate.',
            'Élimine les dépendances partielles. Si toutes les clés candidates sont composées d’un seul attribut, un schéma en 1FN est automatiquement en 2FN.',
          ],
          [
            <strong>3FN (Troisième)</strong>,
            'Le schéma est en 2FN et aucun attribut non-clé ne dépend transitivement d’une clé (autrement dit, pour toute DF non triviale X → A, X est super-clé ou A appartient à une clé candidate).',
            'Élimine les dépendances transitives vers des attributs non-clés. En revanche, la 3FN tolère encore les dépendances vers un attribut clé (non-clé → partie de clé ou partie de clé → partie de clé).',
          ],
          [
            <strong>FNBCK (Boyce-Codd)</strong>,
            'Pour toute dépendance fonctionnelle élémentaire et non triviale X → A, la partie gauche X est obligatoirement une super-clé de la relation.',
            'Élimine absolument toutes les redondances et anomalies dues aux dépendances fonctionnelles. C’est la condition strictement la plus forte.',
          ],
        ]}
      />

      <FormulaCard
        title="Critère de décision immédiat entre 3FN et FNBCK (sur chaque DF non triviale X → A)"
        tex="\text{FNBCK} : X \text{ est super-clé} \qquad;\qquad \text{3FN} : X \text{ est super-clé} \;\lor\; A \text{ appartient à une clé candidate}"
        cloze={cloze}
        accent="text-fuchsia-600 dark:text-fuchsia-400"
        note="Pour vérifier un schéma en examen, il suffit de passer en revue chaque dépendance non triviale X → A (à droite atomique) et d’appliquer directement ce test."
      />

      <Callout type="exam" title="L’exemple classique du cours : un schéma en 3FN mais pas en FNBCK (TD 2, exercice 5)">
        <p>
          Considérons la relation <MathFormula tex="R(A, B, C, D, E)" /> munie des dépendances{' '}
          <MathFormula tex="\{A \to B;\; B, C \to E;\; E, D \to A\}" />. Les attributs <MathFormula tex="C" /> et{' '}
          <MathFormula tex="D" /> n’apparaissent jamais à droite, mais <MathFormula tex="\{C, D\}^+ = \{C, D\}" /> ne
          suffit pas. En complétant avec chacun des attributs mixtes, on trouve exactement trois clés candidates :{' '}
          <MathFormula tex="\{A, C, D\}" />, <MathFormula tex="\{B, C, D\}" /> et <MathFormula tex="\{C, D, E\}" />.
        </p>
        <p>
          On remarque alors que <strong>tous les attributs de la relation appartiennent à au moins une clé
          candidate</strong> : la seconde condition de la 3FN est donc satisfaite pour toutes les dépendances, et le
          schéma est bien en <strong>3FN</strong>. En revanche, aucune des parties gauches (<MathFormula tex="A" />,{' '}
          <MathFormula tex="B, C" /> ou <MathFormula tex="E, D" />) n’est une super-clé, donc le schéma n’est{' '}
          <strong>pas en FNBCK</strong>.
        </p>
      </Callout>

      <WorkedExample
        tag="TD 2 · Exercice 3"
        title="Calcul de fermetures, recherche de la clé unique et diagnostic de forme normale"
        prompt={
          <p>
            Soit le schéma <MathFormula tex="R(A, B, C, D, E, F, G, H, I, J)" /> accompagné de l’ensemble de
            dépendances{' '}
            <MathFormula tex="DF = \{A, B, D \to E;\; A, B \to G;\; B \to F;\; C \to J;\; C, J \to I;\; G \to H\}" />.
            Calculez <MathFormula tex="\{A, C, G\}^+" /> et <MathFormula tex="\{A, B, C\}^+" />, déterminez toutes les
            clés candidates et indiquez si la relation <MathFormula tex="R" /> est en 3FN.
          </p>
        }
      >
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Calcul de <MathFormula tex="\{A, C, G\}^+" /> :</strong> on part de l’ensemble initial{' '}
            <MathFormula tex="\{A, C, G\}" />. La règle <MathFormula tex="G \to H" /> ajoute <MathFormula tex="H" /> ;
            la règle <MathFormula tex="C \to J" /> ajoute <MathFormula tex="J" /> ; enfin, puisque <MathFormula tex="C" />{' '}
            et <MathFormula tex="J" /> sont tous deux présents, la règle <MathFormula tex="C, J \to I" /> ajoute{' '}
            <MathFormula tex="I" />. Aucune autre règle ne s’applique, donc{' '}
            <strong><MathFormula tex="\{A, C, G\}^+ = \{A, C, G, H, I, J\}" /></strong>.
          </li>
          <li>
            <strong>Calcul de <MathFormula tex="\{A, B, C\}^+" /> :</strong> à partir de{' '}
            <MathFormula tex="\{A, B, C\}" />, on obtient <MathFormula tex="G" /> via <MathFormula tex="A, B \to G" />,
            puis <MathFormula tex="H" /> via <MathFormula tex="G \to H" />, <MathFormula tex="F" /> via{' '}
            <MathFormula tex="B \to F" />, <MathFormula tex="J" /> via <MathFormula tex="C \to J" /> et enfin{' '}
            <MathFormula tex="I" /> via <MathFormula tex="C, J \to I" />. On obtient{' '}
            <strong><MathFormula tex="\{A, B, C\}^+ = \{A, B, C, F, G, H, I, J\}" /></strong> : il manque uniquement{' '}
            <MathFormula tex="D" /> et <MathFormula tex="E" />, donc <MathFormula tex="\{A, B, C\}" /> n’est pas une
            super-clé.
          </li>
          <li>
            <strong>Recherche des clés candidates :</strong> les attributs <MathFormula tex="A, B, C" /> et{' '}
            <MathFormula tex="D" /> n’apparaissent jamais en partie droite d’une dépendance. Or, en ajoutant{' '}
            <MathFormula tex="D" /> au résultat précédent, la règle <MathFormula tex="A, B, D \to E" /> se déclenche et
            produit <MathFormula tex="E" />. Comme <MathFormula tex="\{A, B, C, D\}^+ = U" />, l’ensemble{' '}
            <strong><MathFormula tex="\{A, B, C, D\}" /> est l’unique clé candidate</strong> de la relation.
          </li>
          <li>
            <strong>Diagnostic de la forme normale :</strong> la relation n’est <strong>pas en 3FN</strong>, et elle
            n’est même <strong>pas en 2FN</strong>. En effet, la dépendance <MathFormula tex="B \to F" /> fait dépendre
            l’attribut non-clé <MathFormula tex="F" /> d’une partie stricte <MathFormula tex="B" /> de la clé (violation
            de la 2FN), et la dépendance <MathFormula tex="G \to H" /> relie deux attributs non-clés entre eux
            (violation supplémentaire de la 3FN).
          </li>
        </ol>
      </WorkedExample>

      <MiniExercise
        title="Tester la FNBCK sur deux petits schémas (TD 2, exercice 5)"
        prompt={
          <div className="space-y-1.5">
            <p>
              Déterminez, en justifiant précisément votre réponse, si chacun des deux schémas suivants est en FNBCK :
            </p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>
                La relation <MathFormula tex="R(A, B, C)" /> dans laquelle <MathFormula tex="A" /> est une clé candidate
                et où la dépendance <MathFormula tex="B \to C" /> est connue (sans aucune autre dépendance portant sur{' '}
                <MathFormula tex="B" />).
              </li>
              <li>
                La relation <MathFormula tex="R(A, B, C, D)" /> dont l’ensemble de dépendances fonctionnelles non
                triviales est vide (<MathFormula tex="DF = \emptyset" />).
              </li>
            </ol>
          </div>
        }
        solution={
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong>Non, ce schéma n’est pas en FNBCK.</strong> La dépendance <MathFormula tex="B \to C" /> est non
              triviale, mais l’attribut <MathFormula tex="B" /> ne détermine pas la clé <MathFormula tex="A" /> : sa
              fermeture vaut uniquement <MathFormula tex="\{B, C\} \neq \{A, B, C\}" />. Comme la partie gauche{' '}
              <MathFormula tex="B" /> n’est pas une super-clé, la définition de la FNBCK est violée.
            </li>
            <li>
              <strong>Oui, ce schéma est en FNBCK.</strong> Puisqu’il n’existe aucune dépendance fonctionnelle non
              triviale, l’unique clé candidate est l’ensemble de tous les attributs{' '}
              <MathFormula tex="\{A, B, C, D\}" /> et aucune règle ne peut violer la condition de Boyce-Codd.
            </li>
          </ol>
        }
      />
    </section>
  </div>
);
