import React, { useEffect, useMemo, useState } from 'react';
import { BookMarked, Search, X } from 'lucide-react';

type PfMemoTab = 'bases' | 'eval' | 'types' | 'listes';

interface PfMemoItem {
  tab: PfMemoTab;
  title: string;
  tag: string;
  code?: string;
  text: string;
  keywords: string;
}

const PF_MEMO_ITEMS: PfMemoItem[] = [
  {
    tab: 'bases',
    title: 'Opérateurs stricts (int / float / string / bool)',
    tag: 'TD 1',
    code: `int    : +  -  *  /  mod          float : +.  -.  *.  /.  sqrt
string : ^  s.[i]  String.make 1 c
bool   : &&  ||  not  =  <>  <  <=`,
    text: 'Aucune conversion implicite ! Utiliser float_of_int / int_of_float. Pour convertir un char c en string : String.make 1 c.',
    keywords: 'int float string char bool operateurs conversion make concatenation',
  },
  {
    tab: 'bases',
    title: 'Déclarations locales, séquence (;) & if sans else',
    tag: 'TD 1',
    code: `let x = e1 in e2          (* x visible uniquement dans e2 *)
if c then (e1; e2)        (* parenthèses OBLIGATOIRES autour de ; *)
if c then e               (* équivaut à if c then e else () ⇒ e : unit *)`,
    text: 'Sans parenthèses, `if c then e1; e2` exécute `e2` tout le temps ! Un `if` sans `else` exige une branche `then` de type `unit`.',
    keywords: 'let in portee sequence point virgule if else unit parenthese shadowing',
  },
  {
    tab: 'eval',
    title: 'Évaluation stricte, Masquage & Fermetures (Closures)',
    tag: 'TD 2',
    code: `let y = 8
let f x = y + x   (* f capture y ↦ 8 dans sa fermeture ! *)
let y = 3         (* nouveau y global : ne touche PAS f *)
let z = f 9       (* z = 8 + 9 = 17, PAS 12 ! *)`,
    text: 'Portée LEXICALE (statique) : une fonction fige l’environnement au moment de sa DÉFINITION. Redéfinir une variable plus tard crée un masquage sans effet sur les fermetures déjà créées.',
    keywords: 'fermeture closure portee lexicale statique shadowing environnement evaluation stricte',
  },
  {
    tab: 'eval',
    title: 'Effet de bord Random.int & Récursion terminale',
    tag: 'TD 2',
    code: `let myRandom () = Random.int 100  (* unit -> int : réévalué à chaque appel *)
(* Récursion terminale : pile O(1) *)
let rec syracuse m k =
  if k = 0 then m
  else syracuse (if m mod 2 = 0 then m / 2 else 3 * m + 1) (k - 1)`,
    text: 'Sans `()`, `let myRandom = Random.int 100` s’évalue une seule fois (`x = y`). Une fonction récursive terminale ne fait plus aucun calcul après son appel récursif ⇒ pile O(1).',
    keywords: 'random unit thunk recursion terminale tail syracuse application partielle',
  },
  {
    tab: 'types',
    title: 'Inférence Hindley-Milner & Pièges classiques',
    tag: 'TD 3',
    code: `fun x -> x                       : 'a -> 'a
fun x y -> x                     : 'a -> 'b -> 'a
fun f x -> f (f x)               : ('a -> 'a) -> 'a -> 'a
fun f g x -> g (f x)             : ('a -> 'b) -> ('b -> 'c) -> 'a -> 'c
fun f x -> let y = f x in (x, y) : ('a -> 'b) -> 'a -> 'a * 'b`,
    text: 'Erreurs classiques : `not 0`, `\'a\' ^ "bcd"`, `x *. 3`, `if (x = 3) then 2`, `x :: y :: x` (occurs-check `\'a = \'a list`). `->` associe à droite.',
    keywords: 'inference type polymorphisme erreur occurs check flèche associativite',
  },
  {
    tab: 'types',
    title: 'Variants (Types sommes) & Monade option',
    tag: 'TD 3',
    code: `type 'a option = None | Some of 'a
let bind x f = match x with None -> None | Some a -> f a
let compose f g x = bind (f x) g
let div_racine_option x y = compose (div_option x) racine_option y`,
    text: 'Constructeurs toujours en MAJUSCULE. `bind : \'a option -> (\'a -> \'b option) -> \'b option`. `map_filter : (\'a -> \'b option) -> \'a list -> \'b list`.',
    keywords: 'variant type somme point2d point3d option some none bind compose milewski map_filter',
  },
  {
    tab: 'listes',
    title: 'Listes, Complexités & Optimisation renverse',
    tag: 'TD 4',
    code: `x :: l                 (* O(1) — :: associe à DROITE *)
l1 @ l2                (* O(|l1|) — linéaire en l1 uniquement *)
(* renverse O(n) temps, O(1) pile — éviter q @ [t] qui est O(n²) ! *)
let renverse l =
  let rec aux acc = function [] -> acc | t :: q -> aux (t :: acc) q in
  aux [] l`,
    text: 'Attention : `[1; 2; 3]` est `int list`, mais `[1, 2, 3]` est `(int * int * int) list` !',
    keywords: 'liste cons :: @ concatene renverse complexite accumulateur o(n) o(n2)',
  },
  {
    tab: 'listes',
    title: 'Itérateurs List.map, fold_left, fold_right & Tas (Ex. 2022)',
    tag: 'TD 4',
    code: `List.map        : ('a -> 'b) -> 'a list -> 'b list
List.fold_left  : ('a -> 'b -> 'a) -> 'a -> 'b list -> 'a  (* terminale *)
List.fold_right : ('a -> 'b -> 'b) -> 'a list -> 'b -> 'b  (* liste avant v ! *)`,
    text: '`concatene l1 l2 = List.fold_right (fun x acc -> x :: acc) l1 l2`. `recherche` via `fold_left` est toujours Θ(n) (pas d’arrêt anticipé). Tas : dans `alloue`, supprimer le bloc si `t = taille` ; dans `libere`, gérer chevauchement + fusions gauche/droite/double !',
    keywords: 'map fold_left fold_right iterateur tas memoire verifie alloue libere fusion',
  },
];

