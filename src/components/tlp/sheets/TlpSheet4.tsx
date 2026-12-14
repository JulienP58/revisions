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
import { ConfluenceDiamondsSvg, NewmanCounterexampleSvg } from '../TlpVisuals';

export const TlpSheet4: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-10">
    {/* 1. Notions & Formes normales */}
    <section className="space-y-5">
      <SectionHeading
        id="t4-notions"
        num="01"
        title="Systèmes de réécriture, clôtures et formes normales"
        subtitle="Formaliser le calcul symbolique comme une suite de remplacements orientés et définir la notion d’état final irréductible."
      />

      <CourseBlock title="Qu’est-ce qu’un système de réécriture ?">
        <p>
          Un <strong>système de réécriture</strong> <MathFormula tex="E" /> est un ensemble de{' '}
          <strong>règles orientées</strong> de la forme <MathFormula tex="u \hookrightarrow v" /> (ou{' '}
          <MathFormula tex="u \to v" />) qui autorisent à remplacer un motif <MathFormula tex="u" /> par{' '}
          <MathFormula tex="v" /> à l’intérieur d’un mot ou d’un terme, mais jamais dans le sens inverse. Contrairement
          aux équations symétriques de l’algèbre classique, cette orientation transforme des égalités mathématiques en
          un véritable <strong>mécanisme de calcul</strong>.
        </p>
        <p>
          L’objectif d’un calcul par réécriture est de simplifier progressivement un objet jusqu’à atteindre une{' '}
          <strong>forme normale</strong>, c’est-à-dire un mot ou un terme sur lequel aucune règle ne peut plus
          s’appliquer. Deux questions fondamentales se posent alors : le calcul finit-il toujours par s’arrêter
          (<strong>terminaison</strong>), et le résultat final est-il indépendant de l’ordre dans lequel on applique les
          règles (<strong>confluence</strong>) ?
        </p>
      </CourseBlock>

      <SheetTable
        headers={['Notation', 'Définition mathématique', 'Rôle et interprétation']}
        rows={[
          [
            <MathFormula key="1" tex="w \to_E w'" />,
            'Une étape de réécriture : il existe une règle (u ↪ v) ∈ E et un contexte (x, z) tels que w = xuz et w’ = xvz.',
            'Représente une seule substitution élémentaire effectuée à une position quelconque du mot.',
          ],
          [
            <MathFormula key="2" tex="w \to_E^* w'" />,
            'Clôture réflexive et transitive de →_E (zéro, une ou plusieurs étapes successives).',
            'Indique qu’on peut réduire w jusqu’à w’ ; cette relation sert à définir la confluence et les formes normales.',
          ],
          [
            <MathFormula key="3" tex="w \leftrightarrow_E^* w'" />,
            'Clôture réflexive, symétrique et transitive (relation d’équivalence engendrée par E).',
            'Décrit l’égalité logique entre mots. Dans un système convergent, elle se décide simplement en testant NF(u) = NF(v).',
          ],
          [
            <strong key="4">Forme normale (FN)</strong>,
            <MathFormula key="4f" tex="\neg\exists v,\; u \to_E v" />,
            'Un mot ou un terme est en forme normale (irréductible) lorsqu’aucun membre gauche de règle de E n’y apparaît.',
          ],
        ]}
      />
    </section>

    {/* 2. Terminaison : Mesures, Morphismes & Ordre Length-Lex */}
    <section className="space-y-5">
      <SectionHeading
        id="t4-terminaison"
        num="02"
        title="Prouver la terminaison : morphismes additifs et ordre length-lexicographique"
        subtitle="Les deux méthodes du TD 4 pour démontrer rigoureusement qu’aucune suite infinie de réécritures n’existe."
      />

      <CourseBlock title="Principe universel d’une preuve de terminaison">
        <p>
          Un système de réécriture <strong>termine</strong> (ou est <em>noethérien</em>) lorsqu’il n’existe aucune chaîne
          infinie <MathFormula tex="w_0 \to_E w_1 \to_E w_2 \to_E \dots" />. Pour démontrer cette propriété, on construit
          une mesure qui associe à chaque mot un élément d’un ensemble muni d’un <strong>ordre bien fondé</strong>{' '}
          (sans chaîne infinie strictement décroissante, comme les entiers naturels{' '}
          <MathFormula tex="(\mathbb{N}, <)" />) et qui <strong>décroît strictement</strong> à chaque étape de
          réécriture. En pratique, les exercices du cours reposent sur deux outils complémentaires.
        </p>
      </CourseBlock>

      <div className="grid gap-4 md:grid-cols-2">
        <FormulaCard
          title="Méthode 1 : Morphisme de monoïde compatible (TD 4, Ex 4.2)"
          tex="h(uv) = h(u) + h(v) \;\land\; \forall(l\hookrightarrow r)\in E,\; h(l) > h(r) \implies E \text{ termine}"
          cloze={cloze}
          accent="text-amber-600 dark:text-amber-400"
          note="On attribue un poids entier w(a), w(b), w(c) ∈ ℕ à chaque lettre. Par additivité, si h(l) > h(r) sur chaque règle, alors h(xlz) > h(xrz) dans n’importe quel contexte !"
        />
        <FormulaCard
          title="Méthode 2 : Ordre length-lexicographique ⊏ (TD 4, Ex 4.6)"
          tex="w \sqsubset w' \iff |w| < |w'| \;\lor\; (|w| = |w'| = n \;\land\; w <_{\text{lex}}^n w')"
          cloze={cloze}
          accent="text-teal-600 dark:text-teal-400"
          note="Contrairement à l’ordre lexicographique pur sur Σ* (qui n’est pas bien fondé car b > ab > aab > …), comparer d’abord la longueur puis l’ordre alphabétique produit un ordre bien fondé."
        />
      </div>

      <Callout type="tip" title="Comment choisir entre un morphisme additif et l’ordre length-lexicographique ?">
        <p>
          Observez attentivement les règles de votre système. Si les règles <strong>modifient le nombre total de lettres
          ou remplacent certaines lettres par d’autres</strong> (par exemple <MathFormula tex="ab \hookrightarrow aa" />{' '}
          ou <MathFormula tex="bc \hookrightarrow bb" />), cherchez un morphisme additif{' '}
          <MathFormula tex="h(u) = w_a|u|_a + w_b|u|_b + w_c|u|_c" /> en résolvant le petit système d’inéquations{' '}
          <MathFormula tex="h(l) > h(r)" />.
        </p>
        <p>
          En revanche, si une règle <strong>se contente de permuter des lettres</strong> (comme{' '}
          <MathFormula tex="ba \hookrightarrow ab" />), tout morphisme additif donnera invariablement{' '}
          <MathFormula tex="h(ba) = w_b + w_a = h(ab)" /> et échouera ! Dans ce cas, utilisez immédiatement l’
          <strong>ordre length-lexicographique</strong> (en orientant les lettres de sorte que{' '}
          <MathFormula tex="a < b < c" />) ou le nombre d’inversions dans le mot.
        </p>
      </Callout>

      <WorkedExample
        tag="TD 4 · Exercices 4.1 et 4.9"
        title="Construire un morphisme compatible par résolution d’inéquations"
        prompt={
          <p>
            Déterminez un morphisme additif <MathFormula tex="h : \Sigma^* \to \mathbb{N}" /> prouvant la terminaison de
            (1) <MathFormula tex="E_1 = \{ab \hookrightarrow aa,\; bba \hookrightarrow bb\}" /> et de (2){' '}
            <MathFormula tex="E_2 = \{ca \hookrightarrow aa,\; bc \hookrightarrow bb,\; ba \hookrightarrow aa\}" />.
          </p>
        }
      >
        <ol className="list-decimal pl-5 space-y-2.5">
          <li>
            <strong>Pour le système <MathFormula tex="E_1" /> :</strong> posons{' '}
            <MathFormula tex="h(u) = w_a|u|_a + w_b|u|_b" /> avec <MathFormula tex="w_a, w_b \in \mathbb{N}" />. La
            première règle exige <MathFormula tex="w_a + w_b > 2w_a \iff w_b > w_a" />, et la seconde règle exige{' '}
            <MathFormula tex="2w_b + w_a > 2w_b \iff w_a > 0" />. En prenant les plus petits entiers possibles (
            <MathFormula tex="w_a = 1" /> et <MathFormula tex="w_b = 2" />), on obtient le morphisme{' '}
            <strong><MathFormula tex="h(u) = |u|_a + 2|u|_b = |u| + |u|_b" /></strong>, qui décroît strictement à
            chaque étape.
          </li>
          <li>
            <strong>Pour le système <MathFormula tex="E_2" /> :</strong> les trois règles traduisent respectivement les
            contraintes <MathFormula tex="w_c > w_a" />, <MathFormula tex="w_c > w_b" /> et{' '}
            <MathFormula tex="w_b > w_a" />, ce qui se résume en <MathFormula tex="w_c > w_b > w_a \ge 0" />. En
            choisissant <MathFormula tex="w_a = 0, w_b = 1, w_c = 2" />, on obtient{' '}
            <strong><MathFormula tex="h(u) = |u|_b + 2|u|_c" /></strong>, qui prouve immédiatement la terminaison de{' '}
            <MathFormula tex="E_2" />.
          </li>
        </ol>
      </WorkedExample>
    </section>

    {/* 3. Confluence, Paires critiques & Lemme de Newman */}
    <section className="space-y-5">
      <SectionHeading
        id="t4-newman"
        num="03"
        title="Confluence locale, paires critiques et lemme de Newman"
        subtitle="Le théorème central qui permet de passer d’un test fini (les chevauchements locaux) à la garantie globale d’unicité de la forme normale."
      />

      <CourseBlock title="Pourquoi la confluence locale est-elle plus facile à vérifier que la confluence ?">
        <p>
          Un système est <strong>confluent</strong> lorsque, si un même mot <MathFormula tex="u" /> se réduit par deux
          chemins quelconques (de longueurs arbitraires) vers <MathFormula tex="v_1" /> et <MathFormula tex="v_2" />, il
          existe toujours un mot commun <MathFormula tex="w" /> tel que <MathFormula tex="v_1 \to^* w" /> et{' '}
          <MathFormula tex="v_2 \to^* w" />. Cette propriété est difficile à tester directement car les chemins peuvent
          être arbitrairement longs.
        </p>
        <p>
          La <strong>confluence locale</strong> ne teste que les divergences d’<strong>une seule étape</strong> (
          <MathFormula tex="u \to v_1" /> et <MathFormula tex="u \to v_2" />). Lorsque les deux règles s’appliquent sur
          des positions disjointes du mot, elles commutent trivialement en deux étapes. Il suffit donc d’examiner les{' '}
          <strong>paires critiques</strong>, issues des chevauchements entre deux membres gauches de règles ! Le{' '}
          <strong>lemme de Newman</strong> fait alors le pont : dès que le système <strong>termine</strong>, la
          confluence locale entraîne la confluence globale (le système est alors dit <strong>convergent</strong>).
        </p>
      </CourseBlock>

      <ConfluenceDiamondsSvg />

      <FormulaCard
        title="Lemme de Newman et propriété de Church-Rosser"
        tex="\underbrace{\text{Terminant}}_{\exists\text{ FN}} \;\land\; \underbrace{\text{Localement confluent}}_{\text{toutes paires critiques joignables}} \;\xRightarrow{\text{Newman}}\; \underbrace{\text{Confluent (Convergent)}}_{\exists!\text{ FN} \;\land\; (u\leftrightarrow^* v \iff \mathrm{NF}(u)=\mathrm{NF}(v))}"
        cloze={cloze}
        accent="text-emerald-600 dark:text-emerald-400"
        note={
          <span>
            Retenez bien la répartition des rôles : la <Cloze active={cloze}><strong>terminaison</strong></Cloze>{' '}
            garantit l’existence d’au moins une forme normale pour tout mot, tandis que la{' '}
            <Cloze active={cloze}><strong>confluence</strong></Cloze> garantit son unicité.
          </span>
        }
      />

      <CourseBlock title="Pourquoi l’hypothèse de terminaison est-elle indispensable dans Newman ?">
        <p>
          Sans terminaison, un système peut être localement confluent sans être confluent : c’est le contre-exemple
          célèbre de l’exercice 4.5 ci-dessous, où les deux sommets centraux bouclent indéfiniment entre eux tout en
          offrant chacun une sortie vers une forme normale distincte.
        </p>
      </CourseBlock>

      <NewmanCounterexampleSvg />

      <KeyPointsList
        title="Méthode d’examen : lister et tester toutes les paires critiques sur des mots"
        items={[
          {
            lead: 'Principe des chevauchements',
            text: (
              <span>
                Pour chaque paire de règles <MathFormula tex="l_1 \hookrightarrow r_1" /> et{' '}
                <MathFormula tex="l_2 \hookrightarrow r_2" /> (y compris une règle avec elle-même), cherchez tous les
                chevauchements où un suffixe non vide de <MathFormula tex="l_1" /> coïncide avec un préfixe de{' '}
                <MathFormula tex="l_2" />, ou lorsque <MathFormula tex="l_1" /> est un facteur interne de{' '}
                <MathFormula tex="l_2" />.
              </span>
            ),
          },
          {
            lead: 'Exemple non confluent (TD 4, exercice 4.1 : ab ↪ aa, bba ↪ bb)',
            text: (
              <span>
                Le membre gauche <MathFormula tex="bba" /> se termine par <MathFormula tex="a" /> et{' '}
                <MathFormula tex="ab" /> commence par <MathFormula tex="a" /> : cela crée le mot critique{' '}
                <strong><MathFormula tex="bbab" /></strong>, qui se réduit d’un côté en <MathFormula tex="bbb" /> (forme
                normale) et de l’autre en <MathFormula tex="bbaa \to bb" /> (autre forme normale). La paire critique
                n’est pas joignable, donc le système n’est pas confluent.
              </span>
            ),
          },
          {
            lead: 'Exemple convergent (TD 4, exercice 4.6 : ba ↪ ab, ca ↪ ac, cb ↪ bc)',
            text: (
              <span>
                Seul <MathFormula tex="cb" /> chevauche <MathFormula tex="ba" /> sur la lettre <MathFormula tex="b" />,
                produisant l’unique mot critique <strong><MathFormula tex="cba" /></strong>. Les deux réductions{' '}
                <MathFormula tex="cba \to cab \to acb \to abc" /> et <MathFormula tex="cba \to bca \to bac \to abc" />{' '}
                rejoignent la même forme normale : toutes les paires critiques sont joignables.
              </span>
            ),
          },
          {
            lead: 'Exemple convergent (TD 4, exercice 4.9 : ca ↪ aa, bc ↪ bb, ba ↪ aa)',
            text: (
              <span>
                Seul <MathFormula tex="bc" /> chevauche <MathFormula tex="ca" /> sur <MathFormula tex="c" />, d’où
                l’unique mot critique <strong><MathFormula tex="bca" /></strong>. On obtient{' '}
                <MathFormula tex="bca \to bba \to baa \to aaa" /> d’un côté et{' '}
                <MathFormula tex="bca \to baa \to aaa" /> de l’autre : la paire critique est joignable et le système
                est convergent par Newman.
              </span>
            ),
          },
        ]}
      />
    </section>

    {/* 4. Réécriture de termes : Peano & Dérivée */}
    <section className="space-y-5">
      <SectionHeading
        id="t4-termes"
        num="04"
        title="Réécriture de termes : arithmétique de Peano et dérivation formelle"
        subtitle="Appliquer les règles orientées à des arbres syntaxiques pour modéliser des calculs symboliques complets (exercices 4.7 et 4.8)."
      />

      <CourseBlock title="Des mots aux termes avec variables">
        <p>
          La réécriture se généralise directement aux termes contenant des variables : une règle{' '}
          <MathFormula tex="l \hookrightarrow r" /> s’applique à un sous-terme dès qu’il existe une substitution{' '}
          <MathFormula tex="\sigma" /> faisant correspondre le motif <MathFormula tex="l" /> à ce sous-terme (filtrage),
          qui est alors remplacé par <MathFormula tex="\hat{\sigma}(r)" />. On peut ainsi coder entièrement les
          opérations sur les entiers naturels de Peano ou un moteur de calcul formel pour dériver des polynômes.
        </p>
      </CourseBlock>

      <div className="grid gap-4 md:grid-cols-2">
        <FormulaCard
          title="Arithmétique de Peano (TD 4, exercice 4.7)"
          tex="\begin{aligned} \mathrm{add}(\mathrm{succ}(x), y) &\hookrightarrow \mathrm{add}(x, \mathrm{succ}(y)) \\ \mathrm{add}(\mathrm{zero}, x) &\hookrightarrow x \\ \mathrm{mul}(\mathrm{zero}, y) &\hookrightarrow \mathrm{zero} \\ \mathrm{mul}(\mathrm{succ}(x), y) &\hookrightarrow \mathrm{add}(y, \mathrm{mul}(x, y)) \end{aligned}"
          cloze={cloze}
          accent="text-teal-600 dark:text-teal-400"
          note="En notant n pour succ(…succ(zero)…), le calcul transfère les constructeurs succ du premier argument vers le second : add(2, 2) → add(1, 3) → add(0, 4) → 4."
        />
        <FormulaCard
          title="Dérivation formelle de polynômes (TD 4, exercice 4.8)"
          tex="\begin{aligned} \mathrm{deriv}(n) &\hookrightarrow 0 \\ \mathrm{deriv}(m\cdot X^n) &\hookrightarrow m\cdot n \cdot X^{n-1} \\ \mathrm{deriv}(P_1 + P_2) &\hookrightarrow \mathrm{deriv}(P_1) + \mathrm{deriv}(P_2) \\ \mathrm{deriv}(P_1 * P_2) &\hookrightarrow \mathrm{deriv}(P_1)*P_2 + \mathrm{deriv}(P_2)*P_1 \end{aligned}"
          cloze={cloze}
          accent="text-amber-600 dark:text-amber-400"
          note="Les règles font systématiquement descendre le symbole deriv vers des sous-termes strictement plus petits jusqu’aux feuilles (constantes et monômes), ce qui assure la terminaison."
        />
      </div>

      <MiniExercise
        title="Décider l’équivalence de deux mots dans un système convergent (TD 4, exercice 4.9)"
        prompt={
          <p>
            Dans le système convergent <MathFormula tex="E' = \{ca \hookrightarrow aa,\; bc \hookrightarrow bb,\; ba \hookrightarrow aa\}" />,
            a-t-on <MathFormula tex="cbca \leftrightarrow^* aaba" /> ? Et a-t-on{' '}
            <MathFormula tex="cbcb \leftrightarrow^* aaba" /> ?
          </p>
        }
        solution={
          <div className="space-y-2">
            <p>
              Puisque <MathFormula tex="E'" /> est à la fois terminant (grâce au morphisme{' '}
              <MathFormula tex="h(u) = |u|_b + 2|u|_c" />) et localement confluent (unique paire critique joignable sur{' '}
              <MathFormula tex="bca" />), il est <strong>convergent</strong> d’après le lemme de Newman. Par la
              propriété de Church-Rosser, deux mots sont équivalents si et seulement s’ils possèdent la même forme
              normale unique :
            </p>
            <ul className="list-disc pl-5 font-mono text-xs space-y-1">
              <li>cbca → cbaa → caaa → aaaa (forme normale : aaaa)</li>
              <li>aaba → aaaa (forme normale : aaaa) ⇒ cbca ↔* aaba est VRAI.</li>
              <li>cbcb → cbbb (irréductible, aucun motif ca, bc ou ba) ≠ aaaa ⇒ cbcb ↔* aaba est FAUX.</li>
            </ul>
          </div>
        }
      />
    </section>
  </div>
);
