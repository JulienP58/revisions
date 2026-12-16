import { Asd3ModuleId, Asd3QuizQuestion } from '../../types';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function pick<T>(arr: T[]): T {
  return arr[randInt(0, arr.length - 1)];
}
function shuffle<T>(arr: T[]): T[] {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = randInt(0, i);
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}
function makeOptions(correct: string, distractors: string[]): { options: string[]; correctIndex: number } {
  const unique = Array.from(new Set(distractors.filter((d) => d !== correct))).slice(0, 3);
  const opts = shuffle([correct, ...unique]);
  return { options: opts, correctIndex: opts.indexOf(correct) };
}

/* =====================================================================
 * A1 : COMPLEXITE, DICHOTOMIE & PARCOURS D'ARBRES (TD 1–2)
 * ===================================================================== */
function genA1Quick(): Asd3QuizQuestion {
  const mode = pick(['dicho', 'traversal', 'cplx'] as const);
  if (mode === 'dicho') {
    const k = pick([3, 4, 5, 6, 7, 8, 10]);
    const n = 2 ** k;
    const ans = k + 1;
    const { options, correctIndex } = makeOptions(`${ans} comparaisons`, [
      `${k} comparaisons`,
      `${n} comparaisons`,
      `${n / 2} comparaisons`,
      `${k + 2} comparaisons`,
    ]);
    return {
      id: `asd3-proc-dicho-${Date.now()}-${randInt(100, 999)}`,
      moduleId: 'a1',
      difficulty: 'facile',
      question: `Tableau trié de n = ${n} (= 2^${k}) éléments. Combien de comparaisons au pire cas par dichotomie ?`,
      options,
      correctIndex,
      explanation: `⌊log₂(${n})⌋ + 1 = ${k} + 1 = ${ans} comparaisons.`,
      isProcedural: true,
    };
  }
  if (mode === 'traversal') {
    const root = pick(['A', 'M', '5']);
    const left = root === '5' ? '2' : root === 'A' ? 'B' : 'G';
    const right = root === '5' ? '8' : root === 'A' ? 'C' : 'D';
    const kind = pick(['préfixe', 'symétrique (infixe)', 'suffixe (postfixe)'] as const);
    const ans =
      kind === 'préfixe'
        ? `${root}, ${left}, ${right}`
        : kind === 'symétrique (infixe)'
        ? `${left}, ${root}, ${right}`
        : `${left}, ${right}, ${root}`;
    const { options, correctIndex } = makeOptions(ans, [
      `${root}, ${left}, ${right}`,
      `${left}, ${root}, ${right}`,
      `${left}, ${right}, ${root}`,
      `${right}, ${root}, ${left}`,
    ]);
    return {
      id: `asd3-proc-trav-${Date.now()}-${randInt(100, 999)}`,
      moduleId: 'a1',
      difficulty: 'facile',
      question: `Arbre binaire (racine ${root}, fils gauche ${left}, fils droit ${right}). Quel est le parcours ${kind} ?`,
      options,
      correctIndex,
      explanation: `Préfixe = RGD (${root},${left},${right}) · Symétrique = GRD (${left},${root},${right}) · Suffixe = GDR (${left},${right},${root}).`,
      isProcedural: true,
    };
  }

  const items = [
    { op: 'Recherche dans un tableau non trié', ans: 'O(n)', wrong: ['O(1)', 'O(log n)', 'O(n²)'] },
    { op: 'Insertion dans un tableau trié', ans: 'O(n)', wrong: ['O(1)', 'O(log n)', 'O(n²)'] },
    { op: 'Tri par dénombrement (valeurs dans 0..k)', ans: 'Θ(n + k)', wrong: ['Θ(n log n)', 'Θ(n × k)', 'Θ(n²)'] },
    { op: 'Borne inférieure du tri par comparaisons', ans: 'Ω(n log n)', wrong: ['Ω(n)', 'Ω(n²)', 'Ω(log n)'] },
  ];
  const it = pick(items);
  const { options, correctIndex } = makeOptions(it.ans, it.wrong);
  return {
    id: `asd3-proc-cplx-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'a1',
    difficulty: 'facile',
    question: `Complexité de : « ${it.op} » ?`,
    options,
    correctIndex,
    explanation: `${it.op} → ${it.ans}.`,
    isProcedural: true,
  };
}

/* =====================================================================
 * A2 : ABR REFLEXE RAPIDE (TD 3)
 * ===================================================================== */
function genA2Abr(): Asd3QuizQuestion {
  const root = pick([10, 20, 30, 50]);
  const delta = pick([-7, -3, 0, 5, 12]);
  const key = root + delta;
  const goLeft = key <= root;
  const ans = goLeft
    ? `Sous-arbre GAUCHE (car ${key} ≤ ${root})`
    : `Sous-arbre DROIT (car ${key} > ${root})`;
  const wrong = [
    goLeft ? `Sous-arbre DROIT (car ${key} > ${root})` : `Sous-arbre GAUCHE (car ${key} ≤ ${root})`,
    'On remplace la racine directement',
    'Impossible dans un ABR',
  ];
  const { options, correctIndex } = makeOptions(ans, wrong);
  return {
    id: `asd3-proc-abr-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'a2',
    difficulty: 'facile',
    question: `ABR de racine ${root} : de quel côté descend-on pour insérer ou chercher ${key} ?`,
    options,
    correctIndex,
    explanation: `Invariant ABR : ≤ à GAUCHE, > à DROITE. Ici ${key} ${goLeft ? '≤' : '>'} ${root}.`,
    isProcedural: true,
  };
}

