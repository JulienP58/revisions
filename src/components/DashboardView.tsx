import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Cpu,
  Flame,
  GraduationCap,
  Layers,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  Trash2,
  Zap,
} from 'lucide-react';
import { LabId, ModuleId, NavSection, QuizMode, UserProgress } from '../types';
import { MODULE_COLORS, MODULE_MAP, MODULES } from '../data/modules';
import { FLASHCARDS } from '../data/flashcards';

interface DashboardViewProps {
  progress: UserProgress;
  overallReadiness: number;
  getModuleMastery: (id: ModuleId) => number;
  onNavigate: (section: NavSection) => void;
  onOpenModuleFiche: (id: ModuleId) => void;
  onOpenLab: (lab: LabId) => void;
  onStartQuizMode: (mode: QuizMode, moduleId?: ModuleId | 'all') => void;
  onResolveMistake: (id: string) => void;
  onResetProgress: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  progress,
  overallReadiness,
  getModuleMastery,
  onNavigate,
  onOpenModuleFiche,
  onOpenLab,
  onStartQuizMode,
  onResolveMistake,
  onResetProgress,
}) => {
  const masteredCards = Object.values(progress.flashcards).filter((c) => c.box >= 3).length;
  const accuracy =
    progress.totalAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
      : 0;

  // Find lowest mastery module for smart recommendation
  const sortedByMastery = [...MODULES].sort(
    (a, b) => getModuleMastery(a.id) - getModuleMastery(b.id)
  );
  const weakestModule = sortedByMastery[0];

  const readinessLabel =
    overallReadiness >= 80
      ? 'Prêt pour le 18+/20'
      : overallReadiness >= 55
      ? 'En bonne voie — peaufine les pièges'
      : overallReadiness >= 25
      ? 'Bases en construction'
      : 'Démarre ta session de révision';

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-6 sm:p-8 shadow-sm">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/15" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-teal-500/10 blur-3xl" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>L3 Informatique • XLG5IE290 • Examen sans feuille de notes</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Maîtrise toute l’Architecture des Ordinateurs par la pratique active
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              TD 1 à TD 7, Processeur Hamilton PC-8, RISC-V, Pipelines et Caches — mémorise chaque
              formule, table d’excitation et piège d’examen grâce aux flashcards Leitner, aux quiz
              génératifs infinis et aux 7 laboratoires visuels interactifs.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                onClick={() => onStartQuizMode('procedural', 'all')}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-500/25 hover:bg-indigo-700 transition cursor-pointer"
              >
                <Zap className="h-4 w-4" />
                Entraînement Infini (Aléatoire)
              </button>
              <button
                onClick={() => onStartQuizMode('mock-exam')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
              >
                <GraduationCap className="h-4 w-4 text-rose-500" />
                Examen Blanc (20 min)
              </button>
              <button
                onClick={() => onNavigate('labs')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400 transition cursor-pointer"
              >
                <Cpu className="h-4 w-4 text-teal-500" />
                Ouvrir les 7 Labs
              </button>
            </div>
          </div>

          {/* Readiness Gauge */}
          <div className="flex items-center gap-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-5 min-w-[250px]">
            <div className="relative h-20 w-20 shrink-0">
              <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
                <circle
                  cx="40"
                  cy="40"
                  r="33"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  className="text-slate-200 dark:text-slate-800"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="33"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 33}
                  strokeDashoffset={2 * Math.PI * 33 * (1 - overallReadiness / 100)}
                  className="text-indigo-600 dark:text-indigo-400 transition-all duration-700"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-lg font-bold text-slate-900 dark:text-white">
                  {overallReadiness}%
                </span>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Indice Examen
              </p>
              <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                {readinessLabel}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Priorité : <span className="font-semibold text-indigo-600 dark:text-indigo-400">{weakestModule.shortTitle}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">Expérience</span>
            <Award className="h-4 w-4 text-indigo-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-slate-900 dark:text-white">
            {progress.xp} <span className="text-xs font-medium text-slate-400">XP</span>
          </p>
          <p className="text-xs text-slate-500">Niveau {Math.floor(progress.xp / 250) + 1}</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">Série (Streak)</span>
            <Flame className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-slate-900 dark:text-white">
            {progress.streak}
          </p>
          <p className="text-xs text-slate-500">Record : {progress.bestStreak} d’affilée</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">Précision Quiz</span>
            <Target className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-slate-900 dark:text-white">
            {accuracy}%
          </p>
          <p className="text-xs text-slate-500">
            {progress.totalCorrect} / {progress.totalAnswered} réponses
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">Flashcards acquises</span>
            <Layers className="h-4 w-4 text-sky-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-slate-900 dark:text-white">
            {masteredCards}
            <span className="text-sm font-normal text-slate-400">/{FLASHCARDS.length}</span>
          </p>
          <p className="text-xs text-slate-500">Système Leitner actif</p>
        </div>
      </section>

      {/* Quick Training Modes */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            6 façons actives de mémoriser
          </h2>
          <button
            onClick={() => onNavigate('quiz')}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
          >
            Voir tous les modes →
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: 'Flashcards Leitner (52 cartes)',
              desc: 'Répétition espacée + mode inversé + raccourcis clavier.',
              badge: 'Mémoire longue',
              color: 'from-sky-500/10 to-indigo-500/10 border-sky-500/20',
              onClick: () => onNavigate('flashcards'),
            },
            {
              title: 'Sprint Pièges Vrai / Faux',
              desc: '30 pièges d’examen chronométrés (MIPS, CF/OF, Load-Use, Base 3…).',
              badge: `Record : ${progress.bestSpeedTfScore} pts`,
              color: 'from-amber-500/10 to-rose-500/10 border-amber-500/20',
              onClick: () => onStartQuizMode('speed-tf'),
            },
            {
              title: 'Générateur de Calculs Infini',
              desc: 'Exos aléatoires illimités : Speedup, C2, Flags, Padding C, Cache, Wait States.',
              badge: 'Anti-par-cœur',
              color: 'from-emerald-500/10 to-teal-500/10 border-emerald-500/20',
              onClick: () => onStartQuizMode('procedural', 'all'),
            },
            {
              title: 'Traducteur C++ → RISC-V',
              desc: 'Assemble ligne par ligne les patrons officiels (if/else, for, pile, multrusse).',
              badge: `${progress.completedRiscv.length}/7 réussis`,
              color: 'from-rose-500/10 to-violet-500/10 border-rose-500/20',
              onClick: () => onStartQuizMode('riscv-builder'),
            },
            {
              title: 'Association Éclair (6 decks)',
              desc: 'Relie formules, registres RISC-V, bascules et blocs Hamilton contre la montre.',
              badge: 'Réflexes',
              color: 'from-violet-500/10 to-indigo-500/10 border-violet-500/20',
              onClick: () => onStartQuizMode('match'),
            },
            {
              title: 'Fiches « Sans Notes » (Texte à trous)',
              desc: 'Floute automatiquement toutes les formules et équations pour te tester.',
              badge: 'Rappel actif',
              color: 'from-teal-500/10 to-sky-500/10 border-teal-500/20',
              onClick: () => onNavigate('fiches'),
            },
          ].map((item) => (
            <button
              key={item.title}
              onClick={item.onClick}
              className={`group flex flex-col justify-between rounded-2xl border bg-gradient-to-br ${item.color} bg-white dark:bg-slate-900 p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md cursor-pointer`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white/80 dark:bg-slate-800 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700">
                    {item.badge}
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-slate-900 dark:group-hover:text-white" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 7 Modules Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Programme complet — Modules 1 à 7
          </h2>
          <button
            onClick={() => onNavigate('exercices')}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
          >
            5 Exercices corrigés pas à pas ({progress.completedExercises.length}/5) →
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {MODULES.map((mod) => {
            const mastery = getModuleMastery(mod.id);
            const colors = MODULE_COLORS[mod.id];
            const stats = progress.moduleStats[mod.id];
            return (
              <div
                key={mod.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 transition hover:border-slate-300 dark:hover:border-slate-700"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center rounded-lg border px-2 py-0.5 font-mono text-xs font-bold ${colors.badge}`}
                      >
                        M{mod.number} · {mod.code}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">
                        {stats.answered > 0 ? `${stats.correct}/${stats.answered} Q` : 'Nouveau'}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-700 dark:text-slate-300">
                      {mastery}%
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
                    {mod.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {mod.subtitle}
                  </p>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${colors.bar}`}
                      style={{ width: `${Math.max(4, mastery)}%` }}
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={() => onOpenModuleFiche(mod.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" /> Fiche
                  </button>
                  <button
                    onClick={() => onStartQuizMode('qcm', mod.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" /> Quiz
                  </button>
                  <button
                    onClick={() => onOpenLab(mod.labId)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${colors.badge}`}
                  >
                    <Cpu className="h-3.5 w-3.5" /> {mod.labLabel}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mistake Notebook + Exam History */}
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-rose-500" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Carnet d’erreurs à retravailler ({progress.mistakes.length})
              </h3>
            </div>
          </div>

          {progress.mistakes.length === 0 ? (
            <div className="mt-4 flex items-center gap-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-500/20 p-4 text-xs text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              <span>
                Aucune erreur en attente ! Tes futures erreurs dans les quiz s’enregistreront ici
                automatiquement pour que tu puisses les éliminer une par une.
              </span>
            </div>
          ) : (
            <div className="mt-3 space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {progress.mistakes.map((m) => (
                <div
                  key={m.id}
                  className="rounded-xl border border-rose-200/70 dark:border-rose-900/50 bg-rose-50/40 dark:bg-rose-950/20 p-3 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono font-bold text-rose-600 dark:text-rose-400">
                      {MODULE_MAP[m.moduleId].code}
                    </span>
                    <button
                      onClick={() => onResolveMistake(m.id)}
                      className="inline-flex items-center gap-1 rounded-md bg-white dark:bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-slate-700 hover:bg-emerald-50 cursor-pointer"
                      title="Marquer comme compris"
                    >
                      <CheckCircle2 className="h-3 w-3" /> Compris
                    </button>
                  </div>
                  <p className="mt-1 font-semibold text-slate-800 dark:text-slate-200">
                    {m.question}
                  </p>
                  <p className="mt-1 text-rose-600 dark:text-rose-400">
                    Ta réponse : <span className="line-through">{m.yourAnswer}</span>
                  </p>
                  <p className="text-emerald-700 dark:text-emerald-400 font-medium">
                    Bonne réponse : {m.correctAnswer}
                  </p>
                  <p className="mt-1 text-slate-600 dark:text-slate-400">{m.explanation}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-indigo-500" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Historique des Examens Blancs
              </h3>
            </div>
            {progress.examHistory.length === 0 ? (
              <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                Lance un examen blanc de 20 questions chronométrées (sans indice) pour obtenir une
                note sur 20 et un diagnostic par module.
              </p>
            ) : (
              <div className="mt-3 space-y-2">
                {progress.examHistory.slice(0, 5).map((ex, i) => {
                  const note20 = Math.round((ex.score / ex.total) * 20 * 10) / 10;
                  return (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-xl border border-slate-200/70 dark:border-slate-800 px-3 py-2 text-xs"
                    >
                      <div>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          Examen #{progress.examHistory.length - i}
                        </span>
                        <span className="ml-2 text-slate-400">
                          {new Date(ex.date).toLocaleDateString('fr-FR')} ·{' '}
                          {Math.floor(ex.durationSec / 60)}m{String(ex.durationSec % 60).padStart(2, '0')}s
                        </span>
                      </div>
                      <span
                        className={`font-mono font-bold px-2 py-0.5 rounded-md ${
                          note20 >= 14
                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                            : note20 >= 10
                            ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                            : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {note20}/20
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-4">
            <span className="text-[11px] text-slate-400">
              Sauvegarde automatique locale (navigateur)
            </span>
            <button
              onClick={() => {
                if (window.confirm('Réinitialiser toute ta progression et tes stats ?')) {
                  onResetProgress();
                }
              }}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-rose-500 transition cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <Trash2 className="h-3 w-3 hidden" /> Réinitialiser
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
