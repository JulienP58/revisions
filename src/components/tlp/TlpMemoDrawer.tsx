import React, { useEffect, useMemo, useState } from 'react';
import { BookMarked, Search, X } from 'lucide-react';
import { MathFormula } from '../MathText';

type MemoTab = 'relations' | 'induction' | 'unification' | 'reecriture';

interface MemoItem {
  tab: MemoTab;
  title: string;
  tag: string;
  tex?: string;
  points: string[];
  keywords: string;
}

const MEMO_ITEMS: MemoItem[] = [
  {
    tab: 'relations',
    title: 'Équivalence, Préordre et Relation d’ordre',
    tag: 'TD 1 · Définitions',
    tex: '\\text{Équiv} = \\text{Réf}+\\text{Sym}+\\text{Trans} \\quad|\\quad \\text{Préordre} = \\text{Réf}+\\text{Trans} \\quad|\\quad \\text{Ordre} = \\text{Réf}+\\text{Antisym}+\\text{Trans}',
    points: [
      'Une relation d’équivalence partitionne l’ensemble en classes disjointes, tandis qu’un préordre ne vérifie que la réflexivité et la transitivité (sans antisymétrie).',
      'Pour réfuter l’antisymétrie, il suffit d’exhiber deux éléments distincts x ≠ y tels que x R y et y R x simultanément (par exemple deux objets distincts ayant la même valeur numérique).',
    ],
    keywords: 'equivalence preordre ordre reflexive symetrique antisymetrique transitive',
  },
  {
    tab: 'relations',
    title: 'Treillis et monotonie des bornes inf / sup',
    tag: 'TD 1 · Treillis',
    tex: 'E_1 \\subseteq E_2 \\;(E_1 \\neq \\emptyset) \\implies \\inf(E_2) \\le \\inf(E_1) \\le \\sup(E_1) \\le \\sup(E_2)',
    points: [
      'Un ensemble ordonné est un treillis lorsque toute paire {x, y} possède à la fois une borne inférieure (plus grand minorant) et une borne supérieure (plus petit majorant).',
      'Attention : posséder un plus petit élément et un plus grand élément ne suffit pas à former un treillis (le motif en croix d, e < b, c détruit inf{b, c} et sup{d, e}).',
    ],
    keywords: 'treillis inf sup borne superieure inferieure hasse sablier croix monotonie',
  },
  {
    tab: 'relations',
    title: 'Ordre bien-fondé, dense et bien-ordonné',
    tag: 'TD 1 · Ex 1.8',
    tex: '\\text{Bien-ordonné} \\iff \\text{Totalement ordonné} \\;\\land\\; \\text{Bien-fondé}',
    points: [
      'Un ordre est bien-fondé lorsqu’il n’existe aucune chaîne infinie strictement décroissante.',
      'Exemples clés : (ℚ, ≤) est dense mais n’est pas bien-fondé (suite 1/n) ; l’ordre lexicographique pur sur les mots Σ* n’est ni bien-fondé (b ≻ ab ≻ aab ≻ …) ni dense (aucun mot entre a et aa).',
    ],
    keywords: 'bien fonde dense bien ordonne chaine decroissante lexicographique rationnels',
  },
  {
    tab: 'induction',
    title: 'Opérateur F, Théorème de Kleene & Induction structurelle',
    tag: 'TD 2 · Point fixe',
    tex: 'E = \\mu F = \\bigcup_{n \\in \\mathbb{N}} F^n(\\emptyset) \\qquad (F^0(\\emptyset)=\\emptyset,\\; F^1(\\emptyset)=\\text{Base})',
    points: [
      'L’itéré F^n(∅) contient exactement les éléments construits en au plus n − 1 étapes inductives, puisque F^1(∅) correspond aux cas de base.',
      'Dans le paradoxe des voitures (Ex 2.3), l’étape d’hérédité P(1) ⇒ P(2) échoue car deux ensembles d’une seule voiture sont disjoints et ne se chevauchent pas.',
      'Pour les arbres binaires de recherche définis inductivement (BinRech_E), il faut toujours écrire les gardes d’ordre sur les sous-arbres gauche et droit (ou vérifier qu’ils sont vides).',
    ],
    keywords: 'kleene point fixe operateur iteres base induction derivation voitures abr',
  },
  {
    tab: 'unification',
    title: 'Substitutions simultanées & Les 6 règles d’unification',
    tag: 'TD 3 · MGU',
    tex: '\\begin{aligned} \\text{(1) Trivial : } & t\\stackrel{?}{=}t \\leadsto \\text{effacer} \\\\ \\text{(2) Décomp : } & f(s_1..s_n)\\stackrel{?}{=}f(t_1..t_n) \\leadsto \\{s_i\\stackrel{?}{=}t_i\\} \\\\ \\text{(3) Clash : } & f(\\dots)\\stackrel{?}{=}g(\\dots)\\;(f\\neq g) \\leadsto \\bot \\\\ \\text{(4) Orient : } & t\\stackrel{?}{=}x\\;(t\\notin V) \\leadsto x\\stackrel{?}{=}t \\\\ \\text{(5) Occurs : } & x\\stackrel{?}{=}t\\;(x\\in\\mathrm{Var}(t), x\\neq t) \\leadsto \\bot \\\\ \\text{(6) Élim : } & x\\stackrel{?}{=}t \\leadsto \\text{substituer } x\\mapsto t \\text{ ailleurs dans } E \\end{aligned}',
    points: [
      'Une substitution s’applique toujours simultanément : les variables introduites par la substitution ne sont jamais re-substituées. La composition (τ ∘ σ)(x) = τ̂(σ(x)) s’effectue de droite à gauche (σ puis τ).',
      'En forme résolue, aucune variable située à gauche d’une équation n’apparaît dans un terme à droite ; le résultat est l’unificateur le plus général (MGU), unique à un renommage bijectif près.',
    ],
    keywords: 'unification mgu upg trivial decomposition clash orientation occurs check cyclicite elimination forme resolue substitution',
  },
  {
    tab: 'reecriture',
    title: 'Terminaison, Lemme de Newman & Church-Rosser',
    tag: 'TD 4 · Réécriture',
    tex: '\\text{Terminant} \\;\\land\\; \\text{Localement confluent} \\xRightarrow{\\text{Newman}} \\text{Confluent (Convergent)} \\implies (u\\leftrightarrow^* v \\iff \\mathrm{NF}(u)=\\mathrm{NF}(v))',
    points: [
      'Pour prouver la terminaison, on construit soit un morphisme additif h vers (ℕ, >) décroissant strictement sur chaque règle, soit on utilise l’ordre bien-fondé length-lex (longueur d’abord, puis ordre lexicographique) pour les règles de permutation comme ba ↪ ab.',
      'Piège du Lemme de Newman : sans l’hypothèse de terminaison, un système localement confluent n’est pas nécessairement confluent (contre-exemple c ← a ⇄ b → d).',
      'La confluence locale se vérifie en calculant toutes les paires critiques (chevauchements des membres gauches) et en vérifiant que chacune rejoint un terme commun.',
    ],
    keywords: 'newman confluence locale paire critique church rosser convergent forme normale terminaison length lex peano derivee',
  },
];

