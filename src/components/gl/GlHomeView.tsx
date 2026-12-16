import React from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Boxes,
  Brain,
  ClipboardCheck,
  Code2,
  FileText,
  Flame,
  GraduationCap,
  Layers,
  Link2,
  ListChecks,
  Play,
  Sparkles,
  Swords,
  Zap,
} from 'lucide-react';
import { GlModuleId, GlQuizMode, NavSection } from '../../types';
import { GL_MODULE_COLORS, GL_MODULES } from '../../data/gl/modules';
import { GL_FLASHCARDS } from '../../data/gl/flashcards';
import { GL_QUIZ_QUESTIONS } from '../../data/gl/quizzes';
import { GL_WORKED_EXERCISES } from '../../data/gl/workedExercises';
import { GL_MATCH_DECKS, GL_TRUE_FALSE_ITEMS, GL_WORKSHOP_CHALLENGES } from '../../data/gl/games';
import { DESIGN_PATTERN_DUELS, DESIGN_PATTERN_QUESTIONS } from '../../data/gl/designPatternsQuiz';

interface GlHomeViewProps {
  onNavigate: (section: NavSection) => void;
  onOpenModuleFiche: (id: GlModuleId) => void;
  onStartQuizMode: (mode: GlQuizMode, moduleId?: GlModuleId | 'all') => void;
  onOpenMemo: () => void;
  onOpenCheatSheet: () => void;
  onOpenCatalogue: (tab: 'smells' | 'patterns') => void;
}

