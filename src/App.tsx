import React, { useEffect, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  Boxes,
  Calculator,
  ClipboardCheck,
  Code2,
  Cpu,
  Database,
  FileText,
  Gamepad2,
  Home,
  Layers,
  Menu,
  Moon,
  Network,
  Sigma,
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
  ModuleId,
  NavSection,
  PfModuleId,
  PfQuizMode,
  QuizMode,
  SubjectId,
  TlpModuleId,
  TlpQuizMode,
} from './types';
import { useTheme } from './hooks/useTheme';
import { HomeView } from './components/HomeView';
import { StudySheetsView } from './components/StudySheetsView';
import { ExercisesView } from './components/ExercisesView';
import { FlashcardsView } from './components/FlashcardsView';
import { QuizSuiteView } from './components/QuizSuiteView';
import { RiscvFormulaDrawer } from './components/RiscvFormulaDrawer';
import { MiniCalculator } from './components/MiniCalculator';

import { TlpHomeView } from './components/tlp/TlpHomeView';
import { TlpSheetsView } from './components/tlp/TlpSheetsView';
import { TlpExercisesView } from './components/tlp/TlpExercisesView';
import { TlpFlashcardsView } from './components/tlp/TlpFlashcardsView';
import { TlpQuizSuiteView } from './components/tlp/TlpQuizSuiteView';
import { TlpMemoDrawer } from './components/tlp/TlpMemoDrawer';
import { TLP_WORKED_EXERCISES } from './data/tlp/workedExercises';
import { TLP_FLASHCARDS } from './data/tlp/flashcards';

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
  icon: React.ComponentType<{ className?: string }>;
};

const NAV_BY_SUBJECT: Record<SubjectId, NavEntry[]> = {
  archi: [
    { id: 'home', label: 'Accueil', sub: 'Sommaire & Accès rapide', icon: Home },
    { id: 'fiches', label: 'Fiches de cours', sub: 'M1–M7 détaillées + Exos', icon: BookOpen },
    { id: 'exercices', label: 'Exercices corrigés', sub: '32 exos TD 1–7 + Annale', icon: ClipboardCheck },
    { id: 'flashcards', label: 'Flashcards', sub: '64 cartes recto/verso', icon: Layers },
    { id: 'quiz', label: 'Quiz & Jeux', sub: '6 modes + Examen blanc', icon: Gamepad2 },
  ],
  tlp: [
    { id: 'home', label: 'Accueil', sub: 'Programme TD 1–4', icon: Home },
    { id: 'fiches', label: 'Fiches de cours', sub: '4 chapitres + Hasse/Newman', icon: BookOpen },
    { id: 'exercices', label: 'Exercices corrigés', sub: `${TLP_WORKED_EXERCISES.length} exos officiels TD 1–4`, icon: ClipboardCheck },
    { id: 'flashcards', label: 'Flashcards', sub: `${TLP_FLASHCARDS.length} cartes recto/verso`, icon: Layers },
    { id: 'quiz', label: 'Quiz & Jeux', sub: '6 modes + Atelier Unif/Rééc', icon: Gamepad2 },
  ],
  bd3: [
    { id: 'home', label: 'Accueil', sub: 'Programme Cours 1–4 & TD 1–6', icon: Home },
    { id: 'fiches', label: 'Fiches de cours', sub: '6 chapitres + Venn/B+/2PL', icon: BookOpen },
    { id: 'exercices', label: 'Exercices corrigés', sub: `${BD3_WORKED_EXERCISES.length} exos TD 1–6 + Annale 2020`, icon: ClipboardCheck },
    { id: 'flashcards', label: 'Flashcards', sub: `${BD3_FLASHCARDS.length} cartes recto/verso`, icon: Layers },
    { id: 'quiz', label: 'Quiz & Jeux', sub: '6 modes + Atelier BD 3', icon: Gamepad2 },
  ],
  pf: [
    { id: 'home', label: 'Accueil', sub: 'Programme TD 1–4 (OCaml)', icon: Home },
    { id: 'fiches', label: 'Fiches de cours', sub: '4 chapitres + Traces & Types', icon: BookOpen },
    { id: 'exercices', label: 'Exercices corrigés', sub: `${PF_WORKED_EXERCISES.length} exos TD 1–4 & Ex. 2018/22`, icon: ClipboardCheck },
    { id: 'flashcards', label: 'Flashcards', sub: `${PF_FLASHCARDS.length} cartes recto/verso`, icon: Layers },
    { id: 'quiz', label: 'Quiz & Jeux', sub: '6 modes + Atelier OCaml', icon: Gamepad2 },
  ],
  asd3: [
    { id: 'home', label: 'Accueil', sub: 'Feuilles 1–10 · Algo & SD', icon: Home },
    { id: 'fiches', label: 'Fiches de cours', sub: '6 chapitres + AVL/Huffman', icon: BookOpen },
    { id: 'exercices', label: 'Exercices corrigés', sub: `${ASD3_WORKED_EXERCISES.length} exos officiels F1–F10`, icon: ClipboardCheck },
    { id: 'flashcards', label: 'Flashcards', sub: `${ASD3_FLASHCARDS.length} cartes recto/verso`, icon: Layers },
    { id: 'quiz', label: 'Quiz & Jeux', sub: '6 modes + Atelier ASD 3', icon: Gamepad2 },
  ],
  gl: [
    { id: 'home', label: 'Accueil', sub: 'Patrons GoF, Tests & Refact.', icon: Home },
    { id: 'fiches', label: 'Fiches de cours', sub: '6 chapitres + Schémas UML', icon: BookOpen },
    { id: 'exercices', label: 'Exercices corrigés', sub: `${GL_WORKED_EXERCISES.length} exos TD (§3.2–3.6)`, icon: ClipboardCheck },
    { id: 'flashcards', label: 'Flashcards', sub: `${GL_FLASHCARDS.length} cartes recto/verso`, icon: Layers },
    { id: 'quiz', label: 'Quiz & Jeux', sub: '6 modes + Atelier Patrons', icon: Gamepad2 },
  ],
};

