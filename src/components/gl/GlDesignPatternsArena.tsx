import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Layers,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Swords,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  DESIGN_PATTERN_CARDS,
  DESIGN_PATTERN_DUELS,
  DESIGN_PATTERN_QUESTIONS,
  DesignPatternQuestion,
  PatternFamily,
  PatternQuizAngle,
  generateDesignPatternInfinite,
} from '../../data/gl/designPatternsQuiz';
import { useQuizKeyboard } from '../../hooks/useQuizKeyboard';

type ArenaTab = 'quiz' | 'duel' | 'infinite' | 'catalogue';

function shuffleArr<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const FAMILY_META: Record<PatternFamily, { label: string; badge: string }> = {
  creation: {
    label: 'Création',
    badge: 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/25',
  },
  structural: {
    label: 'Structural',
    badge: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
  },
  behavioral: {
    label: 'Comportemental',
    badge: 'bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 border-indigo-500/25',
  },
};

export const GlDesignPatternsArena: React.FC = () => {
  const [tab, setTab] = useState<ArenaTab>('quiz');

  return (
    <div className="space-y-6">
      {/* Arena Header */}
      <div className="studio-card rounded-2xl p-6 sm:p-7 relative overflow-hidden">
        <div className="hero-dot-overlay pointer-events-none absolute inset-0" />
        <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/25 bg-rose-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700 dark:text-rose-300">
              <Sparkles className="h-3 w-3" />
              Spécial Patrons de Conception GoF · CEL
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white">
              Arène Design Patterns — 23 Patrons GoF + Objet nul &amp; Double Dispatch
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              {DESIGN_PATTERN_QUESTIONS.length} questions (dont le QCM officiel 23 GoF des annales), {DESIGN_PATTERN_DUELS.length} duels 1v1
              de faux-amis, un drill infini et le catalogue auto-testable des {DESIGN_PATTERN_CARDS.length} patrons.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 shrink-0">
            {[
              { id: 'quiz' as ArenaTab, icon: Layers, label: `Quiz (${DESIGN_PATTERN_QUESTIONS.length})` },
              { id: 'duel' as ArenaTab, icon: Swords, label: `Duels Faux-Amis (${DESIGN_PATTERN_DUELS.length})` },
              { id: 'infinite' as ArenaTab, icon: Zap, label: 'Drill Infini' },
              { id: 'catalogue' as ArenaTab, icon: Eye, label: 'Catalogue Auto-Test' },
            ].map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-xs'
                      : 'border border-zinc-200/90 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {tab === 'quiz' && <PatternAngleQuiz />}
      {tab === 'duel' && <PatternDuelRunner />}
      {tab === 'infinite' && <PatternInfiniteDrill />}
      {tab === 'catalogue' && <PatternCatalogueRecall />}
    </div>
  );
};

/* ================= 1. MULTI-ANGLE QUIZ ================= */
const PatternAngleQuiz: React.FC = () => {
  const [angle, setAngle] = useState<PatternQuizAngle | 'all'>('all');
  const [questions, setQuestions] = useState<DesignPatternQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const rebuild = (filter: PatternQuizAngle | 'all') => {
    const pool =
      filter === 'all'
        ? DESIGN_PATTERN_QUESTIONS
        : DESIGN_PATTERN_QUESTIONS.filter((q) => q.angle === filter);
    const prepared = shuffleArr(pool).map((q) => {
      const correctText = q.options[q.correctIndex];
      const opts = shuffleArr(q.options);
      return { ...q, options: opts, correctIndex: opts.indexOf(correctText) };
    });
    setQuestions(prepared);
    setIdx(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  };

  useEffect(() => {
    rebuild(angle);
  }, [angle]);

  const q = questions[idx];

  const pickOption = (i: number) => {
    if (selected !== null || !q) return;
    setSelected(i);
    if (i === q.correctIndex) setScore((s) => s + 1);
  };

  const next = () => {
    if (idx + 1 >= questions.length) setDone(true);
    else {
      setIdx((n) => n + 1);
      setSelected(null);
    }
  };

  const angles: { id: PatternQuizAngle | 'all'; label: string }[] = [
    { id: 'all', label: `Tous (${DESIGN_PATTERN_QUESTIONS.length})` },
    { id: 'annale-qcm', label: 'QCM Officiel 23 GoF (Annale)' },
    { id: 'scenario', label: 'Scénario → Patron' },
    { id: 'code', label: 'Code & JDK → Patron' },
    { id: 'faux-amis', label: 'Faux-Amis & Pièges' },
    { id: 'uml-cons', label: 'UML & Conséquences' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {angles.map((a) => (
            <button
              key={a.id}
              onClick={() => setAngle(a.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                angle === a.id
                  ? 'border-rose-500 bg-rose-500/12 text-rose-700 dark:text-rose-300'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400'
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>
        {!done && questions.length > 0 && (
          <span className="font-mono text-xs text-zinc-500">
            Session : <strong className="text-zinc-900 dark:text-white">{score}</strong> / {idx + (selected !== null ? 1 : 0)}
          </span>
        )}
      </div>

      {done ? (
        <div className="studio-card mx-auto max-w-xl rounded-2xl p-8 text-center space-y-4">
          <Trophy className="mx-auto h-11 w-11 text-amber-500" />
          <h3 className="text-2xl font-bold text-zinc-950 dark:text-white">
            Série Design Patterns : {score} / {questions.length}
          </h3>
          <p className="text-sm text-zinc-500">
            Score de réussite : {Math.round((score / Math.max(1, questions.length)) * 100)} %.
          </p>
          <button
            onClick={() => rebuild(angle)}
            className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" /> Relancer en ordre mélangé
          </button>
        </div>
      ) : q ? (
        <PatternQuestionBox
          q={q}
          counter={`Question ${idx + 1} / ${questions.length}`}
          selected={selected}
          onSelect={pickOption}
          onNext={next}
          nextLabel={idx + 1 >= questions.length ? 'Voir le bilan' : 'Question suivante'}
        />
      ) : null}
    </div>
  );
};

/* ================= 2. 1v1 DUELS DE FAUX-AMIS ================= */
const PatternDuelRunner: React.FC = () => {
  const [deck, setDeck] = useState(() => shuffleArr(DESIGN_PATTERN_DUELS));
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<'left' | 'right' | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const duel = deck[idx];

  const reset = () => {
    setDeck(shuffleArr(DESIGN_PATTERN_DUELS));
    setIdx(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  const choose = (side: 'left' | 'right') => {
    if (picked !== null || !duel) return;
    setPicked(side);
    if (side === duel.winner) setScore((s) => s + 1);
  };

  const next = () => {
    if (idx + 1 >= deck.length) setFinished(true);
    else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  };

  if (finished) {
    return (
      <div className="studio-card mx-auto max-w-xl rounded-2xl p-8 text-center space-y-4">
        <Swords className="mx-auto h-11 w-11 text-rose-500" />
        <h3 className="text-2xl font-bold text-zinc-950 dark:text-white">
          Duels Faux-Amis : {score} / {deck.length}
        </h3>
        <p className="text-sm text-zinc-500">
          {score === deck.length
            ? 'Zéro confusion entre patrons proches, prêt pour l’examen !'
            : 'Rejoue une passe rapide pour fixer les dernières distinctions.'}
        </p>
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 cursor-pointer"
        >
          <RefreshCw className="h-4 w-4" /> Rejouer les {deck.length} duels
        </button>
      </div>
    );
  }

  const ok = picked === duel.winner;

  return (
    <div className="studio-card mx-auto max-w-2xl rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/25 bg-rose-500/10 px-2.5 py-1 font-mono text-xs font-bold text-rose-700 dark:text-rose-300">
          <Swords className="h-3.5 w-3.5" /> {duel.pairLabel}
        </span>
        <span className="font-mono text-xs text-zinc-500">
          Duel {idx + 1} / {deck.length} · <strong className="text-zinc-900 dark:text-white">{score}</strong> ok
        </span>
      </div>

      <div className="rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/75 dark:bg-zinc-950/60 p-5 text-center">
        <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-2">
          Lequel des deux patrons correspond à cet énoncé ?
        </p>
        <p className="text-base sm:text-lg font-bold text-zinc-950 dark:text-white leading-snug">
          {duel.clue}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {(['left', 'right'] as const).map((side) => {
          const label = side === 'left' ? duel.left : duel.right;
          let cls =
            'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white hover:border-rose-500 hover:bg-rose-50/50 dark:hover:bg-rose-950/20';
          if (picked !== null) {
            if (side === duel.winner) {
              cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/35 text-emerald-900 dark:text-emerald-200 ring-1 ring-emerald-500';
            } else if (side === picked) {
              cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/35 text-rose-900 dark:text-rose-200';
            } else {
              cls = 'border-zinc-200/60 dark:border-zinc-800/60 opacity-45';
            }
          }
          return (
            <button
              key={side}
              disabled={picked !== null}
              onClick={() => choose(side)}
              className={`rounded-xl border-2 px-5 py-4 text-center text-sm sm:text-base font-bold transition ${
                picked === null ? 'cursor-pointer' : 'cursor-default'
              } ${cls}`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div
          className={`rounded-xl border p-4 text-xs sm:text-sm space-y-2 ${
            ok
              ? 'border-emerald-500/30 bg-emerald-50/60 dark:bg-emerald-950/25 text-emerald-900 dark:text-emerald-200'
              : 'border-rose-500/30 bg-rose-50/60 dark:bg-rose-950/25 text-rose-900 dark:text-rose-200'
          }`}
        >
          <p className="font-bold">{ok ? 'Exact !' : `Non, c’était ${duel.winner === 'left' ? duel.left : duel.right}.`}</p>
          <p className="leading-relaxed">{duel.explanation}</p>
          <div className="flex justify-end pt-1">
            <button
              onClick={next}
              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-white px-4 py-2 text-xs font-bold text-white dark:text-zinc-950 hover:opacity-90 cursor-pointer"
            >
              Duel suivant <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* ================= 3. DRILL INFINI ================= */
const PatternInfiniteDrill: React.FC = () => {
  const [q, setQ] = useState<DesignPatternQuestion>(() => generateDesignPatternInfinite());
  const [selected, setSelected] = useState<number | null>(null);
  const [count, setCount] = useState(1);
  const [hits, setHits] = useState(0);

  const pick = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.correctIndex) setHits((h) => h + 1);
  };

  const next = () => {
    setQ(generateDesignPatternInfinite());
    setSelected(null);
    setCount((c) => c + 1);
  };

  return (
    <PatternQuestionBox
      q={q}
      counter={`Tirage #${count} · ${hits} justes`}
      selected={selected}
      onSelect={pick}
      onNext={next}
      nextLabel="Nouveau tirage Design Pattern"
    />
  );
};

/* ================= 4. CATALOGUE AUTO-TEST ================= */
const PatternCatalogueRecall: React.FC = () => {
  const [family, setFamily] = useState<PatternFamily | 'all'>('all');
  const [blindMode, setBlindMode] = useState(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const visible = useMemo(
    () =>
      family === 'all'
        ? DESIGN_PATTERN_CARDS
        : DESIGN_PATTERN_CARDS.filter((c) => c.family === family),
    [family]
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all' as const, label: `Tous (${DESIGN_PATTERN_CARDS.length})` },
            { id: 'creation' as const, label: 'Création (3)' },
            { id: 'structural' as const, label: 'Structuraux (5)' },
            { id: 'behavioral' as const, label: 'Comportementaux (7)' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFamily(f.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                family === f.id
                  ? 'border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-950'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => {
            setBlindMode((b) => !b);
            setRevealed({});
          }}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
            blindMode
              ? 'border-rose-500 bg-rose-600 text-white'
              : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:border-rose-400'
          }`}
        >
          {blindMode ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          {blindMode ? 'Mode Auto-Test ACTIF (cliquer pour révéler)' : 'Masquer les noms (Auto-Test)'}
        </button>
      </div>

      <div className="grid gap-3.5 md:grid-cols-2">
        {visible.map((p) => {
          const isHidden = blindMode && !revealed[p.id];
          const fm = FAMILY_META[p.family];
          return (
            <div
              key={p.id}
              onClick={() =>
                blindMode && setRevealed((prev) => ({ ...prev, [p.id]: !prev[p.id] }))
              }
              className={`studio-card rounded-2xl p-5 space-y-3 ${
                blindMode ? 'cursor-pointer hover:border-rose-400' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className={`inline-flex rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold ${fm.badge}`}>
                    {fm.label}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-zinc-950 dark:text-white">
                    {isHidden ? (
                      <span className="inline-block rounded-md bg-zinc-200 dark:bg-zinc-800 px-3 py-0.5 text-zinc-400 select-none">
                        ??? (cliquer pour révéler)
                      </span>
                    ) : (
                      <>
                        {p.name}{' '}
                        <span className="font-mono text-xs font-medium text-zinc-400">
                          {p.englishName}
                        </span>
                      </>
                    )}
                  </h3>
                </div>
                <span className="font-mono text-[10px] text-zinc-400 text-right max-w-[140px]">
                  {p.variability}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {p.intent}
              </p>

              <div className="rounded-lg bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200/70 dark:border-zinc-800 px-3 py-2 text-[11px] font-mono text-zinc-600 dark:text-zinc-300">
                <span className="text-zinc-400 uppercase font-bold mr-1.5">Exemples :</span>
                {p.examples}
              </div>

              <div className="flex items-start gap-2 rounded-lg border border-rose-500/20 bg-rose-50/40 dark:bg-rose-950/20 px-3 py-2 text-xs text-rose-900 dark:text-rose-200">
                <ShieldAlert className="h-3.5 w-3.5 shrink-0 mt-0.5 text-rose-500" />
                <span>{p.trap}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ================= SHARED QUESTION CARD ================= */
const PatternQuestionBox: React.FC<{
  q: DesignPatternQuestion;
  counter: string;
  selected: number | null;
  onSelect: (idx: number) => void;
  onNext: () => void;
  nextLabel: string;
}> = ({ q, counter, selected, onSelect, onNext, nextLabel }) => {
  const answered = selected !== null;
  const isRight = selected === q.correctIndex;

  useQuizKeyboard({
    optionCount: q.options.length,
    isAnswered: answered,
    onSelect,
    onNext,
  });

  return (
    <div className="studio-card mx-auto max-w-3xl rounded-2xl p-6 sm:p-8 space-y-5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex rounded-lg border border-rose-500/25 bg-rose-500/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-rose-700 dark:text-rose-300">
          {q.patternTag}
        </span>
        <span className="font-mono text-xs text-zinc-400">{counter}</span>
      </div>

      <div className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-zinc-950 dark:text-white leading-snug">
          {q.question}
        </h3>
        {q.code && (
          <pre className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#0c0c0f] p-4 font-mono text-xs text-rose-200 leading-relaxed">
            <code>{q.code}</code>
          </pre>
        )}
      </div>

      <div className="grid gap-2.5">
        {q.options.map((opt, i) => {
          let cls =
            'border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40 hover:border-rose-400 hover:bg-rose-50/30 dark:hover:bg-rose-950/20 text-zinc-800 dark:text-zinc-200';
          if (answered) {
            if (i === q.correctIndex) {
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
              onClick={() => onSelect(i)}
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
              {answered && i === q.correctIndex && (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
              )}
              {answered && i === selected && i !== q.correctIndex && (
                <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
              )}
            </button>
          );
        })}
      </div>

      {answered && (
        <div
          className={`rounded-xl border p-4 text-xs sm:text-sm space-y-2 ${
            isRight
              ? 'border-emerald-500/30 bg-emerald-50/60 dark:bg-emerald-950/25 text-emerald-900 dark:text-emerald-200'
              : 'border-rose-500/30 bg-rose-50/60 dark:bg-rose-950/25 text-rose-900 dark:text-rose-200'
          }`}
        >
          <p className="font-bold">{isRight ? 'Exact !' : 'Correction à retenir :'}</p>
          <p className="leading-relaxed">{q.explanation}</p>
          <div className="flex items-center justify-between gap-2 pt-1">
            <span className="hidden sm:inline font-mono text-[11px] opacity-65">
              Raccourcis : 1–4 / A–D · Entrée →
            </span>
            <button
              onClick={onNext}
              className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-white px-4 py-2 text-xs font-bold text-white dark:text-zinc-950 hover:opacity-90 cursor-pointer"
            >
              {nextLabel} <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
