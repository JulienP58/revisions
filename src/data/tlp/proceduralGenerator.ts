import { TlpModuleId, TlpQuizQuestion } from '../../types';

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

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function lcm(a: number, b: number): number {
  return (a * b) / gcd(a, b);
}

let seq = 1;
const uid = (prefix: string) => `${prefix}-${Date.now()}-${seq++}`;

/* ============ T1 : TREILLIS DE DIVISIBILITÉ (inf = pgcd, sup = ppcm) ============ */
function genDivisibilityLattice(): TlpQuizQuestion {
  const pool = [
    { n: 24, pairs: [[4, 6], [6, 8], [8, 12], [4, 12], [3, 8]] },
    { n: 36, pairs: [[4, 6], [6, 9], [9, 12], [4, 18], [12, 18]] },
    { n: 60, pairs: [[4, 6], [6, 10], [10, 12], [12, 15], [15, 20]] },
  ];
  const chosen = pick(pool);
  const [x, y] = pick(chosen.pairs);
  const g = gcd(x, y);
  const l = lcm(x, y);
  const correct = `inf{${x}, ${y}} = ${g}  et  sup{${x}, ${y}} = ${l}`;
  const d1 = `inf{${x}, ${y}} = ${l}  et  sup{${x}, ${y}} = ${g}`;
  const d2 = `inf{${x}, ${y}} = ${Math.min(x, y)}  et  sup{${x}, ${y}} = ${Math.max(x, y)}`;
  const d3 = `inf{${x}, ${y}} = 1  et  sup{${x}, ${y}} = ${chosen.n}`;
  const d4 = `inf{${x}, ${y}} = ${g}  et  sup{${x}, ${y}} = ${chosen.n}`;
  const d5 = `inf{${x}, ${y}} = 2  et  sup{${x}, ${y}} = ${chosen.n}`;
  const d6 = `inf{${x}, ${y}} = 1  et  sup{${x}, ${y}} = ${x * y}`;
  const { options, correctIndex } = buildOptions(correct, [d1, d2, d3, d4, d5, d6]);

  return {
    id: uid('tproc-t1-lat'),
    moduleId: 't1',
    difficulty: 'moyen',
    isProcedural: true,
    question: `On munit l’ensemble D(${chosen.n}) des diviseurs positifs de ${chosen.n} de la relation d’ordre « divise » (a | b). Que valent inf{${x}, ${y}} et sup{${x}, ${y}} ?`,
    latex: `(D(${chosen.n}),\\; \\mid) \\qquad \\text{calculer } \\inf\\{${x}, ${y}\\} \\text{ et } \\sup\\{${x}, ${y}\\}`,
    options,
    correctIndex,
    explanation: `Pour la divisibilité, les minorants communs de ${x} et ${y} sont leurs diviseurs communs (le plus grand est pgcd(${x}, ${y}) = ${g}), et les majorants communs sont leurs multiples communs (le plus petit est ppcm(${x}, ${y}) = ${l}).`,
    explanationLatex: `\\inf\\{${x},${y}\\} = \\gcd(${x},${y}) = ${g} \\quad;\\quad \\sup\\{${x},${y}\\} = \\mathrm{lcm}(${x},${y}) = ${l}`,
  };
}

