import { PfMatchDeck, PfTrueFalseItem, PfWorkshopChallenge } from '../../types';

export const PF_TRUE_FALSE_ITEMS: PfTrueFalseItem[] = [
  // TD 1
  {
    id: 'pftf01',
    moduleId: 'p1',
    statement: 'Après `let x = 4`, `let y = x + 1`, puis `let x = 10`, la valeur de `y` devient automatiquement `11`.',
    isTrue: false,
    trapLabel: 'Immuabilité & shadowing',
    explanation:
      'FAUX ! En OCaml, les liaisons sont immuables et évaluées strictement : `y` reste définitivement égal à `5`. `let x = 10` masque simplement l’ancien `x`.',
  },
  {
    id: 'pftf02',
    moduleId: 'p1',
    statement: 'Une variable déclarée par `let x = 4 in x + 1` n’est plus accessible après l’expression `x + 1`.',
    isTrue: true,
    explanation:
      'VRAI ! La portée d’une déclaration locale `let x = e1 in e2` est strictement limitée à l’expression `e2`.',
  },
  {
    id: 'pftf03',
    moduleId: 'p1',
    statement: 'En OCaml, `2 + 3.5` est évalué à `5.5` par conversion automatique de `int` vers `float`.',
    isTrue: false,
    trapLabel: 'Typage fort int/float',
    explanation:
      'FAUX ! Il n’y a aucune conversion implicite en OCaml. Il faut écrire `float_of_int 2 +. 3.5` (ou `2. +. 3.5`).',
  },
  {
    id: 'pftf04',
    moduleId: 'p1',
    statement: 'En OCaml, l’expression `\'a\' ^ "bcd"` renvoie la chaîne `"abcd"`.',
    isTrue: false,
    trapLabel: 'char vs string (TD 3 Ex 2)',
    explanation:
      'FAUX ! `\'a\'` est un `char`, tandis que `(^)` attend deux `string`. Il faut `String.make 1 \'a\' ^ "bcd"` ou `"a" ^ "bcd"`.',
  },
  {
    id: 'pftf05',
    moduleId: 'p1',
    statement: 'L’expression `not 0` est acceptée en OCaml et renvoie `true`.',
    isTrue: false,
    trapLabel: 'int ≠ bool (TD 3 Ex 2)',
    explanation:
      'FAUX ! `not : bool -> bool` refuse l’entier `0 : int`. En OCaml, les entiers ne sont jamais convertis en booléens.',
  },
  {
    id: 'pftf06',
    moduleId: 'p1',
    statement: 'Le mot-clé `rec` est obligatoire dans `let rec f n = ...` pour que `f` puisse s’appeler elle-même.',
    isTrue: true,
    explanation:
      'VRAI ! Sans `rec`, `f` n’est pas encore dans l’environnement dans son propre corps.',
  },
  {
    id: 'pftf07',
    moduleId: 'p1',
    statement: 'Dans `e1 ; e2`, OCaml attend que `e1` soit de type `unit` et renvoie la valeur de `e2`.',
    isTrue: true,
    explanation:
      'VRAI ! Si `e1` n’est pas de type `unit` (ex. `x + 1; 2`), OCaml émet un avertissement (Warning 10 : expression should have type unit).',
  },
  {
    id: 'pftf08',
    moduleId: 'p1',
    statement: 'L’expression `if p i then print_int i; print_newline ()` n’exécute `print_newline ()` que si `p i` est vrai.',
    isTrue: false,
    trapLabel: 'Priorité de ; vs if',
    explanation:
      'FAUX ! `;` a une priorité plus faible que `if ... then`. Sans parenthèses `(print_int i; print_newline ())`, `print_newline ()` est exécuté dans TOUS les cas !',
  },
  {
    id: 'pftf09',
    moduleId: 'p1',
    statement: 'Pour un entier `s` de secondes, `s / 60` effectue une division entière (tronquée vers 0) de type `int`.',
    isTrue: true,
    explanation:
      'VRAI ! `(/) : int -> int -> int` est la division euclidienne entière (`3665 / 60 = 61`).',
  },

  // TD 2
  {
    id: 'pftf10',
    moduleId: 'p2',
    statement: 'La portée des variables en OCaml est LEXICALE (statique) : une fonction capture l’environnement au moment de sa DÉFINITION.',
    isTrue: true,
    explanation:
      'VRAI ! C’est le principe des fermetures (closures) : redéfinir une variable globale après la création de `f` ne change pas le comportement de `f`.',
  },
  {
    id: 'pftf11',
    moduleId: 'p2',
    statement: 'Dans `let y = 8`, `let f x = y + x`, `let y = 3`, `let z = f 9`, la variable `z` vaut `12`.',
    isTrue: false,
    trapLabel: 'Fermeture lexicale (TD 2 Ex 2)',
    explanation:
      'FAUX ! `f` a capturé `y = 8` lors de sa définition. `f 9` vaut donc `8 + 9 = 17` (et non `3 + 9 = 12`) !',
  },
  {
    id: 'pftf12',
    moduleId: 'p2',
    statement: 'Après `let myRandom = Random.int 100`, `let x = myRandom`, `let y = myRandom`, on a toujours `x = y`.',
    isTrue: true,
    trapLabel: 'Évaluation stricte (TD 2 Ex 2)',
    explanation:
      'VRAI ! `Random.int 100` est évalué une seule fois à la définition de `myRandom : int`. Il faut écrire `let myRandom () = Random.int 100` pour retirer un nombre à chaque appel.',
  },
  {
    id: 'pftf13',
    moduleId: 'p2',
    statement: 'Appeler `altitude_max (syracuse m) k` est valide en OCaml mais calcule l’altitude maximale en O(k²) au lieu de O(k).',
    isTrue: true,
    explanation:
      'VRAI ! `syracuse m` a bien le type `int -> int` par application partielle, mais `syracuse m i` recalcule depuis `u_0` pour chaque `i ∈ [0..k]`.',
  },
  {
    id: 'pftf14',
    moduleId: 'p2',
    statement: 'En OCaml, `a -> b -> c` signifie `(a -> b) -> c`.',
    isTrue: false,
    trapLabel: 'Associativité de ->',
    explanation:
      'FAUX ! La flèche de type `->` est associative à DROITE : `a -> b -> c` signifie `a -> (b -> c)`.',
  },
  {
    id: 'pftf15',
    moduleId: 'p2',
    statement: 'Une fonction récursive terminale consomme un espace pile constant O(1) en OCaml.',
    isTrue: true,
    explanation:
      'VRAI ! Le compilateur OCaml réutilise le cadre de pile courant (Tail Call Optimization) quand l’appel récursif est la toute dernière opération.',
  },
  {
    id: 'pftf16',
    moduleId: 'p2',
    statement: 'Si `let test_altitude x m = x < m`, alors l’application partielle `test_altitude m` teste si un entier est inférieur à `m`.',
    isTrue: false,
    trapLabel: 'Ordre des paramètres',
    explanation:
      'FAUX ! Si `x` est en premier et `m` en second, `test_altitude m` fixe `x = m` et teste `m < y` (donc `y > m`), l’inverse ! Il faut mettre `m` en premier : `let test_altitude m x = x < m`.',
  },
  {
    id: 'pftf17',
    moduleId: 'p2',
    statement: 'OCaml utilise par défaut l’évaluation paresseuse (appel par nom / call-by-need) comme Haskell.',
    isTrue: false,
    trapLabel: 'Strict vs Paresseux',
    explanation:
      'FAUX ! OCaml utilise l’évaluation STRICTE (appel par valeur) : les arguments sont toujours évalués avant d’entrer dans la fonction.',
  },

  // TD 3
  {
    id: 'pftf18',
    moduleId: 'p3',
    statement: 'L’expression `if (x = 3) then 2` est bien typée en OCaml et renvoie `2` ou `()`.',
    isTrue: false,
    trapLabel: 'if sans else (TD 3 Ex 2)',
    explanation:
      'FAUX ! Sans `else`, la branche `then` DOIT être de type `unit`. Ici `2 : int` ≠ `unit` ⇒ erreur de typage !',
  },
  {
    id: 'pftf19',
    moduleId: 'p3',
    statement: 'Le type le plus général de `fun f x -> f (f x)` est `(\'a -> \'b) -> \'a -> \'b`.',
    isTrue: false,
    trapLabel: 'Contrainte sur f(f x)',
    explanation:
      'FAUX ! Comme le retour de `f x` est repassé en argument à `f`, le type d’entrée et le type de sortie de `f` doivent être identiques : `(\'a -> \'a) -> \'a -> \'a`.',
  },
  {
    id: 'pftf20',
    moduleId: 'p3',
    statement: 'L’expression `fun x -> x *. 3` est mal typée en OCaml.',
    isTrue: true,
    trapLabel: '3 vs 3.',
    explanation:
      'VRAI ! `*.` attend deux `float`, mais `3` est un `int`. Il faudrait `fun x -> x *. 3.`.',
  },
  {
    id: 'pftf21',
    moduleId: 'p3',
    statement: 'En OCaml, le type le plus général de `fun f -> f 0` est `(int -> int) -> int`.',
    isTrue: false,
    trapLabel: 'Polymorphisme de retour',
    explanation:
      'FAUX ! Son type le plus général est `(int -> \'a) -> \'a`, car rien ne contraint la sortie de `f` à être `int`.',
  },
  {
    id: 'pftf22',
    moduleId: 'p3',
    statement: 'Dans un type somme (`type point = P2D of point2D | P3D of point3D`), les noms de constructeurs doivent commencer par une majuscule.',
    isTrue: true,
    explanation:
      'VRAI ! En OCaml, tout constructeur de variant commence par une MAJUSCULE (`None`, `Some`, `P2D`, `P3D`), et tout identifiant de valeur/variable par une minuscule.',
  },
  {
    id: 'pftf23',
    moduleId: 'p3',
    statement: 'Le type `\'a option` permet de détecter à la compilation l’oubli du cas d’absence de valeur (`None`).',
    isTrue: true,
    explanation:
      'VRAI ! Contrairement à `null`, impossible d’utiliser un `float option` comme un `float` sans filtrer explicitement `Some` et `None`.',
  },
  {
    id: 'pftf24',
    moduleId: 'p3',
    statement: 'La fonction `bind` sur `option` a pour type `\'a option -> (\'a -> \'b) -> \'b option`.',
    isTrue: false,
    trapLabel: 'bind vs Option.map',
    explanation:
      'FAUX ! Ce type est celui de `Option.map` ! Pour `bind`, la fonction `f` renvoie ELLE-MÊME une option : `\'a option -> (\'a -> \'b option) -> \'b option` (évitant un `\'b option option`).',
  },
  {
    id: 'pftf25',
    moduleId: 'p3',
    statement: 'Avec `bind`, la composition `compose f g x` s’écrit simplement `bind (f x) g`.',
    isTrue: true,
    explanation:
      'VRAI ! Si `f x` vaut `None`, `bind` propage `None`; si `f x` vaut `Some b`, `bind` applique `g b : \'c option`.',
  },
  {
    id: 'pftf26',
    moduleId: 'p3',
    statement: '`fun f x -> let y = f x in (x, y)` a pour type `(\'a -> \'b) -> \'a -> \'a * \'b`.',
    isTrue: true,
    explanation:
      'VRAI ! `x : \'a`, `y = f x : \'b`, et le couple `(x, y)` est de type `\'a * \'b`.',
  },
  {
    id: 'pftf27',
    moduleId: 'p3',
    statement: 'Dans `if x then y else z + 1`, `y` peut être de type `\'a` quelconque.',
    isTrue: false,
    trapLabel: 'Branches de même type',
    explanation:
      'FAUX ! Les deux branches `then` et `else` doivent avoir le MÊME type. Comme `z + 1 : int`, `y` est forcément contraint à `int` !',
  },

  // TD 4
  {
    id: 'pftf28',
    moduleId: 'p4',
    statement: 'L’expression `let f3 x y = x :: y :: x` a pour type `\'a -> \'a -> \'a list`.',
    isTrue: false,
    trapLabel: 'Occurs-check (TD 4 Ex 1)',
    explanation:
      'FAUX ! `x` est à la fois élément (`\'a`) et liste (`\'a list`) ⇒ équation cyclique `\'a = \'a list` rejetée par OCaml (occurs-check) !',
  },
  {
    id: 'pftf29',
    moduleId: 'p4',
    statement: 'En OCaml, `[1, 2, 3]` est une liste de trois entiers de type `int list`.',
    isTrue: false,
    trapLabel: 'Virgule vs point-virgule',
    explanation:
      'FAUX ! La virgule construit un triplet : `[1, 2, 3]` est une liste à 1 élément de type `(int * int * int) list`. Pour 3 entiers, il faut `[1; 2; 3]`.',
  },
  {
    id: 'pftf30',
    moduleId: 'p4',
    statement: 'La concaténation `l1 @ l2` a une complexité temporelle en O(|l₁|), indépendante de la longueur de l₂.',
    isTrue: true,
    explanation:
      'VRAI ! Seuls les maillons de `l1` sont parcourus et reconstruits ; `l2` est partagée directement en O(1).',
  },
  {
    id: 'pftf31',
    moduleId: 'p4',
    statement: 'La version naïve de `renverse` utilisant `renverse q @ [t]` s’exécute en temps linéaire O(n).',
    isTrue: false,
    trapLabel: 'Complexité renverse O(n²)',
    explanation:
      'FAUX ! Les concaténations répétées coûtent `0 + 1 + ... + (n-1) = O(n²)`. Il faut un accumulateur avec `::` pour descendre en `O(n)` !',
  },
  {
    id: 'pftf32',
    moduleId: 'p4',
    statement: 'En OCaml, `List.fold_left` est récursive terminale, mais `List.fold_right` ne l’est PAS.',
    isTrue: true,
    explanation:
      'VRAI ! `fold_left` accumule en descendant (pile `O(1)`), alors que `fold_right` doit descendre jusqu’au bout de la liste avant d’appliquer `f` en remontant (pile `O(n)`).',
  },
  {
    id: 'pftf33',
    moduleId: 'p4',
    statement: '`List.fold_right` prend ses arguments dans le même ordre que `List.fold_left` : `(f, v, l)`.',
    isTrue: false,
    trapLabel: 'Ordre arguments fold_right',
    explanation:
      'FAUX ! `List.fold_left` prend `f v l`, mais `List.fold_right` prend `f l v` (la liste AVANT la valeur initiale `v`) !',
  },
  {
    id: 'pftf34',
    moduleId: 'p4',
    statement: 'Écrire `recherche x l` avec `List.fold_left` est optimal même quand `x` se trouve en première position.',
    isTrue: false,
    trapLabel: 'Pas de court-circuit sur fold',
    explanation:
      'FAUX ! `fold_left` parcourt obligatoirement toute la liste jusqu’à `[]` (`Θ(n)`), alors qu’une récursion directe s’arrête dès le 1er élément (`O(1)`).',
  },
  {
    id: 'pftf35',
    moduleId: 'p4',
    statement: 'On peut écrire `concatene l1 l2` avec `List.fold_right (fun x acc -> x :: acc) l1 l2`.',
    isTrue: true,
    explanation:
      'VRAI ! `fold_right` reconstruit `x1 :: (x2 :: ... :: l2)` dans le bon ordre en `O(|l1|)`.',
  },
  {
    id: 'pftf36',
    moduleId: 'p4',
    statement: 'Dans `alloue taille l` (Examen 2022), si un bloc `(a, t)` a exactement `t = taille`, on doit laisser `(a + taille, 0)` dans la liste.',
    isTrue: false,
    trapLabel: 'Bloc de taille 0 (Ex. 2022)',
    explanation:
      'FAUX ! Un bloc libre de taille 0 ne représente aucune mémoire disponible et polluerait la liste (et violerait `t > 0`) : il faut SUPPRIMER ce bloc de la liste !',
  },
  {
    id: 'pftf37',
    moduleId: 'p4',
    statement: 'Dans `libere adr t l` (Examen 2022), libérer un bloc peut déclencher une fusion avec le bloc précédent ET le bloc suivant en même temps.',
    isTrue: true,
    explanation:
      'VRAI ! Si le bloc libéré comble exactement l’espace occupé entre `(a1, t1)` et `(a2, t2)` (`a1 + t1 = adr` et `adr + t = a2`), les trois blocs fusionnent en un seul `(a1, t1 + t + t2)` !',
  },
  {
    id: 'pftf38',
    moduleId: 'p4',
    statement: 'L’opérateur `::` associe à gauche : `1 :: 2 :: []` signifie `(1 :: 2) :: []`.',
    isTrue: false,
    trapLabel: 'Associativité de ::',
    explanation:
      'FAUX ! `::` associe à DROITE : `1 :: (2 :: [])`. `(1 :: 2)` serait même une erreur de type car `2` n’est pas une liste !',
  },
];

