export interface RiscvInstructionRow {
  syntax: string;
  code: string;
  format: string;
  effect: string;
}

export interface RiscvInstructionGroup {
  id: string;
  title: string;
  color: string;
  rows: RiscvInstructionRow[];
}

export const RISCV_REGISTERS: { name: string; num: number; usage: string }[] = [
  { name: 'zero', num: 0, usage: 'Constante 0' },
  { name: 'ra', num: 1, usage: 'Adresse de retour' },
  { name: 'sp', num: 2, usage: 'Pointeur haut de pile' },
  { name: 'gp', num: 3, usage: 'Pointeur global' },
  { name: 'tp', num: 4, usage: 'Pointeur de thread' },
  { name: 't0', num: 5, usage: 'Temporaire' },
  { name: 't1', num: 6, usage: 'Temporaire' },
  { name: 't2', num: 7, usage: 'Temporaire' },
  { name: 's0/fp', num: 8, usage: 'Temporaire sauvé / Pointeur de cadre' },
  { name: 's1', num: 9, usage: 'Temporaire sauvé' },
  { name: 'a0', num: 10, usage: 'Argument / Retour' },
  { name: 'a1', num: 11, usage: 'Argument / Retour' },
  { name: 'a2', num: 12, usage: 'Argument' },
  { name: 'a3', num: 13, usage: 'Argument' },
  { name: 'a4', num: 14, usage: 'Argument' },
  { name: 'a5', num: 15, usage: 'Argument' },
  { name: 'a6', num: 16, usage: 'Argument' },
  { name: 'a7', num: 17, usage: 'Argument' },
  { name: 's2', num: 18, usage: 'Temporaire sauvé' },
  { name: 's3', num: 19, usage: 'Temporaire sauvé' },
  { name: 's4', num: 20, usage: 'Temporaire sauvé' },
  { name: 's5', num: 21, usage: 'Temporaire sauvé' },
  { name: 's6', num: 22, usage: 'Temporaire sauvé' },
  { name: 's7', num: 23, usage: 'Temporaire sauvé' },
  { name: 's8', num: 24, usage: 'Temporaire sauvé' },
  { name: 's9', num: 25, usage: 'Temporaire sauvé' },
  { name: 's10', num: 26, usage: 'Temporaire sauvé' },
  { name: 's11', num: 27, usage: 'Temporaire sauvé' },
  { name: 't3', num: 28, usage: 'Temporaire' },
  { name: 't4', num: 29, usage: 'Temporaire' },
  { name: 't5', num: 30, usage: 'Temporaire' },
  { name: 't6', num: 31, usage: 'Temporaire' },
];