/* ============ T1 : COMPARAISON DE FICHES DE PAYE (R2 lexico vs R4 produit) ============ */
function genPayeOrder(): TlpQuizQuestion {
  const s1 = randInt(1, 4);
  const p1 = randInt(1, 5);
  let s2 = s1 + pick([-1, 0, 1]);
  let p2 = p1 + pick([-2, -1, 1, 2]);
  if (s2 < 1) s2 = 1;
  if (p2 < 0) p2 = 0;
  if (s1 === s2 && p1 === p2) p2 += 1;

  const r2 = s1 < s2 || (s1 === s2 && p1 <= p2);
  const r4 = s1 <= s2 && p1 >= p2;

  const label = (a: boolean, b: boolean) =>
    `${a ? 'VRAI' : 'FAUX'} pour R2 (lexico)  et  ${b ? 'VRAI' : 'FAUX'} pour R4 (S≤S’ et P≥P’)`;

  const correct = label(r2, r4);
  const all = [
    label(true, true),
    label(true, false),
    label(false, true),
    label(false, false),
  ];
  const { options, correctIndex } = buildOptions(correct, all);

  return {
    id: uid('tproc-t1-paye'),
    moduleId: 't1',
    difficulty: 'facile',
    isProcedural: true,
    question: `On reprend les deux ordres de l’Ex 1.3 sur les fiches de paye (S, P). A-t-on (${s1}, ${p1}) en relation avec (${s2}, ${p2}) pour R2 et pour R4 ?`,
    latex: `(${s1}, ${p1}) \\stackrel{?}{\\mathcal{R}_2} (${s2}, ${p2}) \\quad\\text{et}\\quad (${s1}, ${p1}) \\stackrel{?}{\\mathcal{R}_4} (${s2}, ${p2})`,
    options,
    correctIndex,
    explanation: `Pour R2 (S < S’ ou (S = S’ et P ≤ P’)) : ${s1} ${s1 < s2 ? '<' : s1 === s2 ? '=' : '>'} ${s2}${s1 === s2 ? ` et ${p1} ${p1 <= p2 ? '≤' : '>'} ${p2}` : ''} ⇒ ${r2 ? 'VRAI' : 'FAUX'}. Pour R4 (S ≤ S’ et P ≥ P’) : ${s1} ≤ ${s2} (${s1 <= s2 ? 'vrai' : 'faux'}) et ${p1} ≥ ${p2} (${p1 >= p2 ? 'vrai' : 'faux'}) ⇒ ${r4 ? 'VRAI' : 'FAUX'}.`,
  };
}

/* ============ T2 : KLEENE F^n(∅) EN 1D (type Ex 2.1) ============ */
function genKleene1D(): TlpQuizQuestion {
  const k = pick([2, 3, 4, 5]);
  const n = randInt(2, 4);
  const symmetric = Math.random() < 0.5;
  const maxExp = n - 1;
  const maxVal = Math.pow(k, maxExp);
  const card = symmetric ? 2 * n : n;

  const vals: number[] = [];
  for (let i = 0; i <= maxExp; i++) {
    const v = Math.pow(k, i);
    if (symmetric) vals.unshift(-v);
    vals.push(v);
  }
  const setStr = `{${vals.join(', ')}}`;

  // Distractors: off-by-one (0..n), missing base (1..n), singletons
  const wrongExpVals: number[] = [];
  for (let i = 0; i <= n; i++) {
    const v = Math.pow(k, i);
    if (symmetric) wrongExpVals.unshift(-v);
    wrongExpVals.push(v);
  }
  const wrongShiftVals: number[] = [];
  for (let i = 1; i <= n; i++) {
    const v = Math.pow(k, i);
    if (symmetric) wrongShiftVals.unshift(-v);
    wrongShiftVals.push(v);
  }
  const onlyTop = symmetric ? `{-${maxVal}, ${maxVal}}` : `{${maxVal}}`;

  const { options, correctIndex } = buildOptions(setStr, [
    `{${wrongExpVals.join(', ')}}`,
    `{${wrongShiftVals.join(', ')}}`,
    onlyTop,
  ]);

  const baseDesc = symmetric ? `-1, 1 ∈ E` : `1 ∈ E`;
  const fTex = symmetric
    ? `F(X) = \\{-1, 1\\} \\cup \\{${k}x \\mid x \\in X\\}`
    : `F(X) = \\{1\\} \\cup \\{${k}x \\mid x \\in X\\}`;

  return {
    id: uid('tproc-t2-k1'),
    moduleId: 't2',
    difficulty: 'facile',
    isProcedural: true,
    question: `Soit E défini inductivement par (Base) ${baseDesc} et (Ind) x ∈ E ⇒ ${k}·x ∈ E. Que vaut exactement F^${n}(∅) ?`,
    latex: `${fTex} \\qquad \\text{Calculer } F^{${n}}(\\emptyset)`,
    options,
    correctIndex,
    explanation: `On démarre à F⁰(∅) = ∅, donc F¹(∅) = ${symmetric ? '{-1, 1}' : '{1}'} (exposant 0), puis à chaque étape on ajoute les puissances jusqu’à ${k}^{n-1} = ${k}^${maxExp} = ${maxVal} (total : ${card} éléments).`,
    explanationLatex: `F^{${n}}(\\emptyset) = \\{${symmetric ? '\\pm ' : ''}${k}^i \\mid 0 \\le i \\le ${maxExp}\\} = ${setStr.replace('{', '\\{').replace('}', '\\}')}`,
  };
}

