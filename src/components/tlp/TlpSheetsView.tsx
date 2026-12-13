import React, { useState } from 'react';
import {
  BookMarked,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Hash,
  Play,
} from 'lucide-react';
import { TlpModuleId } from '../../types';
import { TLP_MODULE_COLORS, TLP_MODULE_MAP, TLP_MODULES } from '../../data/tlp/modules';
import { TlpSheet1 } from './sheets/TlpSheet1';
import { TlpSheet2 } from './sheets/TlpSheet2';
import { TlpSheet3 } from './sheets/TlpSheet3';
import { TlpSheet4 } from './sheets/TlpSheet4';

interface TlpSheetsViewProps {
  selectedModule: TlpModuleId;
  onSelectModule: (id: TlpModuleId) => void;
  onStartModuleQuiz: (id: TlpModuleId) => void;
  onOpenMemo: () => void;
}

const TLP_TOC: Record<TlpModuleId, { id: string; label: string }[]> = {
  t1: [
    { id: 't1-relations', label: '01 · Relations & Ordres' },
    { id: 't1-treillis', label: '02 · Hasse & Treillis' },
    { id: 't1-bienfonde', label: '03 · Bien-fondé & Dense' },
  ],
  t2: [
    { id: 't2-inductive', label: '01 · Déf. Inductive' },
    { id: 't2-kleene', label: '02 · Opérateur F & Kleene' },
    { id: 't2-induction', label: '03 · Induction & Voitures' },
    { id: 't2-abr', label: '04 · Arbres & ABR' },
  ],
  t3: [
    { id: 't3-subs', label: '01 · Substitutions' },
    { id: 't3-algo', label: '02 · Les 6 Règles Unif' },
    { id: 't3-exemples', label: '03 · MGU, Clash & Cyclicité' },
  ],
  t4: [
    { id: 't4-notions', label: '01 · Clôtures & FN' },
    { id: 't4-terminaison', label: '02 · Mesures & Length-Lex' },
    { id: 't4-newman', label: '03 · Paires critiques & Newman' },
    { id: 't4-termes', label: '04 · Peano & Dérivée' },
  ],
};

export const TlpSheetsView: React.FC<TlpSheetsViewProps> = ({
  selectedModule,
  onSelectModule,
  onStartModuleQuiz,
  onOpenMemo,
}) => {
  const [clozeMode, setClozeMode] = useState(false);
  const mod = TLP_MODULE_MAP[selectedModule];
  const colors = TLP_MODULE_COLORS[selectedModule];
  const currentIdx = TLP_MODULES.findIndex((m) => m.id === selectedModule);
  const prevMod = currentIdx > 0 ? TLP_MODULES[currentIdx - 1] : null;
  const nextMod = currentIdx < TLP_MODULES.length - 1 ? TLP_MODULES[currentIdx + 1] : null;
  const toc = TLP_TOC[selectedModule];

  const switchModule = (id: TlpModuleId) => {
    onSelectModule(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Fiches de Cours TLP (TD 1 à TD 4)
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Cours structuré, diagrammes SVG, règles formelles, exemples résolus et mini-exos dépliables.
          </p>
        </div>

        <button
          onClick={() => setClozeMode((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition cursor-pointer shadow-sm shrink-0 ${
            clozeMode
              ? 'bg-teal-600 text-white shadow-teal-500/25 hover:bg-teal-700'
              : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-teal-400'
          }`}
        >
          {clozeMode ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          {clozeMode ? 'Mode Sans Notes : ACTIF' : 'Activer Mode Sans Notes (à trous)'}
        </button>
      </div>

      {/* Module Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {TLP_MODULES.map((m) => {
          const active = m.id === selectedModule;
          return (
            <button
              key={m.id}
              onClick={() => switchModule(m.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                active
                  ? `${TLP_MODULE_COLORS[m.id].badge} shadow-sm`
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-teal-50/50 dark:hover:bg-slate-800'
              }`}
            >
              <span className="font-mono font-bold">{m.code}</span>
              <span>{m.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Sheet Container */}
      <article className="rounded-3xl border border-teal-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-9 shadow-sm space-y-7">
        <header className="space-y-4 border-b border-slate-100 dark:border-slate-800 pb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <span
                className={`inline-flex items-center rounded-lg border px-2.5 py-0.5 font-mono text-xs font-bold ${colors.badge}`}
              >
                Chapitre {mod.number} · {mod.td}
              </span>
              <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                {mod.title}
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{mod.subtitle}</p>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                onClick={onOpenMemo}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/35 bg-amber-500/12 px-3.5 py-2 text-xs font-bold text-amber-800 dark:text-amber-300 hover:bg-amber-500/20 transition cursor-pointer"
              >
                <BookMarked className="h-3.5 w-3.5" /> Mémo Règles
              </button>
              <button
                onClick={() => onStartModuleQuiz(mod.id)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 transition cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" /> Tester avec le QCM TD {mod.number}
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
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-teal-400 hover:text-teal-700 dark:hover:text-teal-400 transition"
              >
                {item.label}
              </a>
            ))}
          </div>
        </header>

        {selectedModule === 't1' && <TlpSheet1 cloze={clozeMode} />}
        {selectedModule === 't2' && <TlpSheet2 cloze={clozeMode} />}
        {selectedModule === 't3' && <TlpSheet3 cloze={clozeMode} />}
        {selectedModule === 't4' && <TlpSheet4 cloze={clozeMode} />}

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
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700 transition cursor-pointer"
            >
              Fiche suivante : {nextMod.code} · {nextMod.shortTitle}
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={() => onStartModuleQuiz('t4')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition cursor-pointer"
            >
              Passer au QCM TD 4 <Play className="h-3.5 w-3.5" />
            </button>
          )}
        </footer>
      </article>
    </div>
  );
};
