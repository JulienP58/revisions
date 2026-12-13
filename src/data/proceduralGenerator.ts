import { ModuleId, QuizQuestion } from '../types';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffleWithCorrect(correct: string, distractors: string[]): { options: string[]; correctIndex: number } {
  const uniqueDistractors = Array.from(new Set(distractors.filter((d) => d !== correct))).slice(0, 3);
  while (uniqueDistractors.length < 3) {
    uniqueDistractors.push(`${correct} (alt ${uniqueDistractors.length + 1})`);
  }
  const all = [correct, ...uniqueDistractors];
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return { options: all, correctIndex: all.indexOf(correct) };
}

function toBin(n: number, bits: number): string {
  const masked = ((n % (1 << bits)) + (1 << bits)) % (1 << bits);
  return masked.toString(2).padStart(bits, '0');
}

function formatBin4(bin: string): string {
  return bin.replace(/(.{4})(?=.)/g, '$1 ');
}

// 1. Performance Speedup & T_exec
function genPerfQuestion(): QuizQuestion {
  const variant = randInt(0, 2);
  if (variant === 0) {
    // Compare Machine A and B
    const tA_clk = pick([5, 10, 15, 20]);
    const cpiA = pick([1.2, 1.5, 2, 2.5]);
    const tB_clk = pick([10, 15, 20, 25]);
    const cpiB = pick([1, 1.2, 1.5, 2]);
    const prodA = +(tA_clk * cpiA).toFixed(2);
    const prodB = +(tB_clk * cpiB).toFixed(2);
    if (prodA === prodB) return genPerfQuestion();
    const faster = prodA < prodB ? 'A' : 'B';
    const slower = faster === 'A' ? 'B' : 'A';
    const ratio = +(Math.max(prodA, prodB) / Math.min(prodA, prodB)).toFixed(2);
    const wrongRatio = +(Math.min(prodA, prodB) / Math.max(prodA, prodB)).toFixed(2);
    const correct = `Machine ${faster} est ${ratio.toString().replace('.', ',')}× plus rapide que ${slower}`;
    const { options, correctIndex } = shuffleWithCorrect(correct, [
      `Machine ${slower} est ${ratio.toString().replace('.', ',')}× plus rapide que ${faster}`,
      `Machine ${faster} est ${wrongRatio.toString().replace('.', ',')}× plus rapide que ${slower}`,
      `Machine ${faster} est ${(ratio + 0.5).toFixed(2).replace('.', ',')}× plus rapide que ${slower}`,
    ]);
    return {
      id: `proc-m1-${Date.now()}-${Math.random()}`,
      moduleId: 'm1',
      difficulty: 'moyen',
      isProcedural: true,
      question: `Pour un même programme (N instructions), Machine A a T_horloge = ${tA_clk} ns et CPI = ${cpiA} ; Machine B a T_horloge = ${tB_clk} ns et CPI = ${cpiB}. Laquelle est la plus rapide et de combien ?`,
      options,
      correctIndex,
      explanation: `T_A = N × ${cpiA} × ${tA_clk} = ${prodA}N ns ; T_B = N × ${cpiB} × ${tB_clk} = ${prodB}N ns. Rapport = ${Math.max(prodA, prodB)} / ${Math.min(prodA, prodB)} ≈ ${ratio}.`,
      explanationLatex: `\\frac{T_${slower}}{T_${faster}} = \\frac{${Math.max(prodA, prodB)}N}{${Math.min(prodA, prodB)}N} \\approx ${ratio}`,
    };
  } else if (variant === 1) {
    // Weighted CPI
    const p1 = pick([20, 30, 40, 50]);
    const p2 = pick([20, 30, 40]);
    const p3 = 100 - p1 - p2;
    if (p3 <= 0) return genPerfQuestion();
    const c1 = pick([1, 2]);
    const c2 = pick([3, 4, 5]);
    const c3 = pick([2, 3]);
    const cpi = +((p1 * c1 + p2 * c2 + p3 * c3) / 100).toFixed(2);
    const correct = cpi.toString().replace('.', ',');
    const avg = +((c1 + c2 + c3) / 3).toFixed(2);
    const { options, correctIndex } = shuffleWithCorrect(correct, [
      avg.toString().replace('.', ','),
      (cpi + 0.4).toFixed(2).replace('.', ','),
      Math.max(1, cpi - 0.3).toFixed(2).replace('.', ','),
    ]);
    return {
      id: `proc-m1-${Date.now()}-${Math.random()}`,
      moduleId: 'm1',
      difficulty: 'facile',
      isProcedural: true,
      question: `Un programme contient ${p1} % d'instructions ALU (CPI=${c1}), ${p2} % d'accès mémoire (CPI=${c2}) et ${p3} % de sauts (CPI=${c3}). Quel est le CPI moyen ?`,
      options,
      correctIndex,
      explanation: `CPI_moy = (${p1/100}×${c1}) + (${p2/100}×${c2}) + (${p3/100}×${c3}) = ${cpi}. (Attention : ne jamais faire une moyenne simple !)`,
      explanationLatex: `\\text{CPI}_{\\text{moy}} = ${p1/100}\\times ${c1} + ${p2/100}\\times ${c2} + ${p3/100}\\times ${c3} = ${cpi}`,
    };
  } else {
    // MIPS calculation
    const fMhz = pick([400, 500, 800, 1000, 1200, 2000]);
    const cpi = pick([2, 2.5, 4, 5]);
    const mips = +(fMhz / cpi).toFixed(1);
    const correct = `${mips} MIPS`;
    const { options, correctIndex } = shuffleWithCorrect(correct, [
      `${fMhz * cpi} MIPS`,
      `${+(fMhz / (cpi * 2)).toFixed(1)} MIPS`,
      `${+(mips + 100).toFixed(1)} MIPS`,
    ]);
    return {
      id: `proc-m1-${Date.now()}-${Math.random()}`,
      moduleId: 'm1',
      difficulty: 'facile',
      isProcedural: true,
      question: `Un processeur cadencé à ${fMhz} MHz exécute un programme avec un CPI moyen de ${cpi}. Quelle est sa vitesse en MIPS ?`,
      options,
      correctIndex,
      explanation: `MIPS = f / (CPI × 10⁶) = ${fMhz} / ${cpi} = ${mips} MIPS.`,
      explanationLatex: `\\text{MIPS} = \\frac{${fMhz}\\times 10^6}{${cpi}\\times 10^6} = ${mips}`,
    };
  }
}

