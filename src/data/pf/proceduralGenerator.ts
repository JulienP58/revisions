import { PfModuleId, PfQuizQuestion } from '../../types';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function pick<T>(arr: T[]): T {
  return arr[randInt(0, arr.length - 1)];
}
function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = randInt(0, i);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function makeOptions(correct: string, distractors: string[]): { options: string[]; correctIndex: number } {
  const unique = Array.from(new Set(distractors.filter((d) => d !== correct))).slice(0, 3);
  const opts = shuffle([correct, ...unique]);
  return { options: opts, correctIndex: opts.indexOf(correct) };
}

/* =====================================================================
 * 1. PORTEE LEXICALE / SHADOWING (PETITS CHIFFRES)
 * ===================================================================== */
function genQuickScope(): PfQuizQuestion {
  const a1 = randInt(1, 5);
  const k = randInt(1, 4);
  const a2 = a1 + randInt(3, 6);
  const x = randInt(1, 4);
  const useClosure = Math.random() < 0.5;

  if (useClosure) {
    const ans = x + a1;
    const wrongDyn = x + a2;
    const { options, correctIndex } = makeOptions(String(ans), [
      String(wrongDyn),
      String(ans + 1),
      String(wrongDyn + 1),
      String(ans + k + 2),
      'Erreur',
    ]);
    return {
      id: `pf-proc-clos-${Date.now()}-${randInt(100, 999)}`,
      moduleId: 'p1',
      difficulty: 'facile',
      question: `Que renvoie \`f ${x}\` en OCaml ?`,
      code: `let a = ${a1};;\nlet f x = x + a;;\nlet a = ${a2};;`,
      options,
      correctIndex,
      explanation: `Portée lexicale : \`f\` a capturé \`a = ${a1}\` lors de sa définition, donc \`f ${x} = ${x} + ${a1} = ${ans}\`.`,
      isProcedural: true,
    };
  }

  const ans = a1 + k;
  const wrongNew = a2 + k;
  const { options, correctIndex } = makeOptions(String(ans), [
    String(wrongNew),
    String(ans + 1),
    String(wrongNew + 1),
    String(a1),
    'Erreur',
  ]);
  return {
    id: `pf-proc-shad-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'p1',
    difficulty: 'facile',
    question: 'Que vaut `b` après ces trois lignes ?',
    code: `let a = ${a1};;\nlet b = a + ${k};;\nlet a = ${a2};;`,
    options,
    correctIndex,
    explanation: `\`b\` est calculé immédiatement à \`${a1} + ${k} = ${ans}\`. Masquer \`a\` ensuite ne change pas \`b\`.`,
    isProcedural: true,
  };
}

/* =====================================================================
 * 2. RECURSION TERMINALE OU NON ? (IDENTIFICATION EXPRESS)
 * ===================================================================== */
