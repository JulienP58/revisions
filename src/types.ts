export type SubjectId = 'archi' | 'tlp' | 'bd3' | 'pf' | 'asd3' | 'gl';

export type ModuleId = 'm1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6' | 'm7';

export type TlpModuleId = 't1' | 't2' | 't3' | 't4';

export type Bd3ModuleId = 'b1' | 'b2' | 'b3' | 'b4' | 'b5' | 'b6';

export type PfModuleId = 'p1' | 'p2' | 'p3' | 'p4';

export type Asd3ModuleId = 'a1' | 'a2' | 'a3' | 'a4' | 'a5' | 'a6';

export type GlModuleId = 'g1' | 'g2' | 'g3' | 'g4' | 'g5' | 'g6';

export type NavSection =
  | 'home'
  | 'fiches'
  | 'exercices'
  | 'flashcards'
  | 'quiz';

export type QuizMode =
  | 'hub'
  | 'qcm'
  | 'procedural'
  | 'speed-tf'
  | 'match'
  | 'riscv-builder'
  | 'mock-exam';

export type TlpQuizMode =
  | 'hub'
  | 'qcm'
  | 'procedural'
  | 'speed-tf'
  | 'match'
  | 'derivation-builder'
  | 'mock-exam';

export type Bd3QuizMode =
  | 'hub'
  | 'qcm'
  | 'procedural'
  | 'speed-tf'
  | 'match'
  | 'workshop'
  | 'mock-exam';

export type PfQuizMode =
  | 'hub'
  | 'qcm'
  | 'procedural'
  | 'speed-tf'
  | 'match'
  | 'workshop'
  | 'mock-exam';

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
  | 'qcm'
  | 'procedural'
  | 'speed-tf'
  | 'match'
  | 'workshop'
  | 'mock-exam';

export interface ModuleMeta {
  id: ModuleId;
  number: number;
  code: string;
  td: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  accent: string;
  hex: string;
}

export interface TlpModuleMeta {
  id: TlpModuleId;
  number: number;
  code: string;
  td: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  accent: string;
  hex: string;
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

export interface TlpFlashcard {
  id: string;
  moduleId: TlpModuleId;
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

export interface TlpQuizQuestion {
  id: string;
  moduleId: TlpModuleId;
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

export interface TlpTrueFalseItem {
  id: string;
  moduleId: TlpModuleId;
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

export interface TlpMatchDeck {
  id: string;
  title: string;
  subtitle: string;
  moduleId: TlpModuleId | 'all';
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

export interface TlpDerivationChallenge {
  id: string;
  moduleId: TlpModuleId;
  kind: 'unification' | 'reecriture';
  title: string;
  subtitle: string;
  difficulty: 'facile' | 'moyen' | 'examen';
  problemLatex: string;
  contextNote: string;
  steps: {
    currentStateLatex: string;
    prompt: string;
    correctChoice: string;
    choices: string[];
    ruleBadge: string;
    explanation: string;
  }[];
  finalResultLatex: string;
  fullExplanation: string;
}

export interface Bd3ModuleMeta {
  id: Bd3ModuleId;
  number: number;
  code: string;
  td: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  accent: string;
  hex: string;
}

export interface Bd3Flashcard {
  id: string;
  moduleId: Bd3ModuleId;
  question: string;
  questionLatex?: string;
  answer: string;
  answerLatex?: string;
  tag: string;
}

export interface Bd3QuizQuestion {
  id: string;
  moduleId: Bd3ModuleId;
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

export interface Bd3TrueFalseItem {
  id: string;
  moduleId: Bd3ModuleId;
  statement: string;
  isTrue: boolean;
  explanation: string;
  trapLabel?: string;
}

export interface Bd3MatchDeck {
  id: string;
  title: string;
  subtitle: string;
  moduleId: Bd3ModuleId | 'all';
  pairs: { id: string; left: string; right: string; isCode?: boolean }[];
}

export interface Bd3WorkshopChallenge {
  id: string;
  moduleId: Bd3ModuleId;
  kindLabel: string;
  title: string;
  difficulty: 'facile' | 'moyen' | 'examen';
  problemLatex?: string;
  problemCode?: string;
  contextNote: string;
  steps: {
    currentState: string;
    currentStateLatex?: string;
    prompt: string;
    correctChoice: string;
    choices: string[];
    badge: string;
    explanation: string;
  }[];
  finalSummary: string;
  finalLatex?: string;
}

export interface PfModuleMeta {
  id: PfModuleId;
  number: number;
  code: string;
  td: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  accent: string;
  hex: string;
}

export interface PfFlashcard {
  id: string;
  moduleId: PfModuleId;
  question: string;
  questionCode?: string;
  questionLatex?: string;
  answer: string;
  answerCode?: string;
  answerLatex?: string;
  tag: string;
}

export interface PfQuizQuestion {
  id: string;
  moduleId: PfModuleId;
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

export interface PfTrueFalseItem {
  id: string;
  moduleId: PfModuleId;
  statement: string;
  code?: string;
  isTrue: boolean;
  explanation: string;
  trapLabel?: string;
}

export interface PfMatchDeck {
  id: string;
  title: string;
  subtitle: string;
  moduleId: PfModuleId | 'all';
  pairs: { id: string; left: string; right: string; isCode?: boolean }[];
}

export interface PfWorkshopChallenge {
  id: string;
  moduleId: PfModuleId;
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
