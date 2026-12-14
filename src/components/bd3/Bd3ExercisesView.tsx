import React, { useState } from 'react';
import {
  BookMarked,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Eye,
  RotateCcw,
} from 'lucide-react';
import { Bd3ModuleId } from '../../types';
import { BD3_MODULE_COLORS, BD3_MODULE_MAP } from '../../data/bd3/modules';
import {
  BD3_EXERCISE_GROUP_LABELS,
  BD3_WORKED_EXERCISES,
  Bd3ExerciseGroup,
} from '../../data/bd3/workedExercises';

interface Bd3ExercisesViewProps {
  onOpenModuleFiche: (id: Bd3ModuleId) => void;
  onOpenMemo: () => void;
  onToggleCalc: () => void;
}

export const Bd3ExercisesView: React.FC<Bd3ExercisesViewProps> = ({
  onOpenModuleFiche,
  onOpenMemo,
  onToggleCalc,
}) => {
  const [groupFilter, setGroupFilter] = useState<Bd3ExerciseGroup | 'all'>('all');
  const [revealedCount, setRevealedCount] = useState<Record<string, number>>({});

  const filtered =
    groupFilter === 'all'
      ? BD3_WORKED_EXERCISES
      : BD3_WORKED_EXERCISES.filter((e) => e.group === groupFilter);

  const revealNext = (id: string, max: number) => {
    setRevealedCount((prev) => ({ ...prev, [id]: Math.min(max, (prev[id] || 0) + 1) }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Exercices Corrigés — BD 3 (TD 1–6 &amp; Annale CC 2020)
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Les {BD3_WORKED_EXERCISES.length} exercices complets du polycopié et l’Annale corrigée du 13 mars 2020 (20 Q) expliqués pas à pas.
          </p>
        </div>

        <button
          onClick={onOpenMemo}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-fuchsia-500/35 bg-fuchsia-500/12 px-3.5 py-2 text-xs font-bold text-fuchsia-800 dark:text-fuchsia-300 hover:bg-fuchsia-500/20 transition cursor-pointer"
        >
          <BookMarked className="h-3.5 w-3.5" /> Mémo BD 3
        </button>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap gap-1.5">
        {BD3_EXERCISE_GROUP_LABELS.map((g) => (
          <button
            key={g.id}
            onClick={() => setGroupFilter(g.id)}
            className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              groupFilter === g.id
                ? g.id === 'annale'
                  ? 'border-rose-600 bg-rose-600 text-white shadow-xs'
                  : 'border-violet-600 bg-violet-600 text-white shadow-xs'
                : g.id === 'annale'
                ? 'border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300 hover:bg-rose-500/20'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-violet-400'
            }`}
          >
            {g.id === 'all' ? `Tous (${BD3_WORKED_EXERCISES.length})` : g.label}
          </button>
        ))}
      </div>

      <div className="space-y-5">
        {filtered.map((ex) => {
          const count = revealedCount[ex.id] || 0;
          const colors = BD3_MODULE_COLORS[ex.moduleId];
          return (
            <section
              key={ex.id}
              className="rounded-3xl border border-violet-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex rounded-lg border px-2.5 py-0.5 font-mono text-xs font-bold ${
                        ex.group === 'annale'
                          ? 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/30'
                          : colors.badge
                      }`}
                    >
                      {ex.ref}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {BD3_MODULE_MAP[ex.moduleId].shortTitle}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">{ex.title}</h2>
                </div>

                <div className="flex flex-wrap gap-2 shrink-0">
                  {ex.needsCalc && (
                    <button
                      onClick={onToggleCalc}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/35 bg-indigo-500/10 px-3 py-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/20 transition cursor-pointer"
                    >
                      <Calculator className="h-3.5 w-3.5" /> Calculatrice
                    </button>
                  )}
                  <button
                    onClick={() => onOpenModuleFiche(ex.moduleId)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-violet-50 dark:hover:bg-slate-800 transition cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" /> Fiche TD {BD3_MODULE_MAP[ex.moduleId].number}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-violet-500/20 bg-violet-50/35 dark:bg-slate-950/60 p-4 text-sm text-slate-800 dark:text-slate-200 leading-relaxed space-y-1">
                <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-400">
                  Énoncé
                </p>
                {ex.prompt}
              </div>

              {count > 0 && (
                <div className="space-y-3">
                  {ex.steps.slice(0, count).map((step, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-emerald-500/25 bg-emerald-50/30 dark:bg-emerald-950/15 p-4 text-sm text-slate-700 dark:text-slate-300 space-y-2"
                    >
                      <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                        <ChevronDown className="h-3.5 w-3.5" /> {step.title}
                      </p>
                      <div>{step.body}</div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-2">
                  {count < ex.steps.length ? (
                    <button
                      onClick={() => revealNext(ex.id, ex.steps.length)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-700 transition cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      {count === 0
                        ? `Voir l'étape 1 / ${ex.steps.length}`
                        : `Débloquer l'étape ${count + 1} / ${ex.steps.length}`}
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" /> Correction complète affichée
                    </span>
                  )}

                  {count < ex.steps.length && (
                    <button
                      onClick={() =>
                        setRevealedCount((prev) => ({ ...prev, [ex.id]: ex.steps.length }))
                      }
                      className="rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
                    >
                      Tout révéler
                    </button>
                  )}
                </div>

                {count > 0 && (
                  <button
                    onClick={() => setRevealedCount((prev) => ({ ...prev, [ex.id]: 0 }))}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Remasquer
                  </button>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