// 2. Binary, 2's complement, ALU Flags, Base 3 parity, Struct Padding
function genInfoQuestion(): QuizQuestion {
  const variant = randInt(0, 3);
  if (variant === 0) {
    // 2's complement 8-bit negative encoding
    const val = randInt(3, 120);
    const neg = 256 - val;
    const binNeg = formatBin4(toBin(neg, 8));
    const binPos = formatBin4(toBin(val, 8));
    const onesComp = formatBin4(toBin(255 - val, 8));
    const signMag = formatBin4(toBin(128 + val, 8));
    const wrong1 = formatBin4(toBin(neg ^ 2, 8));
    const { options, correctIndex } = shuffleWithCorrect(binNeg, [onesComp, signMag, wrong1]);
    return {
      id: `proc-m2-${Date.now()}-${Math.random()}`,
      moduleId: 'm2',
      difficulty: 'facile',
      isProcedural: true,
      question: `Quel est le codage de -${val} en complément à 2 sur 8 bits ? (Rappel : +${val} = ${binPos})`,
      options,
      correctIndex,
      explanation: `Astuce rapide sur ${binPos} : recopier depuis la droite jusqu’au premier '1' inclus, puis inverser tous les bits à gauche → ${binNeg} (soit ~x + 1).`,
    };
  } else if (variant === 1) {
    // 8-bit addition ALU flags (CF, OF, SF, ZF)
    const a = randInt(1, 255);
    const b = randInt(1, 255);
    const sum = a + b;
    const res8 = sum & 0xff;
    const cf = sum > 255 ? 1 : 0;
    const sf = (res8 & 0x80) !== 0 ? 1 : 0;
    const zf = res8 === 0 ? 1 : 0;
    const aSign = (a & 0x80) !== 0;
    const bSign = (b & 0x80) !== 0;
    const rSign = (res8 & 0x80) !== 0;
    const of = aSign === bSign && aSign !== rSign ? 1 : 0;

    const aSigned = a >= 128 ? a - 256 : a;
    const bSigned = b >= 128 ? b - 256 : b;
    const correct = `CF=${cf}, OF=${of}, SF=${sf}, ZF=${zf}`;
    const { options, correctIndex } = shuffleWithCorrect(correct, [
      `CF=${1 - cf}, OF=${of}, SF=${sf}, ZF=${zf}`,
      `CF=${cf}, OF=${1 - of}, SF=${sf}, ZF=${zf}`,
      `CF=${1 - cf}, OF=${1 - of}, SF=${sf}, ZF=${zf}`,
    ]);
    return {
      id: `proc-m2-${Date.now()}-${Math.random()}`,
      moduleId: 'm2',
      difficulty: 'examen',
      isProcedural: true,
      question: `Addition 8 bits : ${formatBin4(toBin(a, 8))} (${aSigned >= 0 ? '+' : ''}${aSigned} signé / ${a} non-signé) + ${formatBin4(toBin(b, 8))} (${bSigned >= 0 ? '+' : ''}${bSigned} / ${b}) = ${formatBin4(toBin(res8, 8))}. Quels sont les drapeaux ALU ?`,
      options,
      correctIndex,
      explanation: `Non-signé : ${a} + ${b} = ${sum} ${cf ? '> 255 ⇒ CF=1' : '≤ 255 ⇒ CF=0'}. Signé C2 : (${aSigned}) + (${bSigned}) = ${aSigned + bSigned} ${of ? 'hors [-128, 127] ⇒ OF=1' : 'dans [-128, 127] ⇒ OF=0'}. Bit de signe = ${sf} ⇒ SF=${sf}. Résultat ${zf ? 'nul ⇒ ZF=1' : 'non nul ⇒ ZF=0'}.`,
    };
  } else if (variant === 2) {
    // C struct alignment sizeof
    type FieldType = { name: string; size: number };
    const pool: FieldType[] = [
      { name: 'char', size: 1 },
      { name: 'short', size: 2 },
      { name: 'int', size: 4 },
      { name: 'double', size: 8 },
    ];
    const count = randInt(3, 4);
    const fields: FieldType[] = [];
    for (let i = 0; i < count; i++) fields.push(pick(pool));
    // Ensure at least one int or double for interesting padding
    if (!fields.some((f) => f.size >= 4)) fields[1] = pick([pool[2], pool[3]]);

    let offset = 0;
    let maxAlign = 1;
    const trace: string[] = [];
    fields.forEach((f, idx) => {
      maxAlign = Math.max(maxAlign, f.size);
      const pad = (f.size - (offset % f.size)) % f.size;
      if (pad > 0) trace.push(`+${pad}B padding`);
      offset += pad;
      trace.push(`${f.name} f${idx} [@${offset}..${offset + f.size - 1}]`);
      offset += f.size;
    });
    const endPad = (maxAlign - (offset % maxAlign)) % maxAlign;
    if (endPad > 0) trace.push(`+${endPad}B padding final`);
    const total = offset + endPad;
    const rawSum = fields.reduce((s, f) => s + f.size, 0);

    const decl = `struct S { ${fields.map((f, i) => `${f.name} f${i};`).join(' ')} };`;
    const correct = `${total} octets`;
    const { options, correctIndex } = shuffleWithCorrect(correct, [
      `${rawSum} octets`,
      `${total + maxAlign} octets`,
      `${Math.max(rawSum, total - maxAlign)} octets`,
      `${total + 2} octets`,
    ]);
    return {
      id: `proc-m2-${Date.now()}-${Math.random()}`,
      moduleId: 'm2',
      difficulty: 'examen',
      isProcedural: true,
      question: `Quelle est la taille totale sizeof(struct S) en C avec alignement naturel (char:1, short:2, int:4, double:8) ?`,
      code: decl,
      options,
      correctIndex,
      explanation: `Placement mémoire : ${trace.join(' → ')}. Alignement max = ${maxAlign} octets → taille totale = ${total} octets (vs ${rawSum} octets sans padding).`,
    };
  } else {
    // Base 3 parity or binary to hex/octal
    const digits = Array.from({ length: 5 }, (_, i) => (i === 0 ? randInt(1, 2) : randInt(0, 2)));
    const sum = digits.reduce((a, b) => a + b, 0);
    const isEven = sum % 2 === 0;
    const str = digits.join('');
    const correct = isEven
      ? `Pair (somme des chiffres = ${sum}, paire)`
      : `Impair (somme des chiffres = ${sum}, impaire)`;
    const { options, correctIndex } = shuffleWithCorrect(correct, [
      isEven
        ? `Impair (car le dernier chiffre est ${digits[4]})`
        : `Pair (car le premier chiffre est ${digits[0]})`,
      isEven
        ? `Impair (somme des chiffres = ${sum})`
        : `Pair (somme des chiffres = ${sum})`,
      `Impossible à déterminer sans convertir en base 10`,
    ]);
    return {
      id: `proc-m2-${Date.now()}-${Math.random()}`,
      moduleId: 'm2',
      difficulty: 'moyen',
      isProcedural: true,
      question: `Sans le convertir en base 10, le nombre en base 3 « (${str})₃ » est-il pair ou impair ?`,
      options,
      correctIndex,
      explanation: `En base impaire (base 3), un nombre est pair ⇔ Σ dᵢ est paire. Ici ${digits.join(' + ')} = ${sum} → ${isEven ? 'PAIR' : 'IMPAIR'}.`,
    };
  }
}

