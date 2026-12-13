import React, { useState } from 'react';
import { CheckCircle2, Cpu, Sparkles } from 'lucide-react';

type Pc8Instruction = 'inc' | 'dec' | 'isz0' | 'isz1' | 'jmp' | 'stp' | 'clr';

interface InstSpec {
  id: Pc8Instruction;
  asm: string;
  opcode: string;
  desc: string;
  signals: {
    enableWrite: 0 | 1;
    IncOrDec: '0 (+1)' | '1 (-1)' | 'X';
    isJmp: 0 | 1;
    isIsz: 0 | 1;
    isStp: 0 | 1;
    isClr: 0 | 1;
  };
  eq0: 0 | 1;
  nextPc: string;
  activeBlocks: string[];
}

const INSTRUCTIONS: Record<Pc8Instruction, InstSpec> = {
  inc: {
    id: 'inc',
    asm: 'inc $r1',
    opcode: '000',
    desc: 'Lit $r1 (MUX), calcule $r1 + 1 dans l’ALU, réécrit $r1 (Décodeur + enableWrite=1), PC ← PC + 1.',
    signals: { enableWrite: 1, IncOrDec: '0 (+1)', isJmp: 0, isIsz: 0, isStp: 0, isClr: 0 },
    eq0: 0,
    nextPc: 'PC + 1',
    activeBlocks: ['pc', 'ctrl', 'reg', 'alu', 'next'],
  },
  dec: {
    id: 'dec',
    asm: 'dec $r2',
    opcode: '001',
    desc: 'Lit $r2 (MUX), calcule $r2 - 1 dans l’ALU (IncOrDec=1), réécrit $r2, PC ← PC + 1.',
    signals: { enableWrite: 1, IncOrDec: '1 (-1)', isJmp: 0, isIsz: 0, isStp: 0, isClr: 0 },
    eq0: 0,
    nextPc: 'PC + 1',
    activeBlocks: ['pc', 'ctrl', 'reg', 'alu', 'next'],
  },
  isz0: {
    id: 'isz0',
    asm: 'isz $r0 (si $r0 ≠ 0)',
    opcode: '010',
    desc: 'Teste $r0 dans l’ALU : comme $r0 ≠ 0, eq0 = 0 ⇒ pas de saut, PC ← PC + 1. Pas d’écriture registre.',
    signals: { enableWrite: 0, IncOrDec: 'X', isJmp: 0, isIsz: 1, isStp: 0, isClr: 0 },
    eq0: 0,
    nextPc: 'PC + 1',
    activeBlocks: ['pc', 'ctrl', 'reg', 'alu', 'next'],
  },
  isz1: {
    id: 'isz1',
    asm: 'isz $r0 (si $r0 == 0)',
    opcode: '010',
    desc: 'Teste $r0 dans l’ALU : $r0 == 0 ⇒ eq0 = 1 ET isIsz = 1 ⇒ nextAddrLogic saute une instruction (PC ← PC + 2) !',
    signals: { enableWrite: 0, IncOrDec: 'X', isJmp: 0, isIsz: 1, isStp: 0, isClr: 0 },
    eq0: 1,
    nextPc: 'PC + 2 (Skip !)',
    activeBlocks: ['pc', 'ctrl', 'reg', 'alu', 'next'],
  },
  jmp: {
    id: 'jmp',
    asm: 'jmp Imm5',
    opcode: '011',
    desc: 'Saut inconditionnel : isJmp = 1 dirige directement Imm5 vers le PC au prochain front CLOCK.',
    signals: { enableWrite: 0, IncOrDec: 'X', isJmp: 1, isIsz: 0, isStp: 0, isClr: 0 },
    eq0: 0,
    nextPc: 'Imm5',
    activeBlocks: ['pc', 'ctrl', 'next'],
  },
  stp: {
    id: 'stp',
    asm: 'stp (Stop)',
    opcode: '100',
    desc: 'Arrêt du processeur : isStp = 1 fige le PC sur l’adresse courante et enableWrite = 0.',
    signals: { enableWrite: 0, IncOrDec: 'X', isJmp: 0, isIsz: 0, isStp: 1, isClr: 0 },
    eq0: 0,
    nextPc: 'PC (figé)',
    activeBlocks: ['pc', 'ctrl', 'next'],
  },
  clr: {
    id: 'clr',
    asm: 'clr $r1 [Extension]',
    opcode: '101',
    desc: 'Nouvelle instruction (Format R : 101 | ri | 00) ! Controller active enableWrite=1 et isClr=1 (sortie 5 du décodeur). Le MUX 2→1 ajouté dans l’ALU sélectionne la constante 00 ! RAM, RegFile et nextAddrLogic restent inchangés.',
    signals: { enableWrite: 1, IncOrDec: 'X', isJmp: 0, isIsz: 0, isStp: 0, isClr: 1 },
    eq0: 0,
    nextPc: 'PC + 1',
    activeBlocks: ['pc', 'ctrl', 'reg', 'alu', 'next'],
  },
};

