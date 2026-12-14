import { MathFormula } from '../../../components/MathText';
import { ExTable, ResultBanner } from '../../exercises/exPrimitives';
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
