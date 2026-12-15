import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Clock,
  Code2,
  Flame,
  GraduationCap,
  Heart,
  Link2,
  ListChecks,
  RefreshCw,
  Sparkles,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import { PfModuleId, PfQuizMode, PfQuizQuestion } from '../../types';
import { PF_MODULE_COLORS, PF_MODULE_MAP, PF_MODULES } from '../../data/pf/modules';
import { PF_QUIZ_QUESTIONS } from '../../data/pf/quizzes';
import {
  PF_MATCH_DECKS,
  PF_TRUE_FALSE_ITEMS,
  PF_WORKSHOP_CHALLENGES,
} from '../../data/pf/games';
import {
  generatePfProceduralBatch,
  generatePfProceduralQuestion,
} from '../../data/pf/proceduralGenerator';
import { MathFormula } from '../MathText';
import { useQuizKeyboard } from '../../hooks/useQuizKeyboard';

interface PfQuizSuiteViewProps {
  mode: PfQuizMode;
  initialModuleFilter: PfModuleId | 'all';
  onChangeMode: (mode: PfQuizMode) => void;
  onOpenMemo: () => void;
}

function shuffleArr<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const PfQuizSuiteView: React.FC<PfQuizSuiteViewProps> = ({
  mode,
  initialModuleFilter,
  onChangeMode,
  onOpenMemo,
}) => {
  const [modFilter, setModFilter] = useState<PfModuleId | 'all'>(initialModuleFilter);

  useEffect(() => {
    setModFilter(initialModuleFilter);
  }, [initialModuleFilter]);

  if (mode === 'hub') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Quiz &amp; Jeux de Mémorisation — Programmation Fonctionnelle (OCaml)
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            6 modes complémentaires sur les TD 1 à TD 4 : QCM, générateur infini, pièges Vrai/Faux, association, atelier pas à pas et examen blanc.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              id: 'qcm' as PfQuizMode,
              icon: ListChecks,
              title: 'QCM Ciblé par TD',
              badge: `${PF_QUIZ_QUESTIONS.length} questions`,
              desc: 'Questions rapides de TD 1 à TD 4 (portée, récursion, inférence, option, listes & fold) — tout se fait de tête.',
              color: 'text-orange-600 dark:text-orange-400 bg-orange-500/12',
            },
            {
              id: 'procedural' as PfQuizMode,
              icon: Zap,
              title: 'Générateur Infini OCaml',
              badge: 'Illimité',
              desc: 'Questions rapides à la volée : masquage, fermetures, récursion terminale, types et map/filter/fold.',
              color: 'text-sky-600 dark:text-sky-400 bg-sky-500/12',
            },
            {
              id: 'speed-tf' as PfQuizMode,
              icon: Flame,
              title: 'Sprint Pièges Vrai / Faux',
              badge: `${PF_TRUE_FALSE_ITEMS.length} pièges · 60s`,
              desc: 'Déjoue tous les pièges OCaml : not 0, \'a\' ^ "bcd", if sans else, Random.int, occurs-check, renverse O(n²)...',
              color: 'text-rose-600 dark:text-rose-400 bg-rose-500/12',
            },
            {
              id: 'match' as PfQuizMode,
              icon: Link2,
              title: 'Association Éclair',
              badge: '5 decks chrono',
              desc: 'Opérateurs, Évaluation/Fermetures, Inférence TD 3, Monade option et Complexités/Itérateurs.',
              color: 'text-amber-600 dark:text-amber-400 bg-amber-500/12',
            },
            {
              id: 'workshop' as PfQuizMode,
              icon: Code2,
              title: 'Atelier Pratique OCaml',
              badge: `${PF_WORKSHOP_CHALLENGES.length} défis`,
              desc: 'Déroule pas à pas la trace de fermeture TD 2, Syracuse, l’inférence TD 3, bind/compose, renverse O(n) et le Tas 2022.',
              color: 'text-violet-600 dark:text-violet-400 bg-violet-500/12',
            },
            {
              id: 'mock-exam' as PfQuizMode,
              icon: GraduationCap,
              title: 'Examen Blanc OCaml',
              badge: '20 Q · 20 min',
              desc: '20 questions mixtes (TD 1 à TD 4, cours + aléatoire), chronomètre 20 min, note /20 et bilan par TD.',
              color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/12',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                onClick={() => onChangeMode(card.id)}
                className="group flex flex-col justify-between rounded-3xl border border-orange-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-orange-500/60 hover:shadow-md cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-2xl ${card.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                      {card.badge}
                    </span>
                  </div>
                  <h2 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    {card.title}
                  </h2>
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-orange-700 dark:text-orange-400 group-hover:translate-x-0.5 transition">
                  Lancer <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => onChangeMode('hub')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Retour aux 6 modes de Quiz OCaml
        </button>

        {mode !== 'mock-exam' && (
          <button
            onClick={onOpenMemo}
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/35 bg-amber-500/12 px-3 py-1.5 text-xs font-bold text-amber-800 dark:text-amber-300 hover:bg-amber-500/20 transition cursor-pointer"
          >
            <BookMarked className="h-3.5 w-3.5" /> Mémo OCaml
          </button>
        )}
      </div>

      {mode === 'qcm' && <PfQcmRunner modFilter={modFilter} setModFilter={setModFilter} />}
      {mode === 'procedural' && <PfProceduralRunner modFilter={modFilter} setModFilter={setModFilter} />}
      {mode === 'speed-tf' && <PfSpeedTfRunner />}
      {mode === 'match' && <PfMatchRunner />}
      {mode === 'workshop' && <PfWorkshopRunner />}
      {mode === 'mock-exam' && <PfMockExamRunner />}
    </div>
  );
};

