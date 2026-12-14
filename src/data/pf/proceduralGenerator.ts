import { PfModuleId, PfQuizQuestion } from '../../types';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildOptions(correct: string, distractors: string[]): { options: string[]; correctIndex: number } {
  const uniq = new Set<string>([correct]);
  for (const d of distractors) {
    if (uniq.size >= 4) break;
    if (d && d !== correct) uniq.add(d);
  }
  const options = shuffle(Array.from(uniq));
  return { options, correctIndex: options.indexOf(correct) };
}

/* 1. TD 1 : Portée & Masquage (shadowing) */
function genShadowing(): PfQuizQuestion {
  const a = randInt(2, 9);
  const delta = randInt(1, 5);
  const aNew = randInt(10, 20);
  const b = a + delta;
  const aire = a * b;
  const wrong1 = aNew * b;
  const wrong2 = aNew * (aNew + delta);
  const wrong3 = aire + aNew;
  const wrong4 = (a + 1) * b;

  const { options, correctIndex } = buildOptions(`${aire}`, [
    `${wrong1}`,
    `${wrong2}`,
    `${wrong3}`,
    `${wrong4}`,
    'Erreur de compilation : variable déjà définie',
  ]);

  return {
    id: `pfproc-shad-${Date.now()}-${Math.random()}`,
    moduleId: 'p1',
    difficulty: 'facile',
    isProcedural: true,
    question: 'Quelle est la valeur finale de `res` après l’exécution de ce programme OCaml ?',
    code: `let a = ${a}
let b = a + ${delta}
let prod = a * b
let a = ${aNew}
let res = prod`,
    options,
    correctIndex,
    explanation: `Lors de \`let prod = a * b\`, \`a = ${a}\` et \`b = ${b}\`, donc \`prod\` est immédiatement évalué à ${a} × ${b} = ${aire}. Ensuite \`let a = ${aNew}\` masque l’ancien \`a\` sans modifier \`prod\`. Donc \`res = ${aire}\` !`,
  };
}

/* 2. TD 2 : Évaluation & Fermetures lexicales */
function genClosure(): PfQuizQuestion {
  const x0 = randInt(2, 8);
  const c1 = randInt(1, 5);
  const y0 = x0 + c1;
  const yNew = randInt(20, 35);
  const arg = randInt(2, 9);
  const useMul = Math.random() < 0.45;

  const correctVal = useMul ? y0 * arg : y0 + arg;
  const dynVal = useMul ? yNew * arg : yNew + arg;
  const wrongX = useMul ? x0 * arg : x0 + arg;
  const wrongSum = y0 + x0 + arg;
  const wrongOff = correctVal + 1;

  const expr = useMul ? 'y * x' : 'y + x';
  const opStr = useMul ? '×' : '+';

  const { options, correctIndex } = buildOptions(`${correctVal}`, [
    `${dynVal}`,
    `${wrongX}`,
    `${wrongSum}`,
    `${wrongOff}`,
    `${dynVal + 2}`,
  ]);

  return {
    id: `pfproc-clos-${Date.now()}-${Math.random()}`,
    moduleId: 'p2',
    difficulty: 'examen',
    isProcedural: true,
    question: 'En suivant la portée lexicale (fermeture) d’OCaml, que vaut `z` ?',
    code: `let x = ${x0}
let y = x + ${c1}
let f x = ${expr}
let y = ${yNew}
let z = f ${arg}`,
    options,
    correctIndex,
    explanation: `À la définition de \`f\`, l’environnement contient \`y ↦ ${y0}\` (car \`${x0} + ${c1} = ${y0}\`). \`f\` capture ce \`y = ${y0}\` dans sa fermeture. Le \`let y = ${yNew}\` ultérieur ne l’affecte PAS ! Donc \`f ${arg} = ${y0} ${opStr} ${arg} = ${correctVal}\` (et non ${dynVal}).`,
  };
}

