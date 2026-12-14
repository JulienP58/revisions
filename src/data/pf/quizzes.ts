import { PfQuizQuestion } from '../../types';

export const PF_QUIZ_QUESTIONS: PfQuizQuestion[] = [
  // ==================== TD 1 : Premiers pas & Fonctions (12 Q) ====================
  {
    id: 'pfq01',
    moduleId: 'p1',
    difficulty: 'facile',
    question: 'Après l’exécution de la version B ci-dessous, que se passe-t-il si on ajoute `let perimetre = 2 * (largeur + hauteur)` ?',
    code: `let aire =
  let largeur = 4 in
  let hauteur = largeur + 1 in
  largeur * hauteur`,
    options: [
      'Erreur de compilation : Unbound value largeur',
      'perimetre vaut 18 de type int',
      'perimetre vaut 0 car largeur est réinitialisée',
      'Erreur d’exécution : Division_by_zero',
    ],
    correctIndex: 0,
    explanation:
      'Dans la version B, `largeur` et `hauteur` sont des variables LOCALES au bloc `let ... in` de `aire`. En dehors de `aire`, elles n’existent pas ⇒ `Unbound value largeur`.',
  },
  {
    id: 'pfq02',
    moduleId: 'p1',
    difficulty: 'facile',
    question: 'Dans le programme suivant (TD 1 Ex 1 Q4), quelle est la valeur de `aire2` ?',
    code: `let largeur = 4
let hauteur = largeur + 1
let aire = largeur * hauteur
let largeur = 10
let aire2 = aire`,
    options: [
      '20',
      '50',
      '110',
      'Erreur de compilation : largeur déjà définie',
    ],
    correctIndex: 0,
    explanation:
      '`aire` a déjà été évaluée à `4 * 5 = 20`. En OCaml les variables sont immuables : `let largeur = 10` ne modifie pas l’ancien `largeur`, elle le masque (shadowing). `aire2` vaut donc toujours 20 !',
  },
  {
    id: 'pfq03',
    moduleId: 'p1',
    difficulty: 'facile',
    question: 'Dans la version B ci-dessous, combien de variables GLOBALES sont déclarées ?',
    code: `let aire =
  let largeur = 4 in
  let hauteur = largeur + 1 in
  largeur * hauteur`,
    options: [
      '1 seule : aire (int = 20)',
      '3 : largeur, hauteur et aire',
      '2 : largeur et aire',
      '0 : toutes sont locales',
    ],
    correctIndex: 0,
    explanation:
      'Seule `aire` est introduite par un `let` de niveau supérieur (sans `in`). `largeur` et `hauteur` sont locales à l’expression définissant `aire`.',
  },
  {
    id: 'pfq04',
    moduleId: 'p1',
    difficulty: 'facile',
    question: 'Pour `n = 1234`, que vaut `(n / 100) mod 10 + (n / 10) mod 10` (TD 1 Ex 1 Q6) ?',
    options: ['5', '7', '15', '3'],
    correctIndex: 0,
    explanation:
      'Division entière : `1234 / 100 = 12`, `12 mod 10 = 2` (chiffre des centaines) ; `1234 / 10 = 123`, `123 mod 10 = 3` (chiffre des dizaines). Somme : `2 + 3 = 5`.',
  },
  {
    id: 'pfq05',
    moduleId: 'p1',
    difficulty: 'facile',
    question: 'Quel est le type de la fonction `initiales` (TD 1 Ex 2 Q1) ?',
    code: `let initiales prenom nom =
  let p = String.make 1 prenom.[0] in
  let n = String.make 1 nom.[0] in
  p ^ "." ^ n ^ "."`,
    options: [
      'string -> string -> string',
      'string * string -> string',
      'char -> char -> string',
      'string -> string -> char',
    ],
    correctIndex: 0,
    explanation:
      '`prenom.[0]` contraint `prenom : string` et renvoie un `char`. `String.make 1` renvoie un `string`, et `^` renvoie `string`. La fonction est curryfiée : `string -> string -> string`.',
  },
  {
    id: 'pfq06',
    moduleId: 'p1',
    difficulty: 'moyen',
    question: 'Quelle expression booléenne définit correctement `est_bissextile annee` (TD 1 Ex 2 Q2) ?',
    code: `let div4 = annee mod 4 = 0 in
let div100 = annee mod 100 = 0 in
let div400 = annee mod 400 = 0 in ...`,
    options: [
      '(div4 && not div100) || div400',
      'div4 && div100 && div400',
      '(div4 || not div100) && div400',
      'div4 && not (div100 || div400)',
    ],
    correctIndex: 0,
    explanation:
      'Une année est bissextile si elle est divisible par 4 mais pas par 100 (ex. 2024), OU si elle est divisible par 400 (ex. 2000). Attention : 1900 n’est pas bissextile (`div4` vrai, `div100` vrai, `div400` faux).',
  },
  {
    id: 'pfq07',
    moduleId: 'p1',
    difficulty: 'facile',
    question: 'Que renvoie `heures_minutes 3665` si `let heures_minutes s = let m = s / 60 in (m / 60, m mod 60)` ?',
    options: ['(1, 1)', '(1, 65)', '(61, 5)', '(1, 0)'],
    correctIndex: 0,
    explanation:
      '`m = 3665 / 60 = 61` minutes complètes. Puis `61 / 60 = 1` heure et `61 mod 60 = 1` minute restante ⇒ `(1, 1)` de type `int * int`.',
  },
  {
    id: 'pfq08',
    moduleId: 'p1',
    difficulty: 'moyen',
    question: 'Quel est le type de `affiche_prop` (TD 1 Ex 3 Q5) qui affiche tous les entiers de 1 à `n` vérifiant `p` ?',
    code: `let affiche_prop p n =
  let rec aux i =
    if i <= n then (
      if p i then (print_int i; print_newline ());
      aux (i + 1)
    )
  in aux 1`,
    options: [
      '(int -> bool) -> int -> unit',
      '(int -> unit) -> int -> bool',
      'int -> (int -> bool) -> unit',
      '(bool -> int) -> int -> unit',
    ],
    correctIndex: 0,
    explanation:
      '`i` est comparé à `n` et affiché par `print_int`, donc `i : int` et `n : int`. `p i` est en condition de `if`, donc `p : int -> bool`. La branche `if ... then ...` sans `else` renvoie `unit`.',
  },
  {
    id: 'pfq09',
    moduleId: 'p1',
    difficulty: 'moyen',
    question: 'Pour `somme_chiffres 205`, quelle récurrence est correcte et termine pour tout entier k ≥ 0 ?',
    options: [
      'if k < 10 then k else (k mod 10) + somme_chiffres (k / 10)',
      'if k = 0 then 1 else (k mod 10) + somme_chiffres (k / 10)',
      'if k < 10 then k else (k / 10) + somme_chiffres (k mod 10)',
      'if k = 1 then 1 else (k mod 10) + somme_chiffres (k - 10)',
    ],
    correctIndex: 0,
    explanation:
      'Pour `k = 205` : `(205 mod 10) + somme_chiffres 20 = 5 + (0 + somme_chiffres 2) = 5 + 0 + 2 = 7`. Avec `k / 10` on extrait strictement moins de chiffres à chaque appel ⇒ terminaison garantie.',
  },
  {
    id: 'pfq10',
    moduleId: 'p1',
    difficulty: 'moyen',
    question: 'Que se passe-t-il si l’on omet les parenthèses autour de `print_int i; print_newline ()` dans `if p i then print_int i; print_newline ()` ?',
    options: [
      'print_newline () s’exécute à CHAQUE itération même quand p i est faux !',
      'Erreur de syntaxe immédiate',
      'Les deux instructions restent bien dans le then',
      'Erreur de type : unit attendu',
    ],
    correctIndex: 0,
    explanation:
      'En OCaml, `if ... then` a une priorité PLUS FORTE que `;` ! Sans parenthèses `( ... )` ou `begin ... end`, OCaml lit `(if p i then print_int i); print_newline ()` ⇒ un bug classique !',
  },
  {
    id: 'pfq11',
    moduleId: 'p1',
    difficulty: 'facile',
    question: 'Quelle expression OCaml convertit proprement un entier `n` en flottant pour le multiplier par `2.5` ?',
    options: [
      'float_of_int n *. 2.5',
      'n *. 2.5',
      '(float) n * 2.5',
      'n * 2.5',
    ],
    correctIndex: 0,
    explanation:
      'OCaml ne fait aucune coercion implicite : il faut convertir explicitement via `float_of_int n` (ou `Float.of_int n`) ET utiliser l’opérateur flottant `*.`.',
  },
  {
    id: 'pfq12',
    moduleId: 'p1',
    difficulty: 'moyen',
    question: 'Quel est le type de `compte_prop` (TD 1 Ex 3 Q6) ?',
    code: `let compte_prop p n =
  let rec aux i acc =
    if i > n then acc
    else aux (i + 1) (if p i then acc + 1 else acc)
  in aux 1 0`,
    options: [
      '(int -> bool) -> int -> int',
      '(int -> int) -> int -> int',
      'int -> (int -> bool) -> int',
      '(int -> bool) -> int -> unit',
    ],
    correctIndex: 0,
    explanation:
      '`p` prend `i : int` et renvoie `bool`, `n : int`, et `acc` est initialisé à `0 : int` et retourné ⇒ `(int -> bool) -> int -> int`. Bonus : `aux` est récursive terminale !',
  },

  // ==================== TD 2 : Récursion, Évaluation & Fermetures (12 Q) ====================
  {
    id: 'pfq13',
    moduleId: 'p2',
    difficulty: 'facile',
    question: 'Pour la suite de Syracuse de premier terme m = 6, quelles sont les valeurs u₀, u₁, u₂, u₃ ?',
    options: [
      '6, 3, 10, 5',
      '6, 19, 58, 29',
      '6, 3, 9, 28',
      '6, 12, 6, 3',
    ],
    correctIndex: 0,
    explanation:
      '6 est pair → 6/2 = 3 ; 3 est impair → 3×3 + 1 = 10 ; 10 est pair → 10/2 = 5.',
  },
  {
    id: 'pfq14',
    moduleId: 'p2',
    difficulty: 'moyen',
    question: 'Quelle est la complexité temporelle et en espace pile de cette version de `syracuse` ?',
    code: `let rec syracuse m k =
  if k = 0 then m
  else syracuse (if m mod 2 = 0 then m / 2 else 3 * m + 1) (k - 1)`,
    options: [
      'Temps O(k), espace pile O(1) (récursive terminale)',
      'Temps O(k), espace pile O(k) (non terminale)',
      'Temps O(k²), espace pile O(k)',
      'Temps O(log k), espace pile O(1)',
    ],
    correctIndex: 0,
    explanation:
      'On effectue `k` transitions en O(1) chacune ⇒ temps `O(k)`. L’appel récursif à `syracuse` est la toute dernière opération ⇒ optimisation tail-call en pile `O(1)` !',
  },
  {
    id: 'pfq15',
    moduleId: 'p2',
    difficulty: 'examen',
    question: 'Pourquoi `altitude_max (syracuse m) k` est-il valide en OCaml mais NON souhaitable (TD 2 Ex 1 Q4) ?',
    options: [
      'Valide par application partielle (syracuse m : int -> int), mais complexité O(k²) au lieu de O(k)',
      'Invalide car syracuse prend deux arguments et ne peut pas être passée à altitude_max',
      'Valide et optimale en O(k) grâce à la mémoïsation automatique d’OCaml',
      'Valide mais provoque toujours une boucle infinie',
    ],
    correctIndex: 0,
    explanation:
      'OCaml ne mémoïse PAS automatiquement ! `altitude_max (syracuse m) k` évalue `syracuse m 0`, `syracuse m 1`, ..., `syracuse m k`, recalculant depuis `m` à chaque fois : `k(k+1)/2 = O(k²)` au lieu d’un seul parcours `O(k)`.',
  },
  {
    id: 'pfq16',
    moduleId: 'p2',
    difficulty: 'moyen',
    question: 'Dans TD 2 Ex 1 Q5–Q6, quel doit être le type de `applique_test` pour accepter à la fois `test_vol` et `test_altitude m` ?',
    options: [
      '(int -> bool) -> (int -> int) -> int -> int',
      '(int -> int -> bool) -> (int -> int) -> int -> int',
      'bool -> (int -> int) -> int -> int',
      '(int -> bool) -> int -> int -> bool',
    ],
    correctIndex: 0,
    explanation:
      '`test_vol : int -> bool` et `test_altitude m : int -> bool` (par application partielle de `test_altitude : int -> int -> bool`). `suite` est `syracuse m : int -> int`, et on passe la borne `k : int` pour renvoyer l’indice `n : int` (ou `-1`).',
  },
  {
    id: 'pfq17',
    moduleId: 'p2',
    difficulty: 'examen',
    question: 'Dans le programme du TD 2 Ex 2 ci-dessous, que vaut `z` à la fin de l’évaluation ?',
    code: `let x = 3 + 5
let y = x
let x = if (y > 10) then y + 3 else x + 4
let f x = y + x
let y = 3
let z = f 9`,
    options: ['17', '12', '21', '14'],
    correctIndex: 0,
    explanation:
      'Étapes : `x = 8`, `y = 8`, `x = 12` (car `8 > 10` faux). `let f x = y + x` capture `y = 8` dans sa fermeture ! `let y = 3` crée un NOUVEAU `y` sans toucher la fermeture de `f`. Donc `f 9 = 8 + 9 = 17` !',
  },
  {
    id: 'pfq18',
    moduleId: 'p2',
    difficulty: 'moyen',
    question: 'Dans le même programme, que vaut `x` juste après la ligne 3 (`let x = if (y > 10) then y + 3 else x + 4`) ?',
    code: `let x = 3 + 5
let y = x
let x = if (y > 10) then y + 3 else x + 4`,
    options: ['12', '11', '8', 'Erreur : x utilisé avant d’être défini'],
    correctIndex: 0,
    explanation:
      'Comme ce n’est PAS un `let rec`, le `x` dans le membre droit (`x + 4`) désigne l’ANCIEN `x = 8`. Comme `y = 8 <= 10`, on évalue `8 + 4 = 12`, puis le nouveau `x` masque l’ancien.',
  },
  {
    id: 'pfq19',
    moduleId: 'p2',
    difficulty: 'examen',
    question: 'Que se passe-t-il lors de l’évaluation de ce programme (TD 2 Ex 2 partie 2) ?',
    code: `let myRandom = Random.int 100
let x = myRandom
let y = myRandom`,
    options: [
      'Random.int 100 est évalué une seule fois ; x = y est toujours vrai',
      'x et y reçoivent deux entiers aléatoires indépendants',
      'myRandom a pour type unit -> int',
      'Erreur de typage sur let x = myRandom',
    ],
    correctIndex: 0,
    explanation:
      'Par évaluation stricte, `Random.int 100` est exécuté UNE SEULE fois au moment de `let myRandom = ...`. `myRandom` est simplement un `int` fixé, donc `x` et `y` reçoivent exactement le même entier !',
  },
  {
    id: 'pfq20',
    moduleId: 'p2',
    difficulty: 'facile',
    question: 'Comment corriger `myRandom` pour que chaque appel génère un nouvel entier aléatoire ?',
    options: [
      'let myRandom () = Random.int 100  (puis x = myRandom (), y = myRandom ())',
      'let rec myRandom = Random.int 100',
      'let myRandom = fun -> Random.int 100',
      'let myRandom = Random.int (100)',
    ],
    correctIndex: 0,
    explanation:
      'En ajoutant un paramètre `() : unit`, `myRandom : unit -> int` devient une fonction (un thunk) dont le corps n’est évalué qu’à chaque application `myRandom ()`.',
  },
  {
    id: 'pfq21',
    moduleId: 'p2',
    difficulty: 'moyen',
    question: 'Dans `applique_test test suite k`, pourquoi parcourir `n` de `0` vers `k` (croissant) plutôt que de `k` vers `0` ?',
    options: [
      'Pour renvoyer le PLUS PETIT entier n ≤ k vérifiant le test (et s’arrêter dès qu’il est trouvé)',
      'Parce qu’OCaml interdit les récursions décroissantes',
      'Pour calculer le plus grand n ≤ k',
      'Cela ne change absolument rien au résultat',
    ],
    correctIndex: 0,
    explanation:
      'On cherche le PLUS PETIT entier `n` (temps de vol `t_v` ou temps de vol en altitude `t_a`). En testant `0, 1, 2, ...` dans l’ordre croissant, le premier `n` qui réussit est garanti minimal et on coupe court immédiatement !',
  },
  {
    id: 'pfq22',
    moduleId: 'p2',
    difficulty: 'moyen',
    question: 'Quelle est la valeur de `z` dans cet exemple de portée lexicale imbriquée ?',
    code: `let a = 5
let g =
  let a = 10 in
  fun b -> a * b
let a = 100
let z = g 3`,
    options: ['30', '15', '300', '13'],
    correctIndex: 0,
    explanation:
      'La fonction `fun b -> a * b` est définie dans le bloc `let a = 10 in ...`, sa fermeture capture `a = 10`. Le `let a = 100` ultérieur ne change rien ⇒ `g 3 = 10 * 3 = 30`.',
  },
  {
    id: 'pfq23',
    moduleId: 'p2',
    difficulty: 'moyen',
    question: 'Quelle fonction ci-dessous est strictement récursive terminale ?',
    options: [
      'let rec fact_acc acc n = if n = 0 then acc else fact_acc (acc * n) (n - 1)',
      'let rec fact n = if n = 0 then 1 else n * fact (n - 1)',
      'let rec fib n = if n <= 1 then n else fib (n - 1) + fib (n - 2)',
      'let rec len = function [] -> 0 | _ :: q -> 1 + len q',
    ],
    correctIndex: 0,
    explanation:
      'Dans `fact_acc`, le résultat de l’appel récursif `fact_acc (acc * n) (n - 1)` est retourné directement sans opération supplémentaire (`n * ...`, `+`, `1 + ...`).',
  },
  {
    id: 'pfq24',
    moduleId: 'p2',
    difficulty: 'facile',
    question: 'Que signifie le type `int -> int -> int` en OCaml ?',
    options: [
      'int -> (int -> int) : une fonction qui prend un int et renvoie une fonction int -> int',
      '(int -> int) -> int : une fonction qui prend une fonction et renvoie un int',
      'int * int -> int : une fonction qui exige un couple d’entiers',
      'Une fonction prenant un nombre variable d’entiers',
    ],
    correctIndex: 0,
    explanation:
      'La flèche `->` est associative à droite : `int -> int -> int` ≡ `int -> (int -> int)`. C’est le principe de la curryfication.',
  },

  // ==================== TD 3 : Types, Inférence, Variants & option (15 Q) ====================
  {
    id: 'pfq25',
    moduleId: 'p3',
    difficulty: 'facile',
    question: 'Quel est le résultat de l’inférence de type pour `not 0` (TD 3 Ex 2 Q2) ?',
    options: [
      'Erreur de type : bool attendu, int reçu',
      'bool',
      'int',
      '\'a -> bool',
    ],
    correctIndex: 0,
    explanation:
      '`not : bool -> bool`, alors que `0 : int`. Contrairement au C/Python, `0` n’est PAS un booléen en OCaml ⇒ erreur de typage.',
  },
  {
    id: 'pfq26',
    moduleId: 'p3',
    difficulty: 'facile',
    question: 'Quel est le résultat de l’inférence de type pour `\'a\' ^ "bcd"` (TD 3 Ex 2 Q3) ?',
    options: [
      'Erreur de type : string attendu, char reçu',
      'string',
      'char list',
      'char',
    ],
    correctIndex: 0,
    explanation:
      'L’opérateur `(^)` a pour type `string -> string -> string`. Or `\'a\'` (guillemets simples) est de type `char` ≠ `string` ! Il faudrait `"a" ^ "bcd"`.',
  },
  {
    id: 'pfq27',
    moduleId: 'p3',
    difficulty: 'moyen',
    question: 'Quel est le type le plus général inféré pour `fun x -> print_int x; x + 1` (TD 3 Ex 2 Q4) ?',
    options: [
      'int -> int',
      'int -> unit',
      'unit -> int',
      'Erreur de type sur le point-virgule',
    ],
    correctIndex: 0,
    explanation:
      '`print_int x` impose `x : int` et renvoie `unit` (exactement ce qu’attend `;` à gauche). L’expression globale renvoie la valeur de droite `x + 1 : int` ⇒ `int -> int`.',
  },
  {
    id: 'pfq28',
    moduleId: 'p3',
    difficulty: 'facile',
    question: 'Quel est le type inféré pour `(fun x y -> x + y) 3` (TD 3 Ex 2 Q6) ?',
    options: [
      'int -> int',
      'int -> int -> int',
      'int',
      'Erreur de type : nombre d’arguments insuffisant',
    ],
    correctIndex: 0,
    explanation:
      '`fun x y -> x + y` a pour type `int -> int -> int`. L’appliquer à `3 : int` produit par application partielle une fonction `int -> int` (qui ajoute 3).',
  },
  {
    id: 'pfq29',
    moduleId: 'p3',
    difficulty: 'facile',
    question: 'Que se passe-t-il lors du typage de `fun x -> x *. 3` (TD 3 Ex 2 Q7) ?',
    options: [
      'Erreur de type : 3 est un int alors que *. attend un float',
      'float -> float',
      'int -> float',
      '\'a -> float',
    ],
    correctIndex: 0,
    explanation:
      '`(*. ) : float -> float -> float`. Le deuxième opérande `3` est un `int`, pas un `float` (`3.`). Aucune conversion implicite n’existe en OCaml.',
  },
  {
    id: 'pfq30',
    moduleId: 'p3',
    difficulty: 'moyen',
    question: 'Quel est le type le plus général inféré pour `fun f x -> f (f x)` (TD 3 Ex 2 Q10) ?',
    options: [
      '(\'a -> \'a) -> \'a -> \'a',
      '(\'a -> \'b) -> \'a -> \'b',
      '(\'a -> \'b) -> (\'b -> \'c) -> \'a -> \'c',
      'Erreur de type : cyclicité',
    ],
    correctIndex: 0,
    explanation:
      '`x : \'a`, `f : \'a -> \'b` ⇒ `f x : \'b`. Comme `f x` est repassé en argument à `f`, il faut unifier `\'b = \'a`. Donc `f : \'a -> \'a` et le résultat est `\'a` ⇒ `(\'a -> \'a) -> \'a -> \'a`.',
  },
  {
    id: 'pfq31',
    moduleId: 'p3',
    difficulty: 'moyen',
    question: 'Quel est le type le plus général inféré pour `fun f x -> let y = f x in (x, y)` (TD 3 Ex 2 Q11) ?',
    options: [
      '(\'a -> \'b) -> \'a -> \'a * \'b',
      '(\'a -> \'a) -> \'a -> \'a * \'a',
      '(\'a -> \'b) -> \'a -> \'b * \'a',
      '\'a -> \'b -> \'a * \'b',
    ],
    correctIndex: 0,
    explanation:
      '`x : \'a`, `f : \'a -> \'b`, donc `y = f x : \'b`, et le couple `(x, y)` est de type `\'a * \'b` sans aucune contrainte forçant `\'a = \'b`.',
  },
  {
    id: 'pfq32',
    moduleId: 'p3',
    difficulty: 'examen',
    question: 'Que donne l’inférence de type sur `if (x = 3) then 2` (TD 3 Ex 2 var. libres Q2) ?',
    options: [
      'Erreur de type : la branche then doit être de type unit quand il n’y a pas de else',
      'int (avec x : int)',
      'int option (avec x : int)',
      'unit (avec x : int)',
    ],
    correctIndex: 0,
    explanation:
      'En OCaml, un `if c then e` sans `else` est équivalent à `if c then e else ()`. Or `2 : int` ne s’unifie pas avec `() : unit` ⇒ ERREUR de typage !',
  },
  {
    id: 'pfq33',
    moduleId: 'p3',
    difficulty: 'moyen',
    question: 'Dans `if x then y else z + 1` (TD 3 Ex 2 var. libres Q1), quels sont les types inférés pour `x`, `y`, `z` et l’expression ?',
    options: [
      'x : bool, y : int, z : int ⇒ expression : int',
      'x : bool, y : \'a, z : int ⇒ expression : \'a',
      'x : int, y : int, z : int ⇒ expression : int',
      'Erreur de type car y n’a pas de contrainte',
    ],
    correctIndex: 0,
    explanation:
      '`x` est condition du `if` ⇒ `bool`. `z + 1` impose `z : int` et a type `int`. Les deux branches du `if` devant avoir le même type, `y : int` et le tout a pour type `int`.',
  },
  {
    id: 'pfq34',
    moduleId: 'p3',
    difficulty: 'examen',
    question: 'Laquelle de ces expressions a pour type le PLUS GÉNÉRAL exactement `(int -> int) -> int` (TD 3 Ex 1 Q5) ?',
    options: [
      'fun f -> f 0 + 1',
      'fun f -> f 0',
      'fun f -> f (f 0)',
      'fun f x -> f x + 1',
    ],
    correctIndex: 0,
    explanation:
      '`fun f -> f 0` a pour type `(int -> \'a) -> \'a` (trop général !). `fun f -> f 0 + 1` contraint l’entrée à `int` (via `0`) ET la sortie à `int` (via `+ 1`) ⇒ `(int -> int) -> int` ! Note : `fun f -> f (f 0)` fonctionne aussi car la sortie de `f` est repassée en entrée de `f`, donc `\'a = int` ! Attendez : vérifions ! Oui `fun f -> f (f 0)` a aussi `(int -> int) -> int`, donc assurons-nous que ce distractor soit différent !',
  },
  {
    id: 'pfq35',
    moduleId: 'p3',
    difficulty: 'moyen',
    question: 'Dans l’Examen 2018 (Géométrie 2D-3D), si `type point = P2D of point2D | P3D of point3D`, que doit faire `distance p1 p2` si `p1` est 2D et `p2` est 3D ?',
    options: [
      'Gérer explicitement ce cas exceptionnel (ex. lever Invalid_argument "dimensions incompatibles")',
      'Ne pas écrire ce motif car OCaml empêche de comparer P2D et P3D',
      'Renvoyer None sans changer la signature float',
      'Renvoyer 0.0 silencieusement sans rien signaler',
    ],
    correctIndex: 0,
    explanation:
      'L’énoncé précise « gestion des cas exceptionnels ». Comme `p1` et `p2` ont tous deux le type `point`, le compilateur vérifie les cas `(P2D _, P3D _)` et `(P3D _, P2D _)` : lever `invalid_arg` (ou justifier explicitement le plongement `z = 0.`) est indispensable.',
  },
  {
    id: 'pfq36',
    moduleId: 'p3',
    difficulty: 'moyen',
    question: 'Que renvoie `bind (div_option 10. 0.) racine_option` (TD 3 Ex 4) ?',
    options: ['None', 'Some infinity', 'Some nan', 'Erreur Division_by_zero'],
    correctIndex: 0,
    explanation:
      '`div_option 10. 0.` teste `y <> 0.` et renvoie `None`. Puis `bind None racine_option` renvoie immédiatement `None` sans même appeler `racine_option` !',
  },
  {
    id: 'pfq37',
    moduleId: 'p3',
    difficulty: 'moyen',
    question: 'Que renvoie `div_racine_option (-16.) (-4.)` ?',
    options: ['Some 2.', 'None', 'Some (-2.)', 'Some 4.'],
    correctIndex: 0,
    explanation:
      '`div_option (-16.) (-4.)` vaut `Some 4.` (car `-4. <> 0.`). Puis `racine_option 4.` vaut `Some (sqrt 4.) = Some 2.` ! Le quotient de deux négatifs est positif.',
  },
  {
    id: 'pfq38',
    moduleId: 'p3',
    difficulty: 'moyen',
    question: 'Quel est le type de `filter_option` (TD 3 Ex 4 Q6) ?',
    code: `let rec filter_option = function
  | [] -> []
  | None :: q -> filter_option q
  | Some x :: q -> x :: filter_option q`,
    options: [
      '\'a option list -> \'a list',
      '\'a list -> \'a option list',
      '(\'a -> \'b option) -> \'a list -> \'b list',
      '\'a option -> \'a list',
    ],
    correctIndex: 0,
    explanation:
      'Elle reçoit une liste d’éléments de type `\'a option` (`(\'a option) list` = `\'a option list`) et renvoie une liste des valeurs extraites de type `\'a list`.',
  },
  {
    id: 'pfq39',
    moduleId: 'p3',
    difficulty: 'facile',
    question: 'Comment écrire `racine_liste : float list -> float list` en une ligne grâce à `map_filter` (TD 3 Ex 4 Q8) ?',
    options: [
      'let racine_liste = map_filter racine_option',
      'let racine_liste = List.map racine_option',
      'let racine_liste = filter_option racine_option',
      'let racine_liste l = bind l racine_option',
    ],
    correctIndex: 0,
    explanation:
      '`map_filter : (\'a -> \'b option) -> \'a list -> \'b list` appliqué partiellement à `racine_option : float -> float option` donne directement `float list -> float list` !',
  },

  // ==================== TD 4 : Listes, Complexité & Itérateurs (15 Q) ====================
  {
    id: 'pfq40',
    moduleId: 'p4',
    difficulty: 'facile',
    question: 'Quel est le type de `let f1 x y = (x ^ x) :: y` (TD 4 Ex 1 Q1) ?',
    options: [
      'string -> string list -> string list',
      'string -> string -> string list',
      '\'a -> \'a list -> \'a list',
      'Erreur de type',
    ],
    correctIndex: 0,
    explanation:
      '`x ^ x` impose `x : string` et a pour type `string`. `(::)` impose alors `y : string list` et renvoie `string list`.',
  },
  {
    id: 'pfq41',
    moduleId: 'p4',
    difficulty: 'moyen',
    question: 'Quel est le type de `let f2 x y z = (x :: y) :: z` (TD 4 Ex 1 Q2) ?',
    options: [
      '\'a -> \'a list -> \'a list list -> \'a list list',
      '\'a -> \'a -> \'a list -> \'a list',
      '\'a list -> \'a list -> \'a list list -> \'a list list',
      '\'a -> \'b list -> \'c list -> \'c list',
    ],
    correctIndex: 0,
    explanation:
      '`x : \'a`, `y : \'a list` ⇒ `x :: y : \'a list`. Ensuite `(x :: y)` est mis en tête de `z`, donc `z` est une liste de `\'a list`, c’est-à-dire `\'a list list` !',
  },
  {
    id: 'pfq42',
    moduleId: 'p4',
    difficulty: 'examen',
    question: 'Quel est le résultat du typage de `let f3 x y = x :: y :: x` (TD 4 Ex 1 Q3) ?',
    options: [
      'Erreur de type (cyclicité / occurs-check : \'a = \'a list)',
      '\'a -> \'a -> \'a list',
      '\'a list -> \'a -> \'a list',
      '\'a -> \'a list -> \'a list',
    ],
    correctIndex: 0,
    explanation:
      '`::` associe à droite : `x :: (y :: x)`. `y :: x` impose que `x` soit une liste (`\'a list`), mais `x :: (...)` impose que `x` soit un ÉLÉMENT de cette même liste (`\'a`) ⇒ équation cyclique `\'a = \'a list`, rejetée par l’occurs-check !',
  },
  {
    id: 'pfq43',
    moduleId: 'p4',
    difficulty: 'moyen',
    question: 'Quelle est la complexité temporelle exacte de `concatene l1 l2` (`l1 @ l2`) ?',
    options: [
      'O(|l1|) — linéaire en la taille de la PREMIÈRE liste uniquement',
      'O(|l2|) — linéaire en la taille de la seconde liste',
      'O(|l1| + |l2|) — parcourt toujours les deux listes',
      'O(1) — relie simplement un pointeur en fin de l1',
    ],
    correctIndex: 0,
    explanation:
      'Les listes OCaml étant immuables et simplement chaînées, on recopie uniquement les `|l1|` maillons de `l1` pour partager directement `l2` à la fin ⇒ `O(|l1|)` !',
  },
  {
    id: 'pfq44',
    moduleId: 'p4',
    difficulty: 'examen',
    question: 'Quelle est la complexité de la version naïve `let rec renverse = function [] -> [] | t :: q -> concatene (renverse q) [t]` ?',
    options: [
      'O(n²) en temps, à cause des concaténations répétées',
      'O(n) en temps et O(n) en espace',
      'O(n log n) en temps',
      'O(n) en temps et O(1) en pile',
    ],
    correctIndex: 0,
    explanation:
      'À chaque niveau, `concatene (renverse q) [t]` parcourt toute la liste renversée `renverse q` (tailles `0, 1, ..., n-1`). Somme `n(n-1)/2 = O(n²)`. La version avec accumulateur descend à `O(n)` !',
  },
  {
    id: 'pfq45',
    moduleId: 'p4',
    difficulty: 'facile',
    question: 'Quel est le type exact de `List.fold_left` ?',
    options: [
      '(\'a -> \'b -> \'a) -> \'a -> \'b list -> \'a',
      '(\'a -> \'b -> \'b) -> \'a list -> \'b -> \'b',
      '(\'a -> \'b) -> \'a list -> \'b list',
      '(\'a -> \'a -> \'a) -> \'a -> \'a list -> \'a',
    ],
    correctIndex: 0,
    explanation:
      'Dans `List.fold_left f acc l`, l’accumulateur (`\'a`) est le 1er argument de `f` et arrive avant la liste (`\'b list`). Attention à ne pas confondre avec `fold_right` !',
  },
  {
    id: 'pfq46',
    moduleId: 'p4',
    difficulty: 'examen',
    question: 'Quel est le type exact de `List.fold_right` ?',
    options: [
      '(\'a -> \'b -> \'b) -> \'a list -> \'b -> \'b',
      '(\'a -> \'b -> \'a) -> \'a -> \'b list -> \'a',
      '(\'a -> \'b -> \'b) -> \'b -> \'a list -> \'b',
      '(\'a -> \'b -> \'a) -> \'b list -> \'a -> \'a',
    ],
    correctIndex: 0,
    explanation:
      'Piège ultra-classique en OCaml : `List.fold_right f l v` prend la LISTE en 2e argument et la valeur initiale `v` en 3e argument, et `f` prend l’élément (`\'a`) en 1er et l’accumulateur (`\'b`) en 2e !',
  },
  {
    id: 'pfq47',
    moduleId: 'p4',
    difficulty: 'examen',
    question: 'Que renvoie `List.fold_left (fun acc x -> x :: acc) [4; 5] [1; 2; 3]` ?',
    options: [
      '[3; 2; 1; 4; 5]',
      '[1; 2; 3; 4; 5]',
      '[4; 5; 1; 2; 3]',
      '[5; 4; 3; 2; 1]',
    ],
    correctIndex: 0,
    explanation:
      'Étapes : `acc = [4; 5]` → `1 :: [4; 5] = [1; 4; 5]` → `2 :: [1; 4; 5] = [2; 1; 4; 5]` → `3 :: ... = [3; 2; 1; 4; 5]`. C’est pour cela que `concatene` s’écrit avec `fold_right`, pas `fold_left` !',
  },
  {
    id: 'pfq48',
    moduleId: 'p4',
    difficulty: 'moyen',
    question: 'Que renvoie `List.fold_right (fun x acc -> x :: acc) [1; 2; 3] [4; 5]` ?',
    options: [
      '[1; 2; 3; 4; 5]',
      '[3; 2; 1; 4; 5]',
      '[4; 5; 1; 2; 3]',
      'Erreur de type',
    ],
    correctIndex: 0,
    explanation:
      '`fold_right` évalue `1 :: (2 :: (3 :: [4; 5])) = [1; 2; 3; 4; 5]`. Elle préserve l’ordre de la première liste ⇒ c’est exactement `concatene` !',
  },
  {
    id: 'pfq49',
    moduleId: 'p4',
    difficulty: 'moyen',
    question: 'Que calcule `List.fold_left (-) 10 [1; 2; 3]` vs `List.fold_right (-) [1; 2; 3] 10` ?',
    options: [
      'fold_left donne 4 ; fold_right donne -8',
      'Les deux donnent 4',
      'fold_left donne -8 ; fold_right donne 4',
      'fold_left donne 4 ; fold_right donne 8',
    ],
    correctIndex: 0,
    explanation:
      '`fold_left (-) 10 [1; 2; 3] = ((10 - 1) - 2) - 3 = 4`. `fold_right (-) [1; 2; 3] 10 = 1 - (2 - (3 - 10)) = 1 - (2 - (-7)) = 1 - 9 = -8` ! La soustraction n’est pas associative.',
  },
  {
    id: 'pfq50',
    moduleId: 'p4',
    difficulty: 'moyen',
    question: 'Concernant `recherche x l = List.fold_left (fun acc y -> acc || y = x) false l` (TD 4 Ex 3 Q3), quelle affirmation est vraie ?',
    options: [
      'Elle est toujours en Θ(n) même si x est en tête de liste : moins efficace qu’une récursion directe',
      'Elle s’arrête dès que acc vaut true grâce au court-circuit de ||',
      'Elle est en O(log n)',
      'Elle est en O(n²)',
    ],
    correctIndex: 0,
    explanation:
      'Même si `acc || ...` court-circuite l’évaluation de `y = x` une fois `acc = true`, `fold_left` continue quand même de parcourir TOUS les maillons restants de la liste jusqu’à `[]` ! Elle ne peut donc jamais faire mieux que `Θ(n)`.',
  },
  {
    id: 'pfq51',
    moduleId: 'p4',
    difficulty: 'examen',
    question: 'Dans l’Examen 2022 (TD 4 Ex 4), `let test = [(10, 120); (240, 10); (300, 2000)]`. Que renvoie `alloue 10 test` ?',
    options: [
      '[(20, 110); (240, 10); (300, 2000)]',
      '[(10, 120); (300, 2000)]',
      '[(10, 110); (240, 10); (300, 2000)]',
      '[(10, 120); (240, 10); (310, 1990)]',
    ],
    correctIndex: 0,
    explanation:
      'Stratégie First-Fit (« à sa première place possible ») : le premier bloc `(10, 120)` a taille `120 >= 10`. On alloue les 10 premiers octets `[10..20[`, il reste le bloc libre `(10 + 10, 120 - 10) = (20, 110)` !',
  },
  {
    id: 'pfq52',
    moduleId: 'p4',
    difficulty: 'examen',
    question: 'Avec `test = [(10, 120); (240, 10); (300, 2000)]`, que doit renvoyer `alloue 120 test` ?',
    options: [
      '[(240, 10); (300, 2000)] (le bloc exact est supprimé !)',
      '[(130, 0); (240, 10); (300, 2000)]',
      '[(10, 0); (240, 10); (300, 2000)]',
      'Erreur : mémoire insuffisante',
    ],
    correctIndex: 0,
    explanation:
      'Lorsque `t = taille` (`120 = 120`), la zone libre est entièrement consommée : il faut la RETIRER de la liste pour ne pas laisser un bloc invalide de taille 0 !',
  },
  {
    id: 'pfq53',
    moduleId: 'p4',
    difficulty: 'examen',
    question: 'Avec `mem = [(10, 120); (240, 10); (300, 2000)]`, que renvoie `libere 130 110 mem` si l’on fusionne les blocs libres adjacents ?',
    options: [
      '[(10, 240); (300, 2000)] (double fusion à gauche ET à droite !)',
      '[(10, 120); (130, 110); (240, 10); (300, 2000)]',
      '[(10, 230); (240, 10); (300, 2000)]',
      'Erreur : chevauchement mémoire',
    ],
    correctIndex: 0,
    explanation:
      'Le premier bloc `(10, 120)` finit à `10 + 120 = 130`. Le bloc libéré `(130, 110)` va de `130` à `240`, juste où commence `(240, 10)` ! Double fusion (coalescing) : `(10, 120 + 110 + 10) = (10, 240)` !',
  },
  {
    id: 'pfq54',
    moduleId: 'p4',
    difficulty: 'moyen',
    question: 'Laquelle de ces listes mémoire fait renvoyer `false` à `verifie` (TD 4 Ex 4 Q1) ?',
    options: [
      '[(10, 300); (240, 10); (300, 2000)]',
      '[(10, 120); (240, 10); (300, 2000)]',
      '[]',
      '[(0, 50); (50, 100)] (si l’adjacence sans chevauchement est autorisée)',
    ],
    correctIndex: 0,
    explanation:
      'Le premier bloc `(10, 300)` couvre `[10, 310[`, ce qui empiète sur le second qui commence à `240` (`10 + 300 = 310 > 240`) ⇒ `verifie` renvoie `false`.',
  },
];

// Fix distractor in pfq34 so there is strictly ONE valid answer:
PF_QUIZ_QUESTIONS.forEach((q) => {
  if (q.id === 'pfq34') {
    q.options = [
      'fun f -> f 0 + 1',
      'fun f -> f 0',
      'fun f -> f true',
      'fun f x -> f x + 1',
    ];
    q.explanation =
      '`fun f -> f 0` a pour type `(int -> \'a) -> \'a` (trop général : la sortie n’est pas contrainte à `int`). `fun f -> f true` a pour type `(bool -> \'a) -> \'a`. `fun f x -> f x + 1` a pour type `(\'a -> int) -> \'a -> int`. Seule `fun f -> f 0 + 1` impose entrée `int` ET sortie `int` ⇒ `(int -> int) -> int` !';
  }
});