/* =====================================================================
 * 1. QCM CIBLE
 * ===================================================================== */
const PfQcmRunner: React.FC<{
  modFilter: PfModuleId | 'all';
  setModFilter: (id: PfModuleId | 'all') => void;
}> = ({ modFilter, setModFilter }) => {
  const [questions, setQuestions] = useState<PfQuizQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [sessionScore, setSessionScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const buildSession = (filter: PfModuleId | 'all') => {
    const pool =
      filter === 'all'
        ? PF_QUIZ_QUESTIONS
        : PF_QUIZ_QUESTIONS.filter((q) => q.moduleId === filter);
    const prepared = shuffleArr(pool).map((q) => {
      const correctText = q.options[q.correctIndex];
      const shuffledOpts = shuffleArr(q.options);
      return { ...q, options: shuffledOpts, correctIndex: shuffledOpts.indexOf(correctText) };
    });
    setQuestions(prepared);
    setIdx(0);
    setSelected(null);
    setSessionScore(0);
    setFinished(false);
  };

  useEffect(() => {
    buildSession(modFilter);
  }, [modFilter]);

  const q = questions[idx];

  const choose = (optIdx: number) => {
    if (selected !== null || !q) return;
    setSelected(optIdx);
    if (optIdx === q.correctIndex) setSessionScore((s) => s + 1);
  };

  const next = () => {
    if (idx + 1 >= questions.length) setFinished(true);
    else {
      setIdx((i) => i + 1);
      setSelected(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">QCM Ciblé OCaml</h2>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setModFilter('all')}
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
              modFilter === 'all'
                ? 'border-orange-600 bg-orange-600 text-white'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
            }`}
          >
            Tous ({PF_QUIZ_QUESTIONS.length})
          </button>
          {PF_MODULES.map((m) => (
            <button
              key={m.id}
              onClick={() => setModFilter(m.id)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                modFilter === m.id
                  ? PF_MODULE_COLORS[m.id].badge
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
              }`}
            >
              {m.code}
            </button>
          ))}
        </div>
      </div>

      {finished ? (
        <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-4">
          <Trophy className="mx-auto h-12 w-12 text-amber-500" />
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            Série terminée : {sessionScore} / {questions.length}
          </h3>
          <p className="text-sm text-slate-500">
            Réussite : {Math.round((sessionScore / Math.max(1, questions.length)) * 100)} %.
          </p>
          <button
            onClick={() => buildSession(modFilter)}
            className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" /> Relancer une série mélangée
          </button>
        </div>
      ) : q ? (
        <PfQuestionCard
          question={q}
          index={idx}
          total={questions.length}
          selected={selected}
          onSelect={choose}
          onNext={next}
        />
      ) : null}
    </div>
  );
};

/* =====================================================================
 * 2. GENERATEUR INFINI PROCEDURAL OCAML
 * ===================================================================== */
