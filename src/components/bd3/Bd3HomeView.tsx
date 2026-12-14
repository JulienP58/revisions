import React from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  ClipboardCheck,
  Database,
  Flame,
  GraduationCap,
  Layers,
  Link2,
  ListChecks,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Bd3ModuleId, Bd3QuizMode, NavSection } from '../../types';
import { BD3_MODULE_COLORS, BD3_MODULES } from '../../data/bd3/modules';
import { BD3_FLASHCARDS } from '../../data/bd3/flashcards';
import { BD3_QUIZ_QUESTIONS } from '../../data/bd3/quizzes';
import { BD3_WORKED_EXERCISES } from '../../data/bd3/workedExercises';
import { BD3_TRUE_FALSE_ITEMS, BD3_WORKSHOP_CHALLENGES } from '../../data/bd3/games';

interface Bd3HomeViewProps {
  onNavigate: (section: NavSection) => void;
  onOpenModuleFiche: (id: Bd3ModuleId) => void;
  onStartQuizMode: (mode: Bd3QuizMode, moduleId?: Bd3ModuleId | 'all') => void;
  onOpenMemo: () => void;
}

export const Bd3HomeView: React.FC<Bd3HomeViewProps> = ({
  onNavigate,
  onOpenModuleFiche,
  onStartQuizMode,
  onOpenMemo,
}) => {
  return (
    <div className="space-y-10">
      {/* Hero — Distinct Violet / Amethyst Theme */}
      <section className="relative overflow-hidden rounded-3xl border border-violet-200/80 dark:border-violet-900/60 bg-white/95 dark:bg-slate-900/95 p-7 sm:p-10 shadow-sm">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl dark:bg-violet-500/20" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-fuchsia-500/12 blur-3xl" />

        <div className="relative max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-semibold text-violet-800 dark:text-violet-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>L3 Informatique · XLG5IU280 · Nantes Université · TD 1–6 &amp; Annale CC 2020</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
            Bases de Données 3 — Normalisation, Optimisation, B+ & Transactions
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Tout le polycopié de Patricia Serrano Alvarado : Algèbre relationnelle & SQL avancé, Dépendances fonctionnelles
            & 1FN–FNBCK, Bernstein & Décomposition, Coûts & Optimisation de requêtes, Index & Arbres B+, et Transactions
            (ACID, sérialisabilité, 2PL / S-2PL & QAQ). {BD3_WORKED_EXERCISES.length} exercices complets corrigés pas à pas,
            un Mémo express et 6 modes de quiz.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onNavigate('fiches')}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-violet-500/25 hover:bg-violet-700 transition cursor-pointer"
            >
              <BookOpen className="h-4 w-4" />
              Ouvrir les 6 Fiches de cours
            </button>
            <button
              onClick={() => onStartQuizMode('workshop', 'all')}
              className="inline-flex items-center gap-2 rounded-xl border border-violet-500/35 bg-violet-50/80 dark:bg-violet-950/40 px-4 py-2.5 text-sm font-semibold text-violet-800 dark:text-violet-200 hover:bg-violet-100/80 dark:hover:bg-violet-900/50 transition cursor-pointer"
            >
              <Database className="h-4 w-4 text-violet-600 dark:text-violet-400" />
              Atelier Normalisation, B+ & 2PL
            </button>
            <button
              onClick={onOpenMemo}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-violet-400 transition cursor-pointer"
            >
              <BookMarked className="h-4 w-4 text-fuchsia-500" />
              Mémo Express BD 3
            </button>
          </div>
        </div>
      </section>

      {/* 6 Modules */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Fiches de cours par chapitre (TD 1 à TD 6)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Diagrammes de Venn, arbres B+ en SVG, graphes de précédence, tableaux de coûts et patrons SQL.
            </p>
          </div>
          <button
            onClick={() => onNavigate('exercices')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-violet-400 hover:underline cursor-pointer"
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            Voir les {BD3_WORKED_EXERCISES.length} exercices corrigés (TD 1–6 &amp; Annale CC 2020) →
          </button>
        </div>

        <div className="grid gap-3.5 md:grid-cols-2">
          {BD3_MODULES.map((mod) => {
            const colors = BD3_MODULE_COLORS[mod.id];
            return (
              <div
                key={mod.id}
                className="group flex flex-col justify-between rounded-2xl border border-violet-200/70 dark:border-slate-800 bg-white/95 dark:bg-slate-900 p-5 transition hover:border-violet-500/60 hover:shadow-sm"
              >
                <div>
                  <span className={`inline-flex items-center rounded-lg border px-2.5 py-0.5 font-mono text-xs font-bold ${colors.badge}`}>
                    Chapitre {mod.number} · {mod.td}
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
                    className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-violet-700 transition cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" /> Lire la fiche
                  </button>
                  <button
                    onClick={() => onStartQuizMode('qcm', mod.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-violet-50 dark:hover:bg-slate-800 transition cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" /> QCM TD {mod.number}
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
            S’entraîner & Mémoriser (BD 3)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            6 formats pour ancrer Armstrong, 3FN/FNBC, calculs de volumes, arbres B+ et protocoles 2PL/S-2PL.
          </p>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Layers,
              title: `Flashcards (${BD3_FLASHCARDS.length} cartes)`,
              desc: 'Définitions EA/Rel, Armstrong, 1FN–FNBC, coûts, B+ et ACID/2PL en cartes 3D recto/verso.',
              accent: 'text-violet-600 dark:text-violet-400 bg-violet-500/12',
              onClick: () => onNavigate('flashcards'),
            },
            {
              icon: ListChecks,
              title: `QCM Ciblé (${BD3_QUIZ_QUESTIONS.length} questions)`,
              desc: 'Questions des Feuilles de Cours et TD 1–6 filtrables par chapitre avec corrections complètes.',
              accent: 'text-fuchsia-600 dark:text-fuchsia-400 bg-fuchsia-500/12',
              onClick: () => onStartQuizMode('qcm', 'all'),
            },
            {
              icon: Zap,
              title: 'Générateur Infini BD 3',
              desc: 'Exos aléatoires neufs : fermetures X+, critère de Heath, sélectivité AND/OR, capacités B+ et graphes de conflits.',
              accent: 'text-sky-600 dark:text-sky-400 bg-sky-500/12',
              onClick: () => onStartQuizMode('procedural', 'all'),
            },
            {
              icon: Flame,
              title: `Sprint Pièges Vrai / Faux (${BD3_TRUE_FALSE_ITEMS.length})`,
              desc: 'Inclut les 12 V/F officiels du Cours 1 + pièges LEFT JOIN, 1023 vs 1024, O1/O4 et 2PL vs S-2PL !',
              accent: 'text-amber-600 dark:text-amber-400 bg-amber-500/12',
              onClick: () => onStartQuizMode('speed-tf'),
            },
            {
              icon: Link2,
              title: 'Association Éclair (6 decks)',
              desc: 'Reprend les tableaux officiels : EA/Rel, Armstrong, Normalisation, Coûts opérateurs, Arbres B+ et ACID.',
              accent: 'text-purple-600 dark:text-purple-400 bg-purple-500/12',
              onClick: () => onStartQuizMode('match'),
            },
            {
              icon: Database,
              title: `Atelier Pratique BD 3 (${BD3_WORKSHOP_CHALLENGES.length} défis)`,
              desc: 'Déroule pas à pas Bernstein, FNBCK, optimisation en octets, insertions B+ (Fig. 1) et graphes O3/O4/O5 !',
              accent: 'text-rose-600 dark:text-rose-400 bg-rose-500/12',
              onClick: () => onStartQuizMode('workshop'),
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                onClick={item.onClick}
                className="group flex flex-col justify-between rounded-2xl border border-violet-200/70 dark:border-slate-800 bg-white/95 dark:bg-slate-900 p-5 text-left transition hover:-translate-y-0.5 hover:border-violet-500/60 hover:shadow-md cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.accent}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-violet-600 dark:group-hover:text-violet-400" />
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

        {/* Mock Exam Banner */}
        <button
          onClick={() => onStartQuizMode('mock-exam')}
          className="flex w-full flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-violet-500/35 bg-gradient-to-r from-violet-600 to-fuchsia-600 p-5 text-left text-white shadow-sm hover:opacity-95 transition cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-bold">Examen Blanc BD 3 Chronométré (20 Q · 20 min)</h3>
              <p className="text-xs text-violet-50/90">
                20 questions couvrant TD 1 à TD 6 (cours + exercices générés), note sur 20 et bilan détaillé par chapitre.
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-violet-700">
            Lancer l’examen <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </section>
    </div>
  );
};