/* ============ T2 : KLEENE GRILLE 2D (type Ex 2.2) ============ */
function genKleene2D(): TlpQuizQuestion {
  const p = pick([2, 3, 4]);
  const q = pick([3, 5, 7].filter((v) => v !== p));
  const i = randInt(1, 3);
  const j = randInt(1, 3);
  const x = p * i;
  const y = q * j;
  const minN = i + j + 1;

  const correct = `n = ${minN}`;
  const { options, correctIndex } = buildOptions(correct, [
    `n = ${i + j}`,
    `n = ${minN + 1}`,
    `n = ${Math.max(i, j) + 1}`,
    `n = ${minN + 2}`,
    `n = ${minN + 3}`,
  ]);

  return {
    id: uid('tproc-t2-k2'),
    moduleId: 't2',
    difficulty: 'moyen',
    isProcedural: true,
    question: `Soit E défini par (0,0) ∈ E, (x,y) ⇒ (x+${p}, y) et (x,y) ⇒ (x, y+${q}). Quel est le PLUS PETIT entier n tel que (${x}, ${y}) ∈ F^n(∅) ?`,
    latex: `F^n(\\emptyset) = \\{(${p}i,\\, ${q}j) \\mid 0 \\le i + j \\le n - 1\\} \\qquad (${x}, ${y}) \\in F^n(\\emptyset)\\,?`,
    options,
    correctIndex,
    explanation: `On décompose (${x}, ${y}) = (${p}×${i}, ${q}×${j}), donc i = ${i} et j = ${j}. Comme il faut i + j ≤ n − 1, le plus petit n est i + j + 1 = ${i} + ${j} + 1 = ${minN} (1 étape de base pour (0,0) + ${i} pas en x + ${j} pas en y).`,
    explanationLatex: `i = \\frac{${x}}{${p}} = ${i},\\; j = \\frac{${y}}{${q}} = ${j} \\implies n_{\\min} = i + j + 1 = ${minN}`,
  };
}

