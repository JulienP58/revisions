import { Asd3ExerciseGroup, Asd3WorkedExercise } from './exercises/asd3ExTypes';
import { ASD3_EX_F1_F2 } from './exercises/asd3ExF1F2';
import { ASD3_EX_F3_F4 } from './exercises/asd3ExF3F4';
import { ASD3_EX_F6_F7 } from './exercises/asd3ExF6F7';
import { ASD3_EX_F8_F9_F10 } from './exercises/asd3ExF8F9F10';

export type { Asd3ExerciseGroup, Asd3WorkedExercise };

export const ASD3_EXERCISE_GROUP_LABELS: { id: Asd3ExerciseGroup | 'all'; label: string }[] = [
  { id: 'all', label: 'Tous' },
  { id: 'f1', label: 'F1 · Intro & Tri' },
  { id: 'f2', label: 'F2 · Arbres' },
  { id: 'f3', label: 'F3 · ABR' },
  { id: 'f4', label: 'F4 · AVL' },
  { id: 'f4p', label: 'F4+ · Révisions 1' },
  { id: 'f6', label: 'F6 · Graphes' },
  { id: 'f7', label: 'F7 · Gloutons' },
  { id: 'f8', label: 'F8 · Huffman' },
  { id: 'f9', label: 'F9 · Prog. Dyn.' },
  { id: 'f10', label: 'F10 · Révisions 2' },
];

export const ASD3_WORKED_EXERCISES: Asd3WorkedExercise[] = [
  ...ASD3_EX_F1_F2,
  ...ASD3_EX_F3_F4,
  ...ASD3_EX_F6_F7,
  ...ASD3_EX_F8_F9_F10,
];
