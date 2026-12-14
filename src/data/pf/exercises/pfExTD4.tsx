import { PfWorkedExercise } from './pfExTypes';
import { ExCode, ExTable, ResultBanner } from '../../exercises/exPrimitives';

export const PF_EX_TD4: PfWorkedExercise[] = [
  {
    id: 'pf-td4-ex1',
    group: 'td4',
    moduleId: 'p4',
    ref: 'TD 4 · Ex 1',
    title: 'Listes et typage : inférence, occurs-check & construction de fonctions',
    prompt: (
      <p>
        <strong>Partie A (sans OCaml) :</strong> donner le type de <code>f1 x y = (x ^ x) :: y</code>,{' '}
        <code>f2 x y z = (x :: y) :: z</code> et <code>f3 x y = x :: y :: x</code>.<br />
        <strong>Partie B :</strong> écrire des fonctions ayant pour types : 1) <code>('a -&gt; 'a) -&gt; 'a list -&gt; 'a</code>,
        2) <code>int list -&gt; int list list -&gt; int list list</code>, 3) <code>int list -&gt; 'a -&gt; 'a list</code>.
      </p>
    ),
    steps: [
      {
        title: 'Partie A — Inférence sur f1, f2 et f3 (piège occurs-check !)',
        body: (
          <ExTable
            headers={['Fonction', 'Contraintes', 'Type inféré']}
            monoCols={[0, 2]}
            rows={[
              ['let f1 x y = (x ^ x) :: y', '(^) impose x : string ; (x ^ x) : string ⇒ y : string list', 'string -> string list -> string list'],
              ['let f2 x y z = (x :: y) :: z', 'x : \'a, y : \'a list ⇒ (x :: y) : \'a list ⇒ z : \'a list list', "'a -> 'a list -> 'a list list -> 'a list list"],
              [
                'let f3 x y = x :: y :: x',
                ':: associe à droite : x :: (y :: x). Donc x est élément (\'a) ET queue (\'a list) ⇒ \'a = \'a list (cycle !)',
                'ERREUR DE TYPE (occurs-check)',
              ],
            ]}
          />
        ),
      },
      {
        title: 'Partie B — Construire des fonctions pour les 3 types demandés',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`(* 1. ('a -> 'a) -> 'a list -> 'a *)
let g1 f l =
  match l with
  | [] -> failwith "liste vide"
  | x :: _ -> f x
(* Remarque : pour un 'a quelconque, impossible d'inventer une valeur sur [] sans exception ! *)

(* 2. int list -> int list list -> int list list *)
let g2 l ll = (0 :: l) :: ll
(* (0 :: l) force l : int list et renvoie int list, donc ll : int list list *)

(* 3. int list -> 'a -> 'a list *)
let g3 l x =
  match l with
  | [] -> [x]
  | n :: _ -> if n > 0 then [x] else []
(* (n > 0) force l : int list ; [x] et [] ont le type 'a list ! *)`}
            />
          </div>
        ),
      },
    ],
  },
  {
    id: 'pf-td4-ex2',
    group: 'td4',
    moduleId: 'p4',
    ref: 'TD 4 · Ex 2',
    title: '5 Fonctions classiques sur listes, Complexité & Optimisation',
    prompt: (
      <p>
        Écrire sans fonctions prédéfinies, donner la complexité et optimiser si besoin : 1){' '}
        <code>longueur : 'a list -&gt; int</code> (note : le PDF contient la petite coquille <code>'a list -&gt; list</code>) ;
        2) <code>concatene</code> ; 3) <code>recherche</code> ; 4) <code>recherche_indice : 'a list -&gt; 'a -&gt; int option</code> ;
        5) <code>renverse</code>.
      </p>
    ),
    steps: [
      {
        title: 'Q1 — longueur : \'a list -> int (O(n) temps, O(1) pile)',
        body: (
          <ExCode
            color="text-emerald-200"
            code={`let longueur l =
  let rec aux acc = function
    | [] -> acc
    | _ :: q -> aux (acc + 1) q
  in
  aux 0 l
(* Complexité : O(n) en temps, O(1) en pile (récursive terminale). *)`}
          />
        ),
      },
      {
        title: 'Q2 — concatene : \'a list -> \'a list -> \'a list (O(|l1|))',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-amber-200"
              code={`let rec concatene l1 l2 =
  match l1 with
  | [] -> l2
  | t :: q -> t :: concatene q l2`}
            />
            <p>
              <strong>Complexité :</strong> <strong>O(|l₁|)</strong> en temps (on ne parcourt jamais <code>l2</code>,
              qui est partagée en O(1) !). C’est optimal car les listes immuables obligent à recopier les maillons de{' '}
              <code>l1</code>.
            </p>
          </div>
        ),
      },
      {
        title: 'Q3 — recherche : \'a list -> \'a -> bool (O(n) pire cas, O(1) meilleur cas)',
        body: (
          <ExCode
            color="text-emerald-200"
            code={`let rec recherche l x =
  match l with
  | [] -> false
  | t :: q -> (t = x) || recherche q x
(* Récursive terminale ! S'arrête dès le 1er élément égal à x grâce à || *)`}
          />
        ),
      },
      {
        title: 'Q4 — recherche_indice : \'a list -> \'a -> int option (O(n), pile O(1))',
        body: (
          <ExCode
            color="text-emerald-200"
            code={`let recherche_indice l x =
  let rec aux i = function
    | [] -> None
    | t :: q -> if t = x then Some i else aux (i + 1) q
  in
  aux 0 l`}
          />
        ),
      },
      {
        title: 'Q5 — renverse : optimisation cruciale de O(n²) à O(n) !',
        body: (
          <div className="space-y-2">
            <div className="grid gap-2 md:grid-cols-2">
              <ExCode
                label="Naïve : O(n²) en temps (MAUVAISE)"
                color="text-rose-200"
                code={`let rec renverse_naive = function
  | [] -> []
  | t :: q -> concatene (renverse_naive q) [t]`}
              />
              <ExCode
                label="Optimisée : O(n) temps, O(1) pile"
                color="text-emerald-200"
                code={`let renverse l =
  let rec aux acc = function
    | [] -> acc
    | t :: q -> aux (t :: acc) q
  in
  aux [] l`}
              />
            </div>
            <ResultBanner>
              La version naïve effectue <code>0 + 1 + ... + (n - 1) = n(n - 1)/2 = O(n²)</code> copies ; la version avec
              accumulateur ne fait que <code>n</code> ajouts <code>::</code> en <code>O(1)</code> ⇒ <strong>O(n)</strong> !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'pf-td4-ex3',
    group: 'td4',
    moduleId: 'p4',
    ref: 'TD 4 · Ex 3',
    title: 'Itérateurs sur listes : List.map, List.fold_left & List.fold_right',
    prompt: (
      <p>
        1) Types exacts de <code>List.map</code>, <code>List.fold_left</code>, <code>List.fold_right</code> ; 2) Écrire{' '}
        <code>somme</code>, <code>decale</code>, <code>longueur</code>, <code>concatene</code> et <code>recherche</code>{' '}
        avec ces itérateurs ; 3) Dérouler <code>recherche</code> et <code>decale</code> sur une liste de longueur ≥ 5 et
        discuter l’efficacité ; 4) Réimplémenter ces trois itérateurs.
      </p>
    ),
    steps: [
      {
        title: 'Q1 — Types exacts des trois itérateurs',
        body: (
          <ExTable
            headers={['Itérateur', 'Type exact OCaml', 'Récursive terminale ?']}
            monoCols={[0, 1]}
            rows={[
              ['List.map', "('a -> 'b) -> 'a list -> 'b list", 'Non (stdlib historique), O(n) temps'],
              ['List.fold_left', "('a -> 'b -> 'a) -> 'a -> 'b list -> 'a", 'OUI — pile O(1) !'],
              ['List.fold_right', "('a -> 'b -> 'b) -> 'a list -> 'b -> 'b", 'NON — pile O(n) (liste avant v !)'],
            ]}
          />
        ),
      },
      {
        title: 'Q2 — Les 5 fonctions écrites via itérateurs',
        body: (
          <ExCode
            color="text-emerald-200"
            code={`let somme l = List.fold_left ( + ) 0 l

let decale l = List.map (fun x -> x + 1) l
(* ou via fold_right : List.fold_right (fun x acc -> (x + 1) :: acc) l [] *)

let longueur l = List.fold_left (fun acc _ -> acc + 1) 0 l

let concatene l1 l2 = List.fold_right (fun x acc -> x :: acc) l1 l2
(* ATTENTION : fold_right (pas fold_left sinon l1 est renversée !) *)

let recherche x l = List.fold_left (fun acc y -> acc || y = x) false l`}
          />
        ),
      },
      {
        title: 'Q3 — Déroulement sur [10; 20; 30; 40; 50] & Discussion d’efficacité',
        body: (
          <div className="space-y-2">
            <ExCode
              label="Déroulement de decale [10; 20; 30; 40; 50]"
              color="text-amber-200"
              code={`List.map (fun x -> x + 1) [10; 20; 30; 40; 50]
= 11 :: (List.map ... [20; 30; 40; 50])
= 11 :: 21 :: 31 :: 41 :: 51 :: []
= [11; 21; 31; 41; 51]`}
            />
            <ExCode
              label="Déroulement de recherche 10 [10; 20; 30; 40; 50]"
              color="text-rose-200"
              code={`fold_left f false [10; 20; 30; 40; 50]
-> fold_left f (false || 10 = 10) [20; 30; 40; 50]  (* acc = true dès le 1er élément ! *)
-> fold_left f (true  || ...)     [30; 40; 50]      (* CONTINUE quand même ! *)
-> fold_left f (true  || ...)     [40; 50]
-> fold_left f (true  || ...)     [50]
-> fold_left f (true  || ...)     []
-> true`}
            />
            <ResultBanner>
              <strong>Conclusion efficacité :</strong> <code>decale</code> est toujours optimale en temps (il faut de
              toute façon visiter les <code>n</code> éléments). En revanche, <code>recherche</code> via{' '}
              <code>fold_left</code> n’est <strong>PAS optimale</strong> dès que <code>x</code> est présent (surtout en
              début de liste) car <code>fold_left</code> parcourt toujours toute la liste en <strong>Θ(n)</strong> sans
              pouvoir s’arrêter tôt ! Elle n’est optimale que lorsque <code>x</code> est absent (ou dernier élément).
            </ResultBanner>
          </div>
        ),
      },
      {
        title: 'Q4 — Réimplémentation de mon_map, mon_fold_left et mon_fold_right',
        body: (
          <ExCode
            color="text-emerald-200"
            code={`let rec mon_map f = function
  | [] -> []
  | t :: q -> f t :: mon_map f q

let rec mon_fold_left f v = function
  | [] -> v
  | t :: q -> mon_fold_left f (f v t) q

let rec mon_fold_right f l v =
  match l with
  | [] -> v
  | t :: q -> f t (mon_fold_right f q v)`}
          />
        ),
      },
    ],
  },
  {
    id: 'pf-td4-ex4',
    group: 'td4',
    moduleId: 'p4',
    ref: 'TD 4 · Ex 4',
    isExam: true,
    examLabel: 'Examen 2022',
    title: 'Listes d’adresses — Gestion du Tas (verifie, alloue, libere)',
    prompt: (
      <div className="space-y-2">
        <p>
          <strong>Extrait Examen 2e session 2022 :</strong> Les zones libres du tas sont représentées par une liste
          triée de couples <code>(adresse, taille)</code> de type <code>(int * int) list</code>, par ex.{' '}
          <code>let test = [(10, 120); (240, 10); (300, 2000)]</code>.
        </p>
        <p>
          <strong>Q1 :</strong> <code>verifie</code> (vérifier absence de chevauchement / validité).{' '}
          <strong>Q2 :</strong> <code>alloue</code> (première place possible / First-Fit, erreur si impossible).{' '}
          <strong>Q3 :</strong> <code>libere</code> (libérer <code>adr</code> de taille <code>t</code> en justifiant
          soigneusement tous les cas particuliers).
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Q1 — verifie : (int * int) list -> bool',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`let rec verifie = function
  | [] -> true
  | [(a, t)] -> a >= 0 && t > 0
  | (a1, t1) :: ((a2, t2) :: _ as suite) ->
      a1 >= 0 && t1 > 0 && a1 + t1 <= a2 && verifie suite`}
            />
            <p>
              <strong>Points d’attention :</strong>
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                On vérifie <code>a1 &gt;= 0</code> et <code>t1 &gt; 0</code> (une zone libre ne peut pas avoir taille
                nulle ou négative), et <code>a1 + t1 &lt;= a2</code> (la zone 1 finit avant le début de la zone 2).
              </li>
              <li>
                <strong>Piège classique :</strong> on rappelle <code>verifie ((a2, t2) :: q)</code> (noté{' '}
                <code>suite</code>) et surtout PAS <code>verifie q</code>, sinon on oublierait de tester le couple 2
                contre le couple 3 !
              </li>
              <li>
                Test de l’énoncé : sur <code>[(10, 300); (240, 10); (300, 2000)]</code>, <code>10 + 300 = 310 &gt; 240</code>{' '}
                ⇒ <code>false</code>.
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: 'Q2 — alloue : int -> (int * int) list -> (int * int) list',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`let rec alloue taille l =
  if taille <= 0 then invalid_arg "alloue : taille doit être > 0"
  else
    match l with
    | [] -> failwith "alloue : mémoire insuffisante"
    | (a, t) :: q ->
        if t < taille then
          (a, t) :: alloue taille q
        else if t = taille then
          q                                (* Bloc entièrement consommé : on le supprime ! *)
        else
          (a + taille, t - taille) :: q    (* On découpe au début du bloc *)`}
            />
            <p>
              <strong>Traces sur <code>test = [(10, 120); (240, 10); (300, 2000)]</code> :</strong>
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <code>alloue 200 test</code> ⇒ <code>[(10, 120); (240, 10); (500, 1800)]</code> (note : le PDF affiche
                par coquille <code>(0, 120)</code> dans l’exemple alors que <code>test</code> commençait à <code>(10, 120)</code>).
              </li>
              <li>
                <code>alloue 120 test</code> ⇒ <code>[(240, 10); (300, 2000)]</code> (le bloc exact est retiré).
              </li>
              <li>
                <code>alloue 3000 test</code> ⇒ <code>Exception: Failure "alloue : mémoire insuffisante"</code>.
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: 'Q3 — libere : int -> int -> (int * int) list -> (int * int) list (avec fusions !)',
        body: (
          <div className="space-y-2">
            <p>
              <strong>Les 5 cas particuliers à justifier soigneusement sur sa copie :</strong>
            </p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>
                <strong>Paramètres invalides :</strong> <code>adr &lt; 0</code> ou <code>t &lt;= 0</code> ⇒{' '}
                <code>invalid_arg</code>.
              </li>
              <li>
                <strong>Chevauchement (double-free) :</strong> si la zone <code>[adr, adr+t[</code> coupe un bloc déjà
                libre (<code>adr &lt; a + ta</code> et <code>adr + t &gt; a</code>) ⇒ <code>invalid_arg</code>.
              </li>
              <li>
                <strong>Insertion isolée</strong> (en tête, au milieu ou en fin de liste) : aucun contact, on insère{' '}
                <code>(adr, t)</code> à sa place triée.
              </li>
              <li>
                <strong>Fusion à droite (coalescing) :</strong> <code>adr + t = a</code> ⇒ on fusionne en{' '}
                <code>(adr, t + ta)</code>.
              </li>
              <li>
                <strong>Fusion à gauche + éventuelle DOUBLE fusion :</strong> <code>a + ta = adr</code> ⇒ on obtient{' '}
                <code>(a, ta + t)</code>, et si le bloc suivant <code>(a2, t2)</code> vérifie{' '}
                <code>a + ta + t = a2</code>, on recolle les <strong>trois</strong> zones en un seul bloc{' '}
                <code>(a, ta + t + t2)</code> !
              </li>
            </ol>
            <ExCode
              label="Implémentation complète & propre avec fusion (coalescing)"
              color="text-emerald-200"
              code={`let libere adr t l =
  if adr < 0 || t <= 0 then invalid_arg "libere : adresse ou taille invalide"
  else
    let rec insere = function
      | [] -> [(adr, t)]
      | (a, ta) :: q ->
          if adr + t < a then
            (* Insertion strictement avant sans contact *)
            (adr, t) :: (a, ta) :: q
          else if adr + t = a then
            (* Fusion à droite *)
            (adr, t + ta) :: q
          else if adr < a + ta then
            (* Ici adr + t > a ET adr < a + ta : chevauchement ! *)
            invalid_arg "libere : chevauchement avec une zone déjà libre"
          else if a + ta = adr then
            (* Fusion à gauche, avec vérification de double fusion sur q ! *)
            (match q with
             | (a2, t2) :: q2 when adr + t = a2 -> (a, ta + t + t2) :: q2
             | (a2, _) :: _    when adr + t > a2 ->
                 invalid_arg "libere : chevauchement avec le bloc suivant"
             | _ -> (a, ta + t) :: q)
          else
            (* Strictement après (a, ta) : on continue dans q *)
            (a, ta) :: insere q
    in
    insere l`}
            />
            <ResultBanner>
              Traces : <code>libere 150 10 test</code> ⇒ <code>[(10, 120); (150, 10); (240, 10); (300, 2000)]</code> ;{' '}
              <code>libere 130 110 test</code> (double fusion !) ⇒ <code>[(10, 240); (300, 2000)]</code> !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
];