function genQuickRecursion(): PfQuizQuestion {
  const cases = [
    {
      code: 'let rec somme n =\n  if n = 0 then 0 else n + somme (n - 1)',
      ans: 'Non terminale (addition `n + ...` après l’appel)',
      wrong: [
        'Récursive terminale (pile O(1))',
        'Erreur de typage',
        'Ne termine jamais pour n > 0',
      ],
      exp: 'L’addition `n + ...` attend le retour de `somme (n - 1)` : pile O(n).',
    },
    {
      code: 'let rec somme_acc n acc =\n  if n = 0 then acc else somme_acc (n - 1) (acc + n)',
      ans: 'Récursive terminale (pile O(1))',
      wrong: [
        'Non terminale (à cause de `acc + n`)',
        'Erreur : trop de paramètres',
        'Complexité O(2^n)',
      ],
      exp: '`acc + n` est évalué avant l’appel : la dernière opération est bien `somme_acc` ⇒ TCO en O(1) pile !',
    },
    {
      code: 'let rec len l = match l with\n  | [] -> 0 | _ :: q -> 1 + len q',
      ans: 'Non terminale (`1 + ...` en attente au retour)',
      wrong: [
        'Récursive terminale (pile O(1))',
        'Erreur : `_` interdit dans un match',
        'Complexité O(n²)',
      ],
      exp: 'Il faut ajouter `1` au retour de `len q`, donc ce n’est pas terminal.',
    },
    {
      code: 'let rec mem x l = match l with\n  | [] -> false\n  | t :: q -> if t = x then true else mem x q',
      ans: 'Récursive terminale (pile O(1))',
      wrong: [
        'Non terminale (à cause du `if`)',
        'Complexité O(log n)',
        'Erreur de typage',
      ],
      exp: 'Dans la branche `else`, le résultat est directement celui de `mem x q` sans calcul au retour : terminal !',
    },
    {
      code: 'let rec rev_acc acc l = match l with\n  | [] -> acc | t :: q -> rev_acc (t :: acc) q',
      ans: 'Récursive terminale en temps O(n) et pile O(1)',
      wrong: [
        'Non terminale en O(n²)',
        'Récursive terminale en O(n²)',
        'Ne renverse pas la liste',
      ],
      exp: 'Ajout en tête `t :: acc` en O(1) avant l’appel terminal ⇒ O(n) temps et O(1) pile.',
    },
  ];
  const c = pick(cases);
  const { options, correctIndex } = makeOptions(c.ans, c.wrong);
  return {
    id: `pf-proc-rec-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'p2',
    difficulty: 'facile',
    question: 'Quelle affirmation décrit correctement cette fonction ?',
    code: c.code,
    options,
    correctIndex,
    explanation: c.exp,
    isProcedural: true,
  };
}

/* =====================================================================
 * 3. INFERENCE DE TYPE EXPRESS
 * ===================================================================== */
function genQuickTypeInference(): PfQuizQuestion {
  const items = [
    {
      expr: 'fun x -> x',
      ans: '\'a -> \'a',
      wrong: ['int -> int', '\'a -> \'b', 'unit -> unit'],
      exp: 'Fonction identité polymorphe : retourne la valeur reçue.',
    },
    {
      expr: 'fun x y -> x',
      ans: '\'a -> \'b -> \'a',
      wrong: ['\'a -> \'a -> \'a', '\'a * \'b -> \'a', '\'a -> \'b -> \'b'],
      exp: 'Prend deux arguments indépendants currifiés et renvoie le premier.',
    },
    {
      expr: 'fun (x, y) -> (y, x)',
      ans: '\'a * \'b -> \'b * \'a',
      wrong: ['\'a -> \'b -> \'b * \'a', '\'a * \'a -> \'a * \'a', '\'a list -> \'a list'],
      exp: 'Inverse un couple : les deux composantes gardent leurs types respectifs.',
    },
    {
      expr: 'fun f x -> f x',
      ans: '(\'a -> \'b) -> \'a -> \'b',
      wrong: ['(\'a -> \'a) -> \'a -> \'a', '\'a -> \'b -> \'a', '(\'b -> \'a) -> \'a -> \'b'],
      exp: '`f` s’applique à `x : \'a` et produit un résultat `\'b`.',
    },
    {
      expr: 'fun f x -> f (f x)',
      ans: '(\'a -> \'a) -> \'a -> \'a',
      wrong: ['(\'a -> \'b) -> \'a -> \'b', '\'a -> \'a -> \'a', 'int -> int -> int'],
      exp: 'Le retour de `f` est repassé à `f`, ce qui force entrée et sortie au même type `\'a`.',
    },
    {
      expr: 'fun x -> [x]',
      ans: '\'a -> \'a list',
      wrong: ['\'a list -> \'a', 'int -> int list', '\'a -> \'a option'],
      exp: 'Enveloppe une valeur quelconque dans une liste singleton.',
    },
    {
      expr: 'fun x -> Some x',
      ans: '\'a -> \'a option',
      wrong: ['\'a option -> \'a', 'int -> int option', '\'a -> \'a list'],
      exp: '`Some` construit une valeur de type `\'a option`.',
    },
    {
      expr: 'fun x y -> x + y > 0',
      ans: 'int -> int -> bool',
      wrong: ['int * int -> bool', 'int -> int -> int', '\'a -> \'a -> bool'],
      exp: '`+` force `x` et `y` à `int`, et `>` renvoie un `bool`.',
    },
    {
      expr: 'fun s -> s ^ "!"',
      ans: 'string -> string',
      wrong: ['char -> string', '\'a -> string', 'string -> char'],
      exp: 'L’opérateur `^` impose `string` en entrée et renvoie `string`.',
    },
  ];
  const it = pick(items);
  const { options, correctIndex } = makeOptions(it.ans, it.wrong);
  return {
    id: `pf-proc-type-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'p3',
    difficulty: 'facile',
    question: `Quel est le type inféré par OCaml pour \`${it.expr}\` ?`,
    options,
    correctIndex,
    explanation: it.exp,
    isProcedural: true,
  };
}

/* =====================================================================
 * 4. LISTES, FILTRAGE & COMPLEXITE (TD 4 — SANS MAP/FOLD)
 * ===================================================================== */
