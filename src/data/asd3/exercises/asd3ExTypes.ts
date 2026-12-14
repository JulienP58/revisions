import React from 'react';
import { Asd3ModuleId } from '../../../types';
import { WorkedStep } from '../../exercises/exPrimitives';

export type Asd3ExerciseGroup =
  | 'f1'
  | 'f2'
  | 'f3'
  | 'f4'
  | 'f4p'
  | 'f6'
  | 'f7'
  | 'f8'
  | 'f9'
  | 'f10';

export interface Asd3WorkedExercise {
  id: string;
  group: Asd3ExerciseGroup;
  moduleId: Asd3ModuleId;
  ref: string;
  title: string;
  needsCalc?: boolean;
  prompt: React.ReactNode;
  steps: WorkedStep[];
}