export const PF_MATCH_DECKS: PfMatchDeck[] = [
  {
    id: 'pfm-ops',
    title: 'Deck 1 · Types de base & Opérateurs OCaml',
    subtitle: 'Associe chaque opération / expression à son type ou effet exact (TD 1 & TD 3)',
    moduleId: 'p1',
    pairs: [
      { id: 'op1', left: '(+)', right: 'int -> int -> int', isCode: true },
      { id: 'op2', left: '(*. )', right: 'float -> float -> float', isCode: true },
      { id: 'op3', left: '(^)', right: 'string -> string -> string', isCode: true },
      { id: 'op4', left: 'String.make 1 c', right: 'Convertit un char en string (longueur 1)' },
      { id: 'op5', left: 'print_int', right: 'int -> unit', isCode: true },
      { id: 'op6', left: 's.[0]', right: 'Accède au 1er caractère (char) de s' },
    ],
  },
  {
    id: 'pfm-eval',
    title: 'Deck 2 · Évaluation, Portée & Récursion',
    subtitle: 'Associe chaque concept du TD 2 à sa définition précise',
    moduleId: 'p2',
    pairs: [
      { id: 'ev1', left: 'Masquage (shadowing)', right: 'Une nouvelle liaison let cache l’ancienne sans la muter' },
      { id: 'ev2', left: 'Fermeture (closure)', right: 'Code d’une fonction + environnement lexical à sa définition' },
      { id: 'ev3', left: 'Évaluation stricte', right: 'Les arguments sont totalement évalués avant l’appel' },
      { id: 'ev4', left: 'Application partielle', right: 'syracuse m : int -> int (1 seul argument fourni sur 2)' },
      { id: 'ev5', left: 'Récursion terminale', right: 'Appel récursif en dernière position ⇒ pile O(1)' },
      { id: 'ev6', left: 'Thunk unit -> int', right: 'let myRandom () = Random.int 100 (réévalué à chaque appel)' },
    ],
  },
  {
    id: 'pfm-infer',
    title: 'Deck 3 · Inférence de Types (TD 3 Ex 2)',
    subtitle: 'Associe chaque expression OCaml au type le plus général inféré',
    moduleId: 'p3',
    pairs: [
      { id: 'in1', left: 'fun x -> x', right: '\'a -> \'a', isCode: true },
      { id: 'in2', left: 'fun x y -> x', right: '\'a -> \'b -> \'a', isCode: true },
      { id: 'in3', left: 'fun x y -> (y, x)', right: '\'a -> \'b -> \'b * \'a', isCode: true },
      { id: 'in4', left: 'fun f x -> f (f x)', right: '(\'a -> \'a) -> \'a -> \'a', isCode: true },
      { id: 'in5', left: 'fun f g x -> g (f x)', right: '(\'a -> \'b) -> (\'b -> \'c) -> \'a -> \'c', isCode: true },
      { id: 'in6', left: 'fun f x -> let y = f x in (x, y)', right: '(\'a -> \'b) -> \'a -> \'a * \'b', isCode: true },
    ],
  },
  {
    id: 'pfm-option',
    title: 'Deck 4 · Type option & Monade (TD 3 Ex 4)',
    subtitle: 'Associe chaque fonction sur option à sa signature exacte',
    moduleId: 'p3',
    pairs: [
      { id: 'opt1', left: 'racine_option', right: 'float -> float option', isCode: true },
      { id: 'opt2', left: 'div_option', right: 'float -> float -> float option', isCode: true },
      { id: 'opt3', left: 'bind', right: '\'a option -> (\'a -> \'b option) -> \'b option', isCode: true },
      { id: 'opt4', left: 'compose', right: '(\'a -> \'b option) -> (\'b -> \'c option) -> \'a -> \'c option', isCode: true },
      { id: 'opt5', left: 'filter_option', right: '\'a option list -> \'a list', isCode: true },
      { id: 'opt6', left: 'map_filter', right: '(\'a -> \'b option) -> \'a list -> \'b list', isCode: true },
    ],
  },
  {
    id: 'pfm-lists',
    title: 'Deck 5 · Listes, Itérateurs & Complexités (TD 4)',
    subtitle: 'Associe chaque opération / itérateur sur listes à son type ou sa complexité',
    moduleId: 'p4',
    pairs: [
      { id: 'ls1', left: 'Ajout en tête (x :: l)', right: 'O(1) en temps et espace' },
      { id: 'ls2', left: 'Concaténation (l1 @ l2)', right: 'O(|l1|) — linéaire en la 1re liste' },
      { id: 'ls3', left: 'renverse naïve (q @ [t])', right: 'O(n²) en temps (à éviter !)' },
      { id: 'ls4', left: 'renverse avec accumulateur', right: 'O(n) en temps, O(1) en pile' },
      { id: 'ls5', left: 'List.fold_left', right: '(\'a -> \'b -> \'a) -> \'a -> \'b list -> \'a (terminale)', isCode: true },
      { id: 'ls6', left: 'List.fold_right', right: '(\'a -> \'b -> \'b) -> \'a list -> \'b -> \'b (non terminale)', isCode: true },
    ],
  },
];

