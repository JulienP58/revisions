import React, { useEffect, useMemo, useState } from 'react';
import { BookMarked, Search, X } from 'lucide-react';
import { MathFormula } from '../MathText';

type Bd3MemoTab = 'algebre' | 'norm' | 'opt-bplus' | 'trans';

interface Bd3MemoItem {
  tab: Bd3MemoTab;
  title: string;
  tag: string;
  tex?: string;
  points: string[];
  keywords: string;
}

const BD3_MEMO_ITEMS: Bd3MemoItem[] = [
  {
    tab: 'algebre',
    title: 'Les 5 opérations de base et les opérations dérivées',
    tag: 'Algèbre relationnelle',
    tex: '\\text{Base} = \\{\\pi, \\sigma, \\cup, -, \\times\\} \\quad|\\quad R\\cap S = R-(R-S) \\quad|\\quad R\\ltimes S = \\pi_R(R\\bowtie S)',
    points: [
      'L’algèbre relationnelle repose sur cinq opérations primitives : la projection (π), la sélection (σ), l’union (∪), la différence (−) et le produit cartésien (×). Toutes les autres opérations en sont dérivées.',
      'Le degré δ(R) désigne le nombre d’attributs (colonnes) d’une relation, tandis que sa cardinalité |R| désigne son nombre de tuples (lignes).',
      'La semi-jointure gauche R ⋉ S conserve uniquement les colonnes de R pour les lignes ayant au moins une correspondance dans S.',
    ],
    keywords: 'algebre projection selection union difference produit cartesien jointure semi degre cardinalite',
  },
  {
    tab: 'algebre',
    title: 'Patrons SQL avancés : Division & LEFT JOIN',
    tag: 'SQL · TD 1',
    points: [
      'La division relationnelle (« les employés travaillant sur tous les projets donnés ») se traduit en SQL par un double NOT EXISTS : il n’existe aucun projet visé pour lequel l’employé n’a pas travaillé.',
      'Avec un LEFT JOIN, tout filtre portant sur la table de droite doit être placé dans la clause ON (ou dans une sous-requête préalable), et jamais dans le WHERE : sinon les lignes complétées par NULL sont éliminées.',
    ],
    keywords: 'sql division not exists left join where on group by having',
  },
  {
    tab: 'norm',
    title: 'Axiomes d’Armstrong et recherche rapide des clés',
    tag: 'Dépendances fonctionnelles',
    tex: '\\text{Réf} : Y\\subseteq X\\Rightarrow X\\to Y \\;;\\; \\text{Aug} : X\\to Y\\Rightarrow XZ\\to YZ \\;;\\; \\text{Trans} : X\\to Y, Y\\to Z\\Rightarrow X\\to Z',
    points: [
      'Les trois axiomes d’Armstrong (réflexivité, augmentation, transitivité) forment un système complet qui permet de démontrer les règles dérivées : union, décomposition et pseudo-transitivité.',
      'Pour trouver les clés candidates, identifiez d’abord l’ensemble L des attributs qui n’apparaissent jamais à droite d’une dépendance fonctionnelle : ils appartiennent obligatoirement à toute clé. Si la fermeture L+ recouvre tous les attributs U, alors L est l’unique clé.',
    ],
    keywords: 'armstrong reflexivite augmentation transitivite union pseudo decomposition cle fermeture',
  },
  {
    tab: 'norm',
    title: 'Formes normales (1FN à FNBCK), Bernstein & Décomposition',
    tag: 'Normalisation',
    tex: '\\text{Heath (SPI)} : (R_1\\cap R_2)\\to R_1 \\lor (R_1\\cap R_2)\\to R_2 \\quad|\\quad \\text{SPDF} : (\\bigcup DF_i)^+ = DF^+',
    points: [
      'La 3FN tolère qu’un attribut non-clé détermine une partie d’une clé candidate ; la FNBCK (Boyce-Codd) l’interdit et exige que toute partie gauche d’une dépendance non triviale soit une super-clé.',
      'L’algorithme de synthèse de Bernstein garantit la 3FN, la préservation des dépendances (SPDF) et la décomposition sans perte d’information (SPI), à condition d’ajouter une relation contenant une clé globale si aucune n’en contient déjà une.',
      'L’algorithme de décomposition garantit toujours la FNBCK et la SPI, mais peut perdre certaines dépendances fonctionnelles.',
    ],
    keywords: '1fn 2fn 3fn fnbck bernstein decomposition spi spdf heath perte information',
  },
  {
    tab: 'opt-bplus',
    title: 'Optimisation de requêtes, sélectivité et coûts opérateurs',
    tag: 'Optimisation',
    tex: 'S_{A=v}=\\frac{1}{\\mathrm{nd}(A)} \\;;\\; S_{\\land}=S_1 S_2 \\;;\\; S_{\\lor}=S_1+S_2-S_1 S_2 \\;;\\; |R\\bowtie S|_{\\text{FK}\\to\\text{PK}}=|R|',
    points: [
      'En réécriture algébrique, la règle prioritaire consiste à descendre les sélections (σ) puis les projections (π) le plus bas possible dans l’arbre, avant les jointures, afin de réduire le volume intermédiaire en octets.',
      'Une sélection séquentielle coûte O(n) contre O(log n) avec un index B+. Une projection sans élimination de doublons coûte O(n), mais passe à O(n log n) si un tri est requis.',
      'Une jointure par boucles imbriquées coûte O(n·m) (ou O(n log m) avec un index), tandis que la jointure par tri-fusion coûte O(n log n + m log m), voire O(n + m) si les deux relations sont déjà triées.',
    ],
    keywords: 'cout optimisation selectivite tri fusion boucles imbriquees volume octets statistiques',
  },
  {
    tab: 'opt-bplus',
    title: 'Arbres B+ (Garcia-Molina, ordre n clés par bloc)',
    tag: 'Indexation',
    tex: '\\text{Max ptrs}=n+1 \\;;\\; \\text{Min : Racine } 2,\\; \\text{Interne } \\lceil(n+1)/2\\rceil,\\; \\text{Feuille } \\lfloor(n+1)/2\\rfloor \\;;\\; k\\cdot n + p(n+1)\\le B',
    points: [
      'Lors d’une recherche dans un arbre B+, une clé égale à un séparateur est toujours dirigée vers le sous-arbre droit (≥).',
      'En cas de débordement (split) d’une feuille, la clé médiane est copiée vers le parent (Copy-Up) afin de rester présente dans les feuilles chaînées. Pour un nœud interne, la clé médiane monte et quitte le nœud (Push-Up).',
      'Un index secondaire porte sur un attribut non trié dans le fichier de données : il doit donc obligatoirement être dense (une entrée par tuple).',
    ],
    keywords: 'arbre b+ index primaire secondaire dense clairseme pointeurs split copy up push up 8192 1023',
  },
  {
    tab: 'trans',
    title: 'Propriétés ACID, conflits & Sérialisabilité',
    tag: 'Transactions',
    tex: '\\text{Conflits} : \\text{EE (Perte màj, Niv. 1)},\\; \\text{EL (Lecture sale, Niv. 2)},\\; \\text{LE (Non-reprod., Niv. 3)}',
    points: [
      'Deux opérations sont en conflit lorsqu’elles appartiennent à deux transactions différentes, accèdent à la même donnée et qu’au moins une des deux est une écriture. Deux lectures (LL) ne créent donc jamais de conflit.',
      'Un ordonnancement concurrent est conflit-sérialisable si et seulement si son graphe de précédence (graphe des dépendances de conflits) ne contient aucun cycle ; tout ordre topologique fournit alors un ordonnancement séquentiel équivalent.',
    ],
    keywords: 'acid atomicite coherence isolation durabilite conflit serialisable graphe dependances niveau',
  },
  {
    tab: 'trans',
    title: 'Verrouillage à deux phases (2PL, S-2PL) & Interblocages (QAQ)',
    tag: 'Concurrence',
    points: [
      'Le protocole 2PL (phase croissante d’acquisition de verrous partagés/exclusifs suivie d’une phase décroissante de libération) garantit la conflit-sérialisabilité, mais n’empêche ni les annulations en cascade ni les interblocages.',
      'Le protocole 2PL strict (S-2PL) conserve tous les verrous jusqu’au COMMIT ou à l’ABORT : il garantit la sérialisabilité, la recouvrabilité et l’absence de cascades, mais reste exposé aux interblocages.',
      'Un interblocage (deadlock) se détecte par la présence d’un cycle dans le graphe « Qui Attend Quoi » (QAQ) ; le SGBD choisit alors une transaction victime qu’il annule (ABORT) puis relance.',
    ],
    keywords: '2pl s-2pl strict verrou partage exclusif recouvrable interblocage deadlock qaq qui attend quoi',
  },
];

