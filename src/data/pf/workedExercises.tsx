import { PfExerciseGroup, PfWorkedExercise } from './exercises/pfExTypes';
import { PF_EX_TD1 } from './exercises/pfExTD1';
import { PF_EX_TD2 } from './exercises/pfExTD2';
import { PF_EX_TD3 } from './exercises/pfExTD3';
import { PF_EX_TD4 } from './exercises/pfExTD4';
import { PF_EX_CC2026 } from './exercises/pfExCC2026';

export type { PfExerciseGroup, PfWorkedExercise };

export const PF_EXERCISE_GROUP_LABELS: { id: PfExerciseGroup | 'all'; label: string }[] = [
  { id: 'all', label: 'Tous' },
  { id: 'cc2026', label: 'CC 2025/2026 (Corrigé)' },
  { id: 'td1', label: 'TD 1 · Bases & Fonctions' },
  { id: 'td2', label: 'TD 2 · Récursion & Eval' },
  { id: 'td3', label: 'TD 3 · Types & option' },
  { id: 'td4', label: 'TD 4 · Listes & Tas' },
  { id: 'examens', label: 'Tous les Examens & CC' },
];

export const PF_WORKED_EXERCISES: PfWorkedExercise[] = [
  ...PF_EX_CC2026,
  ...PF_EX_TD1,
  ...PF_EX_TD2,
  ...PF_EX_TD3,
  ...PF_EX_TD4,
];
