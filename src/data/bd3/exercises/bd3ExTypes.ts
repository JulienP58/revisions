import React from 'react';
import { Bd3ModuleId } from '../../../types';
import { WorkedStep } from '../../exercises/exPrimitives';

export type Bd3ExerciseGroup = 'td1' | 'td2' | 'td3' | 'td4' | 'td5' | 'td6' | 'annale';

export interface Bd3WorkedExercise {
  id: string;
  group: Bd3ExerciseGroup;
  moduleId: Bd3ModuleId;
  ref: string;
  title: string;
  needsCalc?: boolean;
  prompt: React.ReactNode;
  steps: WorkedStep[];
}
