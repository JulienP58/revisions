import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  Boxes,
  CheckCircle2,
  Clock,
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
import { GlModuleId, GlQuizMode, GlQuizQuestion } from '../../types';
import { GL_MODULE_COLORS, GL_MODULE_MAP, GL_MODULES } from '../../data/gl/modules';
import { GL_QUIZ_QUESTIONS } from '../../data/gl/quizzes';
import {
  GL_MATCH_DECKS,
  GL_TRUE_FALSE_ITEMS,
  GL_WORKSHOP_CHALLENGES,
} from '../../data/gl/games';
import {
  generateGlProceduralBatch,
  generateGlProceduralQuestion,
} from '../../data/gl/proceduralGenerator';
import { useQuizKeyboard } from '../../hooks/useQuizKeyboard';
import { GlDesignPatternsArena } from './GlDesignPatternsArena';
import { DESIGN_PATTERN_DUELS, DESIGN_PATTERN_QUESTIONS } from '../../data/gl/designPatternsQuiz';

interface GlQuizSuiteViewProps {
  mode: GlQuizMode;
  initialModuleFilter: GlModuleId | 'all';
  onChangeMode: (mode: GlQuizMode) => void;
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

export const GlQuizSuiteView: React.FC<GlQuizSuiteViewProps> = ({
  mode,
  initialModuleFilter,
  onChangeMode,
  onOpenMemo,
}) => {
  const [modFilter, setModFilter] = useState<GlModuleId | 'all'>(initialModuleFilter);

  useEffect(() => {
    setModFilter(initialModuleFilter);
  }, [initialModuleFilter]);

  if (mode === 'hub') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-zinc-950 dark:text-white">
            Quiz &amp; Jeux de Mémorisation — CEL (Patrons GoF, Tests &amp; Évolution)
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            7 modes complémentaires sur les 19 supports de cours et le TD, dont l’arène Spécial Design Patterns.
          </p>
        </div>

        {/* Featured Special Design Patterns Banner */}
        <button
          onClick={() => onChangeMode('patterns')}
          className="studio-card studio-card-hover flex w-full flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl p-5 sm:p-6 text-left border-rose-500/35 cursor-pointer relative overflow-hidden"
        >
          <div className="flex items-start sm:items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-600 text-white shadow-sm">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-rose-500/12 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-rose-700 dark:text-rose-300">
                  Nouveau · Spécial Examen
                </span>
                <span className="font-mono text-[11px] text-zinc-400">
                  {DESIGN_PATTERN_QUESTIONS.length} Q + {DESIGN_PATTERN_DUELS.length} Duels + Infini + Catalogue
                </span>
              </div>
              <h2 className="mt-1 text-base sm:text-lg font-bold text-zinc-950 dark:text-white">
                Arène Spécial Design Patterns (15 Patrons GoF &amp; Double Dispatch)
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                Reconnaître chaque patron par scénario, par code JDK, par UML/limites, et tuer les faux-amis en Duel 1v1 !
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white">
            Ouvrir l’Arène <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              id: 'qcm' as GlQuizMode,
              icon: ListChecks,
              title: 'QCM Ciblé par Chapitre',
              badge: `${GL_QUIZ_QUESTIONS.length} questions`,
              desc: 'Coding, JUnit/Maven, Smells & Refactorings, Singleton/Création, Structuraux, Comportementaux et Évolution/ISO.',
              color: 'text-rose-600 dark:text-rose-400 bg-rose-500/12',
            },
            {
              id: 'procedural' as GlQuizMode,
              icon: Zap,
              title: 'Générateur Infini GL / Patrons',
              badge: 'Illimité',
              desc: 'Scénarios GoF, Code Smells, UML↔JCF, niveaux de logs, Surefire/Failsafe et préconditions Java.',
              color: 'text-fuchsia-600 dark:text-fuchsia-400 bg-fuchsia-500/12',
            },
            {
              id: 'speed-tf' as GlQuizMode,
              icon: Flame,
              title: 'Sprint Pièges Vrai / Faux',
              badge: `${GL_TRUE_FALSE_ITEMS.length} pièges · 60s`,
              desc: 'Déjoue les pièges : -ea, Optional.of(null), @BeforeEach, Façade, Décorateur, Display.main(), modCount…',
              color: 'text-amber-600 dark:text-amber-400 bg-amber-500/12',
            },
            {
              id: 'match' as GlQuizMode,
              icon: Link2,
              title: 'Association Éclair',
              badge: `${GL_MATCH_DECKS.length} decks chrono`,
              desc: 'Variabilité→Patrons, 6 Familles de Smells, UML→JCF, Exemples JDK, Coding, Tests et Évolution/Lehman.',
              color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/12',
            },
            {
              id: 'workshop' as GlQuizMode,
              icon: Boxes,
              title: 'Atelier Pratique GL & Patrons',
              badge: `${GL_WORKSHOP_CHALLENGES.length} défis`,
              desc: 'Kerievsky ArrayList & Loan, Double Dispatch MoneyBag, Bidirectionnel Risk, État Connection, Choix GoF & Audit JUnit !',
              color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/12',
            },
            {
              id: 'mock-exam' as GlQuizMode,
              icon: GraduationCap,
              title: 'Examen Blanc GL & Patrons',
              badge: '20 Q · 20 min',
              desc: '20 questions mixtes couvrant les 7 chapitres (cours + aléatoire), chronomètre 20 min, note /20 et bilan.',
              color: 'text-pink-600 dark:text-pink-400 bg-pink-500/12',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                onClick={() => onChangeMode(card.id)}
                className="group flex flex-col justify-between rounded-3xl border border-rose-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-rose-500/60 hover:shadow-md cursor-pointer"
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
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-rose-700 dark:text-rose-400 group-hover:translate-x-0.5 transition">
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
          <ArrowLeft className="h-3.5 w-3.5" /> Retour aux 6 modes de Quiz GL
        </button>

        {mode !== 'mock-exam' && (
          <button
            onClick={onOpenMemo}
            className="inline-flex items-center gap-1.5 rounded-xl border border-pink-500/35 bg-pink-500/12 px-3 py-1.5 text-xs font-bold text-pink-800 dark:text-pink-300 hover:bg-pink-500/20 transition cursor-pointer"
          >
            <BookMarked className="h-3.5 w-3.5" /> Mémo GL
          </button>
        )}
      </div>

      {mode === 'patterns' && <GlDesignPatternsArena />}
      {mode === 'qcm' && <GlQcmRunner modFilter={modFilter} setModFilter={setModFilter} />}
      {mode === 'procedural' && <GlProceduralRunner modFilter={modFilter} setModFilter={setModFilter} />}
      {mode === 'speed-tf' && <GlSpeedTfRunner />}
      {mode === 'match' && <GlMatchRunner />}
      {mode === 'workshop' && <GlWorkshopRunner />}
      {mode === 'mock-exam' && <GlMockExamRunner />}
    </div>
  );
};

