import React, { useMemo, useState } from 'react';
import { AlertTriangle, GitCommitHorizontal, Zap } from 'lucide-react';

interface Inst {
  label: string;
  asm: string;
  op: 'alu' | 'lw' | 'sw' | 'branch';
  rd: string | null;
  srcs: string[];
}

interface Preset {
  id: string;
  name: string;
  desc: string;
  code: Inst[];
}

const PRESETS: Preset[] = [
  {
    id: 'ex72',
    name: 'TD 7 · Ex 7.2 (sub/and/or/add/slt)',
    desc: 'Toutes ALU : 3 nop sans forwarding (2 entre I1-I2, 1 entre I3-I4), mais 0 bulle avec forwarding !',
    code: [
      { label: 'I1', asm: 'sub x2, x1, x3', op: 'alu', rd: 'x2', srcs: ['x1', 'x3'] },
      { label: 'I2', asm: 'and x4, x2, x5', op: 'alu', rd: 'x4', srcs: ['x2', 'x5'] },
      { label: 'I3', asm: 'or  x8, x2, x6', op: 'alu', rd: 'x8', srcs: ['x2', 'x6'] },
      { label: 'I4', asm: 'add x9, x4, x2', op: 'alu', rd: 'x9', srcs: ['x4', 'x2'] },
      { label: 'I5', asm: 'slt x1, x6, x7', op: 'alu', rd: 'x1', srcs: ['x6', 'x7'] },
    ],
  },
  {
    id: 'load-use',
    name: 'Piège Load-Use (lw → add)',
    desc: 'Même AVEC forwarding, lw ne fournit x2 qu’après MEM : 1 bulle (STALL) reste obligatoire !',
    code: [
      { label: 'I1', asm: 'lw  x2, 0(x1)', op: 'lw', rd: 'x2', srcs: ['x1'] },
      { label: 'I2', asm: 'add x4, x2, x5', op: 'alu', rd: 'x4', srcs: ['x2', 'x5'] },
      { label: 'I3', asm: 'sub x6, x4, x3', op: 'alu', rd: 'x6', srcs: ['x4', 'x3'] },
      { label: 'I4', asm: 'or  x7, x6, x2', op: 'alu', rd: 'x7', srcs: ['x6', 'x2'] },
    ],
  },
  {
    id: 'raw-chain',
    name: 'Chaîne RAW + Double lw',
    desc: 'Observe la différence spectaculaire du nombre total de cycles avec vs sans forwarding.',
    code: [
      { label: 'I1', asm: 'lw  x5, 0(x1)', op: 'lw', rd: 'x5', srcs: ['x1'] },
      { label: 'I2', asm: 'lw  x6, 4(x1)', op: 'lw', rd: 'x6', srcs: ['x1'] },
      { label: 'I3', asm: 'add x7, x5, x6', op: 'alu', rd: 'x7', srcs: ['x5', 'x6'] },
      { label: 'I4', asm: 'sw  x7, 8(x1)', op: 'sw', rd: null, srcs: ['x7', 'x1'] },
    ],
  },
];

interface ScheduledRow {
  inst: Inst;
  ifCycle: number;
  idCycle: number;
  exCycle: number;
  memCycle: number;
  wbCycle: number;
  stallsBeforeId: number;
  fwdFrom: string[];
  rawHazards: string[];
}

function schedulePipeline(code: Inst[], forwarding: boolean): { rows: ScheduledRow[]; maxCycle: number; totalStalls: number } {
  const rows: ScheduledRow[] = [];
  let totalStalls = 0;

  for (let i = 0; i < code.length; i++) {
    const inst = code[i];
    const prev = rows[i - 1];
    const ifCycle = prev ? Math.max(prev.ifCycle + 1, prev.idCycle) : 1;
    // Ensure in-order ID after previous instruction leaves ID (or at least ifCycle + 1)
    const baseIdCycle = prev ? Math.max(ifCycle + 1, prev.exCycle) : 2;
    let idCycle = baseIdCycle;
    let exCycle = idCycle + 1;

    const fwdFrom: string[] = [];
    const rawHazards: string[] = [];
    let hazardStalls = 0;

    for (let j = i - 1; j >= 0; j--) {
      const producer = rows[j];
      if (!producer.inst.rd) continue;
      if (inst.srcs.includes(producer.inst.rd)) {
        const reg = producer.inst.rd;
        if (!forwarding) {
          // Without forwarding: consumer reads in ID at producer's WB cycle (write 1st half, read 2nd half)
          if (idCycle < producer.wbCycle) {
            rawHazards.push(`${producer.inst.label}→${inst.label} (${reg})`);
            idCycle = producer.wbCycle;
            exCycle = idCycle + 1;
          }
        } else {
          // With forwarding: ALU result ready after EX; LW result ready after MEM
          const readyCycle = producer.inst.op === 'lw' ? producer.memCycle + 1 : producer.exCycle + 1;
          if (exCycle < readyCycle) {
            rawHazards.push(`Load-Use ${producer.inst.label}→${inst.label} (${reg})`);
            exCycle = readyCycle;
          }
          if (producer.wbCycle > idCycle) {
            fwdFrom.push(
              `${producer.inst.label}(${producer.inst.op === 'lw' ? 'MEM' : 'EX'}→EX:${reg})`
            );
          }
        }
      }
    }

    hazardStalls = forwarding
      ? Math.max(0, exCycle - (idCycle + 1))
      : Math.max(0, idCycle - baseIdCycle);

    const memCycle = exCycle + 1;
    const wbCycle = memCycle + 1;
    totalStalls += hazardStalls;

    rows.push({
      inst,
      ifCycle,
      idCycle,
      exCycle,
      memCycle,
      wbCycle,
      stallsBeforeId: hazardStalls,
      fwdFrom,
      rawHazards,
    });
  }

  const maxCycle = rows.reduce((m, r) => Math.max(m, r.wbCycle), 5);
  return { rows, maxCycle, totalStalls };
}

