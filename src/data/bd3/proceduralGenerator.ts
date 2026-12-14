import { Bd3ModuleId, Bd3QuizQuestion } from '../../types';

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
  const uniq = Array.from(new Set([correct, ...distractors.filter((d) => d !== correct)])).slice(0, 4);
  const shuffled = shuffle(uniq);
  return { options: shuffled, correctIndex: shuffled.indexOf(correct) };
}

let seq = 1;
const uid = (p: string) => `${p}-${Date.now()}-${seq++}`;

/* ============ B2 : FERMETURE X+ & CLÉ SUR SCHÉMA ALÉATOIRE ============ */
function genClosureAndKey(): Bd3QuizQuestion {
  const variants = [
    {
      schema: 'R(A, B, C, D, E, F)',
      df: '{ A → B ; B, C → D ; D → E ; E → F }',
      target: '{A, C}',
      closure: '{A, B, C, D, E, F}',
      d1: '{A, B, C, D}',
      d2: '{A, B, C, D, E}',
      d3: '{A, C, D, E}',
      expl: 'A → B donne {A,B,C} ; B,C → D donne {A,B,C,D} ; D → E puis E → F donnent tous les 6 attributs ! {A, C} est d’ailleurs l’unique clé de R.',
    },
    {
      schema: 'R(A, B, C, D, E, F)',
      df: '{ A, B → C ; C → D ; D, E → F ; B → E }',
      target: '{A, B}',
      closure: '{A, B, C, D, E, F}',
      d1: '{A, B, C, D, E}',
      d2: '{A, B, C, E}',
      d3: '{A, B, C, D}',
      expl: 'A,B → C → D, B → E, puis D,E → F : on obtient tous les 6 attributs !',
    },
    {
      schema: 'R(A, B, C, D, E, F)',
      df: '{ A → C ; C → E ; B, D → F ; E → B }',
      target: '{A}',
      closure: '{A, B, C, E}',
      d1: '{A, C, E}',
      d2: '{A, B, C, D, E, F}',
      d3: '{A, B, C, E, F}',
      expl: 'A → C → E → B. Comme D manque, la DF B,D → F ne se déclenche PAS ! Donc {A}+ = {A, B, C, E}.',
    },
    {
      schema: 'R(A, B, C, D, E, F)',
      df: '{ B → C ; C, D → E ; A → D ; E → F }',
      target: '{A, B}',
      closure: '{A, B, C, D, E, F}',
      d1: '{A, B, C, D}',
      d2: '{A, B, C, D, E}',
      d3: '{A, B, D, E, F}',
      expl: 'A → D, B → C, puis C,D → E et E → F : on atteint tous les attributs.',
    },
    {
      schema: 'R(A, B, C, D, E, F)',
      df: '{ A, C → D ; D → F ; B → E ; C, E → A }',
      target: '{B, C}',
      closure: '{A, B, C, D, E, F}',
      d1: '{B, C, E}',
      d2: '{A, B, C, E}',
      d3: '{A, B, C, D, E}',
      expl: 'B → E, puis C,E → A, puis A,C → D, puis D → F : {B, C} est une clé de R !',
    },
  ];
  const v = pick(variants);
  const { options, correctIndex } = buildOptions(v.closure, [v.d1, v.d2, v.d3]);
  return {
    id: uid('bproc-b2-clos'),
    moduleId: 'b2',
    difficulty: 'moyen',
    isProcedural: true,
    question: `Soit ${v.schema} muni de DF = ${v.df}. Quelle est la fermeture exacte ${v.target}+ ?`,
    latex: `${v.target}^+ = \\;?`,
    options,
    correctIndex,
    explanation: v.expl,
  };
}