export const PfMemoDrawer: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const [tab, setTab] = useState<PfMemoTab>('types');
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
      return PF_MEMO_ITEMS.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.text.toLowerCase().includes(q) ||
          (m.code && m.code.toLowerCase().includes(q)) ||
          m.keywords.includes(q)
      );
    }
    return PF_MEMO_ITEMS.filter((m) => m.tab === tab);
  }, [q, tab]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div onClick={onClose} className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px]" />
      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-white dark:bg-slate-950 border-l border-orange-200/80 dark:border-slate-800 shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-5 py-4 bg-orange-50/70 dark:bg-slate-900/90">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-600 text-white shadow-sm">
              <BookMarked className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white truncate">
                Mémo Express — OCaml (XLG5IU150)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Opérateurs, Fermetures, Inférence, option, map / fold & Tas · Échap pour fermer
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
              placeholder="Rechercher (ex : closure, fold_right, bind, occurs-check, renverse, libere…)"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 pl-9 pr-8 py-2 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none"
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
                { id: 'bases' as PfMemoTab, label: 'TD 1 · Bases' },
                { id: 'eval' as PfMemoTab, label: 'TD 2 · Eval & Closures' },
                { id: 'types' as PfMemoTab, label: 'TD 3 · Types & option' },
                { id: 'listes' as PfMemoTab, label: 'TD 4 · Listes & Fold' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    tab === t.id
                      ? 'bg-orange-600 text-white shadow-xs'
                      : 'border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-orange-400'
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
                <span className="rounded-lg border border-orange-500/30 bg-orange-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-orange-700 dark:text-orange-300">
                  {item.tag}
                </span>
              </div>
              {item.code && (
                <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3 font-mono text-xs text-amber-200 leading-relaxed">
                  <code>{item.code}</code>
                </pre>
              )}
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.text}
              </p>
            </section>
          ))}
          {visible.length === 0 && (
            <p className="py-10 text-center text-sm text-slate-400">
              Aucun résultat pour « {query} » dans le Mémo OCaml.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
