import React from 'react';
import {
  ArrowRight,
  BookMarked,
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
import { NavSection, PfModuleId, PfQuizMode } from '../../types';
import { PF_MODULE_COLORS, PF_MODULES } from '../../data/pf/modules';
import { PF_FLASHCARDS } from '../../data/pf/flashcards';
import { PF_QUIZ_QUESTIONS } from '../../data/pf/quizzes';
import { PF_WORKED_EXERCISES } from '../../data/pf/workedExercises';
import { PF_TRUE_FALSE_ITEMS, PF_WORKSHOP_CHALLENGES } from '../../data/pf/games';

interface PfHomeViewProps {
  onNavigate: (section: NavSection) => void;
  onOpenModuleFiche: (id: PfModuleId) => void;
  onStartQuizMode: (mode: PfQuizMode, moduleId?: PfModuleId | 'all') => void;
  onOpenMemo: () => void;
}

export const PfHomeView: React.FC<PfHomeViewProps> = ({
  onNavigate,
  onOpenModuleFiche,
  onStartQuizMode,
  onOpenMemo,
}) => {
  return (
    <div className="space-y-10">
      {/* Hero — Distinct OCaml Orange / Amber Theme */}
      <section className="relative overflow-hidden rounded-3xl border border-orange-200/80 dark:border-orange-900/60 bg-white/95 dark:bg-slate-900/95 p-7 sm:p-10 shadow-sm">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-500/15 blur-3xl dark:bg-orange-500/20" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-amber-500/12 blur-3xl" />

        <div className="relative max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3.5 py-1 text-xs font-semibold text-orange-800 dark:text-orange-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>L3 Informatique · XLG5IU150 / X32I020 · Nantes Université · TD 1–4 &amp; Examens 2018/2022</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
            Programmation Fonctionnelle (OCaml) — Portée, Types, option &amp; Listes
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Les 4 feuilles de TD complètes : déclarations locales &amp; masquage, Syracuse, évaluation stricte &amp;
            fermetures, inférence de types Hindley-Milner, variants 2D/3D (Examen 2018), monade <code>option</code>{' '}
            (<code>bind</code>/<code>compose</code>), listes, complexités, <code>List.map</code>/<code>fold_left</code>/
            <code>fold_right</code> et gestion du tas (Examen 2022). {PF_WORKED_EXERCISES.length} exercices officiels
            corrigés pas à pas, un Mémo OCaml et 6 modes de quiz.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onNavigate('fiches')}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-orange-500/25 hover:bg-orange-700 transition cursor-pointer"
            >
              <BookOpen className="h-4 w-4" />
              Ouvrir les 4 Fiches de cours
            </button>
            <button
              onClick={() => onStartQuizMode('workshop', 'all')}
              className="inline-flex items-center gap-2 rounded-xl border border-orange-500/35 bg-orange-50/80 dark:bg-orange-950/40 px-4 py-2.5 text-sm font-semibold text-orange-800 dark:text-orange-200 hover:bg-orange-100/80 dark:hover:bg-orange-900/50 transition cursor-pointer"
            >
              <Code2 className="h-4 w-4 text-orange-600 dark:text-orange-400" />
              Atelier Inférence, Closures &amp; Tas
            </button>
            <button
              onClick={onOpenMemo}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-orange-400 transition cursor-pointer"
            >
              <BookMarked className="h-4 w-4 text-amber-500" />
              Mémo OCaml
            </button>
          </div>
        </div>
      </section>

      {/* 4 Modules */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Fiches de cours par TD (TD 1 à TD 4)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Code OCaml annoté, traces d’environnements, tableaux de contraintes de types et pièges classiques d’examen.
            </p>
          </div>
          <button
            onClick={() => onNavigate('exercices')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-700 dark:text-orange-400 hover:underline cursor-pointer"
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            Voir les {PF_WORKED_EXERCISES.length} exercices corrigés (incl. Examens 2018 &amp; 2022) →
          </button>
        </div>

        <div className="grid gap-3.5 md:grid-cols-2">
          {PF_MODULES.map((mod) => {
            const colors = PF_MODULE_COLORS[mod.id];
            return (
              <div
                key={mod.id}
                className="group flex flex-col justify-between rounded-2xl border border-orange-200/70 dark:border-slate-800 bg-white/95 dark:bg-slate-900 p-5 transition hover:border-orange-500/60 hover:shadow-sm"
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
                    className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-orange-700 transition cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" /> Lire la fiche
                  </button>
                  <button
                    onClick={() => onStartQuizMode('qcm', mod.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-orange-50 dark:hover:bg-slate-800 transition cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" /> QCM TD {mod.number}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6 Modes */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            S’entraîner &amp; Mémoriser (OCaml)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            6 formats complémentaires pour maîtriser l’inférence, les fermetures, <code>option</code> et les itérateurs de listes.
          </p>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Layers,
              title: `Flashcards (${PF_FLASHCARDS.length} cartes)`,
              desc: 'Syntaxe, masquage, fermetures, types, monade option, complexités et itérateurs en cartes 3D.',
              accent: 'text-orange-600 dark:text-orange-400 bg-orange-500/12',
              onClick: () => onNavigate('flashcards'),
            },
            {
              icon: ListChecks,
              title: `QCM Ciblé (${PF_QUIZ_QUESTIONS.length} questions)`,
              desc: 'Toutes les expressions d’inférence du TD 3, les pièges du TD 2 et les itérateurs/tas du TD 4.',
              accent: 'text-amber-600 dark:text-amber-400 bg-amber-500/12',
              onClick: () => onStartQuizMode('qcm', 'all'),
            },
            {
              icon: Zap,
              title: 'Générateur Infini OCaml',
              desc: 'Exos aléatoires neufs : shadowing, fermetures lexicales, Syracuse, inférence de types et fold_left/fold_right.',
              accent: 'text-sky-600 dark:text-sky-400 bg-sky-500/12',
              onClick: () => onStartQuizMode('procedural', 'all'),
            },
            {
              icon: Flame,
              title: `Sprint Pièges Vrai / Faux (${PF_TRUE_FALSE_ITEMS.length})`,
              desc: 'Pièges classiques : not 0, \'a\' ^ "bcd", if sans else, Random.int, occurs-check x::y::x, renverse O(n²)...',
              accent: 'text-rose-600 dark:text-rose-400 bg-rose-500/12',
              onClick: () => onStartQuizMode('speed-tf'),
            },
            {
              icon: Link2,
              title: 'Association Éclair (5 decks)',
              desc: 'Opérateurs, Concepts d’évaluation, Inférence TD 3, Monade option et Complexités/Itérateurs.',
              accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/12',
              onClick: () => onStartQuizMode('match'),
            },
            {
              icon: Code2,
              title: `Atelier Pratique OCaml (${PF_WORKSHOP_CHALLENGES.length} défis)`,
              desc: 'Déroule pas à pas la fermeture TD 2, Syracuse, l’inférence TD 3, bind/compose, renverse O(n) et le Tas 2022 !',
              accent: 'text-violet-600 dark:text-violet-400 bg-violet-500/12',
              onClick: () => onStartQuizMode('workshop'),
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                onClick={item.onClick}
                className="group flex flex-col justify-between rounded-2xl border border-orange-200/70 dark:border-slate-800 bg-white/95 dark:bg-slate-900 p-5 text-left transition hover:-translate-y-0.5 hover:border-orange-500/60 hover:shadow-md cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.accent}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-orange-600 dark:group-hover:text-orange-400" />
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
          className="flex w-full flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-orange-500/35 bg-gradient-to-r from-orange-600 to-amber-600 p-5 text-left text-white shadow-sm hover:opacity-95 transition cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-bold">Examen Blanc OCaml Chronométré (20 Q · 20 min)</h3>
              <p className="text-xs text-orange-50/90">
                20 questions couvrant TD 1 à TD 4 (cours + exercices générés), note sur 20 et bilan détaillé par TD.
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-orange-700">
            Lancer l’examen <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </section>
    </div>
  );
};