export const Bd3MemoDrawer: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const [tab, setTab] = useState<Bd3MemoTab>('norm');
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
      return BD3_MEMO_ITEMS.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.points.some((p) => p.toLowerCase().includes(q)) ||
          m.keywords.includes(q)
      );
    }
    return BD3_MEMO_ITEMS.filter((m) => m.tab === tab);
  }, [q, tab]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div onClick={onClose} className="fixed inset-0 bg-zinc-950/50 backdrop-blur-[2px]" />
      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-white dark:bg-[#0d0d10] border-l border-zinc-200 dark:border-zinc-800 shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 px-5 py-4 bg-zinc-50/90 dark:bg-zinc-900/80">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white shadow-xs">
              <BookMarked className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-zinc-950 dark:text-white truncate">
                Mémo Express — Bases de Données 3 (XLG5IU280)
              </h2>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                Algèbre, Normalisation, Optimisation, B+ &amp; Transactions · Échap pour fermer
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
              placeholder="Rechercher (ex : Bernstein, Heath, B+, 1023, tri-fusion, S-2PL, QAQ…)"
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-9 pr-8 py-2 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none"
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
                { id: 'algebre' as Bd3MemoTab, label: 'Algèbre & SQL' },
                { id: 'norm' as Bd3MemoTab, label: 'DF, 3FN & FNBCK' },
                { id: 'opt-bplus' as Bd3MemoTab, label: 'Coûts & Arbres B+' },
                { id: 'trans' as Bd3MemoTab, label: 'ACID & 2PL' },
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
                <span className="rounded-md border border-violet-500/25 bg-violet-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-violet-700 dark:text-violet-300 shrink-0">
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
              Aucun résultat pour « {query} » dans le Mémo BD 3.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