export const GlHomeView: React.FC<GlHomeViewProps> = ({
  onNavigate,
  onOpenModuleFiche,
  onStartQuizMode,
  onOpenMemo,
  onOpenCheatSheet,
  onOpenCatalogue,
}) => {
  return (
    <div className="space-y-9">
      {/* Studio Editorial Hero */}
      <section className="studio-card relative overflow-hidden rounded-2xl p-7 sm:p-9">
        <div className="hero-dot-overlay pointer-events-none absolute inset-0" />
        <div className="relative space-y-6">
          <div className="max-w-3xl space-y-3.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/25 bg-rose-500/10 px-3 py-1 text-[11px] font-semibold text-rose-700 dark:text-rose-300">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              <span>L3 Info · Nantes Université (LS2N) · CEL — Construction &amp; Évolution de Logiciels</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.12]">
              Design Patterns GoF, Coding Techniques, Code Smells, Refactoring &amp; Tests
            </h1>

            <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Calé exactement sur le programme annoncé pour l’examen (6 chapitres + 5 annales corrigées + QCM officiel
              23 GoF) : Coding Techniques, UML↔Java, Tests &amp; JUnit 5, Code Smells, Refactorings et Design Patterns.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                onClick={() => onStartQuizMode('patterns')}
                className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-rose-700 transition cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                Quiz Spécial Design Patterns
              </button>
              <button
                onClick={() => onNavigate('fiches')}
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 dark:bg-white px-4 py-2.5 text-sm font-semibold text-white dark:text-zinc-950 hover:opacity-90 transition cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                6 Fiches de cours
              </button>
              <button
                onClick={() => onOpenCatalogue('smells')}
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 transition cursor-pointer"
              >
                <Code2 className="h-4 w-4" />
                Smells &amp; Patrons (Code)
              </button>
              <button
                onClick={onOpenCheatSheet}
                className="inline-flex items-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2.5 text-sm font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 transition cursor-pointer"
              >
                <FileText className="h-4 w-4" />
                Fiche A4 Examen (Recto-Verso)
              </button>
              <button
                onClick={onOpenMemo}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 transition cursor-pointer"
              >
                <BookMarked className="h-4 w-4 text-rose-500" />
                Mémo CEL
              </button>
            </div>
          </div>

          {/* Crisp Stat Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-zinc-200/75 dark:border-zinc-800/80">
            {[
              { value: `${GL_MODULES.length}`, label: 'Chapitres + UML SVG' },
              { value: `${DESIGN_PATTERN_QUESTIONS.length} + ${DESIGN_PATTERN_DUELS.length}`, label: 'Questions & Duels Patrons' },
              { value: `${GL_WORKED_EXERCISES.length}`, label: 'Annales & Exos TD' },
              { value: `${GL_FLASHCARDS.length} / ${GL_QUIZ_QUESTIONS.length}`, label: 'Flashcards & QCM' },
            ].map((s) => (
              <div key={s.label} className="space-y-0.5">
                <p className="font-mono text-lg font-bold text-zinc-950 dark:text-white">{s.value}</p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* L'Essentiel 80/20 pour l'examen CEL */}
      <section className="studio-card rounded-2xl p-5 sm:p-6 border-rose-500/25 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-rose-500/12 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-rose-700 dark:text-rose-300">
              L’Essentiel 80 / 20 · Priorité Examen
            </span>
            <h2 className="mt-1 text-base sm:text-lg font-bold text-zinc-950 dark:text-white">
              Les 5 points qui rapportent l’essentiel des points en CEL
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Inutile de tout apprendre par cœur : maîtrise ces 5 bases et garde la Fiche A4 simplifiée pour le reste.
            </p>
          </div>
          <button
            onClick={onOpenCheatSheet}
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-700 transition cursor-pointer shrink-0"
          >
            <FileText className="h-3.5 w-3.5" /> Ouvrir la Fiche A4 simplifiée
          </button>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {[
            {
              num: '1',
              title: 'Garde vs Assert',
              desc: 'Public = garde qui throw (toujours actif). Privé = assert (désactivé sans -ea). @Nonnull = 0 effet runtime.',
              action: () => onOpenModuleFiche('g1'),
              cta: 'Chap. 1',
            },
            {
              num: '2',
              title: 'Classe immuable',
              desc: 'final class + champs private final + garde constructeur + retourner new (jamais void) + copie défensive.',
              action: () => onOpenModuleFiche('g4'),
              cta: 'Chap. 4',
            },
            {
              num: '3',
              title: 'UML & Bidirectionnel',
              desc: 'Getter/Setter > Naïve & Wrappers. Lien 0..1↔0..1 : unset des 2 côtés puis basicSet des 2 côtés.',
              action: () => onOpenModuleFiche('g1'),
              cta: 'Chap. 1',
            },
            {
              num: '4',
              title: 'Tests & Refactorings',
              desc: 'TU = Isolation, Reproductibilité, Atomicité + le moins de code possible. Refactoring = même comportement (bugs inclus).',
              action: () => onOpenModuleFiche('g3'),
              cta: 'Chap. 2–3',
            },
            {
              num: '5',
              title: '4 Patrons à coder',
              desc: 'Singleton Holder, Décorateur (Character), État (Thread) et Flyweight (valueOf). Le reste = reconnaître en QCM.',
              action: () => onNavigate('exercices'),
              cta: 'Annales',
            },
          ].map((item) => (
            <button
              key={item.num}
              onClick={item.action}
              className="flex flex-col justify-between rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/75 dark:bg-zinc-950/50 p-3.5 text-left hover:border-rose-400 transition cursor-pointer"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-md bg-rose-600 font-mono text-[10px] font-bold text-white">
                    {item.num}
                  </span>
                  <h3 className="text-xs font-bold text-zinc-950 dark:text-white">{item.title}</h3>
                </div>
                <p className="text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400">{item.desc}</p>
              </div>
              <span className="mt-2 font-mono text-[10px] font-bold text-rose-600 dark:text-rose-400">
                Voir {item.cta} →
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Spotlight Bento: Special Design Patterns + Par Coeur */}
      <section className="grid gap-3.5 md:grid-cols-5">
        <button
          onClick={() => onStartQuizMode('patterns')}
          className="studio-card studio-card-hover md:col-span-3 flex flex-col justify-between rounded-2xl p-6 text-left border-rose-500/30 cursor-pointer"
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-rose-500/12 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-rose-700 dark:text-rose-300">
                <Swords className="h-3 w-3" /> Spécial Examen CEL
              </span>
              <ArrowRight className="h-4 w-4 text-rose-500" />
            </div>
            <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
              Arène Spécial Design Patterns (23 GoF + QCM Officiel)
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              {DESIGN_PATTERN_QUESTIONS.length} questions ciblées (dont le QCM officiel 23 GoF),{' '}
              <strong>{DESIGN_PATTERN_DUELS.length} Duels 1v1</strong> (Décorateur vs Proxy, Stratégie vs État, Factory vs Abstract Factory…), un
              drill infini et le catalogue auto-testable.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {['Singleton Holder', 'Strategy', 'Null Object', 'Proxy RMI', 'Décorateur', 'Composite', 'État', 'Double Dispatch'].map(
              (tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:text-zinc-400"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </button>

        <button
          onClick={() => onNavigate('par-coeur')}
          className="studio-card studio-card-hover md:col-span-2 flex flex-col justify-between rounded-2xl p-6 text-left cursor-pointer"
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-zinc-700 dark:text-zinc-300">
                <Brain className="h-3 w-3" /> Par Cœur Express
              </span>
              <ArrowRight className="h-4 w-4 text-zinc-400" />
            </div>
            <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
              Drills Par Cœur CEL
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Tableau Variabilité → Patrons, Singleton Holder, Code Smells, préconditions Refactoring, Tests (IRA),
              Surefire/Failsafe et UML↔JCF en QCM Éclair ou Feuille Blanche.
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
            Lancer les drills Par Cœur →
          </span>
        </button>
      </section>

      {/* 6 Chapters */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
              Fiches de cours par chapitre (19 PDFs + TD)
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Code Java fidèle au cours, schémas UML SVG, comparatifs et Mode Sans Notes.
            </p>
          </div>
          <button
            onClick={() => onNavigate('exercices')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            Voir les {GL_WORKED_EXERCISES.length} exercices corrigés (§3.2–3.6) →
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {GL_MODULES.map((mod) => {
            const colors = GL_MODULE_COLORS[mod.id];
            return (
              <div
                key={mod.id}
                className="studio-card studio-card-hover flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <span className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold ${colors.badge}`}>
                    {mod.code} · {mod.td}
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
                    <Play className="h-3 w-3" /> QCM {mod.code}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Training Modes */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
            Tous les modes d’entraînement CEL
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Répétition active, pièges Vrai/Faux, associations chronométrées et ateliers pas à pas.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Layers,
              title: `Flashcards (${GL_FLASHCARDS.length})`,
              desc: 'Cartes 3D recto/verso sur les 6 chapitres au programme + mode inversé.',
              accent: 'text-rose-600 dark:text-rose-400 bg-rose-500/10',
              onClick: () => onNavigate('flashcards'),
            },
            {
              icon: ListChecks,
              title: `QCM par Chapitre (${GL_QUIZ_QUESTIONS.length})`,
              desc: 'Filtrable de G1 à G6 avec justifications détaillées.',
              accent: 'text-pink-600 dark:text-pink-400 bg-pink-500/10',
              onClick: () => onStartQuizMode('qcm', 'all'),
            },
            {
              icon: Zap,
              title: 'Générateur Infini CEL',
              desc: 'Scénarios GoF, Smells, Refactorings, UML↔JCF, Logs & Maven/JUnit.',
              accent: 'text-fuchsia-600 dark:text-fuchsia-400 bg-fuchsia-500/10',
              onClick: () => onStartQuizMode('procedural', 'all'),
            },
            {
              icon: Flame,
              title: `Sprint Vrai / Faux (${GL_TRUE_FALSE_ITEMS.length})`,
              desc: '60s et 3 vies sur tous les pièges classiques d’examen.',
              accent: 'text-amber-600 dark:text-amber-400 bg-amber-500/10',
              onClick: () => onStartQuizMode('speed-tf'),
            },
            {
              icon: Link2,
              title: `Association Éclair (${GL_MATCH_DECKS.length} decks)`,
              desc: 'Variabilité, Smells, UML→JCF, JDK, Coding et Tests.',
              accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10',
              onClick: () => onStartQuizMode('match'),
            },
            {
              icon: Boxes,
              title: `Ateliers Pas à Pas (${GL_WORKSHOP_CHALLENGES.length})`,
              desc: 'Kerievsky, Double Dispatch, Risk, État, Audit Smells & Tests.',
              accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10',
              onClick: () => onStartQuizMode('workshop'),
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

        {/* Clean High-Contrast Mock Exam Card */}
        <button
          onClick={() => onStartQuizMode('mock-exam')}
          className="group flex w-full flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-950 dark:bg-zinc-900 p-5 text-left text-white shadow-sm hover:border-rose-500/60 transition cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold">Examen Blanc CEL Chronométré · 20 Q / 20 min</h3>
              <p className="text-xs text-zinc-400">
                20 questions couvrant les {GL_MODULES.length} chapitres, note sur 20 et bilan détaillé par thème.
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-zinc-950 group-hover:bg-rose-50 transition">
            Lancer l’examen <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </section>
    </div>
  );
};