export const RISCV_INSTRUCTION_GROUPS: RiscvInstructionGroup[] = [
  {
    id: 'sauts',
    title: 'Sauts & Branchements',
    color: 'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300',
    rows: [
      { syntax: 'auipc rd, IMM', code: '17', format: 'U', effect: 'rd ← pc + IMM << 12' },
      { syntax: 'b LBL', code: '', format: 'P', effect: 'Saut inconditionnel à LBL' },
      { syntax: 'beq rs1, rs2, LBL', code: '63/0', format: 'B', effect: 'Saut à LBL si rs1 == rs2' },
      { syntax: 'beqz rs1, LBL', code: '', format: 'P', effect: 'Saut à LBL si rs1 == 0' },
      { syntax: 'bge rs1, rs2, LBL', code: '63/5', format: 'B', effect: 'Saut à LBL si rs1 ≥ rs2' },
      { syntax: 'bgeu rs1, rs2, LBL', code: '63/7', format: 'B', effect: 'Saut à LBL si rs1 ≥ rs2 (non signé)' },
      { syntax: 'bgez rs1, LBL', code: '', format: 'P', effect: 'Saut à LBL si rs1 ≥ 0' },
      { syntax: 'bgt rs1, rs2, LBL', code: '', format: 'P', effect: 'Saut à LBL si rs1 > rs2' },
      { syntax: 'bgtu rs1, rs2, LBL', code: '', format: 'P', effect: 'Saut à LBL si rs1 > rs2 (non signé)' },
      { syntax: 'bgtz rs1, LBL', code: '', format: 'P', effect: 'Saut à LBL si rs1 > 0' },
      { syntax: 'ble rs1, rs2, LBL', code: '', format: 'P', effect: 'Saut à LBL si rs1 ≤ rs2' },
      { syntax: 'bleu rs1, rs2, LBL', code: '', format: 'P', effect: 'Saut à LBL si rs1 ≤ rs2 (non signé)' },
      { syntax: 'blez rs1, LBL', code: '', format: 'P', effect: 'Saut à LBL si rs1 ≤ 0' },
      { syntax: 'blt rs1, rs2, LBL', code: '63/4', format: 'B', effect: 'Saut à LBL si rs1 < rs2' },
      { syntax: 'bltu rs1, rs2, LBL', code: '63/6', format: 'B', effect: 'Saut à LBL si rs1 < rs2 (non signé)' },
      { syntax: 'bltz rs1, LBL', code: '', format: 'P', effect: 'Saut à LBL si rs1 < 0' },
      { syntax: 'bne rs1, rs2, LBL', code: '63/1', format: 'B', effect: 'Saut à LBL si rs1 ≠ rs2' },
      { syntax: 'bnez rs1, LBL', code: '', format: 'P', effect: 'Saut à LBL si rs1 ≠ 0' },
      { syntax: 'call LBL', code: '', format: 'P', effect: 'Saut vers une routine' },
      { syntax: 'j LBL', code: '', format: 'P', effect: 'Saut inconditionnel à LBL' },
      { syntax: 'jal [rd,] LBL', code: '6f', format: 'J/P', effect: 'Saut à LBL ; adresse de retour dans rd/ra' },
      { syntax: 'jalr [rd,] rs1[, IMM]', code: '67/0', format: 'I/P', effect: 'Saute à IMM(rs1). Adresse de retour dans rd/ra' },
      { syntax: 'jalr rd, IMM[(rs1)]', code: '', format: 'P', effect: 'Saute à IMM(rs1). Adresse de retour dans rd' },
      { syntax: 'jr rs1', code: '', format: 'P', effect: 'Saute à l’adresse dans rs1' },
      { syntax: 'ret', code: '', format: 'P', effect: 'Revient d’une routine' },
    ],
  },
  {
    id: 'chargement',
    title: 'Chargement (vers registre)',
    color: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
    rows: [
      { syntax: 'la rd, LBL', code: '', format: 'P', effect: 'rd ← LBL (adresse)' },
      { syntax: 'lb rd[, IMM](rs1)', code: '03/0', format: 'I/P', effect: 'rd ← SignExt(MEM[rs1+IMM][7:0])' },
      { syntax: 'lbu rd[, IMM](rs1)', code: '03/4', format: 'I/P', effect: 'rd ← ZeroExt(MEM[rs1+IMM][7:0]) (non signé)' },
      { syntax: 'lh rd[, IMM](rs1)', code: '03/1', format: 'I/P', effect: 'rd ← SignExt(MEM[rs1+IMM][15:0])' },
      { syntax: 'lhu rd[, IMM](rs1)', code: '03/5', format: 'I/P', effect: 'rd ← ZeroExt(MEM[rs1+IMM][15:0]) (non signé)' },
      { syntax: 'li rd, IMM', code: '', format: 'P', effect: 'rd ← IMM' },
      { syntax: 'lui rd, IMM', code: '37', format: 'U', effect: 'rd ← IMM[31:12] << 12' },
      { syntax: 'lui rd, %hi(LBL)', code: '', format: 'P', effect: 'rd ← LBL[31:12] << 12' },
      { syntax: 'lw rd, [IMM](rs1)', code: '03/2', format: 'I/P', effect: 'rd ← MEM[rs1+IMM][31:0]' },
      { syntax: 'lw rd, LBL', code: '', format: 'P', effect: 'rd ← MEM[LBL][31:0]' },
      { syntax: 'mv rd, rs1', code: '', format: 'P', effect: 'rd ← rs1' },
    ],
  },
  {
    id: 'stockage',
    title: 'Stockage (registre vers mémoire)',
    color: 'border-orange-500/30 bg-orange-500/10 text-orange-700 dark:text-orange-300',
    rows: [
      { syntax: 'sb rs2, [IMM](rs1)', code: '23/0', format: 'S/P', effect: 'MEM[rs1+IMM] ← rs2[7:0]' },
      { syntax: 'sh rs2, [IMM](rs1)', code: '23/1', format: 'S/P', effect: 'MEM[rs1+IMM] ← rs2[15:0]' },
      { syntax: 'sw rs2, [IMM](rs1)', code: '23/2', format: 'S/P', effect: 'MEM[rs1+IMM] ← rs2' },
      { syntax: 'sw rs2, LBL, rs1', code: '', format: 'P', effect: 'MEM[LBL] ← rs2 (rs1 écrasé)' },
    ],
  },
  {
    id: 'arith',
    title: 'Arithmétique entière',
    color: 'border-yellow-500/30 bg-yellow-500/10 text-yellow-800 dark:text-yellow-300',
    rows: [
      { syntax: 'add rd, rs1, rs2', code: '33/0/00', format: 'R', effect: 'rd ← rs1 + rs2' },
      { syntax: 'addi rd, rs1, IMM', code: '13/0', format: 'I', effect: 'rd ← rs1 + IMM' },
      { syntax: 'addi rd, rs1, %lo(LBL)', code: '', format: 'P', effect: 'rd ← rs1 + Lowest12(LBL)' },
      { syntax: 'div rd, rs1, rs2', code: '33/4/01', format: 'R', effect: 'rd ← rs1 / rs2' },
      { syntax: 'divu rd, rs1, rs2', code: '33/5/01', format: 'R', effect: 'rd ← rs1 / rs2 (non signé)' },
      { syntax: 'mul rd, rs1, rs2', code: '33/0/01', format: 'R', effect: 'rd ← Lowest32(rs1 × rs2)' },
      { syntax: 'mulh rd, rs1, rs2', code: '33/1/01', format: 'R', effect: 'rd ← Highest32(rs1 × rs2)' },
      { syntax: 'mulhsu rd, rs1, rs2', code: '33/2/01', format: 'R', effect: 'rd ← Highest32(rs1 × rs2) (sig., non-sig.)' },
      { syntax: 'mulhu rd, rs1, rs2', code: '33/3/01', format: 'R', effect: 'rd ← Highest32(rs1 × rs2) (non signé)' },
      { syntax: 'neg rd, rs1', code: '', format: 'P', effect: 'rd ← −rs1' },
      { syntax: 'rem rd, rs1, rs2', code: '33/6/01', format: 'R', effect: 'rd ← rs1 % rs2' },
      { syntax: 'remu rd, rs1, rs2', code: '33/7/01', format: 'R', effect: 'rd ← rs1 % rs2 (non signé)' },
      { syntax: 'sub rd, rs1, rs2', code: '33/0/20', format: 'R', effect: 'rd ← rs1 − rs2' },
    ],
  },
  {
    id: 'logique',
    title: 'Instructions logiques & décalages',
    color: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300',
    rows: [
      { syntax: 'and rd, rs1, rs2', code: '33/7/00', format: 'R', effect: 'rd ← rs1 ∧ rs2' },
      { syntax: 'andi rd, rs1, IMM', code: '13/7', format: 'I', effect: 'rd ← rs1 ∧ SignedExt(IMM)' },
      { syntax: 'or rd, rs1, rs2', code: '33/6/00', format: 'R', effect: 'rd ← rs1 ∨ rs2' },
      { syntax: 'ori rd, rs1, IMM', code: '13/6', format: 'I', effect: 'rd ← rs1 ∨ SignedExt(IMM)' },
      { syntax: 'sll rd, rs1, rs2', code: '33/1/00', format: 'R', effect: 'rd ← rs1 << rs2' },
      { syntax: 'slli rd, rs1, IMM5', code: '13/1//00', format: 'I', effect: 'rd ← rs1 << IMM5' },
      { syntax: 'sra rd, rs1, rs2', code: '33/5/20', format: 'R', effect: 'rd ← rs1 >> rs2 (décalage arithmétique)' },
      { syntax: 'srai rd, rs1, IMM5', code: '13/5//20', format: 'I', effect: 'rd ← rs1 >> IMM5 (décalage arithmétique)' },
      { syntax: 'srl rd, rs1, rs2', code: '33/5/00', format: 'R', effect: 'rd ← rs1 >> rs2 (décalage logique)' },
      { syntax: 'srli rd, rs1, IMM5', code: '13/5//00', format: 'I', effect: 'rd ← rs1 >> IMM5 (décalage logique)' },
      { syntax: 'xor rd, rs1, rs2', code: '33/4/00', format: 'R', effect: 'rd ← rs1 ⊕ rs2' },
      { syntax: 'xori rd, rs1, IMM', code: '13/4', format: 'I', effect: 'rd ← rs1 ⊕ SignedExt(IMM)' },
      { syntax: 'not rd, rs1', code: '', format: 'P', effect: 'rd ← ¬rs1' },
    ],
  },
  {
    id: 'set',
    title: 'Instructions « set »',
    color: 'border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-300',
    rows: [
      { syntax: 'seqz rd, rs1', code: '', format: 'P', effect: 'rd = (rs1 == 0)' },
      { syntax: 'sgt rd, rs1, rs2', code: '', format: 'P', effect: 'rd = (rs1 > rs2)' },
      { syntax: 'sgtu rd, rs1, rs2', code: '', format: 'P', effect: 'rd = (rs1 > rs2) (non signé)' },
      { syntax: 'sgtz rd, rs1', code: '', format: 'P', effect: 'rd = (rs1 > 0)' },
      { syntax: 'slt rd, rs1, rs2', code: '33/2/00', format: 'R', effect: 'rd = (rs1 < rs2)' },
      { syntax: 'slti rd, rs1, IMM', code: '13/2', format: 'I', effect: 'rd = (rs1 < IMM)' },
      { syntax: 'sltiu rd, rs1, IMM', code: '13/3', format: 'I', effect: 'rd = (rs1 < IMM) (non signé)' },
      { syntax: 'sltu rd, rs1, rs2', code: '33/3/00', format: 'R', effect: 'rd = (rs1 < rs2) (non signé)' },
      { syntax: 'sltz rd, rs1', code: '', format: 'P', effect: 'rd = (rs1 < 0)' },
      { syntax: 'snez rd, rs1', code: '', format: 'P', effect: 'rd = (rs1 != 0)' },
    ],
  },
];

