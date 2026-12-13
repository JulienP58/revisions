import React, { useEffect, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  Calculator,
  ClipboardCheck,
  Cpu,
  FileText,
  Gamepad2,
  Home,
  Layers,
  Menu,
  Moon,
  Sigma,
  Sun,
  X,
} from 'lucide-react';
import {
  ModuleId,
  NavSection,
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

const ARCHI_NAV: {
  id: NavSection;
  label: string;
  sub: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', label: 'Accueil', sub: 'Sommaire & Accès rapide', icon: Home },
  { id: 'fiches', label: 'Fiches de cours', sub: 'M1–M7 détaillées + Exos', icon: BookOpen },
  { id: 'exercices', label: 'Exercices corrigés', sub: '32 exos TD 1–7 + Annale', icon: ClipboardCheck },
  { id: 'flashcards', label: 'Flashcards', sub: '64 cartes recto/verso', icon: Layers },
  { id: 'quiz', label: 'Quiz & Jeux', sub: '6 modes + Examen blanc', icon: Gamepad2 },
];

const TLP_NAV: {
  id: NavSection;
  label: string;
  sub: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', label: 'Accueil', sub: 'Programme TD 1–4', icon: Home },
  { id: 'fiches', label: 'Fiches de cours', sub: '4 chapitres + Hasse/Newman', icon: BookOpen },
  {
    id: 'exercices',
    label: 'Exercices corrigés',
    sub: `${TLP_WORKED_EXERCISES.length} exos officiels TD 1–4`,
    icon: ClipboardCheck,
  },
  {
    id: 'flashcards',
    label: 'Flashcards',
    sub: `${TLP_FLASHCARDS.length} cartes recto/verso`,
    icon: Layers,
  },
  { id: 'quiz', label: 'Quiz & Jeux', sub: '6 modes + Atelier Unif/Rééc', icon: Gamepad2 },
];

function getInitialSubject(): SubjectId {
  if (typeof window !== 'undefined' && window.location.hash.toLowerCase().includes('tlp')) {
    return 'tlp';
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

  // Drawers & overlays
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formulaOpen, setFormulaOpen] = useState(false);
  const [tlpMemoOpen, setTlpMemoOpen] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);

  const isTlp = subject === 'tlp';
  const navItems = isTlp ? TLP_NAV : ARCHI_NAV;

  useEffect(() => {
    document.title = isTlp
      ? 'TLP L3 · XLG5IU140 — Révisions Nantes Université'
      : 'Archi L3 · XLG5IE290 — Révisions Nantes Université';
  }, [isTlp]);

  const switchSubject = (next: SubjectId) => {
    if (next === subject) {
      setMobileMenuOpen(false);
      return;
    }
    setSubject(next);
    setSection('home');
    setQuizMode('hub');
    setTlpQuizMode('hub');
    setFormulaOpen(false);
    setTlpMemoOpen(false);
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
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openModuleFiche = (id: ModuleId) => {
    setSelectedModule(id);
    setSection('fiches');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startQuizMode = (mode: QuizMode, modFilter: ModuleId | 'all' = 'all') => {
    setQuizModuleFilter(modFilter);
    setQuizMode(mode);
    setSection('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openTlpFiche = (id: TlpModuleId) => {
    setSelectedTlpModule(id);
    setSection('fiches');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startTlpQuizMode = (mode: TlpQuizMode, modFilter: TlpModuleId | 'all' = 'all') => {
    setTlpQuizFilter(modFilter);
    setTlpQuizMode(mode);
    setSection('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={`min-h-screen flex flex-col lg:flex-row transition-colors duration-300 ${
        isTlp ? 'bg-math-dots' : 'bg-blueprint'
      }`}
    >
      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur px-3.5 py-2.5 lg:hidden">
        <button
          onClick={() => navigate('home')}
          className="flex items-center gap-2.5 text-left cursor-pointer"
        >
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-xl text-white font-mono text-xs font-extrabold shadow-sm ${
              isTlp ? 'bg-teal-600' : 'bg-indigo-600'
            }`}
          >
            {isTlp ? 'λ' : 'XL'}
          </div>
          <div>
            <p className="font-display text-sm font-bold text-slate-900 dark:text-white leading-none">
              {isTlp ? 'TLP L3' : 'ARCHI L3'}
            </p>
            <p className="font-mono text-[10px] text-slate-500">
              {isTlp ? 'XLG5IU140 · Langages' : 'XLG5IE290 · Archi'}
            </p>
          </div>
        </button>

        <div className="flex items-center gap-1.5">
          {!isTlp ? (
            <>
              <button
                onClick={() => setCalcOpen((v) => !v)}
                className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-2 text-indigo-700 dark:text-indigo-300 cursor-pointer"
                title="Mini Calculatrice"
              >
                <Calculator className="h-4 w-4" />
              </button>
              <button
                onClick={() => setFormulaOpen(true)}
                className="inline-flex items-center gap-1 rounded-xl border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 text-[11px] font-bold text-rose-700 dark:text-rose-300 cursor-pointer"
                title="Ouvrir le Formulaire RISC-V"
              >
                <FileText className="h-3.5 w-3.5" /> RISC-V
              </button>
            </>
          ) : (
            <button
              onClick={() => setTlpMemoOpen(true)}
              className="inline-flex items-center gap-1 rounded-xl border border-amber-500/35 bg-amber-500/12 px-2.5 py-1.5 text-[11px] font-bold text-amber-800 dark:text-amber-300 cursor-pointer"
              title="Ouvrir le Mémo Règles TLP"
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

      {/* Mobile Nav Drawer (includes Subject Switcher) */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-[53px] z-20 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 shadow-xl lg:hidden space-y-4">
          <div className="space-y-1.5">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Choisir une matière
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => switchSubject('archi')}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left transition cursor-pointer ${
                  !isTlp
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Cpu className="h-4 w-4 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold truncate">Archi L3</p>
                  <p className={`font-mono text-[10px] truncate ${!isTlp ? 'text-indigo-100' : 'text-slate-400'}`}>
                    XLG5IE290
                  </p>
                </div>
              </button>
              <button
                onClick={() => switchSubject('tlp')}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left transition cursor-pointer ${
                  isTlp
                    ? 'border-teal-600 bg-teal-600 text-white shadow-xs'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Sigma className="h-4 w-4 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold truncate">TLP L3</p>
                  <p className={`font-mono text-[10px] truncate ${isTlp ? 'text-teal-100' : 'text-slate-400'}`}>
                    XLG5IU140
                  </p>
                </div>
              </button>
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
                    active
                      ? isTlp
                        ? 'bg-teal-600 text-white'
                        : 'bg-indigo-600 text-white'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <div>
                    <p className="text-xs font-bold">{item.label}</p>
                    <p
                      className={`text-[10px] ${
                        active ? (isTlp ? 'text-teal-100' : 'text-indigo-100') : 'text-slate-400'
                      }`}
                    >
                      {item.sub}
                    </p>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-68 lg:shrink-0 lg:flex-col lg:justify-between border-r border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur sticky top-0 h-screen p-5">
        <div className="space-y-5">
          {/* Subject Switcher Menu */}
          <div className="space-y-2">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400 px-1">
              Matières L3 · Nantes
            </p>
            <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/80 p-1">
              <button
                onClick={() => switchSubject('archi')}
                className={`flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-bold transition cursor-pointer ${
                  !isTlp
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/25'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Cpu className="h-3.5 w-3.5 shrink-0" />
                <span>Archi</span>
              </button>
              <button
                onClick={() => switchSubject('tlp')}
                className={`flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-bold transition cursor-pointer ${
                  isTlp
                    ? 'bg-teal-600 text-white shadow-sm shadow-teal-500/25'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Sigma className="h-3.5 w-3.5 shrink-0" />
                <span>TLP</span>
              </button>
            </div>
          </div>

          {/* Active Subject Brand */}
          <button
            onClick={() => navigate('home')}
            className="flex items-center gap-3 text-left w-full group cursor-pointer"
          >
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-2xl text-white font-mono text-sm font-extrabold shadow-md group-hover:scale-105 transition ${
                isTlp
                  ? 'bg-gradient-to-br from-teal-600 to-emerald-600 shadow-teal-500/25'
                  : 'bg-indigo-600 shadow-indigo-500/25'
              }`}
            >
              {isTlp ? 'λ' : 'XL'}
            </div>
            <div className="min-w-0">
              <p className="font-display text-base font-bold text-slate-900 dark:text-white leading-tight truncate">
                {isTlp ? 'TLP L3' : 'ARCHI L3'}
              </p>
              <p className="font-mono text-[11px] text-slate-500 truncate">
                {isTlp ? 'XLG5IU140 · Langages' : 'XLG5IE290 · Révisions'}
              </p>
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
                    active
                      ? isTlp
                        ? 'bg-teal-600 text-white shadow-sm shadow-teal-500/25'
                        : 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/25'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold truncate">{item.label}</p>
                    <p
                      className={`text-[10px] truncate ${
                        active ? (isTlp ? 'text-teal-100' : 'text-indigo-100') : 'text-slate-400'
                      }`}
                    >
                      {item.sub}
                    </p>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Subject-Specific Tools + Theme */}
        <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-2">
          {!isTlp ? (
            <>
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
              <button
                onClick={() => setFormulaOpen(true)}
                className="flex w-full items-center justify-between rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 transition cursor-pointer"
              >
                <span>Formulaire RISC-V</span>
                <FileText className="h-4 w-4" />
              </button>
            </>
          ) : (
            <button
              onClick={() => setTlpMemoOpen(true)}
              className="flex w-full items-center justify-between rounded-xl border border-amber-500/35 bg-amber-500/12 px-3 py-2 text-xs font-bold text-amber-800 dark:text-amber-300 hover:bg-amber-500/20 transition cursor-pointer"
            >
              <span>Mémo Règles TLP</span>
              <BookMarked className="h-4 w-4" />
            </button>
          )}

          <button
            onClick={toggleDarkMode}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            <span>{darkMode ? 'Thème Sombre' : 'Thème Clair'}</span>
            {darkMode ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className={`h-4 w-4 ${isTlp ? 'text-teal-600' : 'text-indigo-500'}`} />
            )}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 px-4 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-5xl">
          {/* Quick Subject Bar on Mobile (always 1-tap visible without opening drawer!) */}
          <div className="mb-5 flex items-center gap-2 lg:hidden">
            <button
              onClick={() => switchSubject('archi')}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold transition cursor-pointer ${
                !isTlp
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Cpu className="h-3.5 w-3.5" /> Archi (XLG5IE290)
            </button>
            <button
              onClick={() => switchSubject('tlp')}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold transition cursor-pointer ${
                isTlp
                  ? 'border-teal-600 bg-teal-600 text-white shadow-xs'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Sigma className="h-3.5 w-3.5" /> TLP (XLG5IU140)
            </button>
          </div>

          {!isTlp ? (
            <>
              {section === 'home' && (
                <HomeView
                  onNavigate={navigate}
                  onOpenModuleFiche={openModuleFiche}
                  onStartQuizMode={startQuizMode}
                />
              )}

              {section === 'fiches' && (
                <StudySheetsView
                  selectedModule={selectedModule}
                  onSelectModule={setSelectedModule}
                  onStartModuleQuiz={(id) => startQuizMode('qcm', id)}
                  onOpenRiscvFormula={() => setFormulaOpen(true)}
                  onToggleCalc={() => setCalcOpen((v) => !v)}
                />
              )}

              {section === 'exercices' && (
                <ExercisesView
                  onOpenModuleFiche={openModuleFiche}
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
          ) : (
            <>
              {section === 'home' && (
                <TlpHomeView
                  onNavigate={navigate}
                  onOpenModuleFiche={openTlpFiche}
                  onStartQuizMode={startTlpQuizMode}
                  onOpenMemo={() => setTlpMemoOpen(true)}
                />
              )}

              {section === 'fiches' && (
                <TlpSheetsView
                  selectedModule={selectedTlpModule}
                  onSelectModule={setSelectedTlpModule}
                  onStartModuleQuiz={(id) => startTlpQuizMode('qcm', id)}
                  onOpenMemo={() => setTlpMemoOpen(true)}
                />
              )}

              {section === 'exercices' && (
                <TlpExercisesView
                  onOpenModuleFiche={openTlpFiche}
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
        </div>
      </main>

      <RiscvFormulaDrawer open={formulaOpen} onClose={() => setFormulaOpen(false)} />
      <TlpMemoDrawer open={tlpMemoOpen} onClose={() => setTlpMemoOpen(false)} />
      <MiniCalculator open={calcOpen && !isTlp} onClose={() => setCalcOpen(false)} />
    </div>
  );
}

export default App;
