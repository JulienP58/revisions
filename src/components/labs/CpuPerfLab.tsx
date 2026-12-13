import React, { useState } from 'react';
import { AlertTriangle, Gauge, Sparkles } from 'lucide-react';
import { MathFormula } from '../MathText';

interface MachineState {
  name: string;
  nInstM: number; // in millions
  cpi: number;
  freqMhz: number;
  cost: number;
}

export const CpuPerfLab: React.FC = () => {
  const [mA, setMA] = useState<MachineState>({
    name: 'Machine A',
    nInstM: 100,
    cpi: 2.0,
    freqMhz: 100, // T_clk = 10ns (Ex 1.3!)
    cost: 1200,
  });
  const [mB, setMB] = useState<MachineState>({
    name: 'Machine B',
    nInstM: 100,
    cpi: 1.2,
    freqMhz: 50, // T_clk = 20ns (Ex 1.3!)
    cost: 1500,
  });

  const calc = (m: MachineState) => {
    const tClkNs = 1000 / m.freqMhz;
    const cyclesM = m.nInstM * m.cpi;
    const tExec = cyclesM / m.freqMhz; // (10^6) / (10^6) = seconds!
    const mips = m.freqMhz / m.cpi;
    const perf = 1 / tExec;
    const rentabilite = 1 / (tExec * m.cost);
    return { tClkNs, cyclesM, tExec, mips, perf, rentabilite };
  };

  const rA = calc(mA);
  const rB = calc(mB);

  const aIsFaster = rA.tExec <= rB.tExec;
  const speedup = aIsFaster ? rB.tExec / rA.tExec : rA.tExec / rB.tExec;
  const mipsParadox =
    (rA.tExec < rB.tExec && rA.mips < rB.mips) ||
    (rB.tExec < rA.tExec && rB.mips < rA.mips);

  const loadEx13 = () => {
    setMA({ name: 'Machine A', nInstM: 100, cpi: 2.0, freqMhz: 100, cost: 1200 });
    setMB({ name: 'Machine B', nInstM: 100, cpi: 1.2, freqMhz: 50, cost: 1500 });
  };

  const loadMipsTrap = () => {
    // Same 1000 MHz CPU, Compiler A vs Compiler B
    // A: 100M inst, CPI=2.0 -> T=0.20s, MIPS=500
    // B: 180M inst, CPI=1.5 -> T=0.27s (SLOWER!), MIPS=666.7 (HIGHER!)
    setMA({ name: 'Compilateur A', nInstM: 100, cpi: 2.0, freqMhz: 1000, cost: 1000 });
    setMB({ name: 'Compilateur B', nInstM: 180, cpi: 1.5, freqMhz: 1000, cost: 1000 });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Gauge className="h-5 w-5 text-indigo-500" /> Lab 1 — Comparateur CPU & Paradoxe MIPS
          </h2>
          <p className="text-xs text-slate-500">
            Modifie N_inst, CPI, Fréquence et Coût en direct pour voir T_exec, Accélération, MIPS et Rentabilité.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={loadEx13}
            className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/20 cursor-pointer"
          >
            Preset Ex 1.3 (TD 1)
          </button>
          <button
            onClick={loadMipsTrap}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 cursor-pointer"
          >
            <AlertTriangle className="h-3.5 w-3.5" /> Déclencher le Piège MIPS
          </button>
        </div>
      </div>

      {mipsParadox && (
        <div className="flex items-start gap-3 rounded-2xl border border-rose-500/40 bg-rose-50/80 dark:bg-rose-950/35 p-4 text-xs sm:text-sm text-rose-900 dark:text-rose-200">
          <AlertTriangle className="h-5 w-5 shrink-0 text-rose-500 mt-0.5" />
          <div>
            <strong>Piège MIPS détecté !</strong> La machine la plus rapide en temps réel (
            <strong>{aIsFaster ? mA.name : mB.name}</strong>) a pourtant un score{' '}
            <strong>MIPS inférieur</strong> ({(aIsFaster ? rA.mips : rB.mips).toFixed(1)} vs{' '}
            {(aIsFaster ? rB.mips : rA.mips).toFixed(1)} MIPS) ! Les MIPS ignorent le nombre total
            d’instructions <MathFormula tex="N_{\text{inst}}" />.
          </div>
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        {[
          { state: mA, set: setMA, res: rA, accent: 'indigo' },
          { state: mB, set: setMB, res: rB, accent: 'sky' },
        ].map(({ state, set, res, accent }) => (
          <div
            key={accent}
            className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{state.name}</h3>
              <span className="font-mono text-xs font-semibold text-slate-500">
                T_horloge = {res.tClkNs.toFixed(2)} ns
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span>N_inst (millions d’instructions)</span>
                  <span className="font-mono font-bold">{state.nInstM} M</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={300}
                  step={10}
                  value={state.nInstM}
                  onChange={(e) => set({ ...state, nInstM: Number(e.target.value) })}
                  className="w-full accent-indigo-600"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span>CPI moyen</span>
                  <span className="font-mono font-bold">{state.cpi.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={5}
                  step={0.1}
                  value={state.cpi}
                  onChange={(e) => set({ ...state, cpi: Number(e.target.value) })}
                  className="w-full accent-indigo-600"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span>Fréquence f (MHz)</span>
                  <span className="font-mono font-bold">{state.freqMhz} MHz</span>
                </div>
                <input
                  type="range"
                  min={25}
                  max={2000}
                  step={25}
                  value={state.freqMhz}
                  onChange={(e) => set({ ...state, freqMhz: Number(e.target.value) })}
                  className="w-full accent-indigo-600"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span>Coût (€)</span>
                  <span className="font-mono font-bold">{state.cost} €</span>
                </div>
                <input
                  type="range"
                  min={200}
                  max={3000}
                  step={100}
                  value={state.cost}
                  onChange={(e) => set({ ...state, cost: Number(e.target.value) })}
                  className="w-full accent-indigo-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 rounded-2xl bg-slate-50 dark:bg-slate-950/60 p-3 text-center">
              <div>
                <p className="text-[10px] uppercase text-slate-400">T_exec</p>
                <p className="font-mono text-sm font-extrabold text-indigo-600 dark:text-indigo-400">
                  {res.tExec.toFixed(3)} s
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase text-slate-400">MIPS</p>
                <p className="font-mono text-sm font-bold text-slate-800 dark:text-slate-200">
                  {res.mips.toFixed(1)}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase text-slate-400">Cycles</p>
                <p className="font-mono text-sm font-bold text-slate-800 dark:text-slate-200">
                  {res.cyclesM.toFixed(0)} M
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Verdict */}
      <div className="rounded-3xl border border-indigo-500/25 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-indigo-500" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Verdict en direct : {aIsFaster ? mA.name : mB.name} est{' '}
              <span className="text-indigo-600 dark:text-indigo-400">
                {speedup.toFixed(2)}× plus rapide
              </span>{' '}
              ({Math.round((speedup - 1) * 100)} % plus rapide)
            </h3>
          </div>
          <span className="font-mono text-xs text-slate-500">
            Meilleure rentabilité :{' '}
            <strong className="text-emerald-600 dark:text-emerald-400">
              {rA.rentabilite >= rB.rentabilite ? mA.name : mB.name}
            </strong>
          </span>
        </div>

        {/* Visual bar comparison */}
        <div className="space-y-2 text-xs">
          {[
            { name: mA.name, val: rA.tExec, color: 'bg-indigo-500' },
            { name: mB.name, val: rB.tExec, color: 'bg-sky-500' },
          ].map((b) => {
            const max = Math.max(rA.tExec, rB.tExec, 0.001);
            return (
              <div key={b.name} className="space-y-1">
                <div className="flex justify-between font-mono">
                  <span>{b.name} (plus court = mieux)</span>
                  <span>{b.val.toFixed(3)} s</span>
                </div>
                <div className="h-3 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${b.color}`}
                    style={{ width: `${(b.val / max) * 100}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
