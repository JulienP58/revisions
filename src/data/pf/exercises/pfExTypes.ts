import React from 'react';
import { PfModuleId } from '../../../types';
import { WorkedStep } from '../../exercises/exPrimitives';

export type PfExerciseGroup = 'td1' | 'td2' | 'td3' | 'td4' | 'cc2026' | 'examens';

export interface PfWorkedExercise {
  id: string;
  group: Exclude<PfExerciseGroup, 'examens'>;
  moduleId: PfModuleId;
  ref: string;
  title: string;
  isExam?: boolean;
  examLabel?: string;
  prompt: React.ReactNode;
  steps: WorkedStep[];
}