/* =====================================================================
 * A3 : ROTATIONS AVL INSTANTANEES (TD 4)
 * ===================================================================== */
function genA3Avl(): Asd3QuizQuestion {
  const cases = [
    { parent: '+2', side: 'droit', childBal: '+1', ans: 'Rotation Gauche simple (ROTG)', exp: 'Mêmes signes (+2, +1) → ROTG.' },
    { parent: '+2', side: 'droit', childBal: '0', ans: 'Rotation Gauche simple (ROTG)', exp: 'Suppression (+2, 0) → ROTG.' },
    { parent: '+2', side: 'droit', childBal: '−1', ans: 'Double Rotation Gauche (DROTG)', exp: 'Signes opposés (+2, −1) → DROTG (ROTD puis ROTG).' },
    { parent: '−2', side: 'gauche', childBal: '−1', ans: 'Rotation Droite simple (ROTD)', exp: 'Mêmes signes (−2, −1) → ROTD.' },
    { parent: '−2', side: 'gauche', childBal: '0', ans: 'Rotation Droite simple (ROTD)', exp: 'Suppression (−2, 0) → ROTD.' },
    { parent: '−2', side: 'gauche', childBal: '+1', ans: 'Double Rotation Droite (DROTD)', exp: 'Signes opposés (−2, +1) → DROTD (ROTG puis ROTD).' },
  ];
  const c = pick(cases);
  const { options, correctIndex } = makeOptions(c.ans, [
    'Rotation Gauche simple (ROTG)',
    'Double Rotation Gauche (DROTG)',
    'Rotation Droite simple (ROTD)',
    'Double Rotation Droite (DROTD)',
  ]);
  return {
    id: `asd3-proc-avl-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'a3',
    difficulty: 'facile',
    question: `AVL (deseq = h(D) − h(G)) : père à \`${c.parent}\` et fils ${c.side} à \`${c.childBal}\`. Quelle rotation ?`,
    options,
    correctIndex,
    explanation: c.exp,
    isProcedural: true,
  };
}

/* =====================================================================
 * A4 : GRAPHES & DEGRES DE TETE (TD 6)
 * ===================================================================== */