export const RISCV_ECALLS: {
  service: string;
  a7: number;
  input: string;
  output: string;
}[] = [
  { service: 'PrintInt', a7: 1, input: 'a0 : entier à afficher', output: '—' },
  { service: 'PrintString', a7: 4, input: 'a0 : adresse de la chaîne', output: '—' },
  { service: 'ReadInt', a7: 5, input: '—', output: 'a0 : entier lu' },
  { service: 'ReadString', a7: 8, input: 'a0 : adresse chaîne · a1 : max caractères', output: '—' },
  { service: 'Allocate', a7: 9, input: 'a0 : # octets à allouer dans le tas', output: 'a0 : adresse allouée' },
  { service: 'Exit', a7: 10, input: 'Arrêt du programme', output: '—' },
  { service: 'PrintChar', a7: 11, input: 'a0 : caractère à afficher', output: '—' },
  { service: 'ReadChar', a7: 12, input: '—', output: 'a0 : caractère lu' },
  { service: 'PrintUnsigned', a7: 36, input: 'a0 : entier non-signé à afficher', output: '—' },
  { service: 'RandSeed', a7: 40, input: 'a0 : indice RNG · a1 : noyau', output: '—' },
  { service: 'RandInt', a7: 41, input: 'a0 : indice du RNG à utiliser', output: 'a0 : entier aléatoire' },
];