const STAGE_STYLE: Record<string, string> = {
  IF: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
  ID: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
  EX: 'bg-amber-500/20 text-amber-800 dark:text-amber-300 border-amber-500/40',
  MEM: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30',
  WB: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  STALL: 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-dashed border-rose-500/40',
};

export const PipelineLab: React.FC = () => {
  const [presetId, setPresetId] = useState(PRESETS[0].id);
  const [forwarding, setForwarding] = useState(false);

  const preset = PRESETS.find((p) => p.id === presetId) || PRESETS[0];
  const sim = useMemo(() => schedulePipeline(preset.code, forwarding), [preset, forwarding]);
  const cycles = Array.from({ length: sim.maxCycle }, (_, i) => i + 1);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <GitCommitHorizontal className="h-5 w-5 text-teal-500" /> Lab 6 — Simulateur Pipeline 5 Étages & Forwarding
          </h2>
          <p className="text-xs text-slate-500">
            Active ou désactive le Forwarding pour voir les bulles (<code className="font-mono">STALL/nop</code>) et le piège Load-Use en direct.
          </p>
        </div>

        <button
          onClick={() => setForwarding((f) => !f)}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer shadow-sm ${
            forwarding
              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
              : 'bg-rose-600 text-white hover:bg-rose-700'
          }`}
        >
          <Zap className="h-4 w-4" />
          Forwarding : {forwarding ? 'ACTIVÉ (EX→EX / MEM→EX)' : 'DÉSACTIVÉ (nop requis)'}
        </button>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            onClick={() => setPresetId(p.id)}
            className={`rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
              p.id === preset.id
                ? 'border-teal-500 bg-teal-600 text-white'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      {/* Summary Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-3.5 text-xs">
        <p className="text-slate-600 dark:text-slate-300">{preset.desc}</p>
        <div className="flex items-center gap-4 font-mono">
          <span>
            Cycles totaux : <strong className="text-indigo-600 dark:text-indigo-400 text-sm">{sim.maxCycle}</strong>
          </span>
          <span>
            Bulles (STALL) :{' '}
            <strong className={`text-sm ${sim.totalStalls > 0 ? 'text-rose-500' : 'text-emerald-500'}`}>
              {sim.totalStalls}
            </strong>
          </span>
        </div>
      </div>

      {/* Space-time table */}
      <div className="overflow-x-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm">
        <table className="w-full border-separate border-spacing-1 text-center font-mono text-xs">
          <thead>
            <tr>
              <th className="p-2 text-left text-slate-500 min-w-[165px]">Instruction</th>
              {cycles.map((c) => (
                <th key={c} className="p-1.5 text-[11px] text-slate-400 min-w-[44px]">
                  C{c}
                </th>
              ))}
              <th className="p-2 text-left text-slate-500 min-w-[160px]">Dépendances / Fwd</th>
            </tr>
          </thead>
          <tbody>
            {sim.rows.map((row) => (
              <tr key={row.inst.label}>
                <td className="rounded-lg bg-slate-50 dark:bg-slate-950/60 px-2.5 py-2 text-left font-bold text-slate-800 dark:text-slate-200 whitespace-nowrap">
                  <span className="text-teal-600 dark:text-teal-400 mr-1.5">{row.inst.label}:</span>
                  {row.inst.asm}
                </td>
                {cycles.map((c) => {
                  let stage = '';
                  if (c === row.ifCycle) stage = 'IF';
                  else if (c === row.idCycle) stage = 'ID';
                  else if (c === row.exCycle) stage = 'EX';
                  else if (c === row.memCycle) stage = 'MEM';
                  else if (c === row.wbCycle) stage = 'WB';
                  else if (c > row.ifCycle && c < row.exCycle) stage = 'STALL';

                  return (
                    <td key={c} className="p-0.5">
                      {stage && (
                        <div className={`rounded-lg border py-1.5 text-[11px] font-extrabold ${STAGE_STYLE[stage]}`}>
                          {stage === 'STALL' ? 'nop' : stage}
                        </div>
                      )}
                    </td>
                  );
                })}
                <td className="px-2 py-1 text-left font-sans text-[11px]">
                  {row.rawHazards.length > 0 && (
                    <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400 font-semibold mr-2">
                      <AlertTriangle className="h-3 w-3" /> {row.rawHazards.join(', ')}
                    </span>
                  )}
                  {forwarding && row.fwdFrom.length > 0 && (
                    <span className="text-emerald-600 dark:text-emerald-400 font-mono">
                      ⚡ {row.fwdFrom.join(', ')}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
