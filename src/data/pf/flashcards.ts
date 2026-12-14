import { PfFlashcard } from '../../types';

export const PF_FLASHCARDS: PfFlashcard[] = [
  // ==================== TD 1 : Premiers pas & Fonctions ====================
  {
    id: 'pffc01',
    moduleId: 'p1',
    tag: 'Portée',
    question: 'Quelle est la différence entre une déclaration globale `let x = e` et une déclaration locale `let x = e1 in e2` ?',
    answer:
      'Une déclaration globale ajoute `x` à l’environnement jusqu’à la fin du fichier (ou masquage). Une déclaration locale `let x = e1 in e2` est une expression : `x` n’est visible QUE dans `e2`, jamais après.',
  },
  {
    id: 'pffc02',
    moduleId: 'p1',
    tag: 'Masquage',
    question: 'Après `let largeur = 4`, `let aire = largeur * 5`, puis `let largeur = 10`, que vaut `aire` ?',
    answer:
      '20 ! OCaml est immuable et utilise l’évaluation stricte : `aire` a déjà été évaluée à 20. `let largeur = 10` ne modifie pas l’ancienne variable : elle la masque (shadowing) par une nouvelle liaison.',
  },
  {
    id: 'pffc03',
    moduleId: 'p1',
    tag: 'Types de base',
    question: 'Quels opérateurs utilise-t-on pour additionner deux `int`, deux `float`, ou concaténer deux `string` ?',
    answer:
      'Entiers : `+`, `-`, `*`, `/`, `mod`. Flottants : `+.`, `-.`, `*.`, `/.` (avec un point !). Chaînes : `^`. Il n’existe AUCUNE conversion implicite entre `int` et `float` en OCaml.',
  },
  {
    id: 'pffc04',
    moduleId: 'p1',
    tag: 'Chaînes & Caractères',
    question: 'Comment accéder au premier caractère d’une chaîne `s` et le convertir en `string` ?',
    answer:
      '`s.[0]` renvoie le caractère de type `char` à l’indice 0. `String.make 1 s.[0]` (ou `String.sub s 0 1`) renvoie une chaîne de longueur 1 de type `string`, utilisable avec `^`.',
  },
  {
    id: 'pffc05',
    moduleId: 'p1',
    tag: 'Unit & Séquence',
    question: 'Que signifie le type `unit` et quelle contrainte impose l’opérateur de séquence `e1 ; e2` ?',
    answer:
      '`unit` est le type à une seule valeur `()`, retourné par les effets de bord (`print_int`, `print_newline`). Dans `e1 ; e2`, OCaml évalue `e1` (attendu de type `unit`), ignore `()`, puis retourne la valeur de `e2`.',
  },
  {
    id: 'pffc06',
    moduleId: 'p1',
    tag: 'Récursion',
    question: 'Pourquoi faut-il écrire `let rec` pour une fonction récursive en OCaml ?',
    answer:
      'Sans le mot-clé `rec`, le nom de la fonction n’est PAS dans l’environnement lors de l’évaluation de son propre corps (il ferait référence à une éventuelle définition antérieure ou lèverait `Unbound value`).',
  },
  {
    id: 'pffc07',
    moduleId: 'p1',
    tag: 'Couples',
    question: 'Quel est le type d’un couple `(h, m)` d’entiers et quelle est la différence entre `int * int -> int` et `int -> int -> int` ?',
    answer:
      '`(h, m)` a pour type `int * int`. `int * int -> int` attend UN argument qui est un couple (non curryfiée), tandis que `int -> int -> int` est curryfiée et autorise l’application partielle !',
  },
  {
    id: 'pffc08',
    moduleId: 'p1',
    tag: 'Conditionnelle',
    question: 'Quelles sont les deux règles de typage strictes d’une expression `if c then e1 else e2` ?',
    answer:
      '1) La condition `c` DOIT être de type `bool` (jamais `int`). 2) Les deux branches `e1` et `e2` DOIVENT avoir exactement le même type `t`, qui est le type de l’expression globale.',
  },
  {
    id: 'pffc09',
    moduleId: 'p1',
    tag: 'Conditionnelle sans else',
    question: 'Quand une expression `if c then e` SANS clause `else` est-elle acceptée par OCaml ?',
    answer:
      'Uniquement quand `e` est de type `unit` ! En effet, `if c then e` est du sucre syntaxique pour `if c then e else ()`. Ainsi `if (x = 3) then 2` est une ERREUR de typage (`int` vs `unit`).',
  },
  {
    id: 'pffc10',
    moduleId: 'p1',
    tag: 'Ordre supérieur',
    question: 'Quel est le type d’une fonction `compte_prop p n` qui compte les entiers de 1 à `n` vérifiant un prédicat `p` ?',
    answer:
      '`(int -> bool) -> int -> int`. C’est une fonction d’ordre supérieur car elle prend une autre fonction (`p : int -> bool`) en paramètre.',
  },
  {
    id: 'pffc11',
    moduleId: 'p1',
    tag: 'Égalité',
    question: 'Quelle différence y a-t-il entre `=` et `<>` en OCaml ?',
    answer:
      '`=` teste l’égalité structurelle (`\'a -> \'a -> bool`) et `<>` teste la différence structurelle (`\'a -> \'a -> bool`). En OCaml, `=` n’est PAS une affectation (c’est un test ou une liaison après `let`).',
  },

  // ==================== TD 2 : Récursion, Évaluation & Fermetures ====================
  {
    id: 'pffc12',
    moduleId: 'p2',
    tag: 'Application partielle',
    question: 'Qu’est-ce que l’application partielle et pourquoi `syracuse m` fonctionne-t-il dans `altitude_max (syracuse m) k` ?',
    answer:
      'Comme `syracuse : int -> int -> int` équivaut à `int -> (int -> int)` (associativité à droite de `->`), lui fournir uniquement son 1er argument `m` retourne une fonction `int -> int` qui associe `n ↦ u_n`, exactement le type attendu par `altitude_max` !',
  },
  {
    id: 'pffc13',
    moduleId: 'p2',
    tag: 'Complexité Syracuse',
    question: 'Pourquoi appeler `altitude_max (syracuse m) k` est-il déconseillé en termes de complexité ?',
    answer:
      'Parce que pour chaque `i` de `0` à `k`, `syracuse m i` recalcule toute la suite depuis `u_0 = m` : coût total `0 + 1 + ... + k = k(k+1)/2 = O(k²)`, alors qu’un parcours direct mémorisant le terme courant est en `O(k)` !',
  },
  {
    id: 'pffc14',
    moduleId: 'p2',
    tag: 'Statut des paramètres',
    question: 'Pour réutiliser une seule fonction `applique_test` avec `test_vol` et `test_altitude`, quel ordre d’arguments choisir pour `test_altitude` ?',
    answer:
      '`let test_altitude m x = x < m` (`int -> int -> bool`). En mettant `m` en premier, l’application partielle `test_altitude m` a pour type `int -> bool`, exactement comme `test_vol` !',
  },
  {
    id: 'pffc15',
    moduleId: 'p2',
    tag: 'Évaluation stricte',
    question: 'Que signifie l’évaluation stricte (appel par valeur / call-by-value) en OCaml ?',
    answer:
      'Avant d’appliquer une fonction `f e`, OCaml évalue COMPLÈTEMENT l’argument `e` en une valeur, puis lie le paramètre formel à cette valeur dans le corps de `f`. De même, dans `let x = e`, `e` est évaluée immédiatement.',
  },
  {
    id: 'pffc16',
    moduleId: 'p2',
    tag: 'Fermeture (Closure)',
    question: 'Qu’est-ce qu’une fermeture (closure) en OCaml et comment se comporte-t-elle si une variable globale est redéfinie ?',
    answer:
      'Une fermeture est le couple `(code de la fonction, environnement lexical au moment de sa DÉFINITION)`. Redéfinir plus tard `let y = 3` dans l’environnement global ne modifie PAS la valeur de `y` capturée dans la fermeture !',
  },
  {
    id: 'pffc17',
    moduleId: 'p2',
    tag: 'Portée lexicale (TD 2 Ex 2)',
    question: 'Que vaut `z` dans : `let y = 8` · `let f x = y + x` · `let y = 3` · `let z = f 9` ?',
    answer:
      '`z = 17` (et NON 12) ! Car la fermeture `f` a capturé `y ↦ 8` lors de sa définition. Le `let y = 3` ultérieur crée une nouvelle liaison qui n’affecte pas l’environnement capturé par `f`.',
  },
  {
    id: 'pffc18',
    moduleId: 'p2',
    tag: 'Piège Random.int',
    question: 'Dans `let myRandom = Random.int 100`, `let x = myRandom`, `let y = myRandom`, quelle propriété lie toujours `x` et `y` ? Comment corriger ?',
    answer:
      '`x = y` est TOUJOURS vrai, car `Random.int 100` n’est évalué qu’une seule fois à la définition de `myRandom : int`. Solution : retarder l’évaluation avec une fonction prenant `unit` : `let myRandom () = Random.int 100` (`unit -> int`), appelée via `myRandom ()`.',
  },
  {
    id: 'pffc19',
    moduleId: 'p2',
    tag: 'Récursion terminale',
    question: 'Quand une fonction récursive est-elle dite « récursive terminale » (tail-recursive) et quel est son avantage ?',
    answer:
      'Lorsque l’appel récursif est la TOUTE DERNIÈRE opération exécutée (aucun calcul en attente au retour, ex. pas de `1 + f (...)` ni `t :: f (...)`). OCaml optimise l’appel en boucle : espace pile `O(1)` au lieu de `O(n)` (pas de Stack_overflow) !',
  },
  {
    id: 'pffc20',
    moduleId: 'p2',
    tag: 'Syracuse terminale',
    question: 'Comment écrire `syracuse m k` en récursion terminale plutôt qu’en récursion classique ?',
    questionCode: 'let rec syracuse m k = ...',
    answer:
      'En avançant le terme `m` vers `u_1` tout en décrémentant `k` : `if k = 0 then m else syracuse (if est_pair m then m / 2 else 3 * m + 1) (k - 1)`. L’appel récursif est terminal : pile `O(1)` !',
  },
  {
    id: 'pffc21',
    moduleId: 'p2',
    tag: 'Associativité -> et application',
    question: 'Quelle est l’associativité de la flèche de type `->` et celle de l’application de fonction `f a b` ?',
    answer:
      'Dans les TYPES, `->` associe à DROITE : `a -> b -> c` signifie `a -> (b -> c)`. Dans les EXPRESSIONS, l’application associe à GAUCHE : `f a b` signifie `(f a) b`.',
  },

  // ==================== TD 3 : Types, Inférence, Variants & option ====================
  {
    id: 'pffc22',
    moduleId: 'p3',
    tag: 'Polymorphisme',
    question: 'Quel est le type le plus général inféré pour `fun x -> x`, `fun x y -> x` et `fun x y -> (y, x)` ?',
    answer:
      '`fun x -> x` : `\'a -> \'a` (identité). `fun x y -> x` : `\'a -> \'b -> \'a` (combinateur K). `fun x y -> (y, x)` : `\'a -> \'b -> \'b * \'a` (échange de couple).',
  },
  {
    id: 'pffc23',
    moduleId: 'p3',
    tag: 'Inférence',
    question: 'Quel est le type inféré pour `fun f x -> f (f x)` et pourquoi ?',
    answer:
      '`(\'a -> \'a) -> \'a -> \'a`. En effet, `f` prend `x : \'a` en entrée et renvoie `f x : \'b`, qui est repassé en argument à `f`, ce qui impose la contrainte `\'b = \'a` !',
  },
  {
    id: 'pffc24',
    moduleId: 'p3',
    tag: 'Inférence',
    question: 'Quel est le type inféré pour `fun f g x -> g (f x)` ?',
    answer:
      '`(\'a -> \'b) -> (\'b -> \'c) -> \'a -> \'c`. C’est la composition de fonctions : `x : \'a`, `f x : \'b`, puis `g (f x) : \'c`.',
  },
  {
    id: 'pffc25',
    moduleId: 'p3',
    tag: 'Piège construction de type',
    question: 'Pourquoi `fun f -> f 0` n’a-t-il PAS pour type le plus général `(int -> int) -> int` ?',
    answer:
      'Son type le plus général est `(int -> \'a) -> \'a` car rien ne force la sortie de `f` à être `int` ! Pour obtenir exactement `(int -> int) -> int`, il faut contraindre le retour, ex. `fun f -> f 0 + 1`.',
  },
  {
    id: 'pffc26',
    moduleId: 'p3',
    tag: 'Erreurs classiques',
    question: 'Pourquoi `not 0`, `\'a\' ^ "bcd"` et `fun x -> x *. 3` sont-elles toutes des erreurs de typage ?',
    answer:
      '`not` attend `bool` (pas `int`), `(^)` attend deux `string` (`\'a\'` est un `char`), et `(*. )` attend deux `float` (`3` est un `int`, il faut `3.`).',
  },
  {
    id: 'pffc27',
    moduleId: 'p3',
    tag: 'Inférence avec variables libres',
    question: 'Quelles contraintes impose `if p x then f x else y` sur `p`, `f`, `x`, `y` et quel est le type global ?',
    answer:
      '`x : \'a`, `p : \'a -> bool` (condition), `f : \'a -> \'b` et `y : \'b` (les deux branches du `if` doivent avoir le même type). Type de l’expression : `\'b`.',
  },
  {
    id: 'pffc28',
    moduleId: 'p3',
    tag: 'Type somme (Variant)',
    question: 'Comment définir en OCaml un type `point` représentant soit un `point2D`, soit un `point3D` (Examen 2018) ?',
    answer:
      'Par un type somme (variant) avec constructeurs commençant par une MAJUSCULE : `type point = P2D of point2D | P3D of point3D` (avec `type point2D = float * float` et `type point3D = float * float * float`).',
  },
  {
    id: 'pffc29',
    moduleId: 'p3',
    tag: 'Filtrage exhaustif',
    question: 'Pourquoi le filtrage de motifs (`match ... with`) sur un type somme est-il plus sûr qu’une suite de `if` ?',
    answer:
      'Le compilateur OCaml vérifie statiquement l’exhaustivité des motifs (warning si un constructeur est oublié) et déstructure directement les valeurs portées par chaque constructeur sans risque d’erreur de cast.',
  },
  {
    id: 'pffc30',
    moduleId: 'p3',
    tag: 'Type option',
    question: 'Comment est défini le type `\'a option` en OCaml et quel problème résout-il par rapport à `null` ?',
    answer:
      '`type \'a option = None | Some of \'a`. Contrairement à `null` (Java/C), l’absence éventuelle de valeur est visible dans le TYPE : le compilateur force l’appelant à traiter le cas `None` via `match`.',
  },
  {
    id: 'pffc31',
    moduleId: 'p3',
    tag: 'Monade option : bind',
    question: 'Donner le type et la définition de `bind` pour le type `option`.',
    answer:
      'Type : `\'a option -> (\'a -> \'b option) -> \'b option`. Définition : `let bind x f = match x with None -> None | Some a -> f a`. Elle propage automatiquement `None` sans imbriquer les `match` !',
  },
  {
    id: 'pffc32',
    moduleId: 'p3',
    tag: 'Monade option : compose',
    question: 'Comment écrire `compose : (\'a -> \'b option) -> (\'b -> \'c option) -> \'a -> \'c option` en une ligne avec `bind` ?',
    answer:
      '`let compose f g x = bind (f x) g` ! Si `f x` vaut `None`, `bind` renvoie `None`; si `f x` vaut `Some b`, `bind` appelle `g b`.',
  },
  {
    id: 'pffc33',
    moduleId: 'p3',
    tag: 'Composition option (TD 3 Ex 4)',
    question: 'Comment définir `div_racine_option x y` (qui calcule √(x/y)) à l’aide de `compose`, `div_option` et `racine_option` ?',
    answer:
      '`let div_racine_option x y = compose (div_option x) racine_option y` (ou `let div_racine_option x = compose (div_option x) racine_option`). L’application partielle `div_option x` a pour type `float -> float option` !',
  },
  {
    id: 'pffc34',
    moduleId: 'p3',
    tag: 'map_filter',
    question: 'Quel est le type de `map_filter` et que fait `map_filter racine_option [-4.; 9.; -1.; 16.]` ?',
    answer:
      'Type : `(\'a -> \'b option) -> \'a list -> \'b list`. Sur `[-4.; 9.; -1.; 16.]`, elle applique `racine_option` à chaque flottant et ignore les `None`, renvoyant `[3.; 4.]`.',
  },
  {
    id: 'pffc35',
    moduleId: 'p3',
    tag: 'Exceptions',
    question: 'Quelle est la différence entre `failwith "msg"` et `invalid_arg "msg"` en OCaml ?',
    answer:
      '`failwith s` lève l’exception `Failure s` (erreur générique d’exécution) ; `invalid_arg s` lève `Invalid_argument s` (précondition sur les paramètres non respectée, ex. distance entre un 2D et un 3D ou taille <= 0). Toutes deux ont pour type polymorphe `string -> \'a`.',
  },

  // ==================== TD 4 : Listes, Complexité & Itérateurs ====================
  {
    id: 'pffc36',
    moduleId: 'p4',
    tag: 'Constructeurs de listes',
    question: 'Quels sont les deux constructeurs d’une liste OCaml `\'a list`, et comment s’associe `::` ?',
    answer:
      'La liste vide `[] : \'a list` et Cons `(::) : \'a -> \'a list -> \'a list`. L’opérateur `::` associe à DROITE : `1 :: 2 :: 3 :: []` signifie `1 :: (2 :: (3 :: [])) = [1; 2; 3]`.',
  },
  {
    id: 'pffc37',
    moduleId: 'p4',
    tag: 'Piège syntaxe liste',
    question: 'Quelle est la différence entre `[1; 2; 3]` et `[1, 2, 3]` en OCaml ?',
    answer:
      '`[1; 2; 3]` est une liste de 3 entiers (`int list`), alors que `[1, 2, 3]` est une liste contenant UN SEUL triplet (`(int * int * int) list`) ! Les séparateurs de liste sont des points-virgules `;`.',
  },
  {
    id: 'pffc38',
    moduleId: 'p4',
    tag: 'Occurs-check (TD 4 Ex 1)',
    question: 'Pourquoi `let f3 x y = x :: y :: x` est-elle REJETÉE par le typeur d’OCaml ?',
    answer:
      'À cause de la cyclicité (occurs-check) ! En tête de `x :: ...`, `x` a un type `\'a` ; en queue de `y :: x`, `x` doit avoir le type `\'a list`. L’équation `\'a = \'a list` n’a pas de solution finie (erreur `type variable cannot be generalized / occurs inside`).',
  },
  {
    id: 'pffc39',
    moduleId: 'p4',
    tag: 'Complexité :: vs @',
    question: 'Quelles sont les complexités temporelles de `x :: l` et de `l1 @ l2` (`concatene l1 l2`) ?',
    answer:
      '`x :: l` (ajout en tête) est en `O(1)` ! En revanche `l1 @ l2` doit recopier tous les maillons de `l1` pour accrocher `l2` à la fin : sa complexité est `O(|l1|)` (indépendante de `|l2|`).',
  },
  {
    id: 'pffc40',
    moduleId: 'p4',
    tag: 'Complexité renverse',
    question: 'Pourquoi `renverse` naïve (`renverse q @ [t]`) est-elle en O(n²) et comment la rendre O(n) ?',
    answer:
      'À chaque appel, `@` parcourt la liste renversée de taille `0, 1, ..., n-1`, soit `n(n-1)/2 = O(n²)`. Avec un accumulateur (`let rec aux acc = function [] -> acc | t :: q -> aux (t :: acc) q`), on ne fait que des `::` en `O(1)` ⇒ `O(n)` en temps et `O(1)` en pile !',
    answerLatex: '\\sum_{k=0}^{n-1} k = \\frac{n(n-1)}{2} = O(n^2) \\;\\longrightarrow\\; O(n)\\text{ avec accumulateur}',
  },
  {
    id: 'pffc41',
    moduleId: 'p4',
    tag: 'Type List.map',
    question: 'Quel est le type exact de `List.map` et que renvoie `List.map f [a1; a2; ...; an]` ?',
    answer:
      '`List.map : (\'a -> \'b) -> \'a list -> \'b list`. Elle applique `f` à chaque élément et renvoie `[f a1; f a2; ...; f an]` en temps `O(n)` (non récursive terminale dans la stdlib historique, mais `O(n)` en temps).',
  },
  {
    id: 'pffc42',
    moduleId: 'p4',
    tag: 'Type List.fold_left',
    question: 'Quel est le type exact de `List.fold_left`, son résultat sur `[a1; a2; a3]` et est-elle récursive terminale ?',
    answer:
      '`List.fold_left : (\'a -> \'b -> \'a) -> \'a -> \'b list -> \'a`. Elle renvoie `f (f (f v a1) a2) a3`. OUI, elle est récursive terminale (pile `O(1)`), l’accumulateur est le 1er argument de `f` !',
  },
  {
    id: 'pffc43',
    moduleId: 'p4',
    tag: 'Type List.fold_right',
    question: 'Quel est le type exact de `List.fold_right`, l’ordre de ses arguments et est-elle récursive terminale ?',
    answer:
      '`List.fold_right : (\'a -> \'b -> \'b) -> \'a list -> \'b -> \'b` (ATTENTION : la liste AVANT la valeur initiale `v` !). Elle renvoie `f a1 (f a2 (f a3 v))`. NON, elle n’est PAS récursive terminale (pile `O(n)`).',
  },
  {
    id: 'pffc44',
    moduleId: 'p4',
    tag: 'Concatenation par fold',
    question: 'Comment écrire `concatene l1 l2` avec un itérateur `List.fold_*` ? Pourquoi pas `fold_left` ?',
    answer:
      '`let concatene l1 l2 = List.fold_right (fun x acc -> x :: acc) l1 l2`. Avec `fold_left`, les éléments de `l1` seraient empilés dans l’ordre inverse devant `l2` (`rev_append`) !',
  },
  {
    id: 'pffc45',
    moduleId: 'p4',
    tag: 'Efficacité recherche via fold',
    question: 'Pourquoi `recherche x l = List.fold_left (fun acc y -> acc || y = x) false l` n’est-elle PAS toujours optimale ?',
    answer:
      'Parce que `fold_left` parcourt TOUJOURS l’intégralité de la liste (`Θ(n)`), même si `x` est trouvé dès le premier élément ! Une récursion manuelle s’arrête immédiatement dès `t = x` (`O(1)` au meilleur cas).',
  },
  {
    id: 'pffc46',
    moduleId: 'p4',
    tag: 'Examen 2022 : verifie',
    question: 'Quelle condition doivent vérifier deux blocs libres consécutifs `(a1, t1)` et `(a2, t2)` dans la liste du tas (TD 4 Ex 4) ?',
    answer:
      'Chaque bloc doit avoir `t > 0` (et `a >= 0`), et la fin du 1er bloc ne doit pas dépasser le début du 2e : `a1 + t1 <= a2` (voire `< a2` si l’invariant impose que les blocs adjacents soient toujours fusionnés).',
  },
  {
    id: 'pffc47',
    moduleId: 'p4',
    tag: 'Examen 2022 : alloue',
    question: 'Lors de `alloue taille l` sur un bloc libre `(a, t)` suffisant (`t >= taille`), quels sont les deux sous-cas à distinguer ?',
    answer:
      '1) Si `t = taille` (allocation exacte) : on SUPPRIME complètement le bloc `(a, t)` de la liste (on renvoie `q`), pour ne pas laisser un bloc vide de taille 0 ! 2) Si `t > taille` : on le remplace par `(a + taille, t - taille) :: q`.',
  },
  {
    id: 'pffc48',
    moduleId: 'p4',
    tag: 'Examen 2022 : libere',
    question: 'Quels sont les cas particuliers cruciaux de `libere adr t l` dans la gestion mémoire du tas ?',
    answer:
      '1) `t <= 0` ou chevauchement avec un bloc déjà libre ⇒ erreur (`invalid_arg`). 2) Fusion à gauche (`a + ta = adr`). 3) Fusion à droite (`adr + t = a_suiv`). 4) DOUBLE fusion simultanée (le bloc libéré comble exactement le trou entre deux blocs libres ⇒ un seul bloc fusionné) !',
  },
];
