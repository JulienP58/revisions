import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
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
import {
  ExamHistoryEntry,
  MistakeRecord,
  ModuleId,
  QuizMode,
  QuizQuestion,
  UserProgress,
} from '../types';
import { MODULE_COLORS, MODULE_MAP, MODULES } from '../data/modules';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import { MATCH_DECKS, RISCV_CHALLENGES, TRUE_FALSE_ITEMS } from '../data/games';
import { generateProceduralBatch, generateProceduralQuestion } from '../data/proceduralGenerator';
import { MathFormula } from './MathText';

interface QuizSuiteViewProps {
  mode: QuizMode;
  initialModuleFilter: ModuleId | 'all';
  progress: UserProgress;
  onChangeMode: (mode: QuizMode) => void;
  onRecordAnswer: (
    moduleId: ModuleId,
    isCorrect: boolean,
    xpGain?: number,
    mistake?: Omit<MistakeRecord, 'id' | 'timestamp'>
  ) => void;
  onMarkRiscvDone: (id: string) => void;
  onUpdateBestSpeedTf: (score: number) => void;
  onUpdateBestMatchTime: (deckId: string, sec: number) => void;
  onRecordExamResult: (entry: ExamHistoryEntry) => void;
}

function shuffleArr<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const QuizSuiteView: React.FC<QuizSuiteViewProps> = ({
  mode,
  initialModuleFilter,
  progress,
  onChangeMode,
  onRecordAnswer,
  onMarkRiscvDone,
  onUpdateBestSpeedTf,
  onUpdateBestMatchTime,
  onRecordExamResult,
}) => {
  const [modFilter, setModFilter] = useState<ModuleId | 'all'>(initialModuleFilter);

  useEffect(() => {
    setModFilter(initialModuleFilter);
  }, [initialModuleFilter]);

  if (mode === 'hub') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Arène de Quiz & Jeux de Mémorisation
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            6 formats complémentaires pour ancrer les formules, déjouer les pièges d’examen et coder en RISC-V sans hésiter.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              id: 'qcm' as QuizMode,
              icon: ListChecks,
              title: 'QCM Ciblé par Module',
              badge: `${QUIZ_QUESTIONS.length} questions`,
              desc: 'Banque complète de questions de cours et d’annales avec corrections détaillées et formules KaTeX.',
              color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10',
            },
            {
              id: 'procedural' as QuizMode,
              icon: Zap,
              title: 'Générateur Infini de Calculs',
              badge: 'Illimité',
              desc: 'Génère à la volée des exos chiffrés neufs : Speedup, CPI, C2, Flags ALU, Struct padding, Gray, Cache & Wait States.',
              color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10',
            },
            {
              id: 'speed-tf' as QuizMode,
              icon: Flame,
              title: 'Sprint Pièges Vrai / Faux',
              badge: `Record ${progress.bestSpeedTfScore} pts`,
              desc: '60 secondes, 3 vies, combo croissant : déjoue les 30 pièges les plus classiques de l’examen !',
              color: 'text-amber-600 dark:text-amber-400 bg-amber-500/10',
            },
            {
              id: 'match' as QuizMode,
              icon: Link2,
              title: 'Association Éclair',
              badge: '6 decks chrono',
              desc: 'Relie instantanément Formules, Registres RISC-V, Flags ALU, Bascules D/T/JK, Blocs PC-8 et Pipeline/Cache.',
              color: 'text-violet-600 dark:text-violet-400 bg-violet-500/10',
            },
            {
              id: 'riscv-builder' as QuizMode,
              icon: Code2,
              title: 'Constructeur C++ → RISC-V',
              badge: `${progress.completedRiscv.length}/${RISCV_CHALLENGES.length} faits`,
              desc: 'Traduis pas à pas les patrons clés du TD 5 (3*t0, /8+%2, .data, if/else, for tableau, pile sp, multrusse).',
              color: 'text-rose-600 dark:text-rose-400 bg-rose-500/10',
            },
            {
              id: 'mock-exam' as QuizMode,
              icon: GraduationCap,
              title: 'Examen Blanc (Sans Notes)',
              badge: '20 Q · 20 min',
              desc: 'Conditions réelles : 20 questions mixtes sans indices, note sur 20 et bilan de maîtrise par module.',
              color: 'text-sky-600 dark:text-sky-400 bg-sky-500/10',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                onClick={() => onChangeMode(card.id)}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-400/60 hover:shadow-md cursor-pointer"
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
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-0.5 transition">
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
      <button
        onClick={() => onChangeMode('hub')}
        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Retour aux 6 modes de Quiz
      </button>

      {mode === 'qcm' && (
        <QcmRunner
          modFilter={modFilter}
          setModFilter={setModFilter}
          onRecordAnswer={onRecordAnswer}
        />
      )}

      {mode === 'procedural' && (
        <ProceduralRunner
          modFilter={modFilter}
          setModFilter={setModFilter}
          onRecordAnswer={onRecordAnswer}
        />
      )}

      {mode === 'speed-tf' && (
        <SpeedTfRunner
          bestScore={progress.bestSpeedTfScore}
          onRecordAnswer={onRecordAnswer}
          onUpdateBest={onUpdateBestSpeedTf}
        />
      )}

      {mode === 'match' && (
        <MatchRunner
          bestTimes={progress.bestMatchTimes}
          onUpdateBestTime={onUpdateBestMatchTime}
        />
      )}

      {mode === 'riscv-builder' && (
        <RiscvBuilderRunner
          completed={progress.completedRiscv}
          onMarkDone={onMarkRiscvDone}
        />
      )}

      {mode === 'mock-exam' && (
        <MockExamRunner
          onRecordAnswer={onRecordAnswer}
          onRecordExamResult={onRecordExamResult}
        />
      )}
    </div>
  );
};

