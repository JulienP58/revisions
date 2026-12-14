import { Asd3ModuleId, Asd3QuizQuestion } from '../../types';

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

/* 1. A1 : R-quadtree / Dichotomie / Parcours */
function genDichotomyOrQuad(): Asd3QuizQuestion {
  if (Math.random() < 0.5) {
    const exp = randInt(4, 12);
    const n = 1 << exp;
    const ans = exp + 1;
    const { options, correctIndex } = buildOptions(`${ans}`, [
      `${exp}`,
      `${exp + 2}`,
      `${2 * exp}`,
      `${n / 2}`,
      `${exp - 1}`,
    ]);
    return {
      id: `asproc-dich-${Date.now()}-${Math.random()}`,
      moduleId: 'a1',
      difficulty: 'facile',
      isProcedural: true,
      question: `Avec la majoration C(n) ≤ C(⌊n/2⌋) + 1 (et C(1) = 1), combien de comparaisons au maximum effectue une recherche dichotomique sur n = ${n} (= 2^${exp}) éléments ?`,
      options,
      correctIndex,
      explanation: `Pour n = 2^${exp}, ⌊log₂(${n})⌋ + 1 = ${exp} + 1 = ${ans} comparaisons au maximum !`,
    };
  }
  const k = randInt(3, 6);
  const h = randInt(1, k - 1);
  const pixels = Math.pow(4, k - h);
  const side = Math.pow(2, k - h);
  const { options, correctIndex } = buildOptions(`${pixels} pixels`, [
    `${side} pixels`,
    `${Math.pow(4, h)} pixels`,
    `${Math.pow(4, k)} pixels`,
    `${pixels * 2} pixels`,
    `${Math.max(1, pixels / 2)} pixels`,
  ]);
  return {
    id: `asproc-quad-${Date.now()}-${Math.random()}`,
    moduleId: 'a2',
    difficulty: 'moyen',
    isProcedural: true,
    question: `Dans un R-quadtree pour une image 2^${k} × 2^${k} (k = ${k}), combien de pixels blancs couvre une feuille blanche située au niveau h = ${h} (racine au niveau 0) ?`,
    options,
    correctIndex,
    explanation: `Au niveau h = ${h}, le carré a pour côté 2^(${k} − ${h}) = ${side}, donc il contient ${side} × ${side} = 4^${k - h} = ${pixels} pixels !`,
  };
}

/* 2. A3 : Identification de rotation AVL (bal = h(D) - h(G)) */
function genAvlRotation(): Asd3QuizQuestion {
  const cases = [
    {
      balA: '+2',
      childName: 'fils droit B',
      balChild: '+1',
      ans: 'ROTG(A) — rotation gauche simple',
      expl: 'bal(A) = +2 et bal(B) = +1 (même signe) ⇒ rotation gauche simple ROTG(A).',
    },
    {
      balA: '+2',
      childName: 'fils droit B',
      balChild: '0',
      ans: 'ROTG(A) — rotation gauche simple',
      expl: 'bal(A) = +2 et bal(B) = 0 (cas de suppression) ⇒ rotation gauche simple ROTG(A) (hauteur préservée !).',
    },
    {
      balA: '+2',
      childName: 'fils droit B',
      balChild: '-1',
      ans: 'DROTG(A) — ROTD(B) puis ROTG(A)',
      expl: 'bal(A) = +2 et bal(B) = −1 (signes opposés) ⇒ double rotation gauche DROTG(A).',
    },
    {
      balA: '-2',
      childName: 'fils gauche B',
      balChild: '-1',
      ans: 'ROTD(A) — rotation droite simple',
      expl: 'bal(A) = −2 et bal(B) = −1 (même signe) ⇒ rotation droite simple ROTD(A).',
    },
    {
      balA: '-2',
      childName: 'fils gauche B',
      balChild: '0',
      ans: 'ROTD(A) — rotation droite simple',
      expl: 'bal(A) = −2 et bal(B) = 0 (cas de suppression) ⇒ rotation droite simple ROTD(A).',
    },
    {
      balA: '-2',
      childName: 'fils gauche B',
      balChild: '+1',
      ans: 'DROTD(A) — ROTG(B) puis ROTD(A)',
      expl: 'bal(A) = −2 et bal(B) = +1 (signes opposés) ⇒ double rotation droite DROTD(A).',
    },
  ];
  const c = pick(cases);
  const allChoices = [
    'ROTG(A) — rotation gauche simple',
    'DROTG(A) — ROTD(B) puis ROTG(A)',
    'ROTD(A) — rotation droite simple',
    'DROTD(A) — ROTG(B) puis ROTD(A)',
  ];
  const { options, correctIndex } = buildOptions(c.ans, allChoices);
  return {
    id: `asproc-avl-${Date.now()}-${Math.random()}`,
    moduleId: 'a3',
    difficulty: 'facile',
    isProcedural: true,
    question: `Avec bal(X) = h(D) − h(G), un nœud A a pour balance ${c.balA} et son ${c.childName} a pour balance ${c.balChild}. Quelle rotation faut-il appliquer ?`,
    options,
    correctIndex,
    explanation: c.expl,
  };
}

