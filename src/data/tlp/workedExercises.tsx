import { TLP_EX_TD1 } from './exercises/tlpExTD1';
import { TLP_EX_TD2 } from './exercises/tlpExTD2';
import { TLP_EX_TD3 } from './exercises/tlpExTD3';
import { TLP_EX_TD4 } from './exercises/tlpExTD4';
import { TlpExerciseGroup, TlpWorkedExercise } from './exercises/tlpExTypes';

export type { TlpExerciseGroup, TlpWorkedExercise };

export const TLP_EXERCISE_GROUP_LABELS: { id: TlpExerciseGroup | 'all'; label: string }[] = [
  { id: 'all', label: 'Tous' },
  { id: 'td1', label: 'TD 1 · Relations & Treillis' },
  { id: 'td2', label: 'TD 2 · Induction & Kleene' },
  { id: 'td3', label: 'TD 3 · Unification' },
  { id: 'td4', label: 'TD 4 · Réécriture & Newman' },
];

export const TLP_WORKED_EXERCISES: TlpWorkedExercise[] = [
  ...TLP_EX_TD1,
  ...TLP_EX_TD2,
  ...TLP_EX_TD3,
  ...TLP_EX_TD4,
];
