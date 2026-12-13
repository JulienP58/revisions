import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  FileText,
  Keyboard,
  Shuffle,
} from 'lucide-react';
import { ModuleId } from '../types';
import { FLASHCARDS } from '../data/flashcards';
import { MODULE_COLORS, MODULE_MAP, MODULES } from '../data/modules';
import { MathFormula } from './MathText';

export const FlashcardsView: React.FC<{ onOpenRiscvFormula: () => void }> = ({
  onOpenRiscvFormula,
}) => {
  const [moduleFilter, setModuleFilter] = useState<ModuleId | 'all'>('all');
  const [reverseMode, setReverseMode] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(() => {
    const filtered = FLASHCARDS.filter(
      (c) => moduleFilter === 'all' || c.moduleId === moduleFilter
    );
    if (shuffleSeed === 0) return filtered;
    return [...filtered].sort((a, b) => {
      const ha = ((a.id.charCodeAt(4) + shuffleSeed * 31) * 2654435761) % 997;
      const hb = ((b.id.charCodeAt(4) + shuffleSeed * 31) * 2654435761) % 997;
      return ha - hb;
    });
  }, [moduleFilter, shuffleSeed]);

  const safeIndex = deck.length > 0 ? Math.min(index, deck.length - 1) : 0;
  const current = deck[safeIndex];

  const goNext = useCallback(() => {
    setFlipped(false);
    setIndex((i) => (deck.length > 0 ? (i + 1) % deck.length : 0));
  }, [deck.length]);

  const goPrev = useCallback(() => {
    setFlipped(false);
    setIndex((i) => (deck.length > 0 ? (i - 1 + deck.length) % deck.length : 0));
  }, [deck.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev]);

  const modColors = current ? MODULE_COLORS[current.moduleId] : MODULE_COLORS.m1;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Flashcards de Révision
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {FLASHCARDS.length} cartes recto/verso couvrant toutes les formules, définitions et réflexes d’examen.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(moduleFilter === 'm6' || current?.moduleId === 'm6') && (
            <button
              onClick={onOpenRiscvFormula}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3 py-2 text-xs font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" /> Formulaire RISC-V
            </button>
          )}
          <button
            onClick={() => {
              setReverseMode((r) => !r);
              setFlipped(false);
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
              reverseMode
                ? 'border-indigo-500 bg-indigo-500/12 text-indigo-700 dark:text-indigo-300'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
            }`}
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            {reverseMode ? 'Mode Inversé (R → Q)' : 'Mode Normal (Q → R)'}
          </button>

          <button
            onClick={() => {
              setShuffleSeed((s) => s + 1);
              setIndex(0);
              setFlipped(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Shuffle className="h-3.5 w-3.5" /> Mélanger
          </button>
        </div>
      </div>

      {/* Module Filters */}
      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => {
            setModuleFilter('all');
            setIndex(0);
            setFlipped(false);
          }}
          className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
            moduleFilter === 'all'
              ? 'border-indigo-600 bg-indigo-600 text-white'
              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
          }`}
        >
          Tous ({FLASHCARDS.length})
        </button>
        {MODULES.map((m) => (
          <button
            key={m.id}
            onClick={() => {
              setModuleFilter(m.id);
              setIndex(0);
              setFlipped(false);
            }}
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              moduleFilter === m.id
                ? MODULE_COLORS[m.id].badge
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
            }`}
          >
            M{m.number} · {m.shortTitle}
          </button>
        ))}
      </div>

      {current && (
        <div className="mx-auto max-w-2xl space-y-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-mono font-semibold">
              Carte {safeIndex + 1} / {deck.length}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Keyboard className="h-3.5 w-3.5" />
              <span>Espace : retourner · ← / → : changer de carte</span>
            </span>
          </div>

          {/* 3D Flip Card */}
          <div className="perspective-1000">
            <div
              onClick={() => setFlipped((f) => !f)}
              className={`relative min-h-[340px] w-full cursor-pointer transition-transform duration-500 transform-style-3d ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* FRONT */}
              <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-md">
                <div className="flex items-center gap-2">
                  <span className={`rounded-lg border px-2.5 py-0.5 font-mono text-xs font-bold ${modColors.badge}`}>
                    {MODULE_MAP[current.moduleId].code} · {MODULE_MAP[current.moduleId].shortTitle}
                  </span>
                  <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-400">
                    {current.tag}
                  </span>
                </div>

                <div className="my-auto py-4 text-center space-y-3">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-indigo-500">
                    {reverseMode ? 'RÉPONSE — RETROUVE LA NOTION' : 'QUESTION'}
                  </p>
                  <p className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                    {reverseMode ? current.answer : current.question}
                  </p>
                  {reverseMode && current.answerLatex && (
                    <div className="pt-2">
                      <MathFormula block tex={current.answerLatex} />
                    </div>
                  )}
                  {!reverseMode && current.questionLatex && (
                    <div className="pt-2">
                      <MathFormula block tex={current.questionLatex} />
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-slate-400">
                  <Eye className="h-3.5 w-3.5" /> Cliquer ou appuyer sur Espace pour retourner
                </div>
              </div>

              {/* BACK */}
              <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-3xl border-2 border-indigo-500/40 bg-indigo-50/40 dark:bg-slate-900 p-6 sm:p-8 shadow-md">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-indigo-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                    {reverseMode ? 'QUESTION / CONCEPT' : 'RÉPONSE'}
                  </span>
                  <span className="font-mono text-xs text-slate-500">
                    {MODULE_MAP[current.moduleId].shortTitle}
                  </span>
                </div>

                <div className="my-auto py-4 text-center space-y-3">
                  <p className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed">
                    {reverseMode ? current.question : current.answer}
                  </p>
                  {!reverseMode && current.answerLatex && (
                    <div className="rounded-2xl bg-white dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 px-4 py-2">
                      <MathFormula block tex={current.answerLatex} />
                    </div>
                  )}
                </div>

                <p className="text-center text-xs text-slate-400">
                  Cliquer pour revoir le recto ou passe à la carte suivante
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={goPrev}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" /> Précédente
            </button>
            <button
              onClick={() => setFlipped((f) => !f)}
              className="rounded-xl bg-indigo-600 px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 cursor-pointer"
            >
              {flipped ? 'Voir le recto' : 'Afficher la réponse'}
            </button>
            <button
              onClick={goNext}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              Suivante <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