/* ============ B3 : DIAGNOSTIC HEATH (SPI / SPDF) ============ */
function genHeathCheck(): Bd3QuizQuestion {
  const cases = [
    {
      desc: 'R(A, B, C, D) avec DF = { A → B ; B → C ; C → D }, décomposée en R1(A, B, C) et R2(C, D).',
      correct: 'SPI et SPDF (C → D rend Heath vrai sur R1 ∩ R2 = {C})',
      d1: 'NON SPI et SPDF',
      d2: 'SPI et NON SPDF',
      d3: 'NON SPI et NON SPDF',
      expl: 'R1 ∩ R2 = {C} et C → D donc C est clé de R2 (SPI OK !). Toutes les DF A→B, B→C (dans R1) et C→D (dans R2) sont préservées (SPDF OK !).',
    },
    {
      desc: 'R(A, B, C, D) avec DF = { A, B → C ; C → A ; C → D }, décomposée en R1(A, C, D) et R2(B, C).',
      correct: 'SPI et NON SPDF (C est clé de R1, mais A, B → C est perdue !)',
      d1: 'SPI et SPDF',
      d2: 'NON SPI et SPDF',
      d3: 'NON SPI et NON SPDF',
      expl: 'R1 ∩ R2 = {C} et C+ = {C, A, D} = R1 ⇒ SPI. Mais DF1 = {C→A, C→D} et DF2 = ∅ ne génèrent plus A,B → C ⇒ NON SPDF.',
    },
    {
      desc: 'R(A, B, C, D) avec DF = { A → C ; B → D }, décomposée en R1(A, C) et R2(B, D).',
      correct: 'NON SPI et SPDF (intersection vide ⇒ produit cartésien !)',
      d1: 'SPI et SPDF',
      d2: 'SPI et NON SPDF',
      d3: 'NON SPI et NON SPDF',
      expl: 'Les 2 DF sont dans R1 et R2 (SPDF), mais R1 ∩ R2 = ∅ ⇒ NON SPI (il manque R3(A, B)).',
    },
    {
      desc: 'R(A, B, C, D) avec DF = { A → B ; B → D }, décomposée en R1(A, D) et R2(B, C, D).',
      correct: 'NON SPI et NON SPDF (D n’est clé ni de R1 ni de R2, et A→B est perdue)',
      d1: 'SPI et SPDF',
      d2: 'SPI et NON SPDF',
      d3: 'NON SPI et SPDF',
      expl: 'R1 ∩ R2 = {D} ne détermine ni A ni B,C (NON SPI) et la DF A → B ne figure dans aucune table (NON SPDF).',
    },
  ];
  const c = pick(cases);
  const { options, correctIndex } = buildOptions(c.correct, [c.d1, c.d2, c.d3]);
  return {
    id: uid('bproc-b3-heath'),
    moduleId: 'b3',
    difficulty: 'examen',
    isProcedural: true,
    question: `On considère ${c.desc} Quelle est la qualité de cette décomposition ?`,
    options,
    correctIndex,
    explanation: c.expl,
  };
}

