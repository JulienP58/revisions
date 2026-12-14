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

export const TlpSheet2: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-10">
    {/* 1. Définitions inductives & Règles d'inférence */}
    <section className="space-y-5">
      <SectionHeading
        id="t2-inductive"
        num="01"
        title="Définitions inductives, règles d’inférence et arbres de dérivation"
        subtitle="Construire rigoureusement un ensemble infini E à partir d’éléments initiaux et de règles de génération finies."
      />

      <CourseBlock title="Pourquoi et comment définir un ensemble par induction ?">
        <p>
          En informatique théorique, presque tous les objets fondamentaux (les expressions arithmétiques, les programmes
          bien typés, les arbres binaires ou les mots d’un langage formel) forment des ensembles <strong>infinis</strong>{' '}
          qu’il est impossible d’énumérer en extension. On les spécifie donc grâce à une <strong>définition
          inductive</strong> : on décrit comment fabriquer progressivement les éléments de{' '}
          <MathFormula tex="E \subseteq U" /> à partir d’éléments élémentaires.
        </p>
        <p>
          Toute définition inductive comporte trois volets indissociables : les <strong>clauses de base (axiomes)</strong>{' '}
          qui injectent les premiers éléments dans <MathFormula tex="E" />, les <strong>clauses d’induction</strong>{' '}
          (règles d’inférence) qui permettent de produire un nouvel élément à partir d’éléments déjà construits, et la{' '}
          <strong>clause extrémale</strong> (souvent implicite) qui stipule que <em>rien d’autre n’appartient à E</em>.
          En d’autres termes, <MathFormula tex="E" /> est le <strong>plus petit ensemble</strong> contenant les axiomes
          et stable par les règles d’induction. Pour prouver qu’un élément précis appartient à <MathFormula tex="E" />,
          on exhibe son <strong>arbre de dérivation</strong>, dont toutes les feuilles sont des axiomes et la racine est
          l’élément visé.
        </p>
      </CourseBlock>

      <div className="grid gap-4 md:grid-cols-2">
        <FormulaCard
          title="Notation en règles d’inférence (TD 2, exercice 2.2)"
          tex="\frac{}{(0,0) \in E} \qquad \frac{(x,y) \in E}{(x+2, y) \in E} \qquad \frac{(x,y) \in E}{(x, y+3) \in E}"
          cloze={cloze}
          accent="text-emerald-600 dark:text-emerald-400"
          note="Au-dessus de la barre horizontale figurent les prémisses (conditions déjà établies) ; en dessous figure la conclusion. Une règle sans rien au-dessus de la barre représente un axiome (cas de base)."
        />
        <FormulaCard
          title="Deux arbres de dérivation distincts pour prouver (2, 3) ∈ E"
          tex="\dfrac{\dfrac{\dfrac{}{(0,0)\in E}}{(0,3)\in E}}{(2,3)\in E} \qquad\text{et}\qquad \dfrac{\dfrac{\dfrac{}{(0,0)\in E}}{(2,0)\in E}}{(2,3)\in E}"
          cloze={cloze}
          accent="text-teal-600 dark:text-teal-400"
          note="Un même élément peut admettre plusieurs arbres de dérivation différents selon l’ordre d’application des règles. Ce qui compte, c’est que chaque feuille soit un axiome valide."
        />
      </div>
    </section>

    {/* 2. Opérateur F & Théorème de Kleene */}
    <section className="space-y-5">
      <SectionHeading
        id="t2-kleene"
        num="02"
        title="Opérateur associé F et théorème de point fixe de Kleene"
        subtitle="Passer de manière mécanique d’un jeu de règles d’inférence à une caractérisation explicite de l’ensemble E."
      />

      <CourseBlock title="Interpréter une définition inductive comme un plus petit point fixe">
        <p>
          À toute définition inductive sur un univers <MathFormula tex="U" />, on associe un{' '}
          <strong>opérateur de conséquence</strong> <MathFormula tex="F : \mathcal{P}(U) \to \mathcal{P}(U)" />.
          Étant donné un ensemble courant <MathFormula tex="X" /> d’éléments déjà découverts, <MathFormula tex="F(X)" />{' '}
          renvoie l’union de tous les éléments de base et de toutes les conclusions obtenues en appliquant une seule
          étape de règle d’induction aux éléments de <MathFormula tex="X" />.
        </p>
        <p>
          Un ensemble <MathFormula tex="X" /> est stable par les règles si et seulement si{' '}
          <MathFormula tex="F(X) \subseteq X" />. Dans le treillis complet <MathFormula tex="(\mathcal{P}(U), \subseteq)" />,
          les règles à nombre fini de prémisses définissent un opérateur <MathFormula tex="F" /> <strong>continu</strong>{' '}
          (donc monotone). Le <strong>théorème de point fixe de Kleene</strong> assure alors que le plus petit point
          fixe <MathFormula tex="\mu F" /> — qui coïncide exactement avec l’ensemble inductif <MathFormula tex="E" /> —
          s’obtient en itérant <MathFormula tex="F" /> à partir de l’ensemble vide et en prenant la réunion de toutes
          les étapes.
        </p>
      </CourseBlock>

      <FormulaCard
        title="Théorème de Kleene sur le treillis complet (P(U), ⊆)"
        tex="F : \mathcal{P}(U) \to \mathcal{P}(U) \text{ continu} \implies E = \mu F = \bigcup_{n \in \mathbb{N}} F^n(\emptyset)"
        cloze={cloze}
        accent="text-emerald-600 dark:text-emerald-400"
        note={
          <span>
            On pose <MathFormula tex="F^0(\emptyset) = \emptyset" />, puis{' '}
            <MathFormula tex="F^1(\emptyset) = F(\emptyset) = \text{Base}" />, puis{' '}
            <MathFormula tex="F^2(\emptyset) = F(F(\emptyset))" />, et ainsi de suite. La chaîne{' '}
            <MathFormula tex="F^0(\emptyset) \subseteq F^1(\emptyset) \subseteq F^2(\emptyset) \subseteq \dots" /> est
            toujours croissante par inclusion.
          </span>
        }
      />

      <Callout type="trap" title="Piège classique d’examen : l’indice n − 1 dans l’expression de F^n(∅)">
        <p>
          Puisque <MathFormula tex="F^0(\emptyset) = \emptyset" /> et que la première itération{' '}
          <MathFormula tex="F^1(\emptyset)" /> ne produit que les éléments de <strong>base</strong> (soit zéro étape
          d’induction), l’ensemble <MathFormula tex="F^n(\emptyset)" /> (pour <MathFormula tex="n \ge 1" />) rassemble
          exactement les éléments construits avec <strong>au plus <MathFormula tex="n - 1" /> applications</strong> de
          règles inductives. Prenez toujours le réflexe de vérifier votre formule générale sur{' '}
          <MathFormula tex="n = 1" /> et <MathFormula tex="n = 2" /> afin d’éviter un décalage d’indice.
        </p>
      </Callout>

      <WorkedExample
        tag="TD 2 · Exercices 2.1 et 2.2"
        title="Écrire F(X), conjecturer F^n(∅) et conclure par le théorème de Kleene"
        prompt={
          <p>
            Déterminez l’opérateur <MathFormula tex="F(X)" />, l’expression générale de{' '}
            <MathFormula tex="F^n(\emptyset)" /> pour <MathFormula tex="n \ge 1" /> puis l’ensemble{' '}
            <MathFormula tex="E" /> par Kleene pour : (a) Base <MathFormula tex="-1, 1 \in E" /> et règle{' '}
            <MathFormula tex="x \in E \Rightarrow 3x \in E" /> ; (b) Base <MathFormula tex="(0,0) \in E" /> et règles{' '}
            <MathFormula tex="(x,y) \in E \Rightarrow (x+2, y) \in E" /> et{' '}
            <MathFormula tex="(x,y) \in E \Rightarrow (x, y+3) \in E" />.
          </p>
        }
      >
        <div className="space-y-3.5">
          <div className="space-y-1.5">
            <p className="font-bold text-zinc-900 dark:text-white">(a) Puissances signées de 3 (exercice 2.1) :</p>
            <MathFormula block tex="F(X) = \{-1, 1\} \cup \{3x \mid x \in X\}" />
            <ul className="list-disc pl-5 space-y-1">
              <li>
                Étape 1 : <MathFormula tex="F^1(\emptyset) = F(\emptyset) = \{-1, 1\} = \{\pm 3^0\}" />.
              </li>
              <li>
                Étape 2 : <MathFormula tex="F^2(\emptyset) = \{-1, 1\} \cup \{-3, 3\} = \{\pm 3^0, \pm 3^1\}" />.
              </li>
              <li>
                Terme général (démontrable par récurrence sur <MathFormula tex="n \ge 1" />) :{' '}
                <MathFormula tex="F^n(\emptyset) = \{\pm 3^i \mid 0 \le i \le n - 1\}" />.
              </li>
              <li>
                Conclusion par Kleene :{' '}
                <MathFormula tex="E = \bigcup_{n \in \mathbb{N}} F^n(\emptyset) = \{-(3^i) \mid i \in \mathbb{N}\} \cup \{3^i \mid i \in \mathbb{N}\}" />.
              </li>
            </ul>
          </div>
          <div className="space-y-1.5">
            <p className="font-bold text-zinc-900 dark:text-white">(b) Couples (2i, 3j) (exercice 2.2) :</p>
            <MathFormula
              block
              tex="F(X) = \{(0,0)\} \cup \{(x+2, y) \mid (x,y)\in X\} \cup \{(x, y+3) \mid (x,y)\in X\}"
            />
            <p>
              À l’étape <MathFormula tex="n \ge 1" />, on a effectué au total au plus <MathFormula tex="n - 1" /> pas
              élémentaires (<MathFormula tex="i" /> pas « +2 » sur la première coordonnée et <MathFormula tex="j" /> pas
              « +3 » sur la seconde). On obtient donc{' '}
              <MathFormula tex="F^n(\emptyset) = \{(2i, 3j) \mid i, j \in \mathbb{N} \text{ et } i + j \le n - 1\}" />,
              puis par réunion sur tout <MathFormula tex="n \in \mathbb{N}" /> :{' '}
              <strong><MathFormula tex="E = \{(2i, 3j) \mid i, j \in \mathbb{N}\}" /></strong>.
            </p>
          </div>
        </div>
      </WorkedExample>
    </section>

    {/* 3. Induction structurelle & Piège k=1 */}
    <section className="space-y-5">
      <SectionHeading
        id="t2-induction"
        num="03"
        title="Principe d’induction structurelle et paradoxe des voitures"
        subtitle="Démontrer rigoureusement qu’une propriété P(x) est vraie pour tous les éléments d’un ensemble inductif E."
      />

      <CourseBlock title="Le lien direct entre définition inductive et preuve par induction">
        <p>
          La récurrence mathématique classique sur les entiers naturels <MathFormula tex="\mathbb{N}" /> n’est qu’un cas
          particulier d’un principe beaucoup plus général : l’<strong>induction structurelle</strong>. Pour montrer que
          tous les éléments d’un ensemble inductif <MathFormula tex="E" /> vérifient une propriété{' '}
          <MathFormula tex="P" />, il suffit de montrer que l’ensemble{' '}
          <MathFormula tex="\{x \in E \mid P(x)\}" /> contient tous les axiomes et reste stable par chaque règle
          d’induction. Puisque <MathFormula tex="E" /> est le <em>plus petit</em> ensemble ayant cette propriété, on en
          déduit aussitôt que <MathFormula tex="P(x)" /> est vraie pour tout <MathFormula tex="x \in E" />.
        </p>
      </CourseBlock>

      <KeyPointsList
        title="Patron de rédaction irréprochable d’une preuve par induction structurelle"
        ordered
        items={[
          {
            lead: 'Formuler explicitement la propriété',
            text: (
              <span>
                Commencez par énoncer clairement le prédicat <MathFormula tex="P(x)" /> que vous démontrez pour tout{' '}
                <MathFormula tex="x \in E" />.
              </span>
            ),
          },
          {
            lead: 'Traiter tous les cas de base',
            text: (
              <span>
                Vérifiez directement que <MathFormula tex="P(b)" /> est vraie pour chaque axiome <MathFormula tex="b" />{' '}
                de la définition inductive.
              </span>
            ),
          },
          {
            lead: 'Traiter chaque règle d’induction séparément',
            text: (
              <span>
                Pour chaque règle, posez l’<strong>hypothèse d’induction (HI)</strong> selon laquelle{' '}
                <MathFormula tex="P" /> est vraie sur <em>chacune des prémisses</em>, puis démontrez qu’elle reste vraie
                sur la conclusion de la règle.
              </span>
            ),
          },
          {
            lead: 'Conclure formellement',
            text: (
              <span>
                Terminez en invoquant le principe d’induction structurelle sur <MathFormula tex="E" /> pour affirmer{' '}
                <MathFormula tex="\forall x \in E,\; P(x)" />.
              </span>
            ),
          },
        ]}
      />

      <Callout type="trap" title="Le paradoxe des voitures (exercice 2.3) : vérifier le raccord avec le cas de base">
        <p>
          Dans la célèbre fausse démonstration affirmant que « toutes les voitures ont la même couleur », le cas de base{' '}
          <MathFormula tex="P(1)" /> est parfaitement vrai (une voiture seule a bien la même couleur qu’elle-même).
          Pour passer de <MathFormula tex="k" /> à <MathFormula tex="k + 1" />, l’argument considère les{' '}
          <MathFormula tex="k" /> premières voitures et les <MathFormula tex="k" /> dernières voitures et affirme
          qu’elles partagent au moins une voiture commune qui transmet sa couleur.
        </p>
        <p>
          Or cet argument ne fonctionne que pour <MathFormula tex="k \ge 2" /> ! Pour{' '}
          <Cloze active={cloze}>
            <strong><MathFormula tex="k = 1" /></strong>
          </Cloze>
          , les deux sous-ensembles <MathFormula tex="\{v_1\}" /> et <MathFormula tex="\{v_2\}" /> sont{' '}
          <strong>totalement disjoints</strong> : l’implication <MathFormula tex="P(1) \Rightarrow P(2)" /> est donc
          fausse et la chaîne d’induction se brise dès le premier pas.
        </p>
      </Callout>

      <WorkedExample
        tag="TD 2 · Exercice 2.4"
        title="Induction structurelle sur le langage de Dyck D"
        prompt={
          <p>
            Soit <MathFormula tex="D" /> le langage des mots bien parenthésés défini inductivement par :{' '}
            <MathFormula tex="\varepsilon \in D" />, <MathFormula tex="x \in D \Rightarrow [x] \in D" /> et{' '}
            <MathFormula tex="x, y \in D \Rightarrow x \cdot y \in D" />. Démontrez par induction structurelle que tout
            mot <MathFormula tex="u \in D" /> possède autant de crochets ouvrants que de crochets fermants, soit{' '}
            <MathFormula tex="|u|_{[} = |u|_{]}" />.
          </p>
        }
      >
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Propriété à démontrer :</strong> pour tout <MathFormula tex="u \in D" />, notons{' '}
            <MathFormula tex="P(u) : |u|_{[} = |u|_{]}" />.
          </li>
          <li>
            <strong>Cas de base (<MathFormula tex="u = \varepsilon" />) :</strong> le mot vide ne contient aucun
            symbole, donc <MathFormula tex="|\varepsilon|_{[} = 0 = |\varepsilon|_{]}" />. La propriété{' '}
            <MathFormula tex="P(\varepsilon)" /> est vérifiée.
          </li>
          <li>
            <strong>Cas inductif 1 (<MathFormula tex="z = [x]" />) :</strong> supposons par hypothèse d’induction que{' '}
            <MathFormula tex="P(x)" /> est vraie, c’est-à-dire <MathFormula tex="|x|_{[} = |x|_{]}" />. En entourant{' '}
            <MathFormula tex="x" /> d’une paire de crochets, on ajoute exactement un crochet ouvrant et un crochet
            fermant :{' '}
            <MathFormula tex="|z|_{[} = |x|_{[} + 1 \stackrel{\text{HI}}{=} |x|_{]} + 1 = |z|_{]}" />. Ainsi{' '}
            <MathFormula tex="P(z)" /> est vraie.
          </li>
          <li>
            <strong>Cas inductif 2 (<MathFormula tex="z = x \cdot y" />) :</strong> supposons par hypothèse d’induction
            que <MathFormula tex="|x|_{[} = |x|_{]}" /> et <MathFormula tex="|y|_{[} = |y|_{]}" />. Le nombre
            d’occurrences dans une concaténation étant additif, on a{' '}
            <MathFormula tex="|z|_{[} = |x|_{[} + |y|_{[} \stackrel{\text{HI}}{=} |x|_{]} + |y|_{]} = |z|_{]}" />, ce qui
            prouve <MathFormula tex="P(z)" />.
          </li>
          <li>
            <strong>Conclusion :</strong> par induction structurelle sur <MathFormula tex="D" />,{' '}
            <MathFormula tex="\forall u \in D,\; |u|_{[} = |u|_{]}" />.
          </li>
        </ol>
      </WorkedExample>
    </section>

    {/* 4. Arbres Binaires & ABR */}
    <section className="space-y-5">
      <SectionHeading
        id="t2-abr"
        num="04"
        title="Fonctions récursives sur les arbres binaires et ABR (TD 2, exercice 2.6)"
        subtitle="Définir inductivement une structure d’arbre, spécifier précisément les codomaines et protéger les cas d’arbres vides."
      />

      <CourseBlock title="Définir les arbres et leurs opérations par récursion structurelle">
        <p>
          Les arbres binaires d’éléments pris dans un ensemble <MathFormula tex="E" /> forment un ensemble inductif{' '}
          <MathFormula tex="\mathrm{Bin}_E" /> engendré par l’arbre vide <MathFormula tex="\triangle" /> et le
          constructeur de nœud interne <MathFormula tex="\mathrm{node}(a_1, e, a_2)" />. Toute fonction récursive définie
          sur cette structure suit exactement la forme des constructeurs : un cas de base sur{' '}
          <MathFormula tex="\triangle" /> et un cas récursif sur <MathFormula tex="\mathrm{node}(a_1, e, a_2)" />.
        </p>
        <p>
          Pour restreindre cet ensemble aux <strong>arbres binaires de recherche</strong>{' '}
          <MathFormula tex="\mathrm{BinRech}_E" /> (sur un ensemble totalement ordonné <MathFormula tex="(E, \le)" />),
          on doit veiller à deux subtilités classiques : le codomaine de <code>elements</code> est l’ensemble des parties{' '}
          <MathFormula tex="\mathcal{P}(E)" /> (et non <MathFormula tex="E" />), et les conditions de comparaison sur
          le maximum ou le minimum d’un sous-arbre doivent toujours être gardées par un test de vacuité (
          <MathFormula tex="a_1 = \triangle" /> ou <MathFormula tex="a_2 = \triangle" />), car{' '}
          <MathFormula tex="\max(\emptyset)" /> n’est pas défini.
        </p>
      </CourseBlock>

      <SheetTable
        headers={['Objet ou fonction', 'Définition formelle', 'Point de vigilance en examen']}
        rows={[
          [
            <strong key="bin">Bin_E</strong>,
            <MathFormula
              key="bind"
              tex="\triangle \in \mathrm{Bin}_E \quad;\quad n_1,n_2\in\mathrm{Bin}_E,\; e\in E \Rightarrow \mathrm{node}(n_1,e,n_2)\in\mathrm{Bin}_E"
            />,
            'Le symbole △ représente l’arbre vide (feuille sans valeur).',
          ],
          [
            <strong key="el">elements</strong>,
            <MathFormula
              key="eld"
              tex="\mathrm{Bin}_E \to \mathcal{P}(E) \;:\; \triangle \mapsto \emptyset,\; \mathrm{node}(a_1,e,a_2) \mapsto \{e\}\cup \mathrm{el}(a_1)\cup\mathrm{el}(a_2)"
            />,
            'Le codomaine est bien P(E) (un ensemble d’éléments), jamais E.',
          ],
          [
            <strong key="abr">BinRech_E</strong>,
            <MathFormula
              key="abrd"
              tex="(a_1=\triangle \lor e \ge \max(\mathrm{el}(a_1))) \land (a_2=\triangle \lor e \le \min(\mathrm{el}(a_2)))"
            />,
            'Les gardes a1 = △ et a2 = △ sont indispensables car max(∅) et min(∅) n’existent pas.',
          ],
          [
            <strong key="min">plusPetitElement</strong>,
            <MathFormula
              key="mind"
              tex="\mathrm{BinRech}_E \to E\cup\{\diamond\} \;:\; \triangle\mapsto\diamond,\; a_1=\triangle \mapsto e,\; \text{sinon } \mathrm{ppe}(a_1)"
            />,
            'Complexité O(hauteur) : dans un ABR, il suffit de descendre uniquement dans le sous-arbre gauche a1.',
          ],
        ]}
      />

      <MiniExercise
        title="Opérateur de Kleene et preuve par induction sur le langage a^n b c^n"
        prompt={
          <p>
            Soit <MathFormula tex="L" /> défini inductivement par l’axiome <MathFormula tex="b \in L" /> et la règle{' '}
            <MathFormula tex="w \in L \Rightarrow a w c \in L" />. Écrivez l’opérateur <MathFormula tex="F(X)" />,
            calculez <MathFormula tex="F^3(\emptyset)" /> puis prouvez par induction structurelle que tout mot{' '}
            <MathFormula tex="w \in L" /> vérifie <MathFormula tex="|w|_a = |w|_c" />.
          </p>
        }
        solution={
          <div className="space-y-2">
            <p>
              <strong>1. Opérateur associé :</strong> <MathFormula tex="F(X) = \{b\} \cup \{a w c \mid w \in X\}" />.
            </p>
            <p>
              <strong>2. Premières itérations :</strong> <MathFormula tex="F^1(\emptyset) = \{b\}" />,{' '}
              <MathFormula tex="F^2(\emptyset) = \{b, abc\}" />, puis{' '}
              <MathFormula tex="F^3(\emptyset) = \{b, abc, aabcc\}" /> (de façon générale,{' '}
              <MathFormula tex="F^n(\emptyset) = \{a^k b c^k \mid 0 \le k \le n - 1\}" /> pour{' '}
              <MathFormula tex="n \ge 1" />).
            </p>
            <p>
              <strong>3. Preuve par induction structurelle :</strong> pour le cas de base <MathFormula tex="w = b" />,
              on a <MathFormula tex="|b|_a = 0 = |b|_c" />. Pour le cas inductif, supposons{' '}
              <MathFormula tex="|w|_a = |w|_c" /> (HI) ; alors{' '}
              <MathFormula tex="|a w c|_a = |w|_a + 1 \stackrel{\text{HI}}{=} |w|_c + 1 = |a w c|_c" />. Par induction
              structurelle, la propriété est vraie pour tout <MathFormula tex="w \in L" />.
            </p>
          </div>
        }
      />
    </section>
  </div>
);
