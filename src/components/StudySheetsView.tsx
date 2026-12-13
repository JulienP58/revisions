import React, { useState } from 'react';
import {
  Calculator,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileText,
  Hash,
  Play,
} from 'lucide-react';
import { ModuleId } from '../types';
import { MODULE_COLORS, MODULE_MAP, MODULES } from '../data/modules';
import { SheetM1 } from './sheets/SheetM1';
import { SheetM2 } from './sheets/SheetM2';
import { SheetM3 } from './sheets/SheetM3';
import { SheetM4 } from './sheets/SheetM4';
import { SheetM5 } from './sheets/SheetM5';
import { SheetM6 } from './sheets/SheetM6';
import { SheetM7 } from './sheets/SheetM7';

interface StudySheetsViewProps {
  selectedModule: ModuleId;
  onSelectModule: (id: ModuleId) => void;
  onStartModuleQuiz: (id: ModuleId) => void;
  onOpenRiscvFormula: () => void;
  onToggleCalc: () => void;
}

const MODULE_TOC: Record<ModuleId, { id: string; label: string }[]> = {
  m1: [
    { id: 'm1-formules', label: '01 · Formules' },
    { id: 'm1-unites', label: '02 · Unités' },
    { id: 'm1-exemples', label: '03 · 5 Exemples' },
    { id: 'm1-exos', label: '04 · Mini-Exos' },
  ],
  m2: [
    { id: 'm2-bases', label: '01 · Bases & Base 3' },
    { id: 'm2-signes', label: '02 · Signés & C2' },
    { id: 'm2-flags', label: '03 · Flags ALU' },
    { id: 'm2-utf8', label: '04 · UTF-8' },
    { id: 'm2-struct', label: '05 · Alignement C' },
  ],
  m3: [
    { id: 'm3-boole', label: '01 · Boole' },
    { id: 'm3-canoniques', label: '02 · FND / FNC' },
    { id: 'm3-karnaugh', label: '03 · Karnaugh' },
    { id: 'm3-circuits', label: '04 · Gray / FA / NAND' },
  ],
  m4: [
    { id: 'm4-bases', label: '01 · Moore / Mealy' },
    { id: 'm4-bascules', label: '02 · Bascules D/T/JK' },
    { id: 'm4-exemples', label: '03 · Digicode & Johnson' },
    { id: 'm4-exos', label: '04 · Mini-Exo' },
  ],
  m5: [
    { id: 'm5-blocs', label: '01 · 5 Blocs PC-8' },
    { id: 'm5-table', label: '02 · Signaux PC-8' },
    { id: 'm5-ajout', label: '03 · Ajout clr & jal' },
    { id: 'm5-riscv-ctrl', label: '04 · Signaux RISC-V' },
  ],
  m6: [
    { id: 'm6-regs', label: '01 · Registres ABI' },
    { id: 'm6-inst', label: '02 · Instructions' },
    { id: 'm6-data', label: '03 · .data & Tableaux' },
    { id: 'm6-patrons', label: '04 · 7 Patrons C++→ASM' },
  ],
  m7: [
    { id: 'm7-pipeline', label: '01 · 5 Étages' },
    { id: 'm7-aleas', label: '02 · Aléas & Chronos' },
    { id: 'm7-waitstates', label: '03 · Wait States & L1/L2' },
    { id: 'm7-cache', label: '04 · Cache Direct' },
  ],
};

