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
import { PfModuleId } from '../../types';
import { PF_MODULE_COLORS, PF_MODULE_MAP, PF_MODULES } from '../../data/pf/modules';
import { PfSheet1 } from './sheets/PfSheet1';
import { PfSheet2 } from './sheets/PfSheet2';
import { PfSheet3 } from './sheets/PfSheet3';
import { PfSheet4 } from './sheets/PfSheet4';

interface PfSheetsViewProps {
  selectedModule: PfModuleId;
  onSelectModule: (id: PfModuleId) => void;
  onStartModuleQuiz: (id: PfModuleId) => void;
  onOpenMemo: () => void;
}

const PF_TOC: Record<PfModuleId, { id: string; label: string }[]> = {
  p1: [
    { id: 'p1-portee', label: '01 · Portée & Masquage' },
    { id: 'p1-types-ops', label: '02 · Types & Opérateurs' },
    { id: 'p1-rec', label: '03 · Séquence & Récursion' },
  ],
  p2: [
    { id: 'p2-rec-term', label: '01 · Terminale & Syracuse' },
    { id: 'p2-curry', label: '02 · Curry & Application partielle' },
    { id: 'p2-env', label: '03 · Fermetures & Random.int' },
  ],
  p3: [
    { id: 'p3-inference', label: '01 · Inférence de types' },
    { id: 'p3-variants', label: '02 · Variants & Ex. 2018' },
    { id: 'p3-option', label: '03 · Type option & bind' },
  ],
  p4: [
    { id: 'p4-listes', label: '01 · Listes & Occurs-check' },
    { id: 'p4-complexite', label: '02 · Complexités & renverse' },
    { id: 'p4-iterateurs', label: '03 · map, fold_left & fold_right' },
    { id: 'p4-tas', label: '04 · Gestion du Tas (2022)' },
  ],
};

export const PfSheetsView: React.FC<PfSheetsViewProps> = ({
  selectedModule,
  onSelectModule,
  onStartModuleQuiz,
  onOpenMemo,
}) => {
  const [clozeMode, setClozeMode] = useState(false);
  const mod = PF_MODULE_MAP[selectedModule];
  const colors = PF_MODULE_COLORS[selectedModule];
  const currentIdx = PF_MODULES.findIndex((m) => m.id === selectedModule);
  const prevMod = currentIdx > 0 ? PF_MODULES[currentIdx - 1] : null;
  const nextMod = currentIdx < PF_MODULES.length - 1 ? PF_MODULES[currentIdx + 1] : null;
  const toc = PF_TOC[selectedModule];

  const switchModule = (id: PfModuleId) => {
    onSelectModule(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Fiches de Cours — Programmation Fonctionnelle (OCaml)
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Synthèse complète des TD 1 à TD 4, code OCaml commenté, traces d’exécution et mini-exos corrigés.
          </p>
        </div>

        <button
          onClick={() => setClozeMode((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition cursor-pointer shadow-sm shrink-0 ${
            clozeMode
              ? 'bg-orange-600 text-white shadow-orange-500/25 hover:bg-orange-700'
              : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-orange-400'
          }`}
        >
          {clozeMode ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          {clozeMode ? 'Mode Sans Notes : ACTIF' : 'Activer Mode Sans Notes (à trous)'}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {PF_MODULES.map((m) => {
          const active = m.id === selectedModule;
          return (
            <button
              key={m.id}
              onClick={() => switchModule(m.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                active
                  ? `${PF_MODULE_COLORS[m.id].badge} shadow-sm`
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-orange-50/50 dark:hover:bg-slate-800'
              }`}
            >
              <span className="font-mono font-bold">{m.code}</span>
              <span>{m.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Sheet */}
      <article className="rounded-3xl border border-orange-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-9 shadow-sm space-y-7">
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
              <button
                onClick={onOpenMemo}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/35 bg-amber-500/12 px-3.5 py-2 text-xs font-bold text-amber-800 dark:text-amber-300 hover:bg-amber-500/20 transition cursor-pointer"
              >
                <BookMarked className="h-3.5 w-3.5" /> Mémo OCaml
              </button>
              <button
                onClick={() => onStartModuleQuiz(mod.id)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-bold text-white hover:bg-orange-700 transition cursor-pointer"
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
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-orange-400 hover:text-orange-700 dark:hover:text-orange-400 transition"
              >
                {item.label}
              </a>
            ))}
          </div>
        </header>

        {selectedModule === 'p1' && <PfSheet1 cloze={clozeMode} />}
        {selectedModule === 'p2' && <PfSheet2 cloze={clozeMode} />}
        {selectedModule === 'p3' && <PfSheet3 cloze={clozeMode} />}
        {selectedModule === 'p4' && <PfSheet4 cloze={clozeMode} />}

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
              className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700 transition cursor-pointer"
            >
              Fiche suivante : {nextMod.code} · {nextMod.shortTitle}
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={() => onStartModuleQuiz('p4')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-700 transition cursor-pointer"
            >
              Passer au QCM TD 4 <Play className="h-3.5 w-3.5" />
            </button>
          )}
        </footer>
      </article>
    </div>
  );
};
