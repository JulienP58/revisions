import React from 'react';
import {
  Callout,
  CodeBlock,
  FormulaCard,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { Cloze } from '../../Cloze';

export const PfSheet4: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 01 - Listes polymorphes & Occurs-check */}
    <SectionHeading
      id="p4-listes"
      num="01"
      title="Listes polymorphes ('a list), Constructeurs & Occurs-check"
      subtitle="TD 4 Ex 1 — Structure chaînée immuable, associativité de :: et erreur cyclique"
    />

    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
      Une liste OCaml est une liste simplement chaînée homogène et immuable, construite avec <code>[]</code> (vide) et{' '}
      <code>::</code> (<em>Cons</em>, associatif à <strong>droite</strong>) :{' '}
      <code>1 :: 2 :: 3 :: []</code> ≡ <code>1 :: (2 :: (3 :: []))</code> ≡ <code>[1; 2; 3]</code>.
    </p>

    <Callout type="trap" title="Les 2 pièges classiques sur les listes (TD 4 Ex 1)">
      <ul className="list-disc pl-4 space-y-1.5">
        <li>
          <strong>Point-virgule vs Virgule :</strong> <code>[1; 2; 3] : int list</code>, alors que{' '}
          <code>[1, 2, 3] : (int * int * int) list</code> (une liste à UN seul élément qui est un triplet) !
        </li>
        <li>
          <strong>Occurs-check (<code>let f3 x y = x :: y :: x</code>) :</strong> dans <code>x :: (y :: x)</code>,{' '}
          <code>x</code> doit être à la fois un élément <code>'a</code> et une liste <code>'a list</code> ⇒{' '}
          <Cloze active={cloze}>
            équation cyclique <code>'a = 'a list</code>, <strong>rejetée par OCaml !</strong>
          </Cloze>
        </li>
      </ul>
    </Callout>

    {/* 02 - Complexités & Récursion terminale sur listes */}
    <SectionHeading
      id="p4-complexite"
      num="02"
      title="Fonctions classiques, Complexité & Optimisation O(n²) → O(n)"
      subtitle="TD 4 Ex 2 — Maîtriser le coût de ::, @ et l'accumulateur sur renverse"
    />

    <SheetTable
      headers={['Opération / Fonction', 'Type', 'Temps (pire cas)', 'Pile (optimisée)', 'Remarque clé']}
      monoCols={[0, 1, 2, 3]}
      rows={[
        ['x :: l', "'a -> 'a list -> 'a list", 'O(1)', 'O(1)', 'Ajout en tête instantané'],
        ['longueur l', "'a list -> int", 'O(n)', 'O(1)', 'Terminale avec accumulateur acc'],
        [
          'concatene l1 l2 (l1 @ l2)',
          "'a list -> 'a list -> 'a list",
          <Cloze key="c1" active={cloze}>O(|l1|)</Cloze>,
          'O(|l1|)',
          'Ne dépend PAS de |l2| (l2 partagée)',
        ],
        ['recherche l x', "'a list -> 'a -> bool", 'O(n)', 'O(1)', 'Court-circuit O(1) si trouvé en tête !'],
        ['recherche_indice l x', "'a list -> 'a -> int option", 'O(n)', 'O(1)', 'Renvoie Some i ou None'],
        [
          'renverse (naïve : q @ [t])',
          "'a list -> 'a list",
          <Cloze key="c2" active={cloze}>O(n²)</Cloze>,
          'O(n)',
          'À PROSCRIRE : somme 0+1+...+(n-1)',
        ],
        [
          'renverse (accumulateur)',
          "'a list -> 'a list",
          <Cloze key="c3" active={cloze}>O(n)</Cloze>,
          'O(1)',
          'Uniquement des (t :: acc) en O(1) !',
        ],
      ]}
    />

    <WorkedExample
      tag="TD 4 Ex 2 Q5"
      title="Passer de renverse O(n²) à renverse O(n) récursive terminale"
      prompt={
        <p>
          Écrire la version optimale en temps <code>O(n)</code> et pile <code>O(1)</code> de{' '}
          <code>renverse : 'a list -&gt; 'a list</code>, et tracer son exécution sur <code>[1; 2; 3]</code>.
        </p>
      }
    >
      <CodeBlock
        label="OCaml — renverse optimale"
        langColor="text-amber-200"
        code={`let renverse l =
  let rec aux acc = function
    | [] -> acc
    | t :: q -> aux (t :: acc) q
  in
  aux [] l

(* Trace sur [1; 2; 3] :
   aux []        [1; 2; 3]
-> aux [1]       [2; 3]
-> aux [2; 1]    [3]
-> aux [3; 2; 1] []
-> [3; 2; 1]   (3 opérations :: en O(1), pile O(1) !) *)`}
      />
    </WorkedExample>

    {/* 03 - Itérateurs List.map, fold_left, fold_right */}
    <SectionHeading
      id="p4-iterateurs"
      num="03"
      title="Itérateurs d’ordre supérieur : List.map, fold_left & fold_right"
      subtitle="TD 4 Ex 3 — Signatures, sens de parenthésage, terminale vs non terminale et limite sur recherche"
    />

    <div className="grid gap-3 md:grid-cols-2">
      <FormulaCard
        title="List.fold_left (récursive terminale, pile O(1))"
        tex="\text{fold\_left}\; f\; v\; [a_1; a_2; a_3] = f\,(f\,(f\; v\; a_1)\; a_2)\; a_3"
        cloze={cloze}
        accent="text-emerald-700 dark:text-emerald-400"
        note={
          <>
            Type : <code>('a -&gt; 'b -&gt; 'a) -&gt; 'a -&gt; 'b list -&gt; 'a</code>. Ordre : <code>f</code>,{' '}
            <strong>acc initial <code>v</code></strong>, liste <code>l</code>.
          </>
        }
      />
      <FormulaCard
        title="List.fold_right (NON terminale, pile O(n))"
        tex="\text{fold\_right}\; f\; [a_1; a_2; a_3]\; v = f\; a_1\,(f\; a_2\,(f\; a_3\; v))"
        cloze={cloze}
        accent="text-rose-700 dark:text-rose-400"
        note={
          <>
            Type : <code>('a -&gt; 'b -&gt; 'b) -&gt; 'a list -&gt; 'b -&gt; 'b</code>. ATTENTION :{' '}
            <strong>liste <code>l</code> AVANT <code>v</code></strong> !
          </>
        }
      />
    </div>

    <WorkedExample
      tag="TD 4 Ex 3 Q2 & Q4"
      title="Les 5 fonctions classiques via itérateurs + leurs réimplémentations"
      prompt={
        <p>
          Écrire <code>somme</code>, <code>decale</code>, <code>longueur</code>, <code>concatene</code> et{' '}
          <code>recherche</code> avec <code>List.map</code> / <code>fold_left</code> / <code>fold_right</code>, puis
          réimplémenter ces trois itérateurs.
        </p>
      }
    >
      <CodeBlock
        label="OCaml — TD 4 Ex 3"
        langColor="text-amber-200"
        code={`(* Applications (Q2) *)
let somme l       = List.fold_left ( + ) 0 l
let decale l      = List.map (fun x -> x + 1) l
let longueur l    = List.fold_left (fun acc _ -> acc + 1) 0 l
let concatene l1 l2 = List.fold_right (fun x acc -> x :: acc) l1 l2
let recherche x l = List.fold_left (fun acc y -> acc || y = x) false l

(* Réimplémentations (Q4) *)
let rec mon_map f = function
  | [] -> []
  | t :: q -> f t :: mon_map f q

let rec mon_fold_left f v = function
  | [] -> v
  | t :: q -> mon_fold_left f (f v t) q   (* terminale ! *)

let rec mon_fold_right f l v =
  match l with
  | [] -> v
  | t :: q -> f t (mon_fold_right f q v)  (* non terminale ! *)`}
      />
      <Callout type="trap" title="Efficacité de recherche via fold_left (TD 4 Ex 3 Q3)">
        <p>
          <code>recherche</code> écrite avec <code>fold_left</code> (ou <code>fold_right</code>) n’est{' '}
          <strong>PAS toujours optimale</strong> : même si <code>x</code> est le tout premier élément,{' '}
          <Cloze active={cloze}>
            <code>fold_left</code> parcourt obligatoirement TOUTE la liste (toujours <code>&Theta;(n)</code>)
          </Cloze>
          , alors qu’une récursion directe s’arrête en <code>O(1)</code> dès que <code>t = x</code> !
        </p>
      </Callout>
    </WorkedExample>

    {/* 04 - Gestion du Tas (Examen 2022) */}
    <SectionHeading
      id="p4-tas"
      num="04"
      title="Gestion de la mémoire du Tas (Extrait Examen 2e session 2022)"
      subtitle="TD 4 Ex 4 — Liste triée de zones libres (int * int) list : verifie, alloue & libere"
    />

    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
      Chaque zone libre est un couple <code>(adresse, taille)</code> couvrant l’intervalle{' '}
      <code>[adresse, adresse + taille[</code>. La liste est triée par adresses croissantes : ex.{' '}
      <code>[(10, 120); (240, 10); (300, 2000)]</code>.
    </p>

    <SheetTable
      headers={['Fonction', 'Cas particuliers OBLIGATOIRES à l’examen']}
      monoCols={[0]}
      rows={[
        [
          'verifie l',
          'Liste vide [] → true ; singleton [(a, t)] → a >= 0 && t > 0 ; deux blocs (a1,t1)::(a2,t2)::q → a1+t1 <= a2 ET appel récursif sur ((a2,t2)::q) (NE PAS oublier (a2,t2) !).',
        ],
        [
          'alloue taille l',
          'taille <= 0 → invalid_arg ; [] → failwith "Mémoire insuffisante" ; t = taille → SUPPRIMER le bloc (renvoyer q, pas de taille 0 !) ; t > taille → (a + taille, t - taille) :: q.',
        ],
        [
          'libere adr t l',
          'Chevauchement avec zone déjà libre → invalid_arg ; fusion à gauche (a + ta = adr) ; fusion à droite (adr + t = a_suiv) ; DOUBLE fusion simultanée (recolle 3 blocs en 1) !',
        ],
      ]}
    />

    <MiniExercise
      title="Comparer fold_left et fold_right sur (-)"
      prompt={
        <p>
          Calculer à la main <code>List.fold_left (-) 10 [1; 2; 3]</code> et{' '}
          <code>List.fold_right (-) [1; 2; 3] 10</code>.
        </p>
      }
      solution={
        <div className="space-y-1.5">
          <p>
            • <code>fold_left (-) 10 [1; 2; 3]</code> = <code>((10 - 1) - 2) - 3</code> = <code>(9 - 2) - 3</code> ={' '}
            <strong>4</strong>.
          </p>
          <p>
            • <code>fold_right (-) [1; 2; 3] 10</code> = <code>1 - (2 - (3 - 10))</code> ={' '}
            <code>1 - (2 - (-7))</code> = <code>1 - 9</code> = <strong>-8</strong>.
          </p>
        </div>
      }
    />
  </div>
);
