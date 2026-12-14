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

export const Bd3Sheet2: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 1. Dépendances fonctionnelles & Armstrong */}
    <section className="space-y-4">
      <SectionHeading
        id="b2-df"
        num="01"
        title="Dépendances Fonctionnelles (DF) & Axiomes d’Armstrong"
        subtitle="Toutes les définitions et règles de dérivation de la Feuille de Cours 1 (p.4)."
      />

      <SheetTable
        headers={['Règle de dérivation', 'Hypothèses', 'Conclusion']}
        rows={[
          [<strong>Réflexivité (Axiome)</strong>, <MathFormula key="r1" tex="X \subseteq Y" />, <MathFormula key="r2" tex="Y \to X" />],
          [<strong>Augmentation (Axiome)</strong>, <MathFormula key="a1" tex="X \to Y" />, <MathFormula key="a2" tex="X, Z \to Y, Z" />],
          [<strong>Transitivité (Axiome)</strong>, <MathFormula key="t1" tex="X \to Y \;\land\; Y \to Z" />, <MathFormula key="t2" tex="X \to Z" />],
          [<strong>Union</strong>, <MathFormula key="u1" tex="X \to Y \;\land\; X \to Z" />, <MathFormula key="u2" tex="X \to Y, Z" />],
          [<strong>Pseudo-transitivité</strong>, <MathFormula key="p1" tex="X \to Y \;\land\; W, Y \to Z" />, <MathFormula key="p2" tex="X, W \to Z" />],
          [<strong>Décomposition / Split</strong>, <MathFormula key="d1" tex="X \to Y \;\land\; Z \subseteq Y" />, <MathFormula key="d2" tex="X \to Z \quad (A\to B,C \Rightarrow A\to B \land A\to C)" />],
        ]}
      />

      <Callout type="method" title="Méthode infaillible pour trouver TOUTES les clés candidates d’un schéma R(U)">
        <ol className="list-decimal pl-5 space-y-1">
          <li>
            Repère l’ensemble <MathFormula tex="L" /> des attributs qui <strong>n’apparaissent JAMAIS en partie droite</strong>{' '}
            d’aucune DF non triviale : ils appartiennent obligatoirement à <strong>toute clé</strong> !
          </li>
          <li>
            Calcule la fermeture <MathFormula tex="L^+" />. Si <MathFormula tex="L^+ = U" />, alors{' '}
            <Cloze active={cloze}><strong><MathFormula tex="L" /> est l’UNIQUE clé</strong></Cloze> (gain de temps énorme !).
          </li>
          <li>
            Sinon, repère les attributs <MathFormula tex="M" /> qui apparaissent à la fois <strong>à gauche et à droite</strong>{' '}
            (les attributs uniquement à droite ne servent jamais dans une clé !), et complète minimalement{' '}
            <MathFormula tex="L" /> par des sous-ensembles de <MathFormula tex="M" /> jusqu’à obtenir{' '}
            <MathFormula tex="K^+ = U" /> sans aucun sous-ensemble strict qui soit déjà clé.
          </li>
        </ol>
      </Callout>
    </section>

    {/* 2. Hiérarchie des Formes Normales */}
    <section className="space-y-4">
      <SectionHeading
        id="b2-fn"
        num="02"
        title="1FN, 2FN, 3FN et FNBCK (Boyce-Codd)"
        subtitle="Critères exacts, anomalies éliminées et distinction fine entre 3FN et FNBCK."
      />

      <SheetTable
        headers={['Forme Normale', 'Définition formelle', 'Anomalies éliminées / Tolérances']}
        rows={[
          [<strong>1FN</strong>, 'Tout attribut est atomique (monovalué, indécomposable)', 'Élimine les listes / groupes répétitifs dans une cellule.'],
          [<strong>2FN</strong>, '1FN + aucun attribut non-clé ne dépend d’une PARTIE stricte d’une clé', 'Élimine les dépendances partielles (redondances liées à une partie de clé).'],
          [
            <strong>3FN</strong>,
            '2FN + aucun attribut non-clé ne dépend d’un autre attribut non-clé (équiv. : ∀ X→A non triviale, X super-clé OU A appartient à une clé)',
            'Élimine les dépendances transitives vers non-clés. TOLÈRE encore : non-clé → partie de clé et partie de clé → partie de clé !',
          ],
          [
            <strong>FNBCK</strong>,
            'Pour TOUTE DF élémentaire / non triviale X → A, X est une SUPER-CLÉ',
            'Élimine TOUTES les anomalies liées aux DF (strictement plus forte que 3FN).',
          ],
        ]}
      />

      <FormulaCard
        title="Test rapide 3FN vs FNBCK sur une DF non triviale X → A"
        tex="\text{FNBCK} : X \text{ est super-clé} \qquad;\qquad \text{3FN} : X \text{ est super-clé} \;\lor\; A \text{ appartient à une clé candidate}"
        cloze={cloze}
        accent="text-fuchsia-600 dark:text-fuchsia-400"
        note="Rappel de cours (TD 2 Ex 5 Q2) : R(A,B,C,D,E) avec {A→B ; B,C→E ; E,D→A} a pour clés {A,C,D}, {B,C,D}, {C,D,E} → tout attribut appartient à une clé ⇒ 3FN OUI, FNBCK NON !"
      />

      <WorkedExample
        title="Fermetures, Clé unique et diagnostic 3FN — TD 2 Ex 3"
        prompt={
          <p>
            Soit <MathFormula tex="R(A,B,C,D,E,F,G,H,I,J)" /> avec{' '}
            <MathFormula tex="DF = \{A,B,D\to E;\; A,B\to G;\; B\to F;\; C\to J;\; C,J\to I;\; G\to H\}" />.
            Calculer <MathFormula tex="\{A,C,G\}^+" />, <MathFormula tex="\{A,B,C\}^+" />, les clés et dire si{' '}
            <MathFormula tex="R" /> est en 3FN.
          </p>
        }
      >
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <MathFormula tex="\{A, C, G\}^+" /> : on part de <MathFormula tex="\{A,C,G\}" /> ; <MathFormula tex="G\to H" />{' '}
            ajoute <MathFormula tex="H" /> ; <MathFormula tex="C\to J" /> ajoute <MathFormula tex="J" /> ;{' '}
            <MathFormula tex="C,J\to I" /> ajoute <MathFormula tex="I" /> ⇒{' '}
            <strong><MathFormula tex="\{A, C, G, H, I, J\}" /></strong>.
          </li>
          <li>
            <MathFormula tex="\{A, B, C\}^+" /> : <MathFormula tex="A,B\to G\to H" />, <MathFormula tex="B\to F" />,{' '}
            <MathFormula tex="C\to J" />, <MathFormula tex="C,J\to I" /> ⇒{' '}
            <strong><MathFormula tex="\{A, B, C, F, G, H, I, J\}" /></strong> (il manque <MathFormula tex="D, E" />).
          </li>
          <li>
            <strong>Clé :</strong> <MathFormula tex="A, B, C, D" /> n’apparaissent jamais à droite et{' '}
            <MathFormula tex="\{A, B, C, D\}^+ = U" /> ⇒ <strong>unique clé <MathFormula tex="\{A, B, C, D\}" /></strong>.
          </li>
          <li>
            <strong>Forme normale :</strong> NON (même pas en 2FN !) car <MathFormula tex="B \to F" /> fait dépendre
            l’attribut non-clé <MathFormula tex="F" /> d’une partie stricte <MathFormula tex="B" /> de la clé (et{' '}
            <MathFormula tex="G \to H" /> est une dépendance transitive entre non-clés).
          </li>
        </ul>
      </WorkedExample>

      <MiniExercise
        title="Tester FNBCK sur 2 petits schémas (TD 2 Ex 5)"
        prompt={
          <p>
            (1) <MathFormula tex="R(A,B,C)" /> avec <MathFormula tex="B \to C" /> et <MathFormula tex="A" /> est une clé :
            peut-elle être en FNBCK ? (2) <MathFormula tex="R(A,B,C,D)" /> avec <MathFormula tex="DF = \emptyset" /> :
            est-elle en FNBCK ?
          </p>
        }
        solution={
          <ul className="list-disc pl-5 space-y-1">
            <li>
              (1) <strong>NON</strong> : <MathFormula tex="B \to C" /> est non triviale, mais <MathFormula tex="B" /> ne
              détermine pas <MathFormula tex="A" /> (sinon <MathFormula tex="B" /> serait clé, mais seule{' '}
              <MathFormula tex="B \to C" /> est donnée sur <MathFormula tex="B" />), donc <MathFormula tex="B" /> n’est
              pas super-clé !
            </li>
            <li>
              (2) <strong>OUI</strong> : sans DF non triviale, l’unique clé est <MathFormula tex="\{A,B,C,D\}" /> et aucune
              DF ne viole FNBCK.
            </li>
          </ul>
        }
      />
    </section>
  </div>
);