function genA4Graph(): Asd3QuizQuestion {
  const cases = [
    {
      q: 'Un graphe simple peut-il avoir la suite de degrés `[2, 2, 1]` ?',
      ans: 'Non : la somme des degrés (5) est impaire',
      wrong: ['Oui, c’est un chemin', 'Oui, c’est un triangle', 'Oui, c’est une étoile'],
      exp: 'Lemme des poignées de main : ∑ d(v) = 2m doit toujours être PAIR.',
    },
    {
      q: 'Un graphe simple à 4 sommets peut-il avoir la suite `[4, 2, 1, 1]` ?',
      ans: 'Non : degré max dans un graphe simple à 4 sommets = 3',
      wrong: ['Oui, la somme 8 est paire', 'Oui, c’est un arbre', 'Oui, c’est un cycle'],
      exp: 'Un sommet ne peut avoir plus de n − 1 = 3 voisins.',
    },
    {
      q: 'Un graphe simple à 3 sommets peut-il avoir la suite `[2, 2, 2]` ?',
      ans: 'Oui : c’est un triangle (cycle C3)',
      wrong: ['Non : somme impaire', 'Non : degré trop grand', 'Oui : c’est un arbre'],
      exp: 'Chaque sommet est relié aux 2 autres ⇒ triangle K3.',
    },
    {
      q: 'Un graphe simple à 4 sommets peut-il avoir la suite `[3, 1, 1, 1]` ?',
      ans: 'Oui : c’est une étoile (1 centre relié à 3 feuilles)',
      wrong: ['Non : somme impaire', 'Non : 3 feuilles impossibles', 'Oui : c’est un cycle'],
      exp: 'Somme = 6 (pair), 1 sommet central connecté aux 3 autres : arbre étoile.',
    },
    {
      q: 'Combien d’arêtes a un graphe non orienté dont les degrés sont `[3, 2, 2, 1]` ?',
      ans: '4 arêtes (8 / 2)',
      wrong: ['8 arêtes', '3 arêtes', '6 arêtes'],
      exp: '∑ d(v) = 8 = 2m ⇒ m = 4 arêtes.',
    },
  ];
  const c = pick(cases);
  const { options, correctIndex } = makeOptions(c.ans, c.wrong);
  return {
    id: `asd3-proc-grp-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'a4',
    difficulty: 'facile',
    question: c.q,
    options,
    correctIndex,
    explanation: c.exp,
    isProcedural: true,
  };
}

/* =====================================================================
 * A5 : CODAGE DE HUFFMAN & CODE PREFIXE (TD 8)
 * ===================================================================== */
function genA5Huffman(): Asd3QuizQuestion {
  const cases = [
    {
      q: 'Le code `{ a: 0, b: 10, c: 11 }` est-il un code PRÉFIXE valide ?',
      ans: 'Oui : aucun code n’est préfixe d’un autre',
      wrong: ['Non : 0 est préfixe de 10', 'Non : 10 et 11 ont même longueur', 'Non : il manque le code 1'],
      exp: 'Aucun mot n’est le début d’un autre ⇒ code préfixe valide !',
    },
    {
      q: 'Le code `{ a: 0, b: 01, c: 11 }` est-il un code PRÉFIXE valide ?',
      ans: 'Non : `0` (a) est préfixe de `01` (b)',
      wrong: ['Oui : tous les codes sont distincts', 'Non : `11` est trop long', 'Oui : 3 lettres suffisent'],
      exp: 'Un préfixe commun (`0` vs `01`) rend le décodage immédiat impossible.',
    },
    {
      q: 'Huffman sur A=50, B=30, C=5, D=3 : quelles deux lettres fusionne-t-on EN PREMIER ?',
      ans: 'C (5) et D (3)',
      wrong: ['A (50) et B (30)', 'A (50) et D (3)', 'B (30) et C (5)'],
      exp: 'Huffman fusionne toujours les deux plus faibles fréquences en premier.',
    },
    {
      q: 'Un arbre de Huffman possède 10 symboles (feuilles). Combien a-t-il de nœuds internes ?',
      ans: '9 nœuds internes (n − 1)',
      wrong: ['10 nœuds internes', '20 nœuds internes', '5 nœuds internes'],
      exp: 'Un arbre de Huffman est strictement binaire : n feuilles ⇒ exactement n − 1 = 9 nœuds internes.',
    },
  ];
  const c = pick(cases);
  const { options, correctIndex } = makeOptions(c.ans, c.wrong);
  return {
    id: `asd3-proc-huf-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'a5',
    difficulty: 'facile',
    question: c.q,
    options,
    correctIndex,
    explanation: c.exp,
    isProcedural: true,
  };
}