export const HamiltonLab: React.FC = () => {
  const [selected, setSelected] = useState<Pc8Instruction>('clr');
  const [clrModEnabled, setClrModEnabled] = useState(true);

  const spec = INSTRUCTIONS[selected];
  const isClrView = selected === 'clr';

  const blockStyle = (id: string) => {
    const active = spec.activeBlocks.includes(id);
    const modifiedForClr = isClrView && clrModEnabled && (id === 'ctrl' || id === 'alu');
    if (modifiedForClr) {
      return 'fill-violet-500/20 stroke-violet-500';
    }
    if (active) {
      return 'fill-indigo-500/12 stroke-indigo-500';
    }
    return 'fill-slate-100 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Cpu className="h-5 w-5 text-violet-500" /> Lab 5 — Processeur Hamilton PC-8 & Ajout d’Instruction
          </h2>
          <p className="text-xs text-slate-500">
            Choisis une instruction pour visualiser les signaux de contrôle, les 5 blocs actifs et les modifications exactes pour <code className="font-mono font-bold">clr i</code>.
          </p>
        </div>

        <label className="inline-flex items-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300 cursor-pointer">
          <input
            type="checkbox"
            checked={clrModEnabled}
            onChange={(e) => setClrModEnabled(e.target.checked)}
            className="accent-violet-600"
          />
          Afficher le matériel ajouté pour `clr i` (fil `isClr` + MUX ALU)
        </label>
      </div>

      {/* Instruction selector */}
      <div className="flex flex-wrap gap-2">
        {(Object.values(INSTRUCTIONS) as InstSpec[]).map((ins) => (
          <button
            key={ins.id}
            onClick={() => setSelected(ins.id)}
            className={`rounded-xl border px-3 py-2 font-mono text-xs font-bold transition cursor-pointer ${
              selected === ins.id
                ? ins.id === 'clr'
                  ? 'border-violet-600 bg-violet-600 text-white shadow-sm'
                  : 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-violet-400'
            }`}
          >
            {ins.asm} <span className="opacity-70">({ins.opcode})</span>
          </button>
        ))}
      </div>

      {/* Datapath SVG */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        <svg viewBox="0 0 820 310" className="w-full h-auto">
          <defs>
            <marker id="pc8-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 Z" fill="#6366f1" />
            </marker>
            <marker id="pc8-clr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 Z" fill="#8b5cf6" />
            </marker>
          </defs>

          {/* Block 1: PC + RAM */}
          <rect x="20" y="30" width="150" height="110" rx="14" className={blockStyle('pc')} strokeWidth="2.5" />
          <text x="95" y="58" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold font-mono">1. PC + RAM</text>
          <text x="95" y="80" textAnchor="middle" className="fill-slate-500 text-[11px] font-mono">op = {spec.opcode}</text>
          <text x="95" y="98" textAnchor="middle" className="fill-slate-500 text-[11px] font-mono">ri / Imm5</text>
          <text x="95" y="122" textAnchor="middle" className="fill-emerald-600 text-[10px] font-bold">
            {isClrView ? 'INCHANGÉ pour clr' : 'Fetch instruction'}
          </text>

          {/* Block 2: Controller */}
          <rect x="230" y="20" width="170" height="110" rx="14" className={blockStyle('ctrl')} strokeWidth="2.5" />
          <text x="315" y="45" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold font-mono">2. Controller</text>
          <text x="315" y="65" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">Décodeur d’opcode</text>
          <text x="315" y="85" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[10px] font-mono">
            enWr={spec.signals.enableWrite} · isJmp={spec.signals.isJmp}
          </text>
          <text x="315" y="102" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[10px] font-mono">
            isIsz={spec.signals.isIsz} · isStp={spec.signals.isStp}
          </text>
          {clrModEnabled && (
            <text x="315" y="119" textAnchor="middle" className="fill-violet-600 dark:fill-violet-400 text-[10px] font-bold font-mono">
              + OR(enWr) & sortie5: isClr={spec.signals.isClr}
            </text>
          )}

          {/* Block 3: RegFile */}
          <rect x="230" y="170" width="170" height="115" rx="14" className={blockStyle('reg')} strokeWidth="2.5" />
          <text x="315" y="196" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold font-mono">3. RegFile</text>
          <text x="315" y="216" textAnchor="middle" className="fill-slate-500 text-[10px]">Lecture : MUX ($ri)</text>
          <text x="315" y="233" textAnchor="middle" className="fill-slate-500 text-[10px]">Écriture : Décodeur + en</text>
          <text x="315" y="252" textAnchor="middle" className="fill-slate-400 text-[10px] font-mono">CLOCK = quand | en = qui</text>
          <text x="315" y="272" textAnchor="middle" className="fill-emerald-600 text-[10px] font-bold">
            {isClrView ? 'INCHANGÉ pour clr' : spec.signals.enableWrite ? 'Écriture active' : 'Lecture seule'}
          </text>

          {/* Block 4: ALU */}
          <rect x="470" y="155" width="160" height="130" rx="14" className={blockStyle('alu')} strokeWidth="2.5" />
          <text x="550" y="180" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold font-mono">4. ALU</text>
          <text x="550" y="200" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
            Calcul : {spec.signals.IncOrDec}
          </text>
          <text x="550" y="218" textAnchor="middle" className="fill-amber-600 text-[10px] font-mono font-bold">
            Drapeau eq0 = {spec.eq0}
          </text>
          {clrModEnabled && (
            <g>
              <rect x="485" y="232" width="130" height="40" rx="8" className="fill-violet-500/20 stroke-violet-500" strokeDasharray="3 2" />
              <text x="550" y="249" textAnchor="middle" className="fill-violet-700 dark:fill-violet-300 text-[10px] font-bold font-mono">
                + MUX 2→1 (isClr)
              </text>
              <text x="550" y="264" textAnchor="middle" className="fill-violet-600 dark:fill-violet-300 text-[9px] font-mono">
                0: normal | 1: const 00
              </text>
            </g>
          )}

          {/* Block 5: nextAddrLogic */}
          <rect x="655" y="30" width="145" height="110" rx="14" className={blockStyle('next')} strokeWidth="2.5" />
          <text x="727" y="56" textAnchor="middle" className="fill-slate-900 dark:fill-white text-xs font-bold font-mono">5. nextAddrLogic</text>
          <text x="727" y="82" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-xs font-bold font-mono">
            → {spec.nextPc}
          </text>
          <text x="727" y="106" textAnchor="middle" className="fill-slate-400 text-[9px]">PC+1 | PC+2 | Imm5 | figé</text>
          <text x="727" y="125" textAnchor="middle" className="fill-emerald-600 text-[10px] font-bold">
            {isClrView ? 'INCHANGÉ pour clr' : 'Maj PC au CLOCK'}
          </text>

          {/* Wiring */}
          <line x1="170" y1="75" x2="225" y2="75" stroke="#6366f1" strokeWidth="2" markerEnd="url(#pc8-arr)" />
          <line x1="170" y1="115" x2="225" y2="210" stroke="#6366f1" strokeWidth="2" markerEnd="url(#pc8-arr)" />
          <line x1="400" y1="220" x2="465" y2="220" stroke="#6366f1" strokeWidth="2" markerEnd="url(#pc8-arr)" />
          <line x1="400" y1="70" x2="650" y2="70" stroke="#6366f1" strokeWidth="2" markerEnd="url(#pc8-arr)" />
          <line x1="630" y1="190" x2="710" y2="144" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#pc8-arr)" />
          <text x="688" y="176" className="fill-amber-600 text-[10px] font-mono font-bold">eq0</text>

          {/* Writeback from ALU to RegFile */}
          <path d="M 550 285 L 550 302 L 315 302 L 315 290" fill="none" stroke={spec.signals.enableWrite ? '#10b981' : '#cbd5e1'} strokeWidth="2" markerEnd="url(#pc8-arr)" />
          <text x="435" y="298" textAnchor="middle" className="fill-emerald-600 text-[10px] font-mono font-bold">
            {spec.signals.isClr ? '00 → $ri' : 'Résultat → $ri'}
          </text>

          {/* Extra wire isClr from Controller to ALU */}
          {clrModEnabled && (
            <>
              <path
                d="M 400 112 L 550 112 L 550 150"
                fill="none"
                stroke="#8b5cf6"
                strokeWidth={spec.signals.isClr ? '3.5' : '2'}
                strokeDasharray="5 3"
                markerEnd="url(#pc8-clr)"
              />
              <text x="480" y="105" textAnchor="middle" className="fill-violet-600 dark:fill-violet-400 text-[11px] font-mono font-bold">
                + fil isClr ({spec.signals.isClr})
              </text>
            </>
          )}
        </svg>

        <div className="rounded-2xl border border-indigo-500/25 bg-indigo-50/50 dark:bg-indigo-950/25 p-4 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
          <p className="font-bold text-indigo-700 dark:text-indigo-300">
            Trace du cycle pour <code className="font-mono">{spec.asm}</code> :
          </p>
          <p className="mt-1 leading-relaxed">{spec.desc}</p>
        </div>
      </div>

      {/* RISC-V jal checklist (TD 6) */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-violet-500" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Mémo Express TD 6 — Ajouter <code className="font-mono">jal rd, Imm20</code> sur RISC-V mono-cycle
          </h3>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-3 text-xs">
          {[
            { t: '1. Signal Jump', d: 'Sorti par le décodeur de contrôle lorsque l’opcode est celui de jal.' },
            { t: '2. MUX dans l’IFU', d: 'Choisit la cible de saut PC + SignExt(Imm20 << 1) pour mettre à jour PC.' },
            { t: '3. MUX MemtoReg (2→3)', d: 'Ajoute une 3e entrée pour écrire PC + 4 dans le registre rd (RegWr = 1).' },
          ].map((c) => (
            <div key={c.t} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3 space-y-1">
              <p className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> {c.t}
              </p>
              <p className="text-slate-600 dark:text-slate-400">{c.d}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
