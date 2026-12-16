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
import { Asd3ModuleId } from '../../types';
import { ASD3_MODULE_COLORS, ASD3_MODULE_MAP } from '../../data/asd3/modules';
import {
  ASD3_EXERCISE_GROUP_LABELS,
  ASD3_WORKED_EXERCISES,
  Asd3ExerciseGroup,
} from '../../data/asd3/workedExercises';

interface Asd3ExercisesViewProps {
  onOpenModuleFiche: (id: Asd3ModuleId) => void;
  onOpenMemo: () => void;
  onToggleCalc: () => void;
}

export const Asd3ExercisesView: React.FC<Asd3ExercisesViewProps> = ({
  onOpenModuleFiche,
  onOpenMemo,
  onToggleCalc,
}) => {
  const [groupFilter, setGroupFilter] = useState<Asd3ExerciseGroup | 'all'>('all');
  const [revealedCount, setRevealedCount] = useState<Record<string, number>>({});

  const filtered =
    groupFilter === 'all'
      ? ASD3_WORKED_EXERCISES
      : ASD3_WORKED_EXERCISES.filter((e) => e.group === groupFilter);

  const revealNext = (id: string, max: number) => {
    setRevealedCount((prev) => ({ ...prev, [id]: Math.min(max, (prev[id] || 0) + 1) }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Exercices Corrigés — ASD 3 (Feuilles 1 à 10)
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Les {ASD3_WORKED_EXERCISES.length} exercices officiels résolus pas à pas avec
            pseudo-code, rotations vérifiées et complexités.
          </p>
        </div>

        <button
          onClick={onOpenMemo}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-cyan-500/35 bg-cyan-500/12 px-3.5 py-2 text-xs font-bold text-cyan-800 dark:text-cyan-300 hover:bg-cyan-500/20 transition cursor-pointer"
        >
          <BookMarked className="h-3.5 w-3.5" /> Mémo ASD 3
        </button>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap gap-1.5">
        {ASD3_EXERCISE_GROUP_LABELS.map((g) => (
          <button
            key={g.id}
            onClick={() => setGroupFilter(g.id)}
            className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              groupFilter === g.id
                ? 'border-sky-600 bg-sky-600 text-white shadow-xs'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-sky-400'
            }`}
          >
            {g.id === 'all' ? `Tous (${ASD3_WORKED_EXERCISES.length})` : g.label}
          </button>
        ))}
      </div>

      <div className="space-y-5">
        {filtered.map((ex) => {
          const count = revealedCount[ex.id] || 0;
          const colors = ASD3_MODULE_COLORS[ex.moduleId];
          return (
            <section
              key={ex.id}
              className="rounded-3xl border border-sky-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`inline-flex rounded-lg border px-2.5 py-0.5 font-mono text-xs font-bold ${colors.badge}`}>
                      {ex.ref}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {ASD3_MODULE_MAP[ex.moduleId].shortTitle}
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
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-slate-800 transition cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" /> Fiche Chap. {ASD3_MODULE_MAP[ex.moduleId].number}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-sky-500/20 bg-sky-50/35 dark:bg-slate-950/60 p-4 sm:p-5 text-sm text-slate-800 dark:text-slate-200 leading-relaxed space-y-2">
                <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-400">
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
                      className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 transition cursor-pointer"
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