export const TlpMemoDrawer: React.FC<{ open: boolean; onClose: () => void }> = ({
  open,
  onClose,
}) => {
  const [tab, setTab] = useState<MemoTab>('unification');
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
      return MEMO_ITEMS.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.points.some((p) => p.toLowerCase().includes(q)) ||
          m.keywords.includes(q)
      );
    }
    return MEMO_ITEMS.filter((m) => m.tab === tab);
  }, [q, tab]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div onClick={onClose} className="fixed inset-0 bg-zinc-950/50 backdrop-blur-[2px]" />
      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-white dark:bg-[#0d0d10] border-l border-zinc-200 dark:border-zinc-800 shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 px-5 py-4 bg-zinc-50/90 dark:bg-zinc-900/80">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white shadow-xs">
              <BookMarked className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-zinc-950 dark:text-white truncate">
                Mémo Règles &amp; Théorèmes — TLP (XLG5IU140)
              </h2>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                Relations, Kleene, 6 Règles d’Unification &amp; Newman · Échap pour fermer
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
              placeholder="Rechercher (ex : Newman, occurs-check, Kleene, treillis, length-lex, clash…)"
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-9 pr-8 py-2 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-teal-500 focus:outline-none"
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
                { id: 'relations' as MemoTab, label: 'TD 1 · Relations' },
                { id: 'induction' as MemoTab, label: 'TD 2 · Kleene' },
                { id: 'unification' as MemoTab, label: 'TD 3 · 6 Règles Unif' },
                { id: 'reecriture' as MemoTab, label: 'TD 4 · Newman' },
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
                <span className="rounded-md border border-teal-500/25 bg-teal-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-teal-700 dark:text-teal-300 shrink-0">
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
              Aucun résultat pour « {query} » dans le Mémo TLP.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
