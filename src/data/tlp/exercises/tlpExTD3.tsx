import { MathFormula } from '../../../components/MathText';
import { ExTable, ResultBanner } from '../../exercises/exPrimitives';
import { TlpWorkedExercise } from './tlpExTypes';

export const TLP_EX_TD3: TlpWorkedExercise[] = [
  /* ===================== EX 3.1 ===================== */
  {
    id: 'tex-3-1',
    group: 'td3',
    moduleId: 't3',
    ref: 'TD 3 · Ex 3.1',
    title: 'Application simultanée d’une substitution sur termes et systèmes',
    prompt: (
      <ol className="list-decimal pl-5 space-y-1">
        <li>
          Soit <MathFormula tex="\sigma = [x \mapsto g(a, y),\; y \mapsto b]" />. Appliquer <MathFormula tex="\sigma" />{' '}
          au terme <MathFormula tex="f(f(a, y), g(x, b))" />.
        </li>
        <li>
          Soit <MathFormula tex="\sigma = [x \mapsto i(y),\; y \mapsto e]" />, <MathFormula tex="s = f(e, x)" /> et{' '}
          <MathFormula tex="t = f(y, f(x, y))" />. Calculer <MathFormula tex="\hat{\sigma}(s)" /> et{' '}
          <MathFormula tex="\hat{\sigma}(t)" />.
        </li>
        <li>
          Soit <MathFormula tex="E = \{f(Y, g(V), g(a)+V) \stackrel{?}{=} f(Z, g(g(b)), X+g(b))\}" /> et{' '}
          <MathFormula tex="\sigma = [V\mapsto b,\; Y\mapsto 3,\; Z\mapsto 3,\; X\mapsto g(a)]" />. Calculer{' '}
          <MathFormula tex="\hat{\sigma}(E)" />.
        </li>
      </ol>
    ),
    steps: [
      {
        title: '1. Application simultanée (attention au piège séquentiel !)',
        body: (
          <div className="space-y-2">
            <p>
              Une substitution s’applique <strong>simultanément</strong> à toutes les feuilles-variables du terme de départ.
              On ne réapplique JAMAIS <MathFormula tex="\sigma" /> sur le <MathFormula tex="y" /> frais introduit par{' '}
              <MathFormula tex="x \mapsto g(a, y)" /> :
            </p>
            <MathFormula block tex="\hat{\sigma}\big(f(f(a, \underline{y}),\, g(\underline{x}, b))\big) = f\big(f(a, b),\, g(g(a, y), b)\big)" />
            <ResultBanner>Résultat : f(f(a, b), g(g(a, y), b)) — et surtout PAS g(g(a, b), b) !</ResultBanner>
          </div>
        ),
      },
      {
        title: '2. Calcul de σ̂(s) et σ̂(t)',
        body: (
          <div className="space-y-2">
            <p>
              Avec <MathFormula tex="\sigma = [x \mapsto i(y),\; y \mapsto e]" /> (constante <MathFormula tex="e" /> inchangée) :
            </p>
            <MathFormula block tex="\hat{\sigma}(s) = \hat{\sigma}(f(e, x)) = f(e, i(y)) \qquad;\qquad \hat{\sigma}(t) = \hat{\sigma}(f(y, f(x, y))) = f(e, f(i(y), e))" />
            <ResultBanner>σ̂(s) = f(e, i(y))  et  σ̂(t) = f(e, f(i(y), e)).</ResultBanner>
          </div>
        ),
      },
      {
        title: '3. Application à un système d’équations σ̂(E)',
        body: (
          <div className="space-y-2">
            <p>On remplace simultanément <MathFormula tex="V \mapsto b, Y \mapsto 3, Z \mapsto 3, X \mapsto g(a)" /> dans les deux membres :</p>
            <MathFormula block tex="\hat{\sigma}(E) = \big\{\, f(3, g(b), g(a)+b) \stackrel{?}{=} f(3, g(g(b)), g(a)+g(b)) \,\big\}" />
            <p className="text-xs text-slate-500">
              Remarque : <MathFormula tex="\sigma" /> n’est PAS un unificateur de <MathFormula tex="E" /> car{' '}
              <MathFormula tex="g(b) \neq g(g(b))" /> (il aurait fallu <MathFormula tex="V \mapsto g(b)" />, cf. Ex 3.5 E₁ !).
            </p>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 3.2 ===================== */
  {
    id: 'tex-3-2',
    group: 'td3',
    moduleId: 't3',
    ref: 'TD 3 · Ex 3.2',
    title: 'Domaine et composition de substitutions (τ ∘ τ et α ∘ σ)',
    prompt: (
      <div className="space-y-1.5">
        <p>
          Sur <MathFormula tex="\Sigma = \{f/1, a/0\}" /> et variables <MathFormula tex="\{x, y, z\}" />, soient :{' '}
          <MathFormula tex="\sigma = [x\mapsto z;\; y\mapsto f(z)]" />,{' '}
          <MathFormula tex="\tau = [x\mapsto z;\; y\mapsto f(z);\; z\mapsto f(a)]" /> et{' '}
          <MathFormula tex="\rho = [x\mapsto f(a);\; y\mapsto f(f(a));\; z\mapsto f(a)]" />.
        </p>
        <ol className="list-decimal pl-5 space-y-0.5">
          <li>Trouver le domaine de <MathFormula tex="\sigma, \tau" /> et <MathFormula tex="\rho" />.</li>
          <li>Montrer que <MathFormula tex="\rho = \tau \circ \tau" />.</li>
          <li>Trouver une substitution <MathFormula tex="\alpha" /> telle que <MathFormula tex="\rho = \alpha \circ \sigma" />.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Domaines Dom(σ), Dom(τ) et Dom(ρ)',
        body: (
          <div className="space-y-1.5">
            <p>
              Rappel : <MathFormula tex="\mathrm{Dom}(\theta) = \{v \in V \mid \theta(v) \neq v\}" />.
            </p>
            <ul className="list-disc pl-5">
              <li><MathFormula tex="\mathrm{Dom}(\sigma) = \{x, y\}" /> (car <MathFormula tex="\sigma(z) = z" />).</li>
              <li><MathFormula tex="\mathrm{Dom}(\tau) = \{x, y, z\}" /> et <MathFormula tex="\mathrm{Dom}(\rho) = \{x, y, z\}" />.</li>
            </ul>
          </div>
        ),
      },
      {
        title: '2. Vérification de ρ = τ ∘ τ variable par variable',
        body: (
          <div className="space-y-2">
            <p>Par définition, <MathFormula tex="(\tau \circ \tau)(v) = \hat{\tau}(\tau(v))" /> :</p>
            <ExTable
              headers={['Variable v', 'τ(v)', '(τ ∘ τ)(v) = τ̂(τ(v))', 'ρ(v)']}
              rows={[
                ['x', 'z', 'τ̂(z) = f(a)', 'f(a) ✓'],
                ['y', 'f(z)', 'τ̂(f(z)) = f(τ(z)) = f(f(a))', 'f(f(a)) ✓'],
                ['z', 'f(a)', 'τ̂(f(a)) = f(a)', 'f(a) ✓'],
              ]}
              monoCols={[0, 1, 2, 3]}
            />
            <ResultBanner>Les images coïncident sur toutes les variables (et toute autre variable reste fixe), donc ρ = τ ∘ τ.</ResultBanner>
          </div>
        ),
      },
      {
        title: '3. Construction de α telle que ρ = α ∘ σ',
        body: (
          <div className="space-y-2">
            <p>On cherche <MathFormula tex="\alpha" /> telle que pour tout <MathFormula tex="v" />, <MathFormula tex="\hat{\alpha}(\sigma(v)) = \rho(v)" /> :</p>
            <ul className="list-disc pl-5 font-mono text-xs space-y-1">
              <li>Pour x : α̂(σ(x)) = α̂(z) doit valoir f(a) ⇒ on pose α(z) = f(a).</li>
              <li>Pour y : α̂(σ(y)) = α̂(f(z)) = f(α(z)) = f(f(a)) = ρ(y) ✓</li>
              <li>Pour z : α̂(σ(z)) = α̂(z) = f(a) = ρ(z) ✓ (car z ∉ Dom(σ) !)</li>
            </ul>
            <ResultBanner>On prend simplement α = [z ↦ f(a)] : on a bien ρ = α ∘ σ.</ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 3.3 ===================== */
  {
    id: 'tex-3-3',
    group: 'td3',
    moduleId: 't3',
    ref: 'TD 3 · Ex 3.3',
    title: 'Équivalence de substitutions modulo renommage (σ ∼ τ)',
    prompt: (
      <p>
        Sur l’ensemble des substitutions sur <MathFormula tex="\mathcal{T}(\Sigma, V)" />, on définit{' '}
        <MathFormula tex="\sigma \sim \tau" /> lorsqu’il existe un renommage (bijection <MathFormula tex="V \to V" />){' '}
        <MathFormula tex="\rho" /> tel que <MathFormula tex="\sigma = \rho \circ \tau" />. Montrer que{' '}
        <MathFormula tex="\sim" /> est une relation d’équivalence.
      </p>
    ),
    steps: [
      {
        title: 'Preuve des 3 propriétés (Réflexive, Transitive, Symétrique)',
        body: (
          <div className="space-y-2">
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Réflexivité (<MathFormula tex="\sigma \sim \sigma" />) :</strong> l’application identité{' '}
                <MathFormula tex="\mathrm{id}_V : V \to V" /> est une bijection (donc un renommage), et{' '}
                <MathFormula tex="\sigma = \mathrm{id}_V \circ \sigma" />, d’où <MathFormula tex="\sigma \sim \sigma" />.
              </li>
              <li>
                <strong>Transitivité :</strong> si <MathFormula tex="\sigma_1 \sim \sigma_2" /> et{' '}
                <MathFormula tex="\sigma_2 \sim \sigma_3" />, il existe deux renommages <MathFormula tex="\rho_1, \rho_2" />{' '}
                tels que <MathFormula tex="\sigma_1 = \rho_1 \circ \sigma_2" /> et{' '}
                <MathFormula tex="\sigma_2 = \rho_2 \circ \sigma_3" />. Par associativité de la composition :
                <MathFormula block tex="\sigma_1 = \rho_1 \circ (\rho_2 \circ \sigma_3) = (\rho_1 \circ \rho_2) \circ \sigma_3" />
                Comme la composée <MathFormula tex="\rho_1 \circ \rho_2" /> de deux bijections est une bijection (un renommage),
                on a <MathFormula tex="\sigma_1 \sim \sigma_3" />.
              </li>
              <li>
                <strong>Symétrie :</strong> si <MathFormula tex="\sigma \sim \tau" />, il existe un renommage{' '}
                <MathFormula tex="\rho" /> tel que <MathFormula tex="\sigma = \rho \circ \tau" />. Comme{' '}
                <MathFormula tex="\rho" /> est bijective, elle possède une réciproque <MathFormula tex="\rho^{-1}" /> qui est
                aussi une bijection (renommage), et <MathFormula tex="\rho^{-1} \circ \sigma = \rho^{-1} \circ \rho \circ \tau = \tau" />.
                Donc <MathFormula tex="\tau \sim \sigma" />.
              </li>
            </ul>
            <ResultBanner>
              ∼ est réflexive, symétrique et transitive : c’est bien une relation d’équivalence (les MGU forment une classe d’équivalence pour ∼).
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 3.4 ===================== */
  {
    id: 'tex-3-4',
    group: 'td3',
    moduleId: 't3',
    ref: 'TD 3 · Ex 3.4',
    title: 'Unificateur le plus général (MGU) et instanciations particulières',
    prompt: (
      <div className="space-y-1.5">
        <p>
          Soit <MathFormula tex="F = \{f/2, g/2, h/1, b/0, a/0\}" />, <MathFormula tex="\mathcal{X} = \{x, y, z, t, u, v\}" /> et{' '}
          <MathFormula tex="E = \{f(x,y) \stackrel{?}{=} f(z,t);\; x \stackrel{?}{=} g(y,t);\; z \stackrel{?}{=} g(t,u);\; y \stackrel{?}{=} u;\; y \stackrel{?}{=} h(v)\}" />.
        </p>
        <ol className="list-decimal pl-5 space-y-0.5">
          <li>Décrire l’ensemble des solutions en trouvant le MGU via l’algorithme d’unification.</li>
          <li>Donner trois solutions particulières en instanciant le MGU.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Trace complète de l’algorithme d’unification ⇝',
        body: (
          <div className="space-y-2">
            <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm">
              <li>
                <strong>Décomposition de <MathFormula tex="f(x,y) \stackrel{?}{=} f(z,t)" /> :</strong>{' '}
                <MathFormula tex="\{ x\stackrel{?}{=}z;\; y\stackrel{?}{=}t;\; x\stackrel{?}{=}g(y,t);\; z\stackrel{?}{=}g(t,u);\; y\stackrel{?}{=}u;\; y\stackrel{?}{=}h(v) \}" />
              </li>
              <li>
                <strong>Élimination de <MathFormula tex="y" /> via <MathFormula tex="y \stackrel{?}{=} h(v)" /> :</strong>{' '}
                <MathFormula tex="\{ x\stackrel{?}{=}z;\; h(v)\stackrel{?}{=}t;\; x\stackrel{?}{=}g(h(v),t);\; z\stackrel{?}{=}g(t,u);\; h(v)\stackrel{?}{=}u;\; y\stackrel{?}{=}h(v) \}" />
              </li>
              <li>
                <strong>Orientation de <MathFormula tex="t" /> et <MathFormula tex="u" /> :</strong>{' '}
                <MathFormula tex="t \stackrel{?}{=} h(v)" /> et <MathFormula tex="u \stackrel{?}{=} h(v)" />.
              </li>
              <li>
                <strong>Élimination de <MathFormula tex="t" /> puis de <MathFormula tex="u" /> :</strong>{' '}
                <MathFormula tex="\{ x\stackrel{?}{=}z;\; t\stackrel{?}{=}h(v);\; u\stackrel{?}{=}h(v);\; y\stackrel{?}{=}h(v);\; x\stackrel{?}{=}g(h(v),h(v));\; z\stackrel{?}{=}g(h(v),h(v)) \}" />
              </li>
              <li>
                <strong>Élimination de <MathFormula tex="x" /> et <MathFormula tex="z" /> dans <MathFormula tex="x \stackrel{?}{=} z" /> :</strong>{' '}
                <MathFormula tex="x \stackrel{?}{=} z" /> devient <MathFormula tex="g(h(v),h(v)) \stackrel{?}{=} g(h(v),h(v))" />,
                qui disparaît par <strong>Trivial</strong> ! Le système est en <strong>forme résolue</strong> !
              </li>
            </ol>
            <ResultBanner>
              MGU : σ = [x ↦ g(h(v),h(v)), z ↦ g(h(v),h(v)), y ↦ h(v), t ↦ h(v), u ↦ h(v)]. Toute solution est de la forme τ ∘ σ (τ substitution quelconque).
            </ResultBanner>
          </div>
        ),
      },
      {
        title: '2. Trois solutions particulières (instanciations de la variable libre v)',
        body: (
          <div className="space-y-1.5">
            <ExTable
              headers={['Choix τ sur v', 'Images de y, t, u', 'Images de x, z']}
              rows={[
                ['τ = [v ↦ a]', 'h(a)', 'g(h(a), h(a))'],
                ['τ = [v ↦ b]', 'h(b)', 'g(h(b), h(b))'],
                ['τ = [v ↦ h(a)]', 'h(h(a))', 'g(h(h(a)), h(h(a)))'],
              ]}
              monoCols={[0, 1, 2]}
            />
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 3.5 ===================== */
  {
    id: 'tex-3-5',
    group: 'td3',
    moduleId: 't3',
    ref: 'TD 3 · Ex 3.5',
    title: '6 Unifications complètes pas à pas (E1 à E6)',
    prompt: (
      <div className="space-y-1">
        <p>Dire si chacun des 6 systèmes suivants s’unifie et exhiber un MGU (ou la cause exacte de l’échec) :</p>
        <ol className="list-decimal pl-5 text-xs sm:text-sm space-y-0.5">
          <li><MathFormula tex="E_1 = \{f(Y, g(V), g(a)+V) \stackrel{?}{=} f(Z, g(g(b)), X+g(b))\}" /></li>
          <li><MathFormula tex="E_2 = \{f(a, g(V), X+V) \stackrel{?}{=} f(a, g(g(V)), g(a)+g(b))\}" /></li>
          <li><MathFormula tex="E_3 = \{f(g(k(b)), y) \stackrel{?}{=} f(y, g(x))\}" /></li>
          <li><MathFormula tex="E_4 = \{f(y, k(y), g(x)) \stackrel{?}{=} f(k(x), k(y), y)\}" /></li>
          <li><MathFormula tex="E_5 = \{f(x,y) \stackrel{?}{=} f(u,v);\; x \stackrel{?}{=} g(y);\; y \stackrel{?}{=} g(z);\; u \stackrel{?}{=} g(t);\; t \stackrel{?}{=} g(w)\}" /></li>
          <li><MathFormula tex="E_6 = \{f(g(x), x) \stackrel{?}{=} f(y, g(z));\; g(x) \stackrel{?}{=} y\}" /></li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'E1 & E2 : Doublon d’ensemble vs Échec d’occurs-check',
        body: (
          <div className="space-y-3">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">1. <MathFormula tex="E_1" /> (Unifiable) :</p>
              <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
                <li><MathFormula tex="\leadsto \{Y\stackrel{?}{=}Z;\; g(V)\stackrel{?}{=}g(g(b));\; g(a)+V\stackrel{?}{=}X+g(b)\}" /> (Décomposition f)</li>
                <li><MathFormula tex="\leadsto \{Y\stackrel{?}{=}Z;\; g(V)\stackrel{?}{=}g(g(b));\; g(a)\stackrel{?}{=}X;\; V\stackrel{?}{=}g(b)\}" /> (Décomposition +)</li>
                <li><MathFormula tex="\leadsto \{Y\stackrel{?}{=}Z;\; g(a)\stackrel{?}{=}X;\; V\stackrel{?}{=}g(b)\}" /> (Décomp. g : <MathFormula tex="V\stackrel{?}{=}g(b)" /> déjà présent, pas de doublon !)</li>
                <li><MathFormula tex="\leadsto \{Y\stackrel{?}{=}Z;\; X\stackrel{?}{=}g(a);\; V\stackrel{?}{=}g(b)\}" /> (Orientation → forme résolue !)</li>
              </ul>
              <p className="mt-1 font-semibold text-emerald-700 dark:text-emerald-400">
                ⇒ MGU de E₁ : <MathFormula tex="[V \mapsto g(b),\; X \mapsto g(a),\; Y \mapsto Z]" />.
              </p>
            </div>
            <div>
              <p className="font-bold text-slate-900 dark:text-white">2. <MathFormula tex="E_2" /> (NON unifiable) :</p>
              <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
                <li><MathFormula tex="\leadsto \{a\stackrel{?}{=}a;\; g(V)\stackrel{?}{=}g(g(V));\; X+V\stackrel{?}{=}g(a)+g(b)\}" /> (Décomposition f)</li>
                <li><MathFormula tex="\leadsto \{V\stackrel{?}{=}g(V);\; X+V\stackrel{?}{=}g(a)+g(b)\}" /> (Trivial + Décomp. g)</li>
              </ul>
              <p className="mt-1 font-semibold text-rose-600 dark:text-rose-400">
                ⇒ ÉCHEC sur <MathFormula tex="V \stackrel{?}{=} g(V)" /> : cyclicité (occurs-check, <MathFormula tex="V \in \mathrm{Var}(g(V))" />) !
              </p>
            </div>
          </div>
        ),
      },
      {
        title: 'E3 & E4 : Propagation par élimination vs Clash caché',
        body: (
          <div className="space-y-3">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">3. <MathFormula tex="E_3" /> (Unifiable) :</p>
              <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
                <li><MathFormula tex="\leadsto \{g(k(b))\stackrel{?}{=}y;\; y\stackrel{?}{=}g(x)\}" /> (Décomp. f)</li>
                <li><MathFormula tex="\leadsto \{y\stackrel{?}{=}g(k(b));\; y\stackrel{?}{=}g(x)\}" /> (Orientation)</li>
                <li><MathFormula tex="\leadsto \{y\stackrel{?}{=}g(k(b));\; g(k(b))\stackrel{?}{=}g(x)\}" /> (Élimination de y)</li>
                <li><MathFormula tex="\leadsto \{y\stackrel{?}{=}g(k(b));\; k(b)\stackrel{?}{=}x\} \leadsto \{y\stackrel{?}{=}g(k(b));\; x\stackrel{?}{=}k(b)\}" /> (Décomp. g + Orient.)</li>
              </ul>
              <p className="mt-1 font-semibold text-emerald-700 dark:text-emerald-400">
                ⇒ MGU de E₃ : <MathFormula tex="[y \mapsto g(k(b)),\; x \mapsto k(b)]" />.
              </p>
            </div>
            <div>
              <p className="font-bold text-slate-900 dark:text-white">4. <MathFormula tex="E_4" /> (NON unifiable) :</p>
              <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
                <li><MathFormula tex="\leadsto \{y\stackrel{?}{=}k(x);\; k(y)\stackrel{?}{=}k(y);\; g(x)\stackrel{?}{=}y\}" /> (Décomp. f)</li>
                <li><MathFormula tex="\leadsto \{y\stackrel{?}{=}k(x);\; g(x)\stackrel{?}{=}k(x)\}" /> (Trivial sur <MathFormula tex="k(y)\stackrel{?}{=}k(y)" /> + Élim. de y)</li>
              </ul>
              <p className="mt-1 font-semibold text-rose-600 dark:text-rose-400">
                ⇒ ÉCHEC sur <MathFormula tex="g(x) \stackrel{?}{=} k(x)" /> : CLASH de symboles (<MathFormula tex="g \neq k" />) !
              </p>
            </div>
          </div>
        ),
      },
      {
        title: 'E5 & E6 : Chaîne de 6 variables et forme résolue complète',
        body: (
          <div className="space-y-3">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">5. <MathFormula tex="E_5" /> (Unifiable — trace propre corrigée) :</p>
              <ol className="list-decimal pl-5 text-xs sm:text-sm space-y-1">
                <li>Décomp. f : <MathFormula tex="\{x\stackrel{?}{=}u;\; y\stackrel{?}{=}v;\; x\stackrel{?}{=}g(y);\; y\stackrel{?}{=}g(z);\; u\stackrel{?}{=}g(t);\; t\stackrel{?}{=}g(w)\}" /></li>
                <li>Élim. de <MathFormula tex="t \mapsto g(w)" /> dans <MathFormula tex="u\stackrel{?}{=}g(t)" /> : <MathFormula tex="u \stackrel{?}{=} g(g(w))" />.</li>
                <li>Élim. de <MathFormula tex="y \mapsto g(z)" /> dans <MathFormula tex="x\stackrel{?}{=}g(y)" /> et <MathFormula tex="y\stackrel{?}{=}v" /> : <MathFormula tex="x\stackrel{?}{=}g(g(z))" /> et <MathFormula tex="v\stackrel{?}{=}g(z)" /> (après orient.).</li>
                <li>Élim. de <MathFormula tex="x\mapsto g(g(z))" /> et <MathFormula tex="u\mapsto g(g(w))" /> dans <MathFormula tex="x\stackrel{?}{=}u" /> : <MathFormula tex="g(g(z)) \stackrel{?}{=} g(g(w))" />.</li>
                <li>Décomposition ×2 : <MathFormula tex="z \stackrel{?}{=} w" />.</li>
                <li>Élimination finale de <MathFormula tex="z \mapsto w" /> partout : <MathFormula tex="x\stackrel{?}{=}g(g(w)),\; y\stackrel{?}{=}g(w),\; v\stackrel{?}{=}g(w),\; u\stackrel{?}{=}g(g(w)),\; t\stackrel{?}{=}g(w),\; z\stackrel{?}{=}w" /> !</li>
              </ol>
              <p className="mt-1 font-semibold text-emerald-700 dark:text-emerald-400">
                ⇒ MGU de E₅ : <MathFormula tex="[x\mapsto g(g(w)),\; u\mapsto g(g(w)),\; y\mapsto g(w),\; v\mapsto g(w),\; t\mapsto g(w),\; z\mapsto w]" />.
              </p>
            </div>
            <div>
              <p className="font-bold text-slate-900 dark:text-white">6. <MathFormula tex="E_6" /> (Unifiable) :</p>
              <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
                <li><MathFormula tex="\leadsto \{g(x)\stackrel{?}{=}y;\; x\stackrel{?}{=}g(z)\}" /> (Décomp. f, doublon <MathFormula tex="g(x)\stackrel{?}{=}y" /> fusionné)</li>
                <li><MathFormula tex="\leadsto \{g(g(z))\stackrel{?}{=}y;\; x\stackrel{?}{=}g(z)\}" /> (Élimination de <strong>x</strong>)</li>
                <li><MathFormula tex="\leadsto \{y\stackrel{?}{=}g(g(z));\; x\stackrel{?}{=}g(z)\}" /> (Orientation → forme résolue !)</li>
              </ul>
              <ResultBanner>MGU de E₆ : [y ↦ g(g(z)), x ↦ g(z)].</ResultBanner>
            </div>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 3.6 ===================== */
  {
    id: 'tex-3-6',
    group: 'td3',
    moduleId: 't3',
    ref: 'TD 3 · Ex 3.6',
    title: '4 Pièges d’unification (tous non unifiables — preuves complètes !)',
    prompt: (
      <div className="space-y-1">
        <p>
          Sur <MathFormula tex="\Sigma = \{f/3, g/2, h/3, a/0, b/0\}" /> et variables <MathFormula tex="\{x, y\}" />, unifier ou prouver
          la non-unifiabilité des 4 problèmes :
        </p>
        <ol className="list-decimal pl-5 text-xs sm:text-sm space-y-0.5">
          <li><MathFormula tex="h(a, g(x, b), y) \stackrel{?}{=} h(y, g(y, b), b)" /></li>
          <li><MathFormula tex="h(h(x, a, b), x, g(a, b)) \stackrel{?}{=} h(h(y, a, b), b, y)" /></li>
          <li><MathFormula tex="g(g(x, a), f(y, b, b)) \stackrel{?}{=} g(y, f(x, a, b))" /></li>
          <li><MathFormula tex="f(x, a, y) \stackrel{?}{=} f(g(y, b), y, x)" /></li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1 & 2. Preuves détaillées des clashs sur h(…)',
        body: (
          <div className="space-y-3">
            <div>
              <p className="font-bold">1. <MathFormula tex="h(a, g(x, b), y) \stackrel{?}{=} h(y, g(y, b), b)" /> :</p>
              <p className="text-xs sm:text-sm">
                Décomposition de <MathFormula tex="h" /> : <MathFormula tex="\{a\stackrel{?}{=}y;\; g(x,b)\stackrel{?}{=}g(y,b);\; y\stackrel{?}{=}b\}" />.
                Orientation <MathFormula tex="y\stackrel{?}{=}a" />, puis élimination de <MathFormula tex="y" /> dans{' '}
                <MathFormula tex="y\stackrel{?}{=}b" /> ⇒ <strong><MathFormula tex="a \stackrel{?}{=} b" /> (CLASH de constantes)</strong> → <em>pas unifiables</em>.
              </p>
            </div>
            <div>
              <p className="font-bold">2. <MathFormula tex="h(h(x, a, b), x, g(a, b)) \stackrel{?}{=} h(h(y, a, b), b, y)" /> :</p>
              <p className="text-xs sm:text-sm">
                Décomposition de <MathFormula tex="h" /> : <MathFormula tex="\{h(x,a,b)\stackrel{?}{=}h(y,a,b);\; x\stackrel{?}{=}b;\; g(a,b)\stackrel{?}{=}y\}" />.
                Décomposition du <MathFormula tex="h" /> interne + Trivial donnent <MathFormula tex="x \stackrel{?}{=} y" />.
                Avec <MathFormula tex="x \stackrel{?}{=} b" /> et <MathFormula tex="y \stackrel{?}{=} g(a, b)" />, l’élimination produit{' '}
                <strong><MathFormula tex="b \stackrel{?}{=} g(a, b)" /> (CLASH entre constante b et symbole g)</strong> → <em>pas unifiables</em>.
              </p>
            </div>
          </div>
        ),
      },
      {
        title: '3 & 4. Preuves détaillées : clash direct et clash / occurs-check',
        body: (
          <div className="space-y-3">
            <div>
              <p className="font-bold">3. <MathFormula tex="g(g(x, a), f(y, b, b)) \stackrel{?}{=} g(y, f(x, a, b))" /> :</p>
              <p className="text-xs sm:text-sm">
                Décomposition de <MathFormula tex="g" /> puis de <MathFormula tex="f" /> :{' '}
                <MathFormula tex="\{g(x,a)\stackrel{?}{=}y;\; y\stackrel{?}{=}x;\; b\stackrel{?}{=}a;\; b\stackrel{?}{=}b\}" />.
                On obtient à la fois un <strong>CLASH <MathFormula tex="b \stackrel{?}{=} a" /></strong> (2e argument de <MathFormula tex="f" />)
                ET un <strong>occurs-check <MathFormula tex="x \stackrel{?}{=} g(x, a)" /></strong> ! → <em>pas unifiables</em>.
              </p>
            </div>
            <div>
              <p className="font-bold">4. <MathFormula tex="f(x, a, y) \stackrel{?}{=} f(g(y, b), y, x)" /> :</p>
              <p className="text-xs sm:text-sm">
                Décomposition de <MathFormula tex="f" /> : <MathFormula tex="\{x\stackrel{?}{=}g(y,b);\; a\stackrel{?}{=}y;\; y\stackrel{?}{=}x\}" />.
                Selon l’ordre des règles :
                • En éliminant <MathFormula tex="y \mapsto a" /> : <MathFormula tex="x\stackrel{?}{=}g(a,b)" /> et{' '}
                <MathFormula tex="a\stackrel{?}{=}x \leadsto a\stackrel{?}{=}g(a,b)" /> (<strong>CLASH</strong>).
                • En éliminant <MathFormula tex="y \mapsto x" /> d’abord : <MathFormula tex="x\stackrel{?}{=}g(x,b)" /> (<strong>Occurs-check</strong>).
              </p>
            </div>
            <ResultBanner>Les 4 problèmes de l’Ex 3.6 sont tous NON UNIFIABLES !</ResultBanner>
          </div>
        ),
      },
    ],
  },
];
