import { ModuleId, ModuleMeta } from '../types';

export const MODULES: ModuleMeta[] = [
  {
    id: 'm1',
    number: 1,
    code: 'TD 1',
    td: 'TD 1',
    title: 'Analyse des Performances',
    shortTitle: 'Performances',
    subtitle: 'T_exec, CPI moyen, Accélération, Rentabilité & piège des MIPS',
    accent: 'indigo',
    hex: '#6366f1',
  },
  {
    id: 'm2',
    number: 2,
    code: 'TD 2',
    td: 'TD 2',
    title: "Représentation de l'Information",
    shortTitle: 'Information',
    subtitle: 'Bases, parité base 3, Complément à 2, Flags ALU, UTF-8 & Alignement struct C',
    accent: 'sky',
    hex: '#0ea5e9',
  },
  {
    id: 'm3',
    number: 3,
    code: 'TD 3',
    td: 'TD 3',
    title: 'Logique & Circuits Combinatoires',
    shortTitle: 'Combinatoire',
    subtitle: 'Boole, De Morgan, FND/FNC, Karnaugh torique, Gray, Full Adder & tout-NAND/NOR',
    accent: 'emerald',
    hex: '#10b981',
  },
  {
    id: 'm4',
    number: 4,
    code: 'TD 4',
    td: 'TD 4',
    title: 'Circuits Séquentiels & Automates',
    shortTitle: 'Séquentiel',
    subtitle: 'Moore vs Mealy, Bascules D/T/JK, tables d’excitation, Digicode ABD & Johnson',
    accent: 'amber',
    hex: '#f59e0b',
  },
  {
    id: 'm5',
    number: 5,
    code: 'PC-8 / TD 6',
    td: 'PC-8 & TD 6',
    title: 'Architecture & Chemins de Données',
    shortTitle: 'Processeur',
    subtitle: 'Hamilton PC-8 (5 blocs), MUX vs Décodeur, ajout clr i & jal RISC-V mono-cycle',
    accent: 'violet',
    hex: '#8b5cf6',
  },
  {
    id: 'm6',
    number: 6,
    code: 'TD 5 & 6',
    td: 'TD 5 & TD 6',
    title: 'Assembleur RISC-V (C++ → ASM)',
    shortTitle: 'RISC-V',
    subtitle: 'Registres ABI, .data/.text, if/while/for, tableaux, pile sp & récursivité',
    accent: 'rose',
    hex: '#f43f5e',
  },
  {
    id: 'm7',
    number: 7,
    code: 'TD 7',
    td: 'TD 7',
    title: 'Pipelines, Aléas & Caches',
    shortTitle: 'Pipeline & Cache',
    subtitle: '5 étages IF→WB, aléas RAW & Load-Use, Forwarding, Wait States & Cache direct',
    accent: 'teal',
    hex: '#14b8a6',
  },
];

export const MODULE_MAP: Record<ModuleId, ModuleMeta> = MODULES.reduce(
  (acc, m) => {
    acc[m.id] = m;
    return acc;
  },
  {} as Record<ModuleId, ModuleMeta>
);

export const MODULE_COLORS: Record<
  ModuleId,
  { badge: string; border: string; bgSoft: string; text: string; bar: string }
> = {
  m1: {
    badge: 'bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 border-indigo-500/25',
    border: 'border-indigo-500/30',
    bgSoft: 'bg-indigo-50/70 dark:bg-indigo-950/30',
    text: 'text-indigo-600 dark:text-indigo-400',
    bar: 'bg-indigo-500',
  },
  m2: {
    badge: 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/25',
    border: 'border-sky-500/30',
    bgSoft: 'bg-sky-50/70 dark:bg-sky-950/30',
    text: 'text-sky-600 dark:text-sky-400',
    bar: 'bg-sky-500',
  },
  m3: {
    badge: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    border: 'border-emerald-500/30',
    bgSoft: 'bg-emerald-50/70 dark:bg-emerald-950/30',
    text: 'text-emerald-600 dark:text-emerald-400',
    bar: 'bg-emerald-500',
  },
  m4: {
    badge: 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/25',
    border: 'border-amber-500/30',
    bgSoft: 'bg-amber-50/70 dark:bg-amber-950/30',
    text: 'text-amber-600 dark:text-amber-400',
    bar: 'bg-amber-500',
  },
  m5: {
    badge: 'bg-violet-500/12 text-violet-700 dark:text-violet-300 border-violet-500/25',
    border: 'border-violet-500/30',
    bgSoft: 'bg-violet-50/70 dark:bg-violet-950/30',
    text: 'text-violet-600 dark:text-violet-400',
    bar: 'bg-violet-500',
  },
  m6: {
    badge: 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/25',
    border: 'border-rose-500/30',
    bgSoft: 'bg-rose-50/70 dark:bg-rose-950/30',
    text: 'text-rose-600 dark:text-rose-400',
    bar: 'bg-rose-500',
  },
  m7: {
    badge: 'bg-teal-500/12 text-teal-700 dark:text-teal-300 border-teal-500/25',
    border: 'border-teal-500/30',
    bgSoft: 'bg-teal-50/70 dark:bg-teal-950/30',
    text: 'text-teal-600 dark:text-teal-400',
    bar: 'bg-teal-500',
  },
};
