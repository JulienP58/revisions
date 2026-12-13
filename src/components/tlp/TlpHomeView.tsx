import React from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  ClipboardCheck,
  Flame,
  GitBranch,
  GraduationCap,
  Layers,
  Link2,
  ListChecks,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react';
import { NavSection, TlpModuleId, TlpQuizMode } from '../../types';
import { TLP_MODULE_COLORS, TLP_MODULES } from '../../data/tlp/modules';
import { TLP_FLASHCARDS } from '../../data/tlp/flashcards';
import { TLP_QUIZ_QUESTIONS } from '../../data/tlp/quizzes';
import { TLP_WORKED_EXERCISES } from '../../data/tlp/workedExercises';
import { TLP_DERIVATION_CHALLENGES, TLP_TRUE_FALSE_ITEMS } from '../../data/tlp/games';

interface TlpHomeViewProps {
  onNavigate: (section: NavSection) => void;
  onOpenModuleFiche: (id: TlpModuleId) => void;
  onStartQuizMode: (mode: TlpQuizMode, moduleId?: TlpModuleId | 'all') => void;
  onOpenMemo: () => void;
}

export const TlpHomeView: React.FC<TlpHomeViewProps> = ({
  onNavigate,
  onOpenModuleFiche,
  onStartQuizMode,
  onOpenMemo,
}) => {
  return (
    <div className="space-y-10">
      {/* Hero — Distinct Emerald/Teal Editorial Theme */}
      <section className="relative overflow-hidden rounded-3xl border border-teal-200/80 dark:border-teal-900/60 bg-white/95 dark:bg-slate-900/95 p-7 sm:p-10 shadow-sm">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal-500/15 blur-3xl dark:bg-teal-500/20" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-amber-400/15 blur-3xl" />

        <div className="relative max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3.5 py-1 text-xs font-semibold text-teal-800 dark:text-teal-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>L3 Informatique · XLG5IU140 · Nantes Université · TD 1 à TD 4</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
            Théorie des Langages de Programmation — Cours, Preuves & Quiz
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Tout le programme des TD 1 à TD 4 : Relations & Treillis (Hasse, bien-fondé), Définitions Inductives &
            Théorème de Kleene (Dyck, ABR), Substitutions & Unification (MGU, clash, occurs-check), et Réécriture
            (mesures, ordre length-lex, paires critiques & Lemme de Newman). {TLP_WORKED_EXERCISES.length} exercices
            officiels corrigés pas à pas, un Mémo des Règles et 6 modes de quiz.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onNavigate('fiches')}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-teal-500/25 hover:bg-teal-700 transition cursor-pointer"
            >
              <BookOpen className="h-4 w-4" />
              Ouvrir les 4 Fiches de cours
            </button>
            <button
              onClick={() => onStartQuizMode('derivation-builder', 'all')}
              className="inline-flex items-center gap-2 rounded-xl border border-teal-500/35 bg-teal-50/80 dark:bg-teal-950/40 px-4 py-2.5 text-sm font-semibold text-teal-800 dark:text-teal-200 hover:bg-teal-100/80 dark:hover:bg-teal-900/50 transition cursor-pointer"
            >
              <GitBranch className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              Atelier Unification & Réécriture
            </button>
            <button
              onClick={onOpenMemo}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-teal-400 transition cursor-pointer"
            >
              <BookMarked className="h-4 w-4 text-amber-500" />
              Mémo Règles TLP
            </button>
          </div>
        </div>
      </section>

      {/* 4 TD Modules */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Fiches de cours par chapitre (TD 1 à TD 4)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Diagrammes de Hasse & Newman en SVG, règles d’inférence, traces d’unification ⇝, exemples résolus et mini-exos.
            </p>
          </div>
          <button
            onClick={() => onNavigate('exercices')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            Voir les {TLP_WORKED_EXERCISES.length} exercices officiels corrigés (TD 1–4) →
          </button>
        </div>

        <div className="grid gap-3.5 md:grid-cols-2">
          {TLP_MODULES.map((mod) => {
            const colors = TLP_MODULE_COLORS[mod.id];
            return (
              <div
                key={mod.id}
                className="group flex flex-col justify-between rounded-2xl border border-teal-200/70 dark:border-slate-800 bg-white/95 dark:bg-slate-900 p-5 transition hover:border-teal-500/60 hover:shadow-sm"
              >
                <div>
                  <span
                    className={`inline-flex items-center rounded-lg border px-2.5 py-0.5 font-mono text-xs font-bold ${colors.badge}`}
                  >
                    Chapitre {mod.number} · {mod.code}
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
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-teal-700 transition cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" /> Lire la fiche
                  </button>
                  <button
                    onClick={() => onStartQuizMode('qcm', mod.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-teal-50 dark:hover:bg-slate-800 transition cursor-pointer"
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
            S’entraîner & Mémoriser (TLP)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            6 modes complémentaires pour maîtriser définitions, contre-exemples, unification et réécriture.
          </p>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Layers,
              title: `Flashcards (${TLP_FLASHCARDS.length} cartes)`,
              desc: 'Définitions, théorèmes, contre-exemples (Tramway, Sablier, a^n b, Voitures k=1, Ex 4.5…) en cartes 3D.',
              accent: 'text-teal-600 dark:text-teal-400 bg-teal-500/12',
              onClick: () => onNavigate('flashcards'),
            },
            {
              icon: ListChecks,
              title: `QCM Ciblé (${TLP_QUIZ_QUESTIONS.length} questions)`,
              desc: 'Questions de TD et pièges d’examen filtrables de TD 1 à TD 4 avec preuves KaTeX.',
              accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/12',
              onClick: () => onStartQuizMode('qcm', 'all'),
            },
            {
              icon: Zap,
              title: 'Générateur Infini d’Exos TLP',
              desc: 'Exos aléatoires neufs : Treillis D(n), Payes R2/R4, Kleene F^n(∅), Substitutions, Unification & Formes normales.',
              accent: 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/12',
              onClick: () => onStartQuizMode('procedural', 'all'),
            },
            {
              icon: Flame,
              title: `Sprint Pièges Vrai / Faux (${TLP_TRUE_FALSE_ITEMS.length})`,
              desc: '60s et 3 vies pour déjouer les pièges : préordre vs ordre, k=1, simultanéité, occurs-check, Newman sans terminaison…',
              accent: 'text-amber-600 dark:text-amber-400 bg-amber-500/12',
              onClick: () => onStartQuizMode('speed-tf'),
            },
            {
              icon: Link2,
              title: 'Association Éclair (5 decks)',
              desc: 'Relie Relations, Contre-exemples célèbres, Kleene/ABR, les 6 Règles d’Unification et Réécriture/Newman.',
              accent: 'text-sky-600 dark:text-sky-400 bg-sky-500/12',
              onClick: () => onStartQuizMode('match'),
            },
            {
              icon: GitBranch,
              title: `Atelier Unification & Réécriture (${TLP_DERIVATION_CHALLENGES.length})`,
              desc: 'Résous étape par étape E2–E6, Ex 3.4, Ex 4.1, Tri bulle & Ex 4.9 en choisissant la bonne règle à chaque pas !',
              accent: 'text-rose-600 dark:text-rose-400 bg-rose-500/12',
              onClick: () => onStartQuizMode('derivation-builder'),
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                onClick={item.onClick}
                className="group flex flex-col justify-between rounded-2xl border border-teal-200/70 dark:border-slate-800 bg-white/95 dark:bg-slate-900 p-5 text-left transition hover:-translate-y-0.5 hover:border-teal-500/60 hover:shadow-md cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.accent}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-teal-600 dark:group-hover:text-teal-400" />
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
          className="flex w-full flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-teal-500/35 bg-gradient-to-r from-teal-600 to-emerald-600 p-5 text-left text-white shadow-sm hover:opacity-95 transition cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-bold">Examen Blanc TLP Chronométré (20 Q · 20 min)</h3>
              <p className="text-xs text-teal-50/90">
                Conditions d’examen sur TD 1 à TD 4 (questions fixes + aléatoires), note sur 20 et correction détaillée par chapitre.
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-teal-700">
            Lancer l’examen <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </section>
    </div>
  );
};
