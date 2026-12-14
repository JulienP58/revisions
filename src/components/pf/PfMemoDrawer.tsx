import React, { useEffect, useMemo, useState } from 'react';
import { BookMarked, Search, X } from 'lucide-react';

type PfMemoTab = 'bases' | 'eval' | 'types' | 'listes';

interface PfMemoItem {
  tab: PfMemoTab;
  title: string;
  tag: string;
  code?: string;
  points: string[];
  keywords: string;
}

const PF_MEMO_ITEMS: PfMemoItem[] = [
  {
    tab: 'bases',
    title: 'Opérateurs stricts, séquence (;) et conditionnelle',
    tag: 'TD 1',
    code: `int    : +  -  *  /  mod          float : +.  -.  *.  /.  sqrt
string : ^  s.[i]  String.make 1 c
if c then (e1; e2)                (* parenthèses obligatoires autour de ; *)`,
    points: [
      'OCaml n’effectue aucune conversion implicite entre types : il faut utiliser les opérateurs dédiés aux flottants (+., *.) et convertir explicitement un caractère c en chaîne grâce à String.make 1 c.',
      'Une instruction conditionnelle if c then e sans branche else équivaut à if c then e else () et impose donc que l’expression e soit de type unit.',
      'Sans parenthèses (ou bloc begin ... end), une séquence if c then e1; e2 exécute e2 systématiquement, quelle que soit la valeur de c.',
    ],
    keywords: 'int float string char bool operateurs conversion make concatenation let in portee sequence if else unit',
  },
  {
    tab: 'eval',
    title: 'Évaluation stricte, fermetures lexicales & récursion terminale',
    tag: 'TD 2',
    code: `let y = 8
let f x = y + x           (* capture y ↦ 8 dans la fermeture *)
let y = 3                 (* masquage sans effet sur f *)
let z = f 9               (* vaut 17, et non 12 *)
let myRandom () = Random.int 100   (* thunk unit -> int *)`,
    points: [
      'En OCaml, la portée est lexicale (statique) : une fonction capture l’environnement existant au moment de sa définition. Redéfinir une variable plus tard crée un masquage qui ne modifie jamais les fermetures déjà construites.',
      'Puisque l’évaluation est stricte, pour exécuter un effet de bord (comme Random.int) à chaque appel, il faut encapsuler l’expression dans une fonction prenant () (type unit -> int).',
      'Une fonction récursive est terminale lorsqu’elle ne réalise plus aucun calcul après son appel récursif ; son exécution s’effectue alors en espace de pile constant O(1).',
    ],
    keywords: 'fermeture closure portee lexicale statique shadowing environnement evaluation stricte random unit thunk recursion terminale syracuse',
  },
  {
    tab: 'types',
    title: 'Inférence Hindley-Milner, Variants & Monade option',
    tag: 'TD 3',
    code: `fun f x -> f (f x)      : ('a -> 'a) -> 'a -> 'a
fun f g x -> g (f x)    : ('a -> 'b) -> ('b -> 'c) -> 'a -> 'c
type 'a option = None | Some of 'a
let bind x f = match x with None -> None | Some a -> f a`,
    points: [
      'La flèche des types fonctionnels (->) est associative à droite, et les variables de type polymorphes s’écrivent \'a, \'b, \'c.',
      'L’algorithme d’inférence rejette toute contrainte cyclique par occurs-check (par exemple fun x y -> x :: y :: x imposerait \'a = \'a list).',
      'Dans un type somme (variant), les noms de constructeurs commencent toujours par une majuscule (None, Some, Point2D). La fonction bind : \'a option -> (\'a -> \'b option) -> \'b option permet de composer proprement des fonctions partielles.',
    ],
    keywords: 'inference type polymorphisme erreur occurs check variant type somme option some none bind compose map_filter',
  },
  {
    tab: 'listes',
    title: 'Listes, complexités & Itérateurs (map, fold_left, fold_right)',
    tag: 'TD 4',
    code: `List.map        : ('a -> 'b) -> 'a list -> 'b list
List.fold_left  : ('a -> 'b -> 'a) -> 'a -> 'b list -> 'a   (* terminale *)
List.fold_right : ('a -> 'b -> 'b) -> 'a list -> 'b -> 'b   (* liste avant init *)`,
    points: [
      'L’ajout en tête x :: l est en temps constant O(1), alors que la concaténation l1 @ l2 recopie intégralement l1 en O(|l1|). Pour inverser une liste en O(n) et pile O(1), on utilise un accumulateur plutôt que q @ [t] (qui est en O(n²)).',
      'Attention au piège syntaxique : [1; 2; 3] est une liste de trois entiers (int list), alors que [1, 2, 3] est une liste d’un seul triplet ((int * int * int) list).',
      'List.fold_left est récursive terminale et parcourt toute la liste sans arrêt anticipé (Θ(n)) ; List.fold_right place la liste avant la valeur initiale et permet d’écrire concatene l1 l2 en une ligne.',
    ],
    keywords: 'liste cons :: @ concatene renverse complexite accumulateur map fold_left fold_right iterateur tas memoire alloue libere',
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
          m.points.some((p) => p.toLowerCase().includes(q)) ||
          (m.code && m.code.toLowerCase().includes(q)) ||
          m.keywords.includes(q)
      );
    }
    return PF_MEMO_ITEMS.filter((m) => m.tab === tab);
  }, [q, tab]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div onClick={onClose} className="fixed inset-0 bg-zinc-950/50 backdrop-blur-[2px]" />
      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-white dark:bg-[#0d0d10] border-l border-zinc-200 dark:border-zinc-800 shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 px-5 py-4 bg-zinc-50/90 dark:bg-zinc-900/80">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-600 text-white shadow-xs">
              <BookMarked className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-zinc-950 dark:text-white truncate">
                Mémo Express — OCaml (XLG5IU150)
              </h2>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                Opérateurs, Fermetures, Inférence, option &amp; Listes · Échap pour fermer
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
              placeholder="Rechercher (ex : closure, fold_right, bind, occurs-check, renverse…)"
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-9 pr-8 py-2 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-orange-500 focus:outline-none"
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
                { id: 'bases' as PfMemoTab, label: 'TD 1 · Bases' },
                { id: 'eval' as PfMemoTab, label: 'TD 2 · Eval & Closures' },
                { id: 'types' as PfMemoTab, label: 'TD 3 · Types & option' },
                { id: 'listes' as PfMemoTab, label: 'TD 4 · Listes & Fold' },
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
                <span className="rounded-md border border-orange-500/25 bg-orange-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-orange-700 dark:text-orange-300 shrink-0">
                  {item.tag}
                </span>
              </div>
              {item.code && (
                <pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-[#0c0c0f] p-3 font-mono text-xs text-amber-200 leading-relaxed">
                  <code>{item.code}</code>
                </pre>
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
              Aucun résultat pour « {query} » dans le Mémo OCaml.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
