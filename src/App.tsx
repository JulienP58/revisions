import React, { useState } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  Cpu,
  Flame,
  Gamepad2,
  Layers,
  LayoutDashboard,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { LabId, ModuleId, NavSection, QuizMode } from './types';
import { useProgress } from './hooks/useProgress';
import { DashboardView } from './components/DashboardView';
import { StudySheetsView } from './components/StudySheetsView';
import { ExercisesView } from './components/ExercisesView';
import { FlashcardsView } from './components/FlashcardsView';
import { QuizSuiteView } from './components/QuizSuiteView';
import { LabsHubView } from './components/labs/LabsHubView';

const NAV_ITEMS: {
  id: NavSection;
  label: string;
  sub: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'dashboard', label: 'Tableau de bord', sub: 'Progression & Erreurs', icon: LayoutDashboard },
  { id: 'fiches', label: 'Fiches de cours', sub: 'M1–M7 + Mode Sans Notes', icon: BookOpen },
  { id: 'exercices', label: 'Exercices corrigés', sub: '5 annales pas à pas', icon: ClipboardCheck },
  { id: 'flashcards', label: 'Flashcards', sub: '52 cartes Leitner', icon: Layers },
  { id: 'quiz', label: 'Quiz & Jeux', sub: '6 modes + Examen blanc', icon: Gamepad2 },
  { id: 'labs', label: 'Laboratoires (7)', sub: 'Simulateurs interactifs', icon: Cpu },
];

export function App() {
  const {
    progress,
    overallReadiness,
    getModuleMastery,
    toggleDarkMode,
    recordAnswer,
    rateFlashcard,
    markExerciseDone,
    markRiscvDone,
    updateBestSpeedTf,
    updateBestMatchTime,
    resolveMistake,
    recordExamResult,
    resetProgress,
  } = useProgress();

  const [section, setSection] = useState<NavSection>('dashboard');
  const [selectedModule, setSelectedModule] = useState<ModuleId>('m1');
  const [quizMode, setQuizMode] = useState<QuizMode>('hub');
  const [quizModuleFilter, setQuizModuleFilter] = useState<ModuleId | 'all'>('all');
  const [activeLab, setActiveLab] = useState<LabId>('cpu');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const openLab = (lab: LabId) => {
    setActiveLab(lab);
    setSection('labs');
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
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur px-4 py-3 lg:hidden">
        <button
          onClick={() => navigate('dashboard')}
          className="flex items-center gap-2.5 text-left cursor-pointer"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white font-mono text-xs font-extrabold shadow-sm">
            XL
          </div>
          <div>
            <p className="font-display text-sm font-bold text-slate-900 dark:text-white leading-none">
              ARCHI LAB
            </p>
            <p className="font-mono text-[10px] text-slate-500">XLG5IE290 · L3</p>
          </div>
        </button>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-lg bg-amber-500/12 px-2 py-1 font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
            <Flame className="h-3.5 w-3.5" /> {progress.streak}
          </span>
          <button
            onClick={toggleDarkMode}
            className="rounded-xl border border-slate-200 dark:border-slate-800 p-2 text-slate-600 dark:text-slate-300 cursor-pointer"
            aria-label="Changer de thème"
          >
            {progress.darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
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
      <aside className="hidden lg:flex lg:w-68 lg:shrink-0 lg:flex-col lg:justify-between border-r border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur sticky top-0 h-screen p-5">
        <div className="space-y-6">
          <button
            onClick={() => navigate('dashboard')}
            className="flex items-center gap-3 text-left w-full group cursor-pointer"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-600 text-white font-mono text-sm font-extrabold shadow-md shadow-indigo-500/25 group-hover:scale-105 transition">
              XL
            </div>
            <div>
              <p className="font-display text-base font-bold text-slate-900 dark:text-white leading-tight">
                ARCHI LAB
              </p>
              <p className="font-mono text-[11px] text-slate-500">
                L3 · XLG5IE290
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

        {/* Bottom Status & Theme Toggle */}
        <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-4">
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-3 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-600 dark:text-slate-300">Prêt examen</span>
              <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                {overallReadiness}%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-indigo-600 transition-all duration-500"
                style={{ width: `${Math.max(4, overallReadiness)}%` }}
              />
            </div>
            <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
              <span>{progress.xp} XP</span>
              <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-bold">
                <Flame className="h-3 w-3" /> {progress.streak}
              </span>
            </div>
          </div>

          <button
            onClick={toggleDarkMode}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            <span>{progress.darkMode ? 'Mode Labo Sombre' : 'Mode Manuel Clair'}</span>
            {progress.darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-500" />}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 px-4 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-5xl">
          {section === 'dashboard' && (
            <DashboardView
              progress={progress}
              overallReadiness={overallReadiness}
              getModuleMastery={getModuleMastery}
              onNavigate={navigate}
              onOpenModuleFiche={openModuleFiche}
              onOpenLab={openLab}
              onStartQuizMode={startQuizMode}
              onResolveMistake={resolveMistake}
              onResetProgress={resetProgress}
            />
          )}

          {section === 'fiches' && (
            <StudySheetsView
              selectedModule={selectedModule}
              onSelectModule={setSelectedModule}
              onOpenLab={openLab}
              onStartModuleQuiz={(id) => startQuizMode('qcm', id)}
            />
          )}

          {section === 'exercices' && (
            <ExercisesView
              completedExercises={progress.completedExercises}
              onMarkDone={markExerciseDone}
              onOpenLab={openLab}
            />
          )}

          {section === 'flashcards' && (
            <FlashcardsView
              cardStates={progress.flashcards}
              onRateCard={rateFlashcard}
            />
          )}

          {section === 'quiz' && (
            <QuizSuiteView
              mode={quizMode}
              initialModuleFilter={quizModuleFilter}
              progress={progress}
              onChangeMode={setQuizMode}
              onRecordAnswer={recordAnswer}
              onMarkRiscvDone={markRiscvDone}
              onUpdateBestSpeedTf={updateBestSpeedTf}
              onUpdateBestMatchTime={updateBestMatchTime}
              onRecordExamResult={recordExamResult}
            />
          )}

          {section === 'labs' && (
            <LabsHubView activeLab={activeLab} onSelectLab={setActiveLab} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