function genQuickListOp(): PfQuizQuestion {
  const mode = pick(['cons', 'concat', 'match', 'cplx'] as const);
  const a = pick([1, 2]);
  const b = pick([3, 4]);
  const c = pick([5, 6]);

  if (mode === 'concat') {
    const ans = `[${a}; ${b}; ${c}]`;
    const { options, correctIndex } = makeOptions(ans, [
      `[${c}; ${a}; ${b}]`,
      `[[${a}; ${b}]; [${c}]]`,
      `[${a}; ${c}; ${b}]`,
      `(${a}, ${b}, ${c})`,
    ]);
    return {
      id: `pf-proc-cat-${Date.now()}-${randInt(100, 999)}`,
      moduleId: 'p4',
      difficulty: 'facile',
      question: `Quelle liste renvoie \`[${a}; ${b}] @ [${c}]\` en OCaml ?`,
      options,
      correctIndex,
      explanation: `\`@\` concatène les deux listes dans l’ordre (coût O(|l1|)) : ${ans}.`,
      isProcedural: true,
    };
  }

  if (mode === 'match') {
    const askTail = Math.random() < 0.5;
    const ans = askTail ? `[${b}; ${c}]` : String(a);
    const { options, correctIndex } = makeOptions(ans, [
      askTail ? String(a) : `[${b}; ${c}]`,
      `[${a}; ${b}]`,
      String(c),
      '[]',
    ]);
    return {
      id: `pf-proc-mat-${Date.now()}-${randInt(100, 999)}`,
      moduleId: 'p4',
      difficulty: 'facile',
      question: `Dans \`match [${a}; ${b}; ${c}] with | [] -> ... | t :: q -> ...\`, que vaut \`${askTail ? 'q' : 't'}\` ?`,
      options,
      correctIndex,
      explanation: `Le motif \`t :: q\` sépare la tête \`t = ${a}\` et la queue \`q = [${b}; ${c}]\`.`,
      isProcedural: true,
    };
  }

  if (mode === 'cplx') {
    const items = [
      { op: 'Ajout en tête `x :: l`', ans: 'O(1)', wrong: ['O(n)', 'O(log n)', 'O(n²)'] },
      { op: 'Concaténation `l1 @ l2`', ans: 'O(|l1|)', wrong: ['O(1)', 'O(|l2|)', 'O(|l1| × |l2|)'] },
      { op: '`renverse` naïf utilisant `renverse q @ [t]`', ans: 'O(n²)', wrong: ['O(n)', 'O(1)', 'O(log n)'] },
      { op: '`renverse` avec accumulateur (`aux (t :: acc) q`)', ans: 'O(n) temps, O(1) pile', wrong: ['O(n²) temps', 'O(1) temps', 'O(n log n) temps'] },
    ];
    const it = pick(items);
    const { options, correctIndex } = makeOptions(it.ans, it.wrong);
    return {
      id: `pf-proc-cplx-${Date.now()}-${randInt(100, 999)}`,
      moduleId: 'p4',
      difficulty: 'facile',
      question: `Quelle est la complexité en OCaml de : ${it.op} ?`,
      options,
      correctIndex,
      explanation: `${it.op} → ${it.ans}.`,
      isProcedural: true,
    };
  }

  const ans = `[${a}; ${b}; ${c}]`;
  const { options, correctIndex } = makeOptions(ans, [
    `[${c}; ${b}; ${a}]`,
    `[[${a}]; ${b}; ${c}]`,
    `(${a}, ${b}, ${c})`,
    `[${a}; ${c}; ${b}]`,
  ]);
  return {
    id: `pf-proc-cons-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'p4',
    difficulty: 'facile',
    question: `Quelle liste produit l’expression \`${a} :: ${b} :: [${c}]\` ?`,
    options,
    correctIndex,
    explanation: `L’opérateur \`::\` est associatif à droite et ajoute chaque élément en tête : ${ans}.`,
    isProcedural: true,
  };
}

export function generatePfProceduralQuestion(moduleFilter: PfModuleId | 'all' = 'all'): PfQuizQuestion {
  if (moduleFilter === 'p1') return genQuickScope();
  if (moduleFilter === 'p2') return genQuickRecursion();
  if (moduleFilter === 'p3') return genQuickTypeInference();
  if (moduleFilter === 'p4') return genQuickListOp();

  return pick([genQuickScope, genQuickRecursion, genQuickTypeInference, genQuickListOp])();
}

export function generatePfProceduralBatch(
  count: number,
  moduleFilter: PfModuleId | 'all' = 'all'
): PfQuizQuestion[] {
  const out: PfQuizQuestion[] = [];
  const seen = new Set<string>();
  let tries = 0;
  while (out.length < count && tries < count * 8) {
    tries++;
    const q = generatePfProceduralQuestion(moduleFilter);
    const key = `${q.question}|${q.code ?? ''}`;
    if (!seen.has(key)) {
      seen.add(key);
      out.push(q);
    }
  }
  return out;
}
