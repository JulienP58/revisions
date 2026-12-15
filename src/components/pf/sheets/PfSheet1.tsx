import React from 'react';
import {
  Callout,
  CodeBlock,
  CourseBlock,
  KeyPointsList,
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
      subtitle="TD 1, Exercice 1 — Comprendre les liaisons let, let ... in, l’évaluation stricte et le shadowing"
    />

    <CourseBlock title="De la variable impérative à la liaison fonctionnelle immuable">
      <p>
        Lorsque l’on découvre la programmation fonctionnelle en OCaml après avoir pratiqué des langages impératifs
        comme C, Java ou Python, le premier changement de mentalité concerne la notion même de variable. En
        programmation impérative, une variable est une case mémoire dont le contenu évolue au fil du temps grâce à
        l’affectation. En OCaml, au contraire, on ne modifie pas la valeur d’une variable : on crée une{' '}
        <strong>liaison immuable</strong> entre un identifiant et une valeur, enregistrée dans un{' '}
        <strong>environnement</strong>.
      </p>
      <p>
        De plus, OCaml adopte une <strong>évaluation stricte</strong> (aussi appelée appel par valeur) : dès que vous
        écrivez <code>let x = e</code>, l’expression <code>e</code> placée à droite du signe égal est immédiatement
        évaluée en une valeur concrète, et c’est cette valeur qui est associée au nom <code>x</code>. Si une expression
        ultérieure réutilise le même nom avec un nouveau <code>let</code>, l’ancienne liaison n’est jamais écrasée en
        mémoire : elle est simplement <strong>masquée</strong> (<em>shadowing</em>) pour la suite du programme.
      </p>
    </CourseBlock>

    <KeyPointsList
      title="Les trois notions essentielles de portée à maîtriser"
      items={[
        {
          lead: 'Déclaration globale (let x = e)',
          text: (
            <>
              Elle ajoute durablement l’identifiant <code>x</code> à l’environnement global du fichier (ou du toplevel),
              depuis la ligne suivante jusqu’à la fin du fichier ou jusqu’à un éventuel masquage. Elle convient aux
              constantes et aux fonctions destinées à être réutilisées partout.
            </>
          ),
        },
        {
          lead: 'Déclaration locale (let x = e1 in e2)',
          text: (
            <>
              Il s’agit d’une <em>expression</em> à part entière qui évalue d’abord <code>e1</code>, lie son résultat au
              nom <code>x</code> uniquement pendant l’évaluation de <code>e2</code>, puis détruit cette visibilité dès
              que <code>e2</code> a rendu sa valeur. Elle garantit une encapsulation propre des calculs intermédiaires.
            </>
          ),
        },
        {
          lead: 'Masquage ou shadowing',
          text: (
            <>
              Redéclarer <code>let x = 10</code> après <code>let x = 4</code> crée une nouvelle liaison indépendante qui
              cache l’ancienne pour le code qui suit. Les variables déjà calculées à partir de l’ancien <code>x</code>{' '}
              conservent définitivement leur valeur initiale.
            </>
          ),
        },
      ]}
    />

    <SheetTable
      headers={['Forme syntaxique', 'Nature', 'Portée (visibilité)', 'Effet sur l’environnement']}
      monoCols={[0]}
      rows={[
        [
          'let x = e',
          'Déclaration globale (top-level)',
          <Cloze key="g" active={cloze}>
            De la ligne suivante jusqu’à la fin du fichier (ou jusqu’à un masquage)
          </Cloze>,
          'Elle enrichit durablement l’environnement global avec la nouvelle liaison.',
        ],
        [
          'let x = e1 in e2',
          'Expression locale',
          <Cloze key="l" active={cloze}>
            Uniquement à l’intérieur de l’expression e2
          </Cloze>,
          'La liaison disparaît après e2, ce qui évite de polluer l’espace global.',
        ],
        [
          'let x = 4 ... let x = 10',
          'Masquage (shadowing)',
          'Le nouveau nom x cache l’ancien à partir de sa ligne de déclaration.',
          <Cloze key="s" active={cloze}>
            L’ancien x n’est pas modifié : les variables déjà calculées gardent leur valeur.
          </Cloze>,
        ],
      ]}
    />

    <Callout type="trap" title="Piège classique (TD 1, Exercice 1, question 4) : let largeur = 10 ne change pas aire !">
      <p>
        Supposons que l’on évalue successivement <code>let largeur = 4</code>, <code>let hauteur = largeur + 1</code>,{' '}
        <code>let aire = largeur * hauteur</code> (ce qui associe <code>aire</code> à l’entier <code>20</code>), puis{' '}
        <code>let largeur = 10</code> et enfin <code>let aire2 = aire</code>. Quelle est la valeur de{' '}
        <code>aire2</code> ?
      </p>
      <p>
        <Cloze active={cloze}>
          <strong>
            <code>aire2</code> vaut toujours 20 !
          </strong>
        </Cloze>{' '}
        OCaml n’est ni un tableur qui recalcule automatiquement des formules, ni un langage impératif à variables
        mutables par défaut. Comme l’évaluation est stricte, <code>aire</code> a déjà été calculée une fois pour toutes
        à la valeur <code>20</code> ; la ligne <code>let largeur = 10</code> introduit simplement une nouvelle liaison
        qui n’a aucun effet rétroactif sur <code>aire</code>.
      </p>
    </Callout>

    <WorkedExample
      tag="TD 1 · Style A vs Style B"
      title="Comparer portée globale et portée locale sur le calcul d’un rectangle"
      prompt={
        <p>
          On calcule l’aire d’un rectangle de dimensions <code>4 × 5</code> en version globale (A) ou en version locale
          (B), puis on ajoute à la fin la ligne <code>let perimetre = 2 * (largeur + hauteur)</code>. Cette ligne
          est-elle acceptée dans chaque version ?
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
        <strong>Analyse :</strong> dans la version A, <code>largeur</code> et <code>hauteur</code> restent présents dans
        l’environnement global après le calcul de <code>aire</code>, ce qui permet de définir{' '}
        <code>perimetre = 18</code> mais expose des variables auxiliaires à tout le fichier. Dans la version B,{' '}
        <code>largeur</code> et <code>hauteur</code> sont locaux au calcul de <code>aire</code> : seul l’identifiant{' '}
        <code>aire : int = 20</code> existe ensuite, si bien que toute référence ultérieure à <code>largeur</code>{' '}
        provoque l’erreur de compilation <code>Unbound value largeur</code>.
      </p>
    </WorkedExample>

    {/* 02 - Types de base, Opérateurs & Chaînes */}
    <SectionHeading
      id="p1-types-ops"
      num="02"
      title="Types de base, Opérateurs stricts, Couples & Chaînes"
      subtitle="Typage statique fort sans conversion implicite : chaque type possède ses propres opérateurs"
    />

    <CourseBlock title="Un typage statique fort qui interdit toute conversion implicite">
      <p>
        OCaml est un langage à <strong>typage statique fort</strong> : avant même d’exécuter le programme, le
        compilateur vérifie que chaque expression est utilisée conformément à son type. Pour éliminer toute ambiguïté
        lors de l’inférence de types, OCaml n’effectue <strong>aucune conversion implicite</strong> entre types
        différents. Un entier <code>3</code> n’est jamais promu automatiquement en flottant <code>3.</code>, et
        l’entier <code>0</code> ne peut jamais jouer le rôle du booléen <code>false</code>.
      </p>
      <p>
        Cette discipline explique pourquoi l’arithmétique flottante dispose d’opérateurs dédiés munis d’un point (
        <code>+.</code>, <code>-.</code>, <code>*.</code>, <code>/.</code>) et pourquoi un caractère isolé (type{' '}
        <code>char</code>, entouré d’apostrophes simples comme <code>'a'</code>) ne peut pas être concaténé directement
        avec une chaîne de caractères (type <code>string</code>, entourée de guillemets doubles comme <code>"Ada"</code>
        ). Lorsque l’on souhaite changer de type, on appelle toujours explicitement une fonction de conversion telle que{' '}
        <code>float_of_int</code>, <code>int_of_float</code> ou <code>String.make 1 c</code>.
      </p>
      <p>
        Enfin, deux types méritent une attention particulière dès le premier TD. Le type <code>unit</code> ne possède
        qu’une unique valeur notée <code>()</code> : il sert de type de retour aux fonctions exécutées uniquement pour
        leur effet de bord, comme l’affichage à l’écran. Le type produit <code>t1 * t2</code> représente un{' '}
        <strong>couple</strong> (par exemple <code>(h, m) : int * int</code>) dont on extrait les composantes par
        déstructuration locale <code>let (h, m) = c in ...</code> ou à l’aide des fonctions <code>fst</code> et{' '}
        <code>snd</code>.
      </p>
    </CourseBlock>

    <SheetTable
      headers={['Type OCaml', 'Littéraux / Constructeurs', 'Opérateurs et fonctions clés', 'Piège à éviter et règle']}
      monoCols={[0, 1, 2]}
      rows={[
        [
          'int',
          '0, 42, -7',
          '+  -  *  /  mod',
          'La division / est entière ; il est interdit de mélanger int et float (3 +. 2. est refusé).',
        ],
        [
          'float',
          '0., 3.14, -2.5',
          '+.  -.  *.  /.  sqrt',
          'Il ne faut jamais oublier le point ni sur les littéraux comme 3., ni sur les opérateurs comme *..',
        ],
        [
          'bool',
          'true, false',
          '&&  ||  not  =  <>  <  <=',
          'Les conditions exigent un booléen strict : écrire not 0 provoque une erreur de typage.',
        ],
        [
          'char',
          "'a', 'Z', '.'",
          'Char.code, Char.chr',
          "Les apostrophes simples désignent un char, jamais une chaîne : 'a' ^ \"b\" est une erreur.",
        ],
        [
          'string',
          '"Ada", ""',
          '^  s.[i]  String.make 1 c  String.length',
          'L’accès indexé s.[0] renvoie un char et non un string ; il faut le convertir avant d’utiliser ^.',
        ],
        [
          'unit',
          '()',
          'print_int, print_string, print_newline ()',
          'C’est le type des effets de bord ; dans une séquence e1 ; e2, l’expression e1 doit être de type unit.',
        ],
        [
          't1 * t2',
          '(h, m), (1, "ok")',
          'fst, snd, ou let (h, m) = c in ...',
          'Un couple regroupe deux valeurs en un seul argument : int * int -> int diffère de int -> int -> int.',
        ],
      ]}
    />

    <Callout type="tip" title="Égalité (=) et différence (<>) : ne pas confondre test et affectation">
      <p>
        En OCaml, le symbole <code>=</code> joue deux rôles selon le contexte : juste après <code>let</code>, il
        introduit une liaison ; partout ailleurs dans une expression, il désigne l’opérateur de{' '}
        <strong>test d’égalité structurelle</strong> (de type <code>'a -&gt; 'a -&gt; bool</code>). Son opposé est
        l’opérateur <code>&lt;&gt;</code> (« différent de »). Contrairement au langage C, <code>=</code> ne modifie
        jamais une variable.
      </p>
    </Callout>

    <WorkedExample
      tag="TD 1 · Exercice 2"
      title="Écrire une fonction avec déclarations locales : initiales et heures_minutes"
      prompt={
        <p>
          Écrire la fonction <code>initiales prenom nom</code> qui construit les initiales ponctuées (par exemple{' '}
          <code>initiales "Ada" "Lovelace" = "A.L."</code>) ainsi que <code>heures_minutes s</code> qui convertit une
          durée exprimée en secondes en un couple <code>(heures, minutes)</code>, en utilisant au moins une déclaration
          locale dans chaque fonction.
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
        Dans <code>initiales</code>, l’expression <code>prenom.[0]</code> extrait le premier caractère de la chaîne
        (qui est de type <code>char</code>). L’appel <code>String.make 1</code> fabrique une chaîne de longueur 1 (de
        type <code>string</code>) contenant ce caractère, ce qui permet ensuite la concaténation avec l’opérateur{' '}
        <code>^</code>. Dans <code>heures_minutes</code>, la variable locale <code>total_min</code> évite de répéter la
        division <code>s / 60</code> et rend la construction du couple <code>(heures, minutes)</code> immédiatement
        lisible.
      </p>
    </WorkedExample>

    {/* 03 - Fonctions, Séquence & Récursion */}
    <SectionHeading
      id="p1-rec"
      num="03"
      title="Conditionnelle, Séquence (;) & Premières récursions (let rec)"
      subtitle="TD 1, Exercice 3 — Répéter un traitement uniquement par récursion (jamais de boucle for/while) et abstraire par un prédicat p : int -> bool"
    />

    <CourseBlock title="Conditionnelle comme expression, séquencement d’effets de bord et mot-clé rec">
      <p>
        En OCaml, la structure <code>if c then e1 else e2</code> n’est pas une simple instruction de contrôle : c’est
        une <strong>expression</strong> qui s’évalue en une valeur. Cette nature impose deux règles de typage absolues :
        la condition <code>c</code> doit être de type <code>bool</code>, et les deux branches <code>e1</code> et{' '}
        <code>e2</code> doivent posséder exactement le même type, qui devient le type de toute la conditionnelle. Si
        l’on omet volontairement la clause <code>else</code> pour n’exécuter un effet de bord que dans un cas (
        <code>if c then e</code>), OCaml interprète cette écriture comme <code>if c then e else ()</code> : la branche{' '}
        <code>then</code> doit donc impérativement être de type <code>unit</code>.
      </p>
      <p>
        Lorsque plusieurs actions à effet de bord doivent s’enchaîner dans l’ordre (par exemple afficher un entier puis
        passer à la ligne), on utilise l’opérateur de séquence <code>e1 ; e2</code>. OCaml évalue d’abord{' '}
        <code>e1</code> (qui doit avoir le type <code>unit</code>), ignore sa valeur <code>()</code>, puis évalue et
        renvoie la valeur de <code>e2</code>. Comme le point-virgule a une priorité syntaxique plus faible que{' '}
        <code>if ... then</code>, il faut toujours regrouper un bloc de plusieurs instructions entre parenthèses{' '}
        <code>(e1; e2)</code> ou entre <code>begin e1; e2 end</code> à l’intérieur d’une branche conditionnelle.
      </p>
      <p>
        Pour répéter un traitement de <code>1</code> à <code>n</code> sans variable mutable, la programmation
        fonctionnelle remplace les boucles impératives par la <strong>récursion</strong>. En OCaml, le nom d’une
        fonction n’est pas visible dans son propre corps tant que l’on n’écrit pas explicitement le mot-clé{' '}
        <code>rec</code> (<code>let rec aux i = ...</code>). Enfin, parce que les fonctions sont des valeurs comme les
        autres, on peut passer une propriété <code>p : int -&gt; bool</code> en paramètre d’une fonction dite{' '}
        <strong>d’ordre supérieur</strong> : un même schéma de parcours sert alors aussi bien à traiter les nombres
        pairs, les multiples de 3 ou les nombres premiers.
      </p>
    </CourseBlock>

    <KeyPointsList
      title="Méthode en 4 étapes pour écrire une récursion locale de 1 à n (sans aucune boucle)"
      ordered
      items={[
        {
          lead: 'Encapsuler une fonction auxiliaire récursive',
          text: (
            <>
              Définissez à l’intérieur de la fonction principale un <code>let rec aux i = ...</code> (ou{' '}
              <code>let rec aux i acc = ...</code> si un résultat doit être accumulé au fil du parcours).
            </>
          ),
        },
        {
          lead: 'Traiter le cas d’arrêt',
          text: (
            <>
              Lorsque l’indice dépasse la borne supérieure (<code>i &gt; n</code>), arrêtez immédiatement la récursion
              en retournant <code>()</code> pour un affichage ou la valeur finale de l’accumulateur <code>acc</code>{' '}
              pour un calcul.
            </>
          ),
        },
        {
          lead: 'Décrire le pas récursif',
          text: (
            <>
              Effectuez le traitement correspondant à l’entier courant <code>i</code>, puis appelez{' '}
              <code>aux (i + 1)</code> en mettant éventuellement l’accumulateur à jour.
            </>
          ),
        },
        {
          lead: 'Lancer l’itération initiale',
          text: (
            <>
              Dans le corps après <code>in</code>, appelez <code>aux 1</code> (ou <code>aux 1 0</code>) pour démarrer le
              parcours depuis la valeur initiale sans exposer l’indice technique à l’appelant.
            </>
          ),
        },
      ]}
    />

    <div className="grid gap-3 md:grid-cols-2">
      <Callout type="method" title="Patron récursif de 1 à n (zéro boucle)">
        <p>
          En programmation fonctionnelle, on n’utilise <strong>jamais de boucle <code>for</code> ou <code>while</code></strong> :
          on écrit toujours une fonction récursive <code>let rec aux i = ...</code> :
        </p>
        <ul className="list-disc pl-4 space-y-1">
          <li>
            <strong>Cas d’arrêt :</strong> quand <code>i &gt; n</code>, on retourne <code>()</code> pour une procédure
            d’affichage ou l’accumulateur <code>acc</code> pour un comptage.
          </li>
          <li>
            <strong>Pas récursif :</strong> on traite la valeur courante <code>i</code>, puis on appelle{' '}
            <code>aux (i + 1)</code> jusqu’à atteindre la borne.
          </li>
        </ul>
      </Callout>

      <Callout type="trap" title="Deux pièges mortels sur if ... then et sur ;">
        <ul className="list-disc pl-4 space-y-1.5">
          <li>
            <strong>
              Un <code>if c then e</code> sans <code>else</code> exige{' '}
              <Cloze active={cloze}>
                <code>e : unit</code>
              </Cloze>{' '}
              !
            </strong>{' '}
            Cette écriture équivaut à <code>if c then e else ()</code> ; écrire <code>if (x = 3) then 2</code> est donc
            rejeté par le typeur.
          </li>
          <li>
            <strong>Priorité du point-virgule <code>;</code> :</strong> il faut toujours encadrer une suite d’effets de
            bord par <code>(e1; e2)</code> ou <code>begin e1; e2 end</code> à l’intérieur d’un <code>then</code> ou d’un{' '}
            <code>else</code>, faute de quoi la seconde expression s’exécuterait en dehors de la conditionnelle.
          </li>
        </ul>
      </Callout>
    </div>

    <WorkedExample
      tag="TD 1 · Exercice 3 (questions 5 et 6)"
      title="Généraliser par l’ordre supérieur : affiche_prop et compte_prop"
      prompt={
        <p>
          Écrire <code>affiche_prop p n</code> qui affiche tous les entiers de <code>1</code> à <code>n</code>{' '}
          vérifiant le prédicat <code>p : int -&gt; bool</code>, puis <code>compte_prop p n</code> qui renvoie le nombre
          d’entiers compris entre <code>1</code> et <code>n</code> qui satisfont cette propriété.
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
      <p>
        Observez la lisibilité de ce découpage : dans <code>affiche_prop</code>, le bloc <code>begin ... end</code>{' '}
        regroupe l’affichage conditionnel et l’appel récursif <code>aux (i + 1)</code> dans la branche{' '}
        <code>then</code>, tandis que <code>(print_int i; print_newline ())</code> lie les deux effets de bord sous le
        second <code>if</code>. Dans <code>compte_prop</code>, l’expression conditionnelle{' '}
        <code>if p i then acc + 1 else acc</code> calcule directement le nouvel accumulateur passé à l’appel suivant.
        Enfin, <code>fun k -&gt; k mod 2 = 0</code> définit à la volée une fonction anonyme de type{' '}
        <code>int -&gt; bool</code> sans avoir besoin de la nommer au préalable.
      </p>
    </WorkedExample>

    <MiniExercise
      title="Année bissextile et Somme des chiffres"
      prompt={
        <p>
          1) Selon la règle du calendrier grégorien (divisible par 4 et non par 100, ou divisible par 400), quelle est
          la valeur de <code>est_bissextile 1900</code> et de <code>est_bissextile 2000</code> ?<br />
          2) Écrire la fonction récursive <code>somme_chiffres : int -&gt; int</code> qui renvoie la somme des chiffres
          décimaux d’un entier positif ou nul <code>k</code> (par exemple <code>somme_chiffres 142 = 7</code>).
        </p>
      }
      solution={
        <div className="space-y-2">
          <p>
            1) L’année <code>1900</code> est divisible par 4 et par 100 mais pas par 400 :{' '}
            <code>est_bissextile 1900</code> renvoie donc <strong>false</strong>. En revanche, <code>2000</code> est
            divisible par 400 : <code>est_bissextile 2000</code> renvoie <strong>true</strong>.
          </p>
          <CodeBlock
            langColor="text-emerald-200"
            code={`let rec somme_chiffres k =
  if k < 10 then k
  else (k mod 10) + somme_chiffres (k / 10)`}
          />
          <p>
            On isole le dernier chiffre décimal avec <code>k mod 10</code> et le nombre privé de son dernier chiffre
            avec la division entière <code>k / 10</code>. Trace sur <code>142</code> :{' '}
            <code>2 + somme_chiffres 14 = 2 + (4 + somme_chiffres 1) = 2 + 4 + 1 = 7</code>.
          </p>
        </div>
      }
    />
  </div>
);
