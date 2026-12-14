import React, { useEffect, useMemo, useState } from 'react';
import { BookMarked, Search, X } from 'lucide-react';
import { MathFormula } from '../MathText';

type Asd3MemoTab = 'arbres' | 'avl' | 'graphes' | 'glouton-dp';

interface Asd3MemoItem {
  tab: Asd3MemoTab;
  title: string;
  tag: string;
  tex?: string;
  points: string[];
  keywords: string;
}

const ASD3_MEMO_ITEMS: Asd3MemoItem[] = [
  {
    tab: 'arbres',
    title: 'Complexités fondamentales : Tris, Dichotomie & Hachage',
    tag: 'Feuille 1',
    tex: '\\text{Tri comparatif} = \\Omega(n\\log_2 n) \\;;\\; \\text{Dénombrement (Algo 3)} = \\Theta(n+\\max) \\;;\\; \\text{Dichotomie} = O(\\log_2 n)',
    points: [
      'Tout algorithme de tri fondé uniquement sur des comparaisons entre éléments nécessite au minimum Ω(n log2 n) comparaisons dans le pire cas. Le tri par dénombrement contourne cette borne en indexant directement les valeurs dans un tableau de comptage en Θ(n + max).',
      'Dans un tableau trié, la recherche dichotomique s’effectue en O(log n) et la lecture du minimum ou du maximum est immédiate en O(1), mais l’insertion reste linéaire en O(n) à cause des décalages.',
      'Dans une table de hachage à B alvéoles, la recherche et l’insertion coûtent O(1) en moyenne, mais tester si la table est vide coûte O(B) et trouver le minimum ou le maximum exige un parcours complet en O(n).',
    ],
    keywords: 'complexite tri denombrement dichotomie hachage tableau borne omega',
  },
  {
    tab: 'arbres',
    title: 'Arbres binaires, ABR, Coupure, Successeur & R-quadtree',
    tag: 'Feuilles 2, 3 & 4+',
    points: [
      'Par convention dans le cours, la hauteur de l’arbre vide vaut −1 et la hauteur d’une feuille vaut 0.',
      'Dans un Arbre Binaire de Recherche (ABR), chaque nœud de clé r vérifie globalement max(sous-arbre gauche) ≤ r < min(sous-arbre droit). Un doublon placé dans le sous-arbre droit invalide donc la propriété d’ABR.',
      'Un parcours préfixe itératif utilise une pile LIFO dans laquelle on empile les fils de droite à gauche afin de dépiler d’abord le fils gauche.',
      'Le successeur d’un nœud x se trouve en O(h) sans tableau auxiliaire : si x possède un sous-arbre droit, c’est le minimum de ce sous-arbre ; sinon, c’est le dernier ancêtre chez lequel on est descendu vers la gauche.',
      'Dans un R-quadtree représentant une image carrée de taille 2^k × 2^k, une feuille située à la profondeur h couvre exactement 4^(k − h) pixels.',
    ],
    keywords: 'abr hauteur vide feuille pile prefixe coupure successeur plein non discriminatoire quadtree',
  },
  {
    tab: 'avl',
    title: 'Les 4 rotations AVL (balance = h(D) − h(G))',
    tag: 'Feuilles 4 & 10',
    points: [
      'Un arbre AVL maintient en chaque nœud une balance bal = h(sous-arbre droit) − h(sous-arbre gauche) comprise dans {−1, 0, +1}.',
      'Déséquilibre à droite (bal(A) = +2) : si le fils droit B a une balance de 0 ou +1, on applique une rotation gauche simple ROTG(A) ; si bal(B) = −1, on applique une double rotation gauche DROTG(A), équivalente à ROTD(B) suivie de ROTG(A).',
      'Déséquilibre à gauche (bal(A) = −2) : si le fils gauche B a une balance de 0 ou −1, on applique une rotation droite simple ROTD(A) ; si bal(B) = +1, on applique une double rotation droite DROTD(A), équivalente à ROTG(B) suivie de ROTD(A).',
      'Une insertion dans un AVL déclenche au plus une seule rotation (simple ou double), alors qu’une suppression peut en déclencher jusqu’à O(log n) en remontant jusqu’à la racine.',
    ],
    keywords: 'avl rotation rotg rotd drotg drotd balance suppression insertion',
  },
  {
    tab: 'avl',
    title: 'DROTG(A) en O(1), Construction Θ(n) & Preuve de hauteur',
    tag: 'Feuilles 4 & 10',
    tex: 'S(h) = S(h-1)+S(h-2)+1 > 2^{h/2} \\implies h < 2\\log_2 n \\;(\\approx 1{,}44\\log_2 n)',
    points: [
      'La double rotation DROTG(A) s’exécute en temps constant O(1) : on réaffecte quatre pointeurs (A.d ← C.g, B.g ← C.d, C.g ← A, C.d ← B), puis on met à jour les hauteurs de A et de B avant celle de C, et enfin les trois balances.',
      'Pour construire un AVL à partir d’un tableau déjà trié, une approche diviser-pour-régner plaçant l’élément médian à la racine s’exécute en Θ(n) sans effectuer aucune rotation.',
      'La suite minimale S(h) des nœuds d’un AVL de hauteur h suit une récurrence de type Fibonacci, ce qui garantit une hauteur toujours logarithmique en O(log n).',
    ],
    keywords: 'drotg hauteur preuve fibonacci 2logn tableau trie construction',
  },
  {
    tab: 'graphes',
    title: 'Graphes : degré entrant, BFS, DFS & DAG (s.VoitRouge)',
    tag: 'Feuilles 6 & 10',
    points: [
      'Le calcul du degré entrant d⁻(v) d’un sommet v coûte Θ(n) avec une matrice d’adjacence (lecture de la colonne v), mais coûte Θ(n + m) avec des listes de successeurs puisqu’il faut parcourir toutes les listes.',
      'Dans un graphe non pondéré, le parcours en largeur (BFS, à l’aide d’une file FIFO) trouve les plus courts chemins en nombre d’arêtes en Θ(n + m) avec des listes d’adjacence et en Θ(n²) avec une matrice.',
      'Sur un graphe orienté acyclique (DAG), la propriété s.VoitRouge (existence d’un sommet rouge accessible différent de s) se calcule en un seul parcours en profondeur mémoïsé en Θ(n + m) par disjonction sur les successeurs de s.',
    ],
    keywords: 'graphe degre entrant matrice listes bfs dfs dag noir voitrouge plus court chemin',
  },
  {
    tab: 'graphes',
    title: 'Suites graphiques & Algorithme de Havel-Hakimi',
    tag: 'Feuille 6',
    tex: '\\sum_{v\\in S} d(v) = 2m \\;(\\text{la somme des degrés est toujours paire})',
    points: [
      'Par le lemme des poignées de main, la somme des degrés d’un graphe non orienté vaut 2m et doit donc être paire. Cette condition est nécessaire mais non suffisante (par exemple, la suite 3, 3, 1, 1 a une somme paire mais n’est pas graphique).',
      'Algorithme de Havel-Hakimi : on trie la suite par ordre décroissant et l’on retire le plus grand degré d₁. Si d₁ = 0, la suite est graphique ; si d₁ dépasse le nombre de sommets restants, elle ne l’est pas ; sinon on soustrait 1 aux d₁ degrés suivants (un résultat négatif implique l’échec) et l’on répète.',
    ],
    keywords: 'suite graphique havel hakimi degre somme paire glouton',
  },
  {
    tab: 'glouton-dp',
    title: 'Algorithmes gloutons, ACM (Kruskal / Prim) & Huffman',
    tag: 'Feuilles 7 & 8',
    tex: '\\text{Huffman canonique} : \\text{code}_{i+1} = (\\text{code}_i + 1) \\ll (\\ell_{i+1}-\\ell_i)',
    points: [
      'Sélection d’intervalles : le critère optimal consiste à trier les activités par date de fin croissante, puis à accepter chaque activité j vérifiant début[j] ≥ dernièreFin, pour un coût total en O(n log n).',
      'Arbre Couvrant Minimum (ACM) : il relie les n sommets par exactement n − 1 arêtes de poids total minimal, sans cycle (Kruskal trie toutes les arêtes et évite les cycles ; Prim fait croître l’arbre depuis un sommet).',
      'Stations-service : la stratégie optimale consiste à ne faire le plein que lorsque l’autonomie restante devient strictement inférieure à la distance jusqu’à la prochaine station, en temps linéaire Θ(k).',
      'Codage de Huffman : lorsque les fréquences suivent la suite de Fibonacci, l’arbre optimal dégénère en un peigne de hauteur n − 1. Le codage canonique reconstruit les codes uniquement à partir de leurs longueurs.',
    ],
    keywords: 'glouton intervalle kruskal prim acm station huffman fibonacci canonique prefixe',
  },
  {
    tab: 'glouton-dp',
    title: 'Programmation dynamique : PLSSC & Mémoïsation',
    tag: 'Feuille 9',
    tex: 'L[i] = 1 + \\max\\bigl(\\{0\\}\\cup\\{L[j] \\mid j>i,\\, S[j]>S[i]\\}\\bigr)',
    points: [
      'Sans mémorisation, l’algorithme récursif naïf recalcule les mêmes sous-problèmes et atteint une complexité exponentielle Θ(2^n) sur une suite strictement croissante.',
      'En stockant chaque valeur calculée dans un tableau global L[1..n] initialisé à 0 (mémoïsation), chaque sous-problème n’est résolu qu’une seule fois : le coût tombe à O(n²) en temps pour Θ(n) en mémoire.',
      'Point de vigilance : appeler uniquement la procédure sur l’indice 1 ne suffit pas ; il faut s’assurer que chaque indice i ∈ [1..n] a été calculé, puis renvoyer le maximum global du tableau L.',
    ],
    keywords: 'programmation dynamique plssc memoisation sous sequence croissante exponentielle n2',
  },
];

