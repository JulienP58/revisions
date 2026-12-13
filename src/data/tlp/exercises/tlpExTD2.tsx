import { MathFormula } from '../../../components/MathText';
import { ExTable, ResultBanner } from '../../exercises/exPrimitives';
import { TlpWorkedExercise } from './tlpExTypes';

export const TLP_EX_TD2: TlpWorkedExercise[] = [
  /* ===================== EX 2.1 ===================== */
  {
    id: 'tex-2-1',
    group: 'td2',
    moduleId: 't2',
    ref: 'TD 2 · Ex 2.1',
    title: 'Définition inductive I : entiers ±3^i & théorème de Kleene',
    prompt: (
      <div className="space-y-1.5">
        <p>
          On définit inductivement <MathFormula tex="E \subseteq \mathbb{Z}" /> par : (Base){' '}
          <MathFormula tex="-1 \in E" /> et <MathFormula tex="1 \in E" /> ; (Ind) si <MathFormula tex="x \in E" /> alors{' '}
          <MathFormula tex="3 \cdot x \in E" />.
        </p>
        <ol className="list-decimal pl-5 space-y-0.5">
          <li>Définir l’opérateur <MathFormula tex="F : \mathcal{P}(\mathbb{Z}) \to \mathcal{P}(\mathbb{Z})" /> associé.</li>
          <li>Calculer <MathFormula tex="F(\emptyset), F^2(\emptyset), \dots, F^n(\emptyset)" />.</li>
          <li>En déduire une description explicite de <MathFormula tex="E" /> par le théorème de Kleene.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Opérateur monotone F',
        body: (
          <div className="space-y-1.5">
            <p>
              On réunit les éléments des clauses de base et l’image de <MathFormula tex="X" /> par la clause d’induction :
            </p>
            <MathFormula block tex="F : \mathcal{P}(\mathbb{Z}) \to \mathcal{P}(\mathbb{Z}), \qquad F(X) = \{-1, 1\} \cup \{3x \mid x \in X\}" />
          </div>
        ),
      },
      {
        title: '2. Itérés successifs F^n(∅)',
        body: (
          <div className="space-y-2">
            <ExTable
              headers={['Itéré', 'Calcul', 'Résultat']}
              rows={[
                ['F⁰(∅)', 'Initialisation', '∅'],
                ['F¹(∅) = F(∅)', '{-1, 1} ∪ ∅', '{-1, 1} = {±3⁰}'],
                ['F²(∅) = F(F(∅))', '{-1, 1} ∪ {-3, 3}', '{-3, -1, 1, 3} = {±3⁰, ±3¹}'],
                ['F³(∅)', '{-1, 1} ∪ {-9, -3, 3, 9}', '{-9, -3, -1, 1, 3, 9}'],
                ['Fⁿ(∅) (n ≥ 1)', 'Récurrence immédiate', '{-(3^i) | 0 ≤ i ≤ n-1} ∪ {3^i | 0 ≤ i ≤ n-1}'],
              ]}
              monoCols={[0, 2]}
            />
          </div>
        ),
      },
      {
        title: '3. Application du théorème de Kleene',
        body: (
          <div className="space-y-2">
            <p>
              <MathFormula tex="F" /> est continu sur le treillis complet <MathFormula tex="(\mathcal{P}(\mathbb{Z}), \subseteq)" />.
              Par le théorème de Kleene, son plus petit point fixe est :
            </p>
            <MathFormula block tex="E = \bigcup_{n \in \mathbb{N}} F^n(\emptyset) = \{-(3^i) \mid i \in \mathbb{N}\} \cup \{3^i \mid i \in \mathbb{N}\} = \{\pm 3^i \mid i \in \mathbb{N}\}" />
            <ResultBanner>E = {'{±3^i | i ∈ ℕ}'}.</ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 2.2 ===================== */
  {
    id: 'tex-2-2',
    group: 'td2',
    moduleId: 't2',
    ref: 'TD 2 · Ex 2.2',
    title: 'Définition inductive II : paires (2i, 3j), inférence & dérivations',
    prompt: (
      <div className="space-y-1.5">
        <p>
          Soit <MathFormula tex="E \subseteq \mathbb{N} \times \mathbb{N}" /> défini par : (Base){' '}
          <MathFormula tex="(0,0)\in E" /> ; (Ind-g) <MathFormula tex="(x,y)\in E \Rightarrow (x+2, y)\in E" /> ; (Ind-d){' '}
          <MathFormula tex="(x,y)\in E \Rightarrow (x, y+3)\in E" />.
        </p>
        <ol className="list-decimal pl-5 space-y-0.5">
          <li>Définir <MathFormula tex="F" />, calculer <MathFormula tex="F^n(\emptyset)" /> et en déduire <MathFormula tex="E" /> par Kleene.</li>
          <li>Écrire les règles d’inférence associées.</li>
          <li>Montrer que <MathFormula tex="(2, 3) \in E" /> de deux manières différentes (deux arbres de dérivation).</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Opérateur F, itérés F^n(∅) et Kleene',
        body: (
          <div className="space-y-2">
            <MathFormula block tex="F(X) = \{(0,0)\} \cup \{(x+2, y) \mid (x,y)\in X\} \cup \{(x, y+3) \mid (x,y)\in X\}" />
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
              <li><MathFormula tex="F^1(\emptyset) = \{(0,0)\}" /> (<MathFormula tex="i+j = 0" />)</li>
              <li><MathFormula tex="F^2(\emptyset) = \{(0,0), (2,0), (0,3)\}" /> (<MathFormula tex="i+j \le 1" />)</li>
              <li><MathFormula tex="F^3(\emptyset) = \{(0,0), (2,0), (0,3), (4,0), (2,3), (0,6)\}" /> (<MathFormula tex="i+j \le 2" />)</li>
              <li>Formule générale (<MathFormula tex="n \ge 1" />) : <MathFormula tex="F^n(\emptyset) = \{(2i, 3j) \mid 0 \le i + j \le n - 1\}" />.</li>
            </ul>
            <ResultBanner>
              Par le théorème de Kleene : E = ⋃ Fⁿ(∅) = {'{(2i, 3j) | i, j ∈ ℕ}'}.
            </ResultBanner>
          </div>
        ),
      },
      {
        title: '2. Règles d’inférence & 3. Deux arbres de dérivation pour (2, 3) ∈ E',
        body: (
          <div className="space-y-3">
            <p className="font-semibold text-xs text-slate-500 uppercase">Règles d’inférence :</p>
            <MathFormula
              block
              tex="\text{(Base)}\;\frac{}{(0,0) \in E} \qquad \text{(Ind-g)}\;\frac{(x,y) \in E}{(x+2, y) \in E} \qquad \text{(Ind-d)}\;\frac{(x,y) \in E}{(x, y+3) \in E}"
            />
            <p className="font-semibold text-xs text-slate-500 uppercase">
              Deux arbres de dérivation distincts pour (2, 3) ∈ E :
            </p>
            <MathFormula
              block
              tex="\dfrac{\dfrac{\dfrac{}{(0,0)\in E}\;\text{\scriptsize (Base)}}{(0,3)\in E}\;\text{\scriptsize (Ind-d)}}{(2,3)\in E}\;\text{\scriptsize (Ind-g)} \qquad\qquad \dfrac{\dfrac{\dfrac{}{(0,0)\in E}\;\text{\scriptsize (Base)}}{(2,0)\in E}\;\text{\scriptsize (Ind-g)}}{(2,3)\in E}\;\text{\scriptsize (Ind-d)}"
            />
            <ResultBanner>
              (2, 3) s’obtient soit par Base → Ind-d → Ind-g, soit par Base → Ind-g → Ind-d.
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 2.3 ===================== */
  {
    id: 'tex-2-3',
    group: 'td2',
    moduleId: 't2',
    ref: 'TD 2 · Ex 2.3',
    title: 'Paradoxe : « Toutes les voitures ont la même couleur »',
    prompt: (
      <div className="space-y-1.5">
        <p>
          On prétend prouver par récurrence <MathFormula tex="P(n)" /> : « tout ensemble de <MathFormula tex="n" /> voitures
          a la même couleur ». Base : <MathFormula tex="P(1)" /> vraie. Hérédité : parmi <MathFormula tex="k+1" /> voitures
          numérotées <MathFormula tex="1 \dots k+1" />, les <MathFormula tex="k" /> premières ont la même couleur (HI), les{' '}
          <MathFormula tex="k" /> dernières aussi (HI), et comme il y a des voitures en commun dans les deux groupes, toutes
          les <MathFormula tex="k+1" /> ont la même couleur. <strong>Où est l’erreur ?</strong>
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Analyse exacte du chevauchement pour k = 1',
        body: (
          <div className="space-y-2">
            <p>
              Les deux sous-ensembles invoqués dans l’hérédité sont :
            </p>
            <MathFormula block tex="A = \{1, \dots, k\} \qquad \text{et} \qquad B = \{2, \dots, k+1\}" />
            <p>
              Leur intersection est <MathFormula tex="A \cap B = \{2, \dots, k\}" />, qui contient{' '}
              <MathFormula tex="k - 1" /> voitures.
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Pour <MathFormula tex="k \ge 2" />, <MathFormula tex="k - 1 \ge 1" />, l’intersection est bien non vide et <MathFormula tex="P(k) \Rightarrow P(k+1)" /> est valide.</li>
              <li>
                <strong>Pour <MathFormula tex="k = 1" /> (passage de 1 à 2 voitures) :</strong> <MathFormula tex="A = \{1\}" /> et{' '}
                <MathFormula tex="B = \{2\}" />, donc <MathFormula tex="A \cap B = \emptyset" /> ! Il n’y a{' '}
                <strong>aucune superposition</strong> entre LA première et LA dernière voiture.
              </li>
            </ul>
            <ResultBanner>
              L’implication P(1) ⇒ P(2) est FAUSSE : la chaîne de récurrence casse dès le passage k = 1 → 2 !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 2.4 ===================== */
  {
    id: 'tex-2-4',
    group: 'td2',
    moduleId: 't2',
    ref: 'TD 2 · Ex 2.4',
    title: 'Langage de Dyck D : équilibre des crochets par induction structurelle',
    prompt: (
      <div className="space-y-1.5">
        <p>
          Sur <MathFormula tex="A = \{[, ]\}" />, <MathFormula tex="D" /> est défini par (Base) <MathFormula tex="\varepsilon \in D" />,
          (Ind-1) <MathFormula tex="x \in D \Rightarrow [x] \in D" />, (Ind-2) <MathFormula tex="x, y \in D \Rightarrow x \cdot y \in D" />.
          Montrer par induction sur <MathFormula tex="D" /> que <MathFormula tex="\forall u \in D,\; |u|_{[} = |u|_{]}" />.
        </p>
      </div>
    ),
    steps: [
      {
        title: '1. Cas de base (u = ε)',
        body: (
          <p>
            Soit <MathFormula tex="P(u)" /> la propriété <MathFormula tex="|u|_{[} = |u|_{]}" />. L’unique élément de base est
            le mot vide <MathFormula tex="\varepsilon" />, qui vérifie <MathFormula tex="|\varepsilon|_{[} = 0 = |\varepsilon|_{]}" />.
            Donc <MathFormula tex="P(\varepsilon)" /> est vraie.
          </p>
        ),
      },
      {
        title: '2. Cas inductifs (Ind-1 et Ind-2)',
        body: (
          <div className="space-y-2">
            <p>
              Soient <MathFormula tex="x, y \in D" /> vérifiant l’hypothèse d’induction (HI) :{' '}
              <MathFormula tex="|x|_{[} = |x|_{]}" /> et <MathFormula tex="|y|_{[} = |y|_{]}" />.
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Règle (Ind-1) — <MathFormula tex="z = [x]" /> :</strong>
                <MathFormula block tex="|z|_{[} = |[x]|_{[} = |x|_{[} + 1 \stackrel{\text{HI}}{=} |x|_{]} + 1 = |[x]|_{]} = |z|_{]}" />
              </li>
              <li>
                <strong>Règle (Ind-2) — <MathFormula tex="z = x \cdot y" /> :</strong>
                <MathFormula block tex="|z|_{[} = |x \cdot y|_{[} = |x|_{[} + |y|_{[} \stackrel{\text{HI}}{=} |x|_{]} + |y|_{]} = |x \cdot y|_{]} = |z|_{]}" />
              </li>
            </ul>
            <ResultBanner>
              Par induction structurelle sur D, tout mot u ∈ D vérifie |u|_[ = |u|_]. (Attention : la réciproque est fausse, ex. « ][ » ∉ D !)
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 2.5 ===================== */
  {
    id: 'tex-2-5',
    group: 'td2',
    moduleId: 't2',
    ref: 'TD 2 · Ex 2.5',
    title: 'Langage L = {a^n b c^n | n ∈ ℕ}',
    prompt: (
      <ol className="list-decimal pl-5 space-y-0.5">
        <li>Définir inductivement le langage <MathFormula tex="L = \{a^n b c^n \mid n \in \mathbb{N}\}" /> sur <MathFormula tex="\{a,b,c\}" />.</li>
        <li>Prouver par induction structurelle que tous les mots de <MathFormula tex="L" /> ont autant de <MathFormula tex="a" /> que de <MathFormula tex="c" />.</li>
      </ol>
    ),
    steps: [
      {
        title: '1. Définition inductive de L',
        body: (
          <div className="space-y-1.5">
            <MathFormula block tex="\text{(Base)}\;\frac{}{b \in L} \qquad\qquad \text{(Ind)}\;\frac{w \in L}{a w c \in L}" />
            <p className="text-xs text-slate-500">
              Vérification : <MathFormula tex="n=0 \mapsto b" />, <MathFormula tex="n=1 \mapsto abc" />,{' '}
              <MathFormula tex="n=2 \mapsto aabcc" />, etc.
            </p>
          </div>
        ),
      },
      {
        title: '2. Preuve par induction structurelle',
        body: (
          <div className="space-y-2">
            <p>Soit <MathFormula tex="P(w)" /> la propriété <MathFormula tex="|w|_a = |w|_c" />.</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Cas de base (<MathFormula tex="w = b" />) :</strong> <MathFormula tex="|b|_a = 0 = |b|_c" /> ⇒{' '}
                <MathFormula tex="P(b)" /> vraie.
              </li>
              <li>
                <strong>Cas inductif (<MathFormula tex="z = a w c" />) :</strong> supposons par HI que{' '}
                <MathFormula tex="|w|_a = |w|_c" />. Alors :
                <MathFormula block tex="|awc|_a = |w|_a + 1 \stackrel{\text{HI}}{=} |w|_c + 1 = |awc|_c" />
              </li>
            </ul>
            <ResultBanner>Par induction structurelle sur L, ∀w ∈ L, |w|_a = |w|_c.</ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 2.6 ===================== */
  {
    id: 'tex-2-6',
    group: 'td2',
    moduleId: 't2',
    ref: 'TD 2 · Ex 2.6',
    title: 'Arbres Binaires de Recherche (BinRech_E) & preuve de plusPetitElement',
    prompt: (
      <div className="space-y-1.5">
        <p>
          Soit <MathFormula tex="(E, \le_E)" /> totalement ordonné. <MathFormula tex="\mathrm{Bin}_E" /> est défini par{' '}
          <MathFormula tex="\triangle \in \mathrm{Bin}_E" /> et{' '}
          <MathFormula tex="n_1,n_2 \in \mathrm{Bin}_E, e \in E \Rightarrow \mathrm{node}(n_1, e, n_2) \in \mathrm{Bin}_E" />.
        </p>
        <ol className="list-decimal pl-5 space-y-0.5">
          <li>Donner un exemple d’arbre dans <MathFormula tex="\mathrm{Bin}_\mathbb{Z}" /> ayant au moins 3 nœuds.</li>
          <li>Définir récursivement <code>elements</code> (avec sa signature précise).</li>
          <li>Définir inductivement l’ensemble <MathFormula tex="\mathrm{BinRech}_E" /> des ABR.</li>
          <li>Définir récursivement <code>plusPetitElement</code> (complexité linéaire en hauteur, renvoyant <MathFormula tex="\diamond" /> si vide).</li>
          <li>Prouver par induction sur <MathFormula tex="\mathrm{BinRech}_E" /> la correction de <code>plusPetitElement</code>.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1 & 2. Exemple dans Bin_ℤ et fonction récursive elements',
        body: (
          <div className="space-y-2">
            <p>
              <strong>1. Exemple (4 nœuds, qui est de plus un ABR valide) :</strong>
            </p>
            <MathFormula block tex="\mathrm{node}\big(\mathrm{node}(\triangle, -2, \triangle),\; 0,\; \mathrm{node}(\mathrm{node}(\triangle, 1, \triangle), 3, \mathrm{node}(\triangle, 5, \triangle))\big)" />
            <p>
              <strong>2. Fonction <code>elements</code></strong> (piège : le codomaine est l’ensemble des parties{' '}
              <MathFormula tex="\mathcal{P}(E)" /> !) :
            </p>
            <MathFormula
              block
              tex="\mathrm{elements} : \mathrm{Bin}_E \to \mathcal{P}(E), \qquad \mathrm{elements}(a) = \begin{cases} \emptyset & \text{si } a = \triangle \\ \{e\} \cup \mathrm{elements}(a_1) \cup \mathrm{elements}(a_2) & \text{si } a = \mathrm{node}(a_1, e, a_2) \end{cases}"
            />
          </div>
        ),
      },
      {
        title: '3 & 4. Définition inductive de BinRech_E et fonction plusPetitElement',
        body: (
          <div className="space-y-2.5">
            <p><strong>3. Définition inductive de <MathFormula tex="\mathrm{BinRech}_E" /> :</strong></p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>(Base)</strong> <MathFormula tex="\triangle \in \mathrm{BinRech}_E" /></li>
              <li>
                <strong>(Ind)</strong> si <MathFormula tex="a_1, a_2 \in \mathrm{BinRech}_E" />, <MathFormula tex="e \in E" />,{' '}
                <MathFormula tex="(a_1 = \triangle \lor e \ge_E \max(\mathrm{elements}(a_1)))" /> et{' '}
                <MathFormula tex="(a_2 = \triangle \lor e \le_E \min(\mathrm{elements}(a_2)))" />, alors{' '}
                <MathFormula tex="\mathrm{node}(a_1, e, a_2) \in \mathrm{BinRech}_E" />.
              </li>
            </ul>
            <p><strong>4. Fonction <code>plusPetitElement</code> (complexité <MathFormula tex="O(\text{hauteur})" />) :</strong></p>
            <MathFormula
              block
              tex="\mathrm{plusPetitElement} : \mathrm{BinRech}_E \to E \cup \{\diamond\}, \qquad \mathrm{ppe}(a) = \begin{cases} \diamond & \text{si } a = \triangle \\ e & \text{si } a = \mathrm{node}(\triangle, e, a_2) \\ \mathrm{ppe}(a_1) & \text{si } a = \mathrm{node}(a_1, e, a_2) \text{ et } a_1 \neq \triangle \end{cases}"
            />
          </div>
        ),
      },
      {
        title: '5. Preuve de correction par induction structurelle sur BinRech_E',
        body: (
          <div className="space-y-2">
            <p>
              On prouve <MathFormula tex="P(a)" /> : « soit <MathFormula tex="\mathrm{ppe}(a) = \min(\mathrm{elements}(a))" />,
              soit <MathFormula tex="\mathrm{elements}(a) = \emptyset" /> et <MathFormula tex="\mathrm{ppe}(a) = \diamond" /> ».
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Cas de base (<MathFormula tex="a = \triangle" />) :</strong> par définition{' '}
                <MathFormula tex="\mathrm{elements}(\triangle) = \emptyset" /> et <MathFormula tex="\mathrm{ppe}(\triangle) = \diamond" />.
                Donc <MathFormula tex="P(\triangle)" /> est vraie.
              </li>
              <li>
                <strong>Cas inductif (<MathFormula tex="a = \mathrm{node}(a_1, e, a_2) \in \mathrm{BinRech}_E" />) :</strong>{' '}
                par HI sur <MathFormula tex="a_1" />, soit <MathFormula tex="\mathrm{elements}(a_1) = \emptyset" /> (i.e.{' '}
                <MathFormula tex="a_1 = \triangle" />), soit <MathFormula tex="\mathrm{ppe}(a_1) = \min(\mathrm{elements}(a_1))" />.
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>
                    <strong>Sous-cas 1 (<MathFormula tex="a_1 = \triangle" />) :</strong> alors{' '}
                    <MathFormula tex="\mathrm{elements}(a) = \{e\} \cup \mathrm{elements}(a_2)" />. Par la définition d’ABR,
                    si <MathFormula tex="a_2 \neq \triangle" /> alors <MathFormula tex="e \le_E \min(\mathrm{elements}(a_2))" />.
                    Dans tous les cas, <MathFormula tex="\min(\mathrm{elements}(a)) = e = \mathrm{ppe}(a)" />.
                  </li>
                  <li>
                    <strong>Sous-cas 2 (<MathFormula tex="a_1 \neq \triangle" />) :</strong> alors{' '}
                    <MathFormula tex="\mathrm{elements}(a_1) \neq \emptyset" />, donc par HI{' '}
                    <MathFormula tex="\mathrm{ppe}(a_1) = \min(\mathrm{elements}(a_1)) = m_1" />. Par la propriété d’ABR :
                    <MathFormula block tex="m_1 = \min(\mathrm{el}(a_1)) \le_E \max(\mathrm{el}(a_1)) \le_E e \le_E \min(\mathrm{el}(a_2))\;\;(\text{si } a_2\neq\triangle)" />
                    Donc <MathFormula tex="m_1" /> minore tout <MathFormula tex="\mathrm{elements}(a) = \{e\} \cup \mathrm{el}(a_1) \cup \mathrm{el}(a_2)" />{' '}
                    et lui appartient : <MathFormula tex="\mathrm{ppe}(a) = \mathrm{ppe}(a_1) = m_1 = \min(\mathrm{elements}(a))" /> !
                  </li>
                </ul>
              </li>
            </ul>
            <ResultBanner>
              Par induction structurelle sur BinRech_E, plusPetitElement est totalement correcte et s’exécute en O(hauteur).
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
];