/* ============ T3 : SUBSTITUTION SIMULTANÉE (piège Ex 3.1) ============ */
function genSimultaneousSub(): TlpQuizQuestion {
  const c1 = pick(['a', 'e', '0']);
  const c2 = pick(['b', 'c', '1']);
  const fn1 = pick(['f', 'h']);
  const fn2 = pick(['g', 'k']);

  const variant = randInt(0, 1);
  if (variant === 0) {
    // σ = [x ↦ fn2(c1, y), y ↦ c2] on fn1(fn1(c1, y), fn2(x, c2))
    const term = `${fn1}(${fn1}(${c1}, y), ${fn2}(x, ${c2}))`;
    const correct = `${fn1}(${fn1}(${c1}, ${c2}), ${fn2}(${fn2}(${c1}, y), ${c2}))`;
    const d1 = `${fn1}(${fn1}(${c1}, ${c2}), ${fn2}(${fn2}(${c1}, ${c2}), ${c2}))`; // sequential trap!
    const d2 = `${fn1}(${fn1}(${c1}, y), ${fn2}(${fn2}(${c1}, ${c2}), ${c2}))`;
    const d3 = `${fn1}(${fn1}(${c1}, ${c2}), ${fn2}(x, ${c2}))`;
    const { options, correctIndex } = buildOptions(correct, [d1, d2, d3]);
    return {
      id: uid('tproc-t3-sub'),
      moduleId: 't3',
      difficulty: 'moyen',
      isProcedural: true,
      question: `Soit la substitution σ = [x ↦ ${fn2}(${c1}, y), y ↦ ${c2}]. Que vaut σ̂(${term}) ?`,
      latex: `\\sigma = [x \\mapsto ${fn2}(${c1}, y),\\; y \\mapsto ${c2}] \\qquad \\hat{\\sigma}(${term}) = \\;?`,
      options,
      correctIndex,
      explanation: `Une substitution s’applique SIMULTANÉMENT : le y initial est remplacé par ${c2}, et x est remplacé par ${fn2}(${c1}, y) SANS réappliquer σ au y frais qui apparaît dans ${fn2}(${c1}, y) !`,
    };
  } else {
    // Composition (τ ∘ σ)(y)
    const sigmaStr = `[x ↦ z, y ↦ ${fn1}(z)]`;
    const tauStr = `[x ↦ ${fn2}(${c1}), y ↦ ${c2}, z ↦ ${fn2}(${c2})]`;
    const correct = `${fn1}(${fn2}(${c2}))`;
    const d1 = `${c2}`;
    const d2 = `${fn1}(z)`;
    const d3 = `${fn2}(${fn1}(${c2}))`;
    const { options, correctIndex } = buildOptions(correct, [d1, d2, d3]);
    return {
      id: uid('tproc-t3-comp'),
      moduleId: 't3',
      difficulty: 'moyen',
      isProcedural: true,
      question: `Soient σ = ${sigmaStr} et τ = ${tauStr}. Que vaut la composée (τ ∘ σ)(y) ?`,
      latex: `(\\tau \\circ \\sigma)(y) = \\hat{\\tau}(\\sigma(y)) = \\;?`,
      options,
      correctIndex,
      explanation: `On applique d’abord σ à y : σ(y) = ${fn1}(z). Puis on applique τ̂ à ${fn1}(z) : τ̂(${fn1}(z)) = ${fn1}(τ(z)) = ${fn1}(${fn2}(${c2})) (et NON σ̂(τ(y)) !).`,
      explanationLatex: `(\\tau\\circ\\sigma)(y) = \\hat{\\tau}(${fn1}(z)) = ${fn1}(${fn2}(${c2}))`,
    };
  }
}

