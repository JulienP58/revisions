import { Bd3ModuleId, Bd3QuizQuestion } from '../../types';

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
 * 1. FERMETURE RAPIDE (3–4 ATTRIBUTS, 2 DFs — FAISABLE DE TETE EN 5s)
 * ===================================================================== */
function genQuickClosure(): Bd3QuizQuestion {
  const scenarios = [
    {
      schema: 'R(A, B, C)',
      dfs: 'A → B, B → C',
      target: 'A+',
      ans: '{A, B, C}',
      wrong: ['{A, B}', '{A}', '{B, C}'],
      exp: 'A donne B, puis B donne C : A+ = {A, B, C}.',
    },
    {
      schema: 'R(A, B, C)',
      dfs: 'A → B, B → C',
      target: 'B+',
      ans: '{B, C}',
      wrong: ['{A, B, C}', '{B}', '{A, B}'],
      exp: 'B donne C, mais aucune DF ne donne A : B+ = {B, C}.',
    },
    {
      schema: 'R(A, B, C, D)',
      dfs: 'A → B, C → D',
      target: 'AC+',
      ans: '{A, B, C, D}',
      wrong: ['{A, C}', '{A, B, C}', '{A, C, D}'],
      exp: 'A → B ajoute B et C → D ajoute D : AC+ = {A, B, C, D} (AC est clé).',
    },
    {
      schema: 'R(A, B, C, D)',
      dfs: 'A → B, BC → D',
      target: 'A+',
      ans: '{A, B}',
      wrong: ['{A, B, D}', '{A, B, C, D}', '{A}'],
      exp: 'A → B ajoute B, mais sans C on ne peut pas déclencher BC → D : A+ = {A, B}.',
    },
    {
      schema: 'R(A, B, C, D)',
      dfs: 'A → B, BC → D',
      target: 'AC+',
      ans: '{A, B, C, D}',
      wrong: ['{A, B, C}', '{A, C, D}', '{A, C}'],
      exp: 'De {A, C} : A → B ajoute B, puis BC → D ajoute D ⇒ {A, B, C, D}.',
    },
    {
      schema: 'R(A, B, C, D)',
      dfs: 'AB → C, C → D',
      target: 'AB+',
      ans: '{A, B, C, D}',
      wrong: ['{A, B, C}', '{A, B}', '{C, D}'],
      exp: 'AB → C ajoute C, puis C → D ajoute D ⇒ {A, B, C, D}.',
    },
    {
      schema: 'R(A, B, C, D)',
      dfs: 'AB → C, C → D',
      target: 'A+',
      ans: '{A}',
      wrong: ['{A, C}', '{A, C, D}', '{A, B}'],
      exp: 'Il manque B pour déclencher AB → C, donc rien ne s’ajoute : A+ = {A}.',
    },
    {
      schema: 'R(A, B, C, D)',
      dfs: 'A → C, C → B, B → D',
      target: 'C+',
      ans: '{B, C, D}',
      wrong: ['{A, B, C, D}', '{C, B}', '{C, D}'],
      exp: 'C → B ajoute B, puis B → D ajoute D (A reste inaccessible) : C+ = {B, C, D}.',
    },
  ];
  const s = pick(scenarios);
  const { options, correctIndex } = makeOptions(s.ans, s.wrong);
  return {
    id: `bd3-proc-clos-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'b2',
    difficulty: 'facile',
    question: `Sur ${s.schema} avec F = { ${s.dfs} }, que vaut ${s.target} ?`,
    options,
    correctIndex,
    explanation: s.exp,
    isProcedural: true,
  };
}

/* =====================================================================
 * 2. HEATH & FORMES NORMALES EXPRESS
 * ===================================================================== */
function genQuickNormAndHeath(): Bd3QuizQuestion {
  const scenarios = [
    {
      q: 'On décompose R(A, B, C) avec A → B en R1(A, B) et R2(A, C). Cette décomposition est-elle SPI ?',
      ans: 'Oui, car R1 ∩ R2 = {A} et A → B donc A → R1',
      wrong: [
        'Non, car A ne détermine pas C',
        'Non, car R1 ∩ R2 doit être vide',
        'Impossible à savoir sans les données',
      ],
      exp: 'Critère de Heath : R1 ∩ R2 = A et A → AB (= R1) ⇒ décomposition sans perte d’information (SPI).',
    },
    {
      q: 'On décompose R(A, B, C) avec A → B en R1(A, B) et R2(B, C). Cette décomposition est-elle SPI ?',
      ans: 'Non, car R1 ∩ R2 = {B} ne détermine ni A ni C',
      wrong: [
        'Oui, car B appartient aux deux relations',
        'Oui, car A → B est préservée',
        'Oui, toute décomposition en 2 tables est SPI',
      ],
      exp: 'Heath échoue : B+ = {B}, qui ne contient ni R1(A, B) ni R2(B, C). La jointure crée des tuples parasites.',
    },
    {
      q: 'Sur R(A, B, C) de clé A avec F = { A → B, B → C }, quelle est la plus haute forme normale atteinte ?',
      ans: '2FN (viole la 3FN à cause de B → C)',
      wrong: ['FNBCK', '3FN (viole seulement FNBCK)', 'Aucune (pas même 1FN)'],
      exp: 'Clé simple ⇒ 2FN automatiquement respectée, mais B → C est une dépendance transitive sur non-clé ⇒ pas 3FN.',
    },
    {
      q: 'Sur R(A, B, C) de clé AB avec F = { AB → C, A → C }, quelle forme normale est violée en premier ?',
      ans: '2FN (dépendance partielle A → C sur la clé AB)',
      wrong: ['3FN uniquement', 'FNBCK uniquement', 'Aucune, R est en FNBCK'],
      exp: 'C (non-prime) dépend de A qui est une partie stricte de la clé AB : violation directe de 2FN.',
    },
    {
      q: 'Sur R(A, B, C) avec F = { AB → C, C → B }, quelle est la plus haute forme normale atteinte ?',
      ans: '3FN (mais pas FNBCK car C n’est pas super-clé)',
      wrong: ['FNBCK', '2FN seulement', '1FN seulement'],
      exp: 'Clés : AB et AC. Dans C → B, B est prime (donc OK pour 3FN), mais C n’est pas super-clé (donc viole FNBCK).',
    },
    {
      q: 'Sur R(A, B, C) de clé A avec F = { A → B, A → C }, quelle est la plus haute forme normale ?',
      ans: 'FNBCK (tout déterminant est super-clé)',
      wrong: ['2FN seulement', '3FN mais pas FNBCK', '1FN seulement'],
      exp: 'L’unique déterminant est A qui est clé de R ⇒ R est en FNBCK (donc aussi en 3FN, 2FN, 1FN).',
    },
  ];
  const s = pick(scenarios);
  const { options, correctIndex } = makeOptions(s.ans, s.wrong);
  return {
    id: `bd3-proc-norm-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'b3',
    difficulty: 'moyen',
    question: s.q,
    options,
    correctIndex,
    explanation: s.exp,
    isProcedural: true,
  };
}