// 3. Gray code conversion
function genLogicQuestion(): QuizQuestion {
  const b = randInt(1, 15);
  const g = b ^ (b >> 1);
  const bStr = toBin(b, 4);
  const gStr = toBin(g, 4);
  const binToGray = Math.random() < 0.5;
  if (binToGray) {
    const { options, correctIndex } = shuffleWithCorrect(gStr, [
      toBin(g ^ 1, 4),
      toBin(g ^ 2, 4),
      toBin(g ^ 4, 4),
    ]);
    return {
      id: `proc-m3-${Date.now()}-${Math.random()}`,
      moduleId: 'm3',
      difficulty: 'moyen',
      isProcedural: true,
      question: `Convertir le mot binaire 4 bits « ${bStr} » en Code de Gray.`,
      options,
      correctIndex,
      explanation: `g₃ = b₃ = ${bStr[0]}, g₂ = ${bStr[0]}⊕${bStr[1]} = ${gStr[1]}, g₁ = ${bStr[1]}⊕${bStr[2]} = ${gStr[2]}, g₀ = ${bStr[2]}⊕${bStr[3]} = ${gStr[3]} → ${gStr}.`,
    };
  } else {
    const { options, correctIndex } = shuffleWithCorrect(bStr, [
      toBin(b ^ 1, 4),
      toBin(b ^ 2, 4),
      toBin(b ^ 4, 4),
    ]);
    return {
      id: `proc-m3-${Date.now()}-${Math.random()}`,
      moduleId: 'm3',
      difficulty: 'moyen',
      isProcedural: true,
      question: `Convertir le mot en Code de Gray 4 bits « ${gStr} » vers le Binaire naturel.`,
      options,
      correctIndex,
      explanation: `b₃ = g₃ = ${bStr[0]}, b₂ = b₃⊕g₂ = ${bStr[1]}, b₁ = b₂⊕g₁ = ${bStr[2]}, b₀ = b₁⊕g₀ = ${bStr[3]} → ${bStr}.`,
    };
  }
}