/* ============ T3 : UNIFICATION ALÉATOIRE (MGU / CLASH / OCCURS-CHECK) ============ */
function genUnificationProblem(): TlpQuizQuestion {
  const c = pick(['a', 'b', 'c']);
  const cOther = c === 'a' ? 'b' : 'a';
  const g = pick(['g', 'h']);
  const k = g === 'g' ? 'k' : 'm';
  const kind = randInt(0, 2);

  if (kind === 0) {
    // Solvable MGU: f(g(k(c)), y) ?= f(y, g(x))
    const eq = `f(${g}(${k}(${c})), y) ?= f(y, ${g}(x))`;
    const correct = `Unifiable : MGU = [y ↦ ${g}(${k}(${c})), x ↦ ${k}(${c})]`;
    const d1 = `Unifiable : MGU = [y ↦ ${g}(x), x ↦ ${k}(${c})]`;
    const d2 = `Non unifiable : échec d’occurs-check`;
    const d3 = `Non unifiable : clash de symboles (${g} ≠ ${k})`;
    const { options, correctIndex } = buildOptions(correct, [d1, d2, d3]);
    return {
      id: uid('tproc-t3-unif-ok'),
      moduleId: 't3',
      difficulty: 'moyen',
      isProcedural: true,
      question: `Applique l’algorithme d’unification au problème { ${eq} } (variables x, y ; constante ${c}). Quel est le résultat ?`,
      latex: `\\{\\, f(${g}(${k}(${c})),\\, y) \\stackrel{?}{=} f(y,\\, ${g}(x)) \\,\\}`,
      options,
      correctIndex,
      explanation: `Décomposition → {${g}(${k}(${c})) ?= y ; y ?= ${g}(x)} ⇝ orient + élim y → {y ?= ${g}(${k}(${c})) ; ${g}(${k}(${c})) ?= ${g}(x)} ⇝ décomp + orient → {y ?= ${g}(${k}(${c})) ; x ?= ${k}(${c})}.`,
    };
  } else if (kind === 1) {
    // Hidden occurs-check: f(x, y) ?= f(g(y), x)
    const eq = `f(x, ${g}(${c}), y) ?= f(${g}(y), ${g}(${c}), x)`;
    const correct = `Non unifiable : occurs-check (x ?= ${g}(x) ou y ?= ${g}(y))`;
    const d1 = `Unifiable : MGU = [x ↦ ${g}(y), y ↦ x]`;
    const d2 = `Non unifiable : clash de constantes`;
    const d3 = `Unifiable : MGU = [x ↦ ${g}(${c}), y ↦ ${c}]`;
    const { options, correctIndex } = buildOptions(correct, [d1, d2, d3]);
    return {
      id: uid('tproc-t3-unif-cyc'),
      moduleId: 't3',
      difficulty: 'examen',
      isProcedural: true,
      question: `Quel est le verdict de l’algorithme d’unification sur { ${eq} } (variables x, y) ?`,
      latex: `\\{\\, f(x,\\, ${g}(${c}),\\, y) \\stackrel{?}{=} f(${g}(y),\\, ${g}(${c}),\\, x) \\,\\}`,
      options,
      correctIndex,
      explanation: `Décomposition + Trivial donnent {x ?= ${g}(y) ; y ?= x}. En éliminant y par x dans la première équation, on obtient x ?= ${g}(x) : x ∈ Var(${g}(x)) et x ≠ ${g}(x) ⇒ ÉCHEC de cyclicité (occurs-check) !`,
    };
  } else {
    // Hidden clash: f(y, g(x), c) ?= f(k(x), y, cOther? no, keep clash via y!)
    const eq = `f(y, ${g}(x), ${c}) ?= f(${k}(${cOther}), y, ${c})`;
    const correct = `Non unifiable : clash de symboles (${g} ≠ ${k})`;
    const d1 = `Unifiable : MGU = [y ↦ ${k}(${cOther}), x ↦ ${cOther}]`;
    const d2 = `Non unifiable : occurs-check sur y`;
    const d3 = `Unifiable : MGU = [y ↦ ${g}(x)]`;
    const { options, correctIndex } = buildOptions(correct, [d1, d2, d3]);
    return {
      id: uid('tproc-t3-unif-clash'),
      moduleId: 't3',
      difficulty: 'moyen',
      isProcedural: true,
      question: `Quel est le verdict de l’algorithme d’unification sur { ${eq} } (variables x, y ; constantes ${c}, ${cOther}) ?`,
      latex: `\\{\\, f(y,\\, ${g}(x),\\, ${c}) \\stackrel{?}{=} f(${k}(${cOther}),\\, y,\\, ${c}) \\,\\}`,
      options,
      correctIndex,
      explanation: `Décomposition + Trivial donnent {y ?= ${k}(${cOther}) ; ${g}(x) ?= y}. En éliminant y, on obtient ${g}(x) ?= ${k}(${cOther}) : les symboles de tête ${g} et ${k} diffèrent ⇒ CLASH !`,
    };
  }
}

