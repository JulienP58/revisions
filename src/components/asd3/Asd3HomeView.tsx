import React from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Brain,
  ClipboardCheck,
  Flame,
  GraduationCap,
  Layers,
  Link2,
  ListChecks,
  Network,
  Play,
  Zap,
} from 'lucide-react';
import { Asd3ModuleId, Asd3QuizMode, NavSection } from '../../types';
import { ASD3_MODULE_COLORS, ASD3_MODULES } from '../../data/asd3/modules';
import { ASD3_FLASHCARDS } from '../../data/asd3/flashcards';
import { ASD3_QUIZ_QUESTIONS } from '../../data/asd3/quizzes';
import { ASD3_WORKED_EXERCISES } from '../../data/asd3/workedExercises';
import { ASD3_TRUE_FALSE_ITEMS, ASD3_WORKSHOP_CHALLENGES } from '../../data/asd3/games';
import { PAR_COEUR_ITEMS } from '../../data/parCoeurData';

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
  const parCoeurCount = PAR_COEUR_ITEMS.filter((i) => i.subject === 'asd3').length;

  return (
    <div className="space-y-9">
      {/* Studio Editorial Hero */}
      <section className="studio-card relative overflow-hidden rounded-2xl p-7 sm:p-9">
        <div className="hero-dot-overlay pointer-events-none absolute inset-0" />
        <div className="relative space-y-6">
          <div className="max-w-3xl space-y-3.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/25 bg-sky-500/10 px-3 py-1 text-[11px] font-semibold text-sky-700 dark:text-sky-300">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
              <span>L3 Info / Info-Math · F.S.T. Nantes · ASD 3 — Feuilles 1 à 10</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.12]">
              Complexité, Arbres, AVL, Graphes, Huffman &amp; Prog. Dynamique
            </h1>

            <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Tout le programme ASD 3 : tri par dénombrement, ABR (coupure, successeur), AVL &amp; rotations en
              O(1), graphes/DAG &amp; Havel-Hakimi, codage de Huffman canonique et programmation dynamique (PLSSC).
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                onClick={() => onNavigate('par-coeur')}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-sky-700 transition cursor-pointer"
              >
                <Brain className="h-4 w-4" />
                Par Cœur : {parCoeurCount} Formules &amp; Complexités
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
                <BookMarked className="h-4 w-4 text-sky-500" />
                Mémo ASD 3
              </button>
            </div>
          </div>

          {/* Crisp Stat Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-zinc-200/75 dark:border-zinc-800/80">
            {[
              { value: `${ASD3_MODULES.length}`, label: 'Chapitres F1–F10' },
              { value: `${parCoeurCount}`, label: 'Formules & Θ/O/Ω Par Cœur' },
              { value: `${ASD3_WORKED_EXERCISES.length}`, label: 'Exos officiels corrigés' },
              { value: `${ASD3_FLASHCARDS.length} / ${ASD3_QUIZ_QUESTIONS.length}`, label: 'Flashcards & QCM' },
            ].map((s) => (
              <div key={s.label} className="space-y-0.5">
                <p className="font-mono text-lg font-bold text-zinc-950 dark:text-white">{s.value}</p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* L'Essentiel 80/20 pour l'examen ASD 3 */}
      <section className="studio-card rounded-2xl p-5 sm:p-6 border-sky-500/25 space-y-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-sky-500/12 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-sky-700 dark:text-sky-300">
            L’Essentiel 80 / 20 · Priorité Examen
          </span>
          <h2 className="mt-1 text-base sm:text-lg font-bold text-zinc-950 dark:text-white">
            Les 5 réflexes qui font la différence en ASD 3
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Les 5 patrons d’algorithmes qui retombent quasiment à chaque sujet d’examen.
          </p>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {[
            {
              num: '1',
              title: '1 passe suffixe Θ(n)',
              desc: 'Ne jamais rappeler Hauteur() dans une récursion (O(n²)) : remonter h = 1 + max(hG, hD) avec h(VIDE) = −1.',
              action: () => onOpenModuleFiche('a1'),
              cta: 'Chap. 1',
            },
            {
              num: '2',
              title: 'ABR & Bornes globales',
              desc: 'Invariant max(SAG) ≤ r < min(SAD) : tester par intervalle ]min, max], supprimer 2 fils par max(SAG).',
              action: () => onOpenModuleFiche('a2'),
              cta: 'Chap. 2',
            },
            {
              num: '3',
              title: '4 Rotations AVL O(1)',
              desc: 'bal = h(D)−h(G). Mêmes signes = simple (ROTG/ROTD) ; opposés = double (DROTG/DROTD). Maj fils AVANT racine !',
              action: () => onOpenModuleFiche('a3'),
              cta: 'Chap. 3',
            },
            {
              num: '4',
              title: 'Graphes, BFS & DAG',
              desc: 'd⁻(v) : Θ(n) matrice vs Θ(n+m) listes. BFS = marquer à l’enfilement. DAG : s.noir (inclus) ≠ s.VoitRouge (exclu).',
              action: () => onOpenModuleFiche('a4'),
              cta: 'Chap. 4',
            },
            {
              num: '5',
              title: 'Huffman & PLSSC',
              desc: 'Huffman : coût = somme des nœuds internes, O(n log n). PLSSC : L[i] de droite à gauche (O(n²)), répondre max(L).',
              action: () => onOpenModuleFiche('a6'),
              cta: 'Chap. 5–6',
            },
          ].map((item) => (
            <button
              key={item.num}
              onClick={item.action}
              className="flex flex-col justify-between rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/75 dark:bg-zinc-950/50 p-3.5 text-left hover:border-sky-400 transition cursor-pointer"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-md bg-sky-600 font-mono text-[10px] font-bold text-white">
                    {item.num}
                  </span>
                  <h3 className="text-xs font-bold text-zinc-950 dark:text-white">{item.title}</h3>
                </div>
                <p className="text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400">{item.desc}</p>
              </div>
              <span className="mt-2 font-mono text-[10px] font-bold text-sky-600 dark:text-sky-400">
                Voir {item.cta} →
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Par Coeur Formules Spotlight */}
      <button
        onClick={() => onNavigate('par-coeur')}
        className="studio-card studio-card-hover flex w-full flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl p-5 sm:p-6 text-left border-sky-500/30 cursor-pointer"
      >
        <div className="flex items-start sm:items-center gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/12 text-sky-600 dark:text-sky-400 border border-sky-500/25">
            <Brain className="h-5 w-5" />
          </div>
          <div>
            <span className="rounded-md bg-sky-500/12 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-sky-700 dark:text-sky-300">
              Nouveau · Drill Intensif Formules ASD 3
            </span>
            <h2 className="mt-1 text-base font-bold text-zinc-950 dark:text-white">
              Mémoriser les {parCoeurCount} Formules, Rotations AVL &amp; Complexités par cœur
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Hauteur VIDE = −1, S(h) = S(h−1)+S(h−2)+1, 4 rotations, Σ d(v) = 2m, Huffman canonique, PLSSC L[i], complexités… en QCM Éclair, Feuille Blanche &amp; Récap à trous !
            </p>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white">
          S’entraîner <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </button>

      {/* 6 Modules */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
              Fiches de cours par chapitre (Feuilles 1 à 10)
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Pseudo-code complet, schémas SVG, preuves de complexité et pièges d’examen.
            </p>
          </div>
          <button
            onClick={() => onNavigate('exercices')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            Voir les {ASD3_WORKED_EXERCISES.length} exercices corrigés (F1–F10) →
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {ASD3_MODULES.map((mod) => {
            const colors = ASD3_MODULE_COLORS[mod.id];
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

      {/* 6 Modes */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
            S’entraîner &amp; Mémoriser (ASD 3)
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            6 formats complémentaires pour maîtriser les complexités, ABR/AVL, graphes, Huffman et la PLSSC.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Layers,
              title: `Flashcards (${ASD3_FLASHCARDS.length})`,
              desc: 'Complexités, ABR, 4 rotations AVL, DAG, Havel-Hakimi, Huffman & PLSSC.',
              accent: 'text-sky-600 dark:text-sky-400 bg-sky-500/10',
              onClick: () => onNavigate('flashcards'),
            },
            {
              icon: ListChecks,
              title: `QCM Ciblé (${ASD3_QUIZ_QUESTIONS.length})`,
              desc: 'Questions F1–F10 filtrables par chapitre avec justifications.',
              accent: 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/10',
              onClick: () => onStartQuizMode('qcm', 'all'),
            },
            {
              icon: Zap,
              title: 'Générateur Infini ASD 3',
              desc: 'Dichotomie, R-quadtree, rotations AVL, Havel-Hakimi, Huffman et PLSSC.',
              accent: 'text-blue-600 dark:text-blue-400 bg-blue-500/10',
              onClick: () => onStartQuizMode('procedural', 'all'),
            },
            {
              icon: Flame,
              title: `Sprint Vrai / Faux (${ASD3_TRUE_FALSE_ITEMS.length})`,
              desc: 'Symétrique croissant ≠ ABR, hachage Min/Max, 3,3,1,1, Fibonacci-Huffman…',
              accent: 'text-rose-600 dark:text-rose-400 bg-rose-500/10',
              onClick: () => onStartQuizMode('speed-tf'),
            },
            {
              icon: Link2,
              title: 'Association Éclair (6 decks)',
              desc: 'Complexités, arbres, 4 rotations AVL, graphes/DAG, Huffman et PLSSC.',
              accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10',
              onClick: () => onStartQuizMode('match'),
            },
            {
              icon: Network,
              title: `Atelier Pratique (${ASD3_WORKSHOP_CHALLENGES.length} défis)`,
              desc: 'Coupure(66), AVL F10, DROTG O(1), Havel-Hakimi, Huffman & PLSSC.',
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
          className="group flex w-full flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-950 dark:bg-zinc-900 p-5 text-left text-white shadow-sm hover:border-sky-500/60 transition cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/20 text-sky-400 border border-sky-500/30">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold">Examen Blanc ASD 3 Chronométré · 20 Q / 20 min</h3>
              <p className="text-xs text-zinc-400">
                20 questions couvrant les Feuilles 1 à 10, note sur 20 et bilan par chapitre.
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-zinc-950 group-hover:bg-sky-50 transition">
            Lancer l’examen <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </section>
    </div>
  );
};