const SUBJECT_META: Record<
  SubjectId,
  {
    short: string;
    title: string;
    code: string;
    glyph: string;
    bgClass: string;
    badgeBg: string;
    activeNav: string;
    activeSub: string;
    activeTab: string;
    moonColor: string;
    pageTitle: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  archi: {
    short: 'Archi',
    title: 'ARCHI L3',
    code: 'XLG5IE290 · Archi',
    glyph: 'XL',
    bgClass: 'bg-blueprint',
    badgeBg: 'bg-indigo-600 shadow-indigo-500/25',
    activeNav: 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/25',
    activeSub: 'text-indigo-100',
    activeTab: 'border-indigo-600 bg-indigo-600 text-white shadow-xs',
    moonColor: 'text-indigo-500',
    pageTitle: 'Archi L3 · XLG5IE290 — Révisions Nantes Université',
    icon: Cpu,
  },
  tlp: {
    short: 'TLP',
    title: 'TLP L3',
    code: 'XLG5IU140 · Langages',
    glyph: 'λ',
    bgClass: 'bg-math-dots',
    badgeBg: 'bg-gradient-to-br from-teal-600 to-emerald-600 shadow-teal-500/25',
    activeNav: 'bg-teal-600 text-white shadow-sm shadow-teal-500/25',
    activeSub: 'text-teal-100',
    activeTab: 'border-teal-600 bg-teal-600 text-white shadow-xs',
    moonColor: 'text-teal-600',
    pageTitle: 'TLP L3 · XLG5IU140 — Révisions Nantes Université',
    icon: Sigma,
  },
  bd3: {
    short: 'BD 3',
    title: 'BD 3 · L3',
    code: 'XLG5IU280 · Bases de Données',
    glyph: '⋈',
    bgClass: 'bg-db-grid',
    badgeBg: 'bg-gradient-to-br from-violet-600 to-fuchsia-600 shadow-violet-500/25',
    activeNav: 'bg-violet-600 text-white shadow-sm shadow-violet-500/25',
    activeSub: 'text-violet-100',
    activeTab: 'border-violet-600 bg-violet-600 text-white shadow-xs',
    moonColor: 'text-violet-600',
    pageTitle: 'BD 3 L3 · XLG5IU280 — Révisions Nantes Université',
    icon: Database,
  },
  pf: {
    short: 'OCaml',
    title: 'PF · OCaml',
    code: 'XLG5IU150 · Prog. Fonct.',
    glyph: '↦',
    bgClass: 'bg-ocaml-grid',
    badgeBg: 'bg-gradient-to-br from-orange-600 to-amber-500 shadow-orange-500/25',
    activeNav: 'bg-orange-600 text-white shadow-sm shadow-orange-500/25',
    activeSub: 'text-orange-100',
    activeTab: 'border-orange-600 bg-orange-600 text-white shadow-xs',
    moonColor: 'text-orange-600',
    pageTitle: 'Prog. Fonctionnelle OCaml L3 · XLG5IU150 — Révisions Nantes Université',
    icon: Code2,
  },
  asd3: {
    short: 'ASD 3',
    title: 'ASD 3 · L3',
    code: 'F.S.T. Nantes · Algo & SD',
    glyph: 'Θ',
    bgClass: 'bg-algo-grid',
    badgeBg: 'bg-gradient-to-br from-sky-600 to-cyan-500 shadow-sky-500/25',
    activeNav: 'bg-sky-600 text-white shadow-sm shadow-sky-500/25',
    activeSub: 'text-sky-100',
    activeTab: 'border-sky-600 bg-sky-600 text-white shadow-xs',
    moonColor: 'text-sky-600',
    pageTitle: 'ASD 3 L3 · Algorithmique & Structures de Données — Révisions Nantes Université',
    icon: Network,
  },
  gl: {
    short: 'GL',
    title: 'GL · Patrons',
    code: 'LS2N · Patrons, Tests & Refact.',
    glyph: '◇',
    bgClass: 'bg-design-grid',
    badgeBg: 'bg-gradient-to-br from-rose-600 to-pink-600 shadow-rose-500/25',
    activeNav: 'bg-rose-600 text-white shadow-sm shadow-rose-500/25',
    activeSub: 'text-rose-100',
    activeTab: 'border-rose-600 bg-rose-600 text-white shadow-xs',
    moonColor: 'text-rose-600',
    pageTitle: 'Génie Logiciel L3 · Patrons GoF, Tests & Refactorings — Révisions Nantes Université',
    icon: Boxes,
  },
};

