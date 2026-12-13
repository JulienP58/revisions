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
import { ConfluenceDiamondsSvg, NewmanCounterexampleSvg } from '../TlpVisuals';

export const TlpSheet4: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 1. Notions & Formes normales */}
    <section className="space-y-4">
      <SectionHeading
        id="t4-notions"
        num="01"
        title="Systèmes de Réécriture, Clôtures & Formes Normales"
        subtitle="Syntaxe des règles u ↪ v, relations →_E, →*_E, ↔*_E et irréductibilité."
      />

      <SheetTable
        headers={['Notation', 'Signification', 'Rôle à l’examen']}
        rows={[
          [
            <MathFormula key="1" tex="w \to_E w'" />,
            'Une étape de réécriture : w = xuz et w’ = xvz avec (u ↪ v) ∈ E',
            'Remplacement dans un contexte (x, z) quelconque.',
          ],
          [
            <MathFormula key="2" tex="w \to_E^* w'" />,
            'Clôture réflexive et transitive (0, 1 ou plusieurs étapes →_E)',
            'Sert à définir confluence et formes normales.',
          ],
          [
            <MathFormula key="3" tex="w \leftrightarrow_E^* w'" />,
            'Clôture réflexive, symétrique et transitive (équivalence)',
            'Dans un système CONVERGENT : u ↔* v ⇔ NF(u) = NF(v) !',
          ],
          [
            <strong key="4">Forme normale (FN)</strong>,
            <MathFormula key="4f" tex="\neg\exists v,\; u \to_E v" />,
            'Mot/terme irréductible (aucun membre gauche de règle n’y apparaît).',
          ],
        ]}
      />
    </section>

    {/* 2. Terminaison : Mesures, Morphismes & Ordre Length-Lex */}
    <section className="space-y-4">
      <SectionHeading
        id="t4-terminaison"
        num="02"
        title="Prouver la Terminaison : Mesures, Morphismes & Ordre Length-Lex"
        subtitle="Les deux grandes armes du TD 4 pour prouver l’absence de chaîne infinie."
      />

      <div className="grid gap-3 md:grid-cols-2">
        <FormulaCard
          title="Arme n°1 : Morphisme de monoïde compatible (Ex 4.2)"
          tex="h(uv) = h(u) + h(v) \;\land\; \forall(l\hookrightarrow r)\in E,\; h(l) > h(r) \implies E \text{ termine}"
          cloze={cloze}
          accent="text-amber-600 dark:text-amber-400"
          note="On choisit un poids entier w(a), w(b), w(c) ∈ ℕ pour chaque lettre et on vérifie h(l) > h(r) sur chaque règle !"
        />
        <FormulaCard
          title="Arme n°2 : Ordre length-lexicographique ⊏ (Ex 4.6)"
          tex="w \sqsubset w' \iff |w| < |w'| \;\lor\; (|w| = |w'| = n \;\land\; w <_{\text{lex}}^n w')"
          cloze={cloze}
          accent="text-teal-600 dark:text-teal-400"
          note="Bien-fondé ! Indispensable quand une règle permute des lettres (ex. ba ↪ ab) où tout morphisme additif échoue car h(ba) = h(ab) !"
        />
      </div>

      <Callout type="tip" title="Quand utiliser un morphisme vs l’ordre length-lex ?">
        <p>
          <strong>Règle d’or :</strong> si les règles <strong>changent le nombre ou le type de lettres</strong>{' '}
          (ex. <MathFormula tex="ab\to aa" />, <MathFormula tex="bc\to bb" />), cherche un morphisme additif{' '}
          <MathFormula tex="h(u) = \alpha|u|_a + \beta|u|_b + \gamma|u|_c" /> en résolvant les inégalités{' '}
          <MathFormula tex="h(l) > h(r)" />. Si une règle <strong>permute simplement des lettres</strong>{' '}
          (comme <MathFormula tex="ba \hookrightarrow ab" />), tout morphisme additif donne{' '}
          <MathFormula tex="h(ba) = h(ab)" /> : utilise alors l’ordre <strong>length-lexicographique</strong>{' '}
          (ou le nombre d’inversions) !
        </p>
      </Callout>

      <WorkedExample
        title="Trouver la bonne mesure sur deux systèmes du TD 4 (Ex 4.1 & Ex 4.9)"
        prompt={
          <p>
            Trouver un morphisme compatible <MathFormula tex="h : \Sigma^* \to \mathbb{N}" /> pour (1){' '}
            <MathFormula tex="E_1 = \{ab \hookrightarrow aa,\; bba \hookrightarrow bb\}" /> et (2){' '}
            <MathFormula tex="E_2 = \{ca \to aa,\; bc \to bb,\; ba \to aa\}" />.
          </p>
        }
      >
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Pour <MathFormula tex="E_1" /> :</strong> on pose <MathFormula tex="h(u) = w_a|u|_a + w_b|u|_b" />.
            <MathFormula tex="h(ab) > h(aa) \iff w_b > w_a" /> ;{' '}
            <MathFormula tex="h(bba) > h(bb) \iff w_a > 0" />. On choisit donc{' '}
            <MathFormula tex="w_a = 1, w_b = 2" />, c’est-à-dire{' '}
            <strong><MathFormula tex="h(u) = |u|_a + 2|u|_b = |u| + |u|_b" /></strong> !
          </li>
          <li>
            <strong>Pour <MathFormula tex="E_2" /> :</strong>{' '}
            <MathFormula tex="ca \to aa \implies w_c > w_a" />,{' '}
            <MathFormula tex="bc \to bb \implies w_c > w_b" />,{' '}
            <MathFormula tex="ba \to aa \implies w_b > w_a" />. D’où{' '}
            <MathFormula tex="w_c > w_b > w_a \ge 0" /> : on choisit <MathFormula tex="w_a = 0, w_b = 1, w_c = 2" />,
            soit <strong><MathFormula tex="h(u) = |u|_b + 2|u|_c" /></strong> !
          </li>
        </ul>
      </WorkedExample>
    </section>

    {/* 3. Confluence, Paires critiques & Lemme de Newman */}
    <section className="space-y-4">
      <SectionHeading
        id="t4-newman"
        num="03"
        title="Confluence Locale, Paires Critiques & Lemme de Newman"
        subtitle="Le théorème central du cours — et son contre-exemple incontournable (Ex 4.5)."
      />

      <ConfluenceDiamondsSvg />

      <FormulaCard
        title="Lemme de Newman & Propriété de Church-Rosser"
        tex="\underbrace{\text{Terminant}}_{\exists\text{ FN}} \;\land\; \underbrace{\text{Localement confluent}}_{\text{toutes paires critiques joignables}} \;\xRightarrow{\text{Newman}}\; \underbrace{\text{Confluent (Convergent)}}_{\exists!\text{ FN} \;\land\; (u\leftrightarrow^* v \iff \mathrm{NF}(u)=\mathrm{NF}(v))}"
        cloze={cloze}
        accent="text-emerald-600 dark:text-emerald-400"
        note={
          <span>
            Retiens les rôles séparés : <Cloze active={cloze}><strong>Terminaison</strong></Cloze> ⇒ existence d’une FN ;{' '}
            <Cloze active={cloze}><strong>Confluence</strong></Cloze> ⇒ unicité de la FN.
          </span>
        }
      />

      <NewmanCounterexampleSvg />

      <Callout type="exam" title="Méthode d’examen : trouver toutes les paires critiques d’un système de mots">
        <p>
          Pour vérifier la confluence locale d’un système de réécriture de mots <MathFormula tex="E" />, on examine
          tous les <strong>chevauchements</strong> possibles entre deux membres gauches{' '}
          <MathFormula tex="l_1, l_2" /> (un suffixe non vide de <MathFormula tex="l_1" /> égal à un préfixe de{' '}
          <MathFormula tex="l_2" />, ou <MathFormula tex="l_1" /> facteur interne de <MathFormula tex="l_2" />) :
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>Ex 4.1 (<MathFormula tex="ab, bba" />) :</strong> <MathFormula tex="bba" /> finit par{' '}
            <MathFormula tex="a" /> et <MathFormula tex="ab" /> commence par <MathFormula tex="a" /> ⇒ mot critique{' '}
            <strong><MathFormula tex="bbab" /></strong> → <MathFormula tex="bb \neq bbb" /> (NON joignable !).
          </li>
          <li>
            <strong>Ex 4.6 (<MathFormula tex="ba, ca, cb" />) :</strong> seul <MathFormula tex="cb" /> finit par la
            première lettre de <MathFormula tex="ba" /> ⇒ unique mot critique{' '}
            <strong><MathFormula tex="cba" /></strong> → <MathFormula tex="cab \to^* abc" /> et{' '}
            <MathFormula tex="bca \to^* abc" /> (joignable !).
          </li>
          <li>
            <strong>Ex 4.9 (<MathFormula tex="ca, bc, ba" />) :</strong> seul <MathFormula tex="bc" /> chevauche{' '}
            <MathFormula tex="ca" /> sur <MathFormula tex="c" /> ⇒ unique mot critique{' '}
            <strong><MathFormula tex="bca" /></strong> → <MathFormula tex="bba \to baa \to aaa" /> et{' '}
            <MathFormula tex="baa \to aaa" /> (joignable !).
          </li>
        </ul>
      </Callout>
    </section>

    {/* 4. Réécriture de termes : Peano & Dérivée */}
    <section className="space-y-4">
      <SectionHeading
        id="t4-termes"
        num="04"
        title="Réécriture de Termes : Entiers de Peano & Dérivée Formelle"
        subtitle="Coder des calculs symboliques par règles orientées (Ex 4.7 & Ex 4.8)."
      />

      <div className="grid gap-3 md:grid-cols-2">
        <FormulaCard
          title="Arithmétique de Peano (Ex 4.7)"
          tex="\begin{aligned} \mathrm{add}(\mathrm{succ}(x), y) &\hookrightarrow \mathrm{add}(x, \mathrm{succ}(y)) \\ \mathrm{add}(\mathrm{zero}, x) &\hookrightarrow x \\ \mathrm{mul}(\mathrm{zero}, y) &\hookrightarrow \mathrm{zero} \\ \mathrm{mul}(\mathrm{succ}(x), y) &\hookrightarrow \mathrm{add}(y, \mathrm{mul}(x, y)) \end{aligned}"
          cloze={cloze}
          accent="text-teal-600 dark:text-teal-400"
          note="Notation : n abrège succ(…succ(zero)…). add(2, 2) → add(1, 3) → add(0, 4) → 4."
        />
        <FormulaCard
          title="Dérivée formelle de polynômes (Ex 4.8)"
          tex="\begin{aligned} \mathrm{deriv}(n) &\hookrightarrow 0 \\ \mathrm{deriv}(m\cdot X^n) &\hookrightarrow m\cdot n \cdot X^{n-1} \\ \mathrm{deriv}(P_1 + P_2) &\hookrightarrow \mathrm{deriv}(P_1) + \mathrm{deriv}(P_2) \\ \mathrm{deriv}(P_1 * P_2) &\hookrightarrow \mathrm{deriv}(P_1)*P_2 + \mathrm{deriv}(P_2)*P_1 \end{aligned}"
          cloze={cloze}
          accent="text-amber-600 dark:text-amber-400"
          note="L’orientation fait descendre le symbole deriv vers les sous-termes jusqu’aux cas de base (monômes & constantes) ⇒ terminaison assurée !"
        />
      </div>

      <MiniExercise
        title="Décider l’équivalence dans un système convergent (Ex 4.9)"
        prompt={
          <p>
            Dans <MathFormula tex="E' = \{ca \to aa,\; bc \to bb,\; ba \to aa\}" /> (convergent), a-t-on{' '}
            <MathFormula tex="cbca \leftrightarrow^* aaba" /> ? Et <MathFormula tex="cbcb \leftrightarrow^* aaba" /> ?
          </p>
        }
        solution={
          <div className="space-y-1.5">
            <p>
              Comme <MathFormula tex="E'" /> est convergent (terminant par <MathFormula tex="|u|_b+2|u|_c" /> et
              confluent par Newman), on compare simplement les formes normales uniques :
            </p>
            <ul className="list-disc pl-5 font-mono text-xs space-y-1">
              <li>cbca → cbaa → caaa → aaaa (NF = aaaa)</li>
              <li>aaba → aaaa (NF = aaaa) ⇒ cbca ↔* aaba est VRAI !</li>
              <li>cbcb → cbbb (FN, plus de ca/bc/ba !) ≠ aaaa ⇒ cbcb ↔* aaba est FAUX !</li>
            </ul>
          </div>
        }
      />
    </section>
  </div>
);
