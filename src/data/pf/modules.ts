import { PfModuleId, PfModuleMeta } from '../../types';

export const PF_MODULES: PfModuleMeta[] = [
  {
    id: 'p1',
    number: 1,
    code: 'TD 1',
    td: 'TD 1 · X32I020',
    title: 'Premiers pas, Portée & Fonctions',
    shortTitle: 'Bases & Fonctions',
    subtitle:
      'Déclarations globales vs locales (let ... in), masquage (shadowing), immuabilité, opérateurs int/float/string, couples & premières récursions',
    accent: 'orange',
    hex: '#ea580c',
  },
  {
    id: 'p2',
    number: 2,
    code: 'TD 2',
    td: 'TD 2 · Récursion',
    title: 'Récursion, Environnements & Fermetures',
    shortTitle: 'Récursion & Eval',
    subtitle:
      'Suite de Syracuse, curryfication & application partielle, ordre supérieur, évaluation stricte, environnements lexicaux, fermetures (closures) & effets de bord (Random.int)',
    accent: 'amber',
    hex: '#d97706',
  },
  {
    id: 'p3',
    number: 3,
    code: 'TD 3',
    td: 'TD 3 · Types & Ex. 2018',
    title: 'Types, Inférence, Variants & Monade option',
    shortTitle: 'Types & option',
    subtitle:
      'Inférence de types Hindley-Milner, polymorphisme, types sommes (point 2D/3D Examen 2018), filtrage de motifs et gestion sûre des erreurs avec option (bind, compose)',
    accent: 'rose',
    hex: '#e11d48',
  },
  {
    id: 'p4',
    number: 4,
    code: 'TD 4',
    td: 'TD 4 · XLG5IU150 & Ex. 2022',
    title: 'Listes, Complexité & Itérateurs (map / fold)',
    shortTitle: 'Listes & Fold',
    subtitle:
      'Listes polymorphes (::, []), occurs-check, récursion terminale O(n) vs O(n²), List.map / fold_left / fold_right et gestion mémoire du tas (Examen 2022)',
    accent: 'emerald',
    hex: '#059669',
  },
];

export const PF_MODULE_MAP: Record<PfModuleId, PfModuleMeta> = PF_MODULES.reduce(
  (acc, m) => {
    acc[m.id] = m;
    return acc;
  },
  {} as Record<PfModuleId, PfModuleMeta>
);

export const PF_MODULE_COLORS: Record<
  PfModuleId,
  { badge: string; border: string; bgSoft: string; text: string; bar: string }
> = {
  p1: {
    badge: 'bg-orange-500/12 text-orange-700 dark:text-orange-300 border-orange-500/30',
    border: 'border-orange-500/30',
    bgSoft: 'bg-orange-50/70 dark:bg-orange-950/30',
    text: 'text-orange-600 dark:text-orange-400',
    bar: 'bg-orange-500',
  },
  p2: {
    badge: 'bg-amber-500/12 text-amber-800 dark:text-amber-300 border-amber-500/30',
    border: 'border-amber-500/30',
    bgSoft: 'bg-amber-50/70 dark:bg-amber-950/30',
    text: 'text-amber-600 dark:text-amber-400',
    bar: 'bg-amber-500',
  },
  p3: {
    badge: 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/30',
    border: 'border-rose-500/30',
    bgSoft: 'bg-rose-50/70 dark:bg-rose-950/30',
    text: 'text-rose-600 dark:text-rose-400',
    bar: 'bg-rose-500',
  },
  p4: {
    badge: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    border: 'border-emerald-500/30',
    bgSoft: 'bg-emerald-50/70 dark:bg-emerald-950/30',
    text: 'text-emerald-600 dark:text-emerald-400',
    bar: 'bg-emerald-500',
  },
};
