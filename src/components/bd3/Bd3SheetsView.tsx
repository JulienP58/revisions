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
import { Bd3ModuleId } from '../../types';
import { BD3_MODULE_COLORS, BD3_MODULE_MAP, BD3_MODULES } from '../../data/bd3/modules';
import { Bd3Sheet1 } from './sheets/Bd3Sheet1';
import { Bd3Sheet2 } from './sheets/Bd3Sheet2';
import { Bd3Sheet3 } from './sheets/Bd3Sheet3';
import { Bd3Sheet4 } from './sheets/Bd3Sheet4';
import { Bd3Sheet5 } from './sheets/Bd3Sheet5';
import { Bd3Sheet6 } from './sheets/Bd3Sheet6';

interface Bd3SheetsViewProps {
  selectedModule: Bd3ModuleId;
  onSelectModule: (id: Bd3ModuleId) => void;
  onStartModuleQuiz: (id: Bd3ModuleId) => void;
  onOpenMemo: () => void;
  onToggleCalc: () => void;
}

const BD3_TOC: Record<Bd3ModuleId, { id: string; label: string }[]> = {
  b1: [
    { id: 'b1-modeles', label: '01 · EA & Relationnel' },
    { id: 'b1-algebre', label: '02 · Algèbre & Venn' },
    { id: 'b1-sql', label: '03 · Patrons SQL' },
  ],
  b2: [
    { id: 'b2-df', label: '01 · Armstrong & Clés' },
    { id: 'b2-fn', label: '02 · 1FN à FNBCK' },
  ],
  b3: [
    { id: 'b3-qualite', label: '01 · SPI & SPDF' },
    { id: 'b3-algos', label: '02 · Bernstein vs FNBC' },
  ],
  b4: [
    { id: 'b4-stats', label: '01 · Pipeline & Stats' },
    { id: 'b4-couts', label: '02 · Coûts Opérateurs' },
    { id: 'b4-selectivite', label: '03 · Sélectivité & Heuristiques' },
  ],
  b5: [
    { id: 'b5-types', label: '01 · 5 Types d’Index' },
    { id: 'b5-bplus', label: '02 · Formules Arbres B+' },
    { id: 'b5-fig1', label: '03 · Fig. 1 Insertions' },
  ],
  b6: [
    { id: 'b6-acid', label: '01 · ACID' },
    { id: 'b6-serial', label: '02 · Conflits & Graphes' },
    { id: 'b6-protocoles', label: '03 · 2PL, S-2PL & QAQ' },
  ],
};

export const Bd3SheetsView: React.FC<Bd3SheetsViewProps> = ({
  selectedModule,
  onSelectModule,
  onStartModuleQuiz,
  onOpenMemo,
  onToggleCalc,
}) => {
  const [clozeMode, setClozeMode] = useState(false);
  const mod = BD3_MODULE_MAP[selectedModule];
  const colors = BD3_MODULE_COLORS[selectedModule];
  const currentIdx = BD3_MODULES.findIndex((m) => m.id === selectedModule);
  const prevMod = currentIdx > 0 ? BD3_MODULES[currentIdx - 1] : null;
  const nextMod = currentIdx < BD3_MODULES.length - 1 ? BD3_MODULES[currentIdx + 1] : null;
  const toc = BD3_TOC[selectedModule];

  const switchModule = (id: Bd3ModuleId) => {
    onSelectModule(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Fiches de Cours — Bases de Données 3 (TD 1 à TD 6)
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Synthèse complète du polycopié, schémas SVG (Venn, B+, graphes de précédence) et mini-exos corrigés.
          </p>
        </div>

        <button
          onClick={() => setClozeMode((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition cursor-pointer shadow-sm shrink-0 ${
            clozeMode
              ? 'bg-violet-600 text-white shadow-violet-500/25 hover:bg-violet-700'
              : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-violet-400'
          }`}
        >
          {clozeMode ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          {clozeMode ? 'Mode Sans Notes : ACTIF' : 'Activer Mode Sans Notes (à trous)'}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {BD3_MODULES.map((m) => {
          const active = m.id === selectedModule;
          return (
            <button
              key={m.id}
              onClick={() => switchModule(m.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                active
                  ? `${BD3_MODULE_COLORS[m.id].badge} shadow-sm`
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-violet-50/50 dark:hover:bg-slate-800'
              }`}
            >
              <span className="font-mono font-bold">{m.code}</span>
              <span>{m.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Sheet */}
      <article className="rounded-3xl border border-violet-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-9 shadow-sm space-y-7">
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
              {(selectedModule === 'b4' || selectedModule === 'b5') && (
                <button
                  onClick={onToggleCalc}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/35 bg-indigo-500/10 px-3 py-2 text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/20 transition cursor-pointer"
                >
                  <Calculator className="h-3.5 w-3.5" /> Calculatrice
                </button>
              )}
              <button
                onClick={onOpenMemo}
                className="inline-flex items-center gap-1.5 rounded-xl border border-fuchsia-500/35 bg-fuchsia-500/12 px-3.5 py-2 text-xs font-bold text-fuchsia-800 dark:text-fuchsia-300 hover:bg-fuchsia-500/20 transition cursor-pointer"
              >
                <BookMarked className="h-3.5 w-3.5" /> Mémo BD 3
              </button>
              <button
                onClick={() => onStartModuleQuiz(mod.id)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white hover:bg-violet-700 transition cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" /> QCM TD {mod.number}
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
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-violet-400 hover:text-violet-700 dark:hover:text-violet-400 transition"
              >
                {item.label}
              </a>
            ))}
          </div>
        </header>

        {selectedModule === 'b1' && <Bd3Sheet1 cloze={clozeMode} />}
        {selectedModule === 'b2' && <Bd3Sheet2 cloze={clozeMode} />}
        {selectedModule === 'b3' && <Bd3Sheet3 cloze={clozeMode} />}
        {selectedModule === 'b4' && <Bd3Sheet4 cloze={clozeMode} onOpenCalc={onToggleCalc} />}
        {selectedModule === 'b5' && <Bd3Sheet5 cloze={clozeMode} onOpenCalc={onToggleCalc} />}
        {selectedModule === 'b6' && <Bd3Sheet6 cloze={clozeMode} />}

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
              className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-700 transition cursor-pointer"
            >
              Fiche suivante : {nextMod.code} · {nextMod.shortTitle}
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={() => onStartModuleQuiz('b6')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-fuchsia-600 px-4 py-2 text-xs font-semibold text-white hover:bg-fuchsia-700 transition cursor-pointer"
            >
              Passer au QCM TD 6 <Play className="h-3.5 w-3.5" />
            </button>
          )}
        </footer>
      </article>
    </div>
  );
};
