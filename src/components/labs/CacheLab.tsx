import React, { useMemo, useState } from 'react';
import { Database, Play, RotateCcw, Sparkles } from 'lucide-react';
import { MathFormula } from '../MathText';

interface CacheLine {
  valid: boolean;
  tag: number | null;
  block: number | null;
  words: number[];
}

interface TraceStep {
  addr: number;
  block: number;
  index: number;
  tag: number;
  outcome: 'HIT' | 'MISS' | 'CONFLIT';
  evictedBlock: number | null;
  snapshot: CacheLine[];
}

function simulateDirectCache(addresses: number[], nBlocs: number, kWords: number): TraceStep[] {
  let cache: CacheLine[] = Array.from({ length: nBlocs }, () => ({
    valid: false,
    tag: null,
    block: null,
    words: [],
  }));

  return addresses.map((addr) => {
    const block = Math.floor(addr / kWords);
    const index = block % nBlocs;
    const tag = Math.floor(block / nBlocs);
    const cur = cache[index];

    let outcome: TraceStep['outcome'];
    let evictedBlock: number | null = null;

    if (cur.valid && cur.tag === tag) {
      outcome = 'HIT';
    } else {
      outcome = cur.valid ? 'CONFLIT' : 'MISS';
      evictedBlock = cur.valid ? cur.block : null;
      const startWord = block * kWords;
      cache = cache.map((line, i) =>
        i === index
          ? {
              valid: true,
              tag,
              block,
              words: Array.from({ length: kWords }, (_, w) => startWord + w),
            }
          : line
      );
    }

    return {
      addr,
      block,
      index,
      tag,
      outcome,
      evictedBlock,
      snapshot: cache.map((l) => ({ ...l })),
    };
  });
}