/* 1. QCM */
const GlQcmRunner: React.FC<{
  modFilter: GlModuleId | 'all';
  setModFilter: (id: GlModuleId | 'all') => void;
}> = ({ modFilter, setModFilter }) => {
  const [questions, setQuestions] = useState<GlQuizQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [sessionScore, setSessionScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const buildSession = (filter: GlModuleId | 'all') => {
    const pool =
      filter === 'all'
        ? GL_QUIZ_QUESTIONS
        : GL_QUIZ_QUESTIONS.filter((q) => q.moduleId === filter);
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
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">QCM Ciblé GL &amp; Patrons</h2>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setModFilter('all')}
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
              modFilter === 'all'
                ? 'border-rose-600 bg-rose-600 text-white'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
            }`}
          >
            Tous ({GL_QUIZ_QUESTIONS.length})
          </button>
          {GL_MODULES.map((m) => (
            <button
              key={m.id}
              onClick={() => setModFilter(m.id)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                modFilter === m.id
                  ? GL_MODULE_COLORS[m.id].badge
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
            className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" /> Relancer une série mélangée
          </button>
        </div>
      ) : q ? (
        <GlQuestionCard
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

/* 2. PROCEDURAL */
const GlProceduralRunner: React.FC<{
  modFilter: GlModuleId | 'all';
  setModFilter: (id: GlModuleId | 'all') => void;
}> = ({ modFilter, setModFilter }) => {
  const [question, setQuestion] = useState<GlQuizQuestion>(() =>
    generateGlProceduralQuestion(modFilter)
  );
  const [selected, setSelected] = useState<number | null>(null);
  const [count, setCount] = useState(1);

  const loadNew = (filter = modFilter) => {
    setQuestion(generateGlProceduralQuestion(filter));
    setSelected(null);
    setCount((c) => c + 1);
  };

  useEffect(() => {
    setQuestion(generateGlProceduralQuestion(modFilter));
    setSelected(null);
  }, [modFilter]);

  const genModules: { id: GlModuleId | 'all'; label: string }[] = [
    { id: 'all', label: 'Tous thèmes' },
    { id: 'g1', label: 'Logs & Seuils' },
    { id: 'g2', label: 'Maven & JUnit' },
    { id: 'g3', label: 'Code Smells' },
    { id: 'g4', label: 'UML, Singleton & FW' },
    { id: 'g5', label: 'Structuraux' },
    { id: 'g6', label: 'Stratégie, Null & DD' },
    { id: 'g7', label: 'Évolution & ISO' },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Zap className="h-5 w-5 text-fuchsia-500" /> Générateur Infini GL &amp; Patrons
          </h2>
          <p className="text-xs text-slate-500">
            Questions rapides générées à la volée — tout se fait de tête, sans brouillon !
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {genModules.map((g) => (
            <button
              key={g.id}
              onClick={() => setModFilter(g.id)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                modFilter === g.id
                  ? 'border-fuchsia-600 bg-fuchsia-600 text-white'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <GlQuestionCard
        question={question}
        index={count - 1}
        total={0}
        selected={selected}
        onSelect={(i) => selected === null && setSelected(i)}
        onNext={() => loadNew(modFilter)}
        nextLabel="Générer un nouveau scénario"
      />
    </div>
  );
};

const GlQuestionCard: React.FC<{
  question: GlQuizQuestion;
  index: number;
  total: number;
  selected: number | null;
  onSelect: (idx: number) => void;
  onNext: () => void;
  nextLabel?: string;
}> = ({ question, index, total, selected, onSelect, onNext, nextLabel }) => {
  const colors = GL_MODULE_COLORS[question.moduleId];
  const isAnswered = selected !== null;
  const isRight = selected === question.correctIndex;

  useQuizKeyboard({
    optionCount: question.options.length,
    isAnswered,
    onSelect,
    onNext,
  });

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-rose-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className={`rounded-lg border px-2.5 py-0.5 font-mono text-xs font-bold ${colors.badge}`}>
            {GL_MODULE_MAP[question.moduleId].code} · {GL_MODULE_MAP[question.moduleId].shortTitle}
          </span>
          <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-semibold uppercase text-slate-500">
            {question.difficulty}
          </span>
          {question.isProcedural && (
            <span className="rounded-md bg-fuchsia-500/12 px-2 py-0.5 text-[11px] font-semibold text-fuchsia-700 dark:text-fuchsia-300">
              Aléatoire
            </span>
          )}
        </div>
        <span className="font-mono text-xs font-semibold text-slate-400">
          {total > 0 ? `Q ${index + 1} / ${total}` : `Scénario #${index + 1}`}
        </span>
      </div>

      <div className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
          {question.question}
        </h3>
        {question.code && (
          <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3.5 font-mono text-xs text-rose-200 leading-relaxed">
            <code>{question.code}</code>
          </pre>
        )}
      </div>

      <div className="grid gap-2.5">
        {question.options.map((opt, i) => {
          let cls =
            'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 hover:border-rose-400 hover:bg-rose-50/40 dark:hover:bg-rose-950/20 text-slate-800 dark:text-slate-200';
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
                <span className="text-xs sm:text-sm">{opt}</span>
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
          <div className="pt-2 flex items-center justify-between gap-2">
            <span className="hidden sm:inline font-mono text-[11px] opacity-65">
              Raccourcis : 1–4 / A–D · Entrée →
            </span>
            <button
              onClick={onNext}
              className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
            >
              {nextLabel || 'Question suivante'} <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* 3. SPRINT VRAI / FAUX */
const GlSpeedTfRunner: React.FC = () => {
  const [phase, setPhase] = useState<'ready' | 'playing' | 'over'>('ready');
  const [deck, setDeck] = useState(() => shuffleArr(GL_TRUE_FALSE_ITEMS));
  const [idx, setIdx] = useState(0);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(60);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const start = () => {
    setDeck(shuffleArr(GL_TRUE_FALSE_ITEMS));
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
      <div className="mx-auto max-w-xl rounded-3xl border border-rose-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-5 shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-500">
          <Flame className="h-7 w-7" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Sprint Pièges GL &amp; Patrons — Vrai / Faux
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          60 secondes, 3 vies, {GL_TRUE_FALSE_ITEMS.length} affirmations piégeuses sur Coding Techniques, Tests/Maven,
          Refactorings, Patrons GoF et Double Dispatch !
        </p>
        <button
          onClick={start}
          className="rounded-xl bg-rose-600 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-rose-700 transition cursor-pointer"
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
        <p className="font-mono text-4xl font-extrabold text-rose-600 dark:text-rose-400">
          {score} bonnes réponses
        </p>
        <p className="text-xs text-slate-500">
          {lives === 0 ? 'Plus de vies restantes.' : 'Temps écoulé !'}
        </p>
        <button
          onClick={start}
          className="rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 cursor-pointer"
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
          <Clock className="h-4 w-4 text-rose-500" />
          <span className={timeLeft <= 10 ? 'text-rose-500' : ''}>{timeLeft}s</span>
        </div>
        <span className="font-mono text-sm font-bold text-rose-600 dark:text-rose-400">
          {score} ok
        </span>
      </div>

      <div className="rounded-3xl border border-rose-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between gap-2">
          <span className={`rounded-lg border px-2 py-0.5 font-mono text-xs font-bold ${GL_MODULE_COLORS[item.moduleId].badge}`}>
            {GL_MODULE_MAP[item.moduleId].code} · {GL_MODULE_MAP[item.moduleId].shortTitle}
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

/* 4. ASSOCIATION ECLAIR */
const GlMatchRunner: React.FC = () => {
  const [deckId, setDeckId] = useState(GL_MATCH_DECKS[0].id);
  const deck = GL_MATCH_DECKS.find((d) => d.id === deckId) || GL_MATCH_DECKS[0];

  const [leftOrder, setLeftOrder] = useState(() => shuffleArr(deck.pairs));
  const [rightOrder, setRightOrder] = useState(() => shuffleArr(deck.pairs));
  const [selLeft, setSelLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [started, setStarted] = useState(false);

  const resetDeck = (targetId: string) => {
    const d = GL_MATCH_DECKS.find((x) => x.id === targetId) || GL_MATCH_DECKS[0];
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
        {GL_MATCH_DECKS.map((d) => (
          <button
            key={d.id}
            onClick={() => resetDeck(d.id)}
            className={`rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
              d.id === deck.id
                ? 'border-rose-600 bg-rose-600 text-white'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
            }`}
          >
            {d.title}
          </button>
        ))}
      </div>

      <div className="rounded-3xl border border-rose-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{deck.title}</h2>
            <p className="text-xs text-slate-500">{deck.subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-1 font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
              <Clock className="h-3.5 w-3.5 text-rose-500" /> {elapsed.toFixed(1)}s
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
                  className={`w-full rounded-xl border px-4 py-3 text-left text-xs sm:text-sm font-semibold transition ${
                    done
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 opacity-60'
                      : active
                      ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200 ring-2 ring-rose-500/40 cursor-pointer'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 text-slate-800 dark:text-slate-200 hover:border-rose-400 cursor-pointer'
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
                      ? 'border-rose-500 bg-rose-100 dark:bg-rose-950 text-rose-700'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 hover:border-pink-400 cursor-pointer'
                  }`}
                >
                  {p.right}
                </button>
              );
            })}
          </div>
        </div>

        {isComplete && (
          <div className="flex items-center justify-between rounded-2xl border border-emerald-500/35 bg-emerald-50/70 dark:bg-emerald-950/30 px-4 py-3 text-sm font-bold text-emerald-800 dark:text-emerald-200">
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-emerald-500" />
              Toutes les paires associées en {elapsed.toFixed(1)}s !
            </span>
            <button
              onClick={() => resetDeck(deck.id)}
              className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs text-white hover:bg-emerald-700 cursor-pointer"
            >
              Recommencer
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* 5. ATELIER PRATIQUE GL */
const GlWorkshopRunner: React.FC = () => {
  const [challengeIdx, setChallengeIdx] = useState(0);
  const challenge = GL_WORKSHOP_CHALLENGES[challengeIdx];
  const [stepIdx, setStepIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const step = challenge.steps[stepIdx];
  const shuffledChoices = useMemo(
    () => (step ? shuffleArr(step.choices) : []),
    [challenge.id, stepIdx]
  );

  const selectChallenge = (i: number) => {
    setChallengeIdx(i);
    setStepIdx(0);
    setPicked(null);
    setDone(false);
  };

  const isCorrect = picked === step?.correctChoice;

  const advance = () => {
    if (stepIdx + 1 >= challenge.steps.length) setDone(true);
    else {
      setStepIdx((s) => s + 1);
      setPicked(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {GL_WORKSHOP_CHALLENGES.map((c, i) => (
          <button
            key={c.id}
            onClick={() => selectChallenge(i)}
            className={`rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
              i === challengeIdx
                ? 'border-rose-600 bg-rose-600 text-white'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
            }`}
          >
            #{i + 1} · {c.kindLabel}
          </button>
        ))}
      </div>

      <div className="rounded-3xl border border-rose-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className={`inline-flex rounded-lg border px-2.5 py-0.5 font-mono text-xs font-bold ${GL_MODULE_COLORS[challenge.moduleId].badge}`}>
              {challenge.kindLabel}
            </span>
            <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">{challenge.title}</h2>
            <p className="mt-1 text-xs text-slate-500">{challenge.contextNote}</p>
          </div>
          <span className="font-mono text-xs font-bold text-slate-400">
            Étape {Math.min(stepIdx + 1, challenge.steps.length)} / {challenge.steps.length}
          </span>
        </div>

        {challenge.problemCode && (
          <pre className="overflow-x-auto rounded-2xl bg-slate-950 p-4 font-mono text-xs text-rose-200 leading-relaxed">
            <code>{challenge.problemCode}</code>
          </pre>
        )}

        {done ? (
          <div className="rounded-2xl border border-emerald-500/35 bg-emerald-50/70 dark:bg-emerald-950/30 p-5 space-y-3">
            <p className="flex items-center gap-2 font-bold text-emerald-800 dark:text-emerald-200">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" /> Défi maîtrisé !
            </p>
            <p className="text-sm text-emerald-900 dark:text-emerald-100 leading-relaxed">
              {challenge.finalSummary}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                onClick={() => selectChallenge(challengeIdx)}
                className="rounded-xl border border-emerald-500/40 px-3.5 py-2 text-xs font-bold text-emerald-800 dark:text-emerald-200 hover:bg-emerald-500/15 cursor-pointer"
              >
                Refaire ce défi
              </button>
              {challengeIdx + 1 < GL_WORKSHOP_CHALLENGES.length && (
                <button
                  onClick={() => selectChallenge(challengeIdx + 1)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
                >
                  Défi suivant <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        ) : step ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-rose-500/25 bg-rose-50/40 dark:bg-slate-950/60 p-4 space-y-1.5">
              <span className="inline-flex rounded-md bg-rose-600/12 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-rose-700 dark:text-rose-300">
                {step.badge}
              </span>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">{step.currentState}</p>
              <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white pt-1">{step.prompt}</p>
            </div>

            <div className="grid gap-2.5">
              {shuffledChoices.map((ch) => {
                let cls =
                  'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 hover:border-rose-400 text-slate-800 dark:text-slate-200';
                if (picked !== null) {
                  if (ch === step.correctChoice) {
                    cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 ring-1 ring-emerald-500';
                  } else if (ch === picked) {
                    cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                  } else {
                    cls = 'opacity-45 border-slate-200/50 dark:border-slate-800/50';
                  }
                }
                return (
                  <button
                    key={ch}
                    disabled={picked !== null}
                    onClick={() => setPicked(ch)}
                    className={`rounded-2xl border px-4 py-3 text-left text-xs sm:text-sm font-medium transition ${
                      picked === null ? 'cursor-pointer' : 'cursor-default'
                    } ${cls}`}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <div
                className={`rounded-2xl border p-4 text-sm space-y-2 ${
                  isCorrect
                    ? 'border-emerald-500/30 bg-emerald-50/60 dark:bg-emerald-950/25 text-emerald-900 dark:text-emerald-200'
                    : 'border-rose-500/30 bg-rose-50/60 dark:bg-rose-950/25 text-rose-900 dark:text-rose-200'
                }`}
              >
                <p className="font-bold">{isCorrect ? 'Parfait !' : 'Correction de l’étape :'}</p>
                <p className="text-xs sm:text-sm leading-relaxed">{step.explanation}</p>
                <div className="flex justify-end pt-1">
                  <button
                    onClick={advance}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
                  >
                    {stepIdx + 1 >= challenge.steps.length ? 'Voir la synthèse' : 'Étape suivante'}{' '}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
};

/* 6. EXAMEN BLANC GL */
const GlMockExamRunner: React.FC = () => {
  const [phase, setPhase] = useState<'ready' | 'running' | 'review'>('ready');
  const [questions, setQuestions] = useState<GlQuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [idx, setIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(20 * 60);

  const startExam = () => {
    const curated = shuffleArr(GL_QUIZ_QUESTIONS).slice(0, 14);
    const proc = generateGlProceduralBatch(6, 'all');
    const combined = shuffleArr([...curated, ...proc]).map((q) => {
      const correctText = q.options[q.correctIndex];
      const opts = shuffleArr(q.options);
      return { ...q, options: opts, correctIndex: opts.indexOf(correctText) };
    });
    setQuestions(combined);
    setAnswers({});
    setIdx(0);
    setSecondsLeft(20 * 60);
    setPhase('running');
  };

  useEffect(() => {
    if (phase !== 'running') return;
    const t = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(t);
          setPhase('review');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [phase]);

  if (phase === 'ready') {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-rose-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-5 shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-600 dark:text-rose-400">
          <GraduationCap className="h-7 w-7" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Examen Blanc GL &amp; Patrons (20 Q · 20 min)
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          14 questions tirées des 7 chapitres (19 cours + TD) + 6 scénarios générés aléatoirement. Note sur 20, correction complète et bilan
          par chapitre à la fin.
        </p>
        <button
          onClick={startExam}
          className="rounded-xl bg-rose-600 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-rose-700 transition cursor-pointer"
        >
          Commencer l’examen blanc
        </button>
      </div>
    );
  }

  if (phase === 'review') {
    const correctCount = questions.reduce(
      (acc, q, i) => acc + (answers[i] === q.correctIndex ? 1 : 0),
      0
    );
    const byMod = GL_MODULES.map((m) => {
      const subset = questions.map((q, i) => ({ q, i })).filter((x) => x.q.moduleId === m.id);
      const ok = subset.filter((x) => answers[x.i] === x.q.correctIndex).length;
      return { mod: m, ok, total: subset.length };
    }).filter((x) => x.total > 0);

    return (
      <div className="space-y-6">
        <div className="rounded-3xl border border-rose-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 text-center space-y-4 shadow-sm">
          <Trophy className="mx-auto h-12 w-12 text-amber-500" />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Note : {correctCount} / {questions.length}
          </h2>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 text-left pt-2">
            {byMod.map(({ mod, ok, total }) => (
              <div
                key={mod.id}
                className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs"
              >
                <span className="font-bold text-slate-700 dark:text-slate-200">
                  {mod.code} · {mod.shortTitle}
                </span>
                <span className="font-mono font-bold text-rose-600 dark:text-rose-400">
                  {ok}/{total}
                </span>
              </div>
            ))}
          </div>
          <button
            onClick={startExam}
            className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" /> Nouvel examen blanc
          </button>
        </div>

        <div className="space-y-3">
          {questions.map((q, i) => {
            const chosen = answers[i];
            const ok = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className={`rounded-2xl border p-4 text-xs sm:text-sm space-y-1.5 ${
                  ok
                    ? 'border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-950/20'
                    : 'border-rose-500/35 bg-rose-50/40 dark:bg-rose-950/20'
                }`}
              >
                <p className="font-bold text-slate-900 dark:text-white">
                  Q{i + 1}. {q.question}
                </p>
                <p className="text-emerald-700 dark:text-emerald-300 font-semibold">
                  Bonne réponse : {q.options[q.correctIndex]}
                </p>
                {!ok && (
                  <p className="text-rose-700 dark:text-rose-300">
                    Ta réponse : {chosen !== undefined ? q.options[chosen] : 'Non répondue'}
                  </p>
                )}
                <p className="text-slate-600 dark:text-slate-300">{q.explanation}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const q = questions[idx];
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3">
        <span className="font-mono text-xs font-bold text-slate-500">
          Question {idx + 1} / {questions.length} · {Object.keys(answers).length} répondues
        </span>
        <span className={`inline-flex items-center gap-1.5 font-mono text-sm font-bold ${secondsLeft <= 120 ? 'text-rose-600' : 'text-slate-800 dark:text-slate-100'}`}>
          <Clock className="h-4 w-4 text-rose-500" />
          {mins}:{secs.toString().padStart(2, '0')}
        </span>
        <button
          onClick={() => setPhase('review')}
          className="rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
        >
          Rendre la copie
        </button>
      </div>

      {q && (
        <div className="rounded-3xl border border-rose-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-5">
          <span className={`inline-flex rounded-lg border px-2.5 py-0.5 font-mono text-xs font-bold ${GL_MODULE_COLORS[q.moduleId].badge}`}>
            {GL_MODULE_MAP[q.moduleId].code} · {GL_MODULE_MAP[q.moduleId].shortTitle}
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
            {q.question}
          </h3>
          {q.code && (
            <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3.5 font-mono text-xs text-rose-200 leading-relaxed">
              <code>{q.code}</code>
            </pre>
          )}
          <div className="grid gap-2.5">
            {q.options.map((opt, i) => {
              const active = answers[idx] === i;
              return (
                <button
                  key={i}
                  onClick={() => setAnswers((prev) => ({ ...prev, [idx]: i }))}
                  className={`flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-xs sm:text-sm font-medium transition cursor-pointer ${
                    active
                      ? 'border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 ring-1 ring-rose-500'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-slate-800 dark:text-slate-200 hover:border-rose-400'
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
              disabled={idx === 0}
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
              className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 disabled:opacity-40 cursor-pointer"
            >
              ← Précédente
            </button>
            {idx + 1 < questions.length ? (
              <button
                onClick={() => setIdx((i) => i + 1)}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
              >
                Suivante →
              </button>
            ) : (
              <button
                onClick={() => setPhase('review')}
                className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
              >
                Terminer &amp; Corriger
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