export const RISCV_DIRECTIVES: { directive: string; desc: string }[] = [
  { directive: '.align IMM', desc: 'Aligne les données qui suivent sur 2^IMM octets (IMM ∈ [0, 3])' },
  { directive: '.ascii "cccccc"', desc: 'Stocke la chaîne "cccccc" en mémoire (sans \\0)' },
  { directive: '.asciz "cccccc"', desc: 'Stocke la chaîne "cccccc" terminée par \'\\0\' en mémoire' },
  { directive: '.byte b0, ..., bn', desc: 'Stocke les valeurs b_i sur 1 octet consécutivement' },
  { directive: '.data', desc: 'Stocke les éléments suivants dans le segment de données' },
  { directive: '.eqv nom valeur', desc: 'Remplace les occurrences de nom par valeur' },
  { directive: '.global lbl', desc: 'Déclare l’étiquette lbl comme visible à l’extérieur' },
  { directive: '.half h0, ..., hn', desc: 'Stocke les valeurs h_i sur 2 octets consécutivement' },
  { directive: '.space noctets', desc: 'Réserve noctets octets consécutivement en mémoire' },
  { directive: '.text', desc: 'Stocke les éléments suivants dans le segment de code' },
  { directive: '.word w0, ..., wn', desc: 'Stocke les valeurs w_i sur 4 octets consécutivement' },
];

