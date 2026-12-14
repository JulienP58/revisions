import React from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  ClipboardCheck,
  Flame,
  GraduationCap,
  Layers,
  Link2,
  ListChecks,
  Network,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Asd3ModuleId, Asd3QuizMode, NavSection } from '../../types';
import { ASD3_MODULE_COLORS, ASD3_MODULES } from '../../data/asd3/modules';
import { ASD3_FLASHCARDS } from '../../data/asd3/flashcards';
import { ASD3_QUIZ_QUESTIONS } from '../../data/asd3/quizzes';
import { ASD3_WORKED_EXERCISES } from '../../data/asd3/workedExercises';
import { ASD3_TRUE_FALSE_ITEMS, ASD3_WORKSHOP_CHALLENGES } from '../../data/asd3/games';

interface Asd3HomeViewProps {
  onNavigate: (section: NavSection) => void;
  onOpenModuleFiche: (id: Asd3ModuleId) => void;
  onStartQuizMode: (mode: Asd3QuizMode, moduleId?: Asd3ModuleId | 'all') => void;
  onOpenMemo: () => void;
}

export const Asd3HomeView: React.FC<Asd3HomeViewProps> = ({
  onNavigate,
  onOpenModuleFiche,
  onStartQuizMode,
  onOpenMemo,
}) => {
  return (
    <div className="space-y-10">
      {/* Hero — Distinct Sky / Ocean Cyan Theme */}
      <section className="relative overflow-hidden rounded-3xl border border-sky-200/80 dark:border-sky-900/60 bg-white/95 dark:bg-slate-900/95 p-7 sm:p-10 shadow-sm">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl dark:bg-sky-500/20" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-cyan-500/12 blur-3xl" />

        <div className="relative max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-800 dark:text-sky-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>L3 Info / Info-Math · F.S.T. Nantes · Feuilles 1 à 10</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
            ASD 3 — Complexité, Arbres, AVL, Graphes, Gloutons, Huffman &amp; Prog. Dynamique
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Toutes les feuilles d’exercices de 1 à 10 : tri par dénombrement &amp; dichotomie,
            parcours d’arbres, ABR (coupure, successeur, non-discriminatoire), AVL &amp; rotations en O(1), graphes/DAG
            &amp; Havel-Hakimi, gloutons (intervalles, Kruskal/Prim, stations), Huffman &amp; canonique et PLSSC.{' '}
            {ASD3_WORKED_EXERCISES.length} exercices officiels corrigés pas à pas, un Mémo ASD 3 et 6 modes de quiz.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onNavigate('fiches')}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-sky-500/25 hover:bg-sky-700 transition cursor-pointer"
            >
              <BookOpen className="h-4 w-4" />
              Ouvrir les 6 Fiches de cours
            </button>
            <button
              onClick={() => onStartQuizMode('workshop', 'all')}
              className="inline-flex items-center gap-2 rounded-xl border border-sky-500/35 bg-sky-50/80 dark:bg-sky-950/40 px-4 py-2.5 text-sm font-semibold text-sky-800 dark:text-sky-200 hover:bg-sky-100/80 dark:hover:bg-sky-900/50 transition cursor-pointer"
            >
              <Network className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              Atelier AVL, Kruskal, Huffman &amp; PLSSC
            </button>
            <button
              onClick={onOpenMemo}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-sky-400 transition cursor-pointer"
            >
              <BookMarked className="h-4 w-4 text-cyan-500" />
              Mémo ASD 3
            </button>
          </div>
        </div>
      </section>

      {/* 6 Modules */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Fiches de cours par chapitre (Feuilles 1 à 10)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Pseudo-code complet, schémas SVG (Arbre d’expression, DROTG en O(1)), preuves de complexité et pièges d’examen.
            </p>
          </div>
          <button
            onClick={() => onNavigate('exercices')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            Voir les {ASD3_WORKED_EXERCISES.length} exercices corrigés (F1 à F10) →
          </button>
        </div>

        <div className="grid gap-3.5 md:grid-cols-2">
          {ASD3_MODULES.map((mod) => {
            const colors = ASD3_MODULE_COLORS[mod.id];
            return (
              <div
                key={mod.id}
                className="group flex flex-col justify-between rounded-2xl border border-sky-200/70 dark:border-slate-800 bg-white/95 dark:bg-slate-900 p-5 transition hover:border-sky-500/60 hover:shadow-sm"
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
                    className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 transition cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" /> Lire la fiche
                  </button>
                  <button
                    onClick={() => onStartQuizMode('qcm', mod.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-slate-800 transition cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" /> QCM Chap. {mod.number}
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
            S’entraîner &amp; Mémoriser (ASD 3)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            6 formats complémentaires pour maîtriser les complexités, ABR/AVL, graphes, gloutons, Huffman et la PLSSC.
          </p>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Layers,
              title: `Flashcards (${ASD3_FLASHCARDS.length} cartes)`,
              desc: 'Complexités, ABR, 4 rotations AVL, DAG, Havel-Hakimi, gloutons, Huffman canonique et PLSSC.',
              accent: 'text-sky-600 dark:text-sky-400 bg-sky-500/12',
              onClick: () => onNavigate('flashcards'),
            },
            {
              icon: ListChecks,
              title: `QCM Ciblé (${ASD3_QUIZ_QUESTIONS.length} questions)`,
              desc: 'Questions des Feuilles 1 à 10 filtrables par chapitre avec justifications complètes.',
              accent: 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/12',
              onClick: () => onStartQuizMode('qcm', 'all'),
            },
            {
              icon: Zap,
              title: 'Générateur Infini ASD 3',
              desc: 'Exos aléatoires neufs : dichotomie & R-quadtree, rotations AVL, Havel-Hakimi, coût Huffman et PLSSC.',
              accent: 'text-blue-600 dark:text-blue-400 bg-blue-500/12',
              onClick: () => onStartQuizMode('procedural', 'all'),
            },
            {
              icon: Flame,
              title: `Sprint Pièges Vrai / Faux (${ASD3_TRUE_FALSE_ITEMS.length})`,
              desc: 'Pièges classiques : symétrique croissant ≠ ABR, hachage Min/Max, 3,3,1,1, tri début vs fin, Fibonacci-Huffman…',
              accent: 'text-rose-600 dark:text-rose-400 bg-rose-500/12',
              onClick: () => onStartQuizMode('speed-tf'),
            },
            {
              icon: Link2,
              title: 'Association Éclair (6 decks)',
              desc: 'Complexités, Propriétés arbres, 4 Rotations AVL, Graphes/DAG, Gloutons/Huffman et PLSSC.',
              accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/12',
              onClick: () => onStartQuizMode('match'),
            },
            {
              icon: Network,
              title: `Atelier Pratique ASD 3 (${ASD3_WORKSHOP_CHALLENGES.length} défis)`,
              desc: 'Déroule pas à pas Coupure(66), l’AVL F10 Ex 5, DROTG O(1), Havel-Hakimi, Kruskal (10,4), Huffman canonique et PLSSC !',
              accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/12',
              onClick: () => onStartQuizMode('workshop'),
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                onClick={item.onClick}
                className="group flex flex-col justify-between rounded-2xl border border-sky-200/70 dark:border-slate-800 bg-white/95 dark:bg-slate-900 p-5 text-left transition hover:-translate-y-0.5 hover:border-sky-500/60 hover:shadow-md cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.accent}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-sky-600 dark:group-hover:text-sky-400" />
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
          className="flex w-full flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-sky-500/35 bg-gradient-to-r from-sky-600 to-cyan-600 p-5 text-left text-white shadow-sm hover:opacity-95 transition cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-bold">Examen Blanc ASD 3 Chronométré (20 Q · 20 min)</h3>
              <p className="text-xs text-sky-50/90">
                20 questions couvrant les Feuilles 1 à 10 (cours + exercices générés), note sur 20 et bilan par chapitre.
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-sky-700">
            Lancer l’examen <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </section>
    </div>
  );
};