const SUBJECT_ORDER: SubjectId[] = ['archi', 'tlp', 'bd3', 'pf', 'asd3', 'gl'];

function getInitialSubject(): SubjectId {
  if (typeof window !== 'undefined') {
    const h = window.location.hash.toLowerCase();
    if (h.includes('gl') || h.includes('patron')) return 'gl';
    if (h.includes('asd3') || h.includes('algo')) return 'asd3';
    if (h.includes('pf') || h.includes('ocaml')) return 'pf';
    if (h.includes('bd3') || h.includes('bdd')) return 'bd3';
    if (h.includes('tlp')) return 'tlp';
  }
  return 'archi';
}

export function App() {
  const { darkMode, toggleDarkMode } = useTheme();
  const [subject, setSubject] = useState<SubjectId>(getInitialSubject);
  const [section, setSection] = useState<NavSection>('home');

  // Archi state
  const [selectedModule, setSelectedModule] = useState<ModuleId>('m1');
  const [quizMode, setQuizMode] = useState<QuizMode>('hub');
  const [quizModuleFilter, setQuizModuleFilter] = useState<ModuleId | 'all'>('all');

  // TLP state
  const [selectedTlpModule, setSelectedTlpModule] = useState<TlpModuleId>('t1');
  const [tlpQuizMode, setTlpQuizMode] = useState<TlpQuizMode>('hub');
  const [tlpQuizFilter, setTlpQuizFilter] = useState<TlpModuleId | 'all'>('all');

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

  // GL state
  const [selectedGlModule, setSelectedGlModule] = useState<GlModuleId>('g1');
  const [glQuizMode, setGlQuizMode] = useState<GlQuizMode>('hub');
  const [glQuizFilter, setGlQuizFilter] = useState<GlModuleId | 'all'>('all');

  // Drawers & overlays
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formulaOpen, setFormulaOpen] = useState(false);
  const [tlpMemoOpen, setTlpMemoOpen] = useState(false);
  const [bd3MemoOpen, setBd3MemoOpen] = useState(false);
  const [pfMemoOpen, setPfMemoOpen] = useState(false);
  const [asd3MemoOpen, setAsd3MemoOpen] = useState(false);
  const [glMemoOpen, setGlMemoOpen] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);

  const meta = SUBJECT_META[subject];
  const navItems = NAV_BY_SUBJECT[subject];
  const showCalc = subject === 'archi' || subject === 'bd3' || subject === 'asd3';

  useEffect(() => {
    document.title = meta.pageTitle;
  }, [meta.pageTitle]);

  const switchSubject = (next: SubjectId) => {
    if (next === subject) {
      setMobileMenuOpen(false);
      return;
    }
    setSubject(next);
    setSection('home');
    setQuizMode('hub');
    setTlpQuizMode('hub');
    setBd3QuizMode('hub');
    setPfQuizMode('hub');
    setAsd3QuizMode('hub');
    setGlQuizMode('hub');
    setFormulaOpen(false);
    setTlpMemoOpen(false);
    setBd3MemoOpen(false);
    setPfMemoOpen(false);
    setAsd3MemoOpen(false);
    setGlMemoOpen(false);
    setMobileMenuOpen(false);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${next}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigate = (next: NavSection) => {
    setSection(next);
    if (next === 'quiz') {
      setQuizMode('hub');
      setTlpQuizMode('hub');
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
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur px-3.5 py-2.5 lg:hidden">
        <button onClick={() => navigate('home')} className="flex items-center gap-2.5 text-left cursor-pointer">
          <div className={`flex h-8 w-8 items-center justify-center rounded-xl text-white font-mono text-xs font-extrabold shadow-sm ${meta.badgeBg}`}>
            {meta.glyph}
          </div>
          <div>
            <p className="font-display text-sm font-bold text-slate-900 dark:text-white leading-none">{meta.title}</p>
            <p className="font-mono text-[10px] text-slate-500">{meta.code}</p>
          </div>
        </button>

        <div className="flex items-center gap-1.5">
          {showCalc && (
            <button
              onClick={() => setCalcOpen((v) => !v)}
              className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-2 text-indigo-700 dark:text-indigo-300 cursor-pointer"
              title="Mini Calculatrice"
            >
              <Calculator className="h-4 w-4" />
            </button>
          )}
          {subject === 'archi' && (
            <button
              onClick={() => setFormulaOpen(true)}
              className="inline-flex items-center gap-1 rounded-xl border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 text-[11px] font-bold text-rose-700 dark:text-rose-300 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" /> RISC-V
            </button>
          )}
          {subject === 'tlp' && (
            <button
              onClick={() => setTlpMemoOpen(true)}
              className="inline-flex items-center gap-1 rounded-xl border border-amber-500/35 bg-amber-500/12 px-2.5 py-1.5 text-[11px] font-bold text-amber-800 dark:text-amber-300 cursor-pointer"
            >
              <BookMarked className="h-3.5 w-3.5" /> Mémo
            </button>
          )}
          {subject === 'bd3' && (
            <button
              onClick={() => setBd3MemoOpen(true)}
              className="inline-flex items-center gap-1 rounded-xl border border-fuchsia-500/35 bg-fuchsia-500/12 px-2.5 py-1.5 text-[11px] font-bold text-fuchsia-800 dark:text-fuchsia-300 cursor-pointer"
            >
              <BookMarked className="h-3.5 w-3.5" /> Mémo
            </button>
          )}
          {subject === 'pf' && (
            <button
              onClick={() => setPfMemoOpen(true)}
              className="inline-flex items-center gap-1 rounded-xl border border-orange-500/35 bg-orange-500/12 px-2.5 py-1.5 text-[11px] font-bold text-orange-800 dark:text-orange-300 cursor-pointer"
            >
              <BookMarked className="h-3.5 w-3.5" /> Mémo
            </button>
          )}
          {subject === 'asd3' && (
            <button
              onClick={() => setAsd3MemoOpen(true)}
              className="inline-flex items-center gap-1 rounded-xl border border-cyan-500/35 bg-cyan-500/12 px-2.5 py-1.5 text-[11px] font-bold text-cyan-800 dark:text-cyan-300 cursor-pointer"
            >
              <BookMarked className="h-3.5 w-3.5" /> Mémo
            </button>
          )}
          {subject === 'gl' && (
            <button
              onClick={() => setGlMemoOpen(true)}
              className="inline-flex items-center gap-1 rounded-xl border border-pink-500/35 bg-pink-500/12 px-2.5 py-1.5 text-[11px] font-bold text-pink-800 dark:text-pink-300 cursor-pointer"
            >
              <BookMarked className="h-3.5 w-3.5" /> Mémo
            </button>
          )}
          <button
            onClick={toggleDarkMode}
            className="rounded-xl border border-slate-200 dark:border-slate-800 p-2 text-slate-600 dark:text-slate-300 cursor-pointer"
            aria-label="Changer de thème"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-xl border border-slate-200 dark:border-slate-800 p-2 text-slate-600 dark:text-slate-300 cursor-pointer"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-[53px] z-20 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 shadow-xl lg:hidden space-y-4">
          <div className="space-y-1.5">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Choisir une matière
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {SUBJECT_ORDER.map((id) => {
                const sm = SUBJECT_META[id];
                const Icon = sm.icon;
                const active = subject === id;
                return (
                  <button
                    key={id}
                    onClick={() => switchSubject(id)}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-center transition cursor-pointer ${
                      active
                        ? sm.activeTab
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="text-xs font-bold">{sm.short}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <nav className="grid gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition cursor-pointer ${
                    active ? meta.activeNav : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <div>
                    <p className="text-xs font-bold">{item.label}</p>
                    <p className={`text-[10px] ${active ? meta.activeSub : 'text-slate-400'}`}>{item.sub}</p>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-72 lg:shrink-0 lg:flex-col lg:justify-between border-r border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur sticky top-0 h-screen p-5">
        <div className="space-y-5">
          {/* 6-Subject Switcher Menu (Symmetrical 3 × 2 grid) */}
          <div className="space-y-2">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400 px-1">
              Matières L3 · Nantes (6 UE)
            </p>
            <div className="grid grid-cols-3 gap-1 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/80 p-1">
              {SUBJECT_ORDER.map((id) => {
                const sm = SUBJECT_META[id];
                const Icon = sm.icon;
                const active = subject === id;
                return (
                  <button
                    key={id}
                    onClick={() => switchSubject(id)}
                    className={`flex items-center justify-center gap-1 rounded-xl px-1.5 py-2 text-[11px] font-bold transition cursor-pointer ${
                      active
                        ? sm.activeNav
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{sm.short}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Subject Brand */}
          <button
            onClick={() => navigate('home')}
            className="flex items-center gap-3 text-left w-full group cursor-pointer"
          >
            <div className={`flex h-10 w-10 items-center justify-center rounded-2xl text-white font-mono text-sm font-extrabold shadow-md group-hover:scale-105 transition ${meta.badgeBg}`}>
              {meta.glyph}
            </div>
            <div className="min-w-0">
              <p className="font-display text-base font-bold text-slate-900 dark:text-white leading-tight truncate">
                {meta.title}
              </p>
              <p className="font-mono text-[11px] text-slate-500 truncate">{meta.code}</p>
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
                  className={`flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left transition cursor-pointer ${
                    active ? meta.activeNav : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold truncate">{item.label}</p>
                    <p className={`text-[10px] truncate ${active ? meta.activeSub : 'text-slate-400'}`}>
                      {item.sub}
                    </p>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Subject Tools + Dark Mode */}
        <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-2">
          {showCalc && (
            <button
              onClick={() => setCalcOpen((v) => !v)}
              className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-bold transition cursor-pointer ${
                calcOpen
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/20'
              }`}
            >
              <span>Mini Calculatrice</span>
              <Calculator className="h-4 w-4" />
            </button>
          )}
          {subject === 'archi' && (
            <button
              onClick={() => setFormulaOpen(true)}
              className="flex w-full items-center justify-between rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 transition cursor-pointer"
            >
              <span>Formulaire RISC-V</span>
              <FileText className="h-4 w-4" />
            </button>
          )}
          {subject === 'tlp' && (
            <button
              onClick={() => setTlpMemoOpen(true)}
              className="flex w-full items-center justify-between rounded-xl border border-amber-500/35 bg-amber-500/12 px-3 py-2 text-xs font-bold text-amber-800 dark:text-amber-300 hover:bg-amber-500/20 transition cursor-pointer"
            >
              <span>Mémo Règles TLP</span>
              <BookMarked className="h-4 w-4" />
            </button>
          )}
          {subject === 'bd3' && (
            <button
              onClick={() => setBd3MemoOpen(true)}
              className="flex w-full items-center justify-between rounded-xl border border-fuchsia-500/35 bg-fuchsia-500/12 px-3 py-2 text-xs font-bold text-fuchsia-800 dark:text-fuchsia-300 hover:bg-fuchsia-500/20 transition cursor-pointer"
            >
              <span>Mémo Express BD 3</span>
              <BookMarked className="h-4 w-4" />
            </button>
          )}
          {subject === 'pf' && (
            <button
              onClick={() => setPfMemoOpen(true)}
              className="flex w-full items-center justify-between rounded-xl border border-orange-500/35 bg-orange-500/12 px-3 py-2 text-xs font-bold text-orange-800 dark:text-orange-300 hover:bg-orange-500/20 transition cursor-pointer"
            >
              <span>Mémo Express OCaml</span>
              <BookMarked className="h-4 w-4" />
            </button>
          )}
          {subject === 'asd3' && (
            <button
              onClick={() => setAsd3MemoOpen(true)}
              className="flex w-full items-center justify-between rounded-xl border border-cyan-500/35 bg-cyan-500/12 px-3 py-2 text-xs font-bold text-cyan-800 dark:text-cyan-300 hover:bg-cyan-500/20 transition cursor-pointer"
            >
              <span>Mémo Express ASD 3</span>
              <BookMarked className="h-4 w-4" />
            </button>
          )}
          {subject === 'gl' && (
            <button
              onClick={() => setGlMemoOpen(true)}
              className="flex w-full items-center justify-between rounded-xl border border-pink-500/35 bg-pink-500/12 px-3 py-2 text-xs font-bold text-pink-800 dark:text-pink-300 hover:bg-pink-500/20 transition cursor-pointer"
            >
              <span>Mémo Express GL &amp; Patrons</span>
              <BookMarked className="h-4 w-4" />
            </button>
          )}

          <button
            onClick={toggleDarkMode}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            <span>{darkMode ? 'Thème Sombre' : 'Thème Clair'}</span>
            {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className={`h-4 w-4 ${meta.moonColor}`} />}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 px-4 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-5xl">
          {/* Quick 6-Subject Bar on Mobile (3 × 2 symmetrical) */}
          <div className="mb-5 grid grid-cols-3 gap-1.5 lg:hidden">
            {SUBJECT_ORDER.map((id) => {
              const sm = SUBJECT_META[id];
              const Icon = sm.icon;
              const active = subject === id;
              return (
                <button
                  key={id}
                  onClick={() => switchSubject(id)}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold transition cursor-pointer ${
                    active
                      ? sm.activeTab
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" /> {sm.short}
                </button>
              );
            })}
          </div>

          {/* ARCHI VIEWS */}
          {subject === 'archi' && (
            <>
              {section === 'home' && (
                <HomeView
                  onNavigate={navigate}
                  onOpenModuleFiche={(id) => {
                    setSelectedModule(id);
                    setSection('fiches');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onStartQuizMode={(mode, filter = 'all') => {
                    setQuizModuleFilter(filter);
                    setQuizMode(mode);
                    setSection('quiz');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              )}
              {section === 'fiches' && (
                <StudySheetsView
                  selectedModule={selectedModule}
                  onSelectModule={setSelectedModule}
                  onStartModuleQuiz={(id) => {
                    setQuizModuleFilter(id);
                    setQuizMode('qcm');
                    setSection('quiz');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onOpenRiscvFormula={() => setFormulaOpen(true)}
                  onToggleCalc={() => setCalcOpen((v) => !v)}
                />
              )}
              {section === 'exercices' && (
                <ExercisesView
                  onOpenModuleFiche={(id) => {
                    setSelectedModule(id);
                    setSection('fiches');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onOpenRiscvFormula={() => setFormulaOpen(true)}
                  onToggleCalc={() => setCalcOpen((v) => !v)}
                />
              )}
              {section === 'flashcards' && (
                <FlashcardsView onOpenRiscvFormula={() => setFormulaOpen(true)} />
              )}
              {section === 'quiz' && (
                <QuizSuiteView
                  mode={quizMode}
                  initialModuleFilter={quizModuleFilter}
                  onChangeMode={setQuizMode}
                  onOpenRiscvFormula={() => setFormulaOpen(true)}
                  onToggleCalc={() => setCalcOpen((v) => !v)}
                />
              )}
            </>
          )}

          {/* TLP VIEWS */}
          {subject === 'tlp' && (
            <>
              {section === 'home' && (
                <TlpHomeView
                  onNavigate={navigate}
                  onOpenModuleFiche={(id) => {
                    setSelectedTlpModule(id);
                    setSection('fiches');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onStartQuizMode={(mode, filter = 'all') => {
                    setTlpQuizFilter(filter);
                    setTlpQuizMode(mode);
                    setSection('quiz');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onOpenMemo={() => setTlpMemoOpen(true)}
                />
              )}
              {section === 'fiches' && (
                <TlpSheetsView
                  selectedModule={selectedTlpModule}
                  onSelectModule={setSelectedTlpModule}
                  onStartModuleQuiz={(id) => {
                    setTlpQuizFilter(id);
                    setTlpQuizMode('qcm');
                    setSection('quiz');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onOpenMemo={() => setTlpMemoOpen(true)}
                />
              )}
              {section === 'exercices' && (
                <TlpExercisesView
                  onOpenModuleFiche={(id) => {
                    setSelectedTlpModule(id);
                    setSection('fiches');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onOpenMemo={() => setTlpMemoOpen(true)}
                />
              )}
              {section === 'flashcards' && (
                <TlpFlashcardsView onOpenMemo={() => setTlpMemoOpen(true)} />
              )}
              {section === 'quiz' && (
                <TlpQuizSuiteView
                  mode={tlpQuizMode}
                  initialModuleFilter={tlpQuizFilter}
                  onChangeMode={setTlpQuizMode}
                  onOpenMemo={() => setTlpMemoOpen(true)}
                />
              )}
            </>
          )}

          {/* BD3 VIEWS */}
          {subject === 'bd3' && (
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
          {subject === 'pf' && (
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
          {subject === 'asd3' && (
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

          {/* GL VIEWS */}
          {subject === 'gl' && (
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

      <RiscvFormulaDrawer open={formulaOpen} onClose={() => setFormulaOpen(false)} />
      <TlpMemoDrawer open={tlpMemoOpen} onClose={() => setTlpMemoOpen(false)} />
      <Bd3MemoDrawer open={bd3MemoOpen} onClose={() => setBd3MemoOpen(false)} />
      <PfMemoDrawer open={pfMemoOpen} onClose={() => setPfMemoOpen(false)} />
      <Asd3MemoDrawer open={asd3MemoOpen} onClose={() => setAsd3MemoOpen(false)} />
      <GlMemoDrawer open={glMemoOpen} onClose={() => setGlMemoOpen(false)} />
      <MiniCalculator open={calcOpen && showCalc} onClose={() => setCalcOpen(false)} />
    </div>
  );
}

export default App;