export const RISCV_CONTROL_STRUCTURES: { title: string; cpp: string; asm: string }[] = [
  {
    title: 'if / then / else',
    cpp: `if (t0 == t1) {
    // Bloc 'then'
} else {
    // Bloc 'else'
}`,
    asm: `if:   bne t0, t1, else
then:
      # Bloc 'then'
      b endif
else:
      # Bloc 'else'
endif:`,
  },
  {
    title: 'if (A || B) / else',
    cpp: `if (t0 == t1 || t2 == t3) {
    // Bloc 'then'
} else {
    // Bloc 'else'
}`,
    asm: `if:   beq t0, t1, then
      beq t2, t3, then
      b else
then:
      # Bloc 'then'
      b endif
else:
      # Bloc 'else'
endif:`,
  },
  {
    title: 'if (A && B) / else',
    cpp: `if (t0 == t1 && t2 == t3) {
    // Bloc 'then'
} else {
    // Bloc 'else'
}`,
    asm: `if:   bne t0, t1, else
      bne t2, t3, else
then:
      # Bloc 'then'
      b endif
else:
      # Bloc 'else'
endif:`,
  },
  {
    title: 'while do',
    cpp: `while (t0 > t1) {
    // Bloc 'while'
}`,
    asm: `while: ble t0, t1, endwhile
do:
       # Bloc 'while'
       b while
endwhile:`,
  },
  {
    title: 'do while',
    cpp: `do {
    // Bloc 'do while'
} while (t0 != 0);`,
    asm: `do:
       # Bloc 'do while'
while: bnez t0, do`,
  },
  {
    title: 'for do',
    cpp: `for (t0 = 1; t0 < t1; ++t0) {
    // Bloc 'for'
}`,
    asm: `       li t0, 1
for:   bge t0, t1, endfor
do:
       # Bloc 'for'
       addi t0, t0, 1
       b for
endfor:`,
  },
];

export const RISCV_FORMATS: {
  type: string;
  fields: { bits: string; label: string; span: number }[];
}[] = [
  {
    type: 'R',
    fields: [
      { bits: '31..25', label: 'funct7', span: 7 },
      { bits: '24..20', label: 'rs2', span: 5 },
      { bits: '19..15', label: 'rs1', span: 5 },
      { bits: '14..12', label: 'funct3', span: 3 },
      { bits: '11..7', label: 'rd', span: 5 },
      { bits: '6..0', label: 'opcode', span: 7 },
    ],
  },
  {
    type: 'I',
    fields: [
      { bits: '31..20', label: 'imm[11:0]', span: 12 },
      { bits: '19..15', label: 'rs1', span: 5 },
      { bits: '14..12', label: 'funct3', span: 3 },
      { bits: '11..7', label: 'rd', span: 5 },
      { bits: '6..0', label: 'opcode', span: 7 },
    ],
  },
  {
    type: 'S',
    fields: [
      { bits: '31..25', label: 'imm[11:5]', span: 7 },
      { bits: '24..20', label: 'rs2', span: 5 },
      { bits: '19..15', label: 'rs1', span: 5 },
      { bits: '14..12', label: 'funct3', span: 3 },
      { bits: '11..7', label: 'imm[4:0]', span: 5 },
      { bits: '6..0', label: 'opcode', span: 7 },
    ],
  },
  {
    type: 'B',
    fields: [
      { bits: '31', label: '12', span: 1 },
      { bits: '30..25', label: 'imm[10:5]', span: 6 },
      { bits: '24..20', label: 'rs2', span: 5 },
      { bits: '19..15', label: 'rs1', span: 5 },
      { bits: '14..12', label: 'funct3', span: 3 },
      { bits: '11..8', label: 'imm[4:1]', span: 4 },
      { bits: '7', label: '11', span: 1 },
      { bits: '6..0', label: 'opcode', span: 7 },
    ],
  },
  {
    type: 'U',
    fields: [
      { bits: '31..12', label: 'imm[31:12]', span: 20 },
      { bits: '11..7', label: 'rd', span: 5 },
      { bits: '6..0', label: 'opcode', span: 7 },
    ],
  },
  {
    type: 'J',
    fields: [
      { bits: '31', label: '20', span: 1 },
      { bits: '30..21', label: 'imm[10:1]', span: 10 },
      { bits: '20', label: '11', span: 1 },
      { bits: '19..12', label: 'imm[19:12]', span: 8 },
      { bits: '11..7', label: 'rd', span: 5 },
      { bits: '6..0', label: 'opcode', span: 7 },
    ],
  },
];
