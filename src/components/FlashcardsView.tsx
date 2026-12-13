import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  Filter,
  Keyboard,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { LeitnerCardState, ModuleId } from '../types';
import { FLASHCARDS } from '../data/flashcards';
import { MODULE_COLORS, MODULE_MAP, MODULES } from '../data/modules';
import { MathFormula } from './MathText';

interface FlashcardsViewProps {
  cardStates: Record<string, LeitnerCardState>;
  onRateCard: (id: string, box: 1 | 2 | 3 | 4) => void;
}

const BOX_LABELS: Record<1 | 2 | 3 | 4, { label: string; key: string; cls: string }> = {
  1: {
    label: 'À revoir',
    key: '1',
    cls: 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300 hover:bg-rose-500/20',
  },
  2: {
    label: 'Hésitant',
    key: '2',
    cls: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300 hover:bg-amber-500/20',
  },
  3: {
    label: 'Bien',
    key: '3',
    cls: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300 hover:bg-sky-500/20',
  },
  4: {
    label: 'Maîtrisé',
    key: '4',
    cls: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20',
  },
};

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({ cardStates, onRateCard }) => {
  const [moduleFilter, setModuleFilter] = useState<ModuleId | 'all'>('all');
  const [onlyToReview, setOnlyToReview] = useState(false);
  const [reverseMode, setReverseMode] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(() => {
    let list = FLASHCARDS.filter((c) => {
      if (moduleFilter !== 'all' && c.moduleId !== moduleFilter) return false;
      if (onlyToReview) {
        const st = cardStates[c.id];
        return !st || st.box <= 2;
      }
      return true;
    });
    // Sort by Leitner priority (lowest box first) when not shuffled, or deterministic shuffle
    if (shuffleSeed > 0) {
      list = [...list].sort((a, b) => {
        const ha = ((a.id.charCodeAt(4) + shuffleSeed * 31) * 2654435761) % 997;
        const hb = ((b.id.charCodeAt(4) + shuffleSeed * 31) * 2654435761) % 997;
        return ha - hb;
      });
    } else {
      list = [...list].sort((a, b) => {
        const ba = cardStates[a.id]?.box ?? 0;
        const bb = cardStates[b.id]?.box ?? 0;
        return ba - bb;
      });
    }
    return list;
  }, [moduleFilter, onlyToReview, shuffleSeed, cardStates]);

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

  const handleRate = useCallback(
    (box: 1 | 2 | 3 | 4) => {
      if (!current) return;
      onRateCard(current.id, box);
      setFlipped(false);
      setTimeout(() => {
        setIndex((i) => (deck.length > 0 ? (i + 1) % deck.length : 0));
      }, 120);
    },
    [current, deck.length, onRateCard]
  );

  // Keyboard shortcuts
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
      } else if (flipped && ['1', '2', '3', '4'].includes(e.key)) {
        handleRate(Number(e.key) as 1 | 2 | 3 | 4);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [flipped, goNext, goPrev, handleRate]);

  // Leitner distribution counts
  const boxCounts = useMemo(() => {
    const counts = { new: 0, 1: 0, 2: 0, 3: 0, 4: 0 };
    FLASHCARDS.forEach((c) => {
      const st = cardStates[c.id];
      if (!st) counts.new++;
      else counts[st.box]++;
    });
    return counts;
  }, [cardStates]);

  const modColors = current ? MODULE_COLORS[current.moduleId] : MODULE_COLORS.m1;
  const currentBox = current ? cardStates[current.id]?.box : undefined;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Flashcards Intelligentes (Système Leitner)
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            52 cartes couvrant tout le cours. Les cartes moins maîtrisées reviennent en priorité.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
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
            {reverseMode ? 'Mode Inversé (R→Q)' : 'Mode Normal (Q→R)'}
          </button>

          <button
            onClick={() => {
              setOnlyToReview((v) => !v);
              setIndex(0);
              setFlipped(false);
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
              onlyToReview
                ? 'border-amber-500 bg-amber-500/12 text-amber-700 dark:text-amber-300'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Filter className="h-3.5 w-3.5" /> À revoir uniquement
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

      {/* Leitner Bar */}
      <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            Répartition Leitner ({FLASHCARDS.length} cartes)
          </span>
          <div className="flex flex-wrap gap-3 font-mono text-[11px]">
            <span className="text-slate-400">Nouvelles: {boxCounts.new}</span>
            <span className="text-rose-500">B1 À revoir: {boxCounts[1]}</span>
            <span className="text-amber-500">B2 Hésitant: {boxCounts[2]}</span>
            <span className="text-sky-500">B3 Bien: {boxCounts[3]}</span>
            <span className="text-emerald-500 font-bold">B4 Maîtrisé: {boxCounts[4]}</span>
          </div>
        </div>
        <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div className="bg-emerald-500 transition-all" style={{ width: `${(boxCounts[4] / FLASHCARDS.length) * 100}%` }} />
          <div className="bg-sky-500 transition-all" style={{ width: `${(boxCounts[3] / FLASHCARDS.length) * 100}%` }} />
          <div className="bg-amber-400 transition-all" style={{ width: `${(boxCounts[2] / FLASHCARDS.length) * 100}%` }} />
          <div className="bg-rose-500 transition-all" style={{ width: `${(boxCounts[1] / FLASHCARDS.length) * 100}%` }} />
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
              ? 'border-indigo-500 bg-indigo-600 text-white'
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

      {/* Card Stage */}
      {!current ? (
        <div className="rounded-3xl border border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-950/20 p-10 text-center space-y-3">
          <Sparkles className="mx-auto h-10 w-10 text-emerald-500" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Toutes les cartes de ce filtre sont déjà en boîte 3 ou 4 !
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Désactive le filtre « À revoir uniquement » pour réviser l’ensemble du paquet.
          </p>
          <button
            onClick={() => setOnlyToReview(false)}
            className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            Afficher toutes les cartes
          </button>
        </div>
      ) : (
        <div className="mx-auto max-w-2xl space-y-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-mono font-semibold">
              Carte {safeIndex + 1} / {deck.length}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Keyboard className="h-3.5 w-3.5" />
              <span>Espace : retourner · 1–4 : évaluer · ←/→ : naviguer</span>
            </span>
          </div>

          {/* 3D Flip Card */}
          <div className="perspective-1000">
            <div
              onClick={() => setFlipped((f) => !f)}
              className={`relative min-h-[320px] w-full cursor-pointer transition-transform duration-500 transform-style-3d ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* FRONT */}
              <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-md">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className={`rounded-lg border px-2 py-0.5 font-mono text-xs font-bold ${modColors.badge}`}>
                      {MODULE_MAP[current.moduleId].code} · {MODULE_MAP[current.moduleId].shortTitle}
                    </span>
                    <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-400">
                      {current.tag}
                    </span>
                  </div>
                  {currentBox && (
                    <span className="font-mono text-[11px] font-semibold text-slate-400">
                      Boîte {currentBox}/4
                    </span>
                  )}
                </div>

                <div className="my-auto py-4 text-center space-y-3">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-indigo-500">
                    {reverseMode ? 'INDICE / RÉPONSE — TROUVE LA NOTION' : 'QUESTION'}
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

                <p className="text-center text-xs text-slate-500">
                  Évalue ta mémorisation ci-dessous pour ajuster la répétition espacée
                </p>
              </div>
            </div>
          </div>

          {/* Controls / Rating */}
          <div className="flex flex-col gap-3">
            {flipped ? (
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {([1, 2, 3, 4] as const).map((box) => (
                  <button
                    key={box}
                    onClick={() => handleRate(box)}
                    className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-bold transition cursor-pointer ${BOX_LABELS[box].cls}`}
                  >
                    <kbd className="rounded bg-white/70 dark:bg-slate-900/70 px-1.5 py-0.5 font-mono text-[10px]">
                      {BOX_LABELS[box].key}
                    </kbd>
                    <span>{BOX_LABELS[box].label}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <button
                  onClick={goPrev}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" /> Précédente
                </button>
                <button
                  onClick={() => setFlipped(true)}
                  className="rounded-xl bg-indigo-600 px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 cursor-pointer"
                >
                  Afficher la réponse
                </button>
                <button
                  onClick={goNext}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Suivante <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
