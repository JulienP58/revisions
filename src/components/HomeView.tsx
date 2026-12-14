import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Brain,
  ClipboardCheck,
  Code2,
  ExternalLink,
  Flame,
  GraduationCap,
  Layers,
  Link2,
  ListChecks,
  Play,
  Zap,
} from 'lucide-react';
import { ModuleId, NavSection, QuizMode } from '../types';
import { MODULE_COLORS, MODULES } from '../data/modules';
import { FLASHCARDS } from '../data/flashcards';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import { PAR_COEUR_ITEMS } from '../data/parCoeurData';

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
  const parCoeurCount = PAR_COEUR_ITEMS.filter((i) => i.subject === 'archi').length;

  return (
    <div className="space-y-9">
      {/* Studio Editorial Hero */}
      <section className="studio-card relative overflow-hidden rounded-2xl p-7 sm:p-9">
        <div className="hero-dot-overlay pointer-events-none absolute inset-0" />
        <div className="relative space-y-6">
          <div className="max-w-3xl space-y-3.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
              <span>L3 Informatique · XLG5IE290 · Architecture des Ordinateurs (TD 1 à TD 7)</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.12]">
              Performances, Logique, Hamilton PC-8, RISC-V, Pipeline &amp; Caches
            </h1>

            <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Tout le programme de TD 1 à TD 7 + Annale 2024/2025 : formules KaTeX, 32 exercices officiels corrigés pas
              à pas, Formulaire RISC-V officiel, mini calculatrice et entraînements intensifs.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                onClick={() => onNavigate('par-coeur')}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700 transition cursor-pointer"
              >
                <Brain className="h-4 w-4" />
                Par Cœur : {parCoeurCount} Formules &amp; RISC-V
              </button>
              <button
                onClick={() => onNavigate('fiches')}
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 dark:bg-white px-4 py-2.5 text-sm font-semibold text-white dark:text-zinc-950 hover:opacity-90 transition cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                7 Fiches de cours
              </button>
              <button
                onClick={() => onStartQuizMode('procedural', 'all')}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 transition cursor-pointer"
              >
                <Zap className="h-4 w-4 text-emerald-500" />
                Générateur Infini
              </button>
              <a
                href="./archi-express.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/15 transition"
              >
                <ExternalLink className="h-4 w-4" />
                Archi Express + Labs (60 QCM)
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-zinc-200/75 dark:border-zinc-800/80">
            {[
              { value: `${MODULES.length}`, label: 'Modules TD 1–7' },
              { value: `${parCoeurCount}`, label: 'Formules & ABI Par Cœur' },
              { value: '32', label: 'Exos TD & Annale corrigés' },
              { value: `${FLASHCARDS.length} / ${QUIZ_QUESTIONS.length}`, label: 'Flashcards & QCM' },
            ].map((s) => (
              <div key={s.label} className="space-y-0.5">
                <p className="font-mono text-lg font-bold text-zinc-950 dark:text-white">{s.value}</p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Par Coeur Spotlight */}
      <button
        onClick={() => onNavigate('par-coeur')}
        className="studio-card studio-card-hover flex w-full flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl p-5 sm:p-6 text-left border-indigo-500/30 cursor-pointer"
      >
        <div className="flex items-start sm:items-center gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/12 text-indigo-600 dark:text-indigo-400 border border-indigo-500/25">
            <Brain className="h-5 w-5" />
          </div>
          <div>
            <span className="rounded-md bg-indigo-500/12 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-indigo-700 dark:text-indigo-300">
              Nouveau · Drill Par Cœur Archi
            </span>
            <h2 className="mt-1 text-base font-bold text-zinc-950 dark:text-white">
              Réviser les {parCoeurCount} Formules, Flags ALU, Bascules, RISC-V &amp; Cache par cœur
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              T_exec, CPI, C2, CF/OF, De Morgan, Moore/Mealy, registres ABI, Load-Use, Tag/Index/Offset &amp; AMAT en QCM Éclair ou Feuille Blanche.
            </p>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white">
          S’entraîner <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </button>

      {/* 7 Modules */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
              Fiches de cours par module (TD 1 à TD 7)
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Formules KaTeX, tableaux de référence, exemples résolus et mini-exos corrigés.
            </p>
          </div>
          <button
            onClick={() => onNavigate('exercices')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            Voir les 32 exercices corrigés (TD 1–7 &amp; Annale) →
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {MODULES.map((mod) => {
            const colors = MODULE_COLORS[mod.id];
            return (
              <div
                key={mod.id}
                className="studio-card studio-card-hover flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <span className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold ${colors.badge}`}>
                    M{mod.number} · {mod.code}
                  </span>
                  <h3 className="mt-2.5 text-[15px] font-bold text-zinc-950 dark:text-white leading-snug">
                    {mod.title}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {mod.subtitle}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
                  <button
                    onClick={() => onOpenModuleFiche(mod.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-white px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:opacity-90 transition cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" /> Fiche
                  </button>
                  <button
                    onClick={() => onStartQuizMode('qcm', mod.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 transition cursor-pointer"
                  >
                    <Play className="h-3 w-3" /> QCM M{mod.number}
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
          <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
            S’entraîner &amp; Mémoriser (Architecture)
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            6 formats complémentaires pour réviser librement sans feuille de notes.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Layers,
              title: `Flashcards (${FLASHCARDS.length})`,
              desc: 'Cartes 3D recto/verso, raccourcis clavier, mélange et mode inversé.',
              accent: 'text-sky-600 dark:text-sky-400 bg-sky-500/10',
              onClick: () => onNavigate('flashcards'),
            },
            {
              icon: ListChecks,
              title: `QCM Ciblé (${QUIZ_QUESTIONS.length})`,
              desc: 'Questions de cours et d’annales filtrables par module.',
              accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10',
              onClick: () => onStartQuizMode('qcm', 'all'),
            },
            {
              icon: Zap,
              title: 'Générateur de Calculs Infini',
              desc: 'Speedup, CPI, C2, Flags ALU, Struct C, Base 3, Gray, Cache & Wait States.',
              accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10',
              onClick: () => onStartQuizMode('procedural', 'all'),
            },
            {
              icon: Flame,
              title: 'Sprint Pièges Vrai / Faux',
              desc: '60s et 3 vies pour déjouer 40 pièges classiques (MIPS, CF/OF, Load-Use…).',
              accent: 'text-amber-600 dark:text-amber-400 bg-amber-500/10',
              onClick: () => onStartQuizMode('speed-tf'),
            },
            {
              icon: Link2,
              title: 'Association Éclair (6 decks)',
              desc: 'Formules, registres RISC-V, bascules D/T/JK, Hamilton et Pipeline/Cache.',
              accent: 'text-violet-600 dark:text-violet-400 bg-violet-500/10',
              onClick: () => onStartQuizMode('match'),
            },
            {
              icon: Code2,
              title: 'Constructeur C++ → RISC-V',
              desc: 'Assemble ligne par ligne les 10 patrons d’examen (bit, dét 2×2, pile…).',
              accent: 'text-rose-600 dark:text-rose-400 bg-rose-500/10',
              onClick: () => onStartQuizMode('riscv-builder'),
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                onClick={item.onClick}
                className="studio-card studio-card-hover group flex flex-col justify-between rounded-2xl p-4 text-left cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.accent}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-zinc-900 dark:group-hover:text-white" />
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-zinc-950 dark:text-white">{item.title}</h3>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => onStartQuizMode('mock-exam')}
          className="group flex w-full flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-950 dark:bg-zinc-900 p-5 text-left text-white shadow-sm hover:border-indigo-500/60 transition cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold">Examen Blanc Architecture Chronométré · 20 Q / 20 min</h3>
              <p className="text-xs text-zinc-400">
                20 questions couvrant M1 à M7 (cours + calculs générés), note sur 20 et bilan par module.
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-zinc-950 group-hover:bg-indigo-50 transition">
            Lancer l’examen <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </section>
    </div>
  );
};
