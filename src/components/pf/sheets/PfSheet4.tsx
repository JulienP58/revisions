import React from 'react';
import {
  Callout,
  CodeBlock,
  CourseBlock,
  FormulaCard,
  KeyPointsList,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { Cloze } from '../../Cloze';

export const PfSheet4: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-10">
    {/* 01 - Listes polymorphes & Occurs-check */}
    <section className="space-y-5">
      <SectionHeading
        id="p4-listes"
        num="01"
        title="Listes polymorphes (’a list), constructeurs et occurs-check"
        subtitle="TD 4, exercice 1 — Comprendre la représentation chaînée immuable des listes OCaml et éviter les erreurs de syntaxe et de typage."
      />

      <CourseBlock title="Comment est représentée une liste en OCaml ?">
        <p>
          En OCaml, le type <code>'a list</code> représente une <strong>liste simplement chaînée, homogène et
          immuable</strong> : tous ses éléments possèdent obligatoirement le même type <code>'a</code>, et l’on ne
          modifie jamais une liste en place (chaque opération construit une nouvelle liste qui partage en mémoire la
          queue de l’ancienne).
        </p>
        <p>
          Toute liste est construite à l’aide de exactement deux constructeurs : la liste vide <code>[]</code>, et
          l’opérateur infixe <code>::</code> (appelé <em>cons</em>), qui ajoute un élément en tête d’une liste en temps
          constant. L’opérateur <code>::</code> est <strong>associatif à droite</strong> : ainsi, écrire{' '}
          <code>1 :: 2 :: 3 :: []</code> revient exactement à <code>1 :: (2 :: (3 :: []))</code>, qui s’abrège en{' '}
          <code>[1; 2; 3]</code>. Cette structure explique pourquoi l’accès et l’insertion en tête sont immédiats, alors
          que l’accès à la fin nécessite de parcourir toute la chaîne.
        </p>
      </CourseBlock>

      <Callout type="trap" title="Les 2 pièges classiques sur les listes (TD 4, exercice 1)">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>Confondre le point-virgule et la virgule :</strong> les éléments d’une liste sont séparés par des{' '}
            <strong>points-virgules</strong>, comme dans <code>[1; 2; 3] : int list</code>. Si vous utilisez des
            virgules (<code>[1, 2, 3]</code>), OCaml construit une liste d’un seul élément contenant un triplet, de type{' '}
            <code>(int * int * int) list</code>.
          </li>
          <li>
            <strong>L’erreur d’occurs-check (<code>let f3 x y = x :: y :: x</code>) :</strong> comme <code>::</code>{' '}
            associe à droite, l’expression se lit <code>x :: (y :: x)</code>. Le second <code>x</code> (à droite de{' '}
            <code>::</code>) doit être une liste <code>'a list</code>, tandis que le premier <code>x</code> (à gauche)
            doit être un élément de type <code>'a</code>. Cela engendre{' '}
            <Cloze active={cloze}>
              l’équation cyclique <code>'a = 'a list</code>, qui est <strong>rejetée par l’occurs-check d’OCaml</strong>
            </Cloze>
            .
          </li>
        </ul>
      </Callout>
    </section>

    {/* 02 - Complexités & Récursion terminale sur listes */}
    <section className="space-y-5">
      <SectionHeading
        id="p4-complexite"
        num="02"
        title="Fonctions classiques, complexité et optimisation O(n²) → O(n)"
        subtitle="TD 4, exercice 2 — Choisir les bonnes primitives pour éviter les concaténations répétées et rendre les parcours récursifs terminaux."
      />

      <CourseBlock title="Pourquoi la concaténation répétée est-elle catastrophique sur les listes ?">
        <p>
          Contrairement à <code>x :: l</code> qui alloue une seule cellule en temps <code>O(1)</code>, la concaténation{' '}
          <code>l1 @ l2</code> doit reconstruire intégralement toutes les cellules de la liste gauche <code>l1</code>{' '}
          pour raccorder son dernier maillon à <code>l2</code> (qui, elle, est partagée telle quelle). Le coût de{' '}
          <code>l1 @ l2</code> vaut donc <strong><code>O(|l1|)</code></strong> et ne dépend pas de la taille de{' '}
          <code>l2</code>.
        </p>
        <p>
          Une fonction naïve qui renverse une liste en écrivant <code>renverse q @ [t]</code> paie successivement{' '}
          <code>(n - 1) + (n - 2) + … + 1</code> opérations, soit une complexité quadratique <code>O(n²)</code> ! Pour
          retrouver un temps linéaire <code>O(n)</code> et une pile constante <code>O(1)</code>, on introduit un{' '}
          <strong>accumulateur</strong> dans lequel on empile chaque tête avec <code>t :: acc</code> au fil du parcours.
        </p>
      </CourseBlock>

      <SheetTable
        headers={['Opération ou fonction', 'Signature', 'Temps (pire cas)', 'Pile (optimisée)', 'Explication clé']}
        monoCols={[0, 1, 2, 3]}
        rows={[
          [
            'x :: l',
            "'a -> 'a list -> 'a list",
            'O(1)',
            'O(1)',
            'Ajoute instantanément une nouvelle tête sans copier la queue l.',
          ],
          [
            'longueur l',
            "'a list -> int",
            'O(n)',
            'O(1)',
            'Parcourt chaque maillon une fois ; pile O(1) grâce à un accumulateur entier.',
          ],
          [
            'concatene l1 l2 (l1 @ l2)',
            "'a list -> 'a list -> 'a list",
            <Cloze key="c1" active={cloze}>O(|l1|)</Cloze>,
            'O(|l1|)',
            'Recopie uniquement les maillons de l1 ; l2 est partagée en mémoire sans copie.',
          ],
          [
            'recherche l x',
            "'a list -> 'a -> bool",
            'O(n)',
            'O(1)',
            'S’arrête en O(1) dès que l’élément est trouvé en tête (court-circuit).',
          ],
          [
            'recherche_indice l x',
            "'a list -> 'a -> int option",
            'O(n)',
            'O(1)',
            'Maintient un compteur d’indice en accumulateur et renvoie Some i ou None.',
          ],
          [
            'renverse (naïve : q @ [t])',
            "'a list -> 'a list",
            <Cloze key="c2" active={cloze}>O(n²)</Cloze>,
            'O(n)',
            'À proscrire : chaque appel recopie la liste inversée partielle via @.',
          ],
          [
            'renverse (accumulateur)',
            "'a list -> 'a list",
            <Cloze key="c3" active={cloze}>O(n)</Cloze>,
            'O(1)',
            'Effectue exactement n ajouts en tête (t :: acc) en O(1) et une récursion terminale.',
          ],
        ]}
      />

      <WorkedExample
        tag="TD 4 · Exercice 2 (Question 5)"
        title="Passer de la version quadratique à la version optimale de renverse"
        prompt={
          <p>
            Écrivez la version récursive terminale optimale (temps <code>O(n)</code>, pile <code>O(1)</code>) de la
            fonction <code>renverse : 'a list -&gt; 'a list</code>, puis tracez pas à pas son exécution sur{' '}
            <code>[1; 2; 3]</code>.
          </p>
        }
      >
        <CodeBlock
          label="OCaml — renverse linéaire et récursive terminale"
          langColor="text-amber-200"
          code={`let renverse l =
  let rec aux acc = function
    | [] -> acc
    | t :: q -> aux (t :: acc) q
  in
  aux [] l

(* Trace complète sur [1; 2; 3] :
   aux []        [1; 2; 3]
-> aux [1]       [2; 3]
-> aux [2; 1]    [3]
-> aux [3; 2; 1] []
-> [3; 2; 1]   (exactement 3 opérations :: en O(1), et pile constante O(1)) *)`}
        />
      </WorkedExample>
    </section>

    {/* 03 - Itérateurs List.map, fold_left, fold_right */}
    <section className="space-y-5">
      <SectionHeading
        id="p4-iterateurs"
        num="03"
        title="Itérateurs d’ordre supérieur : List.map, fold_left et fold_right"
        subtitle="TD 4, exercice 3 — Factoriser les schémas de parcours de listes tout en maîtrisant les différences de parenthésage et de complexité."
      />

      <CourseBlock title="Pourquoi utiliser des fonctions d’ordre supérieur sur les listes ?">
        <p>
          La grande majorité des traitements sur les listes suivent deux grands patrons récurrents :{' '}
          <strong>transformer</strong> chaque élément individuellement en conservant la structure (c’est le rôle de{' '}
          <code>List.map</code>), ou <strong>réduire / agréger</strong> toute la liste en une valeur unique à partir
          d’une valeur initiale (c’est le rôle des <em>folds</em>, <code>List.fold_left</code> et{' '}
          <code>List.fold_right</code>).
        </p>
        <p>
          Il est crucial de ne jamais confondre <code>fold_left</code> et <code>fold_right</code> : au-delà de l’ordre
          de leurs arguments, <strong><code>List.fold_left</code> est récursive terminale</strong> (elle parcourt la
          liste de gauche à droite en accumulant au fur et à mesure, en pile <code>O(1)</code>), tandis que{' '}
          <strong><code>List.fold_right</code> n’est pas récursive terminale</strong> (elle empile tous les appels
          jusqu’à la fin de la liste avant de combiner les résultats de droite à gauche, en pile <code>O(n)</code>, ce
          qui la rend utile pour reconstruire une liste dans le bon ordre avec <code>::</code>).
        </p>
      </CourseBlock>

      <div className="grid gap-4 md:grid-cols-2">
        <FormulaCard
          title="List.fold_left (récursive terminale, pile O(1))"
          tex="\text{fold\_left}\; f\; v\; [a_1; a_2; a_3] = f\,(f\,(f\; v\; a_1)\; a_2)\; a_3"
          cloze={cloze}
          accent="text-emerald-700 dark:text-emerald-400"
          note={
            <>
              Signature : <code>('a -&gt; 'b -&gt; 'a) -&gt; 'a -&gt; 'b list -&gt; 'a</code>. Ordre des paramètres : la
              fonction <code>f</code>, puis l’<strong>accumulateur initial <code>v</code></strong>, puis la liste{' '}
              <code>l</code>.
            </>
          }
        />
        <FormulaCard
          title="List.fold_right (non terminale, pile O(n))"
          tex="\text{fold\_right}\; f\; [a_1; a_2; a_3]\; v = f\; a_1\,(f\; a_2\,(f\; a_3\; v))"
          cloze={cloze}
          accent="text-rose-700 dark:text-rose-400"
          note={
            <>
              Signature : <code>('a -&gt; 'b -&gt; 'b) -&gt; 'a list -&gt; 'b -&gt; 'b</code>. Attention à l’ordre
              inversé des arguments : la <strong>liste <code>l</code> vient avant la valeur initiale <code>v</code></strong>.
            </>
          }
        />
      </div>

      <WorkedExample
        tag="TD 4 · Exercice 3 (Questions 2 et 4)"
        title="Exprimer 5 fonctions classiques par itérateurs et réimplémenter map / fold"
        prompt={
          <p>
            Écrivez <code>somme</code>, <code>decale</code> (qui ajoute 1 à chaque élément), <code>longueur</code>,{' '}
            <code>concatene</code> et <code>recherche</code> à l’aide de <code>List.map</code>,{' '}
            <code>List.fold_left</code> et <code>List.fold_right</code>, puis réimplémentez vous-même ces trois
            itérateurs.
          </p>
        }
      >
        <CodeBlock
          label="OCaml — Applications et réimplémentations des itérateurs (TD 4, Ex 3)"
          langColor="text-amber-200"
          code={`(* 1. Applications des itérateurs (Question 2) *)
let somme l         = List.fold_left ( + ) 0 l
let decale l        = List.map (fun x -> x + 1) l
let longueur l      = List.fold_left (fun acc _ -> acc + 1) 0 l
let concatene l1 l2 = List.fold_right (fun x acc -> x :: acc) l1 l2
let recherche x l   = List.fold_left (fun acc y -> acc || y = x) false l

(* 2. Réimplémentations manuelles (Question 4) *)
let rec mon_map f = function
  | [] -> []
  | t :: q -> f t :: mon_map f q

let rec mon_fold_left f v = function
  | [] -> v
  | t :: q -> mon_fold_left f (f v t) q   (* appel récursif terminal *)

let rec mon_fold_right f l v =
  match l with
  | [] -> v
  | t :: q -> f t (mon_fold_right f q v)  (* appel non terminal : f attend le retour *)`}
        />
        <Callout type="trap" title="Limite d’efficacité de recherche écrite avec fold_left (TD 4, exercice 3 Q3)">
          <p>
            Bien que concise, la fonction <code>recherche</code> écrite avec <code>List.fold_left</code> (ou{' '}
            <code>List.fold_right</code>) n’est <strong>pas optimale en temps dans le meilleur cas</strong>. Même si
            l’élément recherché se trouve tout au début de la liste,{' '}
            <Cloze active={cloze}>
              <code>fold_left</code> parcourt obligatoirement l’intégralité de la liste en temps toujours{' '}
              <code>&Theta;(n)</code>
            </Cloze>
            , alors qu’une fonction récursive directe retourne <code>true</code> immédiatement en <code>O(1)</code> dès
            que <code>t = x</code>.
          </p>
        </Callout>
      </WorkedExample>
    </section>

    {/* 04 - Gestion du Tas (Examen 2022) */}
    <section className="space-y-5">
      <SectionHeading
        id="p4-tas"
        num="04"
        title="Étude de cas : gestion de la mémoire du tas (Examen 2022)"
        subtitle="TD 4, exercice 4 — Manipuler une liste triée de zones libres (int * int) list avec rigueur sur les cas limites."
      />

      <CourseBlock title="Modélisation de la mémoire libre par une liste de couples">
        <p>
          Dans ce sujet classique d’examen, l’état de la mémoire libre du tas est représenté par une liste de couples{' '}
          <code>(adresse, taille)</code> de type <code>(int * int) list</code>. Chaque couple décrit une zone contiguë
          couvrant l’intervalle semi-ouvert <code>[adresse, adresse + taille[</code>. Par invariant de structure, toutes
          les adresses sont positives ou nulles, toutes les tailles sont strictement positives, et la liste est triée
          par adresses strictement croissantes sans aucun chevauchement — par exemple{' '}
          <code>[(10, 120); (240, 10); (300, 2000)]</code>.
        </p>
      </CourseBlock>

      <KeyPointsList
        title="Les cas limites indispensables pour chaque fonction de gestion du tas"
        items={[
          {
            lead: 'verifie l (contrôle de l’invariant)',
            text: (
              <span>
                Une liste vide <code>[]</code> est valide (<code>true</code>) ; un singleton <code>[(a, t)]</code> exige{' '}
                <code>a &gt;= 0 &amp;&amp; t &gt; 0</code> ; pour deux blocs consécutifs{' '}
                <code>(a1, t1) :: (a2, t2) :: q</code>, il faut vérifier <code>a1 &gt;= 0 &amp;&amp; t1 &gt; 0</code>{' '}
                et <code>a1 + t1 &lt;= a2</code>, puis lancer l’appel récursif sur <strong><code>(a2, t2) :: q</code></strong>{' '}
                (ne surtout pas sauter le second bloc <code>(a2, t2)</code> !).
              </span>
            ),
          },
          {
            lead: 'alloue taille l (stratégie First-Fit)',
            text: (
              <span>
                Si <code>taille &lt;= 0</code>, lever <code>invalid_arg</code> ; si la liste est vide (aucune zone assez
                grande), lever <code>failwith "Mémoire insuffisante"</code>. Lorsque le premier bloc suffisant a une
                taille <strong>exactement égale</strong> à la demande (<code>t = taille</code>), il faut le{' '}
                <strong>supprimer entièrement</strong> (renvoyer <code>q</code>, jamais un bloc de taille 0). S’il est
                strictement plus grand (<code>t &gt; taille</code>), on le remplace par{' '}
                <code>(a + taille, t - taille) :: q</code>.
              </span>
            ),
          },
          {
            lead: 'libere adr t l (insertion triée avec fusion de blocs adjacents)',
            text: (
              <span>
                Si le bloc rendu chevauche une zone déjà libre, lever <code>invalid_arg</code>. Une fois inséré à sa
                place triée, il faut gérer trois cas de recollement : la <strong>fusion à gauche</strong> si{' '}
                <code>a_prec + t_prec = adr</code>, la <strong>fusion à droite</strong> si{' '}
                <code>adr + t = a_suiv</code>, et surtout la <strong>double fusion simultanée</strong> lorsque la zone
                libérée comble exactement l’espace entre deux zones libres (les 3 blocs fusionnent alors en un seul).
              </span>
            ),
          },
        ]}
      />

      <MiniExercise
        title="Comparer le parenthésage de fold_left et fold_right sur la soustraction (-)"
        prompt={
          <p>
            Évaluez à la main, en faisant apparaître toutes les parenthèses intermédiaires, les deux expressions{' '}
            <code>List.fold_left (-) 10 [1; 2; 3]</code> et <code>List.fold_right (-) [1; 2; 3] 10</code>.
          </p>
        }
        solution={
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Avec <code>fold_left</code> (associatif à gauche) :</strong>{' '}
              <code>((10 - 1) - 2) - 3</code> = <code>(9 - 2) - 3</code> = <code>7 - 3</code> = <strong>4</strong>.
            </li>
            <li>
              <strong>Avec <code>fold_right</code> (associatif à droite) :</strong>{' '}
              <code>1 - (2 - (3 - 10))</code> = <code>1 - (2 - (-7))</code> = <code>1 - 9</code> = <strong>-8</strong>.
            </li>
          </ul>
        }
      />
    </section>
  </div>
);
