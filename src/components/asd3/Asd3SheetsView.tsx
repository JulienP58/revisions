import React, { useState } from 'react';
import {
  BookMarked,
  Calculator,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Hash,
  Play,
} from 'lucide-react';
import { Asd3ModuleId } from '../../types';
import { ASD3_MODULE_COLORS, ASD3_MODULE_MAP, ASD3_MODULES } from '../../data/asd3/modules';
import { Asd3Sheet1 } from './sheets/Asd3Sheet1';
import { Asd3Sheet2 } from './sheets/Asd3Sheet2';
import { Asd3Sheet3 } from './sheets/Asd3Sheet3';
import { Asd3Sheet4 } from './sheets/Asd3Sheet4';
import { Asd3Sheet5 } from './sheets/Asd3Sheet5';
import { Asd3Sheet6 } from './sheets/Asd3Sheet6';

interface Asd3SheetsViewProps {
  selectedModule: Asd3ModuleId;
  onSelectModule: (id: Asd3ModuleId) => void;
  onStartModuleQuiz: (id: Asd3ModuleId) => void;
  onOpenMemo: () => void;
  onToggleCalc: () => void;
}

const ASD3_TOC: Record<Asd3ModuleId, { id: string; label: string }[]> = {
  a1: [
    { id: 'a1-structures', label: '01 · Complexités & Dicho.' },
    { id: 'a1-denombrement', label: '02 · Tri Dénombrement' },
    { id: 'a1-arbres', label: '03 · Parcours & 1 Passe' },
  ],
  a2: [
    { id: 'a2-abr', label: '01 · ABR & Pièges' },
    { id: 'a2-ops', label: '02 · Coupure & Successeur' },
    { id: 'a2-proprietes', label: '03 · Plein, Reconst. & Quadtree' },
  ],
  a3: [
    { id: 'a3-rotations', label: '01 · Schémas des 4 Rotations' },
    { id: 'a3-code4', label: '02 · Code 4 Rotations O(1) & AVL' },
    { id: 'a3-preuves', label: '03 · Preuve h < 2log n & Θ(n)' },
  ],
  a4: [
    { id: 'a4-rep', label: '01 · Matrice vs Listes & BFS' },
    { id: 'a4-dag', label: '02 · DAG : s.noir & VoitRouge' },
    { id: 'a4-hh', label: '03 · Havel-Hakimi' },
  ],
  a5: [
    { id: 'a5-huffman', label: '01 · Arbre & Coût O(n log n)' },
    { id: 'a5-canonique', label: '02 · Fibonacci & Canonique' },
  ],
  a6: [
    { id: 'a6-rec', label: '01 · PLSSC : 2^n vs O(n²)' },
    { id: 'a6-bottomup', label: '02 · Bottom-Up & Reconstruction' },
  ],
};

export const Asd3SheetsView: React.FC<Asd3SheetsViewProps> = ({
  selectedModule,
  onSelectModule,
  onStartModuleQuiz,
  onOpenMemo,
  onToggleCalc,
}) => {
  const [clozeMode, setClozeMode] = useState(false);
  const mod = ASD3_MODULE_MAP[selectedModule];
  const colors = ASD3_MODULE_COLORS[selectedModule];
  const currentIdx = ASD3_MODULES.findIndex((m) => m.id === selectedModule);
  const prevMod = currentIdx > 0 ? ASD3_MODULES[currentIdx - 1] : null;
  const nextMod = currentIdx < ASD3_MODULES.length - 1 ? ASD3_MODULES[currentIdx + 1] : null;
  const toc = ASD3_TOC[selectedModule];

  const switchModule = (id: Asd3ModuleId) => {
    onSelectModule(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Fiches de Cours — ASD 3 (Feuilles 1 à 10)
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Pseudo-code officiel, schémas SVG, preuves de complexité et pièges classiques d’examen.
          </p>
        </div>

        <button
          onClick={() => setClozeMode((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition cursor-pointer shadow-sm shrink-0 ${
            clozeMode
              ? 'bg-sky-600 text-white shadow-sky-500/25 hover:bg-sky-700'
              : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-sky-400'
          }`}
        >
          {clozeMode ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          {clozeMode ? 'Mode Sans Notes : ACTIF' : 'Activer Mode Sans Notes (à trous)'}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {ASD3_MODULES.map((m) => {
          const active = m.id === selectedModule;
          return (
            <button
              key={m.id}
              onClick={() => switchModule(m.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                active
                  ? `${ASD3_MODULE_COLORS[m.id].badge} shadow-sm`
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-sky-50/50 dark:hover:bg-slate-800'
              }`}
            >
              <span className="font-mono font-bold">{m.code}</span>
              <span>{m.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Sheet */}
      <article className="rounded-3xl border border-sky-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-9 shadow-sm space-y-7">
        <header className="space-y-4 border-b border-slate-100 dark:border-slate-800 pb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <span className={`inline-flex items-center rounded-lg border px-2.5 py-0.5 font-mono text-xs font-bold ${colors.badge}`}>
                Chapitre {mod.number} · {mod.td}
              </span>
              <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                {mod.title}
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{mod.subtitle}</p>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              {(selectedModule === 'a1' || selectedModule === 'a2' || selectedModule === 'a5') && (
                <button
                  onClick={onToggleCalc}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/35 bg-indigo-500/10 px-3 py-2 text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/20 transition cursor-pointer"
                >
                  <Calculator className="h-3.5 w-3.5" /> Calculatrice
                </button>
              )}
              <button
                onClick={onOpenMemo}
                className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/35 bg-cyan-500/12 px-3.5 py-2 text-xs font-bold text-cyan-800 dark:text-cyan-300 hover:bg-cyan-500/20 transition cursor-pointer"
              >
                <BookMarked className="h-3.5 w-3.5" /> Mémo ASD 3
              </button>
              <button
                onClick={() => onStartModuleQuiz(mod.id)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-700 transition cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" /> QCM Chap. {mod.number}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
              <Hash className="h-3 w-3" /> Sommaire :
            </span>
            {toc.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-sky-400 hover:text-sky-700 dark:hover:text-sky-400 transition"
              >
                {item.label}
              </a>
            ))}
          </div>
        </header>

        {selectedModule === 'a1' && <Asd3Sheet1 cloze={clozeMode} onOpenCalc={onToggleCalc} />}
        {selectedModule === 'a2' && <Asd3Sheet2 cloze={clozeMode} onOpenCalc={onToggleCalc} />}
        {selectedModule === 'a3' && <Asd3Sheet3 cloze={clozeMode} />}
        {selectedModule === 'a4' && <Asd3Sheet4 cloze={clozeMode} />}
        {selectedModule === 'a5' && <Asd3Sheet5 cloze={clozeMode} onOpenCalc={onToggleCalc} />}
        {selectedModule === 'a6' && <Asd3Sheet6 cloze={clozeMode} />}

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800 pt-6">
          {prevMod ? (
            <button
              onClick={() => switchModule(prevMod.id)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" /> {prevMod.code} · {prevMod.shortTitle}
            </button>
          ) : (
            <div />
          )}

          {nextMod ? (
            <button
              onClick={() => switchModule(nextMod.id)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 transition cursor-pointer"
            >
              Fiche suivante : {nextMod.code} · {nextMod.shortTitle}
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={() => onStartModuleQuiz('a6')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 px-4 py-2 text-xs font-semibold text-white hover:bg-cyan-700 transition cursor-pointer"
            >
              Passer au QCM Prog. Dynamique <Play className="h-3.5 w-3.5" />
            </button>
          )}
        </footer>
      </article>
    </div>
  );
};
