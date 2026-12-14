import React, { useEffect, useMemo, useState } from 'react';
import { BookMarked, Search, X } from 'lucide-react';
import { MathFormula } from '../MathText';

type Bd3MemoTab = 'algebre' | 'norm' | 'opt-bplus' | 'trans';

interface Bd3MemoItem {
  tab: Bd3MemoTab;
  title: string;
  tag: string;
  tex?: string;
  text: string;
  keywords: string;
}

const BD3_MEMO_ITEMS: Bd3MemoItem[] = [
  {
    tab: 'algebre',
    title: '5 Opérations de base & Opérations dérivées',
    tag: 'Algèbre',
    tex: '\\text{Base} = \\{\\pi, \\sigma, \\cup, -, \\times\\} \\quad|\\quad R\\cap S = R-(R-S) \\quad|\\quad R\\ltimes S = \\pi_R(R\\bowtie S)',
    text: 'Degré δ(R) = nb d’attributs ; Cardinalité |R| = nb de tuples. Jointures externes : R •⋈ S (LEFT), R ⋈• S (RIGHT), R •⋈• S (FULL).',
    keywords: 'algebre projection selection union difference produit cartesien jointure semi degre cardinalite',
  },
  {
    tab: 'algebre',
    title: 'Patrons SQL : Division & LEFT JOIN',
    tag: 'SQL TD 1',
    text: 'Division (« sur TOUS les projets ») : double NOT EXISTS. LEFT JOIN : filtrer la table de droite dans le ON (ou une sous-requête), JAMAIS dans le WHERE sinon les NULL disparaissent !',
    keywords: 'sql division not exists left join where on group by having',
  },
  {
    tab: 'norm',
    title: 'Axiomes d’Armstrong & Règles dérivées',
    tag: 'DF',
    tex: '\\text{Réf}: Y\\subseteq X\\Rightarrow X\\to Y \\;;\\; \\text{Aug}: X\\to Y\\Rightarrow XZ\\to YZ \\;;\\; \\text{Pseudo-trans}: X\\to Y, WY\\to Z\\Rightarrow XW\\to Z',
    text: 'Méthode clés : L = attributs jamais à droite (obligatoires dans toute clé). Si L+ = U, L est l’unique clé !',
    keywords: 'armstrong reflexivite augmentation transitivite union pseudo decomposition cle fermeture',
  },
  {
    tab: 'norm',
    title: '1FN, 2FN, 3FN, FNBCK & Bernstein vs Décomposition',
    tag: 'Normalisation',
    tex: '\\text{Heath (SPI)}: (R_1\\cap R_2)\\to R_1 \\lor (R_1\\cap R_2)\\to R_2 \\quad|\\quad \\text{SPDF}: (\\bigcup DF_i)^+ = DF^+',
    text: '3FN : tolère non-clé → partie de clé. FNBCK : toute partie gauche non triviale est super-clé. Bernstein garantit 3FN + SPI + SPDF (penser à ajouter une clé globale si absente !). Décomposition garantit FNBCK + SPI (peut perdre des DF).',
    keywords: '1fn 2fn 3fn fnbck bernstein decomposition spi spdf heath perte information',
  },
  {
    tab: 'opt-bplus',
    title: 'Coûts des opérateurs & Sélectivité Sσ',
    tag: 'Optimisation',
    tex: 'S_{A=v}=\\frac{1}{nd(A)} \\;;\\; S_{\\land}=S_1 S_2 \\;;\\; S_{\\lor}=S_1+S_2-S_1 S_2 \\;;\\; |R\\bowtie S|_{\\text{FK}\\to\\text{PK}}=|R|',
    text: 'Sélection séq O(n), B+ O(log n). Proj. sans tri O(n), avec tri O(n log n). Boucles O(n·m), +index O(n log m). Tri-fusion O(n log n + m log m), déjà triées O(n+m). Toujours pousser σ puis π avant ⋈ !',
    keywords: 'cout optimisation selectivite tri fusion boucles imbriquees volume octets statistiques',
  },
  {
    tab: 'opt-bplus',
    title: 'Arbres B+ (Garcia-Molina, ordre n clés / bloc)',
    tag: 'Arbre B+',
    tex: '\\text{Max ptrs}=n+1 \\;;\\; \\text{Min: Racine } 2,\\; \\text{Interne } \\lceil(n+1)/2\\rceil,\\; \\text{Feuille } \\lfloor(n+1)/2\\rfloor \\;;\\; k\\cdot n + p(n+1)\\le B',
    text: 'Routage : clé k égale au séparateur part à DROITE (≥). Split feuille = Copy-Up (clé reste en feuille). Split interne/racine = Push-Up. Index secondaire = forcément DENSE !',
    keywords: 'arbre b+ index primaire secondaire dense clairseme pointeurs split copy up push up 8192 1023',
  },
  {
    tab: 'trans',
    title: 'ACID, Conflits & 3 Niveaux de Cohérence',
    tag: 'ACID',
    tex: '\\text{Conflits} : EE\\;(\\text{Perte màj, Niv.1}),\\; EL\\;(\\text{Lecture sale, Niv.2}),\\; LE\\;(\\text{Non-reprod., Niv.3})',
    text: 'Lecture–Lecture n’est JAMAIS un conflit ! Graphe de dépendances acyclique ⇔ conflit-sérialisable (ordre topologique = séquentiel équivalent).',
    keywords: 'acid atomicite coherence isolation durabilite conflit serialisable graphe dependances niveau',
  },
  {
    tab: 'trans',
    title: 'Protocoles 2PL, S-2PL & Interblocages (QAQ)',
    tag: 'Concurrence',
    text: '2PL (vp/ve + aucune acquisition après la 1re libération) : conflit-sérialisable, mais NON recouvrable (cascades) + deadlocks. S-2PL (libère tout au COMMIT/ABORT) : sérialisable + recouvrable + zéro cascade, mais deadlocks possibles. Cycle dans QAQ ⇒ ABORT victime + relance !',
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
        (m) => m.title.toLowerCase().includes(q) || m.text.toLowerCase().includes(q) || m.keywords.includes(q)
      );
    }
    return BD3_MEMO_ITEMS.filter((m) => m.tab === tab);
  }, [q, tab]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div onClick={onClose} className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px]" />
      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-white dark:bg-slate-950 border-l border-violet-200/80 dark:border-slate-800 shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-5 py-4 bg-violet-50/70 dark:bg-slate-900/90">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white shadow-sm">
              <BookMarked className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white truncate">
                Mémo Express — Bases de Données 3 (XLG5IU280)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Algèbre, Armstrong, 3FN/FNBC, Coûts, Arbres B+, ACID & 2PL/S-2PL · Échap pour fermer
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
              placeholder="Rechercher (ex : Bernstein, Heath, B+, 1023, tri-fusion, S-2PL, QAQ…)"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 pl-9 pr-8 py-2 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none"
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
                { id: 'algebre' as Bd3MemoTab, label: 'Algèbre & SQL' },
                { id: 'norm' as Bd3MemoTab, label: 'DF, 3FN & FNBC' },
                { id: 'opt-bplus' as Bd3MemoTab, label: 'Coûts & B+' },
                { id: 'trans' as Bd3MemoTab, label: 'ACID & 2PL' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    tab === t.id
                      ? 'bg-violet-600 text-white shadow-xs'
                      : 'border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-violet-400'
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
                <span className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-violet-700 dark:text-violet-300">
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
              Aucun résultat pour « {query} » dans le Mémo BD3.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