export const CacheLab: React.FC = () => {
  const [seqText, setSeqText] = useState('22, 26, 22, 26, 16, 4, 16, 18');
  const [nBlocs, setNBlocs] = useState(8);
  const [kWords, setKWords] = useState(1);
  const [stepIdx, setStepIdx] = useState(0); // 0 = empty, up to addresses.length

  // Prediction mode
  const [predictMode, setPredictMode] = useState(false);
  const [guessIndex, setGuessIndex] = useState('');
  const [guessTag, setGuessTag] = useState('');
  const [guessHit, setGuessHit] = useState<'HIT' | 'MISS'>('MISS');
  const [predictFeedback, setPredictFeedback] = useState<string | null>(null);

  // Wait states calculator
  const [fBus, setFBus] = useState(133);
  const [tRam, setTRam] = useState(25);
  const [h1, setH1] = useState(90);
  const [h2, setH2] = useState(80);

  const addresses = useMemo(
    () =>
      seqText
        .split(/[\s,;]+/)
        .map((s) => parseInt(s, 10))
        .filter((n) => !Number.isNaN(n) && n >= 0),
    [seqText]
  );

  const trace = useMemo(
    () => simulateDirectCache(addresses, nBlocs, kWords),
    [addresses, nBlocs, kWords]
  );

  const clampedStep = Math.min(stepIdx, trace.length);
  const activeLines: CacheLine[] =
    clampedStep === 0
      ? Array.from({ length: nBlocs }, () => ({ valid: false, tag: null, block: null, words: [] }))
      : trace[clampedStep - 1].snapshot;

  const doneTrace = trace.slice(0, clampedStep);
  const hits = doneTrace.filter((t) => t.outcome === 'HIT').length;
  const hitRate = doneTrace.length > 0 ? Math.round((hits / doneTrace.length) * 1000) / 10 : 0;
  const nextStep = clampedStep < trace.length ? trace[clampedStep] : null;

  const tBus = 1000 / fBus;
  const totalCycles = Math.ceil(tRam / tBus);
  const waitStates = Math.max(0, totalCycles - 1);
  const ramRatio = ((100 - h1) / 100) * ((100 - h2) / 100) * 100;

  const checkPrediction = () => {
    if (!nextStep) return;
    const isHitActual = nextStep.outcome === 'HIT';
    const okIdx = parseInt(guessIndex, 10) === nextStep.index;
    const okTag = parseInt(guessTag, 10) === nextStep.tag;
    const okHit = (guessHit === 'HIT') === isHitActual;
    if (okIdx && okTag && okHit) {
      setPredictFeedback(
        `Parfait ! Adresse ${nextStep.addr} → Index ${nextStep.index}, Tag ${nextStep.tag} (${nextStep.outcome}).`
      );
    } else {
      setPredictFeedback(
        `Pas tout à fait : Adresse ${nextStep.addr} → Bloc ${nextStep.block}, Index ${nextStep.index}, Tag ${nextStep.tag}, Résultat = ${nextStep.outcome}.`
      );
    }
    setStepIdx((s) => Math.min(trace.length, s + 1));
    setGuessIndex('');
    setGuessTag('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Database className="h-5 w-5 text-teal-500" /> Lab 7 — Cache Direct-Mapped & Wait States
          </h2>
          <p className="text-xs text-slate-500">
            Exécute Ex 7.5 pas à pas ou active le Mode Prédiction pour vérifier tes calculs d’Index, Tag et Hit/Miss !
          </p>
        </div>

        <label className="inline-flex items-center gap-2 rounded-xl border border-teal-500/30 bg-teal-500/10 px-3 py-1.5 text-xs font-semibold text-teal-700 dark:text-teal-300 cursor-pointer">
          <input
            type="checkbox"
            checked={predictMode}
            onChange={(e) => {
              setPredictMode(e.target.checked);
              setPredictFeedback(null);
            }}
            className="accent-teal-600"
          />
          Mode Prédiction (auto-test avant chaque accès)
        </label>
      </div>

      {/* Config */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="grid gap-3 md:grid-cols-3 text-xs">
          <div>
            <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
              Séquence d’adresses (mots)
            </label>
            <input
              type="text"
              value={seqText}
              onChange={(e) => {
                setSeqText(e.target.value);
                setStepIdx(0);
              }}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 font-mono text-xs"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
              Nombre de blocs (N_blocs)
            </label>
            <div className="flex gap-1.5">
              {[4, 8, 16].map((n) => (
                <button
                  key={n}
                  onClick={() => {
                    setNBlocs(n);
                    setStepIdx(0);
                  }}
                  className={`flex-1 rounded-xl border py-2 font-mono font-bold cursor-pointer ${
                    nBlocs === n
                      ? 'border-teal-600 bg-teal-600 text-white'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block font-bold text-slate-600 dark:text-slate-300 mb-1">
              Mots par bloc (K)
            </label>
            <div className="flex gap-1.5">
              {[1, 2, 4].map((k) => (
                <button
                  key={k}
                  onClick={() => {
                    setKWords(k);
                    setStepIdx(0);
                  }}
                  className={`flex-1 rounded-xl border py-2 font-mono font-bold cursor-pointer ${
                    kWords === k
                      ? 'border-teal-600 bg-teal-600 text-white'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {k} mot{k > 1 ? 's' : ''}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Access queue pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {trace.map((t, i) => {
            const done = i < clampedStep;
            const isNext = i === clampedStep;
            return (
              <span
                key={i}
                className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-bold transition ${
                  done
                    ? t.outcome === 'HIT'
                      ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : t.outcome === 'CONFLIT'
                      ? 'border-rose-500/40 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                      : 'border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300'
                    : isNext
                    ? 'border-indigo-500 bg-indigo-600 text-white scale-105 shadow-xs'
                    : 'border-slate-200 dark:border-slate-800 text-slate-400'
                }`}
              >
                {t.addr}
                {done && <span className="ml-1 text-[10px] opacity-80">{t.outcome[0]}</span>}
              </span>
            );
          })}
        </div>

        {/* Step Controls or Prediction Form */}
        {predictMode && nextStep ? (
          <div className="rounded-2xl border border-teal-500/30 bg-teal-50/50 dark:bg-teal-950/20 p-4 space-y-3">
            <p className="text-xs font-bold text-teal-800 dark:text-teal-200">
              Prochain accès : Adresse mot <span className="font-mono text-base">{nextStep.addr}</span> — Prédis sa ligne et son résultat :
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <input
                type="number"
                placeholder="Index ?"
                value={guessIndex}
                onChange={(e) => setGuessIndex(e.target.value)}
                className="w-24 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono"
              />
              <input
                type="number"
                placeholder="Tag ?"
                value={guessTag}
                onChange={(e) => setGuessTag(e.target.value)}
                className="w-24 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono"
              />
              <select
                value={guessHit}
                onChange={(e) => setGuessHit(e.target.value as 'HIT' | 'MISS')}
                className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono font-bold"
              >
                <option value="MISS">MISS / CONFLIT</option>
                <option value="HIT">HIT</option>
              </select>
              <button
                onClick={checkPrediction}
                className="rounded-xl bg-teal-600 px-4 py-2 font-bold text-white hover:bg-teal-700 cursor-pointer"
              >
                Valider & Avancer →
              </button>
            </div>
            {predictFeedback && (
              <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">{predictFeedback}</p>
            )}
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                disabled={clampedStep >= trace.length}
                onClick={() => setStepIdx((s) => Math.min(trace.length, s + 1))}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 disabled:opacity-40 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" /> Accès suivant ({clampedStep}/{trace.length})
              </button>
              <button
                onClick={() => setStepIdx(trace.length)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Tout exécuter
              </button>
              <button
                onClick={() => {
                  setStepIdx(0);
                  setPredictFeedback(null);
                }}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-500 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Vider le cache
              </button>
            </div>

            <div className="font-mono text-xs font-bold">
              Hits : <span className="text-emerald-600 dark:text-emerald-400">{hits}</span> / {doneTrace.length}{' '}
              <span className="text-indigo-600 dark:text-indigo-400">({hitRate} %)</span>
            </div>
          </div>
        )}
      </div>

      {/* Live Cache Table + Trace */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            État actuel du Cache ({nBlocs} lignes × {kWords} mot{kWords > 1 ? 's' : ''})
          </h3>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-center font-mono text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500">
                <tr>
                  <th className="p-2">Index</th>
                  <th className="p-2">Valid</th>
                  <th className="p-2">Tag</th>
                  <th className="p-2">Mots en cache</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {activeLines.map((line, idx) => {
                  const justTouched = clampedStep > 0 && trace[clampedStep - 1].index === idx;
                  return (
                    <tr
                      key={idx}
                      className={
                        justTouched
                          ? 'bg-indigo-500/12 font-bold'
                          : ''
                      }
                    >
                      <td className="p-2 font-bold text-slate-600 dark:text-slate-300">{idx}</td>
                      <td className="p-2">
                        <span
                          className={`rounded px-1.5 py-0.5 font-bold ${
                            line.valid
                              ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                          }`}
                        >
                          {line.valid ? '1' : '0'}
                        </span>
                      </td>
                      <td className="p-2">{line.tag !== null ? line.tag : '—'}</td>
                      <td className="p-2 text-indigo-600 dark:text-indigo-400">
                        {line.words.length ? `[${line.words.join(', ')}]` : '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Wait states + L1/L2 calculator */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-teal-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Calculateur Wait States & Hiérarchie L1 / L2
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="flex justify-between mb-1">
                <span>Fréquence Bus</span>
                <span className="font-mono font-bold">{fBus} MHz</span>
              </label>
              <input type="range" min={50} max={400} step={1} value={fBus} onChange={(e) => setFBus(Number(e.target.value))} className="w-full accent-teal-600" />
            </div>
            <div>
              <label className="flex justify-between mb-1">
                <span>Temps RAM</span>
                <span className="font-mono font-bold">{tRam} ns</span>
              </label>
              <input type="range" min={5} max={80} step={1} value={tRam} onChange={(e) => setTRam(Number(e.target.value))} className="w-full accent-teal-600" />
            </div>
            <div>
              <label className="flex justify-between mb-1">
                <span>Taux succès L1 (h₁)</span>
                <span className="font-mono font-bold">{h1} %</span>
              </label>
              <input type="range" min={50} max={99} step={1} value={h1} onChange={(e) => setH1(Number(e.target.value))} className="w-full accent-teal-600" />
            </div>
            <div>
              <label className="flex justify-between mb-1">
                <span>Taux succès L2 (h₂)</span>
                <span className="font-mono font-bold">{h2} %</span>
              </label>
              <input type="range" min={50} max={99} step={1} value={h2} onChange={(e) => setH2(Number(e.target.value))} className="w-full accent-teal-600" />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 space-y-2 text-xs">
            <MathFormula
              block
              tex={`T_{\\text{bus}} = \\frac{1}{${fBus}\\text{ MHz}} \\approx ${tBus.toFixed(2)}\\text{ ns} \\quad \\Rightarrow \\quad \\text{Cycles} = \\lceil ${tRam}/${tBus.toFixed(2)} \\rceil = ${totalCycles}`}
            />
            <div className="flex justify-between font-mono pt-1">
              <span>États d’attente (Wait States) :</span>
              <strong className="text-rose-600 dark:text-rose-400 text-sm">{waitStates} WS</strong>
            </div>
            <div className="flex justify-between font-mono">
              <span>Proportion d’accès atteignant la RAM :</span>
              <strong className="text-teal-600 dark:text-teal-400 text-sm">
                {ramRatio.toFixed(2)} %
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
