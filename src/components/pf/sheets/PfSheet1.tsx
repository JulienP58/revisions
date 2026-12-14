import React from 'react';
import {
  Callout,
  CodeBlock,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { Cloze } from '../../Cloze';

export const PfSheet1: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 01 - Déclarations, Portée & Masquage */}
    <SectionHeading
      id="p1-portee"
      num="01"
      title="Déclarations globales vs locales, Immuabilité & Masquage"
      subtitle="TD 1 Ex 1 — Tout comprendre sur let, let ... in et le shadowing"
    />

    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
      En OCaml, on ne « modifie » pas de variables : on crée des <strong>liaisons immuables</strong> entre un
      identifiant et une valeur. L’évaluation est <strong>stricte</strong> (le membre droit est évalué
      immédiatement).
    </p>

    <SheetTable
      headers={['Forme syntaxique', 'Nature', 'Portée (visibilité)', 'Effet sur l’environnement']}
      monoCols={[0]}
      rows={[
        [
          'let x = e',
          'Déclaration globale (top-level)',
          <Cloze key="g" active={cloze}>De la ligne suivante jusqu’à la fin du fichier (ou masquage)</Cloze>,
          'Enrichit durablement l’environnement global',
        ],
        [
          'let x = e1 in e2',
          'Expression locale',
          <Cloze key="l" active={cloze}>Uniquement à l’intérieur de e2</Cloze>,
          'N’existe plus après e2 (encapsulation propre)',
        ],
        [
          'let x = 4 ... let x = 10',
          'Masquage (shadowing)',
          'Le nouveau x cache l’ancien à partir de sa déclaration',
          <Cloze key="s" active={cloze}>L’ancien x n’est PAS modifié ; les variables déjà calculées gardent leur valeur</Cloze>,
        ],
      ]}
    />

    <Callout type="trap" title="Piège classique TD 1 Ex 1 Q4 : let largeur = 10 ne change PAS aire !">
      <p>
        Si on écrit <code>let largeur = 4</code>, <code>let hauteur = largeur + 1</code>,{' '}
        <code>let aire = largeur * hauteur</code> (donc <code>aire = 20</code>), puis{' '}
        <code>let largeur = 10</code> et <code>let aire2 = aire</code> :
      </p>
      <p>
        <Cloze active={cloze}>
          <strong><code>aire2</code> vaut toujours 20 !</strong>
        </Cloze>{' '}
        OCaml n’est ni un tableur ni un langage impératif à variables mutables par défaut : <code>aire</code> a déjà
        été évaluée à l’entier <code>20</code>, et <code>let largeur = 10</code> crée une <em>nouvelle</em> liaison
        indépendante.
      </p>
    </Callout>

    <WorkedExample
      tag="TD 1 · Style A vs Style B"
      title="Comparer portée globale et portée locale"
      prompt={
        <p>
          On calcule l’aire d’un rectangle <code>4 × 5</code> en version globale (A) ou locale (B), puis on ajoute la
          ligne <code>let perimetre = 2 * (largeur + hauteur)</code>. Est-elle acceptée dans chaque version ?
        </p>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <CodeBlock
          label="Version A (globale)"
          langColor="text-amber-200"
          code={`let largeur = 4
let hauteur = largeur + 1
let aire = largeur * hauteur
(* perimetre : ACCEPTEE = 18 *)
let perimetre = 2 * (largeur + hauteur)`}
        />
        <CodeBlock
          label="Version B (locale)"
          langColor="text-orange-200"
          code={`let aire =
  let largeur = 4 in
  let hauteur = largeur + 1 in
  largeur * hauteur
(* perimetre : ERREUR Unbound value largeur ! *)`}
        />
      </div>
      <p>
        <strong>Bilan :</strong> la version A expose <code>largeur</code> et <code>hauteur</code> pour les réutiliser
        plus tard (mais pollue l’espace global) ; la version B n’expose qu’une seule variable globale{' '}
        <code>aire : int = 20</code> (meilleure encapsulation).
      </p>
    </WorkedExample>

    {/* 02 - Types de base, Opérateurs & Chaînes */}
    <SectionHeading
      id="p1-types-ops"
      num="02"
      title="Types de base, Opérateurs stricts, Couples & Chaînes"
      subtitle="Zéro conversion implicite en OCaml : chaque type possède ses propres opérateurs"
    />

    <SheetTable
      headers={['Type OCaml', 'Littéraux / Constructeurs', 'Opérateurs & fonctions clés', 'Piège à éviter']}
      monoCols={[0, 1, 2]}
      rows={[
        ['int', '0, 42, -7', '+  -  *  /  mod', 'Pas de mélange avec float (3 +. 2. est FAUX)'],
        ['float', '0., 3.14, -2.5', '+.  -.  *.  /.  sqrt', 'Ne jamais oublier le point sur 3. et sur *.'],
        ['bool', 'true, false', '&&  ||  not  =  <>  <  <=', 'not 0 est une ERREUR (0 n’est pas un bool)'],
        ['char', "'a', 'Z', '.'", 'Char.code, Char.chr', "Guillemets simples ≠ string ; 'a' ^ \"b\" est FAUX"],
        ['string', '"Ada", ""', '^  s.[i]  String.make 1 c  String.length', 's.[0] renvoie un char, pas un string !'],
        ['unit', '()', 'print_int, print_string, print_newline ()', 'e1 ; e2 attend e1 : unit'],
        ['t1 * t2', '(h, m), (1, "ok")', 'fst, snd, ou let (h, m) = c in ...', 'Parenthèses pour un couple : (int * int)'],
      ]}
    />

    <WorkedExample
      tag="TD 1 Ex 2"
      title="Écrire une fonction avec déclarations locales : initiales & heures_minutes"
      prompt={
        <p>
          Écrire <code>initiales prenom nom</code> (ex. <code>initiales "Ada" "Lovelace" = "A.L."</code>) et{' '}
          <code>heures_minutes s</code> convertissant des secondes en couple <code>(heures, minutes)</code>, chacune
          avec au moins une déclaration locale.
        </p>
      }
    >
      <CodeBlock
        label="OCaml — TD 1 Ex 2"
        langColor="text-amber-200"
        code={`(* initiales : string -> string -> string *)
let initiales prenom nom =
  let p = String.make 1 prenom.[0] in
  let n = String.make 1 nom.[0] in
  p ^ "." ^ n ^ "."

(* heures_minutes : int -> int * int *)
let heures_minutes s =
  let total_min = s / 60 in
  (total_min / 60, total_min mod 60)`}
      />
      <p>
        Remarque : <code>prenom.[0]</code> extrait le 1<sup>er</sup> caractère (type <code>char</code>), que{' '}
        <code>String.make 1</code> transforme en <code>string</code> afin de pouvoir le concaténer avec <code>^</code>.
      </p>
    </WorkedExample>

    {/* 03 - Fonctions, Séquence & Récursion */}
    <SectionHeading
      id="p1-rec"
      num="03"
      title="Conditionnelle, Séquence (;) & Premières récursions (let rec)"
      subtitle="TD 1 Ex 3 — Boucler fonctionnellement et abstraire par une propriété p : int -> bool"
    />

    <div className="grid gap-3 md:grid-cols-2">
      <Callout type="method" title="Patron de boucle récursive de 1 à n">
        <p>
          Pour remplacer un <code>for i = 1 to n</code> en style purement fonctionnel, on écrit une fonction locale{' '}
          <code>let rec aux i = ...</code> :
        </p>
        <ul className="list-disc pl-4 space-y-1">
          <li>
            <strong>Cas d’arrêt :</strong> quand <code>i &gt; n</code>, on retourne <code>()</code> (pour un affichage)
            ou l’accumulateur <code>acc</code> (pour un comptage).
          </li>
          <li>
            <strong>Pas récursif :</strong> traiter <code>i</code>, puis appeler <code>aux (i + 1)</code>.
          </li>
        </ul>
      </Callout>

      <Callout type="trap" title="Deux pièges mortels sur if ... then et ;">
        <ul className="list-disc pl-4 space-y-1.5">
          <li>
            <strong>Un <code>if c then e</code> sans <code>else</code> exige <code>e : unit</code> !</strong> Il vaut{' '}
            <code>if c then e else ()</code>.
          </li>
          <li>
            <strong>Priorité de <code>;</code> :</strong> toujours regrouper plusieurs effets de bord par{' '}
            <code>(e1; e2)</code> ou <code>begin e1; e2 end</code> à l’intérieur d’un <code>then</code> ou{' '}
            <code>else</code> !
          </li>
        </ul>
      </Callout>
    </div>

    <WorkedExample
      tag="TD 1 Ex 3 Q5–Q6"
      title="Généraliser par l’ordre supérieur : affiche_prop & compte_prop"
      prompt={
        <p>
          Écrire <code>affiche_prop p n</code> qui affiche tous les entiers de <code>1</code> à <code>n</code>{' '}
          vérifiant le prédicat <code>p : int -&gt; bool</code>, puis <code>compte_prop p n</code> qui renvoie leur
          nombre.
        </p>
      }
    >
      <CodeBlock
        label="OCaml — Ordre supérieur + Récursion terminale"
        langColor="text-amber-200"
        code={`(* affiche_prop : (int -> bool) -> int -> unit *)
let affiche_prop p n =
  let rec aux i =
    if i <= n then begin
      if p i then (print_int i; print_newline ());
      aux (i + 1)
    end
  in
  aux 1

(* compte_prop : (int -> bool) -> int -> int *)
let compte_prop p n =
  let rec aux i acc =
    if i > n then acc
    else aux (i + 1) (if p i then acc + 1 else acc)
  in
  aux 1 0

(* Exemples d'utilisation *)
let affiche_pairs n = affiche_prop (fun k -> k mod 2 = 0) n`}
      />
    </WorkedExample>

    <MiniExercise
      title="Année bissextile & Somme des chiffres"
      prompt={
        <p>
          1) Quelle est la valeur de <code>est_bissextile 1900</code> et de <code>est_bissextile 2000</code> ?<br />
          2) Écrire la fonction récursive <code>somme_chiffres : int -&gt; int</code> qui renvoie la somme des chiffres
          décimaux d’un entier positif <code>k</code> (ex. <code>somme_chiffres 142 = 7</code>).
        </p>
      }
      solution={
        <div className="space-y-2">
          <p>
            1) <code>1900</code> est divisible par 4 et par 100 mais pas par 400 ⇒ <strong>false</strong>.{' '}
            <code>2000</code> est divisible par 400 ⇒ <strong>true</strong>.
          </p>
          <CodeBlock
            langColor="text-emerald-200"
            code={`let rec somme_chiffres k =
  if k < 10 then k
  else (k mod 10) + somme_chiffres (k / 10)`}
          />
          <p>
            Trace sur <code>142</code> : <code>2 + somme_chiffres 14 = 2 + (4 + somme_chiffres 1) = 2 + 4 + 1 = 7</code>.
          </p>
        </div>
      }
    />
  </div>
);