/* 3. A4 : Havel-Hakimi aléatoire */
function isGraphic(seq: number[]): { ok: boolean; trace: string } {
  let s = [...seq].sort((a, b) => b - a);
  const sum = s.reduce((a, b) => a + b, 0);
  if (sum % 2 !== 0) return { ok: false, trace: `Somme = ${sum} (impaire) ⇒ impossible.` };
  const steps: string[] = [`[${s.join(', ')}]`];
  while (s.length > 0) {
    const d = s.shift()!;
    if (d === 0) return { ok: true, trace: steps.join(' → ') + ' ⇒ tous nuls (OUI).' };
    if (d > s.length) return { ok: false, trace: steps.join(' → ') + ` ⇒ d=${d} > ${s.length} restants (NON).` };
    for (let i = 0; i < d; i++) {
      s[i] -= 1;
      if (s[i] < 0) {
        steps.push(`[${s.join(', ')}]`);
        return { ok: false, trace: steps.join(' → ') + ' ⇒ degré négatif (NON).' };
      }
    }
    s.sort((a, b) => b - a);
    steps.push(`[${s.join(', ')}]`);
  }
  return { ok: true, trace: steps.join(' → ') };
}

function genHavelHakimi(): Asd3QuizQuestion {
  const bank: number[][] = [
    [3, 3, 2, 1, 1],
    [3, 3, 1, 1],
    [3, 3, 2, 2],
    [4, 2, 1, 1, 1, 1],
    [5, 3, 2, 1, 1, 1],
    [5, 4, 3, 1, 1, 1, 1],
    [4, 3, 3, 2, 2],
    [4, 4, 2, 2, 2],
    [4, 3, 2, 1, 0],
    [3, 2, 2, 1, 0],
    [4, 4, 3, 1, 0],
    [2, 2, 2, 2, 2],
  ];
  const seq = pick(bank);
  const res = isGraphic(seq);
  const sum = seq.reduce((a, b) => a + b, 0);
  const correct = res.ok
    ? 'OUI — la suite est graphique (Havel-Hakimi atteint uniquement des 0)'
    : sum % 2 !== 0
    ? `NON — la somme des degrés (${sum}) est impaire`
    : 'NON — Havel-Hakimi produit un degré négatif (ou dépasse la taille restante)';

  const { options, correctIndex } = buildOptions(correct, [
    'OUI — la suite est graphique (Havel-Hakimi atteint uniquement des 0)',
    `NON — la somme des degrés (${sum}) est impaire`,
    'NON — Havel-Hakimi produit un degré négatif (ou dépasse la taille restante)',
    'Impossible à décider sans construire la matrice d’adjacence',
    'OUI — car le degré maximum est inférieur au nombre de sommets',
  ]);

  return {
    id: `asproc-hh-${Date.now()}-${Math.random()}`,
    moduleId: 'a4',
    difficulty: 'moyen',
    isProcedural: true,
    question: `La suite de degrés (${seq.join(', ')}) est-elle graphique (graphe simple non orienté) ?`,
    options,
    correctIndex,
    explanation: `Trace Havel-Hakimi : ${res.trace}`,
  };
}

