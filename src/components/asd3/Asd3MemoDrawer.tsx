import React, { useEffect, useMemo, useState } from 'react';
import { BookMarked, Search, X } from 'lucide-react';
import { MathFormula } from '../MathText';

type Asd3MemoTab = 'arbres' | 'avl' | 'graphes' | 'glouton-dp';

interface Asd3MemoItem {
  tab: Asd3MemoTab;
  title: string;
  tag: string;
  tex?: string;
  text: string;
  keywords: string;
}

const ASD3_MEMO_ITEMS: Asd3MemoItem[] = [
  {
    tab: 'arbres',
    title: 'Complexités : Tri par dénombrement & Dichotomie',
    tag: 'Feuille 1',
    tex: '\\text{Tri comp.} = \\Omega(n\\log_2 n) \\;;\\; \\text{Dénomb. Algo 3} = \\Theta(n+\\max) \\;;\\; \\text{Dicho.} = O(\\log_2 n)',
    text: 'Tableau trié : Chercher O(log n), Min/Max O(1), Ajouter O(n). Hachage : Tester vide O(B), Chercher/Ajouter O(1) moy., Min/Max O(n).',
    keywords: 'complexite tri denombrement dichotomie hachage tableau borne omega',
  },
  {
    tab: 'arbres',
    title: 'ABR, Coupure O(h), Successeur & Parcours 1 passe',
    tag: 'F2 · F3 · F4+',
    text: 'Convention hauteur : VIDE = −1, feuille = 0. ABR : max(SAG) ≤ r < min(SAD) (doublon à droite = PAS un ABR !). Préfixe itératif : pile LIFO, empiler fils de DROITE à GAUCHE. Successeur sans tableau : min(x.droit) ou dernier ancêtre où l’on a tourné à gauche. R-quadtree 2^k×2^k : feuille niveau h = 4^(k−h) pixels.',
    keywords: 'abr hauteur vide feuille pile prefixe coupure successeur plein non discriminatoire quadtree',
  },
  {
    tab: 'avl',
    title: 'Les 4 rotations AVL (bal = h(D) − h(G))',
    tag: 'Feuilles 4 & 10',
    text: '+2 & filsD ∈ {0,+1} ⇒ ROTG(A) · +2 & filsD = −1 ⇒ DROTG(A) (= ROTD(B) puis ROTG(A)) · −2 & filsG ∈ {0,−1} ⇒ ROTD(A) · −2 & filsG = +1 ⇒ DROTD(A) (= ROTG(B) puis ROTD(A)). Insertion : max 1 rotation. Suppression : jusqu’à O(log n) rotations !',
    keywords: 'avl rotation rotg rotd drotg drotd balance suppression insertion',
  },
  {
    tab: 'avl',
    title: 'DROTG(A) en O(1), Construction Θ(n) & Hauteur AVL',
    tag: 'Feuilles 4 & 10',
    tex: 'S(h) = S(h-1)+S(h-2)+1 > 2^{h/2} \\implies h < 2\\log_2 n \\;(\\approx 1{,}44\\log_2 n)',
    text: 'DROTG(A) : 4 pointeurs (A.d←C.g, B.g←C.d, C.g←A, C.d←B), puis maj hauteurs A et B AVANT C, puis 3 balances = O(1). Depuis tableau trié : diviser-pour-régner par le milieu en Θ(n) sans rotation.',
    keywords: 'drotg hauteur preuve fibonacci 2logn tableau trie construction',
  },
  {
    tab: 'graphes',
    title: 'Degré entrant d⁻(v), BFS, DFS & DAG (s.noir / s.VoitRouge)',
    tag: 'F6 & F10',
    text: 'd⁻(v) : Matrice Θ(n) (colonne v), Listes Θ(n+m) (toutes les listes !). Plus court chemin non pondéré = BFS (File FIFO) : Θ(n+m) listes, Θ(n²) matrice. Sur DAG : s.VoitRouge (autre que s) = ⋁_{v∈succ(s)} (v rouge ∨ v.VoitRouge) en 1 DFS Θ(n+m).',
    keywords: 'graphe degre entrant matrice listes bfs dfs dag noir voitrouge plus court chemin',
  },
  {
    tab: 'graphes',
    title: 'Suites graphiques & Havel-Hakimi',
    tag: 'Feuille 6',
    tex: '\\sum_{v\\in S} d(v) = 2m \\;(\\text{doit être PAIRE !})',
    text: 'Trier décroissant, retirer d₁ en tête : si d₁ = 0 ⇒ OUI ; si d₁ > nb restants ⇒ NON ; soustraire 1 aux d₁ suivants (si < 0 ⇒ NON) et recommencer. Piège : somme paire ne suffit pas (ex. 3,3,1,1 = NON).',
    keywords: 'suite graphique havel hakimi degre somme paire glouton',
  },
  {
    tab: 'glouton-dp',
    title: 'Gloutons, ACM (Kruskal / Prim) & Huffman Canonique',
    tag: 'Feuilles 7 & 8',
    tex: '\\text{Canonique}: \\text{code}_{i+1} = (\\text{code}_i + 1) \\ll (\\ell_{i+1}-\\ell_i)',
    text: 'Intervalles : trier par FIN croissante + test O(1) `d[j] ≥ derniereFin` ⇒ O(n log n). ACM (n−1 arêtes) : Kruskal (arêtes triées sans cycle) / Prim (8 villages = 10,4). Stations-service : s’arrêter ssi reste < d[i+1] en Θ(k). Huffman Fibonacci : peigne de hauteur n−1 (gain 30 bits pour n=8).',
    keywords: 'glouton intervalle kruskal prim acm station huffman fibonacci canonique prefixe',
  },
  {
    tab: 'glouton-dp',
    title: 'Programmation Dynamique : PLSSC (Mémoïsation)',
    tag: 'Feuille 9',
    tex: 'L[i] = 1 + \\max(\\{0\\}\\cup\\{L[j] \\mid j>i,\\, S[j]>S[i]\\})',
    text: 'Sans mémoire : Θ(2^n) (pire cas : suite croissante). Avec mémoïsation (si L[j]=0 alors calculer L[j]) : O(n²) temps, Θ(n) espace ! Attention : appeler sur TOUS les i ∈ [1..n] non calculés et prendre max L[i].',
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
        (m) => m.title.toLowerCase().includes(q) || m.text.toLowerCase().includes(q) || m.keywords.includes(q)
      );
    }
    return ASD3_MEMO_ITEMS.filter((m) => m.tab === tab);
  }, [q, tab]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div onClick={onClose} className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px]" />
      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-white dark:bg-slate-950 border-l border-sky-200/80 dark:border-slate-800 shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-5 py-4 bg-sky-50/70 dark:bg-slate-900/90">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white shadow-sm">
              <BookMarked className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white truncate">
                Mémo Express — ASD 3 (F.S.T. Nantes)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Complexités, ABR, Rotations AVL, DAG/Havel-Hakimi, Gloutons, Huffman &amp; PLSSC · Échap pour fermer
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            aria-label="Fermer le mémo"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="border-b border-slate-200 dark:border-slate-800 px-5 py-3 space-y-3 bg-white dark:bg-slate-950">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher (ex : DROTG, Havel-Hakimi, Kruskal, Huffman, PLSSC, Coupure…)"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 pl-9 pr-8 py-2 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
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
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    tab === t.id
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-sky-400'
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
              className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <span className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-700 dark:text-sky-300">
                  {item.tag}
                </span>
              </div>
              {item.tex && (
                <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-950/70 px-3 py-2 overflow-x-auto">
                  <MathFormula block tex={item.tex} />
                </div>
              )}
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.text}
              </p>
            </section>
          ))}
          {visible.length === 0 && (
            <p className="py-10 text-center text-sm text-slate-400">
              Aucun résultat pour « {query} » dans le Mémo ASD 3.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
