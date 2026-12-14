import React from 'react';
import {
  Callout,
  CodeBlock,
  CourseBlock,
  KeyPointsList,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { Cloze } from '../../Cloze';
import { MathFormula } from '../../MathText';

export const PfSheet3: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-10">
    {/* 01 - Inférence de types Hindley-Milner */}
    <section className="space-y-5">
      <SectionHeading
        id="p3-inference"
        num="01"
        title="Inférence de types (Hindley-Milner) et polymorphisme paramétrique"
        subtitle="TD 3 (exercices 1 et 2) — Comprendre comment OCaml déduit automatiquement le type le plus général d’une expression sans annotations manuelles."
      />

      <CourseBlock title="Comment fonctionne le système de types d’OCaml ?">
        <p>
          OCaml possède un typage à la fois <strong>statique</strong> (chaque expression est vérifiée avant l’exécution)
          et <strong>fort</strong> (aucune conversion implicite entre <code>int</code> et <code>float</code>, ni entre{' '}
          <code>char</code> et <code>string</code>). Pourtant, le programmeur n’a presque jamais besoin d’écrire les
          types lui-même : le compilateur applique l’algorithme d’<strong>inférence de Hindley-Milner</strong> pour
          reconstruire automatiquement le <strong>type principal</strong> (le plus général possible) de chaque fonction.
        </p>
        <p>
          Lorsqu’une fonction ne manipule pas directement le contenu d’un argument — par exemple la fonction identité{' '}
          <code>fun x -&gt; x</code> —, son type reste libre et s’exprime à l’aide de <strong>variables de type</strong>{' '}
          (notées <code>'a</code>, <code>'b</code>, <code>'c</code>…). On parle alors de <strong>polymorphisme
          paramétrique</strong> : une même fonction peut s’appliquer à n’importe quel type d’entrée tout en garantissant
          une sécurité totale à la compilation.
        </p>
      </CourseBlock>

      <KeyPointsList
        title="Méthode systématique en 4 étapes pour inférer un type en examen"
        ordered
        items={[
          {
            lead: 'Introduire des inconnues de type',
            text: (
              <span>
                Attribuez une variable de type fraîche (<code>'a</code>, <code>'b</code>, <code>t_1</code>…) à chaque
                paramètre de fonction et à chaque variable libre rencontrée dans l’expression.
              </span>
            ),
          },
          {
            lead: 'Traduire chaque construction syntaxique en équations de contraintes',
            text: (
              <span>
                Chaque opération impose des égalités strictes : une application <code>e1 e2</code> impose{' '}
                <code>type(e1) = type(e2) -&gt; t_res</code> ; une conditionnelle <code>if c then e1 else e2</code>{' '}
                impose <code>type(c) = bool</code> et <code>type(e1) = type(e2) = t_res</code> ; un{' '}
                <code>if c then e1</code> sans branche <code>else</code> impose <code>type(c) = bool</code> et{' '}
                <code>type(e1) = unit</code> ; enfin, une séquence <code>e1 ; e2</code> impose{' '}
                <code>type(e1) = unit</code> et retourne le type de <code>e2</code>.
              </span>
            ),
          },
          {
            lead: 'Résoudre (unifier) le système d’équations',
            text: (
              <span>
                Substituez les égalités obtenues jusqu’à résoudre toutes les contraintes. Si deux types incompatibles
                s’affrontent (par exemple <code>int = float</code> ou <code>bool = int</code>) ou si une équation crée
                un cycle infini (comme <code>'a = 'a list</code>, appelé <em>occurs-check</em>), l’expression provoque
                une <strong>erreur de type</strong>.
              </span>
            ),
          },
          {
            lead: 'Généraliser et renommer proprement',
            text: (
              <span>
                Renommez les variables de type encore libres dans l’ordre d’apparition (<code>'a</code>,{' '}
                <code>'b</code>, <code>'c</code>…) afin d’obtenir le type principal exactement comme le répondrait le
                toplevel OCaml.
              </span>
            ),
          },
        ]}
      />

      <SheetTable
        headers={['Expression (TD 3, exercice 2)', 'Contraintes de typage déduites', 'Type inféré ou erreur']}
        monoCols={[0, 2]}
        rows={[
          [
            'not 0',
            'not attend un bool (bool -> bool), alors que 0 est de type int.',
            <Cloze key="i1" active={cloze}>ERREUR (bool vs int)</Cloze>,
          ],
          [
            "'a' ^ \"bcd\"",
            'L’opérateur de concaténation (^) attend deux chaînes (string -> string -> string), mais \'a\' est un char.',
            <Cloze key="i2" active={cloze}>ERREUR (string vs char)</Cloze>,
          ],
          [
            'fun x -> x *. 3',
            'La multiplication flottante (*.) exige deux float, mais 3 est un littéral int (il faudrait 3.).',
            <Cloze key="i3" active={cloze}>ERREUR (float vs int)</Cloze>,
          ],
          [
            'fun x -> print_int x; x + 1',
            'print_int impose x : int et renvoie unit (valide avant le point-virgule) ; le résultat x + 1 est un int.',
            <Cloze key="i4" active={cloze}>int -&gt; int</Cloze>,
          ],
          [
            '(fun x y -> x + y) 3',
            'La fonction de type int -> int -> int est appliquée partiellement à l’entier 3 ; il reste un paramètre int.',
            <Cloze key="i5" active={cloze}>int -&gt; int</Cloze>,
          ],
          [
            'fun f x -> f (f x)',
            'f prend x : t_x et retourne t_1, puis f reprend t_1 et retourne t_2 ; l’unification impose t_x = t_1 = t_2.',
            <Cloze key="i6" active={cloze}>('a -&gt; 'a) -&gt; 'a -&gt; 'a</Cloze>,
          ],
          [
            'fun f x -> let y = f x in (x, y)',
            'x : \'a et f : \'a -> \'b produisent y : \'b ; le couple final (x, y) a donc pour type \'a * \'b.',
            <Cloze key="i7" active={cloze}>('a -&gt; 'b) -&gt; 'a -&gt; 'a * 'b</Cloze>,
          ],
          [
            'if (x = 3) then 2',
            'Une conditionnelle sans branche else doit renvoyer unit, mais la branche then renvoie l’entier 2.',
            <Cloze key="i8" active={cloze}>ERREUR (int vs unit)</Cloze>,
          ],
          [
            'if p x then f x else y',
            'p x impose p : \'a -> bool ; les deux branches doivent avoir le même type \'b, donc f : \'a -> \'b et y : \'b.',
            <Cloze key="i9" active={cloze}>'b</Cloze>,
          ],
        ]}
      />

      <Callout type="trap" title="Piège classique (TD 3, exercice 1 Q5) : construire une expression de type (int -> int) -> int">
        <p>
          Une erreur très fréquente consiste à proposer <code>fun f -&gt; f 0</code>. Cette expression fonctionne bien
          avec une fonction <code>int -&gt; int</code>, mais son <strong>type le plus général</strong> est{' '}
          <strong><code>(int -&gt; 'a) -&gt; 'a</code></strong>, car rien n’oblige le résultat de <code>f 0</code> à
          être un entier. Pour contraindre également le type de retour à <code>int</code>, il faut l’utiliser dans une
          opération entière, par exemple{' '}
          <Cloze active={cloze}>
            <code>fun f -&gt; f 0 + 1</code>
          </Cloze>{' '}
          ou encore <code>fun f -&gt; f (f 0)</code>.
        </p>
      </Callout>
    </section>

    {/* 02 - Types sommes (Variants) & Examen 2018 */}
    <section className="space-y-5">
      <SectionHeading
        id="p3-variants"
        num="02"
        title="Types sommes (variants), alias de types et filtrage exhaustif"
        subtitle="TD 3, exercice 3 (Examen 2018) — Modéliser proprement des données hétérogènes comme des points 2D et 3D."
      />

      <CourseBlock title="Distinguer un alias de type et un type somme (variant)">
        <p>
          En OCaml, le mot-clé <code>type</code> permet d’abord de définir un <strong>alias</strong> (ou synonyme) pour
          rendre les signatures plus lisibles : écrire <code>type point2D = float * float</code> ne crée pas un nouveau
          type distinct, mais donne un nom parlant à un couple de flottants.
        </p>
        <p>
          Pour réunir plusieurs formes alternatives au sein d’un même type (par exemple un point pouvant être soit en 2D,
          soit en 3D), on définit un <strong>type somme</strong> (aussi appelé <em>variant</em> ou type algébrique).
          Chaque branche commence par un <strong>constructeur débutant obligatoirement par une majuscule</strong>{' '}
          (comme <code>P2D</code> et <code>P3D</code>), suivi éventuellement de <code>of</code> et du type des données
          embarquées. L’avantage majeur du filtrage par motif (<code>match ... with</code>) sur un type somme est que
          le compilateur vérifie statiquement l’<strong>exhaustivité</strong> : il vous avertit aussitôt si vous
          oubliez un constructeur.
        </p>
      </CourseBlock>

      <WorkedExample
        tag="TD 3 · Exercice 3 (Examen 2018)"
        title="Modéliser des points 2D/3D, projeter sur le plan et calculer une distance"
        prompt={
          <p>
            Définissez les alias <code>point2D</code> et <code>point3D</code>, le type somme <code>point</code>, la
            fonction <code>projette : point -&gt; point2D</code> qui projette tout point sur le plan (Oxy), ainsi que
            la fonction <code>distance : point -&gt; point -&gt; float</code> en gérant explicitement le cas de deux
            points de dimensions différentes.
          </p>
        }
      >
        <CodeBlock
          label="OCaml — Variants et filtrage exhaustif (Examen 2018)"
          langColor="text-amber-200"
          code={`type point2D = float * float
type point3D = float * float * float
type point =
  | P2D of point2D
  | P3D of point3D

let projette = function
  | P2D p -> p
  | P3D (x, y, _) -> (x, y)

let distance p1 p2 =
  match (p1, p2) with
  | P2D (x1, y1), P2D (x2, y2) ->
      let dx = x1 -. x2 and dy = y1 -. y2 in
      sqrt (dx *. dx +. dy *. dy)
  | P3D (x1, y1, z1), P3D (x2, y2, z2) ->
      let dx = x1 -. x2 and dy = y1 -. y2 and dz = z1 -. z2 in
      sqrt (dx *. dx +. dy *. dy +. dz *. dz)
  | P2D _, P3D _ | P3D _, P2D _ ->
      invalid_arg "distance : points de dimensions incompatibles"`}
        />
        <p>
          <strong>Conseil de rédaction pour l’examen :</strong> justifiez toujours explicitement la stratégie retenue
          pour le cas mixte (un point 2D et un point 3D). Lever <code>invalid_arg</code> est le choix le plus rigoureux
          lorsque l’énoncé ne précise pas de convention ; on pourrait aussi plonger un point 2D <code>(x, y)</code> en{' '}
          <code>(x, y, 0.)</code> à condition de l’expliquer clairement.
        </p>
      </WorkedExample>
    </section>

    {/* 03 - Type option & Monade */}
    <section className="space-y-5">
      <SectionHeading
        id="p3-option"
        num="03"
        title="Le type polymorphe ’a option : bind, compose et map_filter"
        subtitle="TD 3, exercice 4 — Encoder proprement l’échec ou l’absence de valeur dans le système de types plutôt que de lever des exceptions."
      />

      <CourseBlock title="Pourquoi préférer le type ’a option aux valeurs sentinelles ou aux exceptions ?">
        <p>
          De nombreuses opérations mathématiques ou algorithmiques sont des <strong>fonctions partielles</strong> : la
          division échoue lorsque le dénominateur est nul, la racine carrée n’est pas définie sur les réels négatifs, et
          la recherche dans une liste peut ne rien trouver. Plutôt que de renvoyer une valeur arbitraire (comme{' '}
          <code>-1</code>) ou d’interrompre brutalement le programme avec une exception, OCaml propose le type somme
          polymorphe standard <code>'a option</code>.
        </p>
        <p>
          Une valeur de type <code>'a option</code> vaut soit <code>None</code> (absence de résultat ou échec), soit{' '}
          <code>Some v</code> (succès contenant la valeur <code>v : 'a</code>). Le compilateur oblige alors tout appelant
          à filtrer explicitement les deux cas. Pour enchaîner proprement plusieurs calculs susceptibles d’échouer sans
          imbriquer des <code>match</code> à l’infini, on introduit deux combinateurs fondamentaux issus de la théorie
          des monades : <strong><code>bind</code></strong> et la composition de Kleisli <strong><code>compose</code></strong>.
        </p>
      </CourseBlock>

      <CodeBlock
        label="Définition du type option dans la bibliothèque standard OCaml"
        langColor="text-amber-200"
        code={`type 'a option =
  | None
  | Some of 'a`}
      />

      <SheetTable
        headers={['Fonction', 'Signature exacte', 'Comportement et utilité']}
        monoCols={[0, 1]}
        rows={[
          [
            'racine_option',
            'float -> float option',
            'Renvoie Some (sqrt x) lorsque x >= 0., et None si x est strictement négatif.',
          ],
          [
            'div_option',
            'float -> float -> float option',
            'Renvoie Some (x /. y) lorsque y <> 0., et None en cas de division par zéro.',
          ],
          [
            'bind',
            <Cloze key="b" active={cloze}>'a option -&gt; ('a -&gt; 'b option) -&gt; 'b option</Cloze>,
            'Chaîne un résultat optionnel avec une fonction pouvant échouer : propage automatiquement None, ou applique la fonction à la valeur déballée.',
          ],
          [
            'compose',
            <Cloze key="c" active={cloze}>('a -&gt; 'b option) -&gt; ('b -&gt; 'c option) -&gt; 'a -&gt; 'c option</Cloze>,
            'Compose deux fonctions partielles (composition de Kleisli) : compose f g x équivaut directement à bind (f x) g.',
          ],
          [
            'filter_option',
            "'a option list -> 'a list",
            'Parcourt une liste d’options, élimine tous les None et extrait les valeurs contenues dans chaque Some x.',
          ],
          [
            'map_filter',
            "('a -> 'b option) -> 'a list -> 'b list",
            'Applique une fonction partielle f à chaque élément d’une liste et ne conserve que les résultats valides en une seule passe.',
          ],
        ]}
      />

      <WorkedExample
        tag="TD 3 · Exercice 4 (Questions 3 à 5)"
        title="Composer div_option et racine_option avec bind et compose"
        prompt={
          <p>
            Écrivez la fonction <code>bind</code>, puis définissez <code>compose</code> à l’aide de <code>bind</code>.
            Utilisez ensuite <code>compose</code> et l’application partielle pour implémenter{' '}
            <code>div_racine_option : float -&gt; float -&gt; float option</code> calculant{' '}
            <MathFormula tex="\sqrt{x / y}" /> en toute sécurité.
          </p>
        }
      >
        <CodeBlock
          label="OCaml — Chaînage de calculs partiels avec option"
          langColor="text-amber-200"
          code={`let bind x f =
  match x with
  | None -> None
  | Some a -> f a

let compose f g x = bind (f x) g

(* Grâce à l'application partielle, (div_option x) a pour type float -> float option *)
let div_racine_option x y =
  compose (div_option x) racine_option y`}
        />
        <p>
          Vérifions le comportement sur les quatre cas limites : <code>div_racine_option 9. 4.</code> renvoie{' '}
          <code>Some 1.5</code> ; <code>div_racine_option 9. 0.</code> renvoie <code>None</code> dès la division ;{' '}
          <code>div_racine_option (-9.) 4.</code> obtient <code>Some (-2.25)</code> puis échoue dans la racine en
          renvoyant <code>None</code> ; enfin, <code>div_racine_option (-9.) (-4.)</code> obtient{' '}
          <code>Some 2.25</code> puis renvoie <code>Some 1.5</code>.
        </p>
      </WorkedExample>

      <MiniExercise
        title="Inférence de composition et écriture directe de map_filter"
        prompt={
          <ol className="list-decimal pl-5 space-y-1">
            <li>
              Déterminez le type le plus général de l’expression <code>fun f g x -&gt; g (f x)</code>.
            </li>
            <li>
              Écrivez directement la fonction récursive <code>map_filter</code> sans appeler <code>filter_option</code>,
              puis déduisez en une ligne <code>racine_liste : float list -&gt; float list</code>.
            </li>
          </ol>
        }
        solution={
          <div className="space-y-2.5">
            <p>
              <strong>1. Inférence de type :</strong> on attribue <code>x : 'a</code>. Comme <code>f</code> s’applique à{' '}
              <code>x</code>, on a <code>f : 'a -&gt; 'b</code> et <code>f x : 'b</code>. Comme <code>g</code>{' '}
              s’applique à <code>f x</code>, on a <code>g : 'b -&gt; 'c</code>. Le type principal est donc{' '}
              <strong><code>('a -&gt; 'b) -&gt; ('b -&gt; 'c) -&gt; 'a -&gt; 'c</code></strong>.
            </p>
            <p>
              <strong>2. Implémentation de <code>map_filter</code> et <code>racine_liste</code> :</strong>
            </p>
            <CodeBlock
              langColor="text-emerald-200"
              code={`let rec map_filter f = function
  | [] -> []
  | t :: q ->
      match f t with
      | None -> map_filter f q
      | Some y -> y :: map_filter f q

let racine_liste = map_filter racine_option`}
            />
          </div>
        }
      />
    </section>
  </div>
);
