import React from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Boxes,
  ClipboardCheck,
  Flame,
  GraduationCap,
  Layers,
  Link2,
  ListChecks,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react';
import { GlModuleId, GlQuizMode, NavSection } from '../../types';
import { GL_MODULE_COLORS, GL_MODULES } from '../../data/gl/modules';
import { GL_FLASHCARDS } from '../../data/gl/flashcards';
import { GL_QUIZ_QUESTIONS } from '../../data/gl/quizzes';
import { GL_WORKED_EXERCISES } from '../../data/gl/workedExercises';
import { GL_MATCH_DECKS, GL_TRUE_FALSE_ITEMS, GL_WORKSHOP_CHALLENGES } from '../../data/gl/games';

interface GlHomeViewProps {
  onNavigate: (section: NavSection) => void;
  onOpenModuleFiche: (id: GlModuleId) => void;
  onStartQuizMode: (mode: GlQuizMode, moduleId?: GlModuleId | 'all') => void;
  onOpenMemo: () => void;
}

export const GlHomeView: React.FC<GlHomeViewProps> = ({
  onNavigate,
  onOpenModuleFiche,
  onStartQuizMode,
  onOpenMemo,
}) => {
  return (
    <div className="space-y-10">
      {/* Hero — Distinct Rose / Crimson Architectural Theme */}
      <section className="relative overflow-hidden rounded-3xl border border-rose-200/80 dark:border-rose-900/60 bg-white/95 dark:bg-slate-900/95 p-7 sm:p-10 shadow-sm">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-rose-500/15 blur-3xl dark:bg-rose-500/20" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-pink-500/12 blur-3xl" />

        <div className="relative max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-3.5 py-1 text-xs font-semibold text-rose-800 dark:text-rose-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>L3 Info · Nantes Université (LS2N) · Construction &amp; Évolution de Logiciels</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
            Génie Logiciel — Coding, Tests, Refactorings &amp; Patrons de Conception GoF
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            L’intégralité des 19 supports de cours et du polycopié de TD : Assertions/Guards/Optional/Logs, Tests
            logiciels (JUnit 5, Truth, Maven), Refactorings &amp; 6 familles de Code Smells, Singleton (Holder &amp;
            multi-langages), domaine Risk (UML↔JCF), 12 patrons GoF (dont Stratégie &amp; Objet nul) + Double Dispatch,
            et Évolution logicielle (Lois de Lehman, 4 maintenances, MoDisco &amp; ISO 14764).{' '}
            {GL_WORKED_EXERCISES.length} exercices de TD corrigés en détail, Mémo GL et 6 modes de quiz.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onNavigate('fiches')}
              className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-rose-500/25 hover:bg-rose-700 transition cursor-pointer"
            >
              <BookOpen className="h-4 w-4" />
              Ouvrir les {GL_MODULES.length} Fiches de cours
            </button>
            <button
              onClick={() => onStartQuizMode('workshop', 'all')}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-500/35 bg-rose-50/80 dark:bg-rose-950/40 px-4 py-2.5 text-sm font-semibold text-rose-800 dark:text-rose-200 hover:bg-rose-100/80 dark:hover:bg-rose-900/50 transition cursor-pointer"
            >
              <Boxes className="h-4 w-4 text-rose-600 dark:text-rose-400" />
              Atelier Patrons, Double Dispatch &amp; Refactorings
            </button>
            <button
              onClick={onOpenMemo}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-rose-400 transition cursor-pointer"
            >
              <BookMarked className="h-4 w-4 text-pink-500" />
              Mémo GL &amp; Patrons
            </button>
          </div>
        </div>
      </section>

      {/* 6 Modules */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Fiches de cours par chapitre (19 PDFs + TD)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Code Java fidèle au cours, diagrammes UML SVG (dont ceux manquants du TD !), comparatifs et Mode Sans Notes.
            </p>
          </div>
          <button
            onClick={() => onNavigate('exercices')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-400 hover:underline cursor-pointer"
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            Voir les {GL_WORKED_EXERCISES.length} exercices corrigés (§3.2 à §3.6) →
          </button>
        </div>

        <div className="grid gap-3.5 md:grid-cols-2">
          {GL_MODULES.map((mod) => {
            const colors = GL_MODULE_COLORS[mod.id];
            return (
              <div
                key={mod.id}
                className="group flex flex-col justify-between rounded-2xl border border-rose-200/70 dark:border-slate-800 bg-white/95 dark:bg-slate-900 p-5 transition hover:border-rose-500/60 hover:shadow-sm"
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
                    className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 transition cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" /> Lire la fiche
                  </button>
                  <button
                    onClick={() => onStartQuizMode('qcm', mod.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-rose-50 dark:hover:bg-slate-800 transition cursor-pointer"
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
            S’entraîner &amp; Mémoriser (GL · Patrons &amp; Tests)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            6 formats complémentaires pour maîtriser les patrons GoF, les tests JUnit/Maven, les refactorings et le Double Dispatch.
          </p>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Layers,
              title: `Flashcards (${GL_FLASHCARDS.length} cartes)`,
              desc: 'Assertions/Guards, JUnit/Maven, 18 Code Smells, 12 Patrons GoF, UML↔JCF, Double Dispatch & Évolution/Lehman.',
              accent: 'text-rose-600 dark:text-rose-400 bg-rose-500/12',
              onClick: () => onNavigate('flashcards'),
            },
            {
              icon: ListChecks,
              title: `QCM Ciblé (${GL_QUIZ_QUESTIONS.length} questions)`,
              desc: 'Questions de cours et de TD filtrables par chapitre avec justifications détaillées.',
              accent: 'text-pink-600 dark:text-pink-400 bg-pink-500/12',
              onClick: () => onStartQuizMode('qcm', 'all'),
            },
            {
              icon: Zap,
              title: 'Générateur Infini GL / Patrons',
              desc: 'Scénarios GoF, Code Smells, UML↔JCF, niveaux de logs, Surefire/Failsafe et préconditions Java !',
              accent: 'text-fuchsia-600 dark:text-fuchsia-400 bg-fuchsia-500/12',
              onClick: () => onStartQuizMode('procedural', 'all'),
            },
            {
              icon: Flame,
              title: `Sprint Pièges Vrai / Faux (${GL_TRUE_FALSE_ITEMS.length})`,
              desc: 'Pièges classiques : `assert` sans `-ea`, `Optional.of(null)`, `@BeforeEach`, Façade, Décorateur, `Display.main()`…',
              accent: 'text-amber-600 dark:text-amber-400 bg-amber-500/12',
              onClick: () => onStartQuizMode('speed-tf'),
            },
            {
              icon: Link2,
              title: `Association Éclair (${GL_MATCH_DECKS.length} decks)`,
              desc: 'Variabilité→Patrons, 6 Familles de Smells, UML→JCF, Exemples JDK, Coding, Tests et Évolution/Lehman.',
              accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/12',
              onClick: () => onStartQuizMode('match'),
            },
            {
              icon: Boxes,
              title: `Atelier Pratique GL (${GL_WORKSHOP_CHALLENGES.length} défis)`,
              desc: 'Kerievsky, Double Dispatch, Risk, État, GoF, Audit JUnit, Audit Smells (Déméter/LSP) & Évolution ISO 14764 !',
              accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/12',
              onClick: () => onStartQuizMode('workshop'),
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                onClick={item.onClick}
                className="group flex flex-col justify-between rounded-2xl border border-rose-200/70 dark:border-slate-800 bg-white/95 dark:bg-slate-900 p-5 text-left transition hover:-translate-y-0.5 hover:border-rose-500/60 hover:shadow-md cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.accent}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-rose-600 dark:group-hover:text-rose-400" />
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
          className="flex w-full flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-rose-500/35 bg-gradient-to-r from-rose-600 to-pink-600 p-5 text-left text-white shadow-sm hover:opacity-95 transition cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-bold">Examen Blanc GL &amp; Patrons Chronométré (20 Q · 20 min)</h3>
              <p className="text-xs text-rose-50/90">
                20 questions couvrant les {GL_MODULES.length} chapitres (cours + scénarios générés), note sur 20 et bilan détaillé par thème.
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-rose-700">
            Lancer l’examen <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </section>
    </div>
  );
};