/* ============ B4 : SELECTIVITE & VOLUME EN OCTETS ============ */
function genSelectivityAndVolume(): Bd3QuizQuestion {
  const mode = randInt(0, 1);
  if (mode === 0) {
    // Selectivity AND / OR
    const nd1 = pick([4, 5, 10, 20]);
    const nd2 = pick([2, 4, 5, 10]);
    const isOr = Math.random() < 0.5;
    const s1 = 1 / nd1;
    const s2 = 1 / nd2;
    const val = isOr ? s1 + s2 - s1 * s2 : s1 * s2;
    const pct = (v: number) => `${+(v * 100).toFixed(2)} %`;

    const correct = pct(val);
    const d1 = pct(isOr ? s1 * s2 : s1 + s2 - s1 * s2);
    const d2 = pct(s1 + s2);
    const d3 = pct(Math.min(1, (s1 + s2) / 2));
    const d4 = pct(Math.max(s1, s2));
    const d5 = pct(Math.min(1, val + 0.05));
    const { options, correctIndex } = buildOptions(correct, [d1, d2, d3, d4, d5]);

    return {
      id: uid('bproc-b4-sel'),
      moduleId: 'b4',
      difficulty: 'moyen',
      isProcedural: true,
      question: `Dans une relation où nd(A) = ${nd1} et nd(B) = ${nd2} (distribution uniforme, attributs indépendants), quelle est la sélectivité Sσ de « A = v1 ${isOr ? 'OR' : 'AND'} B = v2 » ?`,
      latex: `S(A=v_1)=\\frac{1}{${nd1}},\\quad S(B=v_2)=\\frac{1}{${nd2}} \\implies S(A=v_1 \\;${isOr ? '\\lor' : '\\land'}\\; B=v_2) = \\;?`,
      options,
      correctIndex,
      explanation: isOr
        ? `Disjonction (OR) : S1 + S2 − S1·S2 = 1/${nd1} + 1/${nd2} − 1/${nd1 * nd2} = ${correct}.`
        : `Conjonction (AND) : S1 × S2 = (1/${nd1}) × (1/${nd2}) = 1/${nd1 * nd2} = ${correct}.`,
      explanationLatex: isOr
        ? `\\frac{1}{${nd1}} + \\frac{1}{${nd2}} - \\frac{1}{${nd1 * nd2}} = ${+(val * 100).toFixed(2)}\\%`
        : `\\frac{1}{${nd1}} \\times \\frac{1}{${nd2}} = \\frac{1}{${nd1 * nd2}} = ${+(val * 100).toFixed(2)}\\%`,
    };
  } else {
    // Cardinality & Byte volume of SELECT * WHERE A = v
    const T = pick([10000, 20000, 50000, 100000, 200000]);
    const nd = pick([5, 10, 20, 25, 50]);
    const tupleBytes = pick([12, 16, 20, 24, 30]);
    const card = T / nd;
    const bytes = card * tupleBytes;

    const correct = `${card.toLocaleString('fr-FR')} tuples · ${bytes.toLocaleString('fr-FR')} octets`;
    const d1 = `${T.toLocaleString('fr-FR')} tuples · ${(T * tupleBytes).toLocaleString('fr-FR')} octets`;
    const d2 = `${card.toLocaleString('fr-FR')} tuples · ${(card * 4).toLocaleString('fr-FR')} octets`;
    const d3 = `${(T / (nd * 2)).toLocaleString('fr-FR')} tuples · ${((T / (nd * 2)) * tupleBytes).toLocaleString('fr-FR')} octets`;
    const d4 = `${(card * 2).toLocaleString('fr-FR')} tuples · ${(bytes * 2).toLocaleString('fr-FR')} octets`;
    const { options, correctIndex } = buildOptions(correct, [d1, d2, d3, d4]);

    return {
      id: uid('bproc-b4-vol'),
      moduleId: 'b4',
      difficulty: 'facile',
      isProcedural: true,
      question: `Une relation R contient ${T.toLocaleString('fr-FR')} tuples de ${tupleBytes} octets chacun, et nd(A) = ${nd} (uniforme). Quelles sont la cardinalité et la taille en octets de SELECT * FROM R WHERE A = v ?`,
      latex: `|R| = ${T},\\quad \\text{taille tuple} = ${tupleBytes}\\text{ o},\\quad nd(A) = ${nd}`,
      options,
      correctIndex,
      explanation: `Sélectivité Sσ = 1/${nd} ⇒ cardinalité = ${T} / ${nd} = ${card.toLocaleString('fr-FR')} tuples. Comme on fait SELECT *, chaque tuple pèse ${tupleBytes} octets ⇒ ${bytes.toLocaleString('fr-FR')} octets.`,
    };
  }
}

