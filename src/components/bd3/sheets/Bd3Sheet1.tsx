import React from 'react';
import { MathFormula } from '../../MathText';
import { Cloze } from '../../Cloze';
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
import { VennJoinsGrid } from '../Bd3Visuals';

export const Bd3Sheet1: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 1. EA vs Relationnel */}
    <section className="space-y-5">
      <SectionHeading
        id="b1-modeles"
        num="01"
        title="Modèle Entité-Association (EA) & Modèle Relationnel"
        subtitle="Comprendre le passage du modèle conceptuel au modèle logique relationnel et maîtriser les définitions officielles du Cours 1."
      />

      <CourseBlock title="Du monde réel au schéma relationnel">
        <p>
          La conception d’une base de données s’appuie traditionnellement sur deux niveaux d’abstraction complémentaires.
          On commence par décrire le domaine métier à l’aide du <strong>modèle Entité-Association (EA)</strong>, qui est
          un modèle <em>conceptuel</em> proche du langage naturel et indépendant de tout outil informatique : on y recense
          les objets d’intérêt (les entités), leurs propriétés (les attributs) et les liens qui les unissent (les associations).
        </p>
        <p>
          On traduit ensuite cette description vers le <strong>modèle relationnel</strong>, formalisé par Edgar F. Codd
          en 1970 et utilisé par l’immense majorité des systèmes de gestion de bases de données (SGBD) actuels. Sur le plan
          mathématique, une <strong>relation</strong> <MathFormula tex="R(A_1, A_2, \dots, A_k)" /> est un sous-ensemble fini
          du produit cartésien des domaines de ses attributs <MathFormula tex="D_1 \times D_2 \times \dots \times D_k" />.
          Parce qu’il s’agit d’un ensemble, l’ordre des lignes (appelées <em>tuples</em>) n’a aucune signification et une
          relation théorique ne contient jamais deux tuples strictement identiques — même si, en pratique, le langage SQL
          autorise les doublons tant qu’aucune clé ou clause <code>DISTINCT</code> n’est imposée.
        </p>
        <p>
          Il est également indispensable de distinguer le <strong>schéma</strong> d’une relation (son nom, ses attributs et
          ses contraintes, qui forment sa structure fixe dans le temps) de son <strong>instance</strong> (l’ensemble concret
          des tuples stockés dans la table à un instant donné, qui évolue au fil des insertions, modifications et suppressions).
          Le tableau ci-dessous résume la correspondance exacte entre les deux modèles.
        </p>
      </CourseBlock>

      <SheetTable
        headers={['Concept EA', 'Définition conceptuelle', 'Équivalent relationnel', 'Notation et précision']}
        rows={[
          [
            <strong>Entité</strong>,
            'Objet concret ou abstrait du monde réel possédant une existence propre et identifiable.',
            <strong>Relation (Table)</strong>,
            'Définie par un nom et un schéma relationnel listant ses attributs.',
          ],
          [
            <strong>Attribut</strong>,
            'Propriété élémentaire qui décrit une caractéristique d’une entité ou d’une association.',
            <strong>Attribut (Colonne)</strong>,
            <>
              Le nombre d’attributs d’une relation est son <strong>degré</strong>, noté <MathFormula tex="\delta(R)" />.
            </>,
          ],
          [
            <strong>Instance</strong>,
            'Occurrence particulière et concrète d’une entité (par exemple un employé précis).',
            <strong>Tuple (Ligne)</strong>,
            <>
              Le nombre de tuples présents dans une instance est sa <strong>cardinalité</strong>, notée <MathFormula tex="|R|" />.
            </>,
          ],
          [
            <strong>Clé (Identifiant)</strong>,
            'Attribut ou ensemble minimal d’attributs permettant de distinguer sans ambiguïté chaque instance.',
            <strong>Clé candidate / Clé primaire</strong>,
            'Doit être à la fois unique (deux tuples ne partagent pas la même valeur) et minimale (aucun attribut superflu).',
          ],
          [
            <strong>Association</strong>,
            'Lien sémantique reliant deux ou plusieurs entités, pouvant lui-même porter des attributs.',
            <strong>Clé étrangère ou Table d’association</strong>,
            'Caractérisée par ses cardinalités minimales et maximales (par exemple 0..N ou 1..1).',
          ],
          [
            <strong>Domaine</strong>,
            'Ensemble nommé et borné de valeurs atomiques admissibles pour un attribut.',
            <strong>Type SQL et contrainte CHECK</strong>,
            'Par exemple char(6), number(4) ou une liste fermée de valeurs autorisées.',
          ],
        ]}
      />

      <KeyPointsList
        title="Règles essentielles pour traduire un diagramme EA en tables relationnelles"
        items={[
          {
            lead: 'Traduction d’une entité',
            text: 'Chaque entité devient une table relationnelle dont les colonnes sont ses attributs et dont la clé primaire correspond à son identifiant.',
          },
          {
            lead: 'Association de cardinalité maximale 1 d’un côté (type 1–N)',
            text: 'Il est inutile de créer une table intermédiaire : on fait migrer la clé primaire de l’entité située du côté « N » comme clé étrangère dans la table située du côté « 1 ».',
          },
          {
            lead: 'Association de cardinalité N–M ou porteuse d’attributs',
            text: 'On crée une table dédiée qui reprend en clés étrangères les clés primaires de toutes les entités participantes (leur réunion forme généralement la clé primaire) ainsi que les attributs propres à l’association.',
          },
          {
            lead: 'Intégrité référentielle',
            text: 'Une clé étrangère garantit que toute valeur non nulle référencée dans une table fille existe effectivement comme valeur de clé primaire dans la table mère.',
          },
        ]}
      />

      <Callout type="exam" title="Points de vocabulaire fréquemment vérifiés au contrôle">
        <p>
          Ne confondez jamais le <strong>degré</strong> <MathFormula tex="\delta(R)" /> (le nombre de colonnes, déterminé
          par le schéma) avec la <strong>cardinalité</strong> <MathFormula tex="|R|" /> (le nombre de lignes, qui dépend de
          l’instance). Retenez également la hiérarchie des clés : une <em>super-clé</em> identifie de manière unique chaque
          tuple mais peut contenir des attributs inutiles ; une <em>clé candidate</em> est une super-clé minimale ; enfin,
          la <em>clé primaire</em> est l’unique clé candidate choisie par le concepteur pour identifier officiellement les
          lignes (elle interdit toute valeur <code>NULL</code>).
        </p>
      </Callout>
    </section>

    {/* 2. Algèbre relationnelle & diagrammes de Venn */}
    <section className="space-y-5">
      <SectionHeading
        id="b1-algebre"
        num="02"
        title="Algèbre Relationnelle : 5 Opérations de Base & Jointures"
        subtitle="Distinguer les opérateurs primitifs des opérateurs dérivés et savoir lire les jointures internes, externes et semi-jointures."
      />

      <CourseBlock title="Pourquoi formaliser les requêtes en algèbre relationnelle ?">
        <p>
          Alors que SQL est un langage <strong>déclaratif</strong> dans lequel on exprime <em>ce que</em> l’on souhaite
          obtenir sans dicter la marche à suivre, l’<strong>algèbre relationnelle</strong> est un langage{' '}
          <strong>procédural</strong> composé d’opérateurs qui prennent une ou deux relations en entrée et produisent une
          nouvelle relation en sortie. Cette propriété de <em>fermeture</em> permet d’enchaîner les opérateurs sous forme
          d’arbres algébriques : c’est exactement dans ce formalisme que le SGBD traduit, réécrit et optimise vos requêtes SQL.
        </p>
        <p>
          L’algèbre relationnelle repose sur <strong>cinq opérations dites de base (ou primitives)</strong>, car aucune d’entre
          elles ne peut être simulée à l’aide des quatre autres :
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>La projection</strong> <MathFormula tex="\pi_L(R)" /> opère une découpe <em>verticale</em> : elle ne
            conserve que les colonnes listées dans <MathFormula tex="L" /> et élimine automatiquement les doublons qui
            pourraient apparaître.
          </li>
          <li>
            <strong>La sélection</strong> (ou restriction) <MathFormula tex="\sigma_p(R)" /> opère un filtrage{' '}
            <em>horizontal</em> : elle ne garde que les tuples qui satisfont le prédicat logique <MathFormula tex="p" />,
            sans modifier le schéma de la relation.
          </li>
          <li>
            <strong>L’union</strong> <MathFormula tex="R \cup S" /> et <strong>la différence</strong>{' '}
            <MathFormula tex="R - S" /> combinent les tuples de deux relations qui doivent impérativement être{' '}
            <em>union-compatibles</em> (elles doivent avoir le même degré et des domaines compatibles deux à deux).
          </li>
          <li>
            <strong>Le produit cartésien</strong> <MathFormula tex="R \times S" /> associe chaque tuple de{' '}
            <MathFormula tex="R" /> à chaque tuple de <MathFormula tex="S" />. Le résultat possède un degré égal à{' '}
            <MathFormula tex="\delta(R) + \delta(S)" /> et une cardinalité égale à <MathFormula tex="|R| \times |S|" />.
          </li>
        </ul>
      </CourseBlock>

      <div className="grid gap-3 md:grid-cols-2">
        <FormulaCard
          title="Les 5 opérations de base (primitives)"
          tex="\{\, \pi \text{ (Projection)},\; \sigma \text{ (Sélection)},\; \cup \text{ (Union)},\; - \text{ (Différence)},\; \times \text{ (Produit cartésien)} \,\}"
          cloze={cloze}
          accent="text-violet-600 dark:text-violet-400"
          note="Toutes les autres opérations (intersection, complément, jointure naturelle, jointure interne ou externe, auto-jointure, semi-jointure et division) sont des opérations dérivées, exprimables à partir de ces cinq primitives."
        />
        <FormulaCard
          title="Réécritures et simplifications clés (Cours 1 Q4 et Q5)"
          tex="\begin{aligned} R \cap S &\equiv R - (R - S) \\ \pi_{(R.A,R.B,R.C)\cup(S.A,S.C)}(\sigma_{R.A=S.A \land R.C=S.C}(R\times S)) &\equiv R \bowtie S \\ \pi_{R.A,R.B,R.C}(\sigma_{R.A=S.A \land R.C=S.C}(R\times S)) &\equiv R \ltimes S \end{aligned}"
          cloze={cloze}
          accent="text-fuchsia-600 dark:text-fuchsia-400"
          note="Dans la dernière équivalence, la semi-jointure gauche R ⋉ S ne conserve que les colonnes de R pour les tuples qui possèdent au moins une correspondance dans S : c’est l’équivalent algébrique d’un filtre EXISTS ou IN."
        />
      </div>

      <CourseBlock title="Comprendre les différentes familles de jointures">
        <p>
          Le produit cartésien brut associe toutes les paires de lignes possibles, ce qui a rarement un sens métier. On le
          combine donc avec une sélection sur un critère de rapprochement pour former une <strong>jointure</strong> :
          on parle de <em>thêta-jointure</em> (<MathFormula tex="R \bowtie_\theta S" />) pour une condition quelconque,
          d’<em>équi-jointure</em> lorsque la condition n’utilise que l’égalité, et de <strong>jointure naturelle</strong>{' '}
          (<MathFormula tex="R \bowtie S" />) lorsqu’on impose l’égalité sur tous les attributs de même nom en ne conservant
          ensuite chaque attribut commun qu’une seule fois par projection.
        </p>
        <p>
          Une limite importante de la jointure interne (ou naturelle) est qu’elle élimine purement et simplement les tuples
          d’une relation qui ne trouvent aucun partenaire dans l’autre. Lorsque l’on souhaite conserver ces lignes orphelines
          en complétant les colonnes manquantes par la valeur spéciale <code>NULL</code>, on recourt aux{' '}
          <strong>jointures externes</strong> : gauche (<MathFormula tex="R \bullet\!\bowtie S" />, qui préserve tous les
          tuples de <MathFormula tex="R" />), droite (<MathFormula tex="R \bowtie\!\bullet S" />, qui préserve tous ceux
          de <MathFormula tex="S" />) ou complète (<MathFormula tex="R \bullet\!\bowtie\!\bullet S" />, qui préserve les
          deux côtés). Les diagrammes de Venn ci-dessous résument visuellement les zones conservées par chaque opération.
        </p>
      </CourseBlock>

      <VennJoinsGrid />
    </section>

    {/* 3. Patrons SQL avancés (TD 1) */}
    <section className="space-y-5">
      <SectionHeading
        id="b1-sql"
        num="03"
        title="Les 4 Patrons SQL Incontournables du TD 1"
        subtitle="Maîtriser la définition des contraintes DDL, l’agrégation GROUP BY/HAVING, les jointures externes sans perte et la division relationnelle."
      />

      <CourseBlock title="Passer des opérateurs algébriques aux requêtes SQL avancées">
        <p>
          En pratique, les exercices du TD 1 et les sujets d’examen mobilisent quatre patrons SQL qu’il faut savoir écrire
          sans hésitation : la déclaration propre des contraintes d’intégrité en DDL (<code>PRIMARY KEY</code>,{' '}
          <code>FOREIGN KEY</code>, <code>CHECK</code>, <code>NOT NULL</code>), le calcul d’agrégats par groupe avec{' '}
          <code>GROUP BY</code> et <code>HAVING</code>, la préservation des entités sans correspondance à l’aide de{' '}
          <code>LEFT OUTER JOIN</code>, et enfin la traduction du quantificateur universel (« pour tout… ») appelé{' '}
          <strong>division relationnelle</strong>.
        </p>
      </CourseBlock>

      <KeyPointsList
        title="Ordre logique d’évaluation et règles d’or de GROUP BY / HAVING"
        ordered
        items={[
          {
            lead: 'FROM et jointures',
            text: 'Le SGBD assemble d’abord les tables sources selon les conditions de jointure (clauses ON).',
          },
          {
            lead: 'WHERE (filtrage ligne par ligne)',
            text: 'Les tuples individuels qui ne vérifient pas le prédicat sont écartés avant tout regroupement. On ne peut donc jamais écrire une fonction d’agrégation comme COUNT ou SUM dans un WHERE.',
          },
          {
            lead: 'GROUP BY (formation des groupes)',
            text: 'Les lignes restantes sont partitionnées selon les valeurs des attributs de regroupement. Toute colonne affichée dans le SELECT en dehors d’une fonction d’agrégation doit obligatoirement figurer dans le GROUP BY.',
          },
          {
            lead: 'HAVING (filtrage des groupes)',
            text: 'On filtre enfin les groupes complets selon une condition portant sur les agrégats (par exemple HAVING COUNT(*) >= 3), avant de projeter le SELECT et de trier via ORDER BY.',
          },
        ]}
      />

      <Callout type="trap" title="Piège SQL n° 1 : la clause WHERE détruit votre LEFT OUTER JOIN !">
        <p>
          Supposons que l’on veuille afficher <strong>chaque service, même s’il n’a pas contribué au projet 222</strong>{' '}
          (question 3.5 du TD 1), en comptant le nombre d’heures travaillées sur ce projet. Lorsqu’un service n’a aucune
          ligne correspondante dans <code>Travail</code>, le <code>LEFT OUTER JOIN</code> conserve bien ce service mais
          remplit toutes les colonnes issues de <code>Travail</code> avec la valeur <code>NULL</code>.
        </p>
        <p>
          Si vous écrivez ensuite <code>WHERE t.nuproj = '222'</code>, la comparaison <code>NULL = '222'</code> s’évalue
          à <em>inconnu</em> (faux pour le filtrage) : tous les services sans participation sont éliminés et votre jointure
          externe redevient silencieusement une jointure interne ! La solution consiste à placer la condition sur la table
          de droite directement dans la clause{' '}
          <Cloze active={cloze}><strong><code>ON</code> du <code>LEFT JOIN</code></strong></Cloze> (ou bien dans une
          sous-requête pré-filtrée avant la jointure).
        </p>
      </Callout>

      <CodeBlock
        label="SQL — Comparaison : filtre dans ON (correct) vs dans WHERE (incorrect)"
        langColor="text-emerald-300"
        code={`-- CORRECT : le filtre sur le projet '222' s'applique pendant la jointure externe.
-- Les services sans participation restent présents avec un total de 0 heure.
SELECT s.nuserv, s.nomserv, COALESCE(SUM(t.duree), 0) AS total_heures
FROM Service s
LEFT OUTER JOIN Employe e ON e.nuserv = s.nuserv
LEFT OUTER JOIN Travail t ON t.matrempl = e.matrempl AND t.nuproj = '222'
GROUP BY s.nuserv, s.nomserv;

-- INCORRECT : mettre "WHERE t.nuproj = '222'" ici supprimerait tous les services
-- pour lesquels t.nuproj vaut NULL !`}
      />

      <CourseBlock title="La division relationnelle : exprimer le « pour tout » en SQL">
        <p>
          En algèbre relationnelle, la <strong>division</strong> <MathFormula tex="R(A, B) \div S(B)" /> retourne les
          valeurs de <MathFormula tex="A" /> qui sont associées dans <MathFormula tex="R" /> à <em>toutes</em> les valeurs
          de <MathFormula tex="B" /> présentes dans <MathFormula tex="S" />. Le langage SQL ne possède malheureusement
          aucun mot-clé <code>FOR ALL</code> ou <code>DIVIDE BY</code>. Pour contourner cette absence, on s’appuie sur une
          équivalence fondamentale de la logique du premier ordre : dire qu’une propriété est vraie pour <em>tous</em> les
          éléments d’un ensemble revient exactement à dire qu’il <strong>n’existe aucun élément</strong> pour lequel cette
          propriété soit fausse.
        </p>
        <p>
          C’est cette double négation qui produit le patron classique du <strong>double <code>NOT EXISTS</code></strong>.
          Pour vérifier qu’il est bien écrit, relisez toujours votre requête en français : « sélectionner les employés tels
          qu’il n’existe aucun projet concerné pour lequel il n’existe pas de ligne correspondante dans <code>Travail</code> ».
        </p>
      </CourseBlock>

      <WorkedExample
        title="Division relationnelle (« tous les projets du 01/01/2013 ») — TD 1 Q3.2"
        prompt={
          <p>
            Donner le matricule des employés qui travaillent sur <strong>tous</strong> les projets ayant débuté le 1er
            janvier 2013 (tables <code>Employe</code>, <code>Projet</code> et <code>Travail</code>).
          </p>
        }
      >
        <p>
          Commençons par traduire l’énoncé en logique du premier ordre, où <MathFormula tex="P" /> désigne l’ensemble des
          projets débutant le 1er janvier 2013 :
        </p>
        <MathFormula
          block
          tex="\forall p \in P,\; \text{Travaille}(e, p) \;\iff\; \neg\exists p \in P,\; \neg\text{Travaille}(e, p)"
        />
        <p>
          On traduit alors chaque négation d’existentiel par une clause <code>NOT EXISTS</code> corrélée avec la requête
          englobante (<code>e.matrempl</code> et <code>p.nuproj</code>) :
        </p>
        <CodeBlock
          label="SQL — Double NOT EXISTS (Division relationnelle)"
          langColor="text-violet-300"
          code={`SELECT e.matrempl
FROM Employe e
WHERE NOT EXISTS (
  -- Existe-t-il un projet du 01/01/2013 qui manque à cet employé ?
  SELECT 1
  FROM Projet p
  WHERE p.datedebut = TO_DATE('01-JAN-2013', 'DD-MON-YYYY')
    AND NOT EXISTS (
      -- L'employé e travaille-t-il sur ce projet p ?
      SELECT 1
      FROM Travail t
      WHERE t.matrempl = e.matrempl
        AND t.nuproj = p.nuproj
    )
);`}
        />
        <p>
          <strong>Remarque méthodologique :</strong> on peut aussi résoudre une division en comptant les projets distincts
          par employé via <code>GROUP BY t.matrempl HAVING COUNT(DISTINCT t.nuproj) = (SELECT COUNT(*) FROM Projet WHERE ...)</code>,
          mais le double <code>NOT EXISTS</code> reste la traduction universelle la plus fidèle à la logique relationnelle
          (attention simplement au cas dégénéré où aucun projet ne correspond à la date : le double <code>NOT EXISTS</code>{' '}
          renvoie alors tous les employés, car une propriété universelle sur l’ensemble vide est toujours vraie).
        </p>
      </WorkedExample>

      <MiniExercise
        title="Réécrire une opération dérivée à partir des 5 primitives"
        prompt={
          <p>
            Réécrire la jointure naturelle <MathFormula tex="R(A, B) \bowtie S(B, C)" /> en n’utilisant{' '}
            <strong>que</strong> les cinq opérations de base de l’algèbre relationnelle, puis expliquer le rôle de chaque
            étape.
          </p>
        }
        solution={
          <div className="space-y-2">
            <MathFormula block tex="R \bowtie S \;\equiv\; \pi_{R.A,\, R.B,\, S.C}\big(\sigma_{R.B = S.B}(R \times S)\big)" />
            <p>
              On commence par former toutes les combinaisons possibles avec le produit cartésien <MathFormula tex="R \times S" />{' '}
              (qui contient quatre colonnes : <MathFormula tex="R.A, R.B, S.B, S.C" />). On applique ensuite la sélection{' '}
              <MathFormula tex="\sigma_{R.B = S.B}" /> pour ne retenir que les paires concordant sur l’attribut commun{' '}
              <MathFormula tex="B" />. Enfin, la projection <MathFormula tex="\pi_{R.A,\, R.B,\, S.C}" /> supprime la
              colonne redondante <MathFormula tex="S.B" /> afin de ne conserver qu’un seul exemplaire de <MathFormula tex="B" />.
            </p>
          </div>
        }
      />
    </section>
  </div>
);