export const PF_WORKSHOP_CHALLENGES: PfWorkshopChallenge[] = [
  {
    id: 'pfw-env-td2',
    moduleId: 'p2',
    kindLabel: 'TD 2 · Environnements & Fermetures',
    title: 'Trace d’évaluation lexicale (TD 2 Ex 2)',
    difficulty: 'examen',
    problemCode: `let x = 3 + 5
let y = x
let x = if (y > 10) then y + 3 else x + 4
let f x = y + x
let y = 3
let z = f 9`,
    contextNote:
      'Suis l’évolution exacte de l’environnement lexical à chaque déclaration, jusqu’au calcul de z (piège classique de fermeture !).',
    steps: [
      {
        currentState: 'Environnement initial : [] → Lignes 1 et 2 : let x = 3 + 5 ; let y = x',
        prompt: 'Quel est l’environnement après les deux premières lignes ?',
        correctChoice: '[x ↦ 8 ; y ↦ 8]',
        choices: ['[x ↦ 8 ; y ↦ 8]', '[x ↦ 3 + 5 ; y ↦ x] (non évalué)', '[x ↦ 8 ; y ↦ 0]', '[x ↦ 5 ; y ↦ 8]'],
        badge: 'Évaluation stricte',
        explanation:
          '3 + 5 est immédiatement évalué à 8. Ensuite x est recherché dans l’environnement (8) et lié à y.',
      },
      {
        currentState: 'Env = [x ↦ 8 ; y ↦ 8] → Ligne 3 : let x = if (y > 10) then y + 3 else x + 4',
        prompt: 'Comment s’évalue la ligne 3 et quel est le nouvel environnement ?',
        correctChoice: 'y > 10 est faux ⇒ branche else : 8 + 4 = 12 ⇒ Env = [x ↦ 12 ; y ↦ 8]',
        choices: [
          'y > 10 est faux ⇒ branche else : 8 + 4 = 12 ⇒ Env = [x ↦ 12 ; y ↦ 8]',
          'y > 10 est vrai ⇒ 8 + 3 = 11 ⇒ Env = [x ↦ 11 ; y ↦ 8]',
          'x est modifié en place, donc y devient aussi 12',
          'Erreur : x apparaît dans sa propre définition sans let rec',
        ],
        badge: 'Masquage (shadowing)',
        explanation:
          'Dans un `let` non récursif, le `x` à droite désigne l’ANCIEN `x = 8`. Le nouveau `x = 12` masque l’ancien sans modifier `y = 8`.',
      },
      {
        currentState: 'Env = [x ↦ 12 ; y ↦ 8] → Ligne 4 : let f x = y + x',
        prompt: 'Quelle valeur est associée à `f` dans l’environnement ?',
        correctChoice: 'La fermeture <fun x -> y + x, env = [x ↦ 12 ; y ↦ 8]> (y = 8 est capturé !)',
        choices: [
          'La fermeture <fun x -> y + x, env = [x ↦ 12 ; y ↦ 8]> (y = 8 est capturé !)',
          'La valeur entière 20 (= 8 + 12)',
          'Le code brut fun x -> y + x sans aucun environnement',
          'La fermeture <fun x -> 3 + x>',
        ],
        badge: 'Création de fermeture',
        explanation:
          'Définir une fonction ne l’évalue pas : cela construit une fermeture capturant l’environnement lexical courant (donc `y ↦ 8`).',
      },
      {
        currentState: 'Env = [x ↦ 12 ; y ↦ 8 ; f ↦ <fun x -> y + x, env1>] → Lignes 5 & 6 : let y = 3 ; let z = f 9',
        prompt: 'Que renvoie `f 9` malgré le `let y = 3` ?',
        correctChoice: '17 (on évalue y + x dans [x ↦ 9] + env1 où y = 8)',
        choices: [
          '17 (on évalue y + x dans [x ↦ 9] + env1 où y = 8)',
          '12 (on utilise le nouveau y = 3 global)',
          '21 (on utilise x = 12 et l’argument 9)',
          '11 (on utilise y = 8 et y = 3)',
        ],
        badge: 'Portée lexicale',
        explanation:
          'L’appel `f 9` restaure l’environnement capturé `env1` (`y ↦ 8`) et lie le paramètre `x ↦ 9` (qui masque `x ↦ 12`). Résultat : `8 + 9 = 17` !',
      },
    ],
    finalSummary:
      'Résultat final : z = 17. Retiens le réflexe examen : chaque `fun`/`let f` fige l’environnement du moment dans une fermeture ; tout `let y = ...` ultérieur ne l’affecte jamais.',
  },
  {
    id: 'pfw-syracuse',
    moduleId: 'p2',
    kindLabel: 'TD 2 · Ordre supérieur & Syracuse',
    title: 'Suite de Syracuse & Application partielle',
    difficulty: 'moyen',
    problemCode: `(* u_0 = m ; u_{n+1} = u_n / 2 si pair, 3*u_n + 1 sinon *)
(* Objectif : syracuse, altitude_max, test_altitude et applique_test *)`,
    contextNote:
      'Construis les choix d’architecture clés du TD 2 Ex 1 : récursion terminale, piège de complexité et ordre des paramètres.',
    steps: [
      {
        currentState: 'Question 2 : Écrire `syracuse m k` calculant le k-ième terme u_k.',
        prompt: 'Quelle implémentation est à la fois récursive terminale (pile O(1)) ET permet l’application partielle `syracuse m` ?',
        correctChoice: 'let rec syracuse m k = if k = 0 then m else syracuse (if est_pair m then m/2 else 3*m+1) (k-1)',
        choices: [
          'let rec syracuse m k = if k = 0 then m else syracuse (if est_pair m then m/2 else 3*m+1) (k-1)',
          'let rec syracuse k m = if k = 0 then m else let u = syracuse (k-1) m in if est_pair u then u/2 else 3*u+1',
          'let rec syracuse (m, k) = if k = 0 then m else syracuse (m/2, k-1)',
          'let syracuse m k = m / 2',
        ],
        badge: 'Récursion terminale + Curry',
        explanation:
          'Mettre `m` en 1er permet `syracuse m : int -> int` ; avancer `m` à chaque étape rend l’appel terminal (pile `O(1)`).',
      },
      {
        currentState: 'Question 4 : On dispose de `altitude_max : (int -> int) -> int -> int`.',
        prompt: 'Que dire de l’appel `altitude_max (syracuse m) k` ?',
        correctChoice: 'Il compile et est correct, mais sa complexité est O(k²) au lieu de O(k)',
        choices: [
          'Il compile et est correct, mais sa complexité est O(k²) au lieu de O(k)',
          'Il ne compile pas car syracuse attend 2 entiers',
          'Il est optimal en temps O(k)',
          'Il ne fonctionne que pour m pair',
        ],
        badge: 'Piège O(k²)',
        explanation:
          'Pour chaque `i` de `0` à `k`, `syracuse m i` repart de `u_0 = m` (0 + 1 + ... + k = O(k²)). Un calcul direct passant `u` de proche en proche est en O(k).',
      },
      {
        currentState: 'Questions 5–6 : Unifier `test_vol` (`x = 1`) et `test_altitude` (`x < m`) dans `applique_test`.',
        prompt: 'Quel ordre de paramètres pour `test_altitude` donne le même type `int -> bool` que `test_vol` ?',
        correctChoice: 'let test_altitude m x = x < m  ⇒  applique_test (test_altitude m) (syracuse m) k',
        choices: [
          'let test_altitude m x = x < m  ⇒  applique_test (test_altitude m) (syracuse m) k',
          'let test_altitude x m = x < m  ⇒  applique_test (test_altitude m) (syracuse m) k',
          'let test_altitude (m, x) = x < m  ⇒  applique_test test_altitude (syracuse m) k',
          'Impossible sans créer deux fonctions applique_test distinctes',
        ],
        badge: 'Ordre des arguments',
        explanation:
          'En mettant le paramètre de configuration `m` en premier, `test_altitude m` a pour type `int -> bool`, exactement comme `test_vol` !',
      },
    ],
    finalSummary:
      'En programmation fonctionnelle, placer les paramètres "fixes" (comme `m`) en premier permet de spécialiser proprement les fonctions par application partielle.',
  },
  {
    id: 'pfw-infer-td3',
    moduleId: 'p3',
    kindLabel: 'TD 3 · Inférence de types',
    title: 'Résoudre les contraintes de typage (TD 3 Ex 2)',
    difficulty: 'examen',
    problemCode: `1) fun f x -> f (f x)
2) if (x = 3) then 2
3) if p x then f x else y`,
    contextNote:
      'Applique la méthode d’inférence Hindley-Milner par équations de contraintes sur trois grands classiques du TD 3.',
    steps: [
      {
        currentState: 'Expression 1 : fun f x -> f (f x). On pose f : t_f, x : t_x.',
        prompt: 'Quelles contraintes sont générées par l’application interne `f x` puis externe `f (f x)` ?',
        correctChoice: 't_f = t_x -> t_1 ET t_f = t_1 -> t_2 ⇒ t_1 = t_x et t_2 = t_1 ⇒ (\'a -> \'a) -> \'a -> \'a',
        choices: [
          't_f = t_x -> t_1 ET t_f = t_1 -> t_2 ⇒ t_1 = t_x et t_2 = t_1 ⇒ (\'a -> \'a) -> \'a -> \'a',
          't_f = t_x -> t_1 seulement ⇒ (\'a -> \'b) -> \'a -> \'b',
          't_f = int -> int ⇒ (int -> int) -> int -> int',
          'Contrainte cyclique t_x = t_x -> t_1 ⇒ erreur',
        ],
        badge: 'Unification',
        explanation:
          'Deux applications de la même fonction `f` forcent l’égalité des deux flèches : `(t_x -> t_1) = (t_1 -> t_2)` donc `t_x = t_1 = t_2 = \'a`.',
      },
      {
        currentState: 'Expression 2 : if (x = 3) then 2',
        prompt: 'Pourquoi OCaml rejette-t-il cette expression ?',
        correctChoice: 'Un if sans else impose `then` de type unit ; ici `2 : int` ≠ `unit`',
        choices: [
          'Un if sans else impose `then` de type unit ; ici `2 : int` ≠ `unit`',
          'Parce que `=` ne s’applique pas aux entiers',
          'Parce que les parenthèses autour de (x = 3) sont interdites',
          'Elle n’est pas rejetée : elle renvoie `2` de type int',
        ],
        badge: 'Règle if sans else',
        explanation:
          '`if c then e` est du sucre pour `if c then e else ()`. L’unification de `int` (branche `then`) et `unit` (branche `else` implicite) échoue !',
      },
      {
        currentState: 'Expression 3 : if p x then f x else y',
        prompt: 'Quelles sont les contraintes les plus générales sur `p`, `f`, `x`, `y` et le type final ?',
        correctChoice: 'x : \'a, p : \'a -> bool, f : \'a -> \'b, y : \'b ⇒ type global : \'b',
        choices: [
          'x : \'a, p : \'a -> bool, f : \'a -> \'b, y : \'b ⇒ type global : \'b',
          'x : \'a, p : \'a -> bool, f : \'a -> \'a, y : \'a ⇒ type global : \'a',
          'x : int, p : int -> bool, f : int -> int, y : int ⇒ type global : int',
          'x : \'a, p : \'a -> bool, f : \'a -> \'b, y : \'c ⇒ type global : \'b',
        ],
        badge: 'Variables libres',
        explanation:
          '`p` et `f` prennent tous deux `x : \'a`. La condition impose `bool` en sortie de `p`. Les deux branches `f x` et `y` doivent partager un même type `\'b` (qui peut différer de `\'a`).',
      },
    ],
    finalSummary:
      'Toujours poser une variable de type par sous-expression, traduire chaque application et chaque `if` en équations, puis unifier sans sur-contraindre !',
  },
  {
    id: 'pfw-option',
    moduleId: 'p3',
    kindLabel: 'TD 3 · Monade option',
    title: 'Composer div_option et racine_option (Milewski)',
    difficulty: 'moyen',
    problemCode: `type 'a option = None | Some of 'a
let racine_option x = if x >= 0. then Some (sqrt x) else None
let div_option x y = if y <> 0. then Some (x /. y) else None`,
    contextNote:
      'Assemble `bind`, `compose` et `div_racine_option` pour calculer √(x/y) sans aucune exception ni imbrication de match.',
    steps: [
      {
        currentState: 'Étape 1 : Écrire `bind : \'a option -> (\'a -> \'b option) -> \'b option`.',
        prompt: 'Quel filtrage implémente correctement `bind x f` ?',
        correctChoice: 'match x with None -> None | Some a -> f a',
        choices: [
          'match x with None -> None | Some a -> f a',
          'match x with None -> None | Some a -> Some (f a)',
          'match x with None -> f () | Some a -> a',
          'Some (f x)',
        ],
        badge: 'bind',
        explanation:
          'Attention : `f` renvoie DÉJÀ une `\'b option` ! Écrire `Some (f a)` produirait un `\'b option option` (erreur de type).',
      },
      {
        currentState: 'Étape 2 : Écrire `compose : (\'a -> \'b option) -> (\'b -> \'c option) -> \'a -> \'c option` avec `bind`.',
        prompt: 'Quelle écriture est exacte ?',
        correctChoice: 'let compose f g x = bind (f x) g',
        choices: [
          'let compose f g x = bind (f x) g',
          'let compose f g x = bind x (fun a -> g (f a))',
          'let compose f g x = g (f x)',
          'let compose f g x = bind (g x) f',
        ],
        badge: 'Composition de Kleisli',
        explanation:
          'On applique d’abord `f x : \'b option`, puis `bind` passe la valeur `b` à `g : \'b -> \'c option` (ou propage `None`).',
      },
      {
        currentState: 'Étape 3 : Définir `div_racine_option : float -> float -> float option` avec `compose`.',
        prompt: 'Comment combiner `div_option` (2 arguments) et `racine_option` (1 argument) via `compose` ?',
        correctChoice: 'let div_racine_option x y = compose (div_option x) racine_option y',
        choices: [
          'let div_racine_option x y = compose (div_option x) racine_option y',
          'let div_racine_option x y = compose div_option racine_option x y',
          'let div_racine_option x y = compose racine_option (div_option x) y',
          'let div_racine_option x y = racine_option (div_option x y)',
        ],
        badge: 'Application partielle + compose',
        explanation:
          '`div_option x` a pour type `float -> float option`, exactement compatible avec le 1er paramètre de `compose` ! Puis `racine_option : float -> float option` suit.',
      },
      {
        currentState: 'Étape 4 : Écrire `racine_liste : float list -> float list` avec `map_filter`.',
        prompt: 'Quelle écriture concise fonctionne en une ligne ?',
        correctChoice: 'let racine_liste = map_filter racine_option',
        choices: [
          'let racine_liste = map_filter racine_option',
          'let racine_liste = List.map racine_option',
          'let racine_liste l = filter_option (racine_option l)',
          'let racine_liste = compose racine_option filter_option',
        ],
        badge: 'Style point-free',
        explanation:
          '`map_filter racine_option` applique `racine_option` à chaque flottant et écarte automatiquement tous les `None` (nombres négatifs).',
      },
    ],
    finalSummary:
      'Tu maîtrises la monade Option : `bind` propage `None`, `compose` chaîne deux fonctions partielles, et `map_filter` transforme + filtre en une seule passe.',
  },
  {
    id: 'pfw-rev-opt',
    moduleId: 'p4',
    kindLabel: 'TD 4 · Listes & Optimisation',
    title: 'Optimiser renverse de O(n²) à O(n)',
    difficulty: 'facile',
    problemCode: `(* Version naïve *)
let rec renverse_naive = function
  | [] -> []
  | t :: q -> concatene (renverse_naive q) [t]`,
    contextNote:
      'Diagnostique pourquoi la version naïve explose en O(n²) puis passe à la version récursive terminale avec accumulateur.',
    steps: [
      {
        currentState: 'Analyse : `concatene l1 l2` coûte O(|l1|). On appelle `renverse_naive` sur une liste de taille n.',
        prompt: 'Combien d’opérations élémentaires `::` sont effectuées au total par `renverse_naive` ?',
        correctChoice: '0 + 1 + 2 + ... + (n - 1) = n(n - 1)/2 = O(n²)',
        choices: [
          '0 + 1 + 2 + ... + (n - 1) = n(n - 1)/2 = O(n²)',
          'n opérations, donc O(n)',
          'n log₂ n opérations, donc O(n log n)',
          '2ⁿ opérations, donc O(2ⁿ)',
        ],
        badge: 'Analyse complexité',
        explanation:
          'Pour chaque élément retiré en tête, on parcourt toute la sous-liste renversée pour placer `[t]` à la fin ⇒ somme arithmétique quadratique `O(n²)`.',
      },
      {
        currentState: 'Optimisation : On introduit `let rec aux acc l = ...` qui empile chaque élément en tête de `acc`.',
        prompt: 'Quelle est la définition exacte de `aux` et de son appel initial ?',
        correctChoice: 'let rec aux acc = function [] -> acc | t :: q -> aux (t :: acc) q  in aux [] l',
        choices: [
          'let rec aux acc = function [] -> acc | t :: q -> aux (t :: acc) q  in aux [] l',
          'let rec aux acc = function [] -> acc | t :: q -> aux (acc @ [t]) q  in aux [] l',
          'let rec aux acc = function [] -> [] | t :: q -> t :: aux acc q  in aux [] l',
          'let rec aux acc = function [] -> acc | t :: q -> aux q (t :: acc)  in aux l []',
        ],
        badge: 'Accumulateur O(n)',
        explanation:
          'On ne fait que des `(t :: acc)` en `O(1)` ! Sur `[1; 2; 3]` : `aux [] [1;2;3]` → `aux [1] [2;3]` → `aux [2;1] [3]` → `aux [3;2;1] []` → `[3;2;1]`.',
      },
      {
        currentState: 'Bonus TD 4 Ex 3 : Réécrire `renverse` en une seule ligne avec un itérateur `List.fold_*`.',
        prompt: 'Quel appel d’itérateur renverse exactement une liste `l` en O(n) et en espace pile O(1) ?',
        correctChoice: 'List.fold_left (fun acc x -> x :: acc) [] l',
        choices: [
          'List.fold_left (fun acc x -> x :: acc) [] l',
          'List.fold_right (fun x acc -> x :: acc) l []',
          'List.map (fun x -> x) l',
          'List.fold_left (fun x acc -> x :: acc) [] l',
        ],
        badge: 'Idiome fold_left',
        explanation:
          '`fold_left` avec `(fun acc x -> x :: acc)` est exactement la fonction `aux` ci-dessus ! (`fold_right` avec `x :: acc` rendrait une copie identique sans renverser).',
      },
    ],
    finalSummary:
      'Toujours remplacer `... @ [t]` dans une boucle récursive par un accumulateur utilisant `t :: acc` : on passe de O(n²) / pile O(n) à O(n) / pile O(1) !',
  },
  {
    id: 'pfw-fold',
    moduleId: 'p4',
    kindLabel: 'TD 4 · Itérateurs',
    title: 'Maîtriser List.map, fold_left & fold_right',
    difficulty: 'moyen',
    problemCode: `List.map        : ('a -> 'b) -> 'a list -> 'b list
List.fold_left  : ('a -> 'b -> 'a) -> 'a -> 'b list -> 'a
List.fold_right : ('a -> 'b -> 'b) -> 'a list -> 'b -> 'b`,
    contextNote:
      'Choisis le bon itérateur et écris les fonctions classiques du TD 4 Ex 3 sans tomber dans les pièges d’ordre d’arguments.',
    steps: [
      {
        currentState: 'Objectif 1 : Calculer la longueur d’une liste polymorphe `longueur : \'a list -> int`.',
        prompt: 'Quelle écriture est juste et récursive terminale ?',
        correctChoice: 'let longueur l = List.fold_left (fun acc _ -> acc + 1) 0 l',
        choices: [
          'let longueur l = List.fold_left (fun acc _ -> acc + 1) 0 l',
          'let longueur l = List.fold_left (fun _ acc -> acc + 1) 0 l',
          'let longueur l = List.fold_right (fun acc _ -> acc + 1) 0 l',
          'let longueur l = List.map (fun _ -> 1) l',
        ],
        badge: 'Accumulateur à gauche',
        explanation:
          'Dans `fold_left`, le 1er argument de la fonction anonyme est l’accumulateur `acc : int` et le 2e est l’élément ignoré `_ : \'a`.',
      },
      {
        currentState: 'Objectif 2 : Concaténer `l1` et `l2` (`concatene l1 l2`).',
        prompt: 'Quel itérateur préserve l’ordre de `l1` sans avoir à la renverser ?',
        correctChoice: 'let concatene l1 l2 = List.fold_right (fun x acc -> x :: acc) l1 l2',
        choices: [
          'let concatene l1 l2 = List.fold_right (fun x acc -> x :: acc) l1 l2',
          'let concatene l1 l2 = List.fold_left (fun acc x -> x :: acc) l2 l1',
          'let concatene l1 l2 = List.fold_right (fun acc x -> x :: acc) l2 l1',
          'let concatene l1 l2 = List.map (fun x -> x :: l2) l1',
        ],
        badge: 'fold_right pour préserver l’ordre',
        explanation:
          '`fold_right` applique `x1 :: (x2 :: ... :: l2)` de droite à gauche, donc l’ordre des éléments de `l1` est intact !',
      },
      {
        currentState: 'Objectif 3 : Réimplémenter `mon_fold_left` et `mon_fold_right` (TD 4 Ex 3 Q4).',
        prompt: 'Quelle ligne correspond à la récursion de `mon_fold_left f acc` sur `t :: q` ?',
        correctChoice: 'mon_fold_left f (f acc t) q',
        choices: [
          'mon_fold_left f (f acc t) q',
          'f t (mon_fold_left f acc q)',
          'mon_fold_left f (f t acc) q',
          'f (mon_fold_left f acc q) t',
        ],
        badge: 'Implémentation fold_left',
        explanation:
          'On met à jour l’accumulateur IMMÉDIATEMENT par `f acc t` puis on appelle récursivement en position terminale sur la queue `q` !',
      },
    ],
    finalSummary:
      'Mémo infaillible : `fold_left f acc l` accumule à gauche (terminale, `f acc t`) ; `fold_right f l v` reconstruit à droite (non terminale, `f t (fold_right f q v)`).',
  },
  {
    id: 'pfw-heap-2022',
    moduleId: 'p4',
    kindLabel: 'Examen 2022 · Gestion du Tas',
    title: 'Allouer & Libérer des zones mémoire (TD 4 Ex 4)',
    difficulty: 'examen',
    problemCode: `(* Type (int * int) list = liste triée de (adresse, taille) libres *)
let test = [(10, 120); (240, 10); (300, 2000)]`,
    contextNote:
      'Traite les 4 cas critiques de l’annale 2022 : vérification d’invariant, allocation exacte, échec et libération avec double fusion (coalescing).',
    steps: [
      {
        currentState: 'Q1 : `verifie : (int * int) list -> bool` sur `(a1, t1) :: (a2, t2) :: q`.',
        prompt: 'Quelle condition garantit qu’un bloc est valide et n’empiète pas sur le suivant ?',
        correctChoice: 'a1 >= 0 && t1 > 0 && a1 + t1 <= a2 && verifie ((a2, t2) :: q)',
        choices: [
          'a1 >= 0 && t1 > 0 && a1 + t1 <= a2 && verifie ((a2, t2) :: q)',
          'a1 < a2 && verifie ((a2, t2) :: q)',
          'a1 + t1 <= a2 && verifie q',
          't1 <= t2 && verifie ((a2, t2) :: q)',
        ],
        badge: 'Invariant mémoire',
        explanation:
          'Attention au piège `verifie q` : on DOIT garder `(a2, t2)` en tête de l’appel récursif pour le comparer au 3e bloc ! Et on vérifie `a1 + t1 <= a2` (ou `< a2` si fusion stricte exigée).',
      },
      {
        currentState: 'Q2 : `alloue taille l` rencontre le bloc `(a, t)` tel que `t >= taille`.',
        prompt: 'Comment traiter `t = taille` vs `t > taille` ?',
        correctChoice: 'Si t = taille alors q (supprimer le bloc) ; si t > taille alors (a + taille, t - taille) :: q',
        choices: [
          'Si t = taille alors q (supprimer le bloc) ; si t > taille alors (a + taille, t - taille) :: q',
          'Toujours renvoyer (a + taille, t - taille) :: q même si t = taille',
          'Si t >= taille alors (a, t - taille) :: q',
          'Toujours supprimer le bloc et perdre le reste',
        ],
        badge: 'First-Fit & bloc exact',
        explanation:
          'On consomme le début du bloc `[a, a+taille[`, donc le reste commence à `a + taille` pour une taille `t - taille`. Si `t - taille = 0`, on supprime le bloc !',
      },
      {
        currentState: 'Q3 : `libere 130 110 [(10, 120); (240, 10); (300, 2000)]`.',
        prompt: 'Le bloc `(10, 120)` finit en `130`, le bloc libéré finit en `130 + 110 = 240`, et le suivant commence en `240`. Résultat ?',
        correctChoice: '[(10, 240); (300, 2000)] — double fusion gauche + droite',
        choices: [
          '[(10, 240); (300, 2000)] — double fusion gauche + droite',
          '[(10, 120); (130, 110); (240, 10); (300, 2000)] — aucune fusion',
          '[(10, 230); (240, 10); (300, 2000)] — fusion gauche seulement',
          'Erreur : zone déjà libre',
        ],
        badge: 'Double coalescing',
        explanation:
          'Sans fusion, la mémoire se fragmenterait et on ne pourrait plus allouer un bloc de taille 200 même avec 240 octets contigus libres !',
      },
      {
        currentState: 'Q3 bis : `libere 200 50 [(10, 120); (240, 10); (300, 2000)]`.',
        prompt: 'Que doit faire `libere 200 50` (zone `[200, 250[`) face au bloc déjà libre `(240, 10)` ?',
        correctChoice: 'Lever une erreur (invalid_arg) car 200 + 50 = 250 > 240 : chevauchement avec une zone déjà libre !',
        choices: [
          'Lever une erreur (invalid_arg) car 200 + 50 = 250 > 240 : chevauchement avec une zone déjà libre !',
          'Insérer (200, 50) avant (240, 10)',
          'Fusionner en (200, 60)',
          'Ignorer silencieusement la libération',
        ],
        badge: 'Détection double-free',
        explanation:
          'Libérer une zone qui chevauche une zone déjà libre (double-free) corromprait l’invariant du tas ⇒ il faut impérativement lever une exception !',
      },
    ],
    finalSummary:
      'Tu as tous les points clés de l’annale 2022 : `verifie` en conservant `(a2, t2)`, `alloue` avec suppression si `t = taille`, et `libere` avec détection de chevauchement + fusions gauche/droite/double !',
  },
];
