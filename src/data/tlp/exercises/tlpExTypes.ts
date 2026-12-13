import React from 'react';
import { TlpModuleId } from '../../../types';
import { WorkedStep } from '../../exercises/exPrimitives';

export type TlpExerciseGroup = 'td1' | 'td2' | 'td3' | 'td4';

export interface TlpWorkedExercise {
  id: string;
  group: TlpExerciseGroup;
  moduleId: TlpModuleId;
  ref: string;
  title: string;
  prompt: React.ReactNode;
  steps: WorkedStep[];
}