/* ============ B5 : ARBRE B+ (CAPACITÉ BLOC & MIN/MAX CLÉS) ============ */
function genBPlusMath(): Bd3QuizQuestion {
  const mode = randInt(0, 1);
  if (mode === 0) {
    // Block size calculation: k*n + p*(n+1) <= B
    const B = pick([2048, 4096, 8192, 16384]);
    const k = pick([4, 8, 12]);
    const p = pick([4, 8]);
    const n = Math.floor((B - p) / (k + p));
    const wrongNoPlusOne = Math.floor(B / (k + p));
    const correct = `n = ${n} clés (et ${n + 1} pointeurs)`;
    const { options, correctIndex } = buildOptions(correct, [
      `n = ${wrongNoPlusOne === n ? n + 1 : wrongNoPlusOne} clés (et ${(wrongNoPlusOne === n ? n + 1 : wrongNoPlusOne) + 1} pointeurs)`,
      `n = ${Math.floor(B / k)} clés`,
      `n = ${n - 1} clés (et ${n} pointeurs)`,
      `n = ${n + 2} clés (et ${n + 3} pointeurs)`,
    ]);
    return {
      id: uid('bproc-b5-blk'),
      moduleId: 'b5',
      difficulty: 'moyen',
      isProcedural: true,
      question: `Un bloc disque B+ fait ${B} octets. Chaque clé occupe ${k} octets et chaque pointeur ${p} octets. Quel est le nombre maximal n de clés que peut contenir un bloc ?`,
      latex: `${k}n + ${p}(n + 1) \\le ${B} \\implies n = \\;?`,
      options,
      correctIndex,
      explanation: `${k}n + ${p}(n+1) ≤ ${B} ⇔ ${k + p}n ≤ ${B - p} ⇔ n ≤ ⌊${B - p} / ${k + p}⌋ = ${n} clés (attention au pointeur supplémentaire +${p} octets !).`,
      explanationLatex: `n = \\left\\lfloor \\frac{${B} - ${p}}{${k} + ${p}} \\right\\rfloor = \\left\\lfloor \\frac{${B - p}}{${k + p}} \\right\\rfloor = ${n}`,
    };
  } else {
    // Max & Min keys for 3-level B+ tree (root + internal + leaves) with order n
    const n = pick([3, 4, 5, 6, 7]);
    const maxKeys = (n + 1) * (n + 1) * n;
    const minInternPtrs = Math.ceil((n + 1) / 2);
    const minLeafKeys = Math.floor((n + 1) / 2);
    const minKeys = 2 * minInternPtrs * minLeafKeys;

    const correct = `Max = ${maxKeys} clés  |  Min = ${minKeys} clés`;
    const d1 = `Max = ${(n + 1) * n} clés  |  Min = ${2 * minLeafKeys} clés`;
    const d2 = `Max = ${n * n * n} clés  |  Min = ${2 * minLeafKeys * minLeafKeys} clés`;
    const d3 = `Max = ${(n + 1) * (n + 1) * (n + 1)} clés  |  Min = ${minInternPtrs * minInternPtrs * minLeafKeys} clés`;
    const d4 = `Max = ${maxKeys} clés  |  Min = ${minKeys + 4} clés`;
    const { options, correctIndex } = buildOptions(correct, [d1, d2, d3, d4]);

    return {
      id: uid('bproc-b5-cap'),
      moduleId: 'b5',
      difficulty: 'examen',
      isProcedural: true,
      question: `Un arbre B+ a 3 niveaux (racine + 1 niveau intermédiaire + feuilles) avec au max n = ${n} clés par bloc. Combien de clés au MAX et au MIN peut-il indexer ?`,
      latex: `n = ${n},\\quad 3 \\text{ niveaux (racine } \\to \\text{ internes } \\to \\text{ feuilles)}`,
      options,
      correctIndex,
      explanation: `Max : (${n}+1) internes × (${n}+1) feuilles × ${n} clés = ${maxKeys}. Min : 2 internes × ⌈(${n}+1)/2⌉=${minInternPtrs} feuilles × ⌊(${n}+1)/2⌋=${minLeafKeys} clés = 2 × ${minInternPtrs} × ${minLeafKeys} = ${minKeys}.`,
      explanationLatex: `\\max = ${n + 1}\\times ${n + 1}\\times ${n} = ${maxKeys} \\qquad;\\qquad \\min = 2 \\times ${minInternPtrs} \\times ${minLeafKeys} = ${minKeys}`,
    };
  }
}

