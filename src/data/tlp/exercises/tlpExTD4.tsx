import { MathFormula } from '../../../components/MathText';
import { ExTable, ResultBanner } from '../../exercises/exPrimitives';
import { NewmanCounterexampleSvg } from '../../../components/tlp/TlpVisuals';
import { TlpWorkedExercise } from './tlpExTypes';

export const TLP_EX_TD4: TlpWorkedExercise[] = [
  /* ===================== EX 4.1 ===================== */
  {
    id: 'tex-4-1',
    group: 'td4',
    moduleId: 't4',
    ref: 'TD 4 · Ex 4.1',
    title: 'Terminaison par mesure & contre-exemple à la confluence locale',
    prompt: (
      <div className="space-y-1.5">
        <p>
          Sur <MathFormula tex="\{a, b\}^*" />, on considère <MathFormula tex="E = \{ ab \hookrightarrow aa,\; bba \hookrightarrow bb \}" />.
        </p>
        <ol className="list-decimal pl-5 space-y-0.5">
          <li>Trouver une fonction de mesure prouvant la terminaison de <MathFormula tex="E" />.</li>
          <li>Montrer que <MathFormula tex="E" /> n’est pas localement confluent.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Construction et preuve de la fonction de mesure h(u) = |u| + |u|_b',
        body: (
          <div className="space-y-2">
            <p>
              La longueur <MathFormula tex="|u|" /> seule échoue sur <MathFormula tex="ab \hookrightarrow aa" /> (2 → 2), et{' '}
              <MathFormula tex="|u|_b" /> seul échoue sur <MathFormula tex="bba \hookrightarrow bb" /> (2 → 2). On combine les
              deux : <MathFormula tex="h(u) = |u| + |u|_b = |u|_a + 2|u|_b" /> (poids <MathFormula tex="w(a)=1, w(b)=2" />).
            </p>
            <p>
              Soient <MathFormula tex="w, w' \in \{a, b\}^*" /> tels que <MathFormula tex="w \to_E w'" />. Il existe{' '}
              <MathFormula tex="x, z \in \{a, b\}^*" /> tels que :
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
              <li>
                <strong>Cas 1 (<MathFormula tex="ab \hookrightarrow aa" />) :</strong> <MathFormula tex="w = xabz" /> et{' '}
                <MathFormula tex="w' = xaaz" />. Alors <MathFormula tex="h(w) = h(x) + 3 + h(z)" /> et{' '}
                <MathFormula tex="h(w') = h(x) + 2 + h(z)" />, donc <strong><MathFormula tex="h(w) > h(w')" /></strong> (décroît de 1).
              </li>
              <li>
                <strong>Cas 2 (<MathFormula tex="bba \hookrightarrow bb" />) :</strong> <MathFormula tex="w = xbbaz" /> et{' '}
                <MathFormula tex="w' = xbbz" />. Alors <MathFormula tex="h(w) = h(x) + 5 + h(z)" /> et{' '}
                <MathFormula tex="h(w') = h(x) + 4 + h(z)" />, donc <strong><MathFormula tex="h(w) > h(w')" /></strong> (décroît de 1).
              </li>
            </ul>
            <ResultBanner>
              h(w) &gt; h(w’) dans tous les cas à valeurs dans ℕ (bien-fondé) ⇒ E termine !
            </ResultBanner>
          </div>
        ),
      },
      {
        title: '2. Contre-exemple à la confluence locale via la paire critique bbab',
        body: (
          <div className="space-y-2">
            <p>
              Les deux membres gauches <MathFormula tex="bba" /> et <MathFormula tex="ab" /> se chevauchent sur la lettre{' '}
              <MathFormula tex="a" /> dans le mot <strong><MathFormula tex="bbab" /></strong> :
            </p>
            <MathFormula block tex="bb\underline{ab} \to_E bbaa \to_E bba \to_E bb \text{ (FN)} \qquad\text{et}\qquad \underline{bba}b \to_E bbb \text{ (FN)}" />
            <p>
              Or <MathFormula tex="bb" /> et <MathFormula tex="bbb" /> sont tous deux irréductibles (aucun facteur{' '}
              <MathFormula tex="ab" /> ni <MathFormula tex="bba" />) et distincts (<MathFormula tex="bb \neq bbb" />) :
              les deux branches ne peuvent donc jamais se rejoindre !
            </p>
            <ResultBanner>E n’est PAS localement confluent (donc pas confluent non plus).</ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 4.2 ===================== */
  {
    id: 'tex-4-2',
    group: 'td4',
    moduleId: 't4',
    ref: 'TD 4 · Ex 4.2',
    title: 'Théorème du morphisme de monoïde compatible',
    prompt: (
      <p>
        Soit <MathFormula tex="E" /> un système de réécriture de mots sur <MathFormula tex="\Sigma" />, et{' '}
        <MathFormula tex="h : \Sigma^* \to \mathbb{N}" /> tel que (1) <MathFormula tex="\forall u, v \in \Sigma^*,\; h(uv) = h(u) + h(v)" />{' '}
        (morphisme de monoïde) et (2) <MathFormula tex="\forall (u \hookrightarrow v) \in E,\; h(u) > h(v)" /> (compatible avec{' '}
        <MathFormula tex="E" />). Montrer que <MathFormula tex="h" /> est une fonction de mesure prouvant la terminaison de <MathFormula tex="E" />.
      </p>
    ),
    steps: [
      {
        title: 'Démonstration générale pour une étape quelconque w →_E w’',
        body: (
          <div className="space-y-2">
            <p>
              Soient <MathFormula tex="w, w' \in \Sigma^*" /> tels que <MathFormula tex="w \to_E w'" />. Par définition de la
              réécriture de mots, il existe une règle <MathFormula tex="(u \hookrightarrow v) \in E" /> et deux mots de contexte{' '}
              <MathFormula tex="x, z \in \Sigma^*" /> tels que <MathFormula tex="w = xuz" /> et <MathFormula tex="w' = xvz" />.
            </p>
            <p>En appliquant deux fois la propriété de morphisme de monoïde <MathFormula tex="h(pq) = h(p) + h(q)" /> :</p>
            <MathFormula block tex="h(w) = h(x) + h(u) + h(z) \qquad\text{et}\qquad h(w') = h(x) + h(v) + h(z)" />
            <p>En soustrayant les deux égalités, les contextes <MathFormula tex="h(x)" /> et <MathFormula tex="h(z)" /> s’annulent :</p>
            <MathFormula block tex="h(w) - h(w') = h(u) - h(v) > 0 \iff h(w) > h(w')" />
            <ResultBanner>
              h décroît strictement à chaque étape →_E dans (ℕ, &lt;) bien-fondé : h est donc une fonction de mesure et E termine !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 4.5 ===================== */
  {
    id: 'tex-4-5',
    group: 'td4',
    moduleId: 't4',
    ref: 'TD 4 · Ex 4.5',
    title: 'Contre-exemple à Newman sans terminaison (c ← a ⇄ b → d)',
    prompt: (
      <p>
        Sur <MathFormula tex="\{a, b, c, d\}" />, on considère la relation abstraite{' '}
        <MathFormula tex="a \to b,\; b \to a,\; a \to c,\; b \to d" />. Montrer que <MathFormula tex="\to" /> est{' '}
        <strong>localement confluente</strong> mais <strong>pas confluente</strong>.
      </p>
    ),
    steps: [
      {
        title: '1. Preuve que → est localement confluente (étude exhaustive des 4 éléments)',
        body: (
          <div className="space-y-3">
            <NewmanCounterexampleSvg />
            <p>
              Pour la confluence locale, il faut vérifier que pour toute divergence en <strong>1 pas</strong>{' '}
              (<MathFormula tex="M \to N_1" /> et <MathFormula tex="M \to N_2" />), il existe <MathFormula tex="P" /> tel que{' '}
              <MathFormula tex="N_1 \to^* P" /> et <MathFormula tex="N_2 \to^* P" /> :
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
              <li>
                <strong>Pour <MathFormula tex="M = a" /> :</strong> seule divergence non triviale{' '}
                <MathFormula tex="a \to b" /> et <MathFormula tex="a \to c" />. On rejoint en <MathFormula tex="P = c" /> via{' '}
                <MathFormula tex="b \to a \to c" /> et <MathFormula tex="c \to^0 c" /> ✓
              </li>
              <li>
                <strong>Pour <MathFormula tex="M = b" /> :</strong> seule divergence non triviale{' '}
                <MathFormula tex="b \to a" /> et <MathFormula tex="b \to d" />. On rejoint en <MathFormula tex="P = d" /> via{' '}
                <MathFormula tex="a \to b \to d" /> et <MathFormula tex="d \to^0 d" /> ✓
              </li>
              <li>
                <strong>Pour <MathFormula tex="M = c" /> ou <MathFormula tex="M = d" /> :</strong> aucune flèche sortante (irréductibles) ✓
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: '2. Preuve que → n’est PAS confluente (divergence en plusieurs pas →*)',
        body: (
          <div className="space-y-2">
            <p>
              En partant de <MathFormula tex="M = a" />, on a deux dérivations <MathFormula tex="\to^*" /> :
            </p>
            <MathFormula block tex="a \to c \text{ (1 pas)} \qquad \text{et} \qquad a \to b \to d \text{ (2 pas)}" />
            <p>
              Or <MathFormula tex="c" /> et <MathFormula tex="d" /> sont des <strong>formes normales distinctes</strong> :
              il n’existe aucun <MathFormula tex="P" /> tel que <MathFormula tex="c \to^* P" /> et{' '}
              <MathFormula tex="d \to^* P" /> !
            </p>
            <ResultBanner>
              Localement confluente mais PAS confluente ! Cela ne contredit pas le Lemme de Newman car le système NE TERMINE PAS (boucle a → b → a → …).
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 4.6 ===================== */
  {
    id: 'tex-4-6',
    group: 'td4',
    moduleId: 't4',
    ref: 'TD 4 · Ex 4.6',
    title: 'Tri bulle sur {a, b, c} : ordre length-lex, Newman & formes normales',
    prompt: (
      <div className="space-y-1.5">
        <p>
          Sur <MathFormula tex="\{a, b, c\}^*" />, on considère d’abord <MathFormula tex="ba \hookrightarrow ab" />.
        </p>
        <ol className="list-decimal pl-5 space-y-0.5">
          <li>Montrer que le nombre d’occurrences de « ba » n’est PAS une fonction de mesure.</li>
          <li>Prouver la terminaison à l’aide de l’ordre length-lexicographique <MathFormula tex="\sqsubset" /> (admis bien-fondé).</li>
          <li>On ajoute <MathFormula tex="ca \hookrightarrow ac" /> et <MathFormula tex="cb \hookrightarrow bc" />. Prouver la terminaison, la confluence (Newman), et caractériser les formes normales.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Contre-exemple pour le compteur d’occurrences de « ba »',
        body: (
          <div className="space-y-1.5">
            <p>
              Considérons le mot <strong><MathFormula tex="bba" /></strong> :
            </p>
            <MathFormula block tex="b\underline{ba} \longrightarrow_E \underline{ba}b" />
            <p>
              Avant l’étape, <MathFormula tex="bba" /> contient <strong>1</strong> occurrence de « ba ». Après l’étape,{' '}
              <MathFormula tex="bab" /> contient ENCORE <strong>1</strong> occurrence de « ba » ! Le compteur ne décroît pas
              strictement ⇒ ce n’est pas une fonction de mesure.
            </p>
          </div>
        ),
      },
      {
        title: '2 & 3. Terminaison via l’ordre bien-fondé length-lexicographique ⊏',
        body: (
          <div className="space-y-2">
            <p>
              Rappel : <MathFormula tex="w \sqsubset w' \iff |w| < |w'| \lor (|w| = |w'| = n \land w <_{\text{lex}}^n w')" />{' '}
              (avec <MathFormula tex="a < b < c" />).
            </p>
            <p>
              Soit <MathFormula tex="u \to_E v" />. Il existe <MathFormula tex="w_1, w_2" /> tels que{' '}
              <MathFormula tex="u = w_1 y x w_2" /> et <MathFormula tex="v = w_1 x y w_2" /> avec{' '}
              <MathFormula tex="(y, x) \in \{(b,a), (c,a), (c,b)\}" />, donc <strong><MathFormula tex="x < y" /></strong>.
            </p>
            <p>
              Les mots <MathFormula tex="u" /> et <MathFormula tex="v" /> ont la <strong>même longueur <MathFormula tex="n" /></strong>,
              ont le même préfixe <MathFormula tex="w_1" />, et au rang <MathFormula tex="|w_1| + 1" /> la lettre de{' '}
              <MathFormula tex="v" /> (<MathFormula tex="x" />) est strictement inférieure à celle de <MathFormula tex="u" />{' '}
              (<MathFormula tex="y" />). Ainsi <strong><MathFormula tex="v <_{\text{lex}}^n u" /></strong>, soit{' '}
              <strong><MathFormula tex="v \sqsubset u" /></strong> ! Comme <MathFormula tex="\sqsubset" /> est bien-fondé,{' '}
              le système (avec 1 règle puis avec les 3 règles) <strong>termine</strong> !
            </p>
          </div>
        ),
      },
      {
        title: '4 & 5. Paire critique cba, Lemme de Newman & formes normales',
        body: (
          <div className="space-y-2">
            <p>
              <strong>Paires critiques :</strong> parmi les membres gauches <MathFormula tex="ba, ca, cb" />, seul{' '}
              <MathFormula tex="cb" /> se termine par la première lettre d’un autre membre gauche (<MathFormula tex="ba" />).
              Il y a donc une <strong>unique paire critique</strong> issue de <strong><MathFormula tex="cba" /></strong> :
            </p>
            <MathFormula block tex="c\underline{ba} \to_E \underline{ca}b \to_E a\underline{cb} \to_E abc \qquad\text{et}\qquad \underline{cb}a \to_E b\underline{ca} \to_E \underline{ba}c \to_E abc" />
            <p>
              Les deux branches se rejoignent en <MathFormula tex="abc" /> ⇒ le système est <strong>localement confluent</strong>.
              Comme il est aussi <strong>terminant</strong>, le <strong>Lemme de Newman</strong> implique qu’il est{' '}
              <strong>confluent</strong> (convergent) !
            </p>
            <ResultBanner>
              Formes normales : les mots sans facteur ba, ca ni cb, soit exactement les mots triés a^i b^j c^k (i, j, k ∈ ℕ).
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 4.7 ===================== */
  {
    id: 'tex-4-7',
    group: 'td4',
    moduleId: 't4',
    ref: 'TD 4 · Ex 4.7',
    title: 'Réécriture de termes : Addition & Multiplication de Peano',
    prompt: (
      <div className="space-y-1.5">
        <p>
          Sur la signature <MathFormula tex="\{\mathrm{zero}/0,\; \mathrm{succ}/1,\; \mathrm{add}/2\}" />, avec{' '}
          <MathFormula tex="\mathrm{add}(\mathrm{succ}(x), y) \hookrightarrow \mathrm{add}(x, \mathrm{succ}(y))" /> et{' '}
          <MathFormula tex="\mathrm{add}(\mathrm{zero}, x) \hookrightarrow x" /> :
        </p>
        <ol className="list-decimal pl-5 space-y-0.5">
          <li>Réduire <MathFormula tex="\mathrm{add}(2, 2)" /> jusqu’à sa forme normale.</li>
          <li>Introduire des règles de réécriture pour définir la multiplication <MathFormula tex="\mathrm{mul}/2" /> (et illustrer sur <MathFormula tex="\mathrm{mul}(2, 3)" />).</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Réduction pas à pas de add(2, 2)',
        body: (
          <div className="space-y-2">
            <p>
              Rappel : <MathFormula tex="2 = \mathrm{succ}(\mathrm{succ}(\mathrm{zero}))" />. À chaque application de la règle 1,
              un <code>succ</code> passe du 1er argument au 2e argument :
            </p>
            <MathFormula
              block
              tex="\begin{aligned} \mathrm{add}(\mathrm{succ}(\mathrm{succ}(\mathrm{zero})),\; 2) &\xrightarrow{\text{R1}} \mathrm{add}(\mathrm{succ}(\mathrm{zero}),\; \mathrm{succ}(2)) = \mathrm{add}(1, 3) \\ &\xrightarrow{\text{R1}} \mathrm{add}(\mathrm{zero},\; \mathrm{succ}(3)) = \mathrm{add}(0, 4) \\ &\xrightarrow{\text{R2}} 4 = \mathrm{succ}(\mathrm{succ}(\mathrm{succ}(\mathrm{succ}(\mathrm{zero})))) \end{aligned}"
            />
            <ResultBanner>add(2, 2) → add(1, 3) → add(0, 4) → 4 (en 3 étapes).</ResultBanner>
          </div>
        ),
      },
      {
        title: '2. Règles de réécriture pour la multiplication mul et trace sur mul(2, 3)',
        body: (
          <div className="space-y-2">
            <p>On traduit directement la définition récursive <MathFormula tex="0 \times y = 0" /> et <MathFormula tex="(x+1)\times y = y + (x\times y)" /> :</p>
            <MathFormula
              block
              tex="\begin{aligned} \text{(M1)}\quad \mathrm{mul}(\mathrm{zero}, y) &\hookrightarrow \mathrm{zero} \\ \text{(M2)}\quad \mathrm{mul}(\mathrm{succ}(x), y) &\hookrightarrow \mathrm{add}(y, \mathrm{mul}(x, y)) \end{aligned}"
            />
            <p className="text-xs sm:text-sm"><strong>Vérification sur <MathFormula tex="\mathrm{mul}(2, 3)" /> :</strong></p>
            <MathFormula
              block
              tex="\mathrm{mul}(2, 3) \xrightarrow{\text{M2}} \mathrm{add}(3, \mathrm{mul}(1, 3)) \xrightarrow{\text{M2}} \mathrm{add}(3, \mathrm{add}(3, \mathrm{mul}(0, 3))) \xrightarrow{\text{M1}} \mathrm{add}(3, \mathrm{add}(3, 0)) \to^* \mathrm{add}(3, 3) \to^* 6"
            />
            <ResultBanner>
              Les deux règles (M1) et (M2) + (R1, R2) calculent exactement le produit entier en terminant (le 1er argument de mul décroît strictement jusqu’à zero).
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 4.8 ===================== */
  {
    id: 'tex-4-8',
    group: 'td4',
    moduleId: 't4',
    ref: 'TD 4 · Ex 4.8',
    title: 'Système de réécriture pour la dérivée formelle de polynômes',
    prompt: (
      <ol className="list-decimal pl-5 space-y-0.5">
        <li>Écrire le système de réécriture permettant de calculer la dérivée par rapport à <MathFormula tex="X" /> d’un polynôme à coefficients entiers naturels.</li>
        <li>Montrer les étapes complètes de réduction pour <MathFormula tex="3X^2 + X + 7" />, <MathFormula tex="5X^2 + 3X + 4" /> et leur somme.</li>
      </ol>
    ),
    steps: [
      {
        title: '1. Les 4 règles de dérivation formelle (orientation vers la terminaison)',
        body: (
          <div className="space-y-2">
            <MathFormula
              block
              tex="\begin{aligned} \text{(D1)}\quad \mathrm{deriv}(n) &\hookrightarrow 0 \qquad (n \in \mathbb{N}) \\ \text{(D2)}\quad \mathrm{deriv}(m \cdot X^n) &\hookrightarrow m \cdot n \cdot X^{n-1} \qquad (n \ge 1,\; \text{avec } X^0 = 1) \\ \text{(D3)}\quad \mathrm{deriv}(P_1 + P_2) &\hookrightarrow \mathrm{deriv}(P_1) + \mathrm{deriv}(P_2) \\ \text{(D4)}\quad \mathrm{deriv}(P_1 * P_2) &\hookrightarrow \mathrm{deriv}(P_1)*P_2 + \mathrm{deriv}(P_2)*P_1 \end{aligned}"
            />
            <p className="text-xs text-slate-500">
              Orientation : chaque règle fait descendre <code>deriv</code> dans des sous-polynômes de taille strictement plus
              petite jusqu’aux feuilles (D1) et (D2), assurant la terminaison.
            </p>
          </div>
        ),
      },
      {
        title: '2. Réductions complètes des deux polynômes et de leur somme',
        body: (
          <div className="space-y-3">
            <div>
              <p className="font-bold text-xs sm:text-sm">a) Dérivée de <MathFormula tex="P = 3X^2 + X + 7" /> :</p>
              <MathFormula
                block
                tex="\begin{aligned} \mathrm{deriv}(3X^2 + X + 7) &\xrightarrow{\text{D3}\times 2} \mathrm{deriv}(3X^2) + \mathrm{deriv}(1\cdot X^1) + \mathrm{deriv}(7) \\ &\xrightarrow{\text{D2, D2, D1}} (3\cdot 2\cdot X^1) + (1\cdot 1\cdot X^0) + 0 = 6X + 1 \end{aligned}"
              />
            </div>
            <div>
              <p className="font-bold text-xs sm:text-sm">b) Dérivée de <MathFormula tex="Q = 5X^2 + 3X + 4" /> :</p>
              <MathFormula
                block
                tex="\begin{aligned} \mathrm{deriv}(5X^2 + 3X + 4) &\xrightarrow{\text{D3}\times 2} \mathrm{deriv}(5X^2) + \mathrm{deriv}(3X^1) + \mathrm{deriv}(4) \\ &\xrightarrow{\text{D2, D2, D1}} (5\cdot 2\cdot X^1) + (3\cdot 1\cdot X^0) + 0 = 10X + 3 \end{aligned}"
              />
            </div>
            <div>
              <p className="font-bold text-xs sm:text-sm">c) Dérivée de la somme <MathFormula tex="P + Q" /> :</p>
              <MathFormula
                block
                tex="\mathrm{deriv}(P + Q) \xrightarrow{\text{D3}} \mathrm{deriv}(P) + \mathrm{deriv}(Q) \to^* (6X + 1) + (10X + 3) = 16X + 4"
              />
              <p className="text-xs text-slate-500">
                (Et si l’on réduit d’abord <MathFormula tex="P+Q = 8X^2 + 4X + 11" />, on obtient aussi{' '}
                <MathFormula tex="8\cdot 2 X + 4 + 0 = 16X + 4" /> : cohérence parfaite !)
              </p>
            </div>
            <ResultBanner>deriv(P) = 6X + 1, deriv(Q) = 10X + 3, deriv(P + Q) = 16X + 4.</ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 4.9 ===================== */
  {
    id: 'tex-4-9',
    group: 'td4',
    moduleId: 't4',
    ref: 'TD 4 · Ex 4.9',
    title: 'Complétion, terminaison, Newman & décision de ↔* (ca→aa, bc→bb, ba→aa)',
    prompt: (
      <div className="space-y-1.5">
        <p>
          Sur <MathFormula tex="\{a, b, c\}^*" />, on considère <MathFormula tex="E = \{ ca \to aa,\; bc \to bb \}" />.
        </p>
        <ol className="list-decimal pl-5 space-y-0.5">
          <li>Réécrire <MathFormula tex="ccca" /> jusqu’à une forme normale.</li>
          <li>Montrer que <MathFormula tex="E" /> n’est pas confluent.</li>
          <li>On ajoute <MathFormula tex="ba \to aa" />. Montrer que le nouveau système <MathFormula tex="E'" /> est localement confluent, puis terminant.</li>
          <li>A-t-on <MathFormula tex="bccba \leftrightarrow^* aabca" /> ? Et <MathFormula tex="bccba \leftrightarrow^* aabcb" /> ?</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1 & 2. Réduction de ccca et non-confluence initiale (paire critique bca)',
        body: (
          <div className="space-y-2">
            <p><strong>1. Réduction de <MathFormula tex="ccca" /> :</strong></p>
            <MathFormula block tex="cc\underline{ca} \to c\underline{ca}a \to \underline{ca}aa \to aaaa \quad\text{(FN)}" />
            <p><strong>2. Non-confluence de <MathFormula tex="E" /> :</strong> <MathFormula tex="bc" /> et <MathFormula tex="ca" /> se chevauchent sur <MathFormula tex="c" /> dans <strong><MathFormula tex="bca" /></strong> :</p>
            <MathFormula block tex="\underline{bc}a \to bba \text{ (FN)} \qquad\text{et}\qquad b\underline{ca} \to baa \text{ (FN)}" />
            <p>Les deux formes normales <MathFormula tex="bba" /> et <MathFormula tex="baa" /> sont distinctes ⇒ non confluent !</p>
          </div>
        ),
      },
      {
        title: '3 & 4. Après ajout de ba → aa : confluence locale + terminaison',
        body: (
          <div className="space-y-2">
            <p>
              <strong>Confluence locale :</strong> les 3 membres gauches sont <MathFormula tex="ca, bc, ba" />. Aucun membre gauche
              ne commence par <MathFormula tex="a" /> (donc <MathFormula tex="ca" /> et <MathFormula tex="ba" /> ne peuvent être
              chevauchés à droite) et seul <MathFormula tex="ca" /> commence par <MathFormula tex="c" />. Donc{' '}
              <strong><MathFormula tex="bca" /> reste l’UNIQUE paire critique</strong>, et elle devient joignable grâce à{' '}
              <MathFormula tex="ba \to aa" /> :
            </p>
            <MathFormula block tex="bca \to b\underline{ba} \to \underline{ba}a \to aaa \qquad\text{et}\qquad bca \to \underline{ba}a \to aaa \;\checkmark" />
            <p>
              <strong>Terminaison :</strong> on choisit le morphisme de monoïde{' '}
              <strong><MathFormula tex="h(u) = |u|_b + 2|u|_c" /></strong> (poids <MathFormula tex="w(a)=0, w(b)=1, w(c)=2" />) :
            </p>
            <ExTable
              headers={['Règle l → r', 'h(l)', 'h(r)', 'Décroissance stricte']}
              rows={[
                ['ca → aa', '2 + 0 = 2', '0 + 0 = 0', '2 > 0 ✓'],
                ['bc → bb', '1 + 2 = 3', '1 + 1 = 2', '3 > 2 ✓'],
                ['ba → aa', '1 + 0 = 1', '0 + 0 = 0', '1 > 0 ✓'],
              ]}
              monoCols={[0, 1, 2, 3]}
              centerCols={[1, 2, 3]}
            />
            <p>Par le théorème du morphisme compatible (Ex 4.2), <MathFormula tex="E'" /> termine !</p>
          </div>
        ),
      },
      {
        title: '5. Décision de ↔* via Newman et calcul des formes normales',
        body: (
          <div className="space-y-2">
            <p>
              <MathFormula tex="E'" /> est terminant et localement confluent ⇒ par le <strong>Lemme de Newman</strong>, il est{' '}
              <strong>confluent (convergent)</strong> ! Donc <MathFormula tex="u \leftrightarrow^* v \iff \mathrm{NF}(u) = \mathrm{NF}(v)" />.
            </p>
            <ul className="list-disc pl-5 font-mono text-xs sm:text-sm space-y-1">
              <li>bccba → bccaa → bcaaa → baaaa → aaaaa  ⇒  NF(bccba) = aaaaa</li>
              <li>aabca → aabaa → aaaaa  ⇒  NF(aabca) = aaaaa</li>
              <li>aabcb → aabbb (plus aucun ca, bc, ba !)  ⇒  NF(aabcb) = aabbb</li>
            </ul>
            <ResultBanner>
              bccba ↔* aabca est VRAI (même FN = aaaaa), mais bccba ↔* aabcb est FAUX (aaaaa ≠ aabbb) !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
];
