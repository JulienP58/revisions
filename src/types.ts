export type SubjectId = 'asd3' | 'gl';

export type Asd3ModuleId = 'a1' | 'a2' | 'a3' | 'a4' | 'a5' | 'a6';

export type GlModuleId = 'g1' | 'g2' | 'g3' | 'g4' | 'g5' | 'g6';

export type NavSection =
  | 'home'
  | 'fiches'
  | 'catalogue'
  | 'exercices'
  | 'par-coeur'
  | 'flashcards'
  | 'quiz';

export type Asd3QuizMode =
  | 'hub'
  | 'qcm'
  | 'procedural'
  | 'speed-tf'
  | 'match'
  | 'workshop'
  | 'mock-exam';

export type GlQuizMode =
  | 'hub'
  | 'patterns'
  | 'qcm'
  | 'procedural'
  | 'speed-tf'
  | 'match'
  | 'workshop'
  | 'mock-exam';

export interface ParCoeurItem {
  id: string;
  subject: SubjectId;
  category: string;
  prompt: string;
  promptLatex?: string;
  promptCode?: string;
  answer: string;
  answerLatex?: string;
  answerCode?: string;
  distractors: string[];
  explanation: string;
  tag?: string;
}

export interface Asd3ModuleMeta {
  id: Asd3ModuleId;
  number: number;
  code: string;
  td: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  accent: string;
  hex: string;
}

export interface Asd3Flashcard {
  id: string;
  moduleId: Asd3ModuleId;
  question: string;
  questionLatex?: string;
  answer: string;
  answerLatex?: string;
  tag: string;
}

export interface Asd3QuizQuestion {
  id: string;
  moduleId: Asd3ModuleId;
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

export interface Asd3TrueFalseItem {
  id: string;
  moduleId: Asd3ModuleId;
  statement: string;
  isTrue: boolean;
  explanation: string;
  trapLabel?: string;
}

export interface Asd3MatchDeck {
  id: string;
  title: string;
  subtitle: string;
  moduleId: Asd3ModuleId | 'all';
  pairs: { id: string; left: string; right: string; isCode?: boolean }[];
}

export interface Asd3WorkshopChallenge {
  id: string;
  moduleId: Asd3ModuleId;
  kindLabel: string;
  title: string;
  difficulty: 'facile' | 'moyen' | 'examen';
  problemCode?: string;
  problemLatex?: string;
  contextNote: string;
  steps: {
    currentState: string;
    prompt: string;
    correctChoice: string;
    choices: string[];
    badge: string;
    explanation: string;
  }[];
  finalSummary: string;
}

export interface GlModuleMeta {
  id: GlModuleId;
  number: number;
  code: string;
  td: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  accent: string;
  hex: string;
}

export interface GlFlashcard {
  id: string;
  moduleId: GlModuleId;
  question: string;
  questionCode?: string;
  answer: string;
  answerCode?: string;
  tag: string;
}

export interface GlQuizQuestion {
  id: string;
  moduleId: GlModuleId;
  question: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: 'facile' | 'moyen' | 'examen';
  isProcedural?: boolean;
}

export interface GlTrueFalseItem {
  id: string;
  moduleId: GlModuleId;
  statement: string;
  code?: string;
  isTrue: boolean;
  explanation: string;
  trapLabel?: string;
}

export interface GlMatchDeck {
  id: string;
  title: string;
  subtitle: string;
  moduleId: GlModuleId | 'all';
  pairs: { id: string; left: string; right: string; isCode?: boolean }[];
}

export interface GlWorkshopChallenge {
  id: string;
  moduleId: GlModuleId;
  kindLabel: string;
  title: string;
  difficulty: 'facile' | 'moyen' | 'examen';
  problemCode?: string;
  contextNote: string;
  steps: {
    currentState: string;
    prompt: string;
    correctChoice: string;
    choices: string[];
    badge: string;
    explanation: string;
  }[];
  finalSummary: string;
}