/* ============ T4 : FORME NORMALE (système convergent Ex 4.9 ou Tri Bulle Ex 4.6) ============ */
function genRewritingNF(): TlpQuizQuestion {
  const mode = randInt(0, 1);
  if (mode === 0) {
    // Convergent Ex 4.9: ca -> aa, bc -> bb, ba -> aa
    // Rule: any c/b to the left of an 'a' becomes 'a'; any c to the right of a 'b' (with no 'a' to its right) becomes 'b'!
    const len = randInt(4, 6);
    const letters = ['a', 'b', 'c'];
    let word = '';
    for (let i = 0; i < len; i++) word += pick(letters);
    // Ensure at least one reduction occurs
    if (!word.includes('ca') && !word.includes('bc') && !word.includes('ba')) {
      word = 'bc' + word.slice(2);
    }

    // Compute exact normal form by applying rules
    let cur = word;
    let steps = 0;
    while (steps < 40) {
      if (cur.includes('ca')) cur = cur.replace('ca', 'aa');
      else if (cur.includes('ba')) cur = cur.replace('ba', 'aa');
      else if (cur.includes('bc')) cur = cur.replace('bc', 'bb');
      else break;
      steps++;
    }

    const nf = cur;
    const allA = 'a'.repeat(len);
    const allB = 'b'.repeat(len);
    const sorted = word.split('').sort().join('');
    const rev = nf.split('').reverse().join('');
    const fallback = 'a'.repeat(len - 1) + 'b';
    const fallback2 = 'c'.repeat(len);
    const fallback3 = 'b' + 'a'.repeat(len - 1);
    const { options, correctIndex } = buildOptions(nf, [allA, allB, sorted, rev, fallback, fallback2, fallback3]);

    return {
      id: uid('tproc-t4-nf9'),
      moduleId: 't4',
      difficulty: 'moyen',
      isProcedural: true,
      question: `Dans le système convergent E’ = { ca → aa, bc → bb, ba → aa } (Ex 4.9), quelle est l’UNIQUE forme normale du mot « ${word} » ?`,
      latex: `E' = \\{ ca \\to aa,\\; bc \\to bb,\\; ba \\to aa \\} \\qquad \\mathrm{NF}(${word}) = \\;?`,
      options,
      correctIndex,
      explanation: `Dans E’, tout « a » transforme tous les b et c situés à sa gauche en « a » (via ba→aa et ca→aa), et tout « b » transforme les c situés à sa droite en « b » (via bc→bb). En réduisant « ${word} » jusqu’à irréductibilité, on obtient « ${nf} ».`,
      explanationLatex: `${word} \\longrightarrow_{E'}^* ${nf}`,
    };
  } else {
    // Bubble sort Ex 4.6: ba -> ab, ca -> ac, cb -> bc
    const len = randInt(5, 7);
    const letters = ['a', 'b', 'c'];
    let word = '';
    for (let i = 0; i < len; i++) word += pick(letters);
    if (word === word.split('').sort().join('')) {
      word = 'cb' + word.slice(2);
    }
    const nf = word.split('').sort().join('');
    const rev = nf.split('').reverse().join('');
    const na = (word.match(/a/g) || []).length;
    const nb = (word.match(/b/g) || []).length;
    const nc = (word.match(/c/g) || []).length;
    const d1 = rev;
    const d2 = 'a'.repeat(Math.max(1, na)) + 'c'.repeat(nc) + 'b'.repeat(nb);
    const d3 = 'a'.repeat(len);
    const d4 = 'b'.repeat(nb) + 'a'.repeat(na) + 'c'.repeat(nc);
    const d5 = 'c'.repeat(len);
    const d6 = 'b'.repeat(len);
    const { options, correctIndex } = buildOptions(nf, [d1, d2, d3, d4, d5, d6]);

    return {
      id: uid('tproc-t4-nf6'),
      moduleId: 't4',
      difficulty: 'facile',
      isProcedural: true,
      question: `Dans le système de tri bulle E = { ba ↪ ab, ca ↪ ac, cb ↪ bc } (Ex 4.6), quelle est la forme normale unique du mot « ${word} » ?`,
      latex: `\\mathrm{NF}(${word}) = a^i b^j c^k = \\;?`,
      options,
      correctIndex,
      explanation: `Le système trie les lettres par ordre alphabétique sans créer ni détruire aucune lettre : « ${word} » contient ${na} « a », ${nb} « b » et ${nc} « c », donc sa forme normale unique est « ${nf} ».`,
    };
  }
}

