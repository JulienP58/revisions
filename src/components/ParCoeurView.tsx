import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Eye,
  EyeOff,
  ListChecks,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { ParCoeurItem, SubjectId } from '../types';
import { PAR_COEUR_ITEMS, PAR_COEUR_SUBJECT_META } from '../data/parCoeurData';
import { MathFormula } from './MathText';
import { GlDesignPatternsArena } from './gl/GlDesignPatternsArena';
import { useQuizKeyboard } from '../hooks/useQuizKeyboard';

type DrillMode = 'qcm' | 'recall' | 'sheet';

function shuffleArr<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface ParCoeurViewProps {
  subject: SubjectId;
  onOpenMemo?: () => void;
}

export const ParCoeurView: React.FC<ParCoeurViewProps> = ({ subject }) => {
  const meta = PAR_COEUR_SUBJECT_META[subject];
  const allItems = useMemo(
    () => PAR_COEUR_ITEMS.filter((it) => it.subject === subject),
    [subject]
  );
  const categories = useMemo(
    () => Array.from(new Set(allItems.map((it) => it.category))),
    [allItems]
  );

  // For CEL (gl), offer an instant switch between Special Design Patterns Arena & Par Coeur CEL
  const [glTab, setGlTab] = useState<'patterns' | 'par-coeur'>('patterns');
  const [mode, setMode] = useState<DrillMode>('qcm');
  const [category, setCategory] = useState<string>('all');

  useEffect(() => {
    setCategory('all');
    setMode('qcm');
  }, [subject]);

  const filtered = useMemo(
    () => (category === 'all' ? allItems : allItems.filter((it) => it.category === category)),
    [allItems, category]
  );

  return (
    <div className="space-y-6">
      {/* CEL Dual Switcher: Design Patterns Arena vs Par Coeur General */}
      {subject === 'gl' && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 p-2">
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setGlTab('patterns')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                glTab === 'patterns'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              Quiz Spécial Design Patterns (44 Q + 18 Duels)
            </button>
            <button
              onClick={() => setGlTab('par-coeur')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                glTab === 'par-coeur'
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              <Brain className="h-4 w-4" />
              Par Cœur CEL Complet ({allItems.length} drills)
            </button>
          </div>
        </div>
      )}

      {subject === 'gl' && glTab === 'patterns' ? (
        <GlDesignPatternsArena />
      ) : (
        <>
          {/* Header */}
          <div className="studio-card rounded-2xl p-6 sm:p-7 relative overflow-hidden">
            <div className="hero-dot-overlay pointer-events-none absolute inset-0" />
            <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-1.5 max-w-2xl">
                <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${meta.accentSoft}`}>
                  <Brain className="h-3 w-3" /> {meta.badge} · {allItems.length} incontournables
                </span>
                <h1 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white">
                  {meta.title}
                </h1>
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {meta.subtitle}
                </p>
              </div>

              {/* 3 modes */}
              <div className="flex flex-wrap gap-1.5 shrink-0">
                {[
                  { id: 'qcm' as DrillMode, icon: ListChecks, label: 'QCM Éclair' },
                  { id: 'recall' as DrillMode, icon: Brain, label: 'Feuille Blanche' },
                  { id: 'sheet' as DrillMode, icon: Eye, label: 'Récapitulatif à trous' },
                ].map((m) => {
                  const Icon = m.icon;
                  const active = mode === m.id;
                  return (
                    <button
                      key={m.id}
                      onClick={() => setMode(m.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                        active
                          ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-xs'
                          : 'border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Category filter pills */}
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setCategory('all')}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                category === 'all'
                  ? 'border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-950'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400'
              }`}
            >
              Tout ({allItems.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  category === cat
                    ? meta.accentSoft
                    : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {mode === 'qcm' && (
            <ParCoeurQcmRunner key={`${subject}-${category}`} items={filtered} accentBtn={meta.accentBtn} accentSoft={meta.accentSoft} />
          )}
          {mode === 'recall' && (
            <ParCoeurRecallRunner key={`${subject}-${category}`} items={filtered} accentBtn={meta.accentBtn} accentSoft={meta.accentSoft} />
          )}
          {mode === 'sheet' && (
            <ParCoeurSheetList items={filtered} accentSoft={meta.accentSoft} />
          )}
        </>
      )}
    </div>
  );
};

/* ================= 1. QCM ÉCLAIR ================= */
const ParCoeurQcmRunner: React.FC<{
  items: ParCoeurItem[];
  accentBtn: string;
  accentSoft: string;
}> = ({ items, accentBtn, accentSoft }) => {
  const buildDeck = () =>
    shuffleArr(items).map((it) => {
      const options = shuffleArr([it.answer, ...it.distractors.slice(0, 3)]);
      return { item: it, options, correctIndex: options.indexOf(it.answer) };
    });

  const [deck, setDeck] = useState(buildDeck);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const current = deck[idx];

  const reset = () => {
    setDeck(buildDeck());
    setIdx(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  };

  const choose = (i: number) => {
    if (selected !== null || !current) return;
    setSelected(i);
    if (i === current.correctIndex) setScore((s) => s + 1);
  };

  const next = () => {
    if (idx + 1 >= deck.length) setDone(true);
    else {
      setIdx((n) => n + 1);
      setSelected(null);
    }
  };

  useQuizKeyboard({
    optionCount: !done && current ? current.options.length : 0,
    isAnswered: !done && selected !== null,
    onSelect: choose,
    onNext: next,
  });

  if (done) {
    return (
      <div className="studio-card mx-auto max-w-xl rounded-2xl p-8 text-center space-y-4">
        <Trophy className="mx-auto h-11 w-11 text-amber-500" />
        <h2 className="text-2xl font-bold text-zinc-950 dark:text-white">
          Session Par Cœur : {score} / {deck.length}
        </h2>
        <p className="text-sm text-zinc-500">
          Réussite : {Math.round((score / Math.max(1, deck.length)) * 100)} %.
        </p>
        <button
          onClick={reset}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition cursor-pointer ${accentBtn}`}
        >
          <RefreshCw className="h-4 w-4" /> Relancer une série mélangée
        </button>
      </div>
    );
  }

  if (!current) return null;
  const { item, options, correctIndex } = current;
  const answered = selected !== null;
  const isRight = selected === correctIndex;

  return (
    <div className="studio-card mx-auto max-w-3xl rounded-2xl p-6 sm:p-8 space-y-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className={`inline-flex rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold ${accentSoft}`}>
            {item.category}
          </span>
          {item.tag && (
            <span className="rounded-md bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              {item.tag}
            </span>
          )}
        </div>
        <span className="font-mono text-xs text-zinc-400">
          {idx + 1} / {deck.length} · <strong className="text-zinc-900 dark:text-white">{score}</strong> ok
        </span>
      </div>

      <div className="space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-zinc-950 dark:text-white leading-snug">
          {item.prompt}
        </h2>
        {item.promptLatex && (
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-4 py-3 overflow-x-auto">
            <MathFormula block tex={item.promptLatex} />
          </div>
        )}
        {item.promptCode && (
          <pre className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#0c0c0f] p-4 font-mono text-xs text-zinc-200">
            <code>{item.promptCode}</code>
          </pre>
        )}
      </div>

      <div className="grid gap-2.5">
        {options.map((opt, i) => {
          let cls =
            'border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40 hover:border-zinc-400 text-zinc-800 dark:text-zinc-200';
          if (answered) {
            if (i === correctIndex) {
              cls =
                'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 ring-1 ring-emerald-500';
            } else if (i === selected) {
              cls =
                'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
            } else {
              cls = 'border-zinc-200/50 dark:border-zinc-800/50 opacity-45 text-zinc-500';
            }
          }
          return (
            <button
              key={i}
              disabled={answered}
              onClick={() => choose(i)}
              className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-xs sm:text-sm font-medium transition ${
                answered ? 'cursor-default' : 'cursor-pointer'
              } ${cls}`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/20 font-mono text-[11px] font-bold">
                  {String.fromCharCode(65 + i)}
                </span>
                <span>{opt}</span>
              </div>
              {answered && i === correctIndex && (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
              )}
              {answered && i === selected && i !== correctIndex && (
                <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
              )}
            </button>
          );
        })}
      </div>

      {answered && (
        <div
          className={`rounded-xl border p-4 text-xs sm:text-sm space-y-2.5 ${
            isRight
              ? 'border-emerald-500/30 bg-emerald-50/60 dark:bg-emerald-950/25 text-emerald-900 dark:text-emerald-200'
              : 'border-rose-500/30 bg-rose-50/60 dark:bg-rose-950/25 text-rose-900 dark:text-rose-200'
          }`}
        >
          <p className="font-bold">{isRight ? 'Parfait !' : 'À mémoriser par cœur :'}</p>
          {item.answerLatex && (
            <div className="rounded-lg bg-white/90 dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800 px-3 py-2 overflow-x-auto text-zinc-900 dark:text-white">
              <MathFormula block tex={item.answerLatex} />
            </div>
          )}
          {item.answerCode && (
            <pre className="overflow-x-auto rounded-lg bg-[#0c0c0f] p-3 font-mono text-xs text-zinc-100">
              <code>{item.answerCode}</code>
            </pre>
          )}
          <p className="leading-relaxed">{item.explanation}</p>
          <div className="flex items-center justify-between gap-2 pt-1">
            <span className="hidden sm:inline font-mono text-[11px] opacity-65">
              Raccourcis : 1–4 / A–D · Entrée →
            </span>
            <button
              onClick={next}
              className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-white px-4 py-2 text-xs font-bold text-white dark:text-zinc-950 hover:opacity-90 cursor-pointer"
            >
              {idx + 1 >= deck.length ? 'Voir le bilan' : 'Suivante'} <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* ================= 2. FEUILLE BLANCHE (RAPPEL ACTIF) ================= */
const ParCoeurRecallRunner: React.FC<{
  items: ParCoeurItem[];
  accentBtn: string;
  accentSoft: string;
}> = ({ items, accentBtn, accentSoft }) => {
  const [queue, setQueue] = useState<ParCoeurItem[]>(() => shuffleArr(items));
  const [revealed, setRevealed] = useState(false);
  const [knownCount, setKnownCount] = useState(0);

  const current = queue[0];

  const reset = () => {
    setQueue(shuffleArr(items));
    setRevealed(false);
    setKnownCount(0);
  };

  const markKnown = () => {
    setQueue((q) => q.slice(1));
    setKnownCount((c) => c + 1);
    setRevealed(false);
  };

  const markAgain = () => {
    setQueue((q) => (q.length <= 1 ? q : [...q.slice(1), q[0]]));
    setRevealed(false);
  };

  if (!current) {
    return (
      <div className="studio-card mx-auto max-w-xl rounded-2xl p-8 text-center space-y-4">
        <Trophy className="mx-auto h-11 w-11 text-emerald-500" />
        <h2 className="text-2xl font-bold text-zinc-950 dark:text-white">
          Toutes les {knownCount} formules / règles sues par cœur !
        </h2>
        <p className="text-sm text-zinc-500">
          La file de session est vide. Tu peux recommencer en ordre mélangé pour ancrer encore plus vite.
        </p>
        <button
          onClick={reset}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition cursor-pointer ${accentBtn}`}
        >
          <RotateCcw className="h-4 w-4" /> Recommencer le drill Feuille Blanche
        </button>
      </div>
    );
  }

  return (
    <div className="studio-card mx-auto max-w-2xl rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between gap-2">
        <span className={`inline-flex rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-bold ${accentSoft}`}>
          {current.category}
        </span>
        <span className="font-mono text-xs text-zinc-500">
          Restantes : <strong className="text-zinc-900 dark:text-white">{queue.length}</strong> · Validées : {knownCount}
        </span>
      </div>

      <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/60 p-6 text-center space-y-3">
        <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-400">
          Récite la formule ou règle exacte de tête
        </p>
        <h2 className="text-base sm:text-xl font-bold text-zinc-950 dark:text-white leading-snug">
          {current.prompt}
        </h2>
      </div>

      {!revealed ? (
        <div className="flex justify-center">
          <button
            onClick={() => setRevealed(true)}
            className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition cursor-pointer ${accentBtn}`}
          >
            <Eye className="h-4 w-4" /> Révéler la réponse exacte
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-950/20 p-5 space-y-3">
            <p className="text-sm sm:text-base font-bold text-zinc-950 dark:text-white">
              {current.answer}
            </p>
            {current.answerLatex && (
              <div className="rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 overflow-x-auto">
                <MathFormula block tex={current.answerLatex} />
              </div>
            )}
            {current.answerCode && (
              <pre className="overflow-x-auto rounded-lg bg-[#0c0c0f] p-3 font-mono text-xs text-zinc-100">
                <code>{current.answerCode}</code>
              </pre>
            )}
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {current.explanation}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={markAgain}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-500/10 py-3 text-xs sm:text-sm font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 transition cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" /> À revoir (fin de file)
            </button>
            <button
              onClick={markKnown}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-3 text-xs sm:text-sm font-bold text-white hover:bg-emerald-700 transition cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" /> Je la sais par cœur
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* ================= 3. RÉCAPITULATIF À TROUS ================= */
const ParCoeurSheetList: React.FC<{
  items: ParCoeurItem[];
  accentSoft: string;
}> = ({ items, accentSoft }) => {
  const [blurAll, setBlurAll] = useState(true);
  const [unblurred, setUnblurred] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button
          onClick={() => {
            setBlurAll((b) => !b);
            setUnblurred({});
          }}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
            blurAll
              ? 'border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-950'
              : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200'
          }`}
        >
          {blurAll ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          {blurAll ? 'Réponses masquées (cliquer une carte pour révéler)' : 'Tout afficher'}
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {items.map((it) => {
          const hidden = blurAll && !unblurred[it.id];
          return (
            <div
              key={it.id}
              onClick={() => blurAll && setUnblurred((p) => ({ ...p, [it.id]: !p[it.id] }))}
              className={`studio-card rounded-2xl p-5 space-y-3 ${
                blurAll ? 'cursor-pointer hover:border-zinc-400 dark:hover:border-zinc-600' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold ${accentSoft}`}>
                  {it.category}
                </span>
                {it.tag && <span className="font-mono text-[10px] text-zinc-400">{it.tag}</span>}
              </div>
              <p className="text-xs sm:text-sm font-bold text-zinc-950 dark:text-white leading-snug">
                {it.prompt}
              </p>
              <div className={hidden ? 'cloze-hidden rounded-lg bg-zinc-100/70 dark:bg-zinc-800/50 p-3' : 'rounded-lg bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200/70 dark:border-zinc-800 p-3 space-y-2'}>
                {it.answerLatex ? (
                  <MathFormula block tex={it.answerLatex} />
                ) : (
                  <p className="text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                    {it.answer}
                  </p>
                )}
                {it.answerLatex && (
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{it.answer}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
