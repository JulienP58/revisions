import React from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Brain,
  ClipboardCheck,
  Database,
  Flame,
  GraduationCap,
  Layers,
  Link2,
  ListChecks,
  Play,
  Zap,
} from 'lucide-react';
import { Bd3ModuleId, Bd3QuizMode, NavSection } from '../../types';
import { BD3_MODULE_COLORS, BD3_MODULES } from '../../data/bd3/modules';
import { BD3_FLASHCARDS } from '../../data/bd3/flashcards';
import { BD3_QUIZ_QUESTIONS } from '../../data/bd3/quizzes';
import { BD3_WORKED_EXERCISES } from '../../data/bd3/workedExercises';
import { BD3_TRUE_FALSE_ITEMS, BD3_WORKSHOP_CHALLENGES } from '../../data/bd3/games';
import { PAR_COEUR_ITEMS } from '../../data/parCoeurData';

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
  const parCoeurCount = PAR_COEUR_ITEMS.filter((i) => i.subject === 'bd3').length;

  return (
    <div className="space-y-9">
      <section className="studio-card relative overflow-hidden rounded-2xl p-7 sm:p-9">
        <div className="hero-dot-overlay pointer-events-none absolute inset-0" />
        <div className="relative space-y-6">
          <div className="max-w-3xl space-y-3.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1 text-[11px] font-semibold text-violet-700 dark:text-violet-300">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
              <span>L3 Informatique · XLG5IU280 · Bases de Données 3 (TD 1–6 &amp; Annale CC 2020)</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.12]">
              Normalisation, Optimisation, Arbres B+ &amp; Transactions ACID
            </h1>

            <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Algèbre relationnelle &amp; SQL avancé, Dépendances fonctionnelles &amp; 1FN–FNBCK, Bernstein &amp;
              Décomposition, Coûts &amp; Optimisation, Index &amp; Arbres B+, et Transactions (ACID, sérialisabilité,
              2PL/S-2PL &amp; QAQ).
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                onClick={() => onNavigate('par-coeur')}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-violet-700 transition cursor-pointer"
              >
                <Brain className="h-4 w-4" />
                Par Cœur : {parCoeurCount} Formules &amp; Règles SGBD
              </button>
              <button
                onClick={() => onNavigate('fiches')}
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 dark:bg-white px-4 py-2.5 text-sm font-semibold text-white dark:text-zinc-950 hover:opacity-90 transition cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                6 Fiches de cours
              </button>
              <button
                onClick={onOpenMemo}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 transition cursor-pointer"
              >
                <BookMarked className="h-4 w-4 text-violet-500" />
                Mémo BD 3
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-zinc-200/75 dark:border-zinc-800/80">
            {[
              { value: `${BD3_MODULES.length}`, label: 'Chapitres TD 1–6' },
              { value: `${parCoeurCount}`, label: 'Formules & Règles B+/DF' },
              { value: `${BD3_WORKED_EXERCISES.length}`, label: 'Exos & Annale 2020' },
              { value: `${BD3_FLASHCARDS.length} / ${BD3_QUIZ_QUESTIONS.length}`, label: 'Flashcards & QCM' },
            ].map((s) => (
              <div key={s.label} className="space-y-0.5">
                <p className="font-mono text-lg font-bold text-zinc-950 dark:text-white">{s.value}</p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <button
        onClick={() => onNavigate('par-coeur')}
        className="studio-card studio-card-hover flex w-full flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl p-5 sm:p-6 text-left border-violet-500/30 cursor-pointer"
      >
        <div className="flex items-start sm:items-center gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/12 text-violet-600 dark:text-violet-400 border border-violet-500/25">
            <Brain className="h-5 w-5" />
          </div>
          <div>
            <span className="rounded-md bg-violet-500/12 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-violet-700 dark:text-violet-300">
              Nouveau · Drill Par Cœur BD 3
            </span>
            <h2 className="mt-1 text-base font-bold text-zinc-950 dark:text-white">
              Ancrer les {parCoeurCount} Formules d’Armstrong, Heath, Sélectivité, Arbres B+ &amp; 2PL
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              k·n + p(n+1) ≤ B, Copy-Up vs Push-Up, 3FN vs FNBCK, Bernstein vs Décomposition, conflits EE/EL/LE et S-2PL.
            </p>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white">
          S’entraîner <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </button>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-zinc-950 dark:text-white">Fiches de cours (TD 1 à TD 6)</h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Diagrammes de Venn, arbres B+ en SVG, graphes de précédence et coûts.</p>
          </div>
          <button onClick={() => onNavigate('exercices')} className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline cursor-pointer">
            <ClipboardCheck className="h-3.5 w-3.5" />
            Voir les {BD3_WORKED_EXERCISES.length} exercices corrigés →
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {BD3_MODULES.map((mod) => {
            const colors = BD3_MODULE_COLORS[mod.id];
            return (
              <div key={mod.id} className="studio-card studio-card-hover flex flex-col justify-between rounded-2xl p-5">
                <div>
                  <span className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold ${colors.badge}`}>
                    Chap. {mod.number} · {mod.td}
                  </span>
                  <h3 className="mt-2.5 text-[15px] font-bold text-zinc-950 dark:text-white">{mod.title}</h3>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">{mod.subtitle}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
                  <button onClick={() => onOpenModuleFiche(mod.id)} className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-white px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:opacity-90 transition cursor-pointer">
                    <BookOpen className="h-3.5 w-3.5" /> Fiche
                  </button>
                  <button onClick={() => onStartQuizMode('qcm', mod.id)} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 transition cursor-pointer">
                    <Play className="h-3 w-3" /> QCM TD {mod.number}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-zinc-950 dark:text-white">S’entraîner &amp; Mémoriser (BD 3)</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Layers, title: `Flashcards (${BD3_FLASHCARDS.length})`, desc: 'EA/Rel, Armstrong, 1FN–FNBC, coûts, B+ et ACID/2PL.', accent: 'text-violet-600 dark:text-violet-400 bg-violet-500/10', onClick: () => onNavigate('flashcards') },
            { icon: ListChecks, title: `QCM Ciblé (${BD3_QUIZ_QUESTIONS.length})`, desc: 'Questions des cours et TD 1–6 filtrables par chapitre.', accent: 'text-fuchsia-600 dark:text-fuchsia-400 bg-fuchsia-500/10', onClick: () => onStartQuizMode('qcm', 'all') },
            { icon: Zap, title: 'Générateur Infini BD 3', desc: 'Fermetures X+, Heath, sélectivité, capacités B+ & conflits.', accent: 'text-sky-600 dark:text-sky-400 bg-sky-500/10', onClick: () => onStartQuizMode('procedural', 'all') },
            { icon: Flame, title: `Sprint Vrai / Faux (${BD3_TRUE_FALSE_ITEMS.length})`, desc: '12 V/F du Cours 1 + pièges LEFT JOIN, 1023 vs 1024, S-2PL…', accent: 'text-amber-600 dark:text-amber-400 bg-amber-500/10', onClick: () => onStartQuizMode('speed-tf') },
            { icon: Link2, title: 'Association Éclair (6 decks)', desc: 'EA/Rel, Armstrong, Normalisation, Coûts, B+ et ACID.', accent: 'text-purple-600 dark:text-purple-400 bg-purple-500/10', onClick: () => onStartQuizMode('match') },
            { icon: Database, title: `Atelier Pratique (${BD3_WORKSHOP_CHALLENGES.length} défis)`, desc: 'Bernstein, FNBCK, optimisation en octets, B+ et graphes O3–O5.', accent: 'text-rose-600 dark:text-rose-400 bg-rose-500/10', onClick: () => onStartQuizMode('workshop') },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button key={item.title} onClick={item.onClick} className="studio-card studio-card-hover group flex flex-col justify-between rounded-2xl p-4 text-left cursor-pointer">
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
          className="group flex w-full flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-950 dark:bg-zinc-900 p-5 text-left text-white shadow-sm hover:border-violet-500/60 transition cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/20 text-violet-400 border border-violet-500/30">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold">Examen Blanc BD 3 Chronométré · 20 Q / 20 min</h3>
              <p className="text-xs text-zinc-400">20 questions couvrant TD 1 à TD 6, note sur 20 et bilan détaillé par thème.</p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-zinc-950 group-hover:bg-violet-50 transition">
            Lancer l’examen <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </section>
    </div>
  );
};
