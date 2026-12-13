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

export const TlpSheet3: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 1. Termes & Substitutions */}
    <section className="space-y-4">
      <SectionHeading
        id="t3-subs"
        num="01"
        title="Termes, Substitutions Simultanées, Composition & Renommages"
        subtitle="Maîtriser l’algèbre des substitutions sans jamais tomber dans le piège séquentiel."
      />

      <div className="grid gap-3 md:grid-cols-2">
        <FormulaCard
          title="Domaine & Extension homomorphe"
          tex="\mathrm{Dom}(\sigma) = \{x \in V \mid \sigma(x) \neq x\} \quad;\quad \hat{\sigma}(f(t_1,\dots,t_n)) = f(\hat{\sigma}(t_1),\dots,\hat{\sigma}(t_n))"
          cloze={cloze}
          accent="text-cyan-600 dark:text-cyan-400"
          note="Pour une constante c (arité 0) : σ̂(c) = c. Pour une variable x ∉ Dom(σ) : σ̂(x) = x."
        />
        <FormulaCard
          title="Composition & Renommage (Ex 3.2 & 3.3)"
          tex="(\tau \circ \sigma)(x) = \hat{\tau}(\sigma(x)) \qquad;\qquad \sigma \sim \tau \iff \exists \rho \text{ bijection } V\to V,\; \sigma = \rho \circ \tau"
          cloze={cloze}
          accent="text-teal-600 dark:text-teal-400"
          note="Attention à l’ordre : dans τ ∘ σ, on applique D’ABORD σ puis τ !"
        />
      </div>

      <Callout type="trap" title="Piège n°1 de TD 3 : Application SIMULTANÉE (jamais séquentielle !)">
        <p>
          Avec <MathFormula tex="\sigma = [x \mapsto g(a, y),\; y \mapsto b]" /> appliqué au terme{' '}
          <MathFormula tex="f(f(a, y), g(x, b))" /> (Ex 3.1) : on remplace <strong>en une seule passe</strong>{' '}
          toutes les variables d’origine. Le <MathFormula tex="y" /> qui apparaît à l’intérieur de{' '}
          <MathFormula tex="g(a, y)" /> a été <em>introduit par</em> <MathFormula tex="x" /> : il{' '}
          <Cloze active={cloze}><strong>NE devient PAS b</strong></Cloze> !
        </p>
        <MathFormula block tex="\hat{\sigma}(f(f(a,\underline{y}),\, g(\underline{x}, b))) = f(f(a, b),\, g(g(a, y), b))" />
      </Callout>

      <WorkedExample
        title="Domaine et Composition de substitutions — Ex 3.2"
        prompt={
          <p>
            Soient <MathFormula tex="\sigma = [x\mapsto z;\; y\mapsto f(z)]" />,{' '}
            <MathFormula tex="\tau = [x\mapsto z;\; y\mapsto f(z);\; z\mapsto f(a)]" /> et{' '}
            <MathFormula tex="\rho = [x\mapsto f(a);\; y\mapsto f(f(a));\; z\mapsto f(a)]" />. Vérifier{' '}
            <MathFormula tex="\rho = \tau \circ \tau" /> et trouver <MathFormula tex="\alpha" /> telle que{' '}
            <MathFormula tex="\rho = \alpha \circ \sigma" />.
          </p>
        }
      >
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>Domaines :</strong> <MathFormula tex="\mathrm{Dom}(\sigma) = \{x, y\}" /> (car{' '}
            <MathFormula tex="\sigma(z) = z" />), et <MathFormula tex="\mathrm{Dom}(\tau) = \mathrm{Dom}(\rho) = \{x, y, z\}" />.
          </li>
          <li>
            <strong>Calcul de <MathFormula tex="\tau \circ \tau" /> :</strong>
            <div className="mt-1 space-y-0.5 pl-3 font-mono text-xs">
              <p>(τ ∘ τ)(x) = τ̂(τ(x)) = τ̂(z) = f(a) = ρ(x)</p>
              <p>(τ ∘ τ)(y) = τ̂(τ(y)) = τ̂(f(z)) = f(τ(z)) = f(f(a)) = ρ(y)</p>
              <p>(τ ∘ τ)(z) = τ̂(τ(z)) = τ̂(f(a)) = f(a) = ρ(z) ⇒ donc ρ = τ ∘ τ !</p>
            </div>
          </li>
          <li>
            <strong>Trouver <MathFormula tex="\alpha" /> telle que <MathFormula tex="\rho = \alpha \circ \sigma" /> :</strong>{' '}
            On veut <MathFormula tex="\hat{\alpha}(z) = f(a)" />, <MathFormula tex="\hat{\alpha}(f(z)) = f(f(a))" /> et{' '}
            <MathFormula tex="\hat{\alpha}(\sigma(z)) = \hat{\alpha}(z) = f(a)" /> ⇒ il suffit de prendre{' '}
            <strong><MathFormula tex="\alpha = [z \mapsto f(a)]" /></strong> !
          </li>
        </ul>
      </WorkedExample>
    </section>

    {/* 2. Les 6 règles de l'algorithme d'unification */}
    <section className="space-y-4">
      <SectionHeading
        id="t3-algo"
        num="02"
        title="Les 6 Règles de l’Algorithme d’Unification (Martelli-Montanari)"
        subtitle="À connaître par cœur : l’algorithme est non-déterministe, termine toujours et trouve l’unique MGU (à renommage près)."
      />

      <SheetTable
        headers={['Règle', 'Équation dans E', 'Transformation ⇝', 'Condition / Piège']}
        rows={[
          [
            <strong key="1" className="text-teal-700 dark:text-teal-300">1. Trivial (Effacement)</strong>,
            <MathFormula key="1e" tex="t \stackrel{?}{=} t" />,
            'Effacer l’équation de E',
            'Valable pour toute variable (x ?= x) ou terme identique (k(y) ?= k(y)).',
          ],
          [
            <strong key="2" className="text-cyan-700 dark:text-cyan-300">2. Décomposition</strong>,
            <MathFormula key="2e" tex="f(s_1,\dots,s_n) \stackrel{?}{=} f(t_1,\dots,t_n)" />,
            <MathFormula key="2t" tex="\{ s_1 \stackrel{?}{=} t_1,\dots, s_n \stackrel{?}{=} t_n \}" />,
            'Même symbole f (et même arité). E étant un ensemble, ne pas dupliquer les doublons !',
          ],
          [
            <strong key="3" className="text-rose-700 dark:text-rose-400">3. Clash (Symbole)</strong>,
            <MathFormula key="3e" tex="f(s_1,\dots,s_n) \stackrel{?}{=} g(t_1,\dots,t_m)" />,
            <strong key="3t" className="text-rose-600 dark:text-rose-400">ÉCHEC (⊥)</strong>,
            'Dès que f ≠ g (y compris deux constantes distinctes a ≠ b, ou a ≠ g(…)).',
          ],
          [
            <strong key="4" className="text-indigo-700 dark:text-indigo-300">4. Orientation</strong>,
            <MathFormula key="4e" tex="t \stackrel{?}{=} x" />,
            <MathFormula key="4t" tex="x \stackrel{?}{=} t" />,
            'Seulement si x ∈ V et t ∉ V (évite les boucles d’orientation entre deux variables).',
          ],
          [
            <strong key="5" className="text-rose-700 dark:text-rose-400">5. Occurs-check (Cyclicité)</strong>,
            <MathFormula key="5e" tex="x \stackrel{?}{=} t" />,
            <strong key="5t" className="text-rose-600 dark:text-rose-400">ÉCHEC (⊥)</strong>,
            'Si x ∈ Var(t) ET x ≠ t (ex. V ?= g(V)) : aucun terme fini n’est solution !',
          ],
          [
            <strong key="6" className="text-emerald-700 dark:text-emerald-300">6. Élimination</strong>,
            <MathFormula key="6e" tex="x \stackrel{?}{=} t" />,
            'Remplacer x par t dans toutes les AUTRES équations',
            'Si x ∉ Var(t) et x apparaît ailleurs dans E. NE PAS supprimer x ?= t elle-même !',
          ],
        ]}
      />

      <FormulaCard
        title="Forme résolue & Unificateur le Plus Général (MGU / UPG)"
        tex="E_{\text{résolu}} = \{ x_1 \stackrel{?}{=} t_1,\dots, x_k \stackrel{?}{=} t_k \} \;\text{ avec } x_i \text{ distincts et } x_i \notin \bigcup_j \mathrm{Var}(t_j) \implies \sigma_{\mathrm{MGU}} = [x_1\mapsto t_1,\dots, x_k\mapsto t_k]"
        cloze={cloze}
        accent="text-cyan-600 dark:text-cyan-400"
        note={
          <span>
            Propriété universelle : toute solution <MathFormula tex="\theta" /> de <MathFormula tex="E" />{' '}
            s’écrit <Cloze active={cloze}><MathFormula tex="\theta = \tau \circ \sigma_{\mathrm{MGU}}" /></Cloze>{' '}
            pour une substitution <MathFormula tex="\tau" />.
          </span>
        }
      />
    </section>

    {/* 3. Exemples résolus : Succès vs Clash vs Occurs-check */}
    <section className="space-y-4">
      <SectionHeading
        id="t3-exemples"
        num="03"
        title="3 Traces Complètes : MGU, Clash caché & Occurs-check"
        subtitle="Les 3 grands scénarios qui tombent systématiquement en contrôle et à l’examen."
      />

      <WorkedExample
        title="Scénario 1 (Succès) : Unification E3 — Ex 3.5"
        prompt={
          <p>
            Unifier <MathFormula tex="E_3 = \{ f(g(k(b)), y) \stackrel{?}{=} f(y, g(x)) \}" /> (variables{' '}
            <MathFormula tex="x, y" />).
          </p>
        }
      >
        <ol className="list-decimal pl-5 space-y-1.5 font-mono text-xs">
          <li>
            <MathFormula tex="\{ g(k(b)) \stackrel{?}{=} y \;;\; y \stackrel{?}{=} g(x) \}" />{' '}
            <span className="text-cyan-600 dark:text-cyan-400 font-bold">[Décomposition f]</span>
          </li>
          <li>
            <MathFormula tex="\{ y \stackrel{?}{=} g(k(b)) \;;\; y \stackrel{?}{=} g(x) \}" />{' '}
            <span className="text-indigo-600 dark:text-indigo-400 font-bold">[Orientation]</span>
          </li>
          <li>
            <MathFormula tex="\{ y \stackrel{?}{=} g(k(b)) \;;\; g(k(b)) \stackrel{?}{=} g(x) \}" />{' '}
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">[Élimination de y]</span>
          </li>
          <li>
            <MathFormula tex="\{ y \stackrel{?}{=} g(k(b)) \;;\; k(b) \stackrel{?}{=} x \}" />{' '}
            <span className="text-cyan-600 dark:text-cyan-400 font-bold">[Décomposition g]</span>
          </li>
          <li>
            <MathFormula tex="\{ y \stackrel{?}{=} g(k(b)) \;;\; x \stackrel{?}{=} k(b) \}" />{' '}
            <span className="text-indigo-600 dark:text-indigo-400 font-bold">[Orientation → Forme résolue !]</span>
          </li>
        </ol>
        <p>
          <strong>Conclusion :</strong> MGU = <MathFormula tex="[y \mapsto g(k(b)),\; x \mapsto k(b)]" />.
        </p>
      </WorkedExample>

      <WorkedExample
        title="Scénario 2 & 3 (Échecs) : E2 (Cyclicité) et E4 (Clash caché) — Ex 3.5"
        prompt={
          <p>
            Montrer pourquoi <MathFormula tex="E_2 = \{f(a, g(V), X+V) \stackrel{?}{=} f(a, g(g(V)), g(a)+g(b))\}" />{' '}
            et <MathFormula tex="E_4 = \{f(y, k(y), g(x)) \stackrel{?}{=} f(k(x), k(y), y)\}" /> ne s’unifient pas.
          </p>
        }
      >
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong><MathFormula tex="E_2" /> :</strong> Décomposition sur <MathFormula tex="f" /> puis sur{' '}
            <MathFormula tex="g" /> donne <MathFormula tex="V \stackrel{?}{=} g(V)" />. Comme{' '}
            <MathFormula tex="V \in \mathrm{Var}(g(V))" /> et <MathFormula tex="V \neq g(V)" />,{' '}
            <strong>échec d’occurs-check (cyclicité)</strong> !
          </li>
          <li>
            <strong><MathFormula tex="E_4" /> :</strong> Décomposition donne{' '}
            <MathFormula tex="\{y \stackrel{?}{=} k(x);\; k(y) \stackrel{?}{=} k(y);\; g(x) \stackrel{?}{=} y\}" />.
            Après Trivial sur <MathFormula tex="k(y)\stackrel{?}{=}k(y)" /> et élimination de <MathFormula tex="y" />,
            il reste <MathFormula tex="g(x) \stackrel{?}{=} k(x)" /> : <strong>CLASH de symboles (<MathFormula tex="g \neq k" />)</strong> !
          </li>
        </ul>
      </WorkedExample>

      <MiniExercise
        title="Vérifier une unification piège (type Ex 3.6)"
        prompt={
          <p>
            Les termes <MathFormula tex="g(g(x, a), f(y, b, b))" /> et <MathFormula tex="g(y, f(x, a, b))" />{' '}
            (variables <MathFormula tex="x, y" />, constantes <MathFormula tex="a, b" />) sont-ils unifiables ?
            Justifier étape par étape.
          </p>
        }
        solution={
          <div className="space-y-1.5">
            <p>
              1. Décomposition sur le <MathFormula tex="g" /> externe :{' '}
              <MathFormula tex="\{ g(x, a) \stackrel{?}{=} y \;;\; f(y, b, b) \stackrel{?}{=} f(x, a, b) \}" />.
            </p>
            <p>
              2. Décomposition sur <MathFormula tex="f" /> :{' '}
              <MathFormula tex="\{ g(x, a) \stackrel{?}{=} y \;;\; y \stackrel{?}{=} x \;;\; b \stackrel{?}{=} a \;;\; b \stackrel{?}{=} b \}" />.
            </p>
            <p>
              3. L’équation <MathFormula tex="b \stackrel{?}{=} a" /> déclenche un <strong>CLASH de constantes</strong>{' '}
              (<MathFormula tex="b \neq a" />). (Et même sans elle, <MathFormula tex="y = x" /> et{' '}
              <MathFormula tex="y = g(x,a)" /> produiraient l’occurs-check <MathFormula tex="x \stackrel{?}{=} g(x,a)" /> !)
              ⇒ <strong>Pas unifiables</strong>.
            </p>
          </div>
        }
      />
    </section>
  </div>
);