/* 3. TD 2 : Suite de Syracuse (calcul d’un terme u_k) */
function genSyracuse(): PfQuizQuestion {
  const m = pick([3, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15]);
  const k = randInt(3, 5);
  const terms = [m];
  let cur = m;
  for (let i = 0; i < k; i++) {
    cur = cur % 2 === 0 ? cur / 2 : 3 * cur + 1;
    terms.push(cur);
  }
  const ans = terms[k];
  const prevTerm = terms[k - 1];
  const nextTerm = ans % 2 === 0 ? ans / 2 : 3 * ans + 1;

  const { options, correctIndex } = buildOptions(`${ans}`, [
    `${prevTerm}`,
    `${nextTerm}`,
    `${ans + 1}`,
    `${Math.max(1, ans - 1)}`,
    `${ans * 2}`,
    `${3 * ans + 1}`,
    `${ans + 3}`,
    `${ans + 5}`,
    `${ans + 7}`,
  ]);

  return {
    id: `pfproc-syr-${Date.now()}-${Math.random()}`,
    moduleId: 'p2',
    difficulty: 'facile',
    isProcedural: true,
    question: `Pour la suite de Syracuse de premier terme m = ${m}, que renvoie \`syracuse ${m} ${k}\` (le terme u_${k}) ?`,
    latex: `u_0 = ${m}, \\quad u_{n+1} = \\begin{cases} u_n / 2 & \\text{si } u_n \\text{ pair} \\\\ 3 u_n + 1 & \\text{si } u_n \\text{ impair} \\end{cases}`,
    options,
    correctIndex,
    explanation: `Trace des termes : ${terms.map((v, i) => `u_${i} = ${v}`).join(' → ')}. Donc \`syracuse ${m} ${k} = ${ans}\`.`,
  };
}

/* 4. TD 3 : Inférence de types & erreurs */
interface TypeBankItem {
  code: string;
  correct: string;
  distractors: string[];
  explanation: string;
  difficulty: 'facile' | 'moyen' | 'examen';
}

const TYPE_INFERENCE_BANK: TypeBankItem[] = [
  {
    code: 'fun x y -> (x + 1, y ^ "!")',
    correct: 'int -> string -> int * string',
    distractors: [
      'int * string -> int * string',
      '\'a -> \'b -> \'a * \'b',
      'int -> char -> int * string',
      'Erreur de typage',
    ],
    explanation: '`x + 1` impose `x : int` et retourne `int` ; `y ^ "!"` impose `y : string` et retourne `string`. Résultat : couple `int * string`.',
    difficulty: 'facile',
  },
  {
    code: 'fun f x -> f (f x) + 1',
    correct: '(int -> int) -> int -> int',
    distractors: [
      '(\'a -> \'a) -> \'a -> \'a',
      '(\'a -> int) -> \'a -> int',
      '(int -> \'a) -> int -> int',
      'Erreur de typage',
    ],
    explanation: '`+ 1` impose que la sortie de `f` soit `int`. Comme `f x` est repassé en entrée de `f`, l’entrée de `f` (et donc `x`) est aussi forcée à `int` !',
    difficulty: 'examen',
  },
  {
    code: 'fun f g x -> (f x, g x)',
    correct: '(\'a -> \'b) -> (\'a -> \'c) -> \'a -> \'b * \'c',
    distractors: [
      '(\'a -> \'b) -> (\'b -> \'c) -> \'a -> \'b * \'c',
      '(\'a -> \'b) -> (\'a -> \'b) -> \'a -> \'b * \'b',
      '(\'a -> \'b) -> (\'c -> \'d) -> \'a -> \'b * \'d',
      'Erreur de typage',
    ],
    explanation: '`f` et `g` reçoivent le même `x : \'a`, mais leurs types de retour `\'b` et `\'c` sont indépendants.',
    difficulty: 'moyen',
  },
  {
    code: 'fun x -> if x > 0 then x else x +. 1.',
    correct: 'Erreur de typage (int vs float)',
    distractors: [
      'float -> float',
      'int -> float',
      '\'a -> float',
      'int -> int',
    ],
    explanation: '`x > 0` impose `x : int` (car `0 : int`), mais la branche `else` utilise `+.` qui impose `x : float` ⇒ conflit `int` vs `float` !',
    difficulty: 'moyen',
  },
  {
    code: 'fun p f x -> if p x then Some (f x) else None',
    correct: '(\'a -> bool) -> (\'a -> \'b) -> \'a -> \'b option',
    distractors: [
      '(\'a -> bool) -> (\'a -> \'b option) -> \'a -> \'b option',
      '(\'a -> bool) -> (\'a -> \'a) -> \'a -> \'a option',
      'bool -> (\'a -> \'b) -> \'a -> \'b option',
      'Erreur de typage',
    ],
    explanation: '`p : \'a -> bool`, `f : \'a -> \'b`, et les deux branches `Some (f x)` et `None` ont pour type `\'b option`.',
    difficulty: 'moyen',
  },
  {
    code: 'fun x y -> (x :: y) :: [y]',
    correct: '\'a -> \'a list -> \'a list list',
    distractors: [
      '\'a -> \'a list -> \'a list',
      'Erreur de typage (occurs-check)',
      '\'a list -> \'a list -> \'a list list',
      '\'a -> \'a -> \'a list list',
    ],
    explanation: '`x : \'a`, `y : \'a list` ⇒ `x :: y : \'a list`. `[y]` est de type `\'a list list`, donc `(x :: y) :: [y] : \'a list list` (aucune cyclicité ici !).',
    difficulty: 'examen',
  },
  {
    code: 'fun x -> x :: [x]',
    correct: 'Erreur de typage (occurs-check : \'a = \'a list)',
    distractors: [
      '\'a -> \'a list',
      '\'a -> \'a list list',
      '\'a list -> \'a list list',
      '\'a -> \'a',
    ],
    explanation: 'Dans `x :: [x]`, `[x]` a pour type `t list` (si `x : t`). Mais `x` est en tête d’une liste d’éléments de type `t`, ce qui impose `t = t list` (cycle) ⇒ rejeté !',
    difficulty: 'examen',
  },
  {
    code: 'fun f x -> f (x, x)',
    correct: '(\'a * \'a -> \'b) -> \'a -> \'b',
    distractors: [
      '(\'a -> \'a -> \'b) -> \'a -> \'b',
      '(\'a * \'b -> \'c) -> \'a -> \'c',
      '(\'a * \'a -> \'a) -> \'a -> \'a',
      'Erreur de typage',
    ],
    explanation: '`(x, x)` est un couple dont les deux composantes ont le MÊME type `\'a`, soit `\'a * \'a`. Donc `f : \'a * \'a -> \'b`.',
    difficulty: 'moyen',
  },
  {
    code: 'fun x -> if x = 0 then print_int x',
    correct: 'int -> unit',
    distractors: [
      'Erreur de typage (else manquant)',
      'int -> int',
      'int -> bool',
      '\'a -> unit',
    ],
    explanation: 'Ici la branche `then` est `print_int x : unit` ! Donc l’absence de `else` est PARFAITEMENT valide (`else ()` implicite) ⇒ `int -> unit`.',
    difficulty: 'examen',
  },
  {
    code: 'fun f -> (f 1, f true)',
    correct: 'Erreur de typage (un paramètre f n’est pas polymorphe)',
    distractors: [
      '(\'a -> \'b) -> \'b * \'b',
      '(int -> \'a) -> \'a * \'a',
      '(\'a -> \'a) -> int * bool',
      '(bool -> int) -> int * bool',
    ],
    explanation: 'En OCaml (polymorphisme let), un paramètre de fonction `f` est MONOMORPHE dans le corps : il ne peut pas être appliqué à la fois à `int` et à `bool` !',
    difficulty: 'examen',
  },
];