/* =====================================================================
 * 3. SELECTIVITE & COUTS DE TETE (CHIFFRES RONDS)
 * ===================================================================== */
function genQuickSelectivity(): Bd3QuizQuestion {
  const kind = pick(['eq', 'and', 'cost'] as const);
  if (kind === 'eq') {
    const n = pick([100, 200, 500, 1000, 2000, 5000]);
    const nd = pick([2, 4, 5, 10, 20, 50]);
    const ans = n / nd;
    const { options, correctIndex } = makeOptions(`${ans} lignes`, [
      `${nd} lignes`,
      `${ans * 2} lignes`,
      `${Math.max(1, Math.round(ans / 2))} lignes`,
      `${ans + nd} lignes`,
      `${n} lignes`,
    ]);
    return {
      id: `bd3-proc-sel-${Date.now()}-${randInt(100, 999)}`,
      moduleId: 'b4',
      difficulty: 'facile',
      question: `Table de ${n} lignes, attribut A avec ${nd} valeurs distinctes. Estimation pour \`A = v\` ?`,
      options,
      correctIndex,
      explanation: `Sélectivité = 1 / ${nd} ⇒ ${n} / ${nd} = ${ans} lignes estimées.`,
      isProcedural: true,
    };
  }
  if (kind === 'and') {
    const pairs = [
      { s1: '0,5', s2: '0,2', ans: '0,10 (10 %)', wrong: ['0,70 (70 %)', '0,30 (30 %)', '0,25 (25 %)'], exp: '0,5 × 0,2 = 0,10.' },
      { s1: '0,5', s2: '0,5', ans: '0,25 (25 %)', wrong: ['1,00 (100 %)', '0,50 (50 %)', '0,75 (75 %)'], exp: '0,5 × 0,5 = 0,25.' },
      { s1: '0,2', s2: '0,1', ans: '0,02 (2 %)', wrong: ['0,30 (30 %)', '0,10 (10 %)', '0,20 (20 %)'], exp: '0,2 × 0,1 = 0,02.' },
      { s1: '0,4', s2: '0,5', ans: '0,20 (20 %)', wrong: ['0,90 (90 %)', '0,45 (45 %)', '0,10 (10 %)'], exp: '0,4 × 0,5 = 0,20.' },
    ];
    const p = pick(pairs);
    const { options, correctIndex } = makeOptions(p.ans, p.wrong);
    return {
      id: `bd3-proc-and-${Date.now()}-${randInt(100, 999)}`,
      moduleId: 'b4',
      difficulty: 'facile',
      question: `Deux prédicats indépendants ont pour sélectivités ${p.s1} et ${p.s2}. Sélectivité de \`P1 AND P2\` ?`,
      options,
      correctIndex,
      explanation: `Pour AND (indépendance) on multiplie : ${p.exp}`,
      isProcedural: true,
    };
  }
  const costs = [
    { op: 'Balayage séquentiel (Full Scan) sur n tuples', ans: 'O(n)', wrong: ['O(1)', 'O(log n)', 'O(n²)'] },
    { op: 'Recherche d’égalité dans un arbre B+ de n clés', ans: 'O(log n)', wrong: ['O(n)', 'O(n log n)', 'O(n²)'] },
    { op: 'Recherche d’égalité dans un index par hachage', ans: 'O(1) en moyenne', wrong: ['O(n)', 'O(n log n)', 'O(n²)'] },
    { op: 'Jointure par boucles imbriquées (Nested Loop) R(n) ⋈ S(m)', ans: 'O(n × m)', wrong: ['O(n + m)', 'O(log n)', 'O(n)'] },
    { op: 'Jointure par hachage (Hash Join) R(n) ⋈ S(m)', ans: 'O(n + m)', wrong: ['O(n × m)', 'O(log(n + m))', 'O(n²)'] },
    { op: 'Jointure tri-fusion (Sort-Merge) sur tables déjà triées', ans: 'O(n + m)', wrong: ['O(n × m)', 'O(n²)', 'O(log n)'] },
  ];
  const c = pick(costs);
  const { options, correctIndex } = makeOptions(c.ans, c.wrong);
  return {
    id: `bd3-proc-cost-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'b4',
    difficulty: 'facile',
    question: `Quel est le coût typique de : « ${c.op} » ?`,
    options,
    correctIndex,
    explanation: `${c.op} a un coût en ${c.ans}.`,
    isProcedural: true,
  };
}

/* =====================================================================
 * 4. ROUTAGE INSTANTANE DANS UN ARBRE B+
 * ===================================================================== */
function genQuickBPlusRouting(): Bd3QuizQuestion {
  const k1 = pick([10, 15, 20]);
  const k2 = k1 + pick([10, 15, 20]);
  const k3 = k2 + pick([10, 15, 20]);
  const targets = [
    { val: k1 - 5, ptr: 'P0 (tout à gauche)', exp: `${k1 - 5} < ${k1} ⇒ pointeur P0.` },
    { val: k1, ptr: `P1 (entre ${k1} et ${k2})`, exp: `Convention B+ : égalité (${k1} ≥ ${k1}) va à DROITE ⇒ pointeur P1 !` },
    { val: k1 + 4, ptr: `P1 (entre ${k1} et ${k2})`, exp: `${k1} ≤ ${k1 + 4} < ${k2} ⇒ pointeur P1.` },
    { val: k2, ptr: `P2 (entre ${k2} et ${k3})`, exp: `Convention B+ : ${k2} ≥ ${k2} va à DROITE ⇒ pointeur P2 !` },
    { val: k3, ptr: 'P3 (tout à droite)', exp: `Convention B+ : ${k3} ≥ ${k3} va à DROITE ⇒ pointeur P3 !` },
    { val: k3 + 7, ptr: 'P3 (tout à droite)', exp: `${k3 + 7} ≥ ${k3} ⇒ pointeur P3.` },
  ];
  const t = pick(targets);
  const allPtrs = [
    'P0 (tout à gauche)',
    `P1 (entre ${k1} et ${k2})`,
    `P2 (entre ${k2} et ${k3})`,
    'P3 (tout à droite)',
  ];
  const { options, correctIndex } = makeOptions(t.ptr, allPtrs);
  return {
    id: `bd3-proc-bp-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'b5',
    difficulty: 'facile',
    question: `Nœud interne B+ : \`[ P0 | ${k1} | P1 | ${k2} | P2 | ${k3} | P3 ]\`. Quel pointeur suit-on pour chercher la clé ${t.val} ?`,
    options,
    correctIndex,
    explanation: t.exp,
    isProcedural: true,
  };
}

