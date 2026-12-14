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
import { HasseEx14After, HasseEx14Before, HasseEx15Cross } from '../TlpVisuals';

export const TlpSheet1: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 1. Relations binaires & propriétés */}
    <section className="space-y-5">
      <SectionHeading
        id="t1-relations"
        num="01"
        title="Relations binaires, Équivalence, Préordre & Ordre"
        subtitle="Les quatre propriétés fondamentales et comment les combiner pour classifier toute relation sans jamais confondre."
      />

      <CourseBlock title="Pourquoi étudier les relations binaires en informatique théorique ?">
        <p>
          En théorie des langages de programmation, nous manipulons sans cesse des objets abstraits : des mots, des
          expressions syntaxiques, des types ou des états d’exécution. Pour organiser ces objets, nous avons besoin de
          deux opérations intellectuelles élémentaires : <strong>regrouper</strong> ceux qui jouent le même rôle (par
          exemple deux termes identiques à un renommage de variables près) et <strong>hiérarchiser</strong> ceux qui
          sont plus simples ou plus généraux que d’autres (par exemple pour montrer qu’un calcul progresse vers un
          résultat final).
        </p>
        <p>
          L’outil mathématique qui unifie ces deux besoins est la <strong>relation binaire</strong> sur un ensemble{' '}
          <MathFormula tex="E" />. Formellement, une relation binaire <MathFormula tex="\mathcal{R}" /> sur{' '}
          <MathFormula tex="E" /> est simplement un sous-ensemble du produit cartésien <MathFormula tex="E \times E" />.
          Par commodité de lecture, on préfère écrire en notation infixe <MathFormula tex="x\mathcal{R}y" /> plutôt que{' '}
          <MathFormula tex="(x, y) \in \mathcal{R}" />. Quatre propriétés structurelles suffisent à caractériser toutes
          les relations rencontrées dans le cours.
        </p>
      </CourseBlock>

      <SheetTable
        headers={['Propriété', 'Définition formelle', 'Intuition et méthode de preuve ou de réfutation']}
        rows={[
          [
            <strong key="r" className="text-zinc-950 dark:text-white">Réflexive</strong>,
            <MathFormula key="rf" tex="\forall x \in E,\; x\mathcal{R}x" />,
            <span>
              Tout élément est en relation avec lui-même. Pour la prouver, on prend un élément quelconque{' '}
              <MathFormula tex="x \in E" /> et l’on montre <MathFormula tex="x\mathcal{R}x" />. Pour la réfuter, il
              suffit d’exhiber un unique élément <MathFormula tex="x" /> qui ne vérifie pas{' '}
              <MathFormula tex="x\mathcal{R}x" />.
            </span>,
          ],
          [
            <strong key="s" className="text-zinc-950 dark:text-white">Symétrique</strong>,
            <MathFormula key="sf" tex="\forall x,y \in E,\; x\mathcal{R}y \Rightarrow y\mathcal{R}x" />,
            <span>
              La relation fonctionne toujours dans les deux sens. Pour la réfuter, il suffit de trouver un couple{' '}
              <MathFormula tex="(x, y)" /> tel que <MathFormula tex="x\mathcal{R}y" /> soit vrai, mais que{' '}
              <MathFormula tex="y\mathcal{R}x" /> soit faux.
            </span>,
          ],
          [
            <strong key="a" className="text-zinc-950 dark:text-white">Antisymétrique</strong>,
            <MathFormula key="af" tex="\forall x,y \in E,\; (x\mathcal{R}y \land y\mathcal{R}x) \Rightarrow x = y" />,
            <span>
              Deux éléments <em>distincts</em> ne peuvent jamais être mutuellement en relation. Attention : ce n’est
              pas le contraire de la symétrie ! Pour la réfuter, il faut exhiber deux éléments distincts{' '}
              <MathFormula tex="x \neq y" /> tels que <MathFormula tex="x\mathcal{R}y" /> et{' '}
              <MathFormula tex="y\mathcal{R}x" /> soient tous deux vrais.
            </span>,
          ],
          [
            <strong key="t" className="text-zinc-950 dark:text-white">Transitive</strong>,
            <MathFormula key="tf" tex="\forall x,y,z \in E,\; (x\mathcal{R}y \land y\mathcal{R}z) \Rightarrow x\mathcal{R}z" />,
            <span>
              La relation se propage par enchaînement. Pour la réfuter, on exhibe un triplet{' '}
              <MathFormula tex="(x, y, z)" /> tel que <MathFormula tex="x\mathcal{R}y" /> et{' '}
              <MathFormula tex="y\mathcal{R}z" /> soient vrais, alors que <MathFormula tex="x\mathcal{R}z" /> est
              faux.
            </span>,
          ],
        ]}
      />

      <CourseBlock title="Trois grandes familles de relations">
        <p>
          En combinant ces quatre propriétés élémentaires, on obtient les trois structures fondamentales qui reviennent
          tout au long du semestre. Une <strong>relation d’équivalence</strong> exprime une forme d’égalité à un détail
          près : elle découpe l’ensemble <MathFormula tex="E" /> en paquets totalement disjoints appelés{' '}
          <em>classes d’équivalence</em>. Un <strong>préordre</strong> permet déjà de classer des objets du plus petit
          au plus grand, mais il tolère que deux objets distincts se retrouvent à égalité de rang (ex aequo). Enfin,
          une <strong>relation d’ordre</strong> ajoute l’antisymétrie afin d’interdire les ex aequo distincts : on parle
          d’<strong>ordre partiel</strong> par défaut (certains éléments peuvent rester incomparables), et d’
          <strong>ordre total</strong> lorsque deux éléments quelconques <MathFormula tex="x" /> et{' '}
          <MathFormula tex="y" /> sont toujours comparables (<MathFormula tex="x \preceq y" /> ou{' '}
          <MathFormula tex="y \preceq x" />).
        </p>
      </CourseBlock>

      <div className="grid gap-3 sm:grid-cols-3">
        <FormulaCard
          title="Relation d’équivalence"
          tex="\text{Réflexive} + \text{Symétrique} + \text{Transitive}"
          cloze={cloze}
          accent="text-teal-600 dark:text-teal-400"
          note="Elle partitionne l’ensemble E en classes d’équivalence disjointes, comme les arrêts accessibles par le réseau de tramway (Exercice 1.1) ou le renommage de substitutions (Exercice 3.3)."
        />
        <FormulaCard
          title="Préordre"
          tex="\text{Réflexive} + \text{Transitive}"
          cloze={cloze}
          accent="text-amber-600 dark:text-amber-400"
          note="L’antisymétrie n’est pas exigée. Les exemples classiques du cours sont la comparaison par nombre de segments (Exercice 1.2) et la comparaison de fiches de paye par la somme S + P (Exercice 1.3)."
        />
        <FormulaCard
          title="Relation d’ordre (partiel)"
          tex="\text{Réflexive} + \text{Antisymétrique} + \text{Transitive}"
          cloze={cloze}
          accent="text-emerald-600 dark:text-emerald-400"
          note="L’ordre devient total si, de plus, pour tous x et y dans E, on a x ≤ y ou y ≤ x (il n’existe aucune paire d’éléments incomparables)."
        />
      </div>

      <Callout type="trap" title="Piège classique d’examen : ne jamais confondre Préordre et Ordre !">
        <p>
          Dès qu’une relation compare deux objets <MathFormula tex="a" /> et <MathFormula tex="b" /> en passant par une{' '}
          <strong>fonction numérique non injective</strong> <MathFormula tex="f" /> — c’est-à-dire sous la forme{' '}
          <MathFormula tex="a\mathcal{R}b \iff f(a) \le f(b)" />, comme le nombre de segments{' '}
          <MathFormula tex="|\mathrm{seg}(a)|" /> d’un chiffre sur un afficheur (Exercice 1.2) ou la somme{' '}
          <MathFormula tex="S + P" /> d’une fiche de paye (Exercice 1.3) — elle hérite automatiquement de la réflexivité
          et de la transitivité de l’ordre usuel sur les nombres. En revanche, elle{' '}
          <strong>échoue systématiquement sur l’antisymétrie</strong> dès que deux objets distincts possèdent la même
          image par <MathFormula tex="f" /> : ce n’est donc qu’un préordre, pas un ordre.
        </p>
      </Callout>

      <WorkedExample
        title="Comparer des fiches de paye (S, P) — Exercice 1.3"
        prompt={
          <p>
            Une fiche de paye est modélisée par un couple <MathFormula tex="(S, P)" /> où <MathFormula tex="S" /> est le
            salaire et <MathFormula tex="P" /> le montant des primes. Étudier les propriétés des trois relations
            suivantes : <MathFormula tex="\mathcal{R}_1 : S \le S' \lor P \le P'" />,{' '}
            <MathFormula tex="\mathcal{R}_2 : S < S' \lor (S = S' \land P \le P')" /> et{' '}
            <MathFormula tex="\mathcal{R}_3 : S + P \le S' + P'" />.
          </p>
        }
      >
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Étude de <MathFormula tex="\mathcal{R}_1" /> (comparaison avec un « OU » logique) :</strong> cette
            relation est bien réflexive (puisque <MathFormula tex="S \le S" /> est toujours vrai), mais elle n’est{' '}
            <strong>pas transitive</strong>. En effet, on a <MathFormula tex="(2, 2)\mathcal{R}_1(3, 0)" /> car{' '}
            <MathFormula tex="2 \le 3" />, ainsi que <MathFormula tex="(3, 0)\mathcal{R}_1(1, 1)" /> car{' '}
            <MathFormula tex="0 \le 1" /> ; pourtant <MathFormula tex="(2, 2)\mathcal{R}_1(1, 1)" /> est faux car{' '}
            <MathFormula tex="2 > 1" /> et <MathFormula tex="2 > 1" />. Elle n’est <strong>pas non plus antisymétrique</strong>,
            puisque <MathFormula tex="(1, 5)\mathcal{R}_1(2, 1)" /> (grâce à <MathFormula tex="1 \le 2" />) et{' '}
            <MathFormula tex="(2, 1)\mathcal{R}_1(1, 5)" /> (grâce à <MathFormula tex="1 \le 5" />), bien que les deux
            couples soient distincts. Ce n’est donc ni un préordre, ni un ordre.
          </li>
          <li>
            <strong>Étude de <MathFormula tex="\mathcal{R}_2" /> (ordre lexicographique) :</strong> c’est un{' '}
            <strong>ordre total</strong>. La réflexivité est immédiate grâce au second terme de la disjonction (
            <MathFormula tex="S = S \land P \le P" />). Pour l’antisymétrie, supposons{' '}
            <MathFormula tex="(S, P)\mathcal{R}_2(S', P')" /> et <MathFormula tex="(S', P')\mathcal{R}_2(S, P)" /> : en
            développant par distributivité du « ET » sur le « OU », on obtient quatre cas. Les trois cas faisant
            intervenir une inégalité stricte (<MathFormula tex="S < S' \land S' < S" />,{' '}
            <MathFormula tex="S < S' \land S' = S" />, <MathFormula tex="S = S' \land S' < S" />) sont contradictoires.
            Il ne reste que le quatrième cas : <MathFormula tex="S = S'" /> avec <MathFormula tex="P \le P'" /> et{' '}
            <MathFormula tex="P' \le P" />, ce qui impose <MathFormula tex="P = P'" />, donc{' '}
            <MathFormula tex="(S, P) = (S', P')" />. La transitivité se démontre de même en distinguant les quatre cas,
            et la totalité découle directement de la trichotomie sur les nombres (<MathFormula tex="S < S'" />,{' '}
            <MathFormula tex="S > S'" /> ou <MathFormula tex="S = S'" />).
          </li>
          <li>
            <strong>Étude de <MathFormula tex="\mathcal{R}_3" /> (comparaison par la somme totale) :</strong> cette
            relation est réflexive et transitive par héritage de <MathFormula tex="\le" />, mais elle échoue sur
            l’antisymétrie : les fiches <MathFormula tex="(1, 2)" /> et <MathFormula tex="(2, 1)" /> ont toutes deux une
            somme égale à <MathFormula tex="3" />, donc elles sont mutuellement en relation bien que{' '}
            <MathFormula tex="(1, 2) \neq (2, 1)" />. Il s’agit uniquement d’un <strong>préordre</strong>.
          </li>
        </ul>
      </WorkedExample>
    </section>

    {/* 2. Hasse & Treillis */}
    <section className="space-y-5">
      <SectionHeading
        id="t1-treillis"
        num="02"
        title="Diagramme de Hasse, Bornes (inf / sup) & Treillis"
        subtitle="Représenter visuellement un ordre fini, calculer ses bornes et identifier une structure de treillis."
      />

      <CourseBlock title="Lire et construire un diagramme de Hasse">
        <p>
          Représenter une relation d’ordre sur un ensemble fini <MathFormula tex="(E, \preceq)" /> en dessinant toutes
          les flèches du graphe orienté deviendrait très vite illisible : chaque sommet porterait une boucle (à cause de
          la réflexivité) et chaque chemin engendrerait une multitude de raccourcis (à cause de la transitivité). Le{' '}
          <strong>diagramme de Hasse</strong> élimine toutes ces redondances grâce à trois conventions graphiques :
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            On n’indique pas les flèches : la relation se lit toujours <strong>de bas en haut</strong> (si un chemin
            strictement montant relie <MathFormula tex="x" /> à <MathFormula tex="y" />, alors{' '}
            <MathFormula tex="x \preceq y" />).
          </li>
          <li>
            On supprime toutes les boucles réflexives <MathFormula tex="x \to x" />, puisque la réflexivité est
            automatiquement sous-entendue.
          </li>
          <li>
            On supprime toutes les arêtes déductibles par transitivité : on ne trace une arête directe entre{' '}
            <MathFormula tex="x" /> et <MathFormula tex="z" /> que si <MathFormula tex="x \prec z" /> et qu’il n’existe
            aucun élément intermédiaire <MathFormula tex="y" /> tel que <MathFormula tex="x \prec y \prec z" />.
          </li>
        </ul>
      </CourseBlock>

      <CourseBlock title="Majorants, minorants, bornes et définition d’un treillis">
        <p>
          Étant donné un sous-ensemble <MathFormula tex="X \subseteq E" />, un <strong>majorant</strong> de{' '}
          <MathFormula tex="X" /> est un élément <MathFormula tex="u \in E" /> qui se situe au-dessus de tous les
          éléments de <MathFormula tex="X" /> (soit <MathFormula tex="\forall x \in X,\; x \preceq u" />). Lorsque
          l’ensemble des majorants de <MathFormula tex="X" /> admet un plus petit élément, celui-ci est unique (par
          antisymétrie) et s’appelle la <strong>borne supérieure</strong> de <MathFormula tex="X" />, notée{' '}
          <MathFormula tex="\sup(X)" />. De manière parfaitement symétrique, un <strong>minorant</strong> de{' '}
          <MathFormula tex="X" /> est inférieur à tous les éléments de <MathFormula tex="X" />, et le plus grand de tous
          les minorants, s’il existe, s’appelle la <strong>borne inférieure</strong>, notée{' '}
          <MathFormula tex="\inf(X)" />.
        </p>
        <p>
          On dit enfin que l’ensemble ordonné <MathFormula tex="(E, \preceq)" /> est un <strong>treillis</strong> si{' '}
          <em>toute paire d’éléments</em> <MathFormula tex="\{x, y\} \subseteq E" /> admet à la fois une borne
          inférieure <MathFormula tex="\inf\{x, y\}" /> et une borne supérieure <MathFormula tex="\sup\{x, y\}" />.
          Cette structure est omniprésente en informatique, notamment dans les systèmes de types, l’analyse statique de
          programmes et la théorie du point fixe (qui fondera les définitions inductives du chapitre suivant).
        </p>
      </CourseBlock>

      <div className="grid gap-3 md:grid-cols-2">
        <FormulaCard
          title="Borne supérieure sup(X) = plus petit majorant"
          tex="m = \sup(X) \iff (\forall x\in X,\, x\le m) \land (\forall u,\; \text{maj}(u,X) \Rightarrow m\le u)"
          cloze={cloze}
          accent="text-teal-600 dark:text-teal-400"
          note="Lecture visuelle sur un diagramme de Hasse : c’est le premier point de rencontre (le plus bas) que l’on peut atteindre en montant depuis tous les éléments de X."
        />
        <FormulaCard
          title="Borne inférieure inf(X) = plus grand minorant"
          tex="m = \inf(X) \iff (\forall x\in X,\, m\le x) \land (\forall l,\; \text{min}(l,X) \Rightarrow l\le m)"
          cloze={cloze}
          accent="text-emerald-600 dark:text-emerald-400"
          note="Lecture visuelle sur un diagramme de Hasse : c’est le dernier point de rencontre (le plus haut) que l’on peut atteindre en descendant depuis tous les éléments de X."
        />
      </div>

      <Callout type="method" title="Méthode rapide : vérifier si un diagramme de Hasse fini est un treillis">
        <ol className="list-decimal pl-5 space-y-1.5">
          <li>
            <strong>Première vérification (condition nécessaire) :</strong> un ordre fini qui est un treillis possède
            obligatoirement un <strong>plus petit élément</strong> (<MathFormula tex="\bot" />, en bas du diagramme) et
            un <strong>plus grand élément</strong> (<MathFormula tex="\top" />, au sommet du diagramme). Dès que le
            diagramme présente deux éléments maximaux incomparables (comme <MathFormula tex="4" /> et{' '}
            <MathFormula tex="5" /> dans l’Exercice 1.4 ci-dessous) ou deux éléments minimaux incomparables, on peut
            immédiatement conclure que ce n’est <em>pas</em> un treillis.
          </li>
          <li>
            <strong>Deuxième vérification (attention, la première condition ne suffit pas !) :</strong> même lorsque{' '}
            <MathFormula tex="\bot" /> et <MathFormula tex="\top" /> existent, examinez les niveaux intermédiaires à la
            recherche d’un motif en <strong>croix ou sablier</strong> (illustré par l’Exercice 1.5 ci-dessous, où deux
            éléments incomparables <MathFormula tex="d" /> et <MathFormula tex="e" /> sont tous deux inférieurs à deux
            éléments incomparables <MathFormula tex="b" /> et <MathFormula tex="c" />). Ce motif brise doublement la
            structure de treillis : les majorants de <MathFormula tex="\{d, e\}" /> sont{' '}
            <MathFormula tex="\{a, b, c\}" /> qui n’a pas de plus petit élément (donc <MathFormula tex="\sup\{d, e\}" />{' '}
            n’existe pas), et les minorants de <MathFormula tex="\{b, c\}" /> sont <MathFormula tex="\{d, e, f\}" /> qui
            n’a pas de plus grand élément (donc <MathFormula tex="\inf\{b, c\}" /> n’existe pas).
          </li>
        </ol>
      </Callout>

      <div className="grid gap-3 md:grid-cols-3">
        <HasseEx14Before />
        <HasseEx14After />
        <HasseEx15Cross />
      </div>

      <CourseBlock title="Propriétés de monotonie des bornes (Exercices 1.6 et 1.7)">
        <p>
          Lorsque l’on compare des paires d’éléments dans un treillis ou que l’on agrandit un sous-ensemble{' '}
          <MathFormula tex="E_1 \subseteq E_2" />, comment évoluent les bornes inférieure et supérieure ? Sur deux
          paires d’éléments ordonnées composante par composante (<MathFormula tex="x \le x'" /> et{' '}
          <MathFormula tex="y \le y'" />), les deux opérations <MathFormula tex="\inf" /> et{' '}
          <MathFormula tex="\sup" /> sont croissantes. En revanche, lorsque l’on fait varier l’ensemble lui-même par
          inclusion (<MathFormula tex="E_1 \subseteq E_2" /> avec <MathFormula tex="E_1 \neq \emptyset" />), un
          phénomène d’inversion apparaît : plus l’ensemble contient d’éléments, plus il est difficile de le minorer
          (donc le plus grand minorant <MathFormula tex="\inf" /> ne peut que baisser ou rester égal) et plus il faut
          monter haut pour le majorer (donc le plus petit majorant <MathFormula tex="\sup" /> ne peut qu’augmenter ou
          rester égal).
        </p>
      </CourseBlock>

      <FormulaCard
        title="Monotonie des bornes inf et sup (Exercices 1.6 & 1.7)"
        tex="x\le x' \land y\le y' \implies \inf\{x,y\}\le\inf\{x',y'\} \;\land\; \sup\{x,y\}\le\sup\{x',y'\} \quad;\quad E_1\subseteq E_2 \;(E_1\neq\emptyset) \implies \inf(E_2)\le\inf(E_1)\le\sup(E_1)\le\sup(E_2)"
        cloze={cloze}
        accent="text-teal-600 dark:text-teal-400"
        note={
          <span>
            Retenez bien l’inversion de sens pour l’inclusion <MathFormula tex="E_1 \subseteq E_2" /> : la borne
            inférieure <Cloze active={cloze}><strong>inf est anti-monotone</strong></Cloze> (agrandir l’ensemble fait
            diminuer la borne inférieure), tandis que la borne supérieure <strong>sup est monotone</strong>.
          </span>
        }
      />

      <KeyPointsList
        title="Comment démontrer rigoureusement ces inégalités à l’examen ?"
        items={[
          {
            lead: 'Pour montrer A ≤ sup(B)',
            text: (
              <span>
                Il suffit le plus souvent de montrer que <MathFormula tex="A" /> est inférieur à un élément de{' '}
                <MathFormula tex="B" />, ou de montrer que <MathFormula tex="\sup(B)" /> majore tout un ensemble dont{' '}
                <MathFormula tex="A" /> est la borne supérieure (par exemple, dans l’Exercice 1.6,{' '}
                <MathFormula tex="\sup\{x', y'\}" /> majore <MathFormula tex="x'" /> et <MathFormula tex="y'" />, donc
                par transitivité il majore aussi <MathFormula tex="x" /> et <MathFormula tex="y" /> ; étant un majorant
                de <MathFormula tex="\{x, y\}" />, il est nécessairement supérieur au plus petit majorant{' '}
                <MathFormula tex="\sup\{x, y\}" />).
              </span>
            ),
          },
          {
            lead: 'Pour montrer inf(E₂) ≤ inf(E₁) lorsque E₁ ⊆ E₂',
            text: (
              <span>
                Tout élément de <MathFormula tex="E_1" /> appartient aussi à <MathFormula tex="E_2" />. Puisque{' '}
                <MathFormula tex="\inf(E_2)" /> minore tous les éléments de <MathFormula tex="E_2" />, il minore en
                particulier tous les éléments de <MathFormula tex="E_1" />. C’est donc un minorant de{' '}
                <MathFormula tex="E_1" />, ce qui implique par définition de la borne inférieure que{' '}
                <MathFormula tex="\inf(E_2) \le \inf(E_1)" />.
              </span>
            ),
          },
          {
            lead: 'Pourquoi exiger E₁ ≠ ∅ dans l’inégalité centrale inf(E₁) ≤ sup(E₁) ?',
            text: (
              <span>
                On choisit un témoin <MathFormula tex="x_0 \in E_1" /> : par définition,{' '}
                <MathFormula tex="\inf(E_1) \le x_0 \le \sup(E_1)" />, d’où la conclusion par transitivité. Sans
                l’hypothèse <MathFormula tex="E_1 \neq \emptyset" />, l’inégalité devient fausse dans un treillis non
                trivial car <MathFormula tex="\inf(\emptyset) = \top" /> et <MathFormula tex="\sup(\emptyset) = \bot" /> !
              </span>
            ),
          },
        ]}
      />
    </section>

    {/* 3. Ordre bien-fondé, dense, bien-ordonné */}
    <section className="space-y-5">
      <SectionHeading
        id="t1-bienfonde"
        num="03"
        title="Ordre Bien-Fondé, Ordre Dense & Bon Ordre (Exercice 1.8)"
        subtitle="La clé théorique indispensable qui servira au chapitre 4 pour démontrer la terminaison des systèmes de réécriture."
      />

      <CourseBlock title="Empêcher les descentes infinies : l’intuition de l’ordre bien-fondé">
        <p>
          En informatique, lorsque l’on cherche à prouver qu’une boucle ou un système de réécriture finit toujours par
          s’arrêter, on associe à chaque étape du calcul une mesure appartenant à un ensemble ordonné qui décroît
          strictement à chaque pas. Mais une décroissance stricte ne garantit la terminaison que si l’ensemble ordonné
          ne permet pas de descendre éternellement : sur les nombres rationnels positifs, la suite{' '}
          <MathFormula tex="1 > \frac{1}{2} > \frac{1}{3} > \frac{1}{4} > \dots" /> décroît strictement sans jamais
          s’arrêter !
        </p>
        <p>
          C’est pour exclure ce genre de comportement que l’on définit un <strong>ordre bien-fondé</strong> : un ordre
          dans lequel il n’existe aucune suite infinie strictement décroissante. À l’opposé de cette idée de « pas
          discrets » qui finissent par toucher un plancher, un <strong>ordre dense</strong> autorise toujours à glisser
          un nouvel élément strictement entre deux éléments comparables. Enfin, lorsqu’un ordre est à la fois{' '}
          <strong>total</strong> et assure que toute partie non vide possède un minimum, on parle de{' '}
          <strong>bon ordre</strong> (ou d’ensemble <em>bien-ordonné</em>), dont le modèle de référence est{' '}
          <MathFormula tex="(\mathbb{N}, \le)" />.
        </p>
      </CourseBlock>

      <SheetTable
        headers={['Notion', 'Définition formelle', 'Exemples vérifiant la propriété', 'Contre-exemples classiques du TD 1']}
        rows={[
          [
            <strong key="bf" className="text-zinc-950 dark:text-white">Bien-fondé</strong>,
            <MathFormula key="bfd" tex="\neg\exists\text{ chaîne infinie } \dots \prec x_{n+1} \prec x_n \prec \dots \prec x_1" />,
            <span key="bfe">
              <MathFormula tex="(\mathbb{N}, \le)" /> ainsi que l’ordre length-lexicographique sur l’ensemble des mots{' '}
              <MathFormula tex="\Sigma^*" /> (on compare d’abord la longueur, puis par ordre lexicographique).
            </span>,
            <span key="bfc">
              <MathFormula tex="(\mathbb{Q}, \le)" /> via la suite décroissante <MathFormula tex="(1/n)_{n \ge 1}" /> ;
              et l’ordre lexicographique pur sur <MathFormula tex="\Sigma^*" /> (avec <MathFormula tex="a < b" />), car{' '}
              <MathFormula tex="b \succ ab \succ aab \succ aaab \succ \dots" /> est une descente infinie !
            </span>,
          ],
          [
            <strong key="dn" className="text-zinc-950 dark:text-white">Dense</strong>,
            <MathFormula key="dnd" tex="\forall x, z \in E,\; x \prec z \Rightarrow \exists y \in E,\; x \prec y \prec z" />,
            <span key="dne">
              <MathFormula tex="(\mathbb{Q}, \le)" /> et <MathFormula tex="(\mathbb{R}, \le)" />, puisque la moyenne{' '}
              <MathFormula tex="y = \frac{x + z}{2}" /> vérifie toujours <MathFormula tex="x < y < z" />.
            </span>,
            <span key="dnc">
              <MathFormula tex="(\mathbb{N}, \le)" /> (aucun entier entre <MathFormula tex="0" /> et{' '}
              <MathFormula tex="1" />) ; les mots munis de l’ordre lexicographique, car aucun mot ne s’intercale
              entre <MathFormula tex="a" /> et <MathFormula tex="aa" />.
            </span>,
          ],
          [
            <strong key="bo" className="text-zinc-950 dark:text-white">Bien-ordonné</strong>,
            <span>
              Ordre <strong>total</strong> tel que toute partie non vide <MathFormula tex="S \subseteq E" /> admet un{' '}
              <strong>plus petit élément</strong> dans <MathFormula tex="S" />.
            </span>,
            <span key="boe">
              <MathFormula tex="(\mathbb{N}, \le)" /> et tout ensemble fini muni d’un ordre total.
            </span>,
            <span key="boc">
              <MathFormula tex="(\mathbb{Z}, \le)" /> (l’ensemble lui-même n’a pas de minimum) et{' '}
              <MathFormula tex="(\mathbb{Q}, \le)" /> (l’intervalle <MathFormula tex="]0, 1[" /> n’a pas de minimum).
            </span>,
          ],
        ]}
      />

      <FormulaCard
        title="Théorème fondamental (Exercice 1.8 — Question 3)"
        tex="(E, \preceq) \text{ est bien-ordonné} \iff (E, \preceq) \text{ est totalement ordonné ET bien-fondé}"
        cloze={cloze}
        accent="text-emerald-600 dark:text-emerald-400"
        note="Ce théorème établit le lien exact entre la définition statique du bon ordre (existence d’un minimum dans toute partie non vide) et la caractérisation dynamique par l’absence de descente infinie."
      />

      <CourseBlock title="Démonstration complète du théorème (Exercice 1.8 — Question 3)">
        <p>
          Cette démonstration repose sur deux raisonnements par l’absurde très élégants qu’il faut savoir reproduire
          proprement à l’examen :
        </p>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Sens direct (<MathFormula tex="\Rightarrow" />) :</strong> supposons que{' '}
            <MathFormula tex="(E, \preceq)" /> soit bien-ordonné. Par définition, il est déjà totalement ordonné.
            Montrons qu’il est bien-fondé en raisonnant par l’absurde : supposons qu’il existe une suite infinie
            strictement décroissante <MathFormula tex="x_0 \succ x_1 \succ x_2 \succ \dots" /> dans{' '}
            <MathFormula tex="E" />. Considérons l’ensemble de ses termes{' '}
            <MathFormula tex="S = \{x_n \mid n \in \mathbb{N}\}" />. Cet ensemble est une partie non vide de{' '}
            <MathFormula tex="E" /> (car il contient au moins <MathFormula tex="x_0" />). Comme{' '}
            <MathFormula tex="E" /> est bien-ordonné, <MathFormula tex="S" /> possède un plus petit élément, qui s’écrit{' '}
            <MathFormula tex="x_{n_0}" /> pour un certain rang <MathFormula tex="n_0 \in \mathbb{N}" />. Or le terme
            suivant <MathFormula tex="x_{n_0 + 1}" /> appartient lui aussi à <MathFormula tex="S" /> et vérifie{' '}
            <MathFormula tex="x_{n_0 + 1} \prec x_{n_0}" />, ce qui contredit la minimalité de{' '}
            <MathFormula tex="x_{n_0}" />. Aucune chaîne infinie décroissante ne peut donc exister.
          </li>
          <li>
            <strong>Sens réciproque (<MathFormula tex="\Leftarrow" />) :</strong> supposons que{' '}
            <MathFormula tex="(E, \preceq)" /> soit totalement ordonné et bien-fondé. Raisonnons par l’absurde en
            supposant qu’il existe une partie non vide <MathFormula tex="S \subseteq E" /> qui ne possède pas de plus
            petit élément. Puisque <MathFormula tex="S" /> est non vide, on peut choisir un premier élément{' '}
            <MathFormula tex="x_0 \in S" />. Comme <MathFormula tex="x_0" /> n’est pas le plus petit élément de{' '}
            <MathFormula tex="S" />, il existe un élément <MathFormula tex="x_1 \in S" /> tel que{' '}
            <MathFormula tex="\neg(x_0 \preceq x_1)" />. C’est ici que l’hypothèse d’<strong>ordre total</strong> est
            décisive : puisque tous les éléments sont comparables, <MathFormula tex="\neg(x_0 \preceq x_1)" /> implique
            nécessairement <MathFormula tex="x_1 \prec x_0" />. En répétant le même argument à partir de{' '}
            <MathFormula tex="x_1" />, puis de <MathFormula tex="x_2" />, et ainsi de suite, on construit une chaîne
            infinie strictement décroissante <MathFormula tex="x_0 \succ x_1 \succ x_2 \succ \dots" />, ce qui contredit
            le fait que l’ordre soit bien-fondé. Toute partie non vide de <MathFormula tex="E" /> admet donc un plus
            petit élément.
          </li>
        </ol>
      </CourseBlock>

      <MiniExercise
        title="Treillis de divisibilité D(12)"
        prompt={
          <p>
            On considère l’ensemble <MathFormula tex="D(12) = \{1, 2, 3, 4, 6, 12\}" /> des diviseurs positifs de 12,
            muni de la relation « divise » notée <MathFormula tex="a \mid b" />. Calculer{' '}
            <MathFormula tex="\inf\{4, 6\}" />, <MathFormula tex="\sup\{4, 6\}" />, <MathFormula tex="\inf\{3, 4\}" />{' '}
            et <MathFormula tex="\sup\{2, 3\}" />. L’ensemble ordonné <MathFormula tex="(D(12), \mid)" /> est-il un
            treillis ?
          </p>
        }
        solution={
          <div className="space-y-2">
            <p>
              Dans <MathFormula tex="(D(12), \mid)" />, un minorant commun de deux entiers <MathFormula tex="a" /> et{' '}
              <MathFormula tex="b" /> est un diviseur commun ; le plus grand minorant (au sens de la divisibilité) est
              donc le plus grand commun diviseur : <MathFormula tex="\inf\{a, b\} = \mathrm{pgcd}(a, b)" />. De façon
              symétrique, un majorant commun est un multiple commun ; le plus petit majorant est le plus petit commun
              multiple : <MathFormula tex="\sup\{a, b\} = \mathrm{ppcm}(a, b)" />.
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <MathFormula tex="\inf\{4, 6\} = \mathrm{pgcd}(4, 6) = 2" /> et{' '}
                <MathFormula tex="\sup\{4, 6\} = \mathrm{ppcm}(4, 6) = 12" />.
              </li>
              <li>
                <MathFormula tex="\inf\{3, 4\} = \mathrm{pgcd}(3, 4) = 1" /> et{' '}
                <MathFormula tex="\sup\{2, 3\} = \mathrm{ppcm}(2, 3) = 6" />.
              </li>
            </ul>
            <p>
              <strong>Conclusion :</strong> oui, <MathFormula tex="(D(12), \mid)" /> est bien un treillis, de plus petit
              élément <MathFormula tex="1" /> et de plus grand élément <MathFormula tex="12" />. En effet, si deux
              entiers <MathFormula tex="a" /> et <MathFormula tex="b" /> divisent <MathFormula tex="12" />, alors leur{' '}
              <MathFormula tex="\mathrm{pgcd}" /> (qui divise <MathFormula tex="a" />) et leur{' '}
              <MathFormula tex="\mathrm{ppcm}" /> (puisque <MathFormula tex="12" /> est un multiple commun de{' '}
              <MathFormula tex="a" /> et <MathFormula tex="b" />) appartiennent encore tous deux à{' '}
              <MathFormula tex="D(12)" />.
            </p>
          </div>
        }
      />
    </section>
  </div>
);
