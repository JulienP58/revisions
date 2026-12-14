import React from 'react';
import {
  Callout,
  CodeBlock,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { Cloze } from '../../Cloze';
import { MathFormula } from '../../MathText';

export const PfSheet3: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 01 - Inférence de types Hindley-Milner */}
    <SectionHeading
      id="p3-inference"
      num="01"
      title="Inférence de types (Hindley-Milner) & Polymorphisme"
      subtitle="TD 3 Ex 1 & Ex 2 — Méthode systématique par équations de contraintes"
    />

    <Callout type="method" title="Méthode infaillible en 4 étapes pour inférer un type en examen">
      <ol className="list-decimal pl-5 space-y-1">
        <li>
          Attribuer une variable de type fraîche (<code>'a</code>, <code>'b</code>, <code>t_1</code>…) à chaque
          paramètre et variable libre.
        </li>
        <li>
          Traduire chaque opération en <strong>équations de contraintes</strong> :
          <ul className="list-disc pl-5 mt-1 space-y-0.5">
            <li>
              Application <code>e1 e2</code> ⇒ <code>type(e1) = type(e2) -&gt; t_res</code>.
            </li>
            <li>
              Conditionnelle <code>if c then e1 else e2</code> ⇒ <code>type(c) = bool</code> et{' '}
              <code>type(e1) = type(e2) = t_res</code>.
            </li>
            <li>
              Conditionnelle <code>if c then e1</code> (sans <code>else</code>) ⇒ <code>type(c) = bool</code> et{' '}
              <code>type(e1) = unit</code>.
            </li>
            <li>
              Séquence <code>e1 ; e2</code> ⇒ <code>type(e1) = unit</code> et <code>type(e1 ; e2) = type(e2)</code>.
            </li>
          </ul>
        </li>
        <li>
          Résoudre (unifier) les équations. Si conflit (ex. <code>int = float</code>, <code>bool = int</code>) ou cycle
          (<code>'a = 'a list</code>) ⇒ <strong>ERREUR de type</strong> !
        </li>
        <li>
          Généraliser les variables libres restantes (renommer en <code>'a, 'b, 'c</code>) pour obtenir le{' '}
          <strong>type principal (le plus général)</strong>.
        </li>
      </ol>
    </Callout>

    <SheetTable
      headers={['Expression (TD 3 Ex 2)', 'Contraintes clés', 'Type inféré / Erreur']}
      monoCols={[0, 2]}
      rows={[
        ['not 0', 'not : bool -> bool mais 0 : int', <Cloze key="i1" active={cloze}>ERREUR (bool vs int)</Cloze>],
        ["'a' ^ \"bcd\"", '(^) : string -> string -> string mais \'a\' : char', <Cloze key="i2" active={cloze}>ERREUR (string vs char)</Cloze>],
        ['fun x -> x *. 3', '(*. ) : float -> float -> float mais 3 : int', <Cloze key="i3" active={cloze}>ERREUR (float vs int)</Cloze>],
        ['fun x -> print_int x; x + 1', 'x : int, print_int x : unit, retour x + 1 : int', <Cloze key="i4" active={cloze}>int -&gt; int</Cloze>],
        ['(fun x y -> x + y) 3', 'Application partielle de int -> int -> int à 3', <Cloze key="i5" active={cloze}>int -&gt; int</Cloze>],
        ['fun f x -> f (f x)', 'f : t_x -> t_1 ET f : t_1 -> t_2 ⇒ t_x = t_1 = t_2', <Cloze key="i6" active={cloze}>('a -&gt; 'a) -&gt; 'a -&gt; 'a</Cloze>],
        ['fun f x -> let y = f x in (x, y)', 'x : \'a, f : \'a -> \'b, y : \'b', <Cloze key="i7" active={cloze}>('a -&gt; 'b) -&gt; 'a -&gt; 'a * 'b</Cloze>],
        ['if (x = 3) then 2', 'Sans else ⇒ then doit être unit, or 2 : int', <Cloze key="i8" active={cloze}>ERREUR (int vs unit)</Cloze>],
        ['if p x then f x else y', 'x : \'a, p : \'a -> bool, f : \'a -> \'b, y : \'b', <Cloze key="i9" active={cloze}>'b</Cloze>],
      ]}
    />

    <Callout type="trap" title="Piège TD 3 Ex 1 Q5 : construire une expression de type (int -> int) -> int">
      <p>
        Attention : <code>fun f -&gt; f 0</code> a pour type le plus général{' '}
        <strong><code>(int -&gt; 'a) -&gt; 'a</code></strong> (car rien ne contraint la sortie de <code>f</code> à
        être <code>int</code>) ! Il faut contraindre aussi le retour, par exemple{' '}
        <Cloze active={cloze}>
          <code>fun f -&gt; f 0 + 1</code>
        </Cloze>{' '}
        (ou <code>fun f -&gt; f (f 0)</code>).
      </p>
    </Callout>

    {/* 02 - Types sommes (Variants) & Examen 2018 */}
    <SectionHeading
      id="p3-variants"
      num="02"
      title="Types sommes (Variants), Alias & Filtrage de motifs"
      subtitle="TD 3 Ex 3 (Examen 2018) — Modéliser des points 2D et 3D avec gestion propre des exceptions"
    />

    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
      Un <strong>type somme (variant)</strong> réunit plusieurs formes possibles distinguées par des{' '}
      <strong>constructeurs commençant par une majuscule</strong>. Le filtrage <code>match ... with</code> garantit
      statiquement que tous les cas sont couverts.
    </p>

    <WorkedExample
      tag="TD 3 Ex 3 — Examen 2018"
      title="Points 2D/3D, projection et distance sécurisée"
      prompt={
        <p>
          Définir <code>point2D</code>, <code>point3D</code>, le type somme <code>point</code>, la fonction{' '}
          <code>projette : point -&gt; point2D</code> et <code>distance : point -&gt; point -&gt; float</code> en
          gérant proprement les cas exceptionnels.
        </p>
      }
    >
      <CodeBlock
        label="OCaml — Variants & Filtrage exhaustif (Examen 2018)"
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
        Remarque examen : toujours préciser explicitement le choix retenu pour le cas mixte 2D/3D (ici{' '}
        <code>invalid_arg</code> ; on pourrait aussi plonger <code>(x, y)</code> en <code>(x, y, 0.)</code> si on le
        justifie clairement).
      </p>
    </WorkedExample>

    {/* 03 - Type option & Monade */}
    <SectionHeading
      id="p3-option"
      num="03"
      title="Le type 'a option : bind, compose & map_filter"
      subtitle="TD 3 Ex 4 (inspiré de Bartosz Milewski) — Gérer l’absence de valeur dans le système de types"
    />

    <CodeBlock
      label="Définition standard d'OCaml"
      langColor="text-amber-200"
      code={`type 'a option =
  | None
  | Some of 'a`}
    />

    <SheetTable
      headers={['Fonction', 'Signature exacte', 'Rôle']}
      monoCols={[0, 1]}
      rows={[
        ['racine_option', 'float -> float option', 'Some (sqrt x) si x >= 0., sinon None'],
        ['div_option', 'float -> float -> float option', 'Some (x /. y) si y <> 0., sinon None'],
        [
          'bind',
          <Cloze key="b" active={cloze}>'a option -&gt; ('a -&gt; 'b option) -&gt; 'b option</Cloze>,
          'Chaîne une valeur optionnelle avec une fonction pouvant échouer (propage None)',
        ],
        [
          'compose',
          <Cloze key="c" active={cloze}>('a -&gt; 'b option) -&gt; ('b -&gt; 'c option) -&gt; 'a -&gt; 'c option</Cloze>,
          'Composition de Kleisli : compose f g x = bind (f x) g',
        ],
        ['filter_option', "'a option list -> 'a list", 'Supprime les None et déballe les Some x'],
        ['map_filter', "('a -> 'b option) -> 'a list -> 'b list", 'Applique f et filtre les None en une passe'],
      ]}
    />

    <WorkedExample
      tag="TD 3 Ex 4 Q3–Q5"
      title="Composer div_option et racine_option avec bind & compose"
      prompt={
        <p>
          Écrire <code>bind</code>, puis <code>compose</code> (en utilisant <code>bind</code>), puis{' '}
          <code>div_racine_option : float -&gt; float -&gt; float option</code> calculant{' '}
          <MathFormula tex="\sqrt{x/y}" /> grâce à <code>compose</code>.
        </p>
      }
    >
      <CodeBlock
        label="OCaml — Monade option"
        langColor="text-amber-200"
        code={`let bind x f =
  match x with
  | None -> None
  | Some a -> f a

let compose f g x = bind (f x) g

(* Application partielle : (div_option x) : float -> float option *)
let div_racine_option x y =
  compose (div_option x) racine_option y`}
      />
      <p>
        Tests : <code>div_racine_option 9. 4. = Some 1.5</code>, <code>div_racine_option 9. 0. = None</code>,{' '}
        <code>div_racine_option (-9.) 4. = None</code>, et <code>div_racine_option (-9.) (-4.) = Some 1.5</code> !
      </p>
    </WorkedExample>

    <MiniExercise
      title="Inférence & map_filter"
      prompt={
        <p>
          1) Quel est le type le plus général de <code>fun f g x -&gt; g (f x)</code> ?<br />
          2) Écrire <code>map_filter</code> sans utiliser <code>filter_option</code>, puis <code>racine_liste</code> en
          une ligne.
        </p>
      }
      solution={
        <div className="space-y-2">
          <p>
            1) <code>x : 'a</code>, <code>f : 'a -&gt; 'b</code>, <code>g : 'b -&gt; 'c</code> ⇒{' '}
            <code>('a -&gt; 'b) -&gt; ('b -&gt; 'c) -&gt; 'a -&gt; 'c</code>.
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
  </div>
);
