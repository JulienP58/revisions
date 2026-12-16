import React from 'react';
import { GlModuleId } from '../../../types';
import { WorkedStep } from '../../exercises/exPrimitives';

export type GlExerciseGroup = 'annales-cc' | 'annales-exam' | 'td32' | 'td33' | 'td34_35' | 'td36';

export interface GlWorkedExercise {
  id: string;
  group: GlExerciseGroup;
  moduleId: GlModuleId;
  ref: string;
  title: string;
  prompt: React.ReactNode;
  steps: WorkedStep[];
}