// 4. Flip-Flops Excitation & State Count
function genSeqQuestion(): QuizQuestion {
  const variant = randInt(0, 1);
  if (variant === 0) {
    const q = randInt(0, 1);
    const qNext = randInt(0, 1);
    const type = pick(['JK', 'T', 'D'] as const);
    if (type === 'JK') {
      const table: Record<string, string> = {
        '00': 'J = 0, K = X',
        '01': 'J = 1, K = X',
        '10': 'J = X, K = 1',
        '11': 'J = X, K = 0',
      };
      const correct = table[`${q}${qNext}`];
      const { options, correctIndex } = shuffleWithCorrect(correct, Object.values(table));
      return {
        id: `proc-m4-${Date.now()}-${Math.random()}`,
        moduleId: 'm4',
        difficulty: 'facile',
        isProcedural: true,
        question: `Table d'excitation d'une bascule JK : quelles entrées (J, K) faut-il pour passer de q = ${q} à q' = ${qNext} ?`,
        options,
        correctIndex,
        explanation:
          q === 0
            ? `Astuce JK (q=0) : copier q' (${qNext}) dans J et mettre X dans K → ${correct}.`
            : `Astuce JK (q=1) : mettre X dans J et copier q̄' (${1 - qNext}) dans K → ${correct}.`,
      };
    } else if (type === 'T') {
      const tVal = q ^ qNext;
      const correct = `T = ${tVal}`;
      const { options, correctIndex } = shuffleWithCorrect(correct, [`T = ${1 - tVal}`, 'T = X', 'Impossible']);
      return {
        id: `proc-m4-${Date.now()}-${Math.random()}`,
        moduleId: 'm4',
        difficulty: 'facile',
        isProcedural: true,
        question: `Pour une bascule T, quelle entrée T provoque la transition q = ${q} → q' = ${qNext} ?`,
        options,
        correctIndex,
        explanation: `T = q ⊕ q' = ${q} ⊕ ${qNext} = ${tVal} (${tVal === 0 ? 'état stable' : 'changement d’état = Toggle'}).`,
      };
    } else {
      const correct = `D = ${qNext}`;
      const { options, correctIndex } = shuffleWithCorrect(correct, [`D = ${1 - qNext}`, 'D = X', `D = ${q ^ qNext}`]);
      return {
        id: `proc-m4-${Date.now()}-${Math.random()}`,
        moduleId: 'm4',
        difficulty: 'facile',
        isProcedural: true,
        question: `Pour une bascule D, quelle entrée D provoque la transition q = ${q} → q' = ${qNext} ?`,
        options,
        correctIndex,
        explanation: `Pour une bascule D, D = q' = ${qNext} directement (indépendant de q).`,
      };
    }
  } else {
    const states = randInt(5, 30);
    const ff = Math.ceil(Math.log2(states));
    const correct = `${ff} bascules`;
    const { options, correctIndex } = shuffleWithCorrect(correct, [
      `${ff - 1} bascules`,
      `${ff + 1} bascules`,
      `${states} bascules`,
    ]);
    return {
      id: `proc-m4-${Date.now()}-${Math.random()}`,
      moduleId: 'm4',
      difficulty: 'facile',
      isProcedural: true,
      question: `Combien de bascules faut-il AU MINIMUM pour réaliser un automate à ${states} états distincts ?`,
      options,
      correctIndex,
      explanation: `2^${ff - 1} = ${1 << (ff - 1)} < ${states} ≤ 2^${ff} = ${1 << ff} ⇒ il faut ${ff} bascules.`,
    };
  }
}

