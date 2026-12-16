import React, { useState } from 'react';
import {
  BookMarked,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileText,
  Hash,
  Play,
} from 'lucide-react';
import { GlModuleId } from '../../types';
import { GL_MODULE_COLORS, GL_MODULE_MAP, GL_MODULES } from '../../data/gl/modules';
import { GlSheet1 } from './sheets/GlSheet1';
import { GlSheet2 } from './sheets/GlSheet2';
import { GlSheet3 } from './sheets/GlSheet3';
import { GlSheet4 } from './sheets/GlSheet4';
import { GlSheet5 } from './sheets/GlSheet5';
import { GlSheet6 } from './sheets/GlSheet6';
import { GlSheet7 } from './sheets/GlSheet7';

interface GlSheetsViewProps {
  selectedModule: GlModuleId;
  onSelectModule: (id: GlModuleId) => void;
  onStartModuleQuiz: (id: GlModuleId) => void;
  onOpenMemo: () => void;
  onOpenCheatSheet: () => void;
}

const GL_TOC: Record<GlModuleId, { id: string; label: string }[]> = {
  g1: [
    { id: 'g1-assertive', label: '01 · Assertions vs Guards' },
    { id: 'g1-null', label: '02 · Null, JSpecify & Optional' },
    { id: 'g1-logging', label: '03 · Logs & Génération' },
    { id: 'g1-uml', label: '04 · SWEBOK & Mapping UML' },
  ],
  g2: [
    { id: 'g2-anatomie', label: '01 · TestCase & Règles d’or' },
    { id: 'g2-tu-ti', label: '02 · TU vs TI (Approches)' },
    { id: 'g2-outils', label: '03 · Truth, JUnit 5 & Maven' },
    { id: 'g2-tdd-param', label: '04 · TDD & @ParameterizedTest' },
  ],
  g3: [
    { id: 'g3-ops', label: '01 · Opérations & Matrix' },
    { id: 'g3-variabilite', label: '02 · 5 Stratégies & Variabilité' },
    { id: 'g3-smells', label: '03 · 6 Familles de Code Smells' },
  ],
  g4: [
    { id: 'g4-principes', label: '01 · Fondamentaux Patrons' },
    { id: 'g4-creation', label: '02 · Factory, Singleton Holder & Flyweight' },
    { id: 'g4-immutabilite', label: '03 · Classes immuables & muables' },
    { id: 'g4-domaine', label: '04 · Domaine Risk UML↔Java' },
  ],
  g5: [
    { id: 'g5-composite', label: '01 · Composite' },
    { id: 'g5-decorateur', label: '02 · Décorateur' },
    { id: 'g5-facade-proxy', label: '03 · Façade & Proxy (RMI)' },
    { id: 'g5-comparatif', label: '04 · Faux-Amis Structuraux' },
  ],
  g6: [
    { id: 'g6-state-template', label: '01 · État & Template Method' },
    { id: 'g6-strategy-null', label: '02 · Stratégie & Objet nul' },
    { id: 'g6-command-iterator', label: '03 · Commande & Itérateur' },
    { id: 'g6-dispatch', label: '04 · Double Dispatch' },
    { id: 'g6-comparatif', label: '05 · Faux-Amis Comportementaux' },
  ],
  g7: [
    { id: 'g7-fondamentaux', label: '01 · Vieillissement, Dette & Legacy' },
    { id: 'g7-lehman', label: '02 · 8 Lois de Lehman' },
    { id: 'g7-maintenance', label: '03 · 4 Maintenances & Réingénierie' },
    { id: 'g7-metriques-iso', label: '04 · Métriques & ISO 14764' },
  ],
};

export const GlSheetsView: React.FC<GlSheetsViewProps> = ({
  selectedModule,
  onSelectModule,
  onStartModuleQuiz,
  onOpenMemo,
  onOpenCheatSheet,
}) => {
  const [clozeMode, setClozeMode] = useState(false);
  const mod = GL_MODULE_MAP[selectedModule];
  const colors = GL_MODULE_COLORS[selectedModule];
  const currentIdx = GL_MODULES.findIndex((m) => m.id === selectedModule);
  const prevMod = currentIdx > 0 ? GL_MODULES[currentIdx - 1] : null;
  const nextMod = currentIdx < GL_MODULES.length - 1 ? GL_MODULES[currentIdx + 1] : null;
  const toc = GL_TOC[selectedModule];

  const switchModule = (id: GlModuleId) => {
    onSelectModule(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white tracking-tight">
            Fiches de Cours — CEL (Patrons GoF, Tests &amp; Évolution)
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Code Java du cours, diagrammes UML SVG, tableaux de synthèse et pièges d’examen.
          </p>
        </div>

        <button
          onClick={() => setClozeMode((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition cursor-pointer shadow-sm shrink-0 ${
            clozeMode
              ? 'bg-rose-600 text-white shadow-rose-500/25 hover:bg-rose-700'
              : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-rose-400'
          }`}
        >
          {clozeMode ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          {clozeMode ? 'Mode Sans Notes : ACTIF' : 'Activer Mode Sans Notes (à trous)'}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {GL_MODULES.map((m) => {
          const active = m.id === selectedModule;
          return (
            <button
              key={m.id}
              onClick={() => switchModule(m.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                active
                  ? `${GL_MODULE_COLORS[m.id].badge} shadow-sm`
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-rose-50/50 dark:hover:bg-slate-800'
              }`}
            >
              <span className="font-mono font-bold">{m.code}</span>
              <span>{m.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Sheet */}
      <article className="studio-card rounded-2xl p-6 sm:p-9 space-y-7">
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
                onClick={onOpenCheatSheet}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2 text-xs font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 transition cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" /> Fiche A4 Recto-Verso
              </button>
              <button
                onClick={onOpenMemo}
                className="inline-flex items-center gap-1.5 rounded-xl border border-pink-500/35 bg-pink-500/12 px-3.5 py-2 text-xs font-bold text-pink-800 dark:text-pink-300 hover:bg-pink-500/20 transition cursor-pointer"
              >
                <BookMarked className="h-3.5 w-3.5" /> Mémo GL
              </button>
              <button
                onClick={() => onStartModuleQuiz(mod.id)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 transition cursor-pointer"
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
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-rose-400 hover:text-rose-700 dark:hover:text-rose-400 transition"
              >
                {item.label}
              </a>
            ))}
          </div>
        </header>

        {selectedModule === 'g1' && <GlSheet1 cloze={clozeMode} />}
        {selectedModule === 'g2' && <GlSheet2 cloze={clozeMode} />}
        {selectedModule === 'g3' && <GlSheet3 cloze={clozeMode} />}
        {selectedModule === 'g4' && <GlSheet4 cloze={clozeMode} />}
        {selectedModule === 'g5' && <GlSheet5 cloze={clozeMode} />}
        {selectedModule === 'g6' && <GlSheet6 cloze={clozeMode} />}
        {selectedModule === 'g7' && <GlSheet7 cloze={clozeMode} />}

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
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 transition cursor-pointer"
            >
              Fiche suivante : {nextMod.code} · {nextMod.shortTitle}
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={() => onStartModuleQuiz('g7')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-pink-600 px-4 py-2 text-xs font-semibold text-white hover:bg-pink-700 transition cursor-pointer"
            >
              Passer au QCM Évolution Logicielle <Play className="h-3.5 w-3.5" />
            </button>
          )}
        </footer>
      </article>
    </div>
  );
};