/* ============ T4 : MORPHISME DE MONOÏDE COMPATIBLE (Ex 4.2) ============ */
function genMonoidMeasure(): TlpQuizQuestion {
  const cases = [
    {
      rules: 'ab → aa  et  bba → bb',
      rulesTex: 'ab \\hookrightarrow aa,\\quad bba \\hookrightarrow bb',
      correct: 'w(a) = 1, w(b) = 2  (i.e. h(u) = |u| + |u|_b)',
      distractors: [
        'w(a) = 1, w(b) = 1  (échoue sur ab → aa : 2 = 2)',
        'w(a) = 0, w(b) = 1  (échoue sur bba → bb : 2 = 2)',
        'w(a) = 2, w(b) = 1  (échoue sur ab → aa : 3 < 4)',
      ],
      expl: 'Il faut w(a)+w(b) > 2w(a) (donc w(b) > w(a)) ET 2w(b)+w(a) > 2w(b) (donc w(a) > 0). Ainsi w(b) > w(a) ≥ 1, ex. w(a)=1, w(b)=2.',
    },
    {
      rules: 'ca → aa,  bc → bb  et  ba → aa',
      rulesTex: 'ca \\hookrightarrow aa,\\quad bc \\hookrightarrow bb,\\quad ba \\hookrightarrow aa',
      correct: 'w(a) = 0, w(b) = 1, w(c) = 2',
      distractors: [
        'w(a) = 0, w(b) = 1, w(c) = 1',
        'w(a) = 1, w(b) = 1, w(c) = 2',
        'w(a) = 0, w(b) = 2, w(c) = 1',
      ],
      expl: 'ca → aa impose w(c) > w(a) ; bc → bb impose w(c) > w(b) ; ba → aa impose w(b) > w(a). Donc w(c) > w(b) > w(a) ≥ 0 : (0, 1, 2) fonctionne !',
    },
    {
      rules: 'aa → b  et  bb → a',
      rulesTex: 'aa \\hookrightarrow b,\\quad bb \\hookrightarrow a',
      correct: 'w(a) = 1, w(b) = 1  (h(u) = |u|)',
      distractors: [
        'w(a) = 1, w(b) = 2  (échoue sur aa → b : 2 = 2)',
        'w(a) = 2, w(b) = 1  (échoue sur bb → a : 2 = 2)',
        'w(a) = 0, w(b) = 1  (échoue sur aa → b : 0 < 1)',
      ],
      expl: 'Il faut 2w(a) > w(b) ET 2w(b) > w(a). Avec w(a) = w(b) = 1, la longueur |u| passe de 2 à 1 pour chaque règle !',
    },
    {
      rules: 'a → bb  et  bbb → ε',
      rulesTex: 'a \\hookrightarrow bb,\\quad bbb \\hookrightarrow \\varepsilon',
      correct: 'w(a) = 3, w(b) = 1',
      distractors: [
        'w(a) = 1, w(b) = 1',
        'w(a) = 2, w(b) = 1',
        'w(a) = 1, w(b) = 2',
      ],
      expl: 'a → bb impose w(a) > 2·w(b) et bbb → ε impose 3·w(b) > 0 (donc w(b) ≥ 1). Avec w(b)=1, il faut w(a) ≥ 3 : (3, 1) donne 3 > 2 et 3 > 0 !',
    },
  ];
  const c = pick(cases);
  const { options, correctIndex } = buildOptions(c.correct, c.distractors);
  return {
    id: uid('tproc-t4-meas'),
    moduleId: 't4',
    difficulty: 'examen',
    isProcedural: true,
    question: `On cherche un morphisme de monoïde h : Σ* → ℕ (h(uv) = h(u)+h(v)) compatible avec { ${c.rules} } pour prouver la terminaison. Quels poids conviennent ?`,
    latex: `E = \\{\\, ${c.rulesTex} \\,\\} \\qquad \\forall (l\\hookrightarrow r)\\in E,\\; h(l) > h(r)`,
    options,
    correctIndex,
    explanation: c.expl,
  };
}

const GENERATORS: Record<TlpModuleId, (() => TlpQuizQuestion)[]> = {
  t1: [genDivisibilityLattice, genPayeOrder],
  t2: [genKleene1D, genKleene2D],
  t3: [genSimultaneousSub, genUnificationProblem],
  t4: [genRewritingNF, genMonoidMeasure],
};

export function generateTlpProceduralQuestion(filter: TlpModuleId | 'all' = 'all'): TlpQuizQuestion {
  const modId: TlpModuleId =
    filter === 'all' ? pick(['t1', 't2', 't3', 't4'] as TlpModuleId[]) : filter;
  return pick(GENERATORS[modId])();
}

export function generateTlpProceduralBatch(count: number, filter: TlpModuleId | 'all' = 'all'): TlpQuizQuestion[] {
  const out: TlpQuizQuestion[] = [];
  for (let i = 0; i < count; i++) {
    out.push(generateTlpProceduralQuestion(filter));
  }
  return out;
}