// 5. RISC-V Offset / Bit shifts
function genRiscvQuestion(): QuizQuestion {
  const variant = randInt(0, 1);
  if (variant === 0) {
    const idx = randInt(2, 12);
    const offset = idx * 4;
    const correct = `lw t0, ${offset}(t2)`;
    const { options, correctIndex } = shuffleWithCorrect(correct, [
      `lw t0, ${idx}(t2)`,
      `lw t0, ${idx * 2}(t2)`,
      `sw t0, ${offset}(t2)`,
    ]);
    return {
      id: `proc-m6-${Date.now()}-${Math.random()}`,
      moduleId: 'm6',
      difficulty: 'facile',
      isProcedural: true,
      question: `En RISC-V, si t2 contient l'adresse de base d'un tableau d'entiers 32 bits (.word), quelle instruction lit tab[${idx}] dans t0 ?`,
      options,
      correctIndex,
      explanation: `Chaque int (.word) fait 4 octets : décalage = ${idx} × 4 = ${offset} octets → \`lw t0, ${offset}(t2)\`.`,
    };
  } else {
    const exp = randInt(1, 5);
    const factor = 1 << exp;
    const isMul = Math.random() < 0.5;
    if (isMul) {
      const correct = `slli a0, t0, ${exp}`;
      const { options, correctIndex } = shuffleWithCorrect(correct, [
        `slli a0, t0, ${factor}`,
        `srai a0, t0, ${exp}`,
        `addi a0, t0, ${factor}`,
      ]);
      return {
        id: `proc-m6-${Date.now()}-${Math.random()}`,
        moduleId: 'm6',
        difficulty: 'facile',
        isProcedural: true,
        question: `Quelle instruction RISC-V calcule a0 = t0 * ${factor} sans utiliser mul ?`,
        options,
        correctIndex,
        explanation: `${factor} = 2^${exp} : un décalage logique à gauche de ${exp} bits (\`slli a0, t0, ${exp}\`) multiplie par ${factor}.`,
      };
    } else {
      const correct = `srai a0, t0, ${exp}`;
      const { options, correctIndex } = shuffleWithCorrect(correct, [
        `slli a0, t0, ${exp}`,
        `srai a0, t0, ${factor}`,
        `andi a0, t0, ${factor - 1}`,
      ]);
      return {
        id: `proc-m6-${Date.now()}-${Math.random()}`,
        moduleId: 'm6',
        difficulty: 'facile',
        isProcedural: true,
        question: `Quelle instruction RISC-V effectue la division entière signée a0 = t0 / ${factor} ?`,
        options,
        correctIndex,
        explanation: `${factor} = 2^${exp} : un décalage arithmétique à droite de ${exp} bits (\`srai a0, t0, ${exp}\`) divise un entier signé par ${factor}.`,
      };
    }
  }
}

