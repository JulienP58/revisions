import { TlpModuleId, TlpModuleMeta } from '../../types';

export const TLP_MODULES: TlpModuleMeta[] = [
  {
    id: 't1',
    number: 1,
    code: 'TD 1',
    td: 'TD 1',
    title: 'Relations, Ordres, Treillis & Bien-Fondé',
    shortTitle: 'Relations & Treillis',
    subtitle: 'Équivalence, préordre, ordre, diagramme de Hasse, inf/sup, treillis complet, ordre bien-fondé & dense',
    accent: 'teal',
    hex: '#0d9488',
  },
  {
    id: 't2',
    number: 2,
    code: 'TD 2',
    td: 'TD 2',
    title: 'Définitions Inductives, Kleene & Induction',
    shortTitle: 'Induction & Kleene',
    subtitle: 'Clauses Base/Ind, opérateur F, théorème de Kleene, arbres de dérivation, induction structurelle & ABR',
    accent: 'emerald',
    hex: '#059669',
  },
  {
    id: 't3',
    number: 3,
    code: 'TD 3',
    td: 'TD 3',
    title: 'Termes, Substitutions & Unification (MGU)',
    shortTitle: 'Unification (MGU)',
    subtitle: 'Application simultanée, composition, renommages, les 6 règles d’unification, clash & occurs-check',
    accent: 'cyan',
    hex: '#0891b2',
  },
  {
    id: 't4',
    number: 4,
    code: 'TD 4',
    td: 'TD 4',
    title: 'Réécriture, Terminaison & Lemme de Newman',
    shortTitle: 'Réécriture & Newman',
    subtitle: 'Formes normales, mesures & morphismes, ordre length-lex, paires critiques, confluence & Newman',
    accent: 'amber',
    hex: '#d97706',
  },
];

export const TLP_MODULE_MAP: Record<TlpModuleId, TlpModuleMeta> = TLP_MODULES.reduce(
  (acc, m) => {
    acc[m.id] = m;
    return acc;
  },
  {} as Record<TlpModuleId, TlpModuleMeta>
);

export const TLP_MODULE_COLORS: Record<
  TlpModuleId,
  { badge: string; border: string; bgSoft: string; text: string; bar: string }
> = {
  t1: {
    badge: 'bg-teal-500/12 text-teal-700 dark:text-teal-300 border-teal-500/30',
    border: 'border-teal-500/30',
    bgSoft: 'bg-teal-50/70 dark:bg-teal-950/30',
    text: 'text-teal-600 dark:text-teal-400',
    bar: 'bg-teal-500',
  },
  t2: {
    badge: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    border: 'border-emerald-500/30',
    bgSoft: 'bg-emerald-50/70 dark:bg-emerald-950/30',
    text: 'text-emerald-600 dark:text-emerald-400',
    bar: 'bg-emerald-500',
  },
  t3: {
    badge: 'bg-cyan-500/12 text-cyan-700 dark:text-cyan-300 border-cyan-500/30',
    border: 'border-cyan-500/30',
    bgSoft: 'bg-cyan-50/70 dark:bg-cyan-950/30',
    text: 'text-cyan-600 dark:text-cyan-400',
    bar: 'bg-cyan-500',
  },
  t4: {
    badge: 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30',
    border: 'border-amber-500/30',
    bgSoft: 'bg-amber-50/70 dark:bg-amber-950/30',
    text: 'text-amber-600 dark:text-amber-400',
    bar: 'bg-amber-500',
  },
};