export const Asd3MemoDrawer: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const [tab, setTab] = useState<Asd3MemoTab>('avl');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const q = query.trim().toLowerCase();
  const visible = useMemo(() => {
    if (q) {
      return ASD3_MEMO_ITEMS.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.points.some((p) => p.toLowerCase().includes(q)) ||
          m.keywords.includes(q)
      );
    }
    return ASD3_MEMO_ITEMS.filter((m) => m.tab === tab);
  }, [q, tab]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div onClick={onClose} className="fixed inset-0 bg-zinc-950/50 backdrop-blur-[2px]" />
      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-white dark:bg-[#0d0d10] border-l border-zinc-200 dark:border-zinc-800 shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 px-5 py-4 bg-zinc-50/90 dark:bg-zinc-900/80">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white shadow-xs">
              <BookMarked className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-zinc-950 dark:text-white truncate">
                Mémo Express — ASD 3 (F.S.T. Nantes)
              </h2>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                Formules, complexités et algorithmes rédigés · Échap pour fermer
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-2 text-zinc-500 hover:text-zinc-950 dark:hover:text-white cursor-pointer"
            aria-label="Fermer le mémo"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="border-b border-zinc-200 dark:border-zinc-800 px-5 py-3 space-y-3 bg-white dark:bg-[#0d0d10]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher (ex : DROTG, Havel-Hakimi, Kruskal, Huffman, PLSSC, Coupure…)"
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-9 pr-8 py-2 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-sky-500 focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {!q && (
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'arbres' as Asd3MemoTab, label: 'Tri & ABR' },
                { id: 'avl' as Asd3MemoTab, label: 'AVL & Rotations' },
                { id: 'graphes' as Asd3MemoTab, label: 'Graphes & DAG' },
                { id: 'glouton-dp' as Asd3MemoTab, label: 'Gloutons, Huffman & DP' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    tab === t.id
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                      : 'border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {visible.map((item) => (
            <section
              key={item.title}
              className="rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60 p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-zinc-950 dark:text-white">{item.title}</h3>
                <span className="rounded-md border border-sky-500/25 bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-700 dark:text-sky-300 shrink-0">
                  {item.tag}
                </span>
              </div>
              {item.tex && (
                <div className="rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 overflow-x-auto">
                  <MathFormula block tex={item.tex} />
                </div>
              )}
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {item.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </section>
          ))}
          {visible.length === 0 && (
            <p className="py-10 text-center text-sm text-zinc-400">
              Aucun résultat pour « {query} » dans le Mémo ASD 3.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