/* =====================================================================
 * A6 : PROGRAMMATION DYNAMIQUE & MINI PLSSC (4 ELEMENTS MAX) (TD 9)
 * ===================================================================== */
function genA6Dp(): Asd3QuizQuestion {
  const cases = [
    {
      q: 'Suite `S = [2, 5, 3, 7]`. Quelle est la longueur de sa PLSSC ?',
      ans: '3 (ex. `2, 5, 7` ou `2, 3, 7`)',
      wrong: ['4', '2', '1'],
      exp: 'On peut prendre `2 < 5 < 7` ou `2 < 3 < 7` : longueur 3.',
    },
    {
      q: 'Suite décroissante `S = [9, 6, 4, 1]`. Quelle est la longueur de sa PLSSC ?',
      ans: '1 (chaque L[i] = 1)',
      wrong: ['0', '4', '2'],
      exp: 'Aucune paire croissante n’existe : toute sous-séquence croissante a longueur 1.',
    },
    {
      q: 'Suite strictement croissante `S = [1, 4, 6, 9]`. Quelle est la longueur de sa PLSSC ?',
      ans: '4 (toute la suite)',
      wrong: ['3', '1', '2'],
      exp: 'Toute la suite est déjà strictement croissante : L[1] = 4.',
    },
    {
      q: 'Pour `S = [5, 1, 2, 3]`, que vaut `L[1]` (longueur partant de S[1] = 5) ?',
      ans: '1 (aucun élément après 5 n’est > 5)',
      wrong: ['3', '4', '0'],
      exp: '1, 2 et 3 sont tous inférieurs à 5, donc `L[1] = 1` (alors que la PLSSC globale démarre à 1 et vaut 3 !).',
    },
  ];
  const c = pick(cases);
  const { options, correctIndex } = makeOptions(c.ans, c.wrong);
  return {
    id: `asd3-proc-dp-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'a6',
    difficulty: 'facile',
    question: c.q,
    options,
    correctIndex,
    explanation: c.exp,
    isProcedural: true,
  };
}

export function generateAsd3ProceduralQuestion(
  moduleFilter: Asd3ModuleId | 'all' = 'all'
): Asd3QuizQuestion {
  if (moduleFilter === 'a1') return genA1Quick();
  if (moduleFilter === 'a2') return genA2Abr();
  if (moduleFilter === 'a3') return genA3Avl();
  if (moduleFilter === 'a4') return genA4Graph();
  if (moduleFilter === 'a5') return genA5Huffman();
  if (moduleFilter === 'a6') return genA6Dp();

  return pick([genA1Quick, genA2Abr, genA3Avl, genA4Graph, genA5Huffman, genA6Dp])();
}

export function generateAsd3ProceduralBatch(
  count: number,
  moduleFilter: Asd3ModuleId | 'all' = 'all'
): Asd3QuizQuestion[] {
  const out: Asd3QuizQuestion[] = [];
  const seen = new Set<string>();
  let tries = 0;
  while (out.length < count && tries < count * 8) {
    tries++;
    const q = generateAsd3ProceduralQuestion(moduleFilter);
    const key = `${q.question}|${q.code ?? ''}`;
    if (!seen.has(key)) {
      seen.add(key);
      out.push(q);
    }
  }
  return out;
}