/* =====================================================================
 * 5. CONFLITS & GRAPHE DE PRECEDENCE (2–4 OPERATIONS SEULEMENT)
 * ===================================================================== */
function genQuickTransaction(): Bd3QuizQuestion {
  const scenarios = [
    {
      sched: 'l1(X) ; l2(X)',
      q: 'L’ordonnancement `l1(X) ; l2(X)` crée-t-il un arc dans le graphe de précédence ?',
      ans: 'Non, deux lectures (L-L) ne sont jamais en conflit',
      wrong: ['Oui : T1 → T2', 'Oui : T2 → T1', 'Oui : un cycle T1 ↔ T2'],
      exp: 'Deux lectures sur le même objet X commutent toujours : aucun conflit, aucun arc.',
    },
    {
      sched: 'e1(X) ; l2(X)',
      q: 'Quel arc ajoute la séquence `e1(X) ; l2(X)` au graphe de précédence ?',
      ans: 'T1 → T2 (conflit E-L)',
      wrong: ['T2 → T1', 'Aucun arc', 'Cycle T1 ↔ T2'],
      exp: 'T1 écrit X avant que T2 ne lise X : conflit écriture-lecture ⇒ T1 → T2.',
    },
    {
      sched: 'l2(X) ; e1(X)',
      q: 'Quel arc ajoute la séquence `l2(X) ; e1(X)` au graphe de précédence ?',
      ans: 'T2 → T1 (conflit L-E)',
      wrong: ['T1 → T2', 'Aucun arc', 'Cycle T1 ↔ T2'],
      exp: 'T2 lit X avant que T1 n’écrive X : conflit lecture-écriture ⇒ T2 → T1.',
    },
    {
      sched: 'e1(X) ; e2(Y)',
      q: 'Quel arc ajoute la séquence `e1(X) ; e2(Y)` (deux objets distincts) ?',
      ans: 'Aucun arc (objets différents)',
      wrong: ['T1 → T2 (conflit E-E)', 'T2 → T1', 'Cycle T1 ↔ T2'],
      exp: 'Un conflit n’existe que si les deux opérations portent sur le MÊME objet.',
    },
    {
      sched: 'e1(X) ; l2(X) ; e2(Y) ; l1(Y)',
      q: 'L’ordonnancement `e1(X) ; l2(X) ; e2(Y) ; l1(Y)` est-il conflit-sérialisable ?',
      ans: 'Non : cycle T1 → T2 (sur X) et T2 → T1 (sur Y)',
      wrong: [
        'Oui, équivalent à T1 puis T2',
        'Oui, équivalent à T2 puis T1',
        'Oui, car X et Y sont différents',
      ],
      exp: 'Sur X : e1(X) avant l2(X) ⇒ T1 → T2. Sur Y : e2(Y) avant l1(Y) ⇒ T2 → T1. Présence d’un cycle ⇒ non sérialisable !',
    },
    {
      sched: 'l1(X) ; e2(X) ; l1(Y) ; e2(Y)',
      q: 'L’ordonnancement `l1(X) ; e2(X) ; l1(Y) ; e2(Y)` est-il conflit-sérialisable ?',
      ans: 'Oui : équivalent à l’ordre série T1 puis T2',
      wrong: [
        'Non : il contient un cycle T1 ↔ T2',
        'Oui : équivalent à T2 puis T1',
        'Non : deux écritures de T2 créent un deadlock',
      ],
      exp: 'Sur X : T1 → T2. Sur Y : T1 → T2. Aucun cycle ⇒ conflit-sérialisable dans l’ordre T1 → T2.',
    },
  ];
  const s = pick(scenarios);
  const { options, correctIndex } = makeOptions(s.ans, s.wrong);
  return {
    id: `bd3-proc-tx-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'b6',
    difficulty: 'facile',
    question: s.q,
    options,
    correctIndex,
    explanation: s.exp,
    isProcedural: true,
  };
}

export function generateBd3ProceduralQuestion(moduleFilter: Bd3ModuleId | 'all' = 'all'): Bd3QuizQuestion {
  if (moduleFilter === 'b2') return genQuickClosure();
  if (moduleFilter === 'b3') return genQuickNormAndHeath();
  if (moduleFilter === 'b4') return genQuickSelectivity();
  if (moduleFilter === 'b5') return genQuickBPlusRouting();
  if (moduleFilter === 'b6') return genQuickTransaction();

  const gens = [
    genQuickClosure,
    genQuickNormAndHeath,
    genQuickSelectivity,
    genQuickBPlusRouting,
    genQuickTransaction,
  ];
  return pick(gens)();
}

export function generateBd3ProceduralBatch(
  count: number,
  moduleFilter: Bd3ModuleId | 'all' = 'all'
): Bd3QuizQuestion[] {
  const out: Bd3QuizQuestion[] = [];
  const seen = new Set<string>();
  let tries = 0;
  while (out.length < count && tries < count * 8) {
    tries++;
    const q = generateBd3ProceduralQuestion(moduleFilter);
    const key = `${q.question}|${q.code ?? ''}`;
    if (!seen.has(key)) {
      seen.add(key);
      out.push(q);
    }
  }
  return out;
}
