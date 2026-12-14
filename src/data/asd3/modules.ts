import { Asd3ModuleId, Asd3ModuleMeta } from '../../types';

export const ASD3_MODULES: Asd3ModuleMeta[] = [
  {
    id: 'a1',
    number: 1,
    code: 'TD 1–2',
    td: 'Feuilles 1 & 2',
    title: 'Complexité, Tri par Dénombrement & Arbres Binaires',
    shortTitle: 'Complexité & Arbres',
    subtitle:
      'Tableau des complexités, tri par dénombrement (3 algos vs Ω(n log n)), dichotomie O(log n), parcours préfixe/symétrique/suffixe, hauteurs en 1 passe et parcours itératif par pile',
    accent: 'sky',
    hex: '#0284c7',
  },
  {
    id: 'a2',
    number: 2,
    code: 'TD 3 & Rév.',
    td: 'Feuilles 3, 4+ & 10',
    title: 'ABR, Coupure, Successeur & Propriétés en un Parcours',
    shortTitle: 'ABR & Propriétés',
    subtitle:
      'Insertions/suppressions ABR, piège du parcours symétrique croissant, test ABR, Coupure & AjoutRacine, successeur sans tableau, arbre plein, reconstruction préfixe+symétrique, arbre non-discriminatoire & R-quadtree',
    accent: 'cyan',
    hex: '#0891b2',
  },
  {
    id: 'a3',
    number: 3,
    code: 'TD 4 & AVL',
    td: 'Feuilles 4, 4+ & 10',
    title: 'Arbres AVL, Rotations & Preuve de Hauteur',
    shortTitle: 'Arbres AVL',
    subtitle:
      'Balances h(D)−h(G), ROTG / ROTD / DROTG / DROTD en O(1), séquences d’insertions & suppressions (max SAG), test AVL en 1 passe, construction O(n) depuis tableau trié & preuve h < 2 log₂ n',
    accent: 'blue',
    hex: '#2563eb',
  },
  {
    id: 'a4',
    number: 4,
    code: 'TD 6 & 10',
    td: 'Feuilles 6 & 10',
    title: 'Graphes, DAG, BFS / DFS & Suites Graphiques',
    shortTitle: 'Graphes & DAG',
    subtitle:
      'Degré entrant d⁻(v) (matrice vs listes), plus court chemin BFS dans un DAG, s.noir et s.VoitRouge en un unique DFS, et algorithme glouton de Havel-Hakimi pour les suites graphiques',
    accent: 'teal',
    hex: '#0d9488',
  },
  {
    id: 'a5',
    number: 5,
    code: 'TD 7 & 8',
    td: 'Feuilles 7 & 8',
    title: 'Algorithmes Gloutons, ACM (Kruskal/Prim) & Huffman',
    shortTitle: 'Gloutons & Huffman',
    subtitle:
      'Sélection d’intervalles (tri par fin croissante O(n log n)), Arbre Couvrant Minimum (Kruskal & Prim sur 8 villages), stations-service, Huffman & Fibonacci, Huffman canonique et compression par blocs',
    accent: 'indigo',
    hex: '#4f46e5',
  },
  {
    id: 'a6',
    number: 6,
    code: 'TD 9',
    td: 'Feuille 9',
    title: 'Programmation Dynamique & Mémoïsation (PLSSC)',
    shortTitle: 'Prog. Dynamique',
    subtitle:
      'Plus Longue Sous-Séquence Croissante (PLSSC) : récurrence L[i], version récursive sans mémoire Θ(2^n) vs mémoïsation O(n²) et calcul complet sur exemple',
    accent: 'emerald',
    hex: '#059669',
  },
];

export const ASD3_MODULE_MAP: Record<Asd3ModuleId, Asd3ModuleMeta> = ASD3_MODULES.reduce(
  (acc, m) => {
    acc[m.id] = m;
    return acc;
  },
  {} as Record<Asd3ModuleId, Asd3ModuleMeta>
);

export const ASD3_MODULE_COLORS: Record<
  Asd3ModuleId,
  { badge: string; border: string; bgSoft: string; text: string; bar: string }
> = {
  a1: {
    badge: 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/30',
    border: 'border-sky-500/30',
    bgSoft: 'bg-sky-50/70 dark:bg-sky-950/30',
    text: 'text-sky-600 dark:text-sky-400',
    bar: 'bg-sky-500',
  },
  a2: {
    badge: 'bg-cyan-500/12 text-cyan-800 dark:text-cyan-300 border-cyan-500/30',
    border: 'border-cyan-500/30',
    bgSoft: 'bg-cyan-50/70 dark:bg-cyan-950/30',
    text: 'text-cyan-600 dark:text-cyan-400',
    bar: 'bg-cyan-500',
  },
  a3: {
    badge: 'bg-blue-500/12 text-blue-700 dark:text-blue-300 border-blue-500/30',
    border: 'border-blue-500/30',
    bgSoft: 'bg-blue-50/70 dark:bg-blue-950/30',
    text: 'text-blue-600 dark:text-blue-400',
    bar: 'bg-blue-500',
  },
  a4: {
    badge: 'bg-teal-500/12 text-teal-700 dark:text-teal-300 border-teal-500/30',
    border: 'border-teal-500/30',
    bgSoft: 'bg-teal-50/70 dark:bg-teal-950/30',
    text: 'text-teal-600 dark:text-teal-400',
    bar: 'bg-teal-500',
  },
  a5: {
    badge: 'bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
    border: 'border-indigo-500/30',
    bgSoft: 'bg-indigo-50/70 dark:bg-indigo-950/30',
    text: 'text-indigo-600 dark:text-indigo-400',
    bar: 'bg-indigo-500',
  },
  a6: {
    badge: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    border: 'border-emerald-500/30',
    bgSoft: 'bg-emerald-50/70 dark:bg-emerald-950/30',
    text: 'text-emerald-600 dark:text-emerald-400',
    bar: 'bg-emerald-500',
  },
};
