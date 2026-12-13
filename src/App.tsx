import React, { useState } from 'react';
import {
  BookOpen,
  Calculator,
  ClipboardCheck,
  FileText,
  Gamepad2,
  Home,
  Layers,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { ModuleId, NavSection, QuizMode } from './types';
import { useTheme } from './hooks/useTheme';
import { HomeView } from './components/HomeView';
import { StudySheetsView } from './components/StudySheetsView';
import { ExercisesView } from './components/ExercisesView';
import { FlashcardsView } from './components/FlashcardsView';
import { QuizSuiteView } from './components/QuizSuiteView';
import { RiscvFormulaDrawer } from './components/RiscvFormulaDrawer';
import { MiniCalculator } from './components/MiniCalculator';

const NAV_ITEMS: {
  id: NavSection;
  label: string;
  sub: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', label: 'Accueil', sub: 'Sommaire & Accès rapide', icon: Home },
  { id: 'fiches', label: 'Fiches de cours', sub: 'M1–M7 détaillées + Exos', icon: BookOpen },
  { id: 'exercices', label: 'Exercices corrigés', sub: '23 exos TD 1–7 + Annale', icon: ClipboardCheck },
  { id: 'flashcards', label: 'Flashcards', sub: '64 cartes recto/verso', icon: Layers },
  { id: 'quiz', label: 'Quiz & Jeux', sub: '6 modes + Examen blanc', icon: Gamepad2 },
];

export function App() {
  const { darkMode, toggleDarkMode } = useTheme();
  const [section, setSection] = useState<NavSection>('home');
  const [selectedModule, setSelectedModule] = useState<ModuleId>('m1');
  const [quizMode, setQuizMode] = useState<QuizMode>('hub');
  const [quizModuleFilter, setQuizModuleFilter] = useState<ModuleId | 'all'>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formulaOpen, setFormulaOpen] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);

  const navigate = (next: NavSection) => {
    setSection(next);
    if (next === 'quiz') setQuizMode('hub');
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

  return (
    <div className="min-h-screen bg-blueprint flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur px-4 py-3 lg:hidden">
        <button
          onClick={() => navigate('home')}
          className="flex items-center gap-2.5 text-left cursor-pointer"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white font-mono text-xs font-extrabold shadow-sm">
            XL
          </div>
          <div>
            <p className="font-display text-sm font-bold text-slate-900 dark:text-white leading-none">
              ARCHI L3
            </p>
            <p className="font-mono text-[10px] text-slate-500">XLG5IE290 · Révisions</p>
          </div>
        </button>

        <div className="flex items-center gap-1.5">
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
        <div className="fixed inset-x-0 top-[57px] z-20 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 shadow-xl lg:hidden">
          <nav className="grid gap-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition cursor-pointer ${
                    active
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <div>
                    <p className="text-xs font-bold">{item.label}</p>
                    <p className={`text-[10px] ${active ? 'text-indigo-100' : 'text-slate-400'}`}>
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
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:justify-between border-r border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur sticky top-0 h-screen p-5">
        <div className="space-y-6">
          <button
            onClick={() => navigate('home')}
            className="flex items-center gap-3 text-left w-full group cursor-pointer"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-600 text-white font-mono text-sm font-extrabold shadow-md shadow-indigo-500/25 group-hover:scale-105 transition">
              XL
            </div>
            <div>
              <p className="font-display text-base font-bold text-slate-900 dark:text-white leading-tight">
                ARCHI L3
              </p>
              <p className="font-mono text-[11px] text-slate-500">
                XLG5IE290 · Révisions
              </p>
            </div>
          </button>

          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left transition cursor-pointer ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/25'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold truncate">{item.label}</p>
                    <p className={`text-[10px] truncate ${active ? 'text-indigo-100' : 'text-slate-400'}`}>
                      {item.sub}
                    </p>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-2">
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
          <button
            onClick={toggleDarkMode}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            <span>{darkMode ? 'Thème Sombre' : 'Thème Clair'}</span>
            {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-500" />}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 px-4 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-5xl">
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
        </div>
      </main>

      <RiscvFormulaDrawer open={formulaOpen} onClose={() => setFormulaOpen(false)} />
      <MiniCalculator open={calcOpen} onClose={() => setCalcOpen(false)} />
    </div>
  );
}

export default App;
