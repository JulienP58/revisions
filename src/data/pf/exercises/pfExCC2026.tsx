import { PfWorkedExercise } from './pfExTypes';
import { ExCode, ExTable, ResultBanner } from '../../exercises/exPrimitives';

export const PF_EX_CC2026: PfWorkedExercise[] = [
  /* ===================== EXERCICE 1 : TYPAGE ===================== */
  {
    id: 'pf-cc26-ex1',
    group: 'cc2026',
    moduleId: 'p3',
    ref: 'CC 2025/2026 · Ex 1',
    isExam: true,
    examLabel: 'CC 2025/2026 · 1h30',
    title: 'Typage — Inférence de types & détection d’une erreur d’occurs-check',
    prompt: (
      <div className="space-y-2">
        <p>
          Calculer, s’il existe, le type des expressions ou déclarations suivantes, ou expliciter précisément pourquoi
          la fonction est mal typée :
        </p>
        <ExCode
          label="Énoncé — CC 2025/2026 · Exercice 1"
          color="text-amber-200"
          code={`1. let test f x = if f 0 then x else f 1

2. fun x y -> match x with
     | [] -> y
     | _  -> y :: x`}
        />
      </div>
    ),
    steps: [
      {
        title: 'Question 1 — let test f x = if f 0 then x else f 1 (BIEN TYPÉE)',
        body: (
          <div className="space-y-3 leading-relaxed">
            <p>
              Pour calculer le type le plus général de <code>test</code>, on attribue d’abord des variables de type
              inconnues aux deux paramètres : <code>f : 'a</code> et <code>x : 'b</code>. On analyse ensuite chaque
              sous-expression pour en déduire les contraintes de typage :
            </p>
            <ExTable
              headers={['Sous-expression', 'Règle de typage OCaml', 'Contrainte déduite']}
              monoCols={[0, 2]}
              rows={[
                [
                  'f 0',
                  'f est appliquée à la constante entière 0 : int',
                  "'a = int -> 'c",
                ],
                [
                  'if (f 0) then ...',
                  'La condition d’une expression if doit être de type bool',
                  "'c = bool  ⇒  f : int -> bool",
                ],
                [
                  'else f 1',
                  '1 : int est compatible avec f : int -> bool ; le résultat est bool',
                  'branche else : bool',
                ],
                [
                  'then x else f 1',
                  'Les deux branches d’un if ... then ... else doivent avoir exactement le même type',
                  "'b = bool  ⇒  x : bool",
                ],
              ]}
            />
            <p>
              Toutes les contraintes sont cohérentes et se résolvent sans conflit : le premier paramètre <code>f</code>{' '}
              est une fonction de <code>int</code> vers <code>bool</code>, le second paramètre <code>x</code> est un{' '}
              <code>bool</code>, et l’expression conditionnelle retourne un <code>bool</code>.
            </p>
            <ResultBanner>
              La déclaration est <strong>bien typée</strong> et son type est :{' '}
              <code>val test : (int -&gt; bool) -&gt; bool -&gt; bool</code>
            </ResultBanner>
          </div>
        ),
      },
      {
        title: 'Question 2 — fun x y -> match x with | [] -> y | _ -> y :: x (MAL TYPÉE)',
        body: (
          <div className="space-y-3 leading-relaxed">
            <p>
              Attribuons des variables de type aux paramètres : <code>x : 'a</code> et <code>y : 'b</code>. Analysons
              les contraintes imposées par le filtrage par motifs et par chacune des deux branches :
            </p>
            <ExTable
              headers={['Sous-expression', 'Règle de typage OCaml', 'Contrainte déduite']}
              monoCols={[0, 2]}
              rows={[
                [
                  'match x with | [] -> ...',
                  'Le motif [] est le constructeur de liste vide (\'c list)',
                  "x : 'c list   ('a = 'c list)",
                ],
                [
                  'y :: x',
                  '(::) : \'d -> \'d list -> \'d list ; avec x : \'c list on obtient \'d = \'c',
                  "y : 'c   ('b = 'c)  et  branche 2 : 'c list",
                ],
                [
                  '| [] -> y',
                  'La première branche renvoie simplement y',
                  "branche 1 : 'c",
                ],
                [
                  'Unification des branches',
                  'Toutes les branches d’un match doivent avoir exactement le même type',
                  "'c = 'c list   (IMPOSSIBLE !)",
                ],
              ]}
            />
            <p>
              <strong>Pourquoi l’expression est rejetée :</strong> pour unifier le type de la première branche (
              <code>'c</code>) et celui de la seconde branche (<code>'c list</code>), le typeur devrait résoudre
              l’équation <code>'c = 'c list</code>. Or la variable de type <code>'c</code> apparaît à l’intérieur du type{' '}
              <code>'c list</code> : cette équation cyclique n’admet aucune solution finie (elle définirait un type
              infini <code>'c = 'c list = ('c list) list = ...</code>). Le contrôle d’occurrence (
              <strong>occurs-check</strong>) échoue donc immédiatement.
            </p>
            <ResultBanner>
              L’expression est <strong>MAL TYPÉE</strong> (échec d’unification / <em>occurs-check</em> : on tente
              d’unifier <code>'c</code> avec <code>'c list</code> car la branche 1 renvoie un élément <code>y : 'c</code>{' '}
              alors que la branche 2 renvoie une liste <code>y :: x : 'c list</code>).
            </ResultBanner>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              <strong>Remarque utile :</strong> si l’on remplaçait la première branche par <code>| [] -&gt; [y]</code>,
              les deux branches renverraient alors une <code>'c list</code> et la fonction serait bien typée de type{' '}
              <code>'a list -&gt; 'a -&gt; 'a list</code>.
            </p>
          </div>
        ),
      },
    ],
  },

  /* ===================== EXERCICE 2 : LISTES ===================== */
  {
    id: 'pf-cc26-ex2',
    group: 'cc2026',
    moduleId: 'p4',
    ref: 'CC 2025/2026 · Ex 2',
    isExam: true,
    examLabel: 'CC 2025/2026 · 1h30',
    title: 'Listes — Écrire filter par récursion puis select_pos',
    prompt: (
      <div className="space-y-2">
        <p>
          1) Écrire une fonction <code>filter : ('a -&gt; bool) -&gt; 'a list -&gt; 'a list</code> telle que{' '}
          <code>filter p l</code> retourne une liste formée de tous les éléments de <code>l</code> pour lesquels{' '}
          <code>p</code> retourne <code>true</code>.
        </p>
        <p>
          2) Utiliser la fonction <code>filter</code> pour écrire une fonction{' '}
          <code>select_pos : int list -&gt; int list</code> qui sélectionne tous les éléments{' '}
          <strong>strictement positifs</strong> d’une liste d’entiers.
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Question 1 — Définition récursive de filter : (\'a -> bool) -> \'a list -> \'a list',
        body: (
          <div className="space-y-3 leading-relaxed">
            <p>
              On procède par <strong>récursion structurelle</strong> et <strong>filtrage par motifs</strong> sur la
              liste <code>l</code> :
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Cas de base (<code>[]</code>) :</strong> si la liste est vide, aucun élément ne peut satisfaire{' '}
                <code>p</code> ; on renvoie <code>[]</code>.
              </li>
              <li>
                <strong>Cas récursif (<code>x :: xs</code>) :</strong> on évalue le prédicat <code>p x</code>. S’il vaut{' '}
                <code>true</code>, on conserve <code>x</code> en tête du résultat récursif (
                <code>x :: filter p xs</code>) ; sinon, on l’ignore et on renvoie directement <code>filter p xs</code>.
              </li>
            </ul>
            <ExCode
              label="OCaml — Question 1 : filter"
              color="text-emerald-200"
              code={`(* filter : ('a -> bool) -> 'a list -> 'a list *)
let rec filter p l =
  match l with
  | [] -> []
  | x :: xs ->
      if p x then x :: filter p xs
      else filter p xs`}
            />
            <p>
              <strong>Vérification du type et complexité :</strong> aucune opération spécifique sur les éléments{' '}
              <code>x</code> n’est effectuée hormis l’appel <code>p x</code> (qui doit être booléen pour le{' '}
              <code>if</code>) ; le type inféré est donc bien <code>('a -&gt; bool) -&gt; 'a list -&gt; 'a list</code>.
              La fonction conserve l’ordre initial des éléments et s’exécute en temps linéaire <code>O(n)</code>.
            </p>
          </div>
        ),
      },
      {
        title: 'Question 2 — Définition de select_pos : int list -> int list',
        body: (
          <div className="space-y-3 leading-relaxed">
            <p>
              Il suffit d’appeler <code>filter</code> avec le prédicat anonyme <code>fun x -&gt; x &gt; 0</code>.
              Attention à bien utiliser l’inégalité <strong>stricte</strong> <code>&gt; 0</code> (et non{' '}
              <code>&gt;= 0</code>) car l’énoncé demande les éléments <em>strictement positifs</em> (<code>0</code> est
              exclu).
            </p>
            <ExCode
              label="OCaml — Question 2 : select_pos (deux écritures équivalentes)"
              color="text-emerald-200"
              code={`(* Version explicite *)
let select_pos l = filter (fun x -> x > 0) l

(* Version concise par application partielle (équivalente) *)
let select_pos = filter (fun x -> x > 0)`}
            />
            <p>
              <strong>Vérification du type :</strong> comme la constante <code>0</code> est de type <code>int</code>, la
              fonction anonyme <code>fun x -&gt; x &gt; 0</code> a pour type <code>int -&gt; bool</code>. En passant ce
              prédicat à <code>filter</code>, la variable de type <code>'a</code> s’instancie en <code>int</code>, ce
              qui donne exactement <code>select_pos : int list -&gt; int list</code>.
            </p>
            <ResultBanner>
              Exemple : <code>select_pos [-3; 0; 4; -1; 7]</code> renvoie <code>[4; 7]</code> (le <code>0</code> est
              bien exclu).
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EXERCICE 3 : EVALUATION ===================== */
  {
    id: 'pf-cc26-ex3',
    group: 'cc2026',
    moduleId: 'p2',
    ref: 'CC 2025/2026 · Ex 3',
    isExam: true,
    examLabel: 'CC 2025/2026 · 1h30',
    title: 'Évaluation — Environnements globaux, masquage et fermeture lexicale',
    prompt: (
      <div className="space-y-2">
        <p>
          Indiquer l’évaluation du programme formé des déclarations globales suivantes, en décrivant à chaque étape
          l’environnement stockant ces déclarations :
        </p>
        <ExCode
          label="Énoncé — CC 2025/2026 · Exercice 3"
          color="text-amber-200"
          code={`let x = 5
let f y = x + y
let x = 7
let u = f 4`}
        />
      </div>
    ),
    steps: [
      {
        title: 'Étape 1 — Évolution de l’environnement global déclaration par déclaration',
        body: (
          <div className="space-y-3 leading-relaxed">
            <p>
              En OCaml, l’évaluation est <strong>stricte</strong> (appel par valeur) et la portée des variables est{' '}
              <strong>lexicale (statique)</strong> : lorsqu’une fonction est définie, elle est stockée sous la forme
              d’une <strong>fermeture</strong> (<em>closure</em>) qui capture l’environnement existant{' '}
              <strong>au moment de sa définition</strong>. En partant de l’environnement initial vide{' '}
              <code>E₀ = []</code> :
            </p>
            <ExTable
              headers={['Étape', 'Déclaration', 'Explication détaillée', 'Environnement global après l’étape']}
              monoCols={[1, 3]}
              rows={[
                [
                  '1',
                  'let x = 5',
                  'La constante 5 s’évalue en 5. On ajoute la liaison x ↦ 5.',
                  'E₁ = [ x ↦ 5 ]',
                ],
                [
                  '2',
                  'let f y = x + y',
                  'On crée une fermeture ⟨fun y -> x + y, E₁⟩ qui capture l’environnement E₁ = [x ↦ 5].',
                  'E₂ = [ x ↦ 5 ; f ↦ ⟨fun y -> x + y, E₁⟩ ]',
                ],
                [
                  '3',
                  'let x = 7',
                  'Nouvelle liaison x ↦ 7 qui masque (shadowing) l’ancien x dans la suite du programme, SANS modifier E₁ dans la fermeture de f.',
                  'E₃ = [ x ↦ 5 ; f ↦ ⟨fun y -> x + y, E₁⟩ ; x ↦ 7 ]',
                ],
                [
                  '4',
                  'let u = f 4',
                  'Voir calcul détaillé ci-dessous : f 4 s’évalue dans E₁ + [y ↦ 4] en 5 + 4 = 9. On ajoute u ↦ 9.',
                  'E₄ = [ x ↦ 5 ; f ↦ ⟨fun y -> x + y, E₁⟩ ; x ↦ 7 ; u ↦ 9 ]',
                ],
              ]}
            />
          </div>
        ),
      },
      {
        title: 'Étape 2 — Déroulement exact de l’appel f 4 et piège du masquage',
        body: (
          <div className="space-y-3 leading-relaxed">
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>
                <strong>Recherche de la fonction :</strong> dans <code>E₃</code>, la liaison la plus récente pour{' '}
                <code>f</code> est la fermeture <code>⟨fun y -&gt; x + y, E₁⟩</code> où <code>E₁ = [x ↦ 5]</code>.
              </li>
              <li>
                <strong>Évaluation de l’argument (stricte) :</strong> <code>4</code> s’évalue en la valeur <code>4</code>.
              </li>
              <li>
                <strong>Création de l’environnement local d’appel :</strong> on étend l’environnement{' '}
                <strong>capturé par la fermeture</strong> (<code>E₁</code>, et non <code>E₃</code> !) par la liaison du
                paramètre formel <code>y ↦ 4</code> :
                <ExCode
                  color="text-amber-200"
                  code={`E_appel = E₁ + [ y ↦ 4 ] = [ x ↦ 5 ; y ↦ 4 ]`}
                />
              </li>
              <li>
                <strong>Évaluation du corps <code>x + y</code> dans <code>E_appel</code> :</strong> <code>x</code> vaut{' '}
                <strong>5</strong> et <code>y</code> vaut <strong>4</strong>, d’où <code>5 + 4 = 9</code>.
              </li>
              <li>
                <strong>Mise à jour globale :</strong> la liaison <code>u ↦ 9</code> est ajoutée à <code>E₃</code> pour
                former l’environnement final <code>E₄</code> (dans lequel <code>x</code> vaut <code>7</code> et{' '}
                <code>u</code> vaut <code>9</code>).
              </li>
            </ol>
            <ResultBanner>
              Valeur finale : <code>u : int = 9</code> (et <strong>non 11</strong> ! La redéfinition{' '}
              <code>let x = 7</code> masque <code>x</code> pour la suite mais ne modifie jamais la fermeture de{' '}
              <code>f</code>).
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EXERCICE 4 : COMPRESSION DE LISTES (RLE) ===================== */
  {
    id: 'pf-cc26-ex4',
    group: 'cc2026',
    moduleId: 'p4',
    ref: 'CC 2025/2026 · Ex 4',
    isExam: true,
    examLabel: 'CC 2025/2026 · 1h30',
    title: 'Compression de listes — Codage par longueurs (count_run, first_run, encode, repeat, decode)',
    prompt: (
      <div className="space-y-2">
        <p>
          On implémente le codage par longueurs (<em>Run-Length Encoding</em>) d’une liste : les éléments consécutifs
          identiques sont regroupés en couples <code>(valeur, nombre_répétitions)</code>. Par exemple,{' '}
          <code>['a'; 'a'; 'b'; 'b'; 'b'; 'c'; 'a'; 'a']</code> est encodée en{' '}
          <code>[('a', 2); ('b', 3); ('c', 1); ('a', 2)]</code>.
        </p>
        <p>
          <strong>Contrainte :</strong> utiliser uniquement la récursion, le filtrage par motifs, <code>::</code>,{' '}
          <code>[]</code>, <code>@</code> et l’égalité structurelle <code>=</code>.
        </p>
        <p>
          1) <code>count_run : 'a -&gt; 'a list -&gt; int * 'a list</code> · 2){' '}
          <code>first_run : 'a list -&gt; ('a * int) * 'a list</code> · 3){' '}
          <code>encode : 'a list -&gt; ('a * int) list</code> · 4) <code>repeat : int -&gt; 'a -&gt; 'a list</code> ·
          5) <code>decode : ('a * int) list -&gt; 'a list</code>.
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Question 1 — count_run : \'a -> \'a list -> int * \'a list',
        body: (
          <div className="space-y-3 leading-relaxed">
            <p>
              <code>count_run x l</code> compte combien de fois <code>x</code> apparaît de manière consécutive{' '}
              <strong>au début</strong> de <code>l</code>, et renvoie le couple <code>(nb, reste)</code> :
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                Si <code>l</code> est vide (<code>[]</code>) : on a <code>0</code> répétition et le reste est{' '}
                <code>[]</code> ⇒ <code>(0, [])</code>.
              </li>
              <li>
                Si <code>l = y :: ys</code> et <code>y = x</code> : on poursuit récursivement sur <code>ys</code> pour
                obtenir <code>(n, reste)</code>, puis on renvoie <code>(n + 1, reste)</code>.
              </li>
              <li>
                Si <code>l = y :: ys</code> et <code>y &lt;&gt; x</code> : la séquence de <code>x</code> est terminée !
                On renvoie <code>(0, l)</code> (attention à bien conserver <code>y</code> dans le reste <code>l</code>).
              </li>
            </ul>
            <ExCode
              label="OCaml — Question 1 : count_run"
              color="text-emerald-200"
              code={`(* count_run : 'a -> 'a list -> int * 'a list *)
let rec count_run x l =
  match l with
  | [] -> (0, [])
  | y :: ys ->
      if y = x then
        let (n, reste) = count_run x ys in
        (n + 1, reste)
      else
        (0, l)`}
            />
            <p>
              <strong>Trace sur l’exemple :</strong> <code>count_run 'a' ['a'; 'a'; 'b'; 'a'; 'c']</code> consomme les
              deux premiers <code>'a'</code>, s’arrête devant <code>'b'</code> en renvoyant{' '}
              <code>(0, ['b'; 'a'; 'c'])</code>, puis remonte <code>(1, ['b'; 'a'; 'c'])</code> et enfin{' '}
              <strong><code>(2, ['b'; 'a'; 'c'])</code></strong>.
            </p>
          </div>
        ),
      },
      {
        title: 'Question 2 — first_run : \'a list -> (\'a * int) * \'a list',
        body: (
          <div className="space-y-3 leading-relaxed">
            <p>
              La fonction <code>first_run</code> s’applique à une liste non vide <code>x :: xs</code> et échoue sur la
              liste vide <code>[]</code> (avec <code>invalid_arg</code> ou <code>failwith</code>). Sur{' '}
              <code>x :: xs</code>, on sait déjà qu’il y a au moins une occurrence de <code>x</code> en tête ; on
              appelle <code>count_run x xs</code> pour compter les répétitions suivantes dans <code>xs</code>, puis on
              renvoie <code>((x, n + 1), reste)</code> :
            </p>
            <ExCode
              label="OCaml — Question 2 : first_run"
              color="text-emerald-200"
              code={`(* first_run : 'a list -> ('a * int) * 'a list *)
let first_run l =
  match l with
  | [] -> invalid_arg "first_run : liste vide"
  | x :: xs ->
      let (n, reste) = count_run x xs in
      ((x, n + 1), reste)`}
            />
            <p className="text-xs text-slate-600 dark:text-slate-400">
              <strong>Variante équivalente :</strong> on peut aussi écrire{' '}
              <code>let (n, reste) = count_run x l in ((x, n), reste)</code> (ici <code>count_run x xs</code> avec{' '}
              <code>n + 1</code> évite simplement un test redondant <code>x = x</code>). Exemple :{' '}
              <code>first_run ['a'; 'a'; 'b'; 'a'; 'c'] = (('a', 2), ['b'; 'a'; 'c'])</code>.
            </p>
          </div>
        ),
      },
      {
        title: 'Question 3 — encode : \'a list -> (\'a * int) list',
        body: (
          <div className="space-y-3 leading-relaxed">
            <p>
              Pour encoder toute une liste <code>l</code> à l’aide de <code>first_run</code> :
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                Si <code>l = []</code>, le codage est la liste vide <code>[]</code>.
              </li>
              <li>
                Si <code>l</code> est non vide, <code>first_run l</code> extrait le premier bloc <code>(x, n)</code> et
                le reste <code>reste</code> ; il suffit de placer ce bloc en tête de l’appel récursif{' '}
                <code>encode reste</code>.
              </li>
            </ul>
            <ExCode
              label="OCaml — Question 3 : encode"
              color="text-emerald-200"
              code={`(* encode : 'a list -> ('a * int) list *)
let rec encode l =
  match l with
  | [] -> []
  | _ ->
      let (bloc, reste) = first_run l in
      bloc :: encode reste`}
            />
            <p>
              <strong>Justification de la terminaison :</strong> à chaque appel récursif sur une liste non vide{' '}
              <code>l</code>, <code>first_run l</code> consomme au moins <code>1</code> élément (la tête <code>x</code>
              ), donc la longueur de <code>reste</code> diminue strictement (<code>|reste| &lt; |l|</code>). La
              récursion atteint nécessairement <code>[]</code> et termine toujours.
            </p>
            <ExCode
              label="Trace sur ['a'; 'a'; 'b'; 'b'; 'b'; 'c'; 'a'; 'a']"
              color="text-amber-200"
              code={`encode ['a'; 'a'; 'b'; 'b'; 'b'; 'c'; 'a'; 'a']
= ('a', 2) :: encode ['b'; 'b'; 'b'; 'c'; 'a'; 'a']
= ('a', 2) :: ('b', 3) :: encode ['c'; 'a'; 'a']
= ('a', 2) :: ('b', 3) :: ('c', 1) :: encode ['a'; 'a']
= ('a', 2) :: ('b', 3) :: ('c', 1) :: ('a', 2) :: encode []
= [('a', 2); ('b', 3); ('c', 1); ('a', 2)]`}
            />
          </div>
        ),
      },
      {
        title: 'Question 4 — repeat : int -> \'a -> \'a list',
        body: (
          <div className="space-y-3 leading-relaxed">
            <p>
              On construit la liste contenant <code>n</code> copies de <code>x</code> par récursion sur l’entier{' '}
              <code>n</code>. Utiliser le test d’arrêt <code>n &lt;= 0</code> (plutôt que <code>n = 0</code> seul)
              garantit en plus que la fonction termine proprement même si un entier négatif était passé par erreur :
            </p>
            <ExCode
              label="OCaml — Question 4 : repeat"
              color="text-emerald-200"
              code={`(* repeat : int -> 'a -> 'a list *)
let rec repeat n x =
  if n <= 0 then []
  else x :: repeat (n - 1) x`}
            />
            <p>
              <strong>Trace :</strong> <code>repeat 3 'a'</code> → <code>'a' :: repeat 2 'a'</code> →{' '}
              <code>'a' :: 'a' :: repeat 1 'a'</code> → <code>'a' :: 'a' :: 'a' :: []</code> ={' '}
              <strong><code>['a'; 'a'; 'a']</code></strong>.
            </p>
          </div>
        ),
      },
      {
        title: 'Question 5 — decode : (\'a * int) list -> \'a list',
        body: (
          <div className="space-y-3 leading-relaxed">
            <p>
              On parcourt la liste des couples <code>(x, n)</code> par filtrage par motifs : pour chaque couple, on
              régénère la sous-liste de <code>n</code> copies de <code>x</code> avec <code>repeat n x</code>, puis on la
              concatène avec <code>@</code> au décodage du reste de la liste :
            </p>
            <ExCode
              label="OCaml — Question 5 : decode"
              color="text-emerald-200"
              code={`(* decode : ('a * int) list -> 'a list *)
let rec decode l =
  match l with
  | [] -> []
  | (x, n) :: reste -> (repeat n x) @ (decode reste)`}
            />
            <ExCode
              label="Trace sur [('a', 2); ('b', 3); ('c', 1); ('a', 2)]"
              color="text-amber-200"
              code={`decode [('a', 2); ('b', 3); ('c', 1); ('a', 2)]
= (repeat 2 'a') @ (repeat 3 'b') @ (repeat 1 'c') @ (repeat 2 'a') @ []
= ['a'; 'a'] @ ['b'; 'b'; 'b'] @ ['c'] @ ['a'; 'a']
= ['a'; 'a'; 'b'; 'b'; 'b'; 'c'; 'a'; 'a']`}
            />
            <ResultBanner>
              On retrouve bien la propriété fondamentale d’un codage sans perte : pour toute liste <code>l</code>,{' '}
              <code>decode (encode l) = l</code> !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
];
