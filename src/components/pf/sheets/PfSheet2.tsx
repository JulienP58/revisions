import React from 'react';
import {
  Callout,
  CodeBlock,
  CourseBlock,
  FormulaCard,
  KeyPointsList,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { Cloze } from '../../Cloze';
import { MathFormula } from '../../MathText';

export const PfSheet2: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 01 - Récursion classique vs terminale & Syracuse */}
    <SectionHeading
      id="p2-rec-term"
      num="01"
      title="Récursion classique vs Récursion terminale (Tail Recursion)"
      subtitle="TD 2, Exercice 1 — Suite de Syracuse, espace pile constant contre linéaire et piège de complexité quadratique"
    />

    <CourseBlock title="Ce qui se passe sur la pile d’appels et pourquoi la récursion terminale change tout">
      <p>
        Toutes les fonctions récursives ne consomment pas la mémoire de la même façon. Dans une{' '}
        <strong>récursion classique (non terminale)</strong>, la fonction doit conserver un travail en attente après le
        retour de son appel récursif — par exemple additionner un nombre, construire un maillon de liste ou appliquer une
        dernière transition. Le programme doit donc empiler un nouveau cadre d’appel sur la{' '}
        <strong>pile d’exécution</strong> à chaque niveau de récursion, ce qui occupe un espace mémoire proportionnel à
        la profondeur <MathFormula tex="O(n)" /> et peut provoquer une erreur fatale <code>Stack_overflow</code> sur de
        grandes entrées.
      </p>
      <p>
        À l’inverse, une fonction est dite <strong>récursive terminale</strong> (<em>tail-recursive</em>) lorsque
        l’appel récursif constitue la toute dernière opération exécutée dans sa branche, sans aucun calcul en attente au
        retour. Comme le cadre courant n’a plus aucune utilité, le compilateur OCaml applique automatiquement
        l’optimisation des appels terminaux (<em>Tail-Call Optimization</em>) : il réutilise le même emplacement sur la
        pile et exécute la fonction exactement comme une boucle impérative, en <strong>espace pile constant</strong>{' '}
        <MathFormula tex="O(1)" />.
      </p>
      <p>
        Le TD 2 illustre ces notions sur la <strong>suite de Syracuse</strong> (conjecture de Collatz), définie à partir
        d’un entier strictement positif <MathFormula tex="m" />. On s’intéresse notamment à son{' '}
        <strong>temps de vol</strong> <MathFormula tex="t_v" /> (le plus petit indice où la suite atteint 1), à son{' '}
        <strong>temps de vol en altitude</strong> <MathFormula tex="t_a" /> (le plus petit indice où elle passe
        strictement sous son point de départ <MathFormula tex="m" />) ainsi qu’à son <strong>altitude maximale</strong>.
        Attention toutefois : réutiliser une fonction générique <code>altitude_max (syracuse m) k</code> paraît élégant,
        mais se révèle catastrophique en temps, car chaque appel <code>syracuse m i</code> repart de zéro depuis{' '}
        <MathFormula tex="u_0 = m" /> au lieu d’avancer d’un seul pas depuis le terme précédent !
      </p>
    </CourseBlock>

    <div className="grid gap-3 md:grid-cols-2">
      <FormulaCard
        title="Suite de Syracuse (u₀ = m > 0)"
        tex="u_0 = m, \quad u_{n+1} = \begin{cases} u_n / 2 & \text{si } u_n \text{ pair} \\ 3 u_n + 1 & \text{si } u_n \text{ impair} \end{cases}"
        cloze={cloze}
        accent="text-amber-700 dark:text-amber-400"
        note={
          <>
            Selon la conjecture de Collatz, la suite finit toujours par atteindre 1 au bout du temps de vol{' '}
            <MathFormula tex="t_v" /> et par descendre strictement sous <MathFormula tex="m" /> au bout du temps de vol
            en altitude <MathFormula tex="t_a" />.
          </>
        }
      />
      <FormulaCard
        title="Piège de complexité : altitude_max (syracuse m) k"
        tex="\sum_{i=0}^{k} i = \frac{k(k+1)}{2} = O(k^2) \;\neq\; O(k)"
        cloze={cloze}
        accent="text-rose-700 dark:text-rose-400"
        note={
          <>
            L’application partielle est syntaxiquement valide, mais elle n’est pas souhaitable : chaque appel{' '}
            <code>syracuse m i</code> recalcule toute la trajectoire depuis <MathFormula tex="u_0 = m" />, ce qui
            conduit à un coût quadratique au lieu d’un parcours direct en <MathFormula tex="O(k)" />.
          </>
        }
      />
    </div>

    <WorkedExample
      tag="TD 2 · Exercice 1 (question 2)"
      title="Deux versions de syracuse m k : pourquoi la version terminale l’emporte"
      prompt={
        <p>
          Comparer l’écriture récursive naïve (qui descend d’abord jusqu’à <code>k - 1</code> puis applique la règle de
          transition au retour) avec l’écriture récursive terminale (qui fait avancer le terme courant <code>m</code> au
          fur et à mesure de la descente).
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
        Dans <code>syracuse_naive</code>, la transition <code>if est_pair prev then ...</code> attend le résultat de
        l’appel récursif <code>syracuse_naive m (k - 1)</code> : il faut donc empiler <MathFormula tex="k" /> appels en
        mémoire. Dans la seconde version, on calcule immédiatement le terme suivant <code>suiv</code> avant d’appeler{' '}
        <code>syracuse suiv (k - 1)</code> : <strong>aucune opération n’attend le retour de l’appel récursif</strong>.
        OCaml compile cette définition en boucle en <strong>espace pile <MathFormula tex="O(1)" /></strong>. De plus,
        placer <code>m</code> avant <code>k</code> permet l’application partielle{' '}
        <code>syracuse m : int -&gt; int</code>.
      </p>
    </WorkedExample>

    {/* 02 - Curryfication & Application partielle */}
    <SectionHeading
      id="p2-curry"
      num="02"
      title="Curryfication, Associativité & Ordre des paramètres"
      subtitle="TD 2, Exercice 1 (questions 3 à 6) — Aligner test_vol et test_altitude sur le même type int -> bool"
    />

    <CourseBlock title="Pourquoi une fonction à plusieurs paramètres est en réalité une chaîne de fonctions">
      <p>
        En OCaml, la syntaxe <code>let f x y = e</code> est un raccourci (sucre syntaxique) pour{' '}
        <code>let f = fun x -&gt; (fun y -&gt; e)</code>. Cette représentation s’appelle la{' '}
        <strong>curryfication</strong> : toute fonction ne prend fondamentalement qu’un seul argument et renvoie soit un
        résultat final, soit une nouvelle fonction prête à recevoir l’argument suivant.
      </p>
      <p>
        Ce mécanisme ouvre la porte à l’<strong>application partielle</strong> : on peut ne fournir à une fonction que
        ses premiers paramètres afin d’obtenir une fonction spécialisée. Contrairement à une fonction non curryfiée
        prenant un couple (de type <code>int * int -&gt; bool</code>), une fonction curryfiée (de type{' '}
        <code>int -&gt; int -&gt; bool</code>) se combine naturellement avec des fonctions d’ordre supérieur. Pour en
        tirer pleinement profit, le choix de l’ordre des paramètres devient une véritable décision de conception : on
        place toujours en premier les paramètres de configuration qui restent fixes d’un appel à l’autre, et en dernier
        la variable sur laquelle on va itérer.
      </p>
    </CourseBlock>

    <Callout type="method" title="Règle d’or d’associativité et d’ordre des paramètres en OCaml">
      <ul className="list-disc pl-4 space-y-1.5">
        <li>
          <strong>Dans les TYPES :</strong> la flèche <code>-&gt;</code> est associative à <strong>DROITE</strong> :{' '}
          <Cloze active={cloze}>
            <code>int -&gt; int -&gt; bool</code> signifie <code>int -&gt; (int -&gt; bool)</code>
          </Cloze>
          . Fournir le premier entier renvoie donc une fonction de type <code>int -&gt; bool</code>.
        </li>
        <li>
          <strong>Dans les EXPRESSIONS :</strong> l’application de fonction est associative à <strong>GAUCHE</strong> :{' '}
          <Cloze active={cloze}>
            <code>f a b</code> signifie <code>(f a) b</code>
          </Cloze>
          . On applique d’abord <code>f</code> à <code>a</code>, puis la fonction obtenue à <code>b</code>.
        </li>
        <li>
          <strong>Règle de conception :</strong> placez toujours les paramètres de configuration (comme la valeur
          initiale <code>m</code>) en <strong>premier</strong> afin que l’application partielle produise directement une
          fonction du type attendu par les fonctions d’ordre supérieur.
        </li>
      </ul>
    </Callout>

    <WorkedExample
      tag="TD 2 · Exercice 1 (questions 5 et 6)"
      title="Unifier temps de vol et temps de vol en altitude grâce à applique_test"
      prompt={
        <p>
          Comment passer aussi bien <code>test_vol</code> (qui teste <code>x = 1</code>) que <code>test_altitude</code>{' '}
          (qui teste <code>x &lt; m</code>) à une unique fonction générique <code>applique_test</code> ?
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
        Parce que <code>m</code> est placé en premier paramètre de <code>test_altitude</code>, l’application partielle{' '}
        <code>test_altitude m</code> possède exactement le type <code>int -&gt; bool</code>, identique à celui de{' '}
        <code>test_vol</code>. De même, <code>syracuse m</code> possède le type <code>int -&gt; int</code> attendu pour
        le paramètre <code>suite</code>. Remarquez enfin que la fonction auxiliaire <code>aux</code> parcourt les
        indices <code>n</code> par ordre <strong>croissant</strong> (<code>0, 1, ..., k</code>) afin de garantir que
        l’on renvoie le <strong>plus petit</strong> entier <MathFormula tex="n \le k" /> vérifiant{' '}
        <code>test (suite n)</code>, ou <code>-1</code> si la condition n’est jamais satisfaite dans cet intervalle.
      </p>
    </WorkedExample>

    {/* 03 - Modèle d'évaluation, Environnements & Fermetures */}
    <SectionHeading
      id="p2-env"
      num="03"
      title="Évaluation stricte, Environnements lexicaux & Fermetures (Closures)"
      subtitle="TD 2, Exercice 2 — Le grand classique d’examen sur le modèle d’exécution, la portée statique et Random.int"
    />

    <CourseBlock title="Comment OCaml exécute un programme : environnement courant et capture lexicale">
      <p>
        Pour prédire avec certitude la valeur d’un programme OCaml en examen, il ne faut jamais « deviner » de tête :
        il suffit d’appliquer mécaniquement le modèle d’évaluation fondé sur les <strong>environnements</strong>. Un
        environnement est un dictionnaire associant chaque nom connu à sa valeur courante, que l’on note entre crochets,
        par exemple <code>[x ↦ 12 ; y ↦ 8]</code>.
      </p>
      <p>
        Le point le plus important — et le plus fréquemment évalué aux partiels — concerne l’évaluation d’une définition
        de fonction <code>let f x = e</code>. Contrairement à une liaison ordinaire, OCaml n’exécute <em>pas</em> le
        corps <code>e</code> au moment où la fonction est définie (elle ne connaît d’ailleurs pas encore la valeur de{' '}
        <code>x</code>). À la place, il construit une valeur appelée <strong>fermeture</strong> (<em>closure</em>), qui
        regroupe deux éléments inséparables : le code de la fonction et une photographie figée de l’environnement tel
        qu’il existait <strong>au moment de la définition</strong> de <code>f</code>.
      </p>
      <p>
        Cette règle s’appelle la <strong>portée lexicale</strong> (ou portée statique). Lorsque <code>f</code> est
        appelée beaucoup plus tard avec un argument <code>v</code>, son corps <code>e</code> est évalué dans
        l’environnement capturé à sa naissance, enrichi uniquement de la liaison du paramètre <code>x ↦ v</code>. Toute
        redéfinition globale ultérieure d’une variable capturée (par exemple <code>let y = 3</code>) n’a donc
        strictement aucun effet sur le comportement de <code>f</code>.
      </p>
    </CourseBlock>

    <KeyPointsList
      title="Les deux règles fondamentales du modèle d’exécution d’OCaml"
      items={[
        {
          lead: 'Évaluation stricte (appel par valeur)',
          text: (
            <>
              Avant de lier un nom dans <code>let x = e</code> ou d’appliquer une fonction <code>f e</code>, OCaml
              évalue intégralement l’expression <code>e</code> jusqu’à obtenir une valeur concrète.
            </>
          ),
        },
        {
          lead: 'Portée lexicale et fermeture (closure)',
          text: (
            <>
              Évaluer <code>let f x = e</code> n’exécute pas <code>e</code> : cela crée une{' '}
              <Cloze active={cloze}>
                <strong>fermeture</strong> <code>&lt;fun x -&gt; e, env_def&gt;</code>
              </Cloze>{' '}
              qui fige définitivement l’environnement de <strong>définition</strong> de <code>f</code>.
            </>
          ),
        },
      ]}
    />

    <WorkedExample
      tag="TD 2 · Exercice 2 — Partie 1"
      title="Trace complète d’environnement et piège de la fermeture"
      prompt={
        <p>
          Tracer les évaluations successives et l’état de l’environnement après chaque ligne du programme suivant :<br />
          <code>let x = 3 + 5</code>, puis <code>let y = x</code>, puis{' '}
          <code>let x = if (y &gt; 10) then y + 3 else x + 4</code>, puis <code>let f x = y + x</code>, puis{' '}
          <code>let y = 3</code>, et enfin <code>let z = f 9</code>.
        </p>
      }
    >
      <SheetTable
        headers={['Ligne exécutée', 'Évaluation pas à pas', 'Environnement résultant']}
        monoCols={[0, 2]}
        rows={[
          [
            'let x = 3 + 5',
            'L’expression 3 + 5 est immédiatement évaluée en la valeur entière 8.',
            '[x ↦ 8]',
          ],
          [
            'let y = x',
            'On consulte x dans l’environnement courant : x vaut 8, donc y est lié à 8.',
            '[x ↦ 8 ; y ↦ 8]',
          ],
          [
            'let x = if (y>10) ...',
            'Comme 8 > 10 vaut false, on évalue la branche else : x + 4 donne 8 + 4 = 12, qui masque l’ancien x.',
            '[x ↦ 12 ; y ↦ 8]',
          ],
          [
            'let f x = y + x',
            'Aucune addition n’est exécutée : OCaml construit une fermeture capturant env₁ = [x ↦ 12 ; y ↦ 8].',
            '[x ↦ 12 ; y ↦ 8 ; f ↦ <fun x -> y + x, env₁>]',
          ],
          [
            'let y = 3',
            'Une nouvelle liaison globale associe y à 3, sans jamais modifier l’environnement env₁ figé dans f.',
            '[x ↦ 12 ; y ↦ 3 ; f ↦ <..., env₁>]',
          ],
          [
            'let z = f 9',
            <Cloze key="z" active={cloze}>
              On évalue y + x dans [x ↦ 9] ajouté à env₁ : y vaut 8 (et non 3), donc 8 + 9 = 17 !
            </Cloze>,
            '[... ; z ↦ 17]',
          ],
        ]}
      />
      <p>
        <strong>Erreur classique à éviter :</strong> un étudiant qui raisonne en portée dynamique utiliserait la dernière
        valeur globale <code>y = 3</code> et trouverait <code>3 + 9 = 12</code>. En OCaml, la portée lexicale garantit
        que <code>y</code> garde la valeur <code>8</code> présente lors de la définition de <code>f</code>, d’où le
        résultat exact <code>z = 17</code>.
      </p>
    </WorkedExample>

    <CourseBlock title="Combiner évaluation stricte et effets de bord : le rôle du paramètre unit">
      <p>
        L’évaluation stricte réserve une surprise célèbre dès que l’on manipule des expressions à effet de bord comme la
        génération de nombres aléatoires (<code>Random.int 100</code>) ou l’affichage. Si vous écrivez{' '}
        <code>let myRandom = Random.int 100</code>, l’appel au générateur est déclenché <em>immédiatement</em> lors de
        la définition, et <code>myRandom</code> devient une simple constante entière de type <code>int</code>. Toutes
        les utilisations ultérieures liront alors exactement le même nombre !
      </p>
      <p>
        Pour retarder un calcul et le réexécuter à chaque appel, on exploite justement le fait que le corps d’une
        fonction n’est pas évalué à sa définition : on transforme la valeur en une fonction prenant le paramètre factice{' '}
        <code>()</code> de type <code>unit</code> (on parle parfois de <em>thunk</em>). Chaque appel{' '}
        <code>myRandom ()</code> déclenche alors une nouvelle évaluation de <code>Random.int 100</code>.
      </p>
    </CourseBlock>

    <Callout type="trap" title="Piège Random.int (TD 2, Exercice 2 — Partie 2) : valeur constante vs fonction unit -> int">
      <p>
        Dans la séquence <code>let myRandom = Random.int 100</code>, <code>let x = myRandom</code>,{' '}
        <code>let y = myRandom</code>, l’évaluation stricte provoque l’appel de <code>Random.int 100</code>{' '}
        <strong>une seule et unique fois</strong>. L’identifiant <code>myRandom</code> est donc une constante de type{' '}
        <code>int</code>, ce qui garantit que l’on a <strong>toujours <code>x = y</code></strong>.
      </p>
      <p>
        <strong>Correction :</strong> il faut retarder l’évaluation à chaque appel grâce au paramètre{' '}
        <code>() : unit</code> :{' '}
        <Cloze active={cloze}>
          <code>let myRandom () = Random.int 100</code> (de type <code>unit -&gt; int</code>), puis{' '}
          <code>let x = myRandom ()</code> et <code>let y = myRandom ()</code>.
        </Cloze>
      </p>
    </Callout>

    <MiniExercise
      title="Prédire la valeur produite par une fermeture imbriquée"
      prompt={
        <div className="space-y-2">
          <p>
            En traçant soigneusement l’environnement lexical, déterminer la valeur finale de <code>res</code> dans le
            programme ci-dessous :
          </p>
          <CodeBlock
            langColor="text-amber-200"
            code={`let k = 2
let mult =
  let k = 5 in
  fun x -> k * x + 1
let k = 100
let res = mult 4`}
          />
        </div>
      }
      solution={
        <p>
          La fonction anonyme <code>fun x -&gt; k * x + 1</code> est évaluée à l’intérieur de la portée locale du{' '}
          <code>let k = 5 in ...</code>, qui masque temporairement le <code>k = 2</code> global. La fermeture associée
          à <code>mult</code> capture donc la liaison <code>k ↦ 5</code>. La redéclaration ultérieure{' '}
          <code>let k = 100</code> modifie uniquement l’environnement global et n’a aucun impact sur <code>mult</code>.
          Lors de l’appel <code>mult 4</code>, OCaml évalue <code>5 * 4 + 1</code>, ce qui donne{' '}
          <strong><code>res = 21</code></strong>.
        </p>
      }
    />
  </div>
);
