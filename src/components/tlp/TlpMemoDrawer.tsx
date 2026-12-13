import React, { useEffect, useMemo, useState } from 'react';
import { BookMarked, Search, X } from 'lucide-react';
import { MathFormula } from '../MathText';

type MemoTab = 'relations' | 'induction' | 'unification' | 'reecriture';

interface MemoItem {
  tab: MemoTab;
  title: string;
  tag: string;
  tex?: string;
  text: string;
  keywords: string;
}

const MEMO_ITEMS: MemoItem[] = [
  // Relations
  {
    tab: 'relations',
    title: 'Équivalence vs Préordre vs Ordre',
    tag: 'Définitions',
    tex: '\\text{Équiv} = \\text{Réf}+\\text{Sym}+\\text{Trans} \\quad|\\quad \\text{Préordre} = \\text{Réf}+\\text{Trans} \\quad|\\quad \\text{Ordre} = \\text{Réf}+\\text{Antisym}+\\text{Trans}',
    text: 'Réfuter l’antisymétrie : trouver x ≠ y tels que xRy et yRx (ex. |seg(2)|=|seg(3)|=5 ; (1,2) et (2,1) pour S+P).',
    keywords: 'equivalence preordre ordre reflexive symetrique antisymetrique transitive',
  },
  {
    tab: 'relations',
    title: 'Treillis & Monotonie inf / sup',
    tag: 'Treillis',
    tex: 'E_1 \\subseteq E_2 \\;(E_1 \\neq \\emptyset) \\implies \\inf(E_2) \\le \\inf(E_1) \\le \\sup(E_1) \\le \\sup(E_2)',
    text: 'Treillis : toute paire {x,y} a un inf et un sup. Piège Ex 1.5 : un min et un max ne suffisent PAS (motif en croix d,e < b,c).',
    keywords: 'treillis inf sup borne superieure inferieure hasse sablier croix monotonie',
  },
  {
    tab: 'relations',
    title: 'Ordre bien-fondé, dense & bien-ordonné',
    tag: 'Théorème Ex 1.8',
    tex: '\\text{Bien-ordonné} \\iff \\text{Totalement ordonné} \\;\\land\\; \\text{Bien-fondé}',
    text: 'Contre-exemples : (ℚ,≤) non bien-fondé (1/n) mais dense ((x+z)/2) ; lexico Σ* non bien-fondé (b ≻ ab ≻ aab ≻ …) et non dense (rien entre a et aa).',
    keywords: 'bien fonde dense bien ordonne chaine decroissante lexicographique rationnels',
  },
  // Induction
  {
    tab: 'induction',
    title: 'Opérateur F & Théorème de Kleene',
    tag: 'Point fixe',
    tex: 'E = \\mu F = \\bigcup_{n \\in \\mathbb{N}} F^n(\\emptyset) \\qquad (F^0(\\emptyset)=\\emptyset,\\; F^1(\\emptyset)=\\text{Base})',
    text: 'Piège classique : F^n(∅) contient les éléments construits en au plus n−1 étapes inductives ! Ex 2.1 : {±3^i | 0≤i≤n-1}. Ex 2.2 : {(2i,3j) | 0≤i+j≤n-1}.',
    keywords: 'kleene point fixe operateur iteres base induction derivation',
  },
  {
    tab: 'induction',
    title: 'Induction structurelle & Paradoxe k = 1',
    tag: 'Méthode',
    tex: '\\text{Base : } P(b) \\quad;\\quad \\text{Ind : } \\big(P(x_1)\\land\\dots\\land P(x_k)\\big) \\Rightarrow P(c)',
    text: 'Paradoxe des voitures (Ex 2.3) : P(1) ⇒ P(2) échoue car {v1} et {v2} sont disjoints (aucun chevauchement pour k = 1).',
    keywords: 'induction structurelle recurrence voitures paradoxe dyck crochets',
  },
  {
    tab: 'induction',
    title: 'Arbres Binaires de Recherche (Ex 2.6)',
    tag: 'Signatures',
    tex: '\\mathrm{elements}: \\mathrm{Bin}_E \\to \\mathcal{P}(E) \\qquad;\\qquad \\mathrm{plusPetitElement}: \\mathrm{BinRech}_E \\to E \\cup \\{\\diamond\\}',
    text: 'Dans BinRech_E, toujours écrire les gardes (a1 = △ ∨ e ≥ max(el(a1))) et (a2 = △ ∨ e ≤ min(el(a2))) ! Complexité O(hauteur) en descendant uniquement à gauche.',
    keywords: 'abr arbre binaire recherche elements pluspetitelement feuille signature',
  },
  // Unification
  {
    tab: 'unification',
    title: 'Substitution simultanée, Composition & Renommage',
    tag: 'Algèbre',
    tex: '\\mathrm{Dom}(\\sigma)=\\{x\\mid\\sigma(x)\\neq x\\} \\quad;\\quad (\\tau\\circ\\sigma)(x)=\\hat{\\tau}(\\sigma(x)) \\quad;\\quad \\sigma\\sim\\tau \\iff \\exists\\rho\\text{ bij.},\\; \\sigma=\\rho\\circ\\tau',
    text: 'SIMULTANÉE : les variables fraîchement introduites par σ ne sont PAS re-substituées ! Composition de droite à gauche (σ puis τ).',
    keywords: 'substitution simultanee domaine composition renommage bijection',
  },
  {
    tab: 'unification',
    title: 'Les 6 Règles de l’Algorithme d’Unification',
    tag: 'Algorithme',
    tex: '\\begin{aligned} \\text{(1) Trivial : } & t\\stackrel{?}{=}t \\leadsto \\text{effacer} \\\\ \\text{(2) Décomp : } & f(s_1..s_n)\\stackrel{?}{=}f(t_1..t_n) \\leadsto \\{s_i\\stackrel{?}{=}t_i\\} \\\\ \\text{(3) Clash : } & f(\\dots)\\stackrel{?}{=}g(\\dots)\\;(f\\neq g) \\leadsto \\bot \\\\ \\text{(4) Orient : } & t\\stackrel{?}{=}x\\;(t\\notin V) \\leadsto x\\stackrel{?}{=}t \\\\ \\text{(5) Occurs : } & x\\stackrel{?}{=}t\\;(x\\in\\mathrm{Var}(t), x\\neq t) \\leadsto \\bot \\\\ \\text{(6) Élim : } & x\\stackrel{?}{=}t \\leadsto \\text{substituer } x\\mapsto t \\text{ ailleurs dans } E \\end{aligned}',
    text: 'En forme résolue, aucune variable à gauche n’apparaît dans aucun terme à droite. Toute solution θ raffine le MGU : θ = τ ∘ σ_MGU.',
    keywords: 'unification mgu upg trivial decomposition clash orientation occurs check cyclicite elimination forme resolue',
  },
  // Réécriture
  {
    tab: 'reecriture',
    title: 'Terminaison : Morphisme compatible & Length-Lex',
    tag: 'Terminaison',
    tex: 'h(uv)=h(u)+h(v) \\land \\forall(l\\hookrightarrow r),\\; h(l)>h(r) \\implies \\text{termine}',
    text: 'Ex 4.1 : h(u)=|u|+|u|_b. Ex 4.9 : h(u)=|u|_b+2|u|_c. Pour les permutations (Ex 4.6 ba↪ab), utiliser l’ordre length-lexicographique ⊏ (taille puis lexico).',
    keywords: 'terminaison mesure morphisme monoide length lex lexicographique noetherien',
  },
  {
    tab: 'reecriture',
    title: 'Lemme de Newman & Church-Rosser',
    tag: 'Théorème clé',
    tex: '\\text{Terminant} \\;\\land\\; \\text{Localement confluent} \\xRightarrow{\\text{Newman}} \\text{Confluent (Convergent)} \\implies (u\\leftrightarrow^* v \\iff \\mathrm{NF}(u)=\\mathrm{NF}(v))',
    text: 'PIÈGE Ex 4.5 : sans terminaison, localement confluent ≠ confluent (c ← a ⇄ b → d). Vérifier la confluence locale via toutes les paires critiques (chevauchements).',
    keywords: 'newman confluence locale paire critique church rosser convergent forme normale',
  },
  {
    tab: 'reecriture',
    title: 'Peano (add, mul) & Dérivée formelle',
    tag: 'Ex 4.7 & 4.8',
    tex: '\\mathrm{mul}(\\mathrm{zero},y)\\hookrightarrow\\mathrm{zero} \\;;\\; \\mathrm{mul}(\\mathrm{succ}(x),y)\\hookrightarrow\\mathrm{add}(y,\\mathrm{mul}(x,y))',
    text: 'Dérivée : deriv(n)↪0 ; deriv(m·X^n)↪m·n·X^{n-1} ; deriv(P1+P2)↪deriv(P1)+deriv(P2) ; deriv(P1*P2)↪deriv(P1)*P2 + deriv(P2)*P1.',
    keywords: 'peano add mul succ zero derivee polynome',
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
          m.text.toLowerCase().includes(q) ||
          m.keywords.includes(q)
      );
    }
    return MEMO_ITEMS.filter((m) => m.tab === tab);
  }, [q, tab]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px]"
      />
      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-white dark:bg-slate-950 border-l border-teal-200/80 dark:border-slate-800 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-5 py-4 bg-teal-50/70 dark:bg-slate-900/90">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white shadow-sm">
              <BookMarked className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white truncate">
                Mémo Règles & Théorèmes — TLP (XLG5IU140)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Relations, Kleene, 6 Règles d’Unification, Mesures & Lemme de Newman · Échap pour fermer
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

        {/* Search + Tabs */}
        <div className="border-b border-slate-200 dark:border-slate-800 px-5 py-3 space-y-3 bg-white dark:bg-slate-950">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher (ex : Newman, occurs-check, Kleene, treillis, length-lex, clash…)"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 pl-9 pr-8 py-2 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none"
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
                { id: 'relations' as MemoTab, label: 'TD 1 · Relations' },
                { id: 'induction' as MemoTab, label: 'TD 2 · Kleene' },
                { id: 'unification' as MemoTab, label: 'TD 3 · 6 Règles Unif' },
                { id: 'reecriture' as MemoTab, label: 'TD 4 · Newman' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    tab === t.id
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-teal-400'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {visible.map((item) => (
            <section
              key={item.title}
              className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <span className="rounded-lg border border-teal-500/30 bg-teal-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-teal-700 dark:text-teal-300">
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
              Aucun résultat pour « {query} » dans le Mémo TLP.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
