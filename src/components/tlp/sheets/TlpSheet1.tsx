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
import { HasseEx14After, HasseEx14Before, HasseEx15Cross } from '../TlpVisuals';

export const TlpSheet1: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 1. Relations binaires & propriétés */}
    <section className="space-y-4">
      <SectionHeading
        id="t1-relations"
        num="01"
        title="Relations binaires, Équivalence, Préordre & Ordre"
        subtitle="Les 4 propriétés fondamentales et comment distinguer sans jamais confondre."
      />

      <SheetTable
        headers={['Propriété', 'Définition formelle', 'Comment prouver / réfuter']}
        rows={[
          [
            <strong key="r">Réflexive</strong>,
            <MathFormula key="rf" tex="\forall x \in E,\; x\mathcal{R}x" />,
            'Vérifier sur un x quelconque. Contre-exemple : un seul x avec ¬(xRx).',
          ],
          [
            <strong key="s">Symétrique</strong>,
            <MathFormula key="sf" tex="\forall x,y,\; x\mathcal{R}y \Rightarrow y\mathcal{R}x" />,
            'Réfuter en donnant un couple (x,y) tel que xRy mais ¬(yRx).',
          ],
          [
            <strong key="a">Antisymétrique</strong>,
            <MathFormula key="af" tex="\forall x,y,\; (x\mathcal{R}y \land y\mathcal{R}x) \Rightarrow x = y" />,
            'PIÈGE : ce n’est PAS « non symétrique » ! Réfuter par x ≠ y avec xRy ET yRx.',
          ],
          [
            <strong key="t">Transitive</strong>,
            <MathFormula key="tf" tex="\forall x,y,z,\; (x\mathcal{R}y \land y\mathcal{R}z) \Rightarrow x\mathcal{R}z" />,
            'Réfuter par un triplet (x,y,z) tel que xRy et yRz mais ¬(xRz).',
          ],
        ]}
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <FormulaCard
          title="Relation d’équivalence"
          tex="\text{Réflexive} + \text{Symétrique} + \text{Transitive}"
          cloze={cloze}
          accent="text-teal-600 dark:text-teal-400"
          note="Partitionne E en classes d’équivalence disjointes (ex. trajets tramway Ex 1.1, renommage ∼ Ex 3.3)."
        />
        <FormulaCard
          title="Préordre"
          tex="\text{Réflexive} + \text{Transitive}"
          cloze={cloze}
          accent="text-amber-600 dark:text-amber-400"
          note="Sans antisymétrie ! Exemples pièges : |seg(a)| ≤ |seg(b)| (Ex 1.2) et S+P ≤ S’+P’ (Ex 1.3)."
        />
        <FormulaCard
          title="Relation d’ordre (partiel)"
          tex="\text{Réflexive} + \text{Antisymétrique} + \text{Transitive}"
          cloze={cloze}
          accent="text-emerald-600 dark:text-emerald-400"
          note="Ordre TOTAL si en plus ∀x,y, x ≤ y ∨ y ≤ x (aucune paire incomparable)."
        />
      </div>

      <Callout type="trap" title="Piège classique d’examen : Préordre ≠ Ordre !">
        <p>
          Dès qu’une relation compare deux objets via une <strong>fonction numérique non injective</strong>{' '}
          (comme le nombre de segments <MathFormula tex="|\mathrm{seg}(a)|" /> ou la somme{' '}
          <MathFormula tex="S + P" />), elle est automatiquement réflexive et transitive… mais{' '}
          <strong>échoue sur l’antisymétrie</strong> dès que deux objets distincts ont la même image !
        </p>
      </Callout>

      <WorkedExample
        title="Comparer des fiches de paye (S, P) — Ex 1.3"
        prompt={
          <p>
            Une fiche de paye est un couple <MathFormula tex="(S, P)" /> (salaire, primes). Étudier{' '}
            <MathFormula tex="\mathcal{R}_1 : S \le S' \lor P \le P'" />,{' '}
            <MathFormula tex="\mathcal{R}_2 : S < S' \lor (S = S' \land P \le P')" /> et{' '}
            <MathFormula tex="\mathcal{R}_3 : S+P \le S'+P'" />.
          </p>
        }
      >
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <MathFormula tex="\mathcal{R}_1" /> (<strong>OU logique</strong>) : réflexive, mais{' '}
            <strong>NON transitive</strong> — <MathFormula tex="(2,2)\mathcal{R}_1(3,0)" /> (car{' '}
            <MathFormula tex="2\le 3" />) et <MathFormula tex="(3,0)\mathcal{R}_1(1,1)" /> (car{' '}
            <MathFormula tex="0\le 1" />), pourtant <MathFormula tex="\neg((2,2)\mathcal{R}_1(1,1))" />.
            Également <strong>NON antisymétrique</strong> : <MathFormula tex="(1,5)\mathcal{R}_1(2,1)" /> et{' '}
            <MathFormula tex="(2,1)\mathcal{R}_1(1,5)" />.
          </li>
          <li>
            <MathFormula tex="\mathcal{R}_2" /> (<strong>ordre lexicographique</strong>) : c’est un{' '}
            <strong>ordre total</strong> ! On prouve la transitivité et l’antisymétrie en développant la
            distributivité du « ET » sur le « OU » (4 cas, dont 3 impossibles pour l’antisymétrie).
          </li>
          <li>
            <MathFormula tex="\mathcal{R}_3" /> (<strong>somme</strong>) : préordre seulement, car{' '}
            <MathFormula tex="(1,2)\mathcal{R}_3(2,1)" /> et <MathFormula tex="(2,1)\mathcal{R}_3(1,2)" />{' '}
            (somme = 3) avec <MathFormula tex="(1,2)\neq(2,1)" />.
          </li>
        </ul>
      </WorkedExample>
    </section>

    {/* 2. Hasse & Treillis */}
    <section className="space-y-4">
      <SectionHeading
        id="t1-treillis"
        num="02"
        title="Diagramme de Hasse, Bornes (inf / sup) & Treillis"
        subtitle="Lire et construire un diagramme de Hasse, calculer inf/sup et reconnaître un treillis."
      />

      <div className="grid gap-3 md:grid-cols-2">
        <FormulaCard
          title="Borne supérieure sup(X) = plus petit majorant"
          tex="m = \sup(X) \iff (\forall x\in X,\, x\le m) \land (\forall u,\; \text{maj}(u,X) \Rightarrow m\le u)"
          cloze={cloze}
          accent="text-teal-600 dark:text-teal-400"
          note="Visuellement sur Hasse : le point le plus bas atteignable en montant depuis tous les éléments de X."
        />
        <FormulaCard
          title="Borne inférieure inf(X) = plus grand minorant"
          tex="m = \inf(X) \iff (\forall x\in X,\, m\le x) \land (\forall l,\; \text{min}(l,X) \Rightarrow l\le m)"
          cloze={cloze}
          accent="text-emerald-600 dark:text-emerald-400"
          note="Visuellement sur Hasse : le point le plus haut atteignable en descendant depuis tous les éléments de X."
        />
      </div>

      <Callout type="method" title="Méthode rapide : vérifier si un diagramme de Hasse est un treillis">
        <ol className="list-decimal pl-5 space-y-1">
          <li>
            Un ordre fini qui est un treillis possède nécessairement un <strong>plus petit élément</strong>{' '}
            (<MathFormula tex="\bot" />) et un <strong>plus grand élément</strong> (<MathFormula tex="\top" />).
            Si l’un manque (ex. deux maximaux incomparables comme 4 et 5 dans Ex 1.4), ce n’est PAS un treillis.
          </li>
          <li>
            <strong>ATTENTION (Condition non suffisante !)</strong> : même avec un <MathFormula tex="\bot" /> et un{' '}
            <MathFormula tex="\top" />, repère tout motif en <strong>croix / papillon</strong> (Ex 1.5 :{' '}
            <MathFormula tex="d, e \le b, c" /> incomparables) : il détruit à la fois{' '}
            <MathFormula tex="\inf\{b,c\}" /> et <MathFormula tex="\sup\{d,e\}" /> !
          </li>
        </ol>
      </Callout>

      <div className="grid gap-3 md:grid-cols-3">
        <HasseEx14Before />
        <HasseEx14After />
        <HasseEx15Cross />
      </div>

      <FormulaCard
        title="Monotonie des inf / sup (Ex 1.6 & Ex 1.7)"
        tex="x\le x' \land y\le y' \implies \inf\{x,y\}\le\inf\{x',y'\} \;\land\; \sup\{x,y\}\le\sup\{x',y'\} \quad;\quad E_1\subseteq E_2 \;(E_1\neq\emptyset) \implies \inf(E_2)\le\inf(E_1)\le\sup(E_1)\le\sup(E_2)"
        cloze={cloze}
        accent="text-teal-600 dark:text-teal-400"
        note={
          <span>
            Piège de sens : pour l’inclusion <MathFormula tex="E_1 \subseteq E_2" />,{' '}
            <Cloze active={cloze}><strong>inf est anti-monotone</strong></Cloze> (plus l’ensemble grandit, plus{' '}
            <MathFormula tex="\inf" /> diminue) tandis que <strong>sup est monotone</strong>.
          </span>
        }
      />
    </section>

    {/* 3. Ordre bien-fondé, dense, bien-ordonné */}
    <section className="space-y-4">
      <SectionHeading
        id="t1-bienfonde"
        num="03"
        title="Ordre Bien-Fondé, Ordre Dense & Bon Ordre (Ex 1.8)"
        subtitle="La clé théorique qui servira au TD 4 pour prouver la terminaison des systèmes de réécriture !"
      />

      <SheetTable
        headers={['Notion', 'Définition', 'Exemples VRAIS', 'Contre-exemples du TD 1']}
        rows={[
          [
            <strong key="bf">Bien-fondé</strong>,
            <MathFormula key="bfd" tex="\neg\exists\text{ chaîne infinie } \dots \prec x_{n+1} \prec x_n \prec \dots \prec x_1" />,
            <span key="bfe">
              <MathFormula tex="(\mathbb{N}, \le)" />, ordre length-lex sur <MathFormula tex="\Sigma^*" />
            </span>,
            <span key="bfc">
              <MathFormula tex="(\mathbb{Q},\le)" /> via <MathFormula tex="(1/n)" /> ; lexico sur{' '}
              <MathFormula tex="\Sigma^*" /> via <MathFormula tex="b \succ ab \succ aab \succ \dots" />
            </span>,
          ],
          [
            <strong key="dn">Dense</strong>,
            <MathFormula key="dnd" tex="\forall x\prec z,\; \exists y,\; x\prec y\prec z" />,
            <span key="dne">
              <MathFormula tex="(\mathbb{Q}, \le)" /> avec <MathFormula tex="y=\frac{x+z}{2}" />
            </span>,
            <span key="dnc">
              <MathFormula tex="(\mathbb{N},\le)" /> ; mots en lexico (rien entre <MathFormula tex="a" /> et{' '}
              <MathFormula tex="aa" />)
            </span>,
          ],
          [
            <strong key="bo">Bien-ordonné</strong>,
            'Ordre total + toute partie non vide admet un plus petit élément',
            <MathFormula key="boe" tex="(\mathbb{N}, \le)" />,
            <MathFormula key="boc" tex="(\mathbb{Z}, \le),\; (\mathbb{Q}, \le)" />,
          ],
        ]}
      />

      <FormulaCard
        title="Théorème fondamental (Ex 1.8 Q3)"
        tex="(E, \preceq) \text{ est bien-ordonné} \iff (E, \preceq) \text{ est totalement ordonné ET bien-fondé}"
        cloze={cloze}
        accent="text-emerald-600 dark:text-emerald-400"
        note="Idée de la preuve : (⇒) si chaîne infinie décroissante, l’ensemble S = {x_n} aurait un min x_{n0}, contredit par x_{n0+1} ≺ x_{n0}. (⇐) si S ≠ ∅ n’a pas de min, par totalité ∀x∈S ∃y∈S tel que y ≺ x, d’où une chaîne infinie décroissante !"
      />

      <MiniExercise
        title="Treillis de divisibilité D(12)"
        prompt={
          <p>
            On considère <MathFormula tex="D(12) = \{1, 2, 3, 4, 6, 12\}" /> muni de la relation « divise »{' '}
            (<MathFormula tex="a \mid b" />). Calculer <MathFormula tex="\inf\{4, 6\}" />,{' '}
            <MathFormula tex="\sup\{4, 6\}" />, <MathFormula tex="\inf\{3, 4\}" /> et{' '}
            <MathFormula tex="\sup\{2, 3\}" />. Est-ce un treillis ?
          </p>
        }
        solution={
          <div className="space-y-1.5">
            <p>
              Dans <MathFormula tex="(D(12), \mid)" />, les minorants communs sont les diviseurs communs (
              <MathFormula tex="\inf = \gcd" />) et les majorants communs sont les multiples communs (
              <MathFormula tex="\sup = \mathrm{lcm}" />) :
            </p>
            <ul className="list-disc pl-5 font-mono text-xs">
              <li>inf{'{4, 6}'} = pgcd(4, 6) = 2 ; sup{'{4, 6}'} = ppcm(4, 6) = 12.</li>
              <li>inf{'{3, 4}'} = pgcd(3, 4) = 1 ; sup{'{2, 3}'} = ppcm(2, 3) = 6.</li>
            </ul>
            <p>
              <strong>Oui, c’est un treillis</strong> (de plus petit élément 1 et de plus grand élément 12), car
              pour tous diviseurs de 12, leur pgcd et leur ppcm divisent encore 12 !
            </p>
          </div>
        }
      />
    </section>
  </div>
);
