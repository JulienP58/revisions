import { ExerciseGroup, WorkedExercise } from './exercises/exPrimitives';
import { EXERCISES_TD1_TD2 } from './exercises/exTD1_2';
import { EXERCISES_TD3_TD4 } from './exercises/exTD3_4';
import { EXERCISES_TD5_TD6 } from './exercises/exTD5_6';
import { EXERCISES_TD7_ANNALE } from './exercises/exTD7_Annale';

export type { ExerciseGroup, WorkedExercise, WorkedStep } from './exercises/exPrimitives';

export const WORKED_EXERCISES: WorkedExercise[] = [
  ...EXERCISES_TD1_TD2,
  ...EXERCISES_TD3_TD4,
  ...EXERCISES_TD5_TD6,
  ...EXERCISES_TD7_ANNALE,
];

export const EXERCISE_GROUP_LABELS: { id: ExerciseGroup | 'all'; label: string }[] = [
  { id: 'all', label: `Tous (${WORKED_EXERCISES.length})` },
  { id: 'td1', label: 'TD 1 · Perf (5)' },
  { id: 'td2', label: 'TD 2 · Info (4)' },
  { id: 'td3', label: 'TD 3 · Logique (4)' },
  { id: 'td4', label: 'TD 4 · Automates (3)' },
  { id: 'td5', label: 'TD 5 · RISC-V (4)' },
  { id: 'td6', label: 'TD 6 · Codage & CPU (3)' },
  { id: 'td7', label: 'TD 7 · Pipeline & Cache (6)' },
  { id: 'annale', label: 'Annale 24/25 (3)' },
];
