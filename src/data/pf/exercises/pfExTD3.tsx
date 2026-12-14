import { PfWorkedExercise } from './pfExTypes';
import { ExCode, ExTable, ResultBanner } from '../../exercises/exPrimitives';
import { MathFormula } from '../../../components/MathText';

export const PF_EX_TD3: PfWorkedExercise[] = [
  {
    id: 'pf-td3-ex1',
    group: 'td3',
    moduleId: 'p3',
    ref: 'TD 3 · Ex 1',
    title: 'Construire une expression sans annotation pour 8 types donnés',
    prompt: (
      <p>
        Pour chacun des 8 types suivants, écrire une expression OCaml <strong>sans annotation de type</strong> et sans
        variables libres (hors fonctions prédéfinies) dont le type le plus général inféré est exactement celui demandé :
        1) <code>int</code> · 2) <code>int -&gt; int</code> · 3) <code>char -&gt; int</code> · 4){' '}
        <code>float -&gt; int</code> · 5) <code>(int -&gt; int) -&gt; int</code> · 6){' '}
        <code>int -&gt; int -&gt; int</code> · 7) <code>'a -&gt; 'b -&gt; 'a</code> · 8){' '}
        <code>('a -&gt; 'b) -&gt; ('b -&gt; 'c) -&gt; 'a -&gt; 'c</code>.
      </p>
    ),
    steps: [
      {
        title: 'Q1 à Q4 — Types monomorphes simples',
        body: (
          <ExTable
            headers={['#', 'Type demandé', 'Expression OCaml valide', 'Pourquoi le type est exact']}
            monoCols={[1, 2]}
            rows={[
              ['1', 'int', '0  (ou 42)', 'Littéral entier'],
              ['2', 'int -> int', 'fun x -> x + 1', '+ contraint x : int et le retour : int'],
              ['3', 'char -> int', 'Char.code  (ou fun c -> Char.code c)', 'Code ASCII prédéfini : char -> int'],
              ['4', 'float -> int', 'int_of_float', 'Conversion prédéfinie : float -> int'],
            ]}
          />
        ),
      },
      {
        title: 'Q5 à Q8 — Ordre supérieur & Polymorphisme (attention au piège Q5 !)',
        body: (
          <div className="space-y-2">
            <ExTable
              headers={['#', 'Type demandé', 'Expression OCaml valide', 'Justification / Piège']}
              monoCols={[1, 2]}
              rows={[
                [
                  '5',
                  '(int -> int) -> int',
                  'fun f -> f 0 + 1',
                  'PIÈGE : `fun f -> f 0` donnerait `(int -> \'a) -> \'a` ! Il faut contraindre AUSSI la sortie avec `+ 1` (ou `fun f -> f (f 0)`).',
                ],
                ['6', 'int -> int -> int', '(+)  ou  fun x y -> x + y', 'Addition entière curryfiée'],
                ['7', "'a -> 'b -> 'a", 'fun x y -> x', 'Combinateur K : ignore y sans contraindre son type'],
                [
                  '8',
                  "('a -> 'b) -> ('b -> 'c) -> 'a -> 'c",
                  'fun f g x -> g (f x)',
                  'Composition directe : x : \'a, f x : \'b, g (f x) : \'c',
                ],
              ]}
            />
          </div>
        ),
      },
    ],
  },
  {
    id: 'pf-td3-ex2',
    group: 'td3',
    moduleId: 'p3',
    ref: 'TD 3 · Ex 2',
    title: 'Inférence de types : 11 expressions closes + 3 avec variables libres',
    prompt: (
      <p>
        Déterminer le type le plus général inféré par OCaml (ou expliquer l’erreur de typage en explicitant les
        contraintes incompatibles) pour les 11 expressions sans variables libres et les 3 expressions avec variables
        libres du TD 3.
      </p>
    ),
    steps: [
      {
        title: 'Partie A (1 à 6) — Expressions sans variables libres',
        body: (
          <ExTable
            headers={['#', 'Expression', 'Contraintes & Justification', 'Résultat']}
            monoCols={[1, 3]}
            rows={[
              ['1', '1 + 43', '(+) : int -> int -> int ; 1 : int, 43 : int', 'int'],
              ['2', 'not 0', 'not : bool -> bool ; 0 : int ⇒ conflit bool ≠ int', 'ERREUR DE TYPE'],
              ['3', "'a' ^ \"bcd\"", '(^) : string -> string -> string ; \'a\' : char ⇒ char ≠ string', 'ERREUR DE TYPE'],
              [
                '4',
                'fun x -> print_int x; x + 1',
                'print_int : int -> unit ⇒ x : int ; e1 de `;` est bien unit ; retour x + 1 : int',
                'int -> int',
              ],
              ['5', 'fun x y -> x + y', '(+) contraint x : int et y : int ; retour int', 'int -> int -> int'],
              [
                '6',
                '(fun x y -> x + y) 3',
                'Application partielle de (int -> int -> int) à 3 : int',
                'int -> int',
              ],
            ]}
          />
        ),
      },
      {
        title: 'Partie A (7 à 11) — Polymorphisme & contraintes sur fonctions',
        body: (
          <ExTable
            headers={['#', 'Expression', 'Contraintes & Justification', 'Résultat']}
            monoCols={[1, 3]}
            rows={[
              ['7', 'fun x -> x *. 3', '(*. ) : float -> float -> float ; mais 3 : int ≠ float !', 'ERREUR DE TYPE'],
              ['8', 'fun x -> x', 'Aucune contrainte sur x : \'a', "'a -> 'a"],
              ['9', 'fun x y -> (y, x)', 'x : \'a, y : \'b indépendants ; couple (y, x) : \'b * \'a', "'a -> 'b -> 'b * 'a"],
              [
                '10',
                'fun f x -> f (f x)',
                'x : \'a, f : \'a -> \'b ⇒ f x : \'b ; ré-appliqué à f ⇒ \'b = \'a !',
                "('a -> 'a) -> 'a -> 'a",
              ],
              [
                '11',
                'fun f x -> let y = f x in (x, y)',
                'x : \'a, f : \'a -> \'b ⇒ y : \'b ; couple (x, y) : \'a * \'b',
                "('a -> 'b) -> 'a -> 'a * 'b",
              ],
            ]}
          />
        ),
      },
      {
        title: 'Partie B (1 à 3) — Expressions avec variables libres',
        body: (
          <div className="space-y-2">
            <ExTable
              headers={['#', 'Expression', 'Contraintes sur variables libres', 'Type global']}
              monoCols={[1, 2, 3]}
              rows={[
                [
                  '1',
                  'if x then y else z + 1',
                  'x : bool (condition) ; z : int (via + 1) ; y : int (même type que else)',
                  'int',
                ],
                [
                  '2',
                  'if (x = 3) then 2',
                  'x : int ; SANS else, la branche then DOIT avoir type unit ! Or 2 : int ≠ unit',
                  'ERREUR DE TYPE',
                ],
                [
                  '3',
                  'if p x then f x else y',
                  "x : 'a ; p : 'a -> bool ; f : 'a -> 'b ; y : 'b (branches identiques)",
                  "'b",
                ],
              ]}
            />
          </div>
        ),
      },
    ],
  },
  {
    id: 'pf-td3-ex3',
    group: 'td3',
    moduleId: 'p3',
    ref: 'TD 3 · Ex 3',
    isExam: true,
    examLabel: 'Examen 2018',
    title: 'Géométrie 2D–3D : variants, projection, distance & diamètre d’un polygone',
    prompt: (
      <p>
        <strong>Extrait Examen 2018</strong> (gestion soignée des cas exceptionnels) : 1–3) Types <code>point2D</code>,{' '}
        <code>point3D</code> et type somme <code>point</code> ; 4) <code>projette : point -&gt; point2D</code> ; 5){' '}
        <code>distance : point -&gt; point -&gt; float</code> ; 6) <code>type polygone</code> ; 7){' '}
        <code>diametre : polygone -&gt; float</code>.
      </p>
    ),
    steps: [
      {
        title: 'Q1 à Q3 — Définitions des types point2D, point3D et point',
        body: (
          <ExCode
            color="text-amber-200"
            code={`type point2D = float * float
type point3D = float * float * float
type point =
  | P2D of point2D
  | P3D of point3D`}
          />
        ),
      },
      {
        title: 'Q4 — Projection 2D : projette : point -> point2D',
        body: (
          <ExCode
            color="text-amber-200"
            code={`let projette = function
  | P2D p -> p
  | P3D (x, y, _) -> (x, y)`}
          />
        ),
      },
      {
        title: 'Q5 — distance : point -> point -> float (et gestion du cas mixte 2D/3D)',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`let distance_2d (x1, y1) (x2, y2) =
  let dx = x1 -. x2 and dy = y1 -. y2 in
  sqrt (dx *. dx +. dy *. dy)

let distance p1 p2 =
  match (p1, p2) with
  | P2D q1, P2D q2 -> distance_2d q1 q2
  | P3D (x1, y1, z1), P3D (x2, y2, z2) ->
      let dx = x1 -. x2 and dy = y1 -. y2 and dz = z1 -. z2 in
      sqrt (dx *. dx +. dy *. dy +. dz *. dz)
  | P2D _, P3D _ | P3D _, P2D _ ->
      invalid_arg "distance : impossible de comparer un point 2D et un point 3D"`}
            />
            <p>
              <strong>Cas exceptionnel :</strong> comparer un point 2D et un point 3D n’a pas de sens canonique ⇒ on
              lève <code>invalid_arg</code>. (On évite ainsi un motif non exhaustif et toute ambiguïté silencieuse.)
            </p>
          </div>
        ),
      },
      {
        title: 'Q6 & Q7 — type polygone & diametre : polygone -> float',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`type polygone = point2D list

(* Distance maximale entre un point p et tous les points de la liste l *)
let rec max_dist_point p acc = function
  | [] -> acc
  | q :: reste -> max_dist_point p (max acc (distance_2d p q)) reste

let diametre poly =
  match poly with
  | [] -> invalid_arg "diametre : polygone vide"
  | [_] -> 0.0   (* ou invalid_arg selon la convention adoptée *)
  | _ ->
      let rec aux best = function
        | [] | [_] -> best
        | p :: reste ->
            let best' = max_dist_point p best reste in
            aux best' reste
      in
      aux 0.0 poly`}
            />
            <p>
              <strong>Analyse :</strong> on ne compare chaque paire non ordonnée <code>(p, q)</code> qu’une seule fois
              (en comparant <code>p</code> uniquement à sa queue <code>reste</code>) ⇒{' '}
              <MathFormula tex="\frac{n(n-1)}{2}" /> appels à{' '}
              <code>distance_2d</code>, complexité <strong>O(n²)</strong> en temps et <strong>O(1)</strong> en pile
              (les deux fonctions auxiliaires sont récursives terminales !).
            </p>
          </div>
        ),
      },
    ],
  },
  {
    id: 'pf-td3-ex4',
    group: 'td3',
    moduleId: 'p3',
    ref: 'TD 3 · Ex 4',
    title: 'Type option, Monade (bind, compose) & map_filter (Milewski)',
    prompt: (
      <p>
        Avec <code>type 'a option = None | Some of 'a</code> : 1) <code>racine_option</code> ; 2){' '}
        <code>div_option</code> ; 3) <code>bind</code> ; 4) <code>compose</code> (version directe puis avec{' '}
        <code>bind</code>) ; 5) <code>div_racine_option</code> via <code>compose</code> ; 6) <code>filter_option</code> ;
        7) <code>map_filter</code> sans <code>filter_option</code> ; 8) <code>racine_liste</code>.
      </p>
    ),
    steps: [
      {
        title: 'Q1 & Q2 — racine_option et div_option',
        body: (
          <ExCode
            color="text-amber-200"
            code={`(* racine_option : float -> float option *)
let racine_option x =
  if x >= 0. then Some (sqrt x) else None

(* div_option : float -> float -> float option *)
let div_option x y =
  if y <> 0. then Some (x /. y) else None`}
          />
        ),
      },
      {
        title: 'Q3 — bind : \'a option -> (\'a -> \'b option) -> \'b option',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`let bind x f =
  match x with
  | None -> None
  | Some a -> f a`}
            />
            <p>
              Si <code>x</code> est <code>None</code>, l’échec est propagé immédiatement. Sinon, on déballe{' '}
              <code>a</code> et on lui applique <code>f</code> (qui renvoie déjà un <code>'b option</code>).
            </p>
          </div>
        ),
      },
      {
        title: 'Q4 — compose : (\'a -> \'b option) -> (\'b -> \'c option) -> \'a -> \'c option (2 versions)',
        body: (
          <div className="grid gap-2 md:grid-cols-2">
            <ExCode
              label="Version 1 : directe"
              color="text-amber-200"
              code={`let compose_directe f g x =
  match f x with
  | None -> None
  | Some b -> g b`}
            />
            <ExCode
              label="Version 2 : avec bind"
              color="text-emerald-200"
              code={`let compose f g x =
  bind (f x) g`}
            />
          </div>
        ),
      },
      {
        title: 'Q5 — div_racine_option : float -> float -> float option via compose',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`(* (div_option x) a pour type : float -> float option ! *)
let div_racine_option x y =
  compose (div_option x) racine_option y`}
            />
            <p>
              <strong>Astuce clé :</strong> <code>div_option</code> prend 2 flottants, mais en fixant <code>x</code> par
              application partielle, <code>div_option x : float -&gt; float option</code> s’emboîte parfaitement dans{' '}
              <code>compose</code> avec <code>racine_option : float -&gt; float option</code> !
            </p>
            <p className="text-xs text-slate-500">
              Trace : <code>div_racine_option 9. 4.</code> → <code>div_option 9. 4. = Some 2.25</code> →{' '}
              <code>racine_option 2.25 = Some 1.5</code>. Pour <code>y = 0.</code> ou <code>x /. y &lt; 0.</code> →{' '}
              <code>None</code>.
            </p>
          </div>
        ),
      },
      {
        title: 'Q6, Q7 & Q8 — filter_option, map_filter (sans filter_option) & racine_liste',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`(* 6. filter_option : 'a option list -> 'a list *)
let rec filter_option = function
  | [] -> []
  | None :: q -> filter_option q
  | Some x :: q -> x :: filter_option q

(* 7. map_filter : ('a -> 'b option) -> 'a list -> 'b list *)
let rec map_filter f = function
  | [] -> []
  | t :: q ->
      match f t with
      | None -> map_filter f q
      | Some y -> y :: map_filter f q

(* 8. racine_liste : float list -> float list *)
let racine_liste = map_filter racine_option`}
            />
            <ResultBanner>
              Exemple : <code>racine_liste [-4.; 9.; 0.; -1.; 16.]</code> renvoie <code>[3.; 0.; 4.]</code> !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
];
