import { BD3_EX_TD1 } from './exercises/bd3ExTD1';
import { BD3_EX_TD2 } from './exercises/bd3ExTD2';
import { BD3_EX_TD3 } from './exercises/bd3ExTD3';
import { BD3_EX_TD4_5_6 } from './exercises/bd3ExTD4_5_6';
import { BD3_EX_ANNALE_2020 } from './exercises/bd3ExAnnale2020';
import { Bd3ExerciseGroup, Bd3WorkedExercise } from './exercises/bd3ExTypes';

export type { Bd3ExerciseGroup, Bd3WorkedExercise };

export const BD3_EXERCISE_GROUP_LABELS: { id: Bd3ExerciseGroup | 'all'; label: string }[] = [
  { id: 'all', label: 'Tous' },
  { id: 'annale', label: 'Annale CC 2020 (20 Q expliquées)' },
  { id: 'td1', label: 'Cours 1 & TD 1 · SQL' },
  { id: 'td2', label: 'TD 2 · DF & FN' },
  { id: 'td3', label: 'TD 3 · Normalisation' },
  { id: 'td4', label: 'TD 4 · Optimisation' },
  { id: 'td5', label: 'TD 5 · Index & B+' },
  { id: 'td6', label: 'TD 6 · Transactions' },
];

export const BD3_WORKED_EXERCISES: Bd3WorkedExercise[] = [
  ...BD3_EX_ANNALE_2020,
  ...BD3_EX_TD1,
  ...BD3_EX_TD2,
  ...BD3_EX_TD3,
  ...BD3_EX_TD4_5_6,
];
