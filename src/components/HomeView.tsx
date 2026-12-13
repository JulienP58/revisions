import React from 'react';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Code2,
  Flame,
  GraduationCap,
  Layers,
  Link2,
  ListChecks,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react';
import { ModuleId, NavSection, QuizMode } from '../types';
import { MODULE_COLORS, MODULES } from '../data/modules';
import { FLASHCARDS } from '../data/flashcards';
import { QUIZ_QUESTIONS } from '../data/quizzes';

interface HomeViewProps {
  onNavigate: (section: NavSection) => void;
  onOpenModuleFiche: (id: ModuleId) => void;
  onStartQuizMode: (mode: QuizMode, moduleId?: ModuleId | 'all') => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onOpenModuleFiche,
  onStartQuizMode,
}) => {
  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/95 p-7 sm:p-10 shadow-sm">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/15" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-teal-500/10 blur-3xl" />

        <div className="relative max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>L3 Informatique · XLG5IE290 · Guide de révision sans feuille de notes</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
            Architecture des Ordinateurs — Cours complet, Exemples & Quiz
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Tout le programme de TD 1 à TD 7, Processeur Hamilton PC-8, Assembleur RISC-V,
            Pipelines, Mémoires Caches et l’Annale 2024/2025. Des fiches ultra-détaillées, 32 exercices
            officiels corrigés pas à pas, le Formulaire RISC-V officiel, une mini calculatrice et 6 modes de quiz.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onNavigate('fiches')}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-500/25 hover:bg-indigo-700 transition cursor-pointer"
            >
              <BookOpen className="h-4 w-4" />
              Ouvrir les Fiches de cours
            </button>
            <button
              onClick={() => onStartQuizMode('procedural', 'all')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
            >
              <Zap className="h-4 w-4 text-emerald-500" />
              Générateur d’Exos Infini
            </button>
            <button
              onClick={() => onStartQuizMode('mock-exam')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400 transition cursor-pointer"
            >
              <GraduationCap className="h-4 w-4 text-rose-500" />
              Examen Blanc (20 min)
            </button>
          </div>
        </div>
      </section>

      {/* 7 Modules Direct Access */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Fiches de cours par module (TD 1 à TD 7)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Chaque fiche regroupe formules KaTeX, tableaux de référence, exemples résolus et mini-exos corrigés.
            </p>
          </div>
          <button
            onClick={() => onNavigate('exercices')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            Voir les 32 exercices corrigés (TD 1–7 & Annale) →
          </button>
        </div>

        <div className="grid gap-3.5 md:grid-cols-2">
          {MODULES.map((mod) => {
            const colors = MODULE_COLORS[mod.id];
            return (
              <div
                key={mod.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 transition hover:border-indigo-400/50 hover:shadow-sm"
              >
                <div>
                  <span
                    className={`inline-flex items-center rounded-lg border px-2.5 py-0.5 font-mono text-xs font-bold ${colors.badge}`}
                  >
                    Module {mod.number} · {mod.code}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                    {mod.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {mod.subtitle}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                  <button
                    onClick={() => onOpenModuleFiche(mod.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white px-3.5 py-1.5 text-xs font-semibold text-white dark:text-slate-900 hover:opacity-90 transition cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" /> Lire la fiche
                  </button>
                  <button
                    onClick={() => onStartQuizMode('qcm', mod.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" /> QCM M{mod.number}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Study & Quiz Modes */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            S’entraîner & Mémoriser
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Plusieurs façons complémentaires de réviser : librement, sans compte et sans pression.
          </p>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Layers,
              title: `Flashcards (${FLASHCARDS.length} cartes)`,
              desc: 'Cartes 3D recto/verso, raccourcis clavier, mélange et mode inversé (Réponse → Notion).',
              accent: 'text-sky-600 dark:text-sky-400 bg-sky-500/10',
              onClick: () => onNavigate('flashcards'),
            },
            {
              icon: ListChecks,
              title: `QCM Ciblé (${QUIZ_QUESTIONS.length} questions)`,
              desc: 'Questions de cours et d’annales filtrables par module avec explications détaillées.',
              accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10',
              onClick: () => onStartQuizMode('qcm', 'all'),
            },
            {
              icon: Zap,
              title: 'Générateur de Calculs Infini',
              desc: 'Exos aléatoires neufs : Speedup, CPI, C2, Flags ALU, Struct C, Base 3, Gray, Cache & Wait States.',
              accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10',
              onClick: () => onStartQuizMode('procedural', 'all'),
            },
            {
              icon: Flame,
              title: 'Sprint Pièges Vrai / Faux',
              desc: '60 secondes et 3 vies pour déjouer 40 pièges classiques d’examen (MIPS, CF/OF, size_t, Load-Use…).',
              accent: 'text-amber-600 dark:text-amber-400 bg-amber-500/10',
              onClick: () => onStartQuizMode('speed-tf'),
            },
            {
              icon: Link2,
              title: 'Association Éclair (6 decks)',
              desc: 'Relie formules, registres RISC-V, bascules D/T/JK, blocs Hamilton et Pipeline/Cache.',
              accent: 'text-violet-600 dark:text-violet-400 bg-violet-500/10',
              onClick: () => onStartQuizMode('match'),
            },
            {
              icon: Code2,
              title: 'Constructeur C++ → RISC-V',
              desc: 'Assemble ligne par ligne les 10 patrons d’examen (n-ième bit, dét 2×2, pile, multrusse, hasard…).',
              accent: 'text-rose-600 dark:text-rose-400 bg-rose-500/10',
              onClick: () => onStartQuizMode('riscv-builder'),
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                onClick={item.onClick}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 text-left transition hover:-translate-y-0.5 hover:border-indigo-400/60 hover:shadow-md cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.accent}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
                  </div>
                  <h3 className="mt-3.5 text-sm font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
