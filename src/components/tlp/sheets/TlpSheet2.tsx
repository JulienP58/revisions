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

export const TlpSheet2: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 1. Définitions inductives & Règles d'inférence */}
    <section className="space-y-4">
      <SectionHeading
        id="t2-inductive"
        num="01"
        title="Définitions Inductives, Règles d’Inférence & Arbres de Dérivation"
        subtitle="Construire un ensemble E à partir d’éléments de base et de règles de fermeture."
      />

      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        Une <strong>définition inductive</strong> d’un ensemble <MathFormula tex="E \subseteq U" /> précise :
        des <strong>clauses de base (axiomes)</strong> qui placent des éléments initiaux dans{' '}
        <MathFormula tex="E" />, des <strong>clauses d’induction</strong> qui génèrent de nouveaux éléments à
        partir d’éléments déjà dans <MathFormula tex="E" />, et la <strong>clause extrémale</strong> implicite :{' '}
        <em>rien d’autre n’appartient à E</em> (c’est le <strong>plus petit</strong> ensemble stable par ces règles).
      </p>

      <div className="grid gap-3 md:grid-cols-2">
        <FormulaCard
          title="Règles d’inférence (Ex 2.2)"
          tex="\frac{}{(0,0) \in E} \qquad \frac{(x,y) \in E}{(x+2, y) \in E} \qquad \frac{(x,y) \in E}{(x, y+3) \in E}"
          cloze={cloze}
          accent="text-emerald-600 dark:text-emerald-400"
          note="Au-dessus de la barre : les prémisses. En dessous : la conclusion. Barre vide au-dessus = axiome (cas de base)."
        />
        <FormulaCard
          title="Deux arbres de dérivation distincts pour (2, 3) ∈ E"
          tex="\dfrac{\dfrac{\dfrac{}{(0,0)\in E}}{(0,3)\in E}}{(2,3)\in E} \qquad\text{et}\qquad \dfrac{\dfrac{\dfrac{}{(0,0)\in E}}{(2,0)\in E}}{(2,3)\in E}"
          cloze={cloze}
          accent="text-teal-600 dark:text-teal-400"
          note="Un même élément peut admettre PLUSIEURS arbres de dérivation ! Les feuilles de l’arbre sont toujours des axiomes."
        />
      </div>
    </section>

    {/* 2. Opérateur F & Théorème de Kleene */}
    <section className="space-y-4">
      <SectionHeading
        id="t2-kleene"
        num="02"
        title="Opérateur F & Théorème de Point Fixe de Kleene"
        subtitle="Passer mécaniquement d’une définition inductive à une formule explicite de E."
      />

      <FormulaCard
        title="Théorème de Kleene sur le treillis complet (P(U), ⊆)"
        tex="F : \mathcal{P}(U) \to \mathcal{P}(U) \text{ continu} \implies E = \mu F = \bigcup_{n \in \mathbb{N}} F^n(\emptyset)"
        cloze={cloze}
        accent="text-emerald-600 dark:text-emerald-400"
        note={
          <span>
            Avec <MathFormula tex="F^0(\emptyset) = \emptyset" />,{' '}
            <MathFormula tex="F^1(\emptyset) = F(\emptyset) = \text{Base}" />,{' '}
            <MathFormula tex="F^2(\emptyset) = F(F(\emptyset))" />, etc. La suite{' '}
            <MathFormula tex="F^0(\emptyset) \subseteq F^1(\emptyset) \subseteq F^2(\emptyset) \subseteq \dots" /> est
            croissante !
          </span>
        }
      />

      <Callout type="trap" title="Piège classique : l’indice n − 1 dans F^n(∅) !">
        <p>
          Parce que <MathFormula tex="F^0(\emptyset) = \emptyset" /> et que{' '}
          <MathFormula tex="F^1(\emptyset)" /> ne contient que les éléments de <strong>base</strong> (0 étape
          inductive), l’ensemble <MathFormula tex="F^n(\emptyset)" /> (pour <MathFormula tex="n \ge 1" />)
          contient les éléments construits avec <strong>au plus <MathFormula tex="n - 1" /> applications</strong>{' '}
          des règles d’induction ! Vérifie toujours ta formule sur <MathFormula tex="n = 1" /> et{' '}
          <MathFormula tex="n = 2" />.
        </p>
      </Callout>

      <WorkedExample
        title="Calcul de F^n(∅) et Kleene — Ex 2.1 & Ex 2.2"
        prompt={
          <p>
            Calculer <MathFormula tex="F(X)" />, <MathFormula tex="F^n(\emptyset)" /> puis{' '}
            <MathFormula tex="E" /> par Kleene pour : (a) Base <MathFormula tex="-1, 1 \in E" />, Ind{' '}
            <MathFormula tex="x\in E \Rightarrow 3x \in E" /> ; (b) Base <MathFormula tex="(0,0)\in E" />,
            Ind-g <MathFormula tex="(x+2, y)" />, Ind-d <MathFormula tex="(x, y+3)" />.
          </p>
        }
      >
        <div className="space-y-3">
          <div>
            <p className="font-bold text-slate-900 dark:text-white">(a) Entiers ±3^i (Ex 2.1) :</p>
            <MathFormula
              block
              tex="F(X) = \{-1, 1\} \cup \{3x \mid x \in X\}"
            />
            <ul className="list-disc pl-5 space-y-1">
              <li><MathFormula tex="F(\emptyset) = \{-1, 1\} = \{\pm 3^0\}" /></li>
              <li><MathFormula tex="F^2(\emptyset) = \{-1, 1\} \cup \{-3, 3\} = \{-3, -1, 1, 3\}" /></li>
              <li><MathFormula tex="F^n(\emptyset) = \{\pm 3^i \mid 0 \le i \le n - 1\}" /> (pour <MathFormula tex="n \ge 1" />)</li>
              <li>Par Kleene : <MathFormula tex="E = \bigcup_{n\in\mathbb{N}} F^n(\emptyset) = \{-(3^i) \mid i\in\mathbb{N}\} \cup \{3^i \mid i\in\mathbb{N}\}" />.</li>
            </ul>
          </div>
          <div>
            <p className="font-bold text-slate-900 dark:text-white">(b) Paires (2i, 3j) (Ex 2.2) :</p>
            <MathFormula
              block
              tex="F(X) = \{(0,0)\} \cup \{(x+2, y) \mid (x,y)\in X\} \cup \{(x, y+3) \mid (x,y)\in X\}"
            />
            <p>
              À l’étape <MathFormula tex="n" />, on a appliqué au plus <MathFormula tex="n-1" /> pas au total
              (<MathFormula tex="i" /> pas « +2 » et <MathFormula tex="j" /> pas « +3 ») :{' '}
              <MathFormula tex="F^n(\emptyset) = \{(2i, 3j) \mid 0 \le i + j \le n - 1\}" />, d’où par Kleene{' '}
              <MathFormula tex="E = \{(2i, 3j) \mid i, j \in \mathbb{N}\}" />.
            </p>
          </div>
        </div>
      </WorkedExample>
    </section>

    {/* 3. Induction structurelle & Piège k=1 */}
    <section className="space-y-4">
      <SectionHeading
        id="t2-induction"
        num="03"
        title="Principe d’Induction Structurelle & Piège des Voitures"
        subtitle="Prouver une propriété ∀x ∈ E, P(x) en suivant la structure des règles de construction."
      />

      <Callout type="method" title="Patron de rédaction d’une preuve par induction structurelle">
        <ol className="list-decimal pl-5 space-y-1">
          <li><strong>Énoncer clairement la propriété</strong> <MathFormula tex="P(x)" /> à prouver pour tout <MathFormula tex="x \in E" />.</li>
          <li><strong>Cas de base :</strong> vérifier <MathFormula tex="P(b)" /> pour chaque axiome <MathFormula tex="b" />.</li>
          <li>
            <strong>Cas inductifs (un par règle !) :</strong> supposer <MathFormula tex="P" /> vraie sur{' '}
            <strong>chaque prémisse</strong> (hypothèse d’induction, HI) et démontrer <MathFormula tex="P" /> sur
            la conclusion de la règle.
          </li>
          <li><strong>Conclusion :</strong> par principe d’induction structurelle sur <MathFormula tex="E" />, <MathFormula tex="\forall x \in E,\; P(x)" />.</li>
        </ol>
      </Callout>

      <Callout type="trap" title="Le Paradoxe des Voitures (Ex 2.3) : toujours vérifier le passage de la base !">
        <p>
          Dans la « preuve » que toutes les voitures ont la même couleur, <MathFormula tex="P(1)" /> est vraie,
          et l’argument de chevauchement entre les <MathFormula tex="k" /> premières et les <MathFormula tex="k" />{' '}
          dernières voitures marche… pour tout <MathFormula tex="k \ge 2" /> ! Mais pour{' '}
          <Cloze active={cloze}><strong><MathFormula tex="k = 1" /></strong></Cloze>, les deux sous-ensembles{' '}
          <MathFormula tex="\{v_1\}" /> et <MathFormula tex="\{v_2\}" /> sont <strong>disjoints</strong> :{' '}
          <MathFormula tex="P(1) \Rightarrow P(2)" /> est FAUX !
        </p>
      </Callout>

      <WorkedExample
        title="Langage de Dyck D — Ex 2.4"
        prompt={
          <p>
            Soit <MathFormula tex="D" /> défini par <MathFormula tex="\varepsilon \in D" />,{' '}
            <MathFormula tex="x\in D \Rightarrow [x]\in D" /> et <MathFormula tex="x,y\in D \Rightarrow x\cdot y\in D" />.
            Prouver par induction structurelle que <MathFormula tex="\forall u \in D,\; |u|_{[} = |u|_{]}" />.
          </p>
        }
      >
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>Propriété :</strong> <MathFormula tex="P(u) : |u|_{[} = |u|_{]}" />.</li>
          <li><strong>Base (<MathFormula tex="u = \varepsilon" />) :</strong> <MathFormula tex="|\varepsilon|_{[} = 0 = |\varepsilon|_{]}" /> ⇒ <MathFormula tex="P(\varepsilon)" /> vraie.</li>
          <li>
            <strong>Ind-1 (<MathFormula tex="z = [x]" />) :</strong> par HI, <MathFormula tex="|x|_{[} = |x|_{]}" />. Alors{' '}
            <MathFormula tex="|z|_{[} = |x|_{[} + 1 \stackrel{\text{HI}}{=} |x|_{]} + 1 = |z|_{]}" />.
          </li>
          <li>
            <strong>Ind-2 (<MathFormula tex="z = x \cdot y" />) :</strong> par HI, <MathFormula tex="|x|_{[} = |x|_{]}" /> et{' '}
            <MathFormula tex="|y|_{[} = |y|_{]}" />. Alors{' '}
            <MathFormula tex="|z|_{[} = |x|_{[} + |y|_{[} \stackrel{\text{HI}}{=} |x|_{]} + |y|_{]} = |z|_{]}" />.
          </li>
        </ul>
      </WorkedExample>
    </section>

    {/* 4. Arbres Binaires & ABR */}
    <section className="space-y-4">
      <SectionHeading
        id="t2-abr"
        num="04"
        title="Fonctions Récursives & Arbres Binaires de Recherche (Ex 2.6)"
        subtitle="Signatures précises, gardes sur les feuilles △ et preuve de correction par induction."
      />

      <SheetTable
        headers={['Objet / Fonction', 'Signature & Définition', 'Point d’attention examen']}
        rows={[
          [
            <strong key="bin">Bin_E</strong>,
            <MathFormula key="bind" tex="\triangle \in \mathrm{Bin}_E \quad;\quad n_1,n_2\in\mathrm{Bin}_E, e\in E \Rightarrow \mathrm{node}(n_1,e,n_2)\in\mathrm{Bin}_E" />,
            '△ désigne l’arbre vide (feuille).',
          ],
          [
            <strong key="el">elements</strong>,
            <MathFormula key="eld" tex="\mathrm{Bin}_E \to \mathcal{P}(E) \;:\; \triangle \mapsto \emptyset,\; \mathrm{node}(a_1,e,a_2) \mapsto \{e\}\cup \mathrm{el}(a_1)\cup\mathrm{el}(a_2)" />,
            'CODOMAINE = P(E), pas E !',
          ],
          [
            <strong key="abr">BinRech_E</strong>,
            <MathFormula key="abrd" tex="(a_1=\triangle \lor e \ge \max(\mathrm{el}(a_1))) \land (a_2=\triangle \lor e \le \min(\mathrm{el}(a_2)))" />,
            'Gardes a1 = △ et a2 = △ indispensables car max(∅) n’existe pas !',
          ],
          [
            <strong key="min">plusPetitElement</strong>,
            <MathFormula key="mind" tex="\mathrm{BinRech}_E \to E\cup\{\diamond\} \;:\; \triangle\mapsto\diamond,\; a_1=\triangle \mapsto e,\; \text{sinon } \mathrm{ppe}(a_1)" />,
            'Complexité O(hauteur) : descend uniquement à gauche (a1) !',
          ],
        ]}
      />

      <MiniExercise
        title="Langage a^n b c^n et Kleene"
        prompt={
          <p>
            Soit <MathFormula tex="L" /> défini par (Base) <MathFormula tex="b \in L" /> et (Ind){' '}
            <MathFormula tex="w \in L \Rightarrow awc \in L" />. Écrire l’opérateur <MathFormula tex="F" />,
            calculer <MathFormula tex="F^3(\emptyset)" /> et vérifier l’induction pour{' '}
            <MathFormula tex="|w|_a = |w|_c" />.
          </p>
        }
        solution={
          <div className="space-y-1.5">
            <p><MathFormula tex="F(X) = \{b\} \cup \{awc \mid w \in X\}" />.</p>
            <p>
              <MathFormula tex="F(\emptyset) = \{b\}" />, <MathFormula tex="F^2(\emptyset) = \{b, abc\}" />,{' '}
              <MathFormula tex="F^3(\emptyset) = \{b, abc, aabcc\}" /> (en général{' '}
              <MathFormula tex="F^n(\emptyset) = \{a^k b c^k \mid 0 \le k \le n - 1\}" />).
            </p>
            <p>
              <strong>Induction :</strong> <MathFormula tex="|b|_a = 0 = |b|_c" /> ; si{' '}
              <MathFormula tex="|w|_a = |w|_c" />, alors{' '}
              <MathFormula tex="|awc|_a = |w|_a + 1 = |w|_c + 1 = |awc|_c" />.
            </p>
          </div>
        }
      />
    </section>
  </div>
);
