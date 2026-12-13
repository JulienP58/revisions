export type ModuleId = 'm1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6' | 'm7';

export type NavSection =
  | 'dashboard'
  | 'fiches'
  | 'exercices'
  | 'flashcards'
  | 'quiz'
  | 'labs';

export type QuizMode =
  | 'hub'
  | 'qcm'
  | 'procedural'
  | 'speed-tf'
  | 'match'
  | 'riscv-builder'
  | 'mock-exam';

export type LabId =
  | 'cpu'
  | 'binary'
  | 'karnaugh'
  | 'fsm'
  | 'hamilton'
  | 'pipeline'
  | 'cache';

export interface ModuleMeta {
  id: ModuleId;
  number: number;
  code: string;
  td: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  accent: string; // tailwind semantic key
  hex: string;
  labId: LabId;
  labLabel: string;
  keyFormulasCount: number;
}

export interface Flashcard {
  id: string;
  moduleId: ModuleId;
  question: string;
  questionLatex?: string;
  answer: string;
  answerLatex?: string;
  hint?: string;
  tag: string;
}

export interface QuizQuestion {
  id: string;
  moduleId: ModuleId;
  question: string;
  latex?: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  explanationLatex?: string;
  difficulty: 'facile' | 'moyen' | 'examen';
  isProcedural?: boolean;
}

export interface TrueFalseItem {
  id: string;
  moduleId: ModuleId;
  statement: string;
  latex?: string;
  isTrue: boolean;
  explanation: string;
  trapLabel?: string;
}

export interface MatchDeck {
  id: string;
  title: string;
  subtitle: string;
  moduleId: ModuleId | 'all';
  pairs: { id: string; left: string; right: string; isCode?: boolean }[];
}

export interface RiscvChallenge {
  id: string;
  title: string;
  subtitle: string;
  difficulty: 'facile' | 'moyen' | 'examen';
  cppCode: string;
  contextNote: string;
  lines: {
    prefix?: string;
    blank: string;
    suffix?: string;
    comment: string;
    choices: string[];
  }[];
  fullExplanation: string;
}

export interface LeitnerCardState {
  box: 1 | 2 | 3 | 4; // 1 = à revoir, 2 = en cours, 3 = acquis, 4 = maîtrisé
  reviews: number;
  lastReviewed: number;
}

export interface MistakeRecord {
  id: string;
  moduleId: ModuleId;
  question: string;
  yourAnswer: string;
  correctAnswer: string;
  explanation: string;
  timestamp: number;
  resolved?: boolean;
}

export interface ExamHistoryEntry {
  date: number;
  score: number;
  total: number;
  durationSec: number;
  byModule: Record<ModuleId, { correct: number; total: number }>;
}

export interface UserProgress {
  xp: number;
  streak: number;
  bestStreak: number;
  totalAnswered: number;
  totalCorrect: number;
  moduleStats: Record<ModuleId, { answered: number; correct: number }>;
  flashcards: Record<string, LeitnerCardState>;
  completedExercises: string[];
  completedRiscv: string[];
  bestSpeedTfScore: number;
  bestMatchTimes: Record<string, number>;
  mistakes: MistakeRecord[];
  examHistory: ExamHistoryEntry[];
  darkMode: boolean;
}