// 6. Direct-mapped cache & Wait states & L1/L2
function genCacheQuestion(): QuizQuestion {
  const variant = randInt(0, 2);
  if (variant === 0) {
    const nBlocs = pick([4, 8, 16]);
    const kWords = pick([1, 2, 4]);
    const addr = randInt(nBlocs * kWords + 1, nBlocs * kWords * 5 + 11);
    const bloc = Math.floor(addr / kWords);
    const index = bloc % nBlocs;
    const tag = Math.floor(bloc / nBlocs);
    const correct = `Bloc = ${bloc}, Index = ${index}, Tag = ${tag}`;
    const { options, correctIndex } = shuffleWithCorrect(correct, [
      `Bloc = ${bloc}, Index = ${tag % nBlocs}, Tag = ${index}`,
      `Bloc = ${addr}, Index = ${addr % nBlocs}, Tag = ${Math.floor(addr / nBlocs)}`,
      `Bloc = ${bloc}, Index = ${(index + 1) % nBlocs}, Tag = ${tag}`,
      `Bloc = ${bloc}, Index = ${index}, Tag = ${tag + 1}`,
    ]);
    return {
      id: `proc-m7-${Date.now()}-${Math.random()}`,
      moduleId: 'm7',
      difficulty: 'examen',
      isProcedural: true,
      question: `Cache à correspondance directe de ${nBlocs} blocs de ${kWords} mot${kWords > 1 ? 's' : ''}. Pour l'adresse mot ${addr}, quels sont le numéro de Bloc, l'Index et le Tag ?`,
      options,
      correctIndex,
      explanation: `Bloc = ⌊${addr} / ${kWords}⌋ = ${bloc} ; Index = ${bloc} mod ${nBlocs} = ${index} ; Tag = ⌊${bloc} / ${nBlocs}⌋ = ${tag}.`,
      explanationLatex: `\\text{Bloc}=\\lfloor ${addr}/${kWords}\\rfloor=${bloc},\\; \\text{Index}=${bloc}\\bmod ${nBlocs}=${index},\\; \\text{Tag}=\\lfloor ${bloc}/${nBlocs}\\rfloor=${tag}`,
    };
  } else if (variant === 1) {
    const fBus = pick([100, 125, 133, 200, 250]);
    const tBus = +(1000 / fBus).toFixed(2);
    const tRam = pick([18, 22, 25, 30, 35, 45]);
    const cycles = Math.ceil(tRam / tBus);
    const ws = Math.max(0, cycles - 1);
    const correct = `${ws} wait state${ws > 1 ? 's' : ''} (${cycles} cycles totaux)`;
    const { options, correctIndex } = shuffleWithCorrect(correct, [
      `${cycles} wait states (${cycles} cycles totaux)`,
      `${Math.max(0, ws - 1)} wait state${ws - 1 > 1 ? 's' : ''} (${Math.max(1, cycles - 1)} cycles totaux)`,
      `${ws + 1} wait states (${cycles + 1} cycles totaux)`,
    ]);
    return {
      id: `proc-m7-${Date.now()}-${Math.random()}`,
      moduleId: 'm7',
      difficulty: 'moyen',
      isProcedural: true,
      question: `Un bus mémoire fonctionne à ${fBus} MHz (T_bus = ${tBus} ns) et la RAM a un temps d'accès de ${tRam} ns. Combien d'états d'attente (Wait States) faut-il ?`,
      options,
      correctIndex,
      explanation: `Cycles totaux = ⌈${tRam} / ${tBus}⌉ = ⌈${(tRam / tBus).toFixed(2)}⌉ = ${cycles}. Wait States = ${cycles} - 1 = ${ws}.`,
      explanationLatex: `\\text{WS} = \\lceil ${tRam} / ${tBus} \\rceil - 1 = ${cycles} - 1 = ${ws}`,
    };
  } else {
    const h1 = pick([80, 85, 90, 95]);
    const h2 = pick([70, 75, 80, 90]);
    const ramPct = +(((100 - h1) * (100 - h2)) / 100).toFixed(2);
    const correct = `${ramPct.toString().replace('.', ',')} %`;
    const { options, correctIndex } = shuffleWithCorrect(correct, [
      `${(100 - h1).toString()} %`,
      `${(100 - h2).toString()} %`,
      `${+((h1 * h2) / 100).toFixed(1)} %`,
    ]);
    return {
      id: `proc-m7-${Date.now()}-${Math.random()}`,
      moduleId: 'm7',
      difficulty: 'facile',
      isProcedural: true,
      question: `Avec un cache L1 (taux de succès h₁ = ${h1} %) et un cache L2 (taux de succès h₂ = ${h2} %), quel pourcentage des accès mémoire va jusqu'à la RAM ?`,
      options,
      correctIndex,
      explanation: `Proportion RAM = (1 − h₁)(1 − h₂) = ${((100 - h1) / 100).toFixed(2)} × ${((100 - h2) / 100).toFixed(2)} = ${(ramPct / 100).toFixed(4)} = ${ramPct} %.`,
      explanationLatex: `(1 - ${h1/100})(1 - ${h2/100}) = ${ramPct}\\%`,
    };
  }
}

export function generateProceduralQuestion(moduleFilter?: ModuleId | 'all'): QuizQuestion {
  const generators: Record<string, () => QuizQuestion> = {
    m1: genPerfQuestion,
    m2: genInfoQuestion,
    m3: genLogicQuestion,
    m4: genSeqQuestion,
    m6: genRiscvQuestion,
    m7: genCacheQuestion,
  };
  if (moduleFilter && moduleFilter !== 'all' && generators[moduleFilter]) {
    return generators[moduleFilter]();
  }
  const keys = Object.keys(generators);
  return generators[pick(keys)]();
}

export function generateProceduralBatch(count: number, moduleFilter?: ModuleId | 'all'): QuizQuestion[] {
  return Array.from({ length: count }, () => generateProceduralQuestion(moduleFilter));
}
