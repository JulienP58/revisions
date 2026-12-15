import { PfWorkedExercise } from './pfExTypes';
import { ExCode, ExTable, ResultBanner } from '../../exercises/exPrimitives';

export const PF_EX_TD1: PfWorkedExercise[] = [
  {
    id: 'pf-td1-ex1',
    group: 'td1',
    moduleId: 'p1',
    ref: 'TD 1 · Ex 1',
    title: 'Déclarations locales vs globales, portée & masquage',
    prompt: (
      <div className="space-y-2">
        <p>On compare deux versions calculant l’aire d’un rectangle :</p>
        <div className="grid gap-2 md:grid-cols-2">
          <ExCode
            label="Version A (globale)"
            color="text-amber-200"
            code={`let largeur = 4
let hauteur = largeur + 1
let aire = largeur * hauteur`}
          />
          <ExCode
            label="Version B (locale)"
            color="text-orange-200"
            code={`let aire =
  let largeur = 4 in
  let hauteur = largeur + 1 in
  largeur * hauteur`}
          />
        </div>
        <p>
          1) Variables globales (nom, type, valeur) · 2) Ajout de <code>let perimetre = 2 * (largeur + hauteur)</code> ·
          3) Zones de portée · 4) Ajout de <code>let largeur = 10</code> puis <code>let aire2 = aire</code> ·
          5) Réécrire <code>message</code> en style A · 6) Réécrire <code>somme</code> en style B.
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Q1 — Nom, type et valeur de toutes les variables globales',
        body: (
          <div className="space-y-2">
            <ExTable
              headers={['Version', 'Variables globales déclarées', 'Nombre']}
              monoCols={[1]}
              rows={[
                ['Version A', 'largeur : int = 4  ;  hauteur : int = 5  ;  aire : int = 20', '3'],
                ['Version B', 'aire : int = 20  (largeur et hauteur sont LOCALES !)', '1'],
              ]}
            />
          </div>
        ),
      },
      {
        title: 'Q2 — Ajout de let perimetre = 2 * (largeur + hauteur)',
        body: (
          <div className="space-y-2">
            <p>
              • <strong>Version A : ACCEPTÉE.</strong> <code>largeur = 4</code> et <code>hauteur = 5</code> sont dans
              l’environnement global ⇒ <code>perimetre : int = 18</code>.
            </p>
            <p>
              • <strong>Version B : REFUSÉE à la compilation</strong> (<code>Error: Unbound value largeur</code>) car{' '}
              <code>largeur</code> et <code>hauteur</code> ne sont visibles qu’à l’intérieur de l’expression définissant{' '}
              <code>aire</code>.
            </p>
          </div>
        ),
      },
      {
        title: 'Q3 — Portée (visibilité) de largeur et hauteur dans B puis dans A',
        body: (
          <div className="space-y-2">
            <p>
              • <strong>Dans la version B :</strong> <code>largeur</code> est visible depuis le premier <code>in</code>{' '}
              jusqu’à la fin de <code>largeur * hauteur</code> (soit dans <code>let hauteur = largeur + 1 in largeur * hauteur</code>).{' '}
              <code>hauteur</code> est visible uniquement après son <code>in</code>, dans <code>largeur * hauteur</code>.
            </p>
            <p>
              • <strong>Dans la version A :</strong> <code>largeur</code> est visible dans toute la suite du programme à
              partir de la ligne 2 (tant qu’elle n’est pas masquée par un autre <code>let largeur</code>).{' '}
              <code>hauteur</code> est visible dans toute la suite à partir de la ligne 3.
            </p>
          </div>
        ),
      },
      {
        title: 'Q4 — Ajout de let largeur = 10 puis let aire2 = aire',
        body: (
          <div className="space-y-2">
            <ResultBanner>
              Dans les DEUX versions (A et B), <code>aire2</code> vaut <strong>20</strong> !
            </ResultBanner>
            <p>
              <strong>Pourquoi ?</strong> OCaml combine <strong>immuabilité</strong> et{' '}
              <strong>évaluation stricte</strong> : <code>aire</code> a déjà été calculée une fois pour toutes et vaut{' '}
              <code>20</code>. Écrire <code>let largeur = 10</code> ne modifie pas la liaison précédente : elle crée une
              nouvelle variable qui <em>masque</em> (<em>shadowing</em>) l’ancienne. Donc <code>aire2 = aire = 20</code>.
            </p>
          </div>
        ),
      },
      {
        title: 'Q5 — Réécriture de message en style global (A) : avantages / inconvénients',
        body: (
          <div className="space-y-2">
            <ExCode
              label="Version globale (style A)"
              color="text-amber-200"
              code={`let prenom = "Ada"
let nom = "Lovelace"
let message = prenom ^ " " ^ nom   (* "Ada Lovelace" : string *)`}
            />
            <p>
              • <strong>Ce qu’on gagne :</strong> <code>prenom</code> et <code>nom</code> restent réutilisables plus loin
              dans le fichier (ex. pour créer une autre chaîne ou des initiales).
            </p>
            <p>
              • <strong>Ce qu’on perd :</strong> l’encapsulation ! On pollue l’environnement global avec des variables
              intermédiaires qui peuvent entrer en conflit / masquer d’autres noms.
            </p>
          </div>
        ),
      },
      {
        title: 'Q6 — Réécriture de somme en une seule déclaration globale (style B)',
        body: (
          <div className="space-y-2">
            <ExCode
              label="Version locale (style B)"
              color="text-emerald-200"
              code={`let somme =
  let n = 1234 in
  let centaines = (n / 100) mod 10 in
  let dizaines = (n / 10) mod 10 in
  centaines + dizaines`}
            />
            <p>
              Vérification : <code>1234 / 100 = 12</code>, <code>12 mod 10 = 2</code> ; <code>1234 / 10 = 123</code>,{' '}
              <code>123 mod 10 = 3</code> ⇒ <code>somme : int = 5</code> (seule variable globale).
            </p>
          </div>
        ),
      },
    ],
  },
  {
    id: 'pf-td1-ex2',
    group: 'td1',
    moduleId: 'p1',
    ref: 'TD 1 · Ex 2',
    title: 'Fonctions avec déclarations locales (initiales, bissextile, heures_minutes)',
    prompt: (
      <p>
        Écrire en OCaml (avec au moins une déclaration locale chacune) et donner leur type : 1){' '}
        <code>initiales prenom nom</code> (ex. <code>"A.L."</code>) ; 2) <code>est_bissextile annee</code> avec{' '}
        <code>div4</code>, <code>div100</code>, <code>div400</code> ; 3) <code>heures_minutes s</code> de type{' '}
        <code>int -&gt; int * int</code>.
      </p>
    ),
    steps: [
      {
        title: 'Q1 — initiales : string -> string -> string',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-amber-200"
              code={`(* initiales : string -> string -> string *)
let initiales prenom nom =
  let c1 = prenom.[0] in
  let c2 = nom.[0] in
  (String.make 1 c1) ^ "." ^ (String.make 1 c2) ^ "."`}
            />
            <p>
              <strong>Attention aux types :</strong> <code>prenom.[0]</code> est un <code>char</code>, inutilisable
              directement avec <code>^</code> (qui attend deux <code>string</code>). <code>String.make 1 c</code> fait la
              conversion <code>char -&gt; string</code>. Exemple : <code>initiales "Ada" "Lovelace" = "A.L."</code>.
            </p>
          </div>
        ),
      },
      {
        title: 'Q2 — est_bissextile : int -> bool',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-amber-200"
              code={`(* est_bissextile : int -> bool *)
let est_bissextile annee =
  let div4 = (annee mod 4 = 0) in
  let div100 = (annee mod 100 = 0) in
  let div400 = (annee mod 400 = 0) in
  (div4 && not div100) || div400`}
            />
            <p>
              Tests : <code>est_bissextile 2024 = true</code>, <code>est_bissextile 1900 = false</code> (divisible par
              100 mais pas 400), <code>est_bissextile 2000 = true</code> (divisible par 400).
            </p>
          </div>
        ),
      },
      {
        title: 'Q3 — heures_minutes : int -> int * int',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-amber-200"
              code={`(* heures_minutes : int -> int * int *)
let heures_minutes s =
  let total_min = s / 60 in
  let h = total_min / 60 in
  let m = total_min mod 60 in
  (h, m)`}
            />
            <p>
              Exemple : <code>heures_minutes 3665</code> ⇒ <code>total_min = 61</code> ⇒ <code>(1, 1)</code> (1 heure et
              1 minute complète).
            </p>
          </div>
        ),
      },
    ],
  },
  {
    id: 'pf-td1-ex3',
    group: 'td1',
    moduleId: 'p1',
    ref: 'TD 1 · Ex 3',
    title: 'Récursions d’affichage, somme des chiffres & prédicats d’ordre supérieur',
    prompt: (
      <p>
        Écrire en OCaml : 1) expression affichant 1 à 10 ; 2) fonction affichant 1 à <code>n</code> ; 3) entiers pairs de
        1 à <code>n</code> ; 4) entiers de 1 à <code>n</code> dont la somme des chiffres vaut 7 ; 5) entiers de 1 à{' '}
        <code>n</code> vérifiant une propriété <code>p : int -&gt; bool</code> ; 6) fonction qui <em>renvoie le nombre</em>{' '}
        d’entiers de 1 à <code>n</code> vérifiant <code>p</code>.
      </p>
    ),
    steps: [
      {
        title: 'Q1 & Q2 — Afficher de 1 à 10 (expression) et de 1 à n (fonction)',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-amber-200"
              code={`(* 1. Expression affichant 1 à 10 : unit *)
let rec aux i =
  if i <= 10 then (
    print_int i;
    print_newline ();
    aux (i + 1)
  )
in aux 1

(* 2. Fonction affiche_1_a_n : int -> unit *)
let affiche_1_a_n n =
  let rec aux i =
    if i <= n then (
      print_int i;
      print_newline ();
      aux (i + 1)
    )
  in
  aux 1`}
            />
            <p>
              <strong>100 % récursif (zéro boucle <code>for</code>/<code>while</code>) :</strong> on peut aussi écrire{' '}
              <code>affiche_1_a_n</code> en récursion directe sur <code>n</code> (
              <code>if n &gt;= 1 then (affiche_1_a_n (n - 1); print_int n; print_newline ())</code>). Et toujours
              parenthéser <code>( ... )</code> ou <code>begin ... end</code> après <code>then</code> dès qu’il y a une
              séquence <code>;</code> !
            </p>
          </div>
        ),
      },
      {
        title: 'Q3 — Afficher les entiers pairs de 1 à n',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-amber-200"
              code={`(* affiche_pairs : int -> unit *)
let affiche_pairs n =
  let rec aux i =
    if i <= n then (
      print_int i;
      print_newline ();
      aux (i + 2)
    )
  in
  aux 2`}
            />
            <p>
              Démarrer directement à <code>i = 2</code> avec un pas de <code>+ 2</code> évite même de tester les entiers
              impairs ! (On peut aussi tester <code>if i mod 2 = 0</code> en partant de 1.)
            </p>
          </div>
        ),
      },
      {
        title: 'Q4 — Entiers de 1 à n dont la somme des chiffres est 7',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-amber-200"
              code={`(* Fonction auxiliaire : int -> int *)
let rec somme_chiffres k =
  if k < 10 then k
  else (k mod 10) + somme_chiffres (k / 10)

(* affiche_somme_7 : int -> unit *)
let affiche_somme_7 n =
  let rec aux i =
    if i <= n then (
      if somme_chiffres i = 7 then (print_int i; print_newline ());
      aux (i + 1)
    )
  in
  aux 1`}
            />
            <p>
              Pour <code>n = 30</code>, affiche : <code>7</code>, <code>16</code> (1+6), <code>25</code> (2+5).
            </p>
          </div>
        ),
      },
      {
        title: 'Q5 — Généralisation d’ordre supérieur : affiche_prop : (int -> bool) -> int -> unit',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`(* affiche_prop : (int -> bool) -> int -> unit *)
let affiche_prop p n =
  let rec aux i =
    if i <= n then (
      if p i then (print_int i; print_newline ());
      aux (i + 1)
    )
  in
  aux 1

(* On retrouve instantanément Q2, Q3, Q4 : *)
let affiche_pairs_v2 n = affiche_prop (fun k -> k mod 2 = 0) n
let affiche_somme_7_v2 n = affiche_prop (fun k -> somme_chiffres k = 7) n`}
            />
          </div>
        ),
      },
      {
        title: 'Q6 — Compter les entiers vérifiant p : compte_prop : (int -> bool) -> int -> int',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`(* Version récursive terminale avec accumulateur (pile O(1)) *)
let compte_prop p n =
  let rec aux i acc =
    if i > n then acc
    else aux (i + 1) (if p i then acc + 1 else acc)
  in
  aux 1 0`}
            />
            <p>
              Alternative récursive classique : <code>if n &lt;= 0 then 0 else (if p n then 1 else 0) + compte_prop p (n - 1)</code>{' '}
              (plus courte mais non terminale, pile <code>O(n)</code>).
            </p>
          </div>
        ),
      },
    ],
  },
];
