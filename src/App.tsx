import React, { useEffect, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  Boxes,
  Brain,
  Calculator,
  ChevronRight,
  ClipboardCheck,
  Code2,
  Database,
  Gamepad2,
  Home,
  Layers,
  Menu,
  Moon,
  Network,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {
  Asd3ModuleId,
  Asd3QuizMode,
  Bd3ModuleId,
  Bd3QuizMode,
  GlModuleId,
  GlQuizMode,
  NavSection,
  PfModuleId,
  PfQuizMode,
  SubjectId,
} from './types';
import { useTheme } from './hooks/useTheme';
import { MiniCalculator } from './components/MiniCalculator';
import { ParCoeurView } from './components/ParCoeurView';
import { PAR_COEUR_ITEMS } from './data/parCoeurData';

import { Bd3HomeView } from './components/bd3/Bd3HomeView';
import { Bd3SheetsView } from './components/bd3/Bd3SheetsView';
import { Bd3ExercisesView } from './components/bd3/Bd3ExercisesView';
import { Bd3FlashcardsView } from './components/bd3/Bd3FlashcardsView';
import { Bd3QuizSuiteView } from './components/bd3/Bd3QuizSuiteView';
import { Bd3MemoDrawer } from './components/bd3/Bd3MemoDrawer';
import { BD3_WORKED_EXERCISES } from './data/bd3/workedExercises';
import { BD3_FLASHCARDS } from './data/bd3/flashcards';

import { PfHomeView } from './components/pf/PfHomeView';
import { PfSheetsView } from './components/pf/PfSheetsView';
import { PfExercisesView } from './components/pf/PfExercisesView';
import { PfFlashcardsView } from './components/pf/PfFlashcardsView';
import { PfQuizSuiteView } from './components/pf/PfQuizSuiteView';
import { PfMemoDrawer } from './components/pf/PfMemoDrawer';
import { PF_WORKED_EXERCISES } from './data/pf/workedExercises';
import { PF_FLASHCARDS } from './data/pf/flashcards';

import { Asd3HomeView } from './components/asd3/Asd3HomeView';
import { Asd3SheetsView } from './components/asd3/Asd3SheetsView';
import { Asd3ExercisesView } from './components/asd3/Asd3ExercisesView';
import { Asd3FlashcardsView } from './components/asd3/Asd3FlashcardsView';
import { Asd3QuizSuiteView } from './components/asd3/Asd3QuizSuiteView';
import { Asd3MemoDrawer } from './components/asd3/Asd3MemoDrawer';
import { ASD3_WORKED_EXERCISES } from './data/asd3/workedExercises';
import { ASD3_FLASHCARDS } from './data/asd3/flashcards';

import { GlHomeView } from './components/gl/GlHomeView';
import { GlSheetsView } from './components/gl/GlSheetsView';
import { GlExercisesView } from './components/gl/GlExercisesView';
import { GlFlashcardsView } from './components/gl/GlFlashcardsView';
import { GlQuizSuiteView } from './components/gl/GlQuizSuiteView';
import { GlMemoDrawer } from './components/gl/GlMemoDrawer';
import { GL_WORKED_EXERCISES } from './data/gl/workedExercises';
import { GL_FLASHCARDS } from './data/gl/flashcards';

type NavEntry = {
  id: NavSection;
  label: string;
  sub: string;
  badge?: string;
  icon: React.ComponentType<{ className?: string }>;
};

const countParCoeur = (s: SubjectId) => PAR_COEUR_ITEMS.filter((i) => i.subject === s).length;

const NAV_BY_SUBJECT: Record<SubjectId, NavEntry[]> = {
  bd3: [
    { id: 'home', label: 'Accueil', sub: 'Cours 1–4 & TD 1–6', icon: Home },
    { id: 'fiches', label: 'Fiches de cours', sub: '6 chapitres + B+ / 2PL', icon: BookOpen },
    { id: 'exercices', label: 'Exercices corrigés', sub: `${BD3_WORKED_EXERCISES.length} exos + Annale 2020`, icon: ClipboardCheck },
    { id: 'par-coeur', label: 'Par Cœur · Formules', sub: `${countParCoeur('bd3')} règles SGBD & B+`, badge: 'Drill', icon: Brain },
    { id: 'flashcards', label: 'Flashcards', sub: `${BD3_FLASHCARDS.length} cartes recto/verso`, icon: Layers },
    { id: 'quiz', label: 'Quiz & Jeux', sub: 'QCM rapides + Atelier BD 3', icon: Gamepad2 },
  ],
  pf: [
    { id: 'home', label: 'Accueil', sub: 'Programme TD 1–4 OCaml', icon: Home },
    { id: 'fiches', label: 'Fiches de cours', sub: '4 chapitres + Traces', icon: BookOpen },
    { id: 'exercices', label: 'Exercices corrigés', sub: `${PF_WORKED_EXERCISES.length} exos + Ex. 2018/22`, icon: ClipboardCheck },
    { id: 'par-coeur', label: 'Par Cœur · Types', sub: `${countParCoeur('pf')} signatures & pièges`, badge: 'Drill', icon: Brain },
    { id: 'flashcards', label: 'Flashcards', sub: `${PF_FLASHCARDS.length} cartes recto/verso`, icon: Layers },
    { id: 'quiz', label: 'Quiz & Jeux', sub: 'QCM rapides + Atelier OCaml', icon: Gamepad2 },
  ],
  asd3: [
    { id: 'home', label: 'Accueil', sub: 'Feuilles 1–10 · Algo & SD', icon: Home },
    { id: 'fiches', label: 'Fiches de cours', sub: '6 chapitres + AVL/Huffman', icon: BookOpen },
    { id: 'exercices', label: 'Exercices corrigés', sub: `${ASD3_WORKED_EXERCISES.length} exos officiels F1–F10`, icon: ClipboardCheck },
    { id: 'par-coeur', label: 'Par Cœur · Formules', sub: `${countParCoeur('asd3')} formules & Θ/O/Ω`, badge: '★', icon: Brain },
    { id: 'flashcards', label: 'Flashcards', sub: `${ASD3_FLASHCARDS.length} cartes recto/verso`, icon: Layers },
    { id: 'quiz', label: 'Quiz & Jeux', sub: 'QCM rapides + Atelier ASD 3', icon: Gamepad2 },
  ],
  gl: [
    { id: 'home', label: 'Accueil', sub: 'Patrons GoF, Tests & Évol.', icon: Home },
    { id: 'fiches', label: 'Fiches de cours', sub: '7 chapitres + Schémas UML', icon: BookOpen },
    { id: 'exercices', label: 'Exercices corrigés', sub: `${GL_WORKED_EXERCISES.length} exos TD (§3.2–3.6)`, icon: ClipboardCheck },
    { id: 'par-coeur', label: 'Spécial Patrons & Par Cœur', sub: '44 Q + 18 Duels + Drills', badge: '★', icon: Sparkles },
    { id: 'flashcards', label: 'Flashcards', sub: `${GL_FLASHCARDS.length} cartes recto/verso`, icon: Layers },
    { id: 'quiz', label: 'Quiz & Jeux', sub: 'QCM rapides + Arène Patrons', icon: Gamepad2 },
  ],
};

const SUBJECT_META: Record<
  SubjectId,
  {
    short: string;
    title: string;
    code: string;
    glyph: string;
    dot: string;
    bgClass: string;
    badgeBg: string;
    activeIndicator: string;
    accentPill: string;
    pageTitle: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  bd3: {
    short: 'BD 3',
    title: 'Bases de Données 3',
    code: 'XLG5IU280 · L3',
    glyph: '⋈',
    dot: 'bg-violet-500',
    bgClass: 'bg-db-grid',
    badgeBg: 'bg-violet-600',
    activeIndicator: 'bg-violet-500',
    accentPill: 'bg-violet-500/12 text-violet-700 dark:text-violet-300 border-violet-500/25',
    pageTitle: 'BD 3 L3 · XLG5IU280 — Révisions Nantes Université',
    icon: Database,
  },
  pf: {
    short: 'OCaml',
    title: 'Prog. Fonctionnelle',
    code: 'XLG5IU150 · L3',
    glyph: '↦',
    dot: 'bg-orange-500',
    bgClass: 'bg-ocaml-grid',
    badgeBg: 'bg-orange-600',
    activeIndicator: 'bg-orange-500',
    accentPill: 'bg-orange-500/12 text-orange-700 dark:text-orange-300 border-orange-500/25',
    pageTitle: 'Prog. Fonctionnelle OCaml L3 · XLG5IU150 — Révisions Nantes Université',
    icon: Code2,
  },
  asd3: {
    short: 'ASD 3',
    title: 'Algo & Struct. Données',
    code: 'F.S.T. Nantes · L3',
    glyph: 'Θ',
    dot: 'bg-sky-500',
    bgClass: 'bg-algo-grid',
    badgeBg: 'bg-sky-600',
    activeIndicator: 'bg-sky-500',
    accentPill: 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/25',
    pageTitle: 'ASD 3 L3 · Algorithmique & Structures de Données — Révisions Nantes Université',
    icon: Network,
  },
  gl: {
    short: 'CEL',
    title: 'CEL · Design Patterns',
    code: 'LS2N · Construction & Évol.',
    glyph: '◇',
    dot: 'bg-rose-500',
    bgClass: 'bg-design-grid',
    badgeBg: 'bg-rose-600',
    activeIndicator: 'bg-rose-500',
    accentPill: 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/25',
    pageTitle: 'CEL L3 · Design Patterns GoF, Tests & Évolution — Révisions Nantes Université',
    icon: Boxes,
  },
};

const SUBJECT_ORDER: SubjectId[] = ['bd3', 'pf', 'asd3', 'gl'];

function getInitialSubject(): SubjectId {
  if (typeof window !== 'undefined') {
    const h = window.location.hash.toLowerCase();
    if (h.includes('gl') || h.includes('cel') || h.includes('patron')) return 'gl';
    if (h.includes('asd3') || h.includes('algo')) return 'asd3';
    if (h.includes('pf') || h.includes('ocaml')) return 'pf';
    if (h.includes('bd3') || h.includes('bdd')) return 'bd3';
  }
  return 'bd3';
}

export function App() {
  const { darkMode, toggleDarkMode } = useTheme();
  const [subject, setSubject] = useState<SubjectId>(getInitialSubject);
  const [section, setSection] = useState<NavSection>('home');

  // BD3 state
  const [selectedBd3Module, setSelectedBd3Module] = useState<Bd3ModuleId>('b1');
  const [bd3QuizMode, setBd3QuizMode] = useState<Bd3QuizMode>('hub');
  const [bd3QuizFilter, setBd3QuizFilter] = useState<Bd3ModuleId | 'all'>('all');

  // PF (OCaml) state
  const [selectedPfModule, setSelectedPfModule] = useState<PfModuleId>('p1');
  const [pfQuizMode, setPfQuizMode] = useState<PfQuizMode>('hub');
  const [pfQuizFilter, setPfQuizFilter] = useState<PfModuleId | 'all'>('all');

  // ASD3 state
  const [selectedAsd3Module, setSelectedAsd3Module] = useState<Asd3ModuleId>('a1');
  const [asd3QuizMode, setAsd3QuizMode] = useState<Asd3QuizMode>('hub');
  const [asd3QuizFilter, setAsd3QuizFilter] = useState<Asd3ModuleId | 'all'>('all');

  // CEL (GL) state
  const [selectedGlModule, setSelectedGlModule] = useState<GlModuleId>('g1');
  const [glQuizMode, setGlQuizMode] = useState<GlQuizMode>('hub');
  const [glQuizFilter, setGlQuizFilter] = useState<GlModuleId | 'all'>('all');

  // Drawers & overlays
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bd3MemoOpen, setBd3MemoOpen] = useState(false);
  const [pfMemoOpen, setPfMemoOpen] = useState(false);
  const [asd3MemoOpen, setAsd3MemoOpen] = useState(false);
  const [glMemoOpen, setGlMemoOpen] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);

  const meta = SUBJECT_META[subject];
  const navItems = NAV_BY_SUBJECT[subject];
  const activeNavEntry = navItems.find((n) => n.id === section) || navItems[0];
  const showCalc = subject === 'bd3' || subject === 'asd3';

  useEffect(() => {
    document.title = meta.pageTitle;
  }, [meta.pageTitle]);

  const openActiveMemo = () => {
    if (subject === 'bd3') setBd3MemoOpen(true);
    else if (subject === 'pf') setPfMemoOpen(true);
    else if (subject === 'asd3') setAsd3MemoOpen(true);
    else if (subject === 'gl') setGlMemoOpen(true);
  };

  const activeMemoLabel = `Mémo ${meta.short}`;

  const switchSubject = (next: SubjectId) => {
    if (next === subject) {
      setMobileMenuOpen(false);
      return;
    }
    setSubject(next);
    setSection('home');
    setBd3QuizMode('hub');
    setPfQuizMode('hub');
    setAsd3QuizMode('hub');
    setGlQuizMode('hub');
    setBd3MemoOpen(false);
    setPfMemoOpen(false);
    setAsd3MemoOpen(false);
    setGlMemoOpen(false);
    setMobileMenuOpen(false);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${next === 'gl' ? 'cel' : next}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigate = (next: NavSection) => {
    setSection(next);
    if (next === 'quiz') {
      setBd3QuizMode('hub');
      setPfQuizMode('hub');
      setAsd3QuizMode('hub');
      setGlQuizMode('hub');
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen flex flex-col lg:flex-row transition-colors duration-300 ${meta.bgClass}`}>
      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white/90 dark:bg-[#0e0e11]/90 backdrop-blur-xl px-4 py-2.5 lg:hidden">
        <button onClick={() => navigate('home')} className="flex items-center gap-2.5 text-left cursor-pointer">
          <div className={`flex h-8 w-8 items-center justify-center rounded-lg text-white font-mono text-xs font-bold shadow-xs ${meta.badgeBg}`}>
            {meta.glyph}
          </div>
          <div>
            <p className="font-display text-sm font-bold text-zinc-950 dark:text-white leading-none">{meta.title}</p>
            <p className="font-mono text-[10px] text-zinc-500 mt-0.5">{meta.code}</p>
          </div>
        </button>

        <div className="flex items-center gap-1.5">
          {showCalc && (
            <button
              onClick={() => setCalcOpen((v) => !v)}
              className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-2 text-zinc-600 dark:text-zinc-300 cursor-pointer"
              title="Mini Calculatrice"
            >
              <Calculator className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={openActiveMemo}
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer"
          >
            <BookMarked className="h-3.5 w-3.5" />
            <span>Mémo</span>
          </button>
          <button
            onClick={toggleDarkMode}
            className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-2 text-zinc-600 dark:text-zinc-300 cursor-pointer"
            aria-label="Changer de thème"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-2 text-zinc-700 dark:text-zinc-200 cursor-pointer"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-[53px] z-20 border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#0e0e11]/95 backdrop-blur-xl p-4 shadow-2xl lg:hidden space-y-4">
          <div className="space-y-1.5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
              Choisir une UE (L3 Nantes)
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {SUBJECT_ORDER.map((id) => {
                const sm = SUBJECT_META[id];
                const active = subject === id;
                return (
                  <button
                    key={id}
                    onClick={() => switchSubject(id)}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-950'
                        : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-full ${sm.dot}`} />
                    <span>{sm.short}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <nav className="grid gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-left transition cursor-pointer ${
                    active
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/70'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold">{item.label}</p>
                      <p className={`text-[10px] ${active ? 'opacity-70' : 'text-zinc-400'}`}>{item.sub}</p>
                    </div>
                  </div>
                  {item.badge && (
                    <span className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold ${active ? 'bg-white/20 dark:bg-zinc-900/15' : meta.accentPill}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      )}

      {/* Desktop Studio Sidebar */}
      <aside className="hidden lg:flex lg:w-[272px] lg:shrink-0 lg:flex-col lg:justify-between border-r border-zinc-200/80 dark:border-zinc-800/80 bg-white/85 dark:bg-[#0d0d10]/90 backdrop-blur-xl sticky top-0 h-screen p-4 overflow-y-auto">
        <div className="space-y-5">
          {/* App Brand + 4 UE Switcher */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                L3 Info · Nantes
              </span>
              <span className="rounded-md bg-zinc-100 dark:bg-zinc-800/90 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-500 dark:text-zinc-400">
                4 UE
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {SUBJECT_ORDER.map((id) => {
                const sm = SUBJECT_META[id];
                const active = subject === id;
                return (
                  <button
                    key={id}
                    onClick={() => switchSubject(id)}
                    className={`group flex items-center gap-2 rounded-xl border px-2.5 py-2 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950 shadow-xs'
                        : 'border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/70 dark:bg-zinc-900/60 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-950 dark:hover:text-white'
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-full shrink-0 ${sm.dot}`} />
                    <span className="truncate">{sm.short}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="h-px bg-zinc-200/75 dark:bg-zinc-800/80" />

          {/* Active Subject Header */}
          <button
            onClick={() => navigate('home')}
            className="flex items-center gap-3 text-left w-full rounded-xl p-1.5 -mx-1.5 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/50 transition cursor-pointer"
          >
            <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white font-mono text-sm font-bold shadow-xs ${meta.badgeBg}`}>
              {meta.glyph}
            </div>
            <div className="min-w-0">
              <p className="font-display text-sm font-bold text-zinc-950 dark:text-white leading-tight truncate">
                {meta.title}
              </p>
              <p className="font-mono text-[10px] text-zinc-500 truncate mt-0.5">{meta.code}</p>
            </div>
          </button>

          {/* Navigation */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`relative flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition cursor-pointer ${
                    active
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100/90 dark:hover:bg-zinc-800/70 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <span className={`absolute left-0 top-2 bottom-2 w-1 rounded-r-full ${meta.activeIndicator}`} />
                  )}
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className="h-4 w-4 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold truncate">{item.label}</p>
                      <p className={`text-[10px] truncate ${active ? 'opacity-70' : 'text-zinc-400 dark:text-zinc-500'}`}>
                        {item.sub}
                      </p>
                    </div>
                  </div>
                  {item.badge && (
                    <span
                      className={`shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        active
                          ? 'border-white/20 bg-white/15 text-white dark:border-zinc-900/20 dark:bg-zinc-900/10 dark:text-zinc-950'
                          : meta.accentPill
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Subject Tools + Dark Mode */}
        <div className="border-t border-zinc-200/75 dark:border-zinc-800/80 pt-3.5 mt-4 space-y-1.5">
          <button
            onClick={openActiveMemo}
            className="flex w-full items-center justify-between rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/70 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 transition cursor-pointer"
          >
            <span>{activeMemoLabel}</span>
            <BookMarked className="h-3.5 w-3.5 text-zinc-400" />
          </button>

          {showCalc && (
            <button
              onClick={() => setCalcOpen((v) => !v)}
              className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                calcOpen
                  ? 'border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-950'
                  : 'border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/70 text-zinc-700 dark:text-zinc-200 hover:border-zinc-400'
              }`}
            >
              <span>Mini Calculatrice</span>
              <Calculator className="h-3.5 w-3.5 opacity-75" />
            </button>
          )}

          <button
            onClick={toggleDarkMode}
            className="flex w-full items-center justify-between rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:border-zinc-400 transition cursor-pointer"
          >
            <span>{darkMode ? 'Mode Sombre' : 'Mode Clair'}</span>
            {darkMode ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className="h-3.5 w-3.5 text-zinc-500" />}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Desktop Subtle Top Contextual Bar */}
        <div className="hidden lg:flex sticky top-0 z-20 h-14 items-center justify-between border-b border-zinc-200/70 dark:border-zinc-800/75 bg-white/75 dark:bg-[#09090b]/75 backdrop-blur-xl px-8">
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className={`h-2 w-2 rounded-full ${meta.dot}`} />
            <button
              onClick={() => navigate('home')}
              className="font-semibold text-zinc-700 dark:text-zinc-200 hover:underline cursor-pointer"
            >
              {meta.title}
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
            <span className="font-medium text-zinc-950 dark:text-white">{activeNavEntry.label}</span>
          </div>

          <div className="flex items-center gap-2">
            {section !== 'par-coeur' && (
              <button
                onClick={() => navigate('par-coeur')}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${meta.accentPill} hover:opacity-85`}
              >
                {subject === 'gl' ? <Sparkles className="h-3.5 w-3.5" /> : <Brain className="h-3.5 w-3.5" />}
                {subject === 'gl' ? 'Spécial Design Patterns' : 'Par Cœur · Formules'}
              </button>
            )}
            <button
              onClick={openActiveMemo}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 transition cursor-pointer"
            >
              <BookMarked className="h-3.5 w-3.5 text-zinc-400" />
              {activeMemoLabel}
            </button>
          </div>
        </div>

        <main className="flex-1 min-w-0 px-4 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto max-w-5xl">
            {/* Quick Horizontal Subject Bar on Mobile */}
            <div className="mb-5 flex gap-1.5 overflow-x-auto pb-1 lg:hidden">
              {SUBJECT_ORDER.map((id) => {
                const sm = SUBJECT_META[id];
                const active = subject === id;
                return (
                  <button
                    key={id}
                    onClick={() => switchSubject(id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-950'
                        : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300'
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-full ${sm.dot}`} />
                    {sm.short}
                  </button>
                );
              })}
            </div>

            {/* UNIVERSAL PAR COEUR SECTION (all 4 subjects) */}
            {section === 'par-coeur' && (
              <ParCoeurView subject={subject} onOpenMemo={openActiveMemo} />
            )}

            {/* BD3 VIEWS */}
            {subject === 'bd3' && section !== 'par-coeur' && (
              <>
                {section === 'home' && (
                  <Bd3HomeView
                    onNavigate={navigate}
                    onOpenModuleFiche={(id) => {
                      setSelectedBd3Module(id);
                      setSection('fiches');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onStartQuizMode={(mode, filter = 'all') => {
                      setBd3QuizFilter(filter);
                      setBd3QuizMode(mode);
                      setSection('quiz');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onOpenMemo={() => setBd3MemoOpen(true)}
                  />
                )}
                {section === 'fiches' && (
                  <Bd3SheetsView
                    selectedModule={selectedBd3Module}
                    onSelectModule={setSelectedBd3Module}
                    onStartModuleQuiz={(id) => {
                      setBd3QuizFilter(id);
                      setBd3QuizMode('qcm');
                      setSection('quiz');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onOpenMemo={() => setBd3MemoOpen(true)}
                    onToggleCalc={() => setCalcOpen((v) => !v)}
                  />
                )}
                {section === 'exercices' && (
                  <Bd3ExercisesView
                    onOpenModuleFiche={(id) => {
                      setSelectedBd3Module(id);
                      setSection('fiches');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onOpenMemo={() => setBd3MemoOpen(true)}
                    onToggleCalc={() => setCalcOpen((v) => !v)}
                  />
                )}
                {section === 'flashcards' && (
                  <Bd3FlashcardsView onOpenMemo={() => setBd3MemoOpen(true)} />
                )}
                {section === 'quiz' && (
                  <Bd3QuizSuiteView
                    mode={bd3QuizMode}
                    initialModuleFilter={bd3QuizFilter}
                    onChangeMode={setBd3QuizMode}
                    onOpenMemo={() => setBd3MemoOpen(true)}
                    onToggleCalc={() => setCalcOpen((v) => !v)}
                  />
                )}
              </>
            )}

            {/* PF (OCaml) VIEWS */}
            {subject === 'pf' && section !== 'par-coeur' && (
              <>
                {section === 'home' && (
                  <PfHomeView
                    onNavigate={navigate}
                    onOpenModuleFiche={(id) => {
                      setSelectedPfModule(id);
                      setSection('fiches');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onStartQuizMode={(mode, filter = 'all') => {
                      setPfQuizFilter(filter);
                      setPfQuizMode(mode);
                      setSection('quiz');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onOpenMemo={() => setPfMemoOpen(true)}
                  />
                )}
                {section === 'fiches' && (
                  <PfSheetsView
                    selectedModule={selectedPfModule}
                    onSelectModule={setSelectedPfModule}
                    onStartModuleQuiz={(id) => {
                      setPfQuizFilter(id);
                      setPfQuizMode('qcm');
                      setSection('quiz');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onOpenMemo={() => setPfMemoOpen(true)}
                  />
                )}
                {section === 'exercices' && (
                  <PfExercisesView
                    onOpenModuleFiche={(id) => {
                      setSelectedPfModule(id);
                      setSection('fiches');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onOpenMemo={() => setPfMemoOpen(true)}
                  />
                )}
                {section === 'flashcards' && (
                  <PfFlashcardsView onOpenMemo={() => setPfMemoOpen(true)} />
                )}
                {section === 'quiz' && (
                  <PfQuizSuiteView
                    mode={pfQuizMode}
                    initialModuleFilter={pfQuizFilter}
                    onChangeMode={setPfQuizMode}
                    onOpenMemo={() => setPfMemoOpen(true)}
                  />
                )}
              </>
            )}

            {/* ASD3 VIEWS */}
            {subject === 'asd3' && section !== 'par-coeur' && (
              <>
                {section === 'home' && (
                  <Asd3HomeView
                    onNavigate={navigate}
                    onOpenModuleFiche={(id) => {
                      setSelectedAsd3Module(id);
                      setSection('fiches');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onStartQuizMode={(mode, filter = 'all') => {
                      setAsd3QuizFilter(filter);
                      setAsd3QuizMode(mode);
                      setSection('quiz');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onOpenMemo={() => setAsd3MemoOpen(true)}
                  />
                )}
                {section === 'fiches' && (
                  <Asd3SheetsView
                    selectedModule={selectedAsd3Module}
                    onSelectModule={setSelectedAsd3Module}
                    onStartModuleQuiz={(id) => {
                      setAsd3QuizFilter(id);
                      setAsd3QuizMode('qcm');
                      setSection('quiz');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onOpenMemo={() => setAsd3MemoOpen(true)}
                    onToggleCalc={() => setCalcOpen((v) => !v)}
                  />
                )}
                {section === 'exercices' && (
                  <Asd3ExercisesView
                    onOpenModuleFiche={(id) => {
                      setSelectedAsd3Module(id);
                      setSection('fiches');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onOpenMemo={() => setAsd3MemoOpen(true)}
                    onToggleCalc={() => setCalcOpen((v) => !v)}
                  />
                )}
                {section === 'flashcards' && (
                  <Asd3FlashcardsView onOpenMemo={() => setAsd3MemoOpen(true)} />
                )}
                {section === 'quiz' && (
                  <Asd3QuizSuiteView
                    mode={asd3QuizMode}
                    initialModuleFilter={asd3QuizFilter}
                    onChangeMode={setAsd3QuizMode}
                    onOpenMemo={() => setAsd3MemoOpen(true)}
                    onToggleCalc={() => setCalcOpen((v) => !v)}
                  />
                )}
              </>
            )}

            {/* CEL (GL) VIEWS */}
            {subject === 'gl' && section !== 'par-coeur' && (
              <>
                {section === 'home' && (
                  <GlHomeView
                    onNavigate={navigate}
                    onOpenModuleFiche={(id) => {
                      setSelectedGlModule(id);
                      setSection('fiches');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onStartQuizMode={(mode, filter = 'all') => {
                      setGlQuizFilter(filter);
                      setGlQuizMode(mode);
                      setSection('quiz');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onOpenMemo={() => setGlMemoOpen(true)}
                  />
                )}
                {section === 'fiches' && (
                  <GlSheetsView
                    selectedModule={selectedGlModule}
                    onSelectModule={setSelectedGlModule}
                    onStartModuleQuiz={(id) => {
                      setGlQuizFilter(id);
                      setGlQuizMode('qcm');
                      setSection('quiz');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onOpenMemo={() => setGlMemoOpen(true)}
                  />
                )}
                {section === 'exercices' && (
                  <GlExercisesView
                    onOpenModuleFiche={(id) => {
                      setSelectedGlModule(id);
                      setSection('fiches');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    onOpenMemo={() => setGlMemoOpen(true)}
                  />
                )}
                {section === 'flashcards' && (
                  <GlFlashcardsView onOpenMemo={() => setGlMemoOpen(true)} />
                )}
                {section === 'quiz' && (
                  <GlQuizSuiteView
                    mode={glQuizMode}
                    initialModuleFilter={glQuizFilter}
                    onChangeMode={setGlQuizMode}
                    onOpenMemo={() => setGlMemoOpen(true)}
                  />
                )}
              </>
            )}
          </div>
        </main>
      </div>

      <Bd3MemoDrawer open={bd3MemoOpen} onClose={() => setBd3MemoOpen(false)} />
      <PfMemoDrawer open={pfMemoOpen} onClose={() => setPfMemoOpen(false)} />
      <Asd3MemoDrawer open={asd3MemoOpen} onClose={() => setAsd3MemoOpen(false)} />
      <GlMemoDrawer open={glMemoOpen} onClose={() => setGlMemoOpen(false)} />
      <MiniCalculator open={calcOpen && showCalc} onClose={() => setCalcOpen(false)} />
    </div>
  );
}

export default App;
