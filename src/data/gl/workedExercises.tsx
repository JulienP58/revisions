import { GL_EX_ANNALES_CC } from './exercises/glExAnnalesCC';
import { GL_EX_ANNALES_EXAM } from './exercises/glExAnnalesExam';
import { GL_EX_TD1 } from './exercises/glExTD1';
import { GL_EX_TD2 } from './exercises/glExTD2';
import { GL_EX_TD3 } from './exercises/glExTD3';
import { GL_EX_TD4 } from './exercises/glExTD4';
import { GlExerciseGroup, GlWorkedExercise } from './exercises/glExTypes';

export type { GlExerciseGroup, GlWorkedExercise };

export const GL_WORKED_EXERCISES: GlWorkedExercise[] = [
  ...GL_EX_ANNALES_CC,
  ...GL_EX_ANNALES_EXAM,
  ...GL_EX_TD1,
  ...GL_EX_TD2,
  ...GL_EX_TD3,
  ...GL_EX_TD4,
];

export const GL_EXERCISE_GROUP_LABELS: { id: GlExerciseGroup | 'all'; label: string }[] = [
  { id: 'all', label: 'Tous' },
  { id: 'annales-cc', label: 'Annales CC 2023–2025 (8)' },
  { id: 'annales-exam', label: 'Annales Examens 2024–2025 (4)' },
  { id: 'td32', label: '§3.2 Mutables, Immuables & Flyweight (3)' },
  { id: 'td33', label: '§3.3 Domaine Risk & UML↔Java (5)' },
  { id: 'td34_35', label: '§3.4–3.5 Refactorings & Kerievsky (5)' },
  { id: 'td36', label: '§3.6 Double Dispatch, État & Itérateurs (3)' },
];
