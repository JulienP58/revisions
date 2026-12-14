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

export const TlpSheet3: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-10">
    {/* 1. Termes & Substitutions */}
    <section className="space-y-5">
      <SectionHeading
        id="t3-subs"
        num="01"
        title="Termes du premier ordre, substitutions simultanées et composition"
        subtitle="Maîtriser l’algèbre des substitutions et comprendre pourquoi le remplacement s’effectue toujours en une seule passe simultanée."
      />

      <CourseBlock title="Termes, variables et substitutions">
        <p>
          L’unification s’applique à des <strong>termes du premier ordre</strong> construits à partir d’un ensemble de{' '}
          <strong>variables</strong> <MathFormula tex="V" /> (comme <MathFormula tex="x, y, z" />) et d’un alphabet de{' '}
          <strong>symboles de fonction</strong> munis chacun d’une arité fixe (les symboles d’arité 0 étant des{' '}
          <strong>constantes</strong>, comme <MathFormula tex="a, b" />). On peut voir un terme comme un arbre dont les
          nœuds internes sont des symboles de fonction et les feuilles des variables ou des constantes.
        </p>
        <p>
          Une <strong>substitution</strong> <MathFormula tex="\sigma : V \to T(\Sigma, V)" /> associe un terme à chaque
          variable, tout en ne modifiant qu’un nombre fini d’entre elles : cet ensemble fini de variables effectivement
          modifiées constitue son <strong>domaine</strong> <MathFormula tex="\mathrm{Dom}(\sigma)" />. On prolonge
          naturellement <MathFormula tex="\sigma" /> à n’importe quel terme par son <strong>extension homomorphe</strong>{' '}
          <MathFormula tex="\hat{\sigma}" />, qui descend récursivement dans l’arbre et remplace <em>simultanément</em>{' '}
          chaque feuille variable. Deux substitutions sont équivalentes à un <strong>renommage</strong> près lorsqu’on
          passe de l’une à l’autre par une simple bijection de variables.
        </p>
      </CourseBlock>

      <div className="grid gap-4 md:grid-cols-2">
        <FormulaCard
          title="Domaine et extension homomorphe d’une substitution"
          tex="\mathrm{Dom}(\sigma) = \{x \in V \mid \sigma(x) \neq x\} \quad;\quad \hat{\sigma}(f(t_1,\dots,t_n)) = f(\hat{\sigma}(t_1),\dots,\hat{\sigma}(t_n))"
          cloze={cloze}
          accent="text-cyan-600 dark:text-cyan-400"
          note="Pour une constante c (arité 0), on a toujours σ̂(c) = c. Pour une variable x n’appartenant pas au domaine de σ, on a σ̂(x) = x."
        />
        <FormulaCard
          title="Composition de substitutions et renommage (TD 3, Ex 3.2 et 3.3)"
          tex="(\tau \circ \sigma)(x) = \hat{\tau}(\sigma(x)) \qquad;\qquad \sigma \sim \tau \iff \exists \rho \text{ bijection } V\to V,\; \sigma = \rho \circ \tau"
          cloze={cloze}
          accent="text-teal-600 dark:text-teal-400"
          note="Attention à l’ordre de lecture de la composition : dans τ ∘ σ, on applique d’abord σ à x, puis on applique τ̂ au terme obtenu."
        />
      </div>

      <Callout type="trap" title="Piège numéro 1 du TD 3 : une substitution est toujours SIMULTANÉE, jamais séquentielle">
        <p>
          Prenons <MathFormula tex="\sigma = [x \mapsto g(a, y),\; y \mapsto b]" /> et appliquons-la au terme{' '}
          <MathFormula tex="f(f(a, y), g(x, b))" /> (exercice 3.1). On remplace <strong>simultanément</strong> les
          variables présentes dans le terme initial : l’occurrence de <MathFormula tex="y" /> qui se trouvait dans le
          terme de départ devient <MathFormula tex="b" />, et <MathFormula tex="x" /> devient{' '}
          <MathFormula tex="g(a, y)" />. En revanche, le nouveau <MathFormula tex="y" /> apparu à l’intérieur de{' '}
          <MathFormula tex="g(a, y)" /> a été introduit par le remplacement de <MathFormula tex="x" /> : il{' '}
          <Cloze active={cloze}>
            <strong>ne doit surtout pas être remplacé par b</strong>
          </Cloze>{' '}
          à son tour !
        </p>
        <MathFormula block tex="\hat{\sigma}(f(f(a,\underline{y}),\, g(\underline{x}, b))) = f(f(a, b),\, g(g(a, y), b))" />
      </Callout>

      <WorkedExample
        tag="TD 3 · Exercice 3.2"
        title="Calculer un domaine et composer deux substitutions"
        prompt={
          <p>
            Soient <MathFormula tex="\sigma = [x \mapsto z;\; y \mapsto f(z)]" />,{' '}
            <MathFormula tex="\tau = [x \mapsto z;\; y \mapsto f(z);\; z \mapsto f(a)]" /> et{' '}
            <MathFormula tex="\rho = [x \mapsto f(a);\; y \mapsto f(f(a));\; z \mapsto f(a)]" />. Déterminez leurs
            domaines, vérifiez que <MathFormula tex="\rho = \tau \circ \tau" /> et trouvez une substitution{' '}
            <MathFormula tex="\alpha" /> telle que <MathFormula tex="\rho = \alpha \circ \sigma" />.
          </p>
        }
      >
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Détermination des domaines :</strong> comme <MathFormula tex="\sigma(z) = z" />, la variable{' '}
            <MathFormula tex="z" /> n’est pas modifiée par <MathFormula tex="\sigma" />, donc{' '}
            <MathFormula tex="\mathrm{Dom}(\sigma) = \{x, y\}" />. En revanche, <MathFormula tex="\tau" /> et{' '}
            <MathFormula tex="\rho" /> modifient toutes les trois variables, donc{' '}
            <MathFormula tex="\mathrm{Dom}(\tau) = \mathrm{Dom}(\rho) = \{x, y, z\}" />.
          </li>
          <li>
            <strong>Vérification de <MathFormula tex="\rho = \tau \circ \tau" /> :</strong> on évalue{' '}
            <MathFormula tex="\hat{\tau}(\tau(v))" /> sur chaque variable <MathFormula tex="v \in \{x, y, z\}" /> :
            <div className="mt-1.5 space-y-0.5 pl-3 font-mono text-xs">
              <p>(τ ∘ τ)(x) = τ̂(τ(x)) = τ̂(z) = f(a) = ρ(x)</p>
              <p>(τ ∘ τ)(y) = τ̂(τ(y)) = τ̂(f(z)) = f(τ(z)) = f(f(a)) = ρ(y)</p>
              <p>(τ ∘ τ)(z) = τ̂(τ(z)) = τ̂(f(a)) = f(a) = ρ(z)</p>
            </div>
            Les images coïncident pour toutes les variables (y compris hors domaine où les deux valent l’identité), donc{' '}
            <strong><MathFormula tex="\rho = \tau \circ \tau" /></strong>.
          </li>
          <li>
            <strong>Recherche de <MathFormula tex="\alpha" /> telle que <MathFormula tex="\rho = \alpha \circ \sigma" /> :</strong>{' '}
            il faut que <MathFormula tex="\hat{\alpha}(\sigma(x)) = \hat{\alpha}(z) = f(a)" />,{' '}
            <MathFormula tex="\hat{\alpha}(\sigma(y)) = \hat{\alpha}(f(z)) = f(f(a))" /> et{' '}
            <MathFormula tex="\hat{\alpha}(\sigma(z)) = \hat{\alpha}(z) = f(a)" />. Toutes ces conditions sont
            satisfaites dès que l’on pose simplement <strong><MathFormula tex="\alpha = [z \mapsto f(a)]" /></strong>.
          </li>
        </ol>
      </WorkedExample>
    </section>

    {/* 2. Les 6 règles de l'algorithme d'unification */}
    <section className="space-y-5">
      <SectionHeading
        id="t3-algo"
        num="02"
        title="L’algorithme d’unification de Martelli-Montanari (6 règles)"
        subtitle="Résoudre un système d’équations entre termes pour décider s’il existe un unificateur et calculer le plus général d’entre eux (MGU)."
      />

      <CourseBlock title="Quel problème résout l’unification ?">
        <p>
          Étant donné un système fini d’équations entre termes{' '}
          <MathFormula tex="E = \{s_1 \stackrel{?}{=} t_1,\dots, s_k \stackrel{?}{=} t_k\}" />, une substitution{' '}
          <MathFormula tex="\theta" /> est un <strong>unificateur</strong> de <MathFormula tex="E" /> si elle rend les
          deux membres syntaxiquement identiques dans chaque équation, c’est-à-dire{' '}
          <MathFormula tex="\hat{\theta}(s_i) = \hat{\theta}(t_i)" /> pour tout <MathFormula tex="i" />. Ce mécanisme
          est au cœur de l’inférence de types (comme en OCaml) et de la résolution logique (comme en Prolog).
        </p>
        <p>
          L’<strong>algorithme de Martelli-Montanari</strong> transforme progressivement l’ensemble d’équations{' '}
          <MathFormula tex="E" /> en appliquant l’une des <strong>6 règles de réécriture</strong> ci-dessous (dans
          n’importe quel ordre applicable). Cet algorithme <strong>termine toujours</strong> : soit il détecte une
          impossibilité (<em>Clash</em> ou <em>Occurs-check</em>) et renvoie <strong>Échec (<MathFormula tex="\bot" />)</strong>,
          soit il aboutit à une <strong>forme résolue</strong> qui fournit immédiatement l’<strong>unificateur le plus
          général (MGU / UPG)</strong>, unique à renommage près.
        </p>
      </CourseBlock>

      <SheetTable
        headers={['Règle', 'Équation sélectionnée', 'Transformation sur E', 'Condition précise et piège à éviter']}
        rows={[
          [
            <strong key="1" className="text-teal-700 dark:text-teal-300">1. Trivial (Effacement)</strong>,
            <MathFormula key="1e" tex="t \stackrel{?}{=} t" />,
            'Supprimer l’équation de l’ensemble E.',
            'S’applique à deux variables identiques (x ?= x) comme à deux termes identiques (k(y) ?= k(y)).',
          ],
          [
            <strong key="2" className="text-cyan-700 dark:text-cyan-300">2. Décomposition</strong>,
            <MathFormula key="2e" tex="f(s_1,\dots,s_n) \stackrel{?}{=} f(t_1,\dots,t_n)" />,
            <MathFormula key="2t" tex="\{ s_1 \stackrel{?}{=} t_1,\dots, s_n \stackrel{?}{=} t_n \}" />,
            'Exige le même symbole de tête f et la même arité n. Puisque E est un ensemble, ne dupliquez pas deux équations identiques.',
          ],
          [
            <strong key="3" className="text-rose-700 dark:text-rose-400">3. Clash (Symbole)</strong>,
            <MathFormula key="3e" tex="f(s_1,\dots,s_n) \stackrel{?}{=} g(t_1,\dots,t_m)" />,
            <strong key="3t" className="text-rose-600 dark:text-rose-400">ÉCHEC immédiat (⊥)</strong>,
            'Se déclenche dès que f ≠ g (ou que les arités diffèrent), y compris entre deux constantes distinctes a ≠ b.',
          ],
          [
            <strong key="4" className="text-indigo-700 dark:text-indigo-300">4. Orientation</strong>,
            <MathFormula key="4e" tex="t \stackrel{?}{=} x" />,
            <MathFormula key="4t" tex="x \stackrel{?}{=} t" />,
            'Applicable uniquement si x est une variable et t n’est PAS une variable (sinon on pourrait orienter x ?= y indéfiniment).',
          ],
          [
            <strong key="5" className="text-rose-700 dark:text-rose-400">5. Occurs-check (Cyclicité)</strong>,
            <MathFormula key="5e" tex="x \stackrel{?}{=} t" />,
            <strong key="5t" className="text-rose-600 dark:text-rose-400">ÉCHEC immédiat (⊥)</strong>,
            'Se déclenche si x apparaît dans t et x ≠ t (par exemple V ?= g(V)) : aucun terme fini ne peut être égal à un de ses propres sous-termes stricts.',
          ],
          [
            <strong key="6" className="text-emerald-700 dark:text-emerald-300">6. Élimination</strong>,
            <MathFormula key="6e" tex="x \stackrel{?}{=} t" />,
            'Remplacer x par t dans toutes les AUTRES équations de E.',
            'Valable si x ∉ Var(t) et x apparaît ailleurs dans E. Attention : on conserve l’équation x ?= t elle-même dans E !',
          ],
        ]}
      />

      <FormulaCard
        title="Forme résolue et propriété universelle du MGU (Unificateur le Plus Général)"
        tex="E_{\text{résolu}} = \{ x_1 \stackrel{?}{=} t_1,\dots, x_k \stackrel{?}{=} t_k \} \;\text{ avec } x_i \text{ distincts et } x_i \notin \bigcup_j \mathrm{Var}(t_j) \implies \sigma_{\mathrm{MGU}} = [x_1\mapsto t_1,\dots, x_k\mapsto t_k]"
        cloze={cloze}
        accent="text-cyan-600 dark:text-cyan-400"
        note={
          <span>
            Tout autre unificateur <MathFormula tex="\theta" /> du système initial <MathFormula tex="E" /> est une
            instance du MGU, c’est-à-dire qu’il existe une substitution <MathFormula tex="\tau" /> vérifiant{' '}
            <Cloze active={cloze}>
              <MathFormula tex="\theta = \tau \circ \sigma_{\mathrm{MGU}}" />
            </Cloze>
            .
          </span>
        }
      />
    </section>

    {/* 3. Exemples résolus : Succès vs Clash vs Occurs-check */}
    <section className="space-y-5">
      <SectionHeading
        id="t3-exemples"
        num="03"
        title="Les 3 grands scénarios d’examen : MGU, Clash caché et Occurs-check"
        subtitle="Apprendre à rédiger une trace claire en indiquant explicitement la règle appliquée à chaque étape."
      />

      <KeyPointsList
        title="Réflexes de rédaction pour ne perdre aucun point sur une trace d’unification"
        items={[
          {
            lead: 'Distinguer visuellement variables et constantes',
            text: 'Repérez dès l’énoncé quels symboles sont des variables et lesquels sont des constantes (arité 0) : une constante ne s’élimine jamais et provoque un Clash face à une autre constante.',
          },
          {
            lead: 'Nommer la règle à chaque transition',
            text: 'Précisez systématiquement le nom de la règle appliquée (Décomposition, Orientation, Élimination de y, Trivial, Clash ou Occurs-check) à droite de chaque ligne.',
          },
          {
            lead: 'Vérifier la substitution finale',
            text: 'En cas de succès, substituez votre MGU dans les deux termes de départ : ils doivent devenir rigoureusement identiques symbole par symbole.',
          },
        ]}
      />

      <WorkedExample
        tag="TD 3 · Exercice 3.5 (Succès)"
        title="Scénario 1 : unification réussie de E3 et lecture du MGU"
        prompt={
          <p>
            Appliquez l’algorithme de Martelli-Montanari au système{' '}
            <MathFormula tex="E_3 = \{ f(g(k(b)), y) \stackrel{?}{=} f(y, g(x)) \}" /> (où <MathFormula tex="x, y" />{' '}
            sont des variables et <MathFormula tex="b" /> une constante).
          </p>
        }
      >
        <ol className="list-decimal pl-5 space-y-1.5 font-mono text-xs">
          <li>
            <MathFormula tex="\{ g(k(b)) \stackrel{?}{=} y \;;\; y \stackrel{?}{=} g(x) \}" />{' '}
            <span className="text-cyan-600 dark:text-cyan-400 font-bold">[Décomposition sur f]</span>
          </li>
          <li>
            <MathFormula tex="\{ y \stackrel{?}{=} g(k(b)) \;;\; y \stackrel{?}{=} g(x) \}" />{' '}
            <span className="text-indigo-600 dark:text-indigo-400 font-bold">[Orientation de la 1re équation]</span>
          </li>
          <li>
            <MathFormula tex="\{ y \stackrel{?}{=} g(k(b)) \;;\; g(k(b)) \stackrel{?}{=} g(x) \}" />{' '}
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">[Élimination de y dans la 2e équation]</span>
          </li>
          <li>
            <MathFormula tex="\{ y \stackrel{?}{=} g(k(b)) \;;\; k(b) \stackrel{?}{=} x \}" />{' '}
            <span className="text-cyan-600 dark:text-cyan-400 font-bold">[Décomposition sur g]</span>
          </li>
          <li>
            <MathFormula tex="\{ y \stackrel{?}{=} g(k(b)) \;;\; x \stackrel{?}{=} k(b) \}" />{' '}
            <span className="text-indigo-600 dark:text-indigo-400 font-bold">[Orientation → Forme résolue]</span>
          </li>
        </ol>
        <p>
          <strong>Conclusion :</strong> les variables de gauche (<MathFormula tex="y" /> et <MathFormula tex="x" />) sont
          distinctes et n’apparaissent dans aucune partie droite. L’unificateur le plus général est donc{' '}
          <strong><MathFormula tex="\sigma_{\mathrm{MGU}} = [y \mapsto g(k(b)),\; x \mapsto k(b)]" /></strong>.
        </p>
      </WorkedExample>

      <WorkedExample
        tag="TD 3 · Exercice 3.5 (Échecs)"
        title="Scénarios 2 et 3 : échec par occurs-check (E2) et par clash caché (E4)"
        prompt={
          <p>
            Expliquez précisément pourquoi les systèmes{' '}
            <MathFormula tex="E_2 = \{f(a, g(V), X+V) \stackrel{?}{=} f(a, g(g(V)), g(a)+g(b))\}" /> et{' '}
            <MathFormula tex="E_4 = \{f(y, k(y), g(x)) \stackrel{?}{=} f(k(x), k(y), y)\}" /> n’admettent aucun
            unificateur.
          </p>
        }
      >
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Échec sur <MathFormula tex="E_2" /> (Occurs-check) :</strong> la décomposition sur{' '}
            <MathFormula tex="f" /> fait apparaître l’équation <MathFormula tex="g(V) \stackrel{?}{=} g(g(V))" />, qui
            se décompose sur <MathFormula tex="g" /> en <MathFormula tex="V \stackrel{?}{=} g(V)" />. Puisque la
            variable <MathFormula tex="V" /> apparaît strictement dans le terme <MathFormula tex="g(V)" /> (
            <MathFormula tex="V \in \mathrm{Var}(g(V))" /> et <MathFormula tex="V \neq g(V)" />), la règle d’
            <strong>occurs-check</strong> déclenche immédiatement un échec.
          </li>
          <li>
            <strong>Échec sur <MathFormula tex="E_4" /> (Clash révélé après élimination) :</strong> la décomposition sur{' '}
            <MathFormula tex="f" /> produit{' '}
            <MathFormula tex="\{y \stackrel{?}{=} k(x);\; k(y) \stackrel{?}{=} k(y);\; g(x) \stackrel{?}{=} y\}" />.
            On efface <MathFormula tex="k(y) \stackrel{?}{=} k(y)" /> par la règle Trivial, puis l’élimination de{' '}
            <MathFormula tex="y" /> (en remplaçant <MathFormula tex="y" /> par <MathFormula tex="k(x)" />) transforme la
            dernière équation en <MathFormula tex="g(x) \stackrel{?}{=} k(x)" />. Les symboles de tête{' '}
            <MathFormula tex="g" /> et <MathFormula tex="k" /> étant distincts, la règle de <strong>Clash</strong> conclut
            à l’échec.
          </li>
        </ul>
      </WorkedExample>

      <MiniExercise
        title="Tester l’unifiabilité de deux termes composés (type exercice 3.6)"
        prompt={
          <p>
            Les deux termes <MathFormula tex="g(g(x, a), f(y, b, b))" /> et <MathFormula tex="g(y, f(x, a, b))" /> (où{' '}
            <MathFormula tex="x, y" /> sont des variables et <MathFormula tex="a, b" /> des constantes) sont-ils
            unifiables ? Justifiez votre réponse étape par étape.
          </p>
        }
        solution={
          <ol className="list-decimal pl-5 space-y-1.5">
            <li>
              <strong>Décomposition sur le symbole externe <MathFormula tex="g" /> :</strong> on obtient{' '}
              <MathFormula tex="\{ g(x, a) \stackrel{?}{=} y \;;\; f(y, b, b) \stackrel{?}{=} f(x, a, b) \}" />.
            </li>
            <li>
              <strong>Décomposition sur le symbole <MathFormula tex="f" /> :</strong> on obtient{' '}
              <MathFormula tex="\{ g(x, a) \stackrel{?}{=} y \;;\; y \stackrel{?}{=} x \;;\; b \stackrel{?}{=} a \;;\; b \stackrel{?}{=} b \}" />.
            </li>
            <li>
              <strong>Conclusion (échec) :</strong> l’équation <MathFormula tex="b \stackrel{?}{=} a" /> confronte deux
              constantes distinctes et déclenche immédiatement un <strong>Clash</strong>. (Remarquons d’ailleurs que
              même sans ce clash, les équations <MathFormula tex="y \stackrel{?}{=} x" /> et{' '}
              <MathFormula tex="y \stackrel{?}{=} g(x, a)" /> auraient conduit par élimination à l’occurs-check{' '}
              <MathFormula tex="x \stackrel{?}{=} g(x, a)" />.) Les deux termes ne sont donc <strong>pas
              unifiables</strong>.
            </li>
          </ol>
        }
      />
    </section>
  </div>
);
