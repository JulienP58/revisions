import { Bd3ModuleId, Bd3ModuleMeta } from '../../types';

export const BD3_MODULES: Bd3ModuleMeta[] = [
  {
    id: 'b1',
    number: 1,
    code: 'TD 1',
    td: 'Cours 1 & TD 1',
    title: 'Modèle Relationnel, Algèbre & SQL Avancé',
    shortTitle: 'Algèbre & SQL',
    subtitle: 'EA vs Relationnel, 5 opérations de base, diagrammes de Venn, jointures externes, semi-jointure & SQL (division, GROUP BY, LEFT JOIN)',
    accent: 'violet',
    hex: '#7c3aed',
  },
  {
    id: 'b2',
    number: 2,
    code: 'TD 2',
    td: 'Cours 1 & TD 2',
    title: 'Dépendances Fonctionnelles & Formes Normales',
    shortTitle: 'DF & 1FN–FNBC',
    subtitle: 'Axiomes d’Armstrong, fermeture X+, recherche de clés, 1FN, 2FN, 3FN, FNBCK et anomalies de redondance',
    accent: 'fuchsia',
    hex: '#c026d3',
  },
  {
    id: 'b3',
    number: 3,
    code: 'TD 3',
    td: 'TD 3',
    title: 'Normalisation : SPI, SPDF, Bernstein & FNBC',
    shortTitle: 'Normalisation',
    subtitle: 'Décompositions sans perte d’information (SPI) et sans perte de DF (SPDF), synthèse de Bernstein (3FN) & décomposition (FNBC)',
    accent: 'purple',
    hex: '#9333ea',
  },
  {
    id: 'b4',
    number: 4,
    code: 'TD 4',
    td: 'Cours 2 & TD 4',
    title: 'Évaluation & Optimisation de Requêtes',
    shortTitle: 'Optimisation',
    subtitle: 'Statistiques SGBD, coûts des opérateurs (B+, boucles, tri-fusion), sélectivité Sσ, volumes en octets & arbres algébriques',
    accent: 'sky',
    hex: '#0284c7',
  },
  {
    id: 'b5',
    number: 5,
    code: 'TD 5',
    td: 'TD 5',
    title: 'Indexation & Arbres B+',
    shortTitle: 'Index & B+',
    subtitle: 'Index primaire/secondaire, dense/clairsemé, multiniveaux, formules min/max des arbres B+, capacité de bloc, insertions & suppressions',
    accent: 'amber',
    hex: '#d97706',
  },
  {
    id: 'b6',
    number: 6,
    code: 'TD 6',
    td: 'Cours 4 & TD 6',
    title: 'Transactions, Sérialisabilité, 2PL & Interblocages',
    shortTitle: 'Transactions',
    subtitle: 'ACID, conflit-sérialisabilité, graphe de dépendances, 3 phénomènes, niveaux 1–3, exclusion mutuelle, 2PL, S-2PL & graphe QAQ',
    accent: 'rose',
    hex: '#e11d48',
  },
];

export const BD3_MODULE_MAP: Record<Bd3ModuleId, Bd3ModuleMeta> = BD3_MODULES.reduce(
  (acc, m) => {
    acc[m.id] = m;
    return acc;
  },
  {} as Record<Bd3ModuleId, Bd3ModuleMeta>
);

export const BD3_MODULE_COLORS: Record<
  Bd3ModuleId,
  { badge: string; border: string; bgSoft: string; text: string; bar: string }
> = {
  b1: {
    badge: 'bg-violet-500/12 text-violet-700 dark:text-violet-300 border-violet-500/30',
    border: 'border-violet-500/30',
    bgSoft: 'bg-violet-50/70 dark:bg-violet-950/30',
    text: 'text-violet-600 dark:text-violet-400',
    bar: 'bg-violet-500',
  },
  b2: {
    badge: 'bg-fuchsia-500/12 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-500/30',
    border: 'border-fuchsia-500/30',
    bgSoft: 'bg-fuchsia-50/70 dark:bg-fuchsia-950/30',
    text: 'text-fuchsia-600 dark:text-fuchsia-400',
    bar: 'bg-fuchsia-500',
  },
  b3: {
    badge: 'bg-purple-500/12 text-purple-700 dark:text-purple-300 border-purple-500/30',
    border: 'border-purple-500/30',
    bgSoft: 'bg-purple-50/70 dark:bg-purple-950/30',
    text: 'text-purple-600 dark:text-purple-400',
    bar: 'bg-purple-500',
  },
  b4: {
    badge: 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/30',
    border: 'border-sky-500/30',
    bgSoft: 'bg-sky-50/70 dark:bg-sky-950/30',
    text: 'text-sky-600 dark:text-sky-400',
    bar: 'bg-sky-500',
  },
  b5: {
    badge: 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30',
    border: 'border-amber-500/30',
    bgSoft: 'bg-amber-50/70 dark:bg-amber-950/30',
    text: 'text-amber-600 dark:text-amber-400',
    bar: 'bg-amber-500',
  },
  b6: {
    badge: 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/30',
    border: 'border-rose-500/30',
    bgSoft: 'bg-rose-50/70 dark:bg-rose-950/30',
    text: 'text-rose-600 dark:text-rose-400',
    bar: 'bg-rose-500',
  },
};