/* =====================================================================
 * 1. QCM CIBLE
 * ===================================================================== */
const QcmRunner: React.FC<{
  modFilter: ModuleId | 'all';
  setModFilter: (id: ModuleId | 'all') => void;
  onRecordAnswer: QuizSuiteViewProps['onRecordAnswer'];
}> = ({ modFilter, setModFilter, onRecordAnswer }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [sessionScore, setSessionScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const buildSession = (filter: ModuleId | 'all') => {
    const pool =
      filter === 'all'
        ? QUIZ_QUESTIONS
        : QUIZ_QUESTIONS.filter((q) => q.moduleId === filter);
    // Shuffle options per question so answers aren't always index 0!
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
    const ok = optIdx === q.correctIndex;
    if (ok) setSessionScore((s) => s + 1);
    onRecordAnswer(
      q.moduleId,
      ok,
      q.difficulty === 'examen' ? 25 : 15,
      ok
        ? undefined
        : {
            moduleId: q.moduleId,
            question: q.question,
            yourAnswer: q.options[optIdx],
            correctAnswer: q.options[q.correctIndex],
            explanation: q.explanation,
          }
    );
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      setFinished(true);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">QCM Ciblé</h2>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setModFilter('all')}
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
              modFilter === 'all'
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
            }`}
          >
            Tous
          </button>
          {MODULES.map((m) => (
            <button
              key={m.id}
              onClick={() => setModFilter(m.id)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                modFilter === m.id
                  ? MODULE_COLORS[m.id].badge
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
              }`}
            >
              M{m.number}
            </button>
          ))}
        </div>
      </div>

      {finished ? (
        <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-4">
          <Trophy className="mx-auto h-12 w-12 text-amber-500" />
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            Session terminée : {sessionScore} / {questions.length}
          </h3>
          <p className="text-sm text-slate-500">
            Taux de réussite : {Math.round((sessionScore / Math.max(1, questions.length)) * 100)} %.
            Tes erreurs ont été enregistrées dans le Carnet d’erreurs.
          </p>
          <button
            onClick={() => buildSession(modFilter)}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" /> Relancer une série mélangée
          </button>
        </div>
      ) : q ? (
        <QuestionCard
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
 * 2. GENERATEUR INFINI PROCEDURAL
 * ===================================================================== */
const ProceduralRunner: React.FC<{
  modFilter: ModuleId | 'all';
  setModFilter: (id: ModuleId | 'all') => void;
  onRecordAnswer: QuizSuiteViewProps['onRecordAnswer'];
}> = ({ modFilter, setModFilter, onRecordAnswer }) => {
  const [question, setQuestion] = useState<QuizQuestion>(() =>
    generateProceduralQuestion(modFilter)
  );
  const [selected, setSelected] = useState<number | null>(null);
  const [count, setCount] = useState(1);
  const [good, setGood] = useState(0);

  const loadNew = (filter = modFilter) => {
    setQuestion(generateProceduralQuestion(filter));
    setSelected(null);
    setCount((c) => c + 1);
  };

  useEffect(() => {
    setQuestion(generateProceduralQuestion(modFilter));
    setSelected(null);
  }, [modFilter]);

  const choose = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    const ok = optIdx === question.correctIndex;
    if (ok) setGood((g) => g + 1);
    onRecordAnswer(
      question.moduleId,
      ok,
      20,
      ok
        ? undefined
        : {
            moduleId: question.moduleId,
            question: question.question,
            yourAnswer: question.options[optIdx],
            correctAnswer: question.options[question.correctIndex],
            explanation: question.explanation,
          }
    );
  };

  const genModules: { id: ModuleId | 'all'; label: string }[] = [
    { id: 'all', label: 'Tous calculs' },
    { id: 'm1', label: 'M1 Perf/CPI/MIPS' },
    { id: 'm2', label: 'M2 C2/Flags/Struct/B3' },
    { id: 'm3', label: 'M3 Code Gray' },
    { id: 'm4', label: 'M4 Bascules' },
    { id: 'm6', label: 'M6 RISC-V' },
    { id: 'm7', label: 'M7 Cache/WS/L1-L2' },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Zap className="h-5 w-5 text-emerald-500" /> Générateur Infini d’Exercices
          </h2>
          <p className="text-xs text-slate-500">
            Session en cours : {good} réussis sur {count - (selected === null ? 1 : 0)} répondus
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {genModules.map((g) => (
            <button
              key={g.id}
              onClick={() => setModFilter(g.id)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                modFilter === g.id
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <QuestionCard
        question={question}
        index={count - 1}
        total={0}
        selected={selected}
        onSelect={choose}
        onNext={() => loadNew(modFilter)}
        nextLabel="Générer un nouvel exercice"
      />
    </div>
  );
};

/* Shared Question Card */
const QuestionCard: React.FC<{
  question: QuizQuestion;
  index: number;
  total: number;
  selected: number | null;
  onSelect: (idx: number) => void;
  onNext: () => void;
  nextLabel?: string;
}> = ({ question, index, total, selected, onSelect, onNext, nextLabel }) => {
  const colors = MODULE_COLORS[question.moduleId];
  const isAnswered = selected !== null;
  const isRight = selected === question.correctIndex;

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className={`rounded-lg border px-2.5 py-0.5 font-mono text-xs font-bold ${colors.badge}`}>
            {MODULE_MAP[question.moduleId].code} · {MODULE_MAP[question.moduleId].shortTitle}
          </span>
          <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-semibold uppercase text-slate-500">
            {question.difficulty}
          </span>
          {question.isProcedural && (
            <span className="rounded-md bg-emerald-500/12 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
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
          <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3.5 font-mono text-xs text-emerald-300">
            <code>{question.code}</code>
          </pre>
        )}
      </div>

      <div className="grid gap-2.5">
        {question.options.map((opt, i) => {
          let cls =
            'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 hover:border-indigo-400 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/20 text-slate-800 dark:text-slate-200';
          if (isAnswered) {
            if (i === question.correctIndex) {
              cls =
                'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 ring-1 ring-emerald-500';
            } else if (i === selected) {
              cls =
                'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
            } else {
              cls =
                'border-slate-200/50 dark:border-slate-800/50 opacity-50 text-slate-500';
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
                <span className="font-mono sm:font-sans text-xs sm:text-sm">{opt}</span>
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
          <p className="font-bold">
            {isRight ? 'Exact !' : 'À retenir pour l’examen :'}
          </p>
          <p className="text-xs sm:text-sm leading-relaxed">{question.explanation}</p>
          {question.explanationLatex && (
            <div className="rounded-xl bg-white/80 dark:bg-slate-950/60 px-3 py-1.5">
              <MathFormula block tex={question.explanationLatex} />
            </div>
          )}
          <div className="pt-2 flex justify-end">
            <button
              onClick={onNext}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white px-4 py-2 text-xs font-bold text-white dark:text-slate-900 hover:opacity-90 cursor-pointer"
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
const SpeedTfRunner: React.FC<{
  bestScore: number;
  onRecordAnswer: QuizSuiteViewProps['onRecordAnswer'];
  onUpdateBest: (score: number) => void;
}> = ({ bestScore, onRecordAnswer, onUpdateBest }) => {
  const [phase, setPhase] = useState<'ready' | 'playing' | 'over'>('ready');
  const [deck, setDeck] = useState(() => shuffleArr(TRUE_FALSE_ITEMS));
  const [idx, setIdx] = useState(0);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(60);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const start = () => {
    setDeck(shuffleArr(TRUE_FALSE_ITEMS));
    setIdx(0);
    setLives(3);
    setTimeLeft(60);
    setScore(0);
    setCombo(0);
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

  useEffect(() => {
    if (phase === 'over') {
      onUpdateBest(score);
    }
  }, [phase, score, onUpdateBest]);

  const item = deck[idx % deck.length];

  const answer = (val: boolean) => {
    if (phase !== 'playing' || feedback) return;
    const ok = val === item.isTrue;
    onRecordAnswer(
      item.moduleId,
      ok,
      10,
      ok
        ? undefined
        : {
            moduleId: item.moduleId,
            question: `[Vrai/Faux] ${item.statement}`,
            yourAnswer: val ? 'VRAI' : 'FAUX',
            correctAnswer: item.isTrue ? 'VRAI' : 'FAUX',
            explanation: item.explanation,
          }
    );
    if (ok) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setScore((s) => s + 10 + Math.min(20, nextCombo * 2));
      setFeedback({ ok: true, text: item.explanation });
      setTimeout(() => {
        setFeedback(null);
        setIdx((i) => i + 1);
      }, 900);
    } else {
      setCombo(0);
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
      <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-5 shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-500">
          <Flame className="h-7 w-7" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Sprint Pièges d’Examen — Vrai / Faux
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          60 secondes, 3 vies, 30 affirmations truffées des pièges préférés des profs (MIPS, CF vs OF,
          Base 3, Load-Use, Décodeur vs MUX, Fonction feuille…). Chaque bonne série augmente ton multiplicateur !
        </p>
        <p className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
          Meilleur score actuel : {bestScore} pts
        </p>
        <button
          onClick={start}
          className="rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-amber-600 transition cursor-pointer"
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
        <p className="font-mono text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">
          {score} pts
        </p>
        <p className="text-xs text-slate-500">
          {lives === 0 ? 'Plus de vies restantes.' : 'Temps écoulé !'} Record : {Math.max(bestScore, score)} pts.
        </p>
        <button
          onClick={start}
          className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 cursor-pointer"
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
        <div className="flex items-center gap-3 font-mono text-sm">
          {combo > 1 && (
            <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-bold text-amber-600 dark:text-amber-400">
              ×{combo}
            </span>
          )}
          <span className="font-bold text-indigo-600 dark:text-indigo-400">{score} pts</span>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <span className={`rounded-lg border px-2 py-0.5 font-mono text-xs font-bold ${MODULE_COLORS[item.moduleId].badge}`}>
            {MODULE_MAP[item.moduleId].code} · {MODULE_MAP[item.moduleId].shortTitle}
          </span>
          {item.trapLabel && (
            <span className="rounded-full bg-rose-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-rose-600 dark:text-rose-400">
              Attention piège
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
 * 4. ASSOCIATION ECLAIR (MATCH PAIRS)
 * ===================================================================== */
const MatchRunner: React.FC<{
  bestTimes: Record<string, number>;
  onUpdateBestTime: (deckId: string, sec: number) => void;
}> = ({ bestTimes, onUpdateBestTime }) => {
  const [deckId, setDeckId] = useState(MATCH_DECKS[0].id);
  const deck = MATCH_DECKS.find((d) => d.id === deckId) || MATCH_DECKS[0];

  const [leftOrder, setLeftOrder] = useState(() => shuffleArr(deck.pairs));
  const [rightOrder, setRightOrder] = useState(() => shuffleArr(deck.pairs));
  const [selLeft, setSelLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [started, setStarted] = useState(false);

  const resetDeck = (targetId: string) => {
    const d = MATCH_DECKS.find((x) => x.id === targetId) || MATCH_DECKS[0];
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

  useEffect(() => {
    if (isComplete && elapsed > 0) {
      onUpdateBestTime(deck.id, elapsed);
    }
  }, [isComplete, elapsed, deck.id, onUpdateBestTime]);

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
        {MATCH_DECKS.map((d) => (
          <button
            key={d.id}
            onClick={() => resetDeck(d.id)}
            className={`rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
              d.id === deck.id
                ? 'border-violet-500 bg-violet-600 text-white'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
            }`}
          >
            {d.title}
            {bestTimes[d.id] && (
              <span className="ml-1.5 opacity-75 font-mono">({bestTimes[d.id]}s)</span>
            )}
          </button>
        ))}
      </div>

      <div className="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{deck.title}</h2>
            <p className="text-xs text-slate-500">{deck.subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-bold text-violet-600 dark:text-violet-400">
              {elapsed.toFixed(1)} s
            </span>
            <button
              onClick={() => resetDeck(deck.id)}
              className="rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              title="Recommencer"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {isComplete ? (
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-50/60 dark:bg-emerald-950/30 p-6 text-center space-y-3">
            <Sparkles className="mx-auto h-8 w-8 text-emerald-500" />
            <h3 className="text-lg font-bold text-emerald-900 dark:text-emerald-200">
              Deck complété en {elapsed.toFixed(1)} secondes ! (+30 XP)
            </h3>
            <button
              onClick={() => resetDeck(deck.id)}
              className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white cursor-pointer"
            >
              Rebattre mon record
            </button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                1. Sélectionne une notion
              </p>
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
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 opacity-60'
                        : active
                        ? 'border-violet-500 bg-violet-500/12 text-violet-900 dark:text-violet-200 ring-2 ring-violet-500/40'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 text-slate-800 dark:text-slate-200 hover:border-violet-400 cursor-pointer'
                    } ${p.isCode ? 'font-mono' : ''}`}
                  >
                    {p.left}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                2. Clique sa correspondance
              </p>
              {rightOrder.map((p) => {
                const done = matched.includes(p.id);
                const isWrong = wrongFlash === p.id;
                return (
                  <button
                    key={p.id}
                    disabled={done}
                    onClick={() => pickRight(p.id)}
                    className={`w-full rounded-xl border px-4 py-3 text-left text-xs sm:text-sm font-medium transition ${
                      done
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 opacity-60'
                        : isWrong
                        ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-violet-400 cursor-pointer'
                    }`}
                  >
                    {p.right}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* =====================================================================
 * 5. CONSTRUCTEUR C++ -> RISC-V
 * ===================================================================== */
const RiscvBuilderRunner: React.FC<{
  completed: string[];
  onMarkDone: (id: string) => void;
}> = ({ completed, onMarkDone }) => {
  const [activeId, setActiveId] = useState(RISCV_CHALLENGES[0].id);
  const challenge = RISCV_CHALLENGES.find((c) => c.id === activeId) || RISCV_CHALLENGES[0];
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  const selectChallenge = (id: string) => {
    setActiveId(id);
    setAnswers({});
    setChecked(false);
  };

  const shuffledChoicesByLine = useMemo(() => {
    return challenge.lines.map((l) => shuffleArr(l.choices));
  }, [challenge]);

  const allFilled = challenge.lines.every((_, idx) => Boolean(answers[idx]));
  const allCorrect =
    checked && challenge.lines.every((l, idx) => answers[idx] === l.blank);

  const verify = () => {
    setChecked(true);
    const ok = challenge.lines.every((l, idx) => answers[idx] === l.blank);
    if (ok) onMarkDone(challenge.id);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {RISCV_CHALLENGES.map((c, i) => {
          const isDone = completed.includes(c.id);
          return (
            <button
              key={c.id}
              onClick={() => selectChallenge(c.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                c.id === challenge.id
                  ? 'border-rose-500 bg-rose-600 text-white'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              <span>#{i + 1} {c.title}</span>
              {isDone && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 lg:grid-cols-5">
        {/* C++ Source */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 h-fit">
          <span className="rounded-md bg-rose-500/12 px-2 py-0.5 text-[11px] font-bold uppercase text-rose-600 dark:text-rose-400">
            {challenge.subtitle} · {challenge.difficulty}
          </span>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">{challenge.title}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">{challenge.contextNote}</p>
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
            <div className="border-b border-slate-800 bg-slate-900 px-3 py-1.5 font-mono text-[11px] text-slate-400">
              Code C++ à traduire
            </div>
            <pre className="p-3.5 font-mono text-xs text-sky-300 leading-relaxed overflow-x-auto">
              <code>{challenge.cppCode}</code>
            </pre>
          </div>
        </div>

        {/* Assembly Puzzle */}
        <div className="lg:col-span-3 rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Assemble chaque ligne RISC-V
          </p>
          <div className="space-y-3">
            {challenge.lines.map((line, idx) => {
              const val = answers[idx] || '';
              const isLineCorrect = checked && val === line.blank;
              const isLineWrong = checked && val !== line.blank;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border p-3 space-y-2 ${
                    isLineCorrect
                      ? 'border-emerald-500/40 bg-emerald-50/40 dark:bg-emerald-950/20'
                      : isLineWrong
                      ? 'border-rose-500/40 bg-rose-50/40 dark:bg-rose-950/20'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40'
                  }`}
                >
                  {line.prefix && (
                    <pre className="font-mono text-xs text-amber-600 dark:text-amber-400 font-bold">
                      {line.prefix.trim()}
                    </pre>
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-slate-500">{line.comment}</span>
                    {isLineWrong && (
                      <span className="font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                        Attendu : {line.blank}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {shuffledChoicesByLine[idx].map((choice) => (
                      <button
                        key={choice}
                        onClick={() => {
                          setAnswers((prev) => ({ ...prev, [idx]: choice }));
                          setChecked(false);
                        }}
                        className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs transition cursor-pointer ${
                          val === choice
                            ? 'border-indigo-600 bg-indigo-600 text-white font-bold shadow-xs'
                            : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
                        }`}
                      >
                        {choice}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              disabled={!allFilled}
              onClick={verify}
              className="rounded-xl bg-rose-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-rose-700 disabled:opacity-40 cursor-pointer"
            >
              Vérifier le programme RISC-V
            </button>

            {allCorrect && (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" /> Traduction parfaite ! (+40 XP)
              </span>
            )}
          </div>

          {checked && (
            <div className="rounded-2xl border border-indigo-500/25 bg-indigo-50/50 dark:bg-indigo-950/20 p-3.5 text-xs text-slate-700 dark:text-slate-300">
              <strong>Explication :</strong> {challenge.fullExplanation}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* =====================================================================
 * 6. EXAMEN BLANC CHRONOMETRE (20 Q / 20 MIN)
 * ===================================================================== */
const MockExamRunner: React.FC<{
  onRecordAnswer: QuizSuiteViewProps['onRecordAnswer'];
  onRecordExamResult: (entry: ExamHistoryEntry) => void;
}> = ({ onRecordAnswer, onRecordExamResult }) => {
  const EXAM_SECONDS = 20 * 60;
  const [phase, setPhase] = useState<'intro' | 'running' | 'report'>('intro');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [idx, setIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(EXAM_SECONDS);

  const startExam = () => {
    // 14 curated (2 per module) + 6 fresh procedural
    const curated: QuizQuestion[] = [];
    MODULES.forEach((m) => {
      const pool = shuffleArr(QUIZ_QUESTIONS.filter((q) => q.moduleId === m.id));
      curated.push(...pool.slice(0, 2));
    });
    const proc = generateProceduralBatch(6, 'all');
    const all = shuffleArr([...curated, ...proc]).map((q) => {
      const correctText = q.options[q.correctIndex];
      const opts = shuffleArr(q.options);
      return { ...q, options: opts, correctIndex: opts.indexOf(correctText) };
    });
    setQuestions(all);
    setAnswers({});
    setIdx(0);
    setTimeLeft(EXAM_SECONDS);
    setPhase('running');
  };

  const finishExam = () => {
    let score = 0;
    const byModule: ExamHistoryEntry['byModule'] = {
      m1: { correct: 0, total: 0 },
      m2: { correct: 0, total: 0 },
      m3: { correct: 0, total: 0 },
      m4: { correct: 0, total: 0 },
      m5: { correct: 0, total: 0 },
      m6: { correct: 0, total: 0 },
      m7: { correct: 0, total: 0 },
    };

    questions.forEach((q, i) => {
      const ans = answers[i];
      const ok = ans === q.correctIndex;
      byModule[q.moduleId].total += 1;
      if (ok) {
        score += 1;
        byModule[q.moduleId].correct += 1;
      }
      onRecordAnswer(
        q.moduleId,
        ok,
        15,
        ok
          ? undefined
          : {
              moduleId: q.moduleId,
              question: q.question,
              yourAnswer: ans !== undefined ? q.options[ans] : '(Non répondu)',
              correctAnswer: q.options[q.correctIndex],
              explanation: q.explanation,
            }
      );
    });

    onRecordExamResult({
      date: Date.now(),
      score,
      total: questions.length,
      durationSec: EXAM_SECONDS - timeLeft,
      byModule,
    });
    setPhase('report');
  };

  useEffect(() => {
    if (phase !== 'running') return;
    const t = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(t);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (phase === 'running' && timeLeft === 0) {
      finishExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, phase]);

  if (phase === 'intro') {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-5 shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-500">
          <GraduationCap className="h-7 w-7" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Examen Blanc — XLG5IE290 (Sans Notes)
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          20 questions couvrant les 7 modules (14 questions ciblées + 6 calculs générés aléatoirement).
          Chrono de 20 minutes, aucune correction en direct : tu découvriras ta note sur 20 et ton
          diagnostic détaillé à la remise de la copie.
        </p>
        <button
          onClick={startExam}
          className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 cursor-pointer"
        >
          Commencer l’épreuve (20 min)
        </button>
      </div>
    );
  }

  if (phase === 'report') {
    const score = questions.reduce(
      (sum, q, i) => sum + (answers[i] === q.correctIndex ? 1 : 0),
      0
    );
    const note20 = Math.round((score / Math.max(1, questions.length)) * 20 * 10) / 10;
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 text-center space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-500">
            Copie corrigée
          </p>
          <p className="font-mono text-5xl font-extrabold text-slate-900 dark:text-white">
            {note20} <span className="text-xl text-slate-400">/ 20</span>
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {score} bonnes réponses sur {questions.length} en{' '}
            {Math.floor((EXAM_SECONDS - timeLeft) / 60)}m
            {String((EXAM_SECONDS - timeLeft) % 60).padStart(2, '0')}s
          </p>
          <button
            onClick={startExam}
            className="mt-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-indigo-700 cursor-pointer"
          >
            Repasser un nouvel examen blanc
          </button>
        </div>

        {/* Breakdown by module */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Bilan par module
          </h3>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {MODULES.map((m) => {
              const modQs = questions
                .map((q, i) => ({ q, i }))
                .filter((x) => x.q.moduleId === m.id);
              const ok = modQs.filter((x) => answers[x.i] === x.q.correctIndex).length;
              const pct = modQs.length > 0 ? Math.round((ok / modQs.length) * 100) : 0;
              return (
                <div
                  key={m.id}
                  className="rounded-xl border border-slate-200/70 dark:border-slate-800 p-3 space-y-1.5"
                >
                  <div className="flex justify-between text-xs font-semibold">
                    <span>
                      M{m.number} · {m.shortTitle}
                    </span>
                    <span className="font-mono">
                      {ok}/{modQs.length} ({pct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full ${pct >= 70 ? 'bg-emerald-500' : pct >= 40 ? 'bg-amber-500' : 'bg-rose-500'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Full correction */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Correction détaillée
          </h3>
          {questions.map((q, i) => {
            const ok = answers[i] === q.correctIndex;
            return (
              <div
                key={i}
                className={`rounded-2xl border p-4 text-xs space-y-1.5 ${
                  ok
                    ? 'border-emerald-500/25 bg-emerald-50/30 dark:bg-emerald-950/15'
                    : 'border-rose-500/30 bg-rose-50/30 dark:bg-rose-950/15'
                }`}
              >
                <p className="font-bold text-slate-900 dark:text-white">
                  Q{i + 1} ({MODULE_MAP[q.moduleId].code}) : {q.question}
                </p>
                {!ok && (
                  <p className="text-rose-600 dark:text-rose-400">
                    Ta réponse : {answers[i] !== undefined ? q.options[answers[i]] : '(Aucune)'}
                  </p>
                )}
                <p className="text-emerald-700 dark:text-emerald-400 font-semibold">
                  Bonne réponse : {q.options[q.correctIndex]}
                </p>
                <p className="text-slate-600 dark:text-slate-400">{q.explanation}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const q = questions[idx];
  const answeredCount = Object.keys(answers).length;
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {/* Exam Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3">
        <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300">
          Répondues : {answeredCount} / {questions.length}
        </span>
        <div className="flex items-center gap-1.5 font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400">
          <Clock className="h-4 w-4" />
          <span>
            {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
          </span>
        </div>
        <button
          onClick={finishExam}
          className="rounded-xl bg-rose-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
        >
          Rendre la copie
        </button>
      </div>

      {/* Question Navigator Pills */}
      <div className="flex flex-wrap gap-1.5">
        {questions.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={`h-8 w-8 rounded-lg font-mono text-xs font-bold transition cursor-pointer ${
              i === idx
                ? 'bg-indigo-600 text-white ring-2 ring-indigo-400'
                : answers[i] !== undefined
                ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                : 'bg-white dark:bg-slate-900 text-slate-500 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {q && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <span className={`rounded-lg border px-2 py-0.5 font-mono text-xs font-bold ${MODULE_COLORS[q.moduleId].badge}`}>
              {MODULE_MAP[q.moduleId].code} · {MODULE_MAP[q.moduleId].shortTitle}
            </span>
            <span className="font-mono text-xs text-slate-400">
              Question {idx + 1} / {questions.length}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            {q.question}
          </h3>
          {q.code && (
            <pre className="rounded-xl bg-slate-950 p-3 font-mono text-xs text-emerald-300 overflow-x-auto">
              {q.code}
            </pre>
          )}

          <div className="grid gap-2.5">
            {q.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => setAnswers((a) => ({ ...a, [idx]: i }))}
                className={`flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm transition cursor-pointer ${
                  answers[idx] === i
                    ? 'border-indigo-600 bg-indigo-500/12 text-indigo-900 dark:text-indigo-200 font-semibold ring-1 ring-indigo-500'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-slate-800 dark:text-slate-200 hover:border-indigo-400'
                }`}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-current/25 font-mono text-xs font-bold">
                  {String.fromCharCode(65 + i)}
                </span>
                <span>{opt}</span>
              </button>
            ))}
          </div>

          <div className="flex justify-between pt-2">
            <button
              disabled={idx === 0}
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
              className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-semibold disabled:opacity-40 cursor-pointer"
            >
              ← Précédente
            </button>
            {idx + 1 < questions.length ? (
              <button
                onClick={() => setIdx((i) => i + 1)}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Suivante →
              </button>
            ) : (
              <button
                onClick={finishExam}
                className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white cursor-pointer"
              >
                Terminer et corriger
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