/* 4. A5 : Coût total d’un arbre de Huffman sur 4 lettres */
function genHuffmanCost(): Asd3QuizQuestion {
  const f1 = randInt(2, 6);
  const f2 = randInt(f1 + 1, f1 + 5);
  const f3 = randInt(f2 + 1, f2 + 7);
  const f4 = randInt(f3 + 2, f3 + 12);
  const freqs = [f1, f2, f3, f4];

  // Simulate Huffman to compute exact weighted external path length
  let nodes = freqs.map((w) => ({ w, cost: 0 }));
  while (nodes.length > 1) {
    nodes.sort((a, b) => a.w - b.w);
    const a = nodes.shift()!;
    const b = nodes.shift()!;
    const w = a.w + b.w;
    nodes.push({ w, cost: a.cost + b.cost + w });
  }
  const totalBits = nodes[0].cost;
  const sumF = f1 + f2 + f3 + f4;
  const fixedBits = 2 * sumF; // 4 letters => 2 bits fixed
  const { options, correctIndex } = buildOptions(`${totalBits} bits`, [
    `${fixedBits} bits`,
    `${totalBits + f1} bits`,
    `${Math.max(1, totalBits - f1)} bits`,
    `${totalBits + f2} bits`,
    `${sumF} bits`,
  ]);

  return {
    id: `asproc-huff-${Date.now()}-${Math.random()}`,
    moduleId: 'a5',
    difficulty: 'moyen',
    isProcedural: true,
    question: `On code 4 lettres de fréquences A:${f1}, B:${f2}, C:${f3}, D:${f4} avec l’algorithme de Huffman. Quelle est la longueur totale (en bits) du texte compressé ?`,
    options,
    correctIndex,
    explanation: `La longueur totale d’un codage de Huffman égale la somme des poids de tous les nœuds internes fusionnés = ${totalBits} bits (contre ${fixedBits} bits en longueur fixe 2 bits/lettre, soit un gain de ${fixedBits - totalBits} bits).`,
  };
}

/* 5. A6 : Calcul PLSSC sur petite suite aléatoire */
function genPlssc(): Asd3QuizQuestion {
  const n = 6;
  const S: number[] = [];
  for (let i = 0; i < n; i++) S.push(randInt(1, 15));
  const L = Array(n).fill(1);
  for (let i = n - 1; i >= 0; i--) {
    let best = 0;
    for (let j = i + 1; j < n; j++) {
      if (S[j] > S[i]) best = Math.max(best, L[j]);
    }
    L[i] = 1 + best;
  }
  const ans = Math.max(...L);
  const { options, correctIndex } = buildOptions(`${ans}`, [
    `${ans + 1}`,
    `${Math.max(1, ans - 1)}`,
    `${ans + 2}`,
    `${Math.max(1, ans - 2)}`,
    `${n}`,
  ]);
  return {
    id: `asproc-lis-${Date.now()}-${Math.random()}`,
    moduleId: 'a6',
    difficulty: 'moyen',
    isProcedural: true,
    question: `Quelle est la longueur de la Plus Longue Sous-Séquence Croissante (strictement) de S = [${S.join(', ')}] ?`,
    options,
    correctIndex,
    explanation: `En calculant L[i] de droite à gauche : L = [${L.join(', ')}]. Le maximum vaut max(L) = ${ans} !`,
  };
}

export function generateAsd3ProceduralQuestion(filter: Asd3ModuleId | 'all' = 'all'): Asd3QuizQuestion {
  if (filter === 'a1' || filter === 'a2') return genDichotomyOrQuad();
  if (filter === 'a3') return genAvlRotation();
  if (filter === 'a4') return genHavelHakimi();
  if (filter === 'a5') return genHuffmanCost();
  if (filter === 'a6') return genPlssc();
  const gens = [genDichotomyOrQuad, genAvlRotation, genHavelHakimi, genHuffmanCost, genPlssc];
  return pick(gens)();
}

export function generateAsd3ProceduralBatch(
  count: number,
  filter: Asd3ModuleId | 'all' = 'all'
): Asd3QuizQuestion[] {
  return Array.from({ length: count }, () => generateAsd3ProceduralQuestion(filter));
}