function genTypeInference(): PfQuizQuestion {
  const item = pick(TYPE_INFERENCE_BANK);
  const { options, correctIndex } = buildOptions(item.correct, item.distractors);
  return {
    id: `pfproc-type-${Date.now()}-${Math.random()}`,
    moduleId: 'p3',
    difficulty: item.difficulty,
    isProcedural: true,
    question: 'Quel est le type le plus général inféré par OCaml pour cette expression ?',
    code: item.code,
    options,
    correctIndex,
    explanation: item.explanation,
  };
}

/* 5. TD 4 : Évaluation de List.fold_left / List.fold_right / List.map */
function genListIter(): PfQuizQuestion {
  const mode = pick(['fold_left_sub', 'fold_right_sub', 'fold_left_cons', 'map_lin']);
  if (mode === 'fold_left_sub') {
    const v = randInt(12, 20);
    const a = randInt(1, 5);
    const b = randInt(1, 5);
    const c = randInt(1, 5);
    const ans = ((v - a) - b) - c;
    const rightVal = a - (b - (c - v));
    const sumVal = v + a + b + c;
    const { options, correctIndex } = buildOptions(`${ans}`, [
      `${rightVal}`,
      `${sumVal}`,
      `${ans + 2}`,
      `${ans - 2}`,
      `${-ans}`,
    ]);
    return {
      id: `pfproc-fl-${Date.now()}-${Math.random()}`,
      moduleId: 'p4',
      difficulty: 'moyen',
      isProcedural: true,
      question: 'Que renvoie cette expression `List.fold_left` ?',
      code: `List.fold_left (-) ${v} [${a}; ${b}; ${c}]`,
      options,
      correctIndex,
      explanation: `\`fold_left\` parenthèse à GAUCHE : \`(((${v} - ${a}) - ${b}) - ${c}) = ((${v - a}) - ${b}) - ${c} = ${v - a - b} - ${c} = ${ans}\`.`,
    };
  }

  if (mode === 'fold_right_sub') {
    const v = randInt(2, 9);
    const a = randInt(1, 6);
    const b = randInt(1, 6);
    const c = randInt(1, 6);
    const ans = a - (b - (c - v));
    const leftVal = ((v - a) - b) - c;
    const flatVal = a - b - c - v;
    const { options, correctIndex } = buildOptions(`${ans}`, [
      `${leftVal}`,
      `${flatVal}`,
      `${ans + 2}`,
      `${ans - 2}`,
      `${-ans + 1}`,
    ]);
    return {
      id: `pfproc-fr-${Date.now()}-${Math.random()}`,
      moduleId: 'p4',
      difficulty: 'examen',
      isProcedural: true,
      question: 'Que renvoie cette expression `List.fold_right` ?',
      code: `List.fold_right (-) [${a}; ${b}; ${c}] ${v}`,
      options,
      correctIndex,
      explanation: `\`fold_right\` parenthèse à DROITE : \`${a} - (${b} - (${c} - ${v})) = ${a} - (${b} - (${c - v})) = ${a} - (${b - (c - v)}) = ${ans}\`.`,
    };
  }

  if (mode === 'fold_left_cons') {
    const a = randInt(1, 3);
    const b = randInt(4, 6);
    const c = randInt(7, 9);
    const tail = [0];
    const correct = `[${c}; ${b}; ${a}; 0]`;
    const { options, correctIndex } = buildOptions(correct, [
      `[${a}; ${b}; ${c}; 0]`,
      `[0; ${a}; ${b}; ${c}]`,
      `[0; ${c}; ${b}; ${a}]`,
      `[${c}; ${b}; ${a}]`,
    ]);
    return {
      id: `pfproc-flc-${Date.now()}-${Math.random()}`,
      moduleId: 'p4',
      difficulty: 'moyen',
      isProcedural: true,
      question: 'Que renvoie cette expression `List.fold_left` ?',
      code: `List.fold_left (fun acc x -> x :: acc) [${tail.join('; ')}] [${a}; ${b}; ${c}]`,
      options,
      correctIndex,
      explanation: `Chaque élément est empilé en tête de l’accumulateur : \`[0]\` → \`[${a}; 0]\` → \`[${b}; ${a}; 0]\` → \`${correct}\` (inversion de la liste !).`,
    };
  }

  // map_lin
  const k = randInt(2, 4);
  const d = randInt(1, 5);
  const xs = [randInt(1, 4), randInt(2, 6), randInt(3, 7)];
  const ys = xs.map((x) => k * x + d);
  const wrong1 = xs.map((x) => k * (x + d));
  const wrong2 = xs.map((x) => x + k + d);
  const wrong3 = [...ys].reverse();
  const wrong4 = xs.map((x) => k * x - d);

  const fmt = (arr: number[]) => `[${arr.join('; ')}]`;
  const { options, correctIndex } = buildOptions(fmt(ys), [
    fmt(wrong1),
    fmt(wrong2),
    fmt(wrong3),
    fmt(wrong4),
  ]);

  return {
    id: `pfproc-map-${Date.now()}-${Math.random()}`,
    moduleId: 'p4',
    difficulty: 'facile',
    isProcedural: true,
    question: 'Que renvoie cette expression `List.map` ?',
    code: `List.map (fun x -> ${k} * x + ${d}) ${fmt(xs)}`,
    options,
    correctIndex,
    explanation: `On applique \`x ↦ ${k}x + ${d}\` à chaque élément en préservant l’ordre : ${xs.map((x, i) => `${x}↦${ys[i]}`).join(', ')} ⇒ \`${fmt(ys)}\`.`,
  };
}

export function generatePfProceduralQuestion(filter: PfModuleId | 'all' = 'all'): PfQuizQuestion {
  if (filter === 'p1') return genShadowing();
  if (filter === 'p2') return Math.random() < 0.55 ? genClosure() : genSyracuse();
  if (filter === 'p3') return genTypeInference();
  if (filter === 'p4') return genListIter();
  const gens = [genShadowing, genClosure, genSyracuse, genTypeInference, genListIter];
  return pick(gens)();
}

export function generatePfProceduralBatch(
  count: number,
  filter: PfModuleId | 'all' = 'all'
): PfQuizQuestion[] {
  return Array.from({ length: count }, () => generatePfProceduralQuestion(filter));
}
