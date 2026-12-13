import React from 'react';
import {
  Binary,
  Cpu,
  Database,
  Gauge,
  GitCommitHorizontal,
  Grid3x3,
  Workflow,
} from 'lucide-react';
import { LabId } from '../../types';
import { CpuPerfLab } from './CpuPerfLab';
import { BinaryStructLab } from './BinaryStructLab';
import { KarnaughLab } from './KarnaughLab';
import { FsmLab } from './FsmLab';
import { HamiltonLab } from './HamiltonLab';
import { PipelineLab } from './PipelineLab';
import { CacheLab } from './CacheLab';

interface LabsHubViewProps {
  activeLab: LabId;
  onSelectLab: (lab: LabId) => void;
}

const LAB_ITEMS: { id: LabId; num: string; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'cpu', num: 'M1', label: 'CPU & MIPS', icon: Gauge },
  { id: 'binary', num: 'M2', label: 'C2, Flags & Struct', icon: Binary },
  { id: 'karnaugh', num: 'M3', label: 'Karnaugh & Gray', icon: Grid3x3 },
  { id: 'fsm', num: 'M4', label: 'Digicode & Bascules', icon: Workflow },
  { id: 'hamilton', num: 'M5', label: 'Hamilton PC-8', icon: Cpu },
  { id: 'pipeline', num: 'M7a', label: 'Pipeline 5 Étages', icon: GitCommitHorizontal },
  { id: 'cache', num: 'M7b', label: 'Cache & Wait States', icon: Database },
];

export const LabsHubView: React.FC<LabsHubViewProps> = ({ activeLab, onSelectLab }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {LAB_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = item.id === activeLab;
          return (
            <button
              key={item.id}
              onClick={() => onSelectLab(item.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                active
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="font-mono opacity-75">{item.num}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {activeLab === 'cpu' && <CpuPerfLab />}
      {activeLab === 'binary' && <BinaryStructLab />}
      {activeLab === 'karnaugh' && <KarnaughLab />}
      {activeLab === 'fsm' && <FsmLab />}
      {activeLab === 'hamilton' && <HamiltonLab />}
      {activeLab === 'pipeline' && <PipelineLab />}
      {activeLab === 'cache' && <CacheLab />}
    </div>
  );
};
