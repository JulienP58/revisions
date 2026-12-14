import React from 'react';
import {
  Callout,
  CodeBlock,
  FormulaCard,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { Cloze } from '../../Cloze';

export const PfSheet2: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 01 - Récursion classique vs terminale & Syracuse */}
    <SectionHeading
      id="p2-rec-term"
      num="01"
      title="Récursion classique vs Récursion terminale (Tail Recursion)"
      subtitle="TD 2 Ex 1 — Suite de Syracuse, pile O(1) vs O(n) et piège de complexité O(k²)"
    />

    <div className="grid gap-3 md:grid-cols-2">
      <FormulaCard
        title="Suite de Syracuse (u₀ = m > 0)"
        tex="u_0 = m, \quad u_{n+1} = \begin{cases} u_n / 2 & \text{si } u_n \text{ pair} \\ 3 u_n + 1 & \text{si } u_n \text{ impair} \end{cases}"
        cloze={cloze}
        accent="text-amber-700 dark:text-amber-400"
        note="Conjecture de Collatz : la suite atteint toujours 1 (temps de vol t_v) et descend sous m (temps de vol en altitude t_a)."
      />
      <FormulaCard
        title="Piège altitude_max (syracuse m) k"
        tex="\sum_{i=0}^{k} i = \frac{k(k+1)}{2} = O(k^2) \;\neq\; O(k)"
        cloze={cloze}
        accent="text-rose-700 dark:text-rose-400"
        note="Application partielle valide, MAIS non souhaitable car chaque appel syracuse m i repart de u₀ = m !"
      />
    </div>

    <WorkedExample
      tag="TD 2 Ex 1 Q2"
      title="Deux versions de syracuse m k : pourquoi la version terminale gagne"
      prompt={
        <p>
          Compare l’écriture récursive naïve (descend sur <code>k - 1</code> puis applique la transition au retour) avec
          l’écriture récursive terminale (fait avancer <code>m</code> en descendant).
        </p>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <CodeBlock
          label="Non terminale — Pile O(k)"
          langColor="text-rose-200"
          code={`let rec syracuse_naive m k =
  if k = 0 then m
  else
    let prev = syracuse_naive m (k - 1) in
    if est_pair prev then prev / 2
    else 3 * prev + 1`}
        />
        <CodeBlock
          label="Terminale (Optimale) — Pile O(1)"
          langColor="text-emerald-200"
          code={`let rec syracuse m k =
  if k = 0 then m
  else
    let suiv =
      if est_pair m then m / 2 else 3 * m + 1
    in
    syracuse suiv (k - 1)`}
        />
      </div>
      <p>
        Dans la seconde version, <strong>aucune opération n’attend le retour</strong> de l’appel récursif : OCaml
        compile cela en boucle (Tail-Call Optimization) en <strong>espace pile O(1)</strong> ! De plus, placer{' '}
        <code>m</code> avant <code>k</code> permet l’application partielle <code>syracuse m : int -&gt; int</code>.
      </p>
    </WorkedExample>

    {/* 02 - Curryfication & Application partielle */}
    <SectionHeading
      id="p2-curry"
      num="02"
      title="Curryfication, Associativité & Ordre des paramètres"
      subtitle="TD 2 Ex 1 Q3–Q6 — Aligner test_vol et test_altitude sur le même type int -> bool"
    />

    <Callout type="method" title="Règle d’or d’associativité en OCaml">
      <ul className="list-disc pl-4 space-y-1">
        <li>
          <strong>Dans les TYPES :</strong> la flèche <code>-&gt;</code> associe à <strong>DROITE</strong> :{' '}
          <Cloze active={cloze}>
            <code>int -&gt; int -&gt; bool</code> signifie <code>int -&gt; (int -&gt; bool)</code>
          </Cloze>
          .
        </li>
        <li>
          <strong>Dans les EXPRESSIONS :</strong> l’application associe à <strong>GAUCHE</strong> :{' '}
          <Cloze active={cloze}>
            <code>f a b</code> signifie <code>(f a) b</code>
          </Cloze>
          .
        </li>
        <li>
          <strong>Conception :</strong> place toujours les paramètres « de configuration » (comme <code>m</code>) en{' '}
          <strong>premier</strong> afin que l’application partielle produise une fonction du bon type !
        </li>
      </ul>
    </Callout>

    <WorkedExample
      tag="TD 2 Ex 1 Q5–Q6"
      title="Unifier temps de vol et temps de vol en altitude via applique_test"
      prompt={
        <p>
          Comment passer à la fois <code>test_vol</code> (qui teste <code>x = 1</code>) et <code>test_altitude</code>{' '}
          (qui teste <code>x &lt; m</code>) à une unique fonction <code>applique_test</code> ?
        </p>
      }
    >
      <CodeBlock
        label="OCaml — Application partielle propre"
        langColor="text-amber-200"
        code={`let test_vol x = (x = 1)                (* int -> bool *)
let test_altitude m x = (x < m)         (* int -> int -> bool *)
(* Donc (test_altitude m) a pour type :    int -> bool ! *)

(* applique_test : (int -> bool) -> (int -> int) -> int -> int *)
let applique_test test suite k =
  let rec aux n =
    if n > k then -1
    else if test (suite n) then n
    else aux (n + 1)
  in
  aux 0

(* Appels unifiés : *)
let tv m k = applique_test test_vol (syracuse m) k
let ta m k = applique_test (test_altitude m) (syracuse m) k`}
      />
      <p>
        On parcourt <code>n</code> par ordre <strong>croissant</strong> (<code>0, 1, ..., k</code>) afin de renvoyer le{' '}
        <strong>plus petit</strong> entier <code>n &le; k</code> vérifiant <code>test (suite n)</code> (ou{' '}
        <code>-1</code> si aucun ne convient).
      </p>
    </WorkedExample>

    {/* 03 - Modèle d'évaluation, Environnements & Fermetures */}
    <SectionHeading
      id="p2-env"
      num="03"
      title="Évaluation stricte, Environnements lexicaux & Fermetures (Closures)"
      subtitle="TD 2 Ex 2 — Le grand classique d’examen sur la portée statique et Random.int"
    />

    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
      OCaml suit deux règles fondamentales d’exécution :
    </p>
    <ul className="list-disc pl-5 text-sm text-slate-700 dark:text-slate-300 space-y-1.5">
      <li>
        <strong>Évaluation stricte (appel par valeur) :</strong> on évalue toujours une expression / un argument en une{' '}
        <em>valeur</em> avant de le lier à un nom ou de le passer à une fonction.
      </li>
      <li>
        <strong>Portée lexicale (statique) & Fermeture :</strong> évaluer une définition de fonction{' '}
        <code>let f x = e</code> ne lance pas <code>e</code> : cela crée une{' '}
        <Cloze active={cloze}>
          <strong>fermeture</strong> <code>&lt;fun x -&gt; e, env_def&gt;</code>
        </Cloze>{' '}
        qui fige l’environnement au moment de la <strong>définition</strong> de <code>f</code>.
      </li>
    </ul>

    <WorkedExample
      tag="TD 2 Ex 2 — Partie 1"
      title="Trace complète d’environnement et piège de la fermeture"
      prompt={
        <p>
          Tracer les évaluations successives et l’environnement de :<br />
          <code>let x = 3 + 5</code> · <code>let y = x</code> · <code>let x = if (y &gt; 10) then y + 3 else x + 4</code>{' '}
          · <code>let f x = y + x</code> · <code>let y = 3</code> · <code>let z = f 9</code>.
        </p>
      }
    >
      <SheetTable
        headers={['Ligne', 'Évaluation pas à pas', 'Environnement résultant']}
        monoCols={[0, 2]}
        rows={[
          ['let x = 3 + 5', '3 + 5 → 8', '[x ↦ 8]'],
          ['let y = x', 'x vaut 8 dans l’env', '[x ↦ 8 ; y ↦ 8]'],
          ['let x = if (y>10) ...', '8 > 10 est false ⇒ else : x + 4 = 8 + 4 = 12', '[x ↦ 12 ; y ↦ 8]'],
          [
            'let f x = y + x',
            'Construit une fermeture capturant env₁ = [x ↦ 12 ; y ↦ 8]',
            '[x ↦ 12 ; y ↦ 8 ; f ↦ <fun x -> y + x, env₁>]',
          ],
          [
            'let y = 3',
            'Nouvelle liaison globale y = 3 (NE touche PAS env₁ !)',
            '[x ↦ 12 ; y ↦ 3 ; f ↦ <..., env₁>]',
          ],
          [
            'let z = f 9',
            <Cloze key="z" active={cloze}>Évalue y + x dans [x ↦ 9] + env₁ : 8 + 9 = 17 !</Cloze>,
            '[... ; z ↦ 17]',
          ],
        ]}
      />
    </WorkedExample>

    <Callout type="trap" title="Piège Random.int (TD 2 Ex 2 — Partie 2) : valeur vs thunk unit -> int">
      <p>
        Dans <code>let myRandom = Random.int 100</code>, <code>let x = myRandom</code>, <code>let y = myRandom</code> :
        par évaluation stricte, <code>Random.int 100</code> est appelé <strong>une seule fois</strong> ! Donc{' '}
        <code>myRandom : int</code> est une constante, et on a <strong>toujours <code>x = y</code></strong> !
      </p>
      <p>
        <strong>Correction :</strong> retarder l’évaluation à chaque appel avec le paramètre <code>() : unit</code> :{' '}
        <Cloze active={cloze}>
          <code>let myRandom () = Random.int 100</code> (type <code>unit -&gt; int</code>), puis{' '}
          <code>let x = myRandom ()</code> et <code>let y = myRandom ()</code>.
        </Cloze>
      </p>
    </Callout>

    <MiniExercise
      title="Prédire la valeur avec fermeture imbriquée"
      prompt={
        <CodeBlock
          langColor="text-amber-200"
          code={`let k = 2
let mult =
  let k = 5 in
  fun x -> k * x + 1
let k = 100
let res = mult 4`}
        />
      }
      solution={
        <p>
          La fermeture <code>mult</code> est créée dans la portée du <code>let k = 5 in ...</code>, elle capture donc{' '}
          <code>k ↦ 5</code>. Le <code>let k = 100</code> ultérieur n’affecte pas <code>mult</code>. Donc{' '}
          <code>res = 5 * 4 + 1 = 21</code> !
        </p>
      }
    />
  </div>
);