const PfProceduralRunner: React.FC<{
  modFilter: PfModuleId | 'all';
  setModFilter: (id: PfModuleId | 'all') => void;
}> = ({ modFilter, setModFilter }) => {
  const [question, setQuestion] = useState<PfQuizQuestion>(() =>
    generatePfProceduralQuestion(modFilter)
  );
  const [selected, setSelected] = useState<number | null>(null);
  const [count, setCount] = useState(1);

  const loadNew = (filter = modFilter) => {
    setQuestion(generatePfProceduralQuestion(filter));
    setSelected(null);
    setCount((c) => c + 1);
  };

  useEffect(() => {
    setQuestion(generatePfProceduralQuestion(modFilter));
    setSelected(null);
  }, [modFilter]);

  const genModules: { id: PfModuleId | 'all'; label: string }[] = [
    { id: 'all', label: 'Tous thèmes' },
    { id: 'p1', label: 'TD 1 Portée & Fermetures' },
    { id: 'p2', label: 'TD 2 Récursion terminale' },
    { id: 'p3', label: 'TD 3 Inférence de types' },
    { id: 'p4', label: 'TD 4 Listes & fold' },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Zap className="h-5 w-5 text-sky-500" /> Générateur Infini d’Exercices OCaml
          </h2>
          <p className="text-xs text-slate-500">
            Questions courtes générées à la volée — tout se fait de tête, sans brouillon !
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {genModules.map((g) => (
            <button
              key={g.id}
              onClick={() => setModFilter(g.id)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                modFilter === g.id
                  ? 'border-sky-600 bg-sky-600 text-white'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <PfQuestionCard
        question={question}
        index={count - 1}
        total={0}
        selected={selected}
        onSelect={(i) => selected === null && setSelected(i)}
        onNext={() => loadNew(modFilter)}
        nextLabel="Générer un nouvel exercice"
      />
    </div>
  );
};

const PfQuestionCard: React.FC<{
  question: PfQuizQuestion;
  index: number;
  total: number;
  selected: number | null;
  onSelect: (idx: number) => void;
  onNext: () => void;
  nextLabel?: string;
}> = ({ question, index, total, selected, onSelect, onNext, nextLabel }) => {
  const colors = PF_MODULE_COLORS[question.moduleId];
  const isAnswered = selected !== null;
  const isRight = selected === question.correctIndex;

  useQuizKeyboard({
    optionCount: question.options.length,
    isAnswered,
    onSelect,
    onNext,
  });

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-orange-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className={`rounded-lg border px-2.5 py-0.5 font-mono text-xs font-bold ${colors.badge}`}>
            {PF_MODULE_MAP[question.moduleId].code} · {PF_MODULE_MAP[question.moduleId].shortTitle}
          </span>
          <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-semibold uppercase text-slate-500">
            {question.difficulty}
          </span>
          {question.isProcedural && (
            <span className="rounded-md bg-sky-500/12 px-2 py-0.5 text-[11px] font-semibold text-sky-700 dark:text-sky-300">
              Aléatoire
            </span>
          )}
        </div>
        <span className="font-mono text-xs font-semibold text-slate-400">
          {total > 0 ? `Q ${index + 1} / ${total}` : `Exo #${index + 1}`}
        </span>
      </div>

      <div className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
          {question.question}
        </h3>
        {question.latex && <MathFormula block tex={question.latex} />}
        {question.code && (
          <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3.5 font-mono text-xs text-amber-200 leading-relaxed">
            <code>{question.code}</code>
          </pre>
        )}
      </div>

      <div className="grid gap-2.5">
        {question.options.map((opt, i) => {
          let cls =
            'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 hover:border-orange-400 hover:bg-orange-50/40 dark:hover:bg-orange-950/20 text-slate-800 dark:text-slate-200';
          if (isAnswered) {
            if (i === question.correctIndex) {
              cls =
                'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 ring-1 ring-emerald-500';
            } else if (i === selected) {
              cls =
                'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
            } else {
              cls = 'border-slate-200/50 dark:border-slate-800/50 opacity-50 text-slate-500';
            }
          }
          return (
            <button
              key={i}
              disabled={isAnswered}
              onClick={() => onSelect(i)}
              className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition ${
                !isAnswered ? 'cursor-pointer' : 'cursor-default'
              } ${cls}`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-current/20 font-mono text-xs font-bold">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="font-mono text-xs sm:text-sm">{opt}</span>
              </div>
              {isAnswered && i === question.correctIndex && (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
              )}
              {isAnswered && i === selected && i !== question.correctIndex && (
                <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
              )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div
          className={`rounded-2xl border p-4 text-sm space-y-2 ${
            isRight
              ? 'border-emerald-500/30 bg-emerald-50/60 dark:bg-emerald-950/25 text-emerald-900 dark:text-emerald-200'
              : 'border-rose-500/30 bg-rose-50/60 dark:bg-rose-950/25 text-rose-900 dark:text-rose-200'
          }`}
        >
          <p className="font-bold">{isRight ? 'Exact !' : 'À retenir pour l’examen :'}</p>
          <p className="text-xs sm:text-sm leading-relaxed">{question.explanation}</p>
          {question.explanationLatex && (
            <div className="rounded-xl bg-white/80 dark:bg-slate-950/60 px-3 py-1.5 overflow-x-auto">
              <MathFormula block tex={question.explanationLatex} />
            </div>
          )}
          <div className="pt-2 flex items-center justify-between gap-2">
            <span className="hidden sm:inline font-mono text-[11px] opacity-65">
              Raccourcis : 1–4 / A–D · Entrée →
            </span>
            <button
              onClick={onNext}
              className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-bold text-white hover:bg-orange-700 cursor-pointer"
            >
              {nextLabel || 'Question suivante'} <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* =====================================================================
 * 3. SPRINT VRAI / FAUX (60s + 3 VIES)
 * ===================================================================== */
const PfSpeedTfRunner: React.FC = () => {
  const [phase, setPhase] = useState<'ready' | 'playing' | 'over'>('ready');
  const [deck, setDeck] = useState(() => shuffleArr(PF_TRUE_FALSE_ITEMS));
  const [idx, setIdx] = useState(0);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(60);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const start = () => {
    setDeck(shuffleArr(PF_TRUE_FALSE_ITEMS));
    setIdx(0);
    setLives(3);
    setTimeLeft(60);
    setScore(0);
    setFeedback(null);
    setPhase('playing');
  };

  useEffect(() => {
    if (phase !== 'playing' || feedback !== null) return;
    const t = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(t);
          setPhase('over');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [phase, feedback]);

  const item = deck[idx % deck.length];

  const answer = (val: boolean) => {
    if (phase !== 'playing' || feedback) return;
    const ok = val === item.isTrue;
    if (ok) {
      setScore((s) => s + 1);
      setFeedback({ ok: true, text: item.explanation });
      setTimeout(() => {
        setFeedback(null);
        setIdx((i) => i + 1);
      }, 950);
    } else {
      const nextLives = lives - 1;
      setLives(nextLives);
      setFeedback({ ok: false, text: item.explanation });
      if (nextLives <= 0) {
        setTimeout(() => setPhase('over'), 1800);
      }
    }
  };

  if (phase === 'ready') {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-orange-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-5 shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-500">
          <Flame className="h-7 w-7" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Sprint Pièges OCaml — Vrai / Faux
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          60 secondes, 3 vies, {PF_TRUE_FALSE_ITEMS.length} affirmations ciblant tous les grands pièges d’OCaml
          (shadowing, fermetures, Random.int, typage strict, occurs-check, fold_left vs fold_right et Tas 2022) !
        </p>
        <button
          onClick={start}
          className="rounded-xl bg-orange-600 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-orange-700 transition cursor-pointer"
        >
          Démarrer le Sprint (60s)
        </button>
      </div>
    );
  }

  if (phase === 'over') {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-4 shadow-sm">
        <Trophy className="mx-auto h-12 w-12 text-amber-500" />
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Sprint terminé !</h2>
        <p className="font-mono text-4xl font-extrabold text-orange-600 dark:text-orange-400">
          {score} bonnes réponses
        </p>
        <p className="text-xs text-slate-500">
          {lives === 0 ? 'Plus de vies restantes.' : 'Temps écoulé !'}
        </p>
        <button
          onClick={start}
          className="rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 cursor-pointer"
        >
          Rejouer un Sprint
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="flex items-center justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3">
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <Heart
              key={i}
              className={`h-5 w-5 ${i < lives ? 'fill-rose-500 text-rose-500' : 'text-slate-300 dark:text-slate-700'}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-1.5 font-mono text-sm font-bold text-slate-800 dark:text-slate-100">
          <Clock className="h-4 w-4 text-amber-500" />
          <span className={timeLeft <= 10 ? 'text-rose-500' : ''}>{timeLeft}s</span>
        </div>
        <span className="font-mono text-sm font-bold text-orange-600 dark:text-orange-400">
          {score} ok
        </span>
      </div>

      <div className="rounded-3xl border border-orange-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between gap-2">
          <span className={`rounded-lg border px-2 py-0.5 font-mono text-xs font-bold ${PF_MODULE_COLORS[item.moduleId].badge}`}>
            {PF_MODULE_MAP[item.moduleId].code} · {PF_MODULE_MAP[item.moduleId].shortTitle}
          </span>
          {item.trapLabel && (
            <span className="rounded-full bg-rose-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-rose-600 dark:text-rose-400">
              Piège · {item.trapLabel}
            </span>
          )}
        </div>

        <p className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug text-center py-3">
          {item.statement}
        </p>

        {!feedback ? (
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => answer(true)}
              className="rounded-2xl border-2 border-emerald-500/40 bg-emerald-500/10 py-4 text-base font-extrabold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500 hover:text-white transition cursor-pointer"
            >
              VRAI
            </button>
            <button
              onClick={() => answer(false)}
              className="rounded-2xl border-2 border-rose-500/40 bg-rose-500/10 py-4 text-base font-extrabold text-rose-700 dark:text-rose-300 hover:bg-rose-500 hover:text-white transition cursor-pointer"
            >
              FAUX
            </button>
          </div>
        ) : (
          <div
            className={`rounded-2xl border p-4 text-sm space-y-2 ${
              feedback.ok
                ? 'border-emerald-500/30 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                : 'border-rose-500/30 bg-rose-50 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200'
            }`}
          >
            <p className="font-bold">{feedback.ok ? 'Bien joué !' : 'Piégé !'}</p>
            <p className="text-xs sm:text-sm">{feedback.text}</p>
            {!feedback.ok && lives > 0 && (
              <button
                onClick={() => {
                  setFeedback(null);
                  setIdx((i) => i + 1);
                }}
                className="mt-2 rounded-xl bg-slate-900 dark:bg-white px-4 py-1.5 text-xs font-bold text-white dark:text-slate-900 cursor-pointer"
              >
                Continuer →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/* =====================================================================
 * 4. ASSOCIATION ECLAIR (5 DECKS)
 * ===================================================================== */
const PfMatchRunner: React.FC = () => {
  const [deckId, setDeckId] = useState(PF_MATCH_DECKS[0].id);
  const deck = PF_MATCH_DECKS.find((d) => d.id === deckId) || PF_MATCH_DECKS[0];

  const [leftOrder, setLeftOrder] = useState(() => shuffleArr(deck.pairs));
  const [rightOrder, setRightOrder] = useState(() => shuffleArr(deck.pairs));
  const [selLeft, setSelLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [started, setStarted] = useState(false);

  const resetDeck = (targetId: string) => {
    const d = PF_MATCH_DECKS.find((x) => x.id === targetId) || PF_MATCH_DECKS[0];
    setDeckId(targetId);
    setLeftOrder(shuffleArr(d.pairs));
    setRightOrder(shuffleArr(d.pairs));
    setSelLeft(null);
    setMatched([]);
    setWrongFlash(null);
    setElapsed(0);
    setStarted(false);
  };

  const isComplete = matched.length === deck.pairs.length;

  useEffect(() => {
    if (!started || isComplete) return;
    const t = setInterval(() => setElapsed((e) => +(e + 0.1).toFixed(1)), 100);
    return () => clearInterval(t);
  }, [started, isComplete]);

  const pickRight = (rightId: string) => {
    if (!selLeft || matched.includes(rightId)) return;
    if (!started) setStarted(true);
    if (selLeft === rightId) {
      setMatched((m) => [...m, rightId]);
      setSelLeft(null);
    } else {
      setWrongFlash(rightId);
      setTimeout(() => setWrongFlash(null), 450);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {PF_MATCH_DECKS.map((d) => (
          <button
            key={d.id}
            onClick={() => resetDeck(d.id)}
            className={`rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
              d.id === deck.id
                ? 'border-orange-600 bg-orange-600 text-white'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
            }`}
          >
            {d.title}
          </button>
        ))}
      </div>

      <div className="rounded-3xl border border-orange-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{deck.title}</h2>
            <p className="text-xs text-slate-500">{deck.subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-1 font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
              <Clock className="h-3.5 w-3.5 text-orange-500" /> {elapsed.toFixed(1)}s
            </span>
            <button
              onClick={() => resetDeck(deck.id)}
              className="rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              Rejouer
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            {leftOrder.map((p) => {
              const done = matched.includes(p.id);
              const active = selLeft === p.id;
              return (
                <button
                  key={p.id}
                  disabled={done}
                  onClick={() => {
                    if (!started) setStarted(true);
                    setSelLeft(p.id);
                  }}
                  className={`w-full rounded-xl border px-4 py-3 text-left font-mono text-xs sm:text-sm font-semibold transition ${
                    done
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 opacity-60'
                      : active
                      ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/50 text-orange-900 dark:text-orange-200 ring-2 ring-orange-500/40 cursor-pointer'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 text-slate-800 dark:text-slate-200 hover:border-orange-400 cursor-pointer'
                  }`}
                >
                  {p.left}
                </button>
              );
            })}
          </div>

          <div className="space-y-2">
            {rightOrder.map((p) => {
              const done = matched.includes(p.id);
              const isWrong = wrongFlash === p.id;
              return (
                <button
                  key={p.id}
                  disabled={done}
                  onClick={() => pickRight(p.id)}
                  className={`w-full rounded-xl border px-4 py-3 text-left text-xs sm:text-sm transition ${
                    p.isCode ? 'font-mono text-xs' : 'font-medium'
                  } ${
                    done
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 opacity-60'
                      : isWrong
                      ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-700'
                      : selLeft
                      ? 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-amber-400 cursor-pointer text-slate-800 dark:text-slate-200'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500'
                  }`}
                >
                  {p.right}
                </button>
              );
            })}
          </div>
        </div>

        {isComplete && (
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center space-y-2">
            <p className="text-base font-bold text-emerald-700 dark:text-emerald-300">
              Deck terminé en {elapsed.toFixed(1)} secondes !
            </p>
            <button
              onClick={() => resetDeck(deck.id)}
              className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
            >
              Recommencer pour battre ton chrono
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* =====================================================================
 * 5. ATELIER PRATIQUE OCAML (PAS A PAS)
 * ===================================================================== */
const PfWorkshopRunner: React.FC = () => {
  const [chalIdx, setChalIdx] = useState(0);
  const challenge = PF_WORKSHOP_CHALLENGES[chalIdx];
  const [stepIdx, setStepIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const shuffledChoices = useMemo(() => {
    const step = challenge.steps[stepIdx];
    return step ? shuffleArr(step.choices) : [];
  }, [challenge, stepIdx]);

  const switchChallenge = (nextIdx: number) => {
    setChalIdx(nextIdx);
    setStepIdx(0);
    setSelectedChoice(null);
    setWrongAttempts(0);
    setCompletedSteps([]);
  };

  const allDone = completedSteps.length === challenge.steps.length;
  const currentStep = challenge.steps[stepIdx];

  const handlePick = (choice: string) => {
    if (selectedChoice === currentStep.correctChoice) return;
    setSelectedChoice(choice);
    if (choice === currentStep.correctChoice) {
      setCompletedSteps((prev) => (prev.includes(stepIdx) ? prev : [...prev, stepIdx]));
    } else {
      setWrongAttempts((w) => w + 1);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Code2 className="h-5 w-5 text-orange-500" /> Atelier Pratique OCaml (Pas à pas)
        </h2>
        <p className="text-xs text-slate-500">
          Déroule les exercices incontournables (fermetures, Syracuse, inférence, option, renverse O(n) &amp; Tas 2022) étape par étape !
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {PF_WORKSHOP_CHALLENGES.map((c, i) => (
          <button
            key={c.id}
            onClick={() => switchChallenge(i)}
            className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              i === chalIdx
                ? 'border-orange-600 bg-orange-600 text-white'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
            }`}
          >
            {i + 1}. {c.title}
          </button>
        ))}
      </div>

      <div className="rounded-3xl border border-orange-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className={`rounded-lg border px-2 py-0.5 font-mono text-[11px] font-bold ${PF_MODULE_COLORS[challenge.moduleId].badge}`}>
                {challenge.kindLabel}
              </span>
              <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-500">
                {challenge.difficulty}
              </span>
            </div>
            <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">{challenge.title}</h3>
            <p className="text-xs text-slate-500">{challenge.contextNote}</p>
          </div>
          <span className="font-mono text-xs text-slate-400">
            Étape {Math.min(stepIdx + 1, challenge.steps.length)} / {challenge.steps.length}
          </span>
        </div>

        {challenge.problemCode && (
          <pre className="overflow-x-auto rounded-2xl bg-slate-950 p-4 font-mono text-xs text-amber-200 leading-relaxed">
            <code>{challenge.problemCode}</code>
          </pre>
        )}

        {completedSteps.length > 0 && (
          <div className="space-y-1.5">
            {completedSteps.map((sIdx) => {
              const st = challenge.steps[sIdx];
              return (
                <div
                  key={sIdx}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/25 bg-emerald-50/40 dark:bg-emerald-950/20 px-3.5 py-2 text-xs"
                >
                  <span className="font-mono font-medium text-slate-800 dark:text-slate-200">✓ {st.correctChoice}</span>
                  <span className="rounded-md bg-emerald-600/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                    {st.badge}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {!allDone && currentStep && (
          <div className="rounded-2xl border border-orange-500/30 bg-orange-50/30 dark:bg-slate-950/50 p-5 space-y-4">
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 text-xs font-mono text-slate-700 dark:text-slate-200">
              {currentStep.currentState}
            </div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">{currentStep.prompt}</p>

            <div className="grid gap-2">
              {shuffledChoices.map((ch) => {
                const isPicked = selectedChoice === ch;
                const isCorrect = ch === currentStep.correctChoice;
                const stepSolved = completedSteps.includes(stepIdx);
                let cls =
                  'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-orange-400 text-slate-800 dark:text-slate-200 cursor-pointer';
                if (stepSolved && isCorrect) {
                  cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 ring-1 ring-emerald-500';
                } else if (isPicked && !isCorrect) {
                  cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200';
                }
                return (
                  <button
                    key={ch}
                    onClick={() => handlePick(ch)}
                    className={`rounded-xl border px-4 py-3 text-left font-mono text-xs sm:text-sm font-medium transition ${cls}`}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>

            {selectedChoice && selectedChoice !== currentStep.correctChoice && (
              <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                Pas tout à fait — revérifie les types ou l’environnement courant et réessaie !
              </p>
            )}

            {completedSteps.includes(stepIdx) && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-50/70 dark:bg-emerald-950/30 p-3.5 text-xs text-emerald-900 dark:text-emerald-200">
                <p>
                  <strong>{currentStep.badge} :</strong> {currentStep.explanation}
                </p>
                {stepIdx + 1 < challenge.steps.length && (
                  <button
                    onClick={() => {
                      setStepIdx((s) => s + 1);
                      setSelectedChoice(null);
                    }}
                    className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-orange-600 px-3.5 py-1.5 font-bold text-white hover:bg-orange-700 cursor-pointer"
                  >
                    Étape suivante <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {allDone && (
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-50/60 dark:bg-emerald-950/25 p-5 space-y-3">
            <p className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-300">
              <Sparkles className="h-4 w-4" /> Défi résolu ({wrongAttempts} erreur{wrongAttempts > 1 ? 's' : ''}) !
            </p>
            <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
              {challenge.finalSummary}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {chalIdx + 1 < PF_WORKSHOP_CHALLENGES.length && (
                <button
                  onClick={() => switchChallenge(chalIdx + 1)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-bold text-white hover:bg-orange-700 cursor-pointer"
                >
                  Défi suivant <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                onClick={() => switchChallenge(chalIdx)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 cursor-pointer"
              >
                Refaire ce défi
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* =====================================================================
 * 6. EXAMEN BLANC OCAML (20 QUESTIONS / 20 MIN)
 * ===================================================================== */
const PfMockExamRunner: React.FC = () => {
  const [phase, setPhase] = useState<'ready' | 'running' | 'report'>('ready');
  const [examQuestions, setExamQuestions] = useState<PfQuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(20 * 60);

  const startExam = () => {
    const fixed = shuffleArr(PF_QUIZ_QUESTIONS).slice(0, 14);
    const proc = generatePfProceduralBatch(6, 'all');
    const combined = shuffleArr([...fixed, ...proc]).map((q) => {
      const correctText = q.options[q.correctIndex];
      const shuffledOpts = shuffleArr(q.options);
      return { ...q, options: shuffledOpts, correctIndex: shuffledOpts.indexOf(correctText) };
    });
    setExamQuestions(combined);
    setAnswers({});
    setCurrentIdx(0);
    setSecondsLeft(20 * 60);
    setPhase('running');
  };

  useEffect(() => {
    if (phase !== 'running') return;
    const t = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          setPhase('report');
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [phase]);

  if (phase === 'ready') {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-orange-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-5 shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-600 dark:text-orange-400">
          <GraduationCap className="h-7 w-7" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Examen Blanc OCaml — XLG5IU150
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          20 questions (14 issues des TD 1–4 + 6 exercices générés aléatoirement), 20 minutes, note sur 20 et bilan
          détaillé par TD.
        </p>
        <button
          onClick={startExam}
          className="rounded-xl bg-orange-600 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-orange-700 transition cursor-pointer"
        >
          Commencer l’Examen Blanc (20 min)
        </button>
      </div>
    );
  }

  if (phase === 'report') {
    const score = examQuestions.reduce((acc, q, i) => acc + (answers[i] === q.correctIndex ? 1 : 0), 0);
    const byMod = PF_MODULES.map((m) => {
      const qs = examQuestions.map((q, idx) => ({ q, idx })).filter((x) => x.q.moduleId === m.id);
      const ok = qs.filter((x) => answers[x.idx] === x.q.correctIndex).length;
      return { mod: m, total: qs.length, ok };
    }).filter((x) => x.total > 0);

    return (
      <div className="space-y-6">
        <div className="rounded-3xl border border-orange-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 text-center space-y-3 shadow-sm">
          <Trophy className="mx-auto h-11 w-11 text-amber-500" />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Note finale : {score} / {examQuestions.length}
          </h2>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {byMod.map(({ mod, ok, total }) => (
              <span key={mod.id} className={`rounded-xl border px-3 py-1 font-mono text-xs font-bold ${PF_MODULE_COLORS[mod.id].badge}`}>
                {mod.code} : {ok}/{total}
              </span>
            ))}
          </div>
          <div className="pt-2">
            <button
              onClick={startExam}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-orange-700 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Nouvel Examen Blanc
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {examQuestions.map((q, i) => {
            const userAns = answers[i];
            const ok = userAns === q.correctIndex;
            return (
              <div
                key={q.id + i}
                className={`rounded-2xl border p-4 space-y-2 ${
                  ok
                    ? 'border-emerald-500/25 bg-emerald-50/40 dark:bg-emerald-950/15'
                    : 'border-rose-500/30 bg-rose-50/40 dark:bg-rose-950/15'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-slate-500">
                    Q{i + 1} · {PF_MODULE_MAP[q.moduleId].code}
                  </span>
                  <span className={`font-bold ${ok ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {ok ? 'Correct' : 'Incorrect'}
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{q.question}</p>
                {!ok && (
                  <p className="text-xs text-rose-700 dark:text-rose-300">
                    Ta réponse : {userAns !== undefined ? q.options[userAns] : '(non répondu)'} ·{' '}
                    <strong>Bonne réponse : {q.options[q.correctIndex]}</strong>
                  </p>
                )}
                <p className="text-xs text-slate-600 dark:text-slate-300">{q.explanation}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const q = examQuestions[currentIdx];
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3">
        <span className="font-mono text-xs font-bold text-slate-500">
          Question {currentIdx + 1} / {examQuestions.length} · {answeredCount} répondue(s)
        </span>
        <div className="flex items-center gap-3">
          <span className={`inline-flex items-center gap-1 font-mono text-sm font-bold ${secondsLeft < 180 ? 'text-rose-500' : 'text-slate-800 dark:text-slate-100'}`}>
            <Clock className="h-4 w-4 text-orange-500" />
            {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
          </span>
          <button
            onClick={() => setPhase('report')}
            className="rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
          >
            Rendre la copie
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1">
        {examQuestions.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIdx(i)}
            className={`h-7 w-7 rounded-lg font-mono text-xs font-bold transition cursor-pointer ${
              i === currentIdx
                ? 'bg-orange-600 text-white'
                : answers[i] !== undefined
                ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-400'
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {q && (
        <div className="rounded-3xl border border-orange-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-5">
          <span className={`inline-flex rounded-lg border px-2.5 py-0.5 font-mono text-xs font-bold ${PF_MODULE_COLORS[q.moduleId].badge}`}>
            {PF_MODULE_MAP[q.moduleId].code} · {PF_MODULE_MAP[q.moduleId].shortTitle}
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
            {q.question}
          </h3>
          {q.latex && <MathFormula block tex={q.latex} />}
          {q.code && (
            <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3.5 font-mono text-xs text-amber-200 leading-relaxed">
              <code>{q.code}</code>
            </pre>
          )}

          <div className="grid gap-2.5">
            {q.options.map((opt, i) => {
              const active = answers[currentIdx] === i;
              return (
                <button
                  key={i}
                  onClick={() => setAnswers((prev) => ({ ...prev, [currentIdx]: i }))}
                  className={`flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left font-mono text-xs sm:text-sm font-medium transition cursor-pointer ${
                    active
                      ? 'border-orange-600 bg-orange-50 dark:bg-orange-950/40 text-orange-900 dark:text-orange-200 ring-1 ring-orange-500'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 hover:border-orange-400 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-current/20 font-mono text-xs font-bold">
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
            >
              ← Précédente
            </button>
            {currentIdx + 1 < examQuestions.length ? (
              <button
                onClick={() => setCurrentIdx((i) => i + 1)}
                className="rounded-xl bg-orange-600 px-4 py-2 text-xs font-bold text-white hover:bg-orange-700 cursor-pointer"
              >
                Suivante →
              </button>
            ) : (
              <button
                onClick={() => setPhase('report')}
                className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
              >
                Terminer et voir ma note
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