/* ============ B6 : CONFLIT-SÉRIALISABILITÉ ALÉATOIRE ============ */
function genTransactionSchedule(): Bd3QuizQuestion {
  const cases = [
    {
      sched: 'l1(x) ; l2(x) ; e2(x) ; l1(y) ; e1(y)',
      correct: 'Conflit-sérialisable — équivalent à T1 ; T2 (unique conflit l1(x) → e2(x))',
      d1: 'Non conflit-sérialisable (cycle T1 ↔ T2)',
      d2: 'Conflit-sérialisable — équivalent à T2 ; T1',
      d3: 'Conflit-sérialisable — équivalent à T1 ; T2 ET T2 ; T1',
      expl: 'l1(x) et l2(x) sont 2 lectures (pas de conflit). Seul l1(x) → e2(x) crée T1 → T2 (y n’est touché que par T1) ⇒ acyclique, équivalent à T1 ; T2 !',
    },
    {
      sched: 'l1(x) ; e2(x) ; l2(y) ; e1(y)',
      correct: 'Non conflit-sérialisable (cycle T1 → T2 sur x et T2 → T1 sur y)',
      d1: 'Conflit-sérialisable — équivalent à T1 ; T2',
      d2: 'Conflit-sérialisable — équivalent à T2 ; T1',
      d3: 'Ordonnancement déjà séquentiel',
      expl: 'Sur x : l1(x) précède e2(x) ⇒ T1 → T2. Sur y : l2(y) précède e1(y) ⇒ T2 → T1. Cycle T1 ↔ T2 !',
    },
    {
      sched: 'l2(x) ; e2(x) ; l3(y) ; l1(x) ; e1(y) ; e3(z)',
      correct: 'Conflit-sérialisable — équivalent à T2 ; T3 ; T1 (ou T3 ; T2 ; T1)',
      d1: 'Non conflit-sérialisable (cycle T2 ↔ T1)',
      d2: 'Conflit-sérialisable — équivalent à T1 ; T2 ; T3',
      d3: 'Non conflit-sérialisable (cycle T1 ↔ T3)',
      expl: 'Conflits : e2(x) → l1(x) donne T2 → T1 ; l3(y) → e1(y) donne T3 → T1. Aucune arête entre T2 et T3 ⇒ acyclique (T2;T3;T1 ou T3;T2;T1) !',
    },
    {
      sched: 'e1(x) ; l2(x) ; e2(y) ; l3(y) ; e3(z) ; l1(z)',
      correct: 'Non conflit-sérialisable (cycle T1 → T2 → T3 → T1 !)',
      d1: 'Conflit-sérialisable — équivalent à T1 ; T2 ; T3',
      d2: 'Conflit-sérialisable — équivalent à T3 ; T2 ; T1',
      d3: 'Conflit-sérialisable — équivalent à T2 ; T3 ; T1',
      expl: 'x donne T1 → T2, y donne T2 → T3, et z (e3(z) → l1(z)) ferme le cycle T3 → T1 !',
    },
  ];
  const c = pick(cases);
  const { options, correctIndex } = buildOptions(c.correct, [c.d1, c.d2, c.d3]);
  return {
    id: uid('bproc-b6-ser'),
    moduleId: 'b6',
    difficulty: 'moyen',
    isProcedural: true,
    question: 'En construisant le graphe de dépendances, que conclut-on sur cet ordonnancement ?',
    code: c.sched,
    options,
    correctIndex,
    explanation: c.expl,
  };
}

const GENERATORS: Record<Bd3ModuleId, (() => Bd3QuizQuestion)[]> = {
  b1: [genSelectivityAndVolume],
  b2: [genClosureAndKey],
  b3: [genHeathCheck],
  b4: [genSelectivityAndVolume],
  b5: [genBPlusMath],
  b6: [genTransactionSchedule],
};

export function generateBd3ProceduralQuestion(filter: Bd3ModuleId | 'all' = 'all'): Bd3QuizQuestion {
  const pool: Bd3ModuleId[] = ['b2', 'b3', 'b4', 'b5', 'b6'];
  const modId: Bd3ModuleId = filter === 'all' ? pick(pool) : filter;
  return pick(GENERATORS[modId])();
}

export function generateBd3ProceduralBatch(count: number, filter: Bd3ModuleId | 'all' = 'all'): Bd3QuizQuestion[] {
  const out: Bd3QuizQuestion[] = [];
  for (let i = 0; i < count; i++) out.push(generateBd3ProceduralQuestion(filter));
  return out;
}