export const StudySheetsView: React.FC<StudySheetsViewProps> = ({
  selectedModule,
  onSelectModule,
  onStartModuleQuiz,
  onOpenRiscvFormula,
  onToggleCalc,
}) => {
  const [clozeMode, setClozeMode] = useState(false);
  const mod = MODULE_MAP[selectedModule];
  const colors = MODULE_COLORS[selectedModule];
  const currentIdx = MODULES.findIndex((m) => m.id === selectedModule);
  const prevMod = currentIdx > 0 ? MODULES[currentIdx - 1] : null;
  const nextMod = currentIdx < MODULES.length - 1 ? MODULES[currentIdx + 1] : null;
  const toc = MODULE_TOC[selectedModule];

  const switchModule = (id: ModuleId) => {
    onSelectModule(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* Top Control Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Fiches de Cours Détaillées
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Cours complet, tableaux de référence, exemples chiffrés pas à pas et mini-exos corrigés.
          </p>
        </div>

        <button
          onClick={() => setClozeMode((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition cursor-pointer shadow-sm shrink-0 ${
            clozeMode
              ? 'bg-indigo-600 text-white shadow-indigo-500/25 hover:bg-indigo-700'
              : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-indigo-400'
          }`}
        >
          {clozeMode ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          {clozeMode ? 'Mode Sans Notes : ACTIF' : 'Activer Mode Sans Notes (à trous)'}
        </button>
      </div>

      {/* Module Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {MODULES.map((m) => {
          const active = m.id === selectedModule;
          return (
            <button
              key={m.id}
              onClick={() => switchModule(m.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                active
                  ? `${MODULE_COLORS[m.id].badge} shadow-sm`
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <span className="font-mono font-bold">M{m.number}</span>
              <span>{m.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Active Sheet Container */}
      <article className="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-9 shadow-sm space-y-7">
        {/* Header + Quick Jump TOC */}
        <header className="space-y-4 border-b border-slate-100 dark:border-slate-800 pb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <span
                className={`inline-flex items-center rounded-lg border px-2.5 py-0.5 font-mono text-xs font-bold ${colors.badge}`}
              >
                Module {mod.number} · {mod.td}
              </span>
              <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                {mod.title}
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{mod.subtitle}</p>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              {(selectedModule === 'm1' || selectedModule === 'm2' || selectedModule === 'm7') && (
                <button
                  onClick={onToggleCalc}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/35 bg-indigo-500/10 px-3.5 py-2 text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/20 transition cursor-pointer"
                >
                  <Calculator className="h-3.5 w-3.5" /> Calculatrice
                </button>
              )}
              {(selectedModule === 'm6' || selectedModule === 'm5' || selectedModule === 'm7') && (
                <button
                  onClick={onOpenRiscvFormula}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-500/12 px-3.5 py-2 text-xs font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 transition cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" /> Formulaire RISC-V
                </button>
              )}
              <button
                onClick={() => onStartModuleQuiz(mod.id)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white px-4 py-2 text-xs font-bold text-white dark:text-slate-900 hover:opacity-90 transition cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" /> Tester avec le QCM M{mod.number}
              </button>
            </div>
          </div>

          {/* Sommaire rapide */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
              <Hash className="h-3 w-3" /> Sommaire :
            </span>
            {toc.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
              >
                {item.label}
              </a>
            ))}
          </div>
        </header>

        {/* Sheet Body */}
        {selectedModule === 'm1' && <SheetM1 cloze={clozeMode} onOpenCalc={onToggleCalc} />}
        {selectedModule === 'm2' && <SheetM2 cloze={clozeMode} onOpenCalc={onToggleCalc} />}
        {selectedModule === 'm3' && <SheetM3 cloze={clozeMode} />}
        {selectedModule === 'm4' && <SheetM4 cloze={clozeMode} />}
        {selectedModule === 'm5' && <SheetM5 cloze={clozeMode} />}
        {selectedModule === 'm6' && <SheetM6 cloze={clozeMode} />}
        {selectedModule === 'm7' && <SheetM7 cloze={clozeMode} onOpenCalc={onToggleCalc} />}

        {/* Footer Module Navigation */}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800 pt-6">
          {prevMod ? (
            <button
              onClick={() => switchModule(prevMod.id)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" /> M{prevMod.number} · {prevMod.shortTitle}
            </button>
          ) : (
            <div />
          )}

          {nextMod ? (
            <button
              onClick={() => switchModule(nextMod.id)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 transition cursor-pointer"
            >
              Fiche suivante : M{nextMod.number} · {nextMod.shortTitle}
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={() => onStartModuleQuiz('m7')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition cursor-pointer"
            >
              Passer au QCM final <Play className="h-3.5 w-3.5" />
            </button>
          )}
        </footer>
      </article>
    </div>
  );
};
