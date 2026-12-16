import React from 'react';
import {
  Callout,
  ChapterTldr,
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
import { MathFormula } from '../../MathText';
import { AbrDeleteTwoChildrenSvg, AbrTrapsSvg, RQuadtreeSvg } from '../Asd3SheetVisuals';

export const Asd3Sheet2: React.FC<{ cloze: boolean; onOpenCalc?: () => void }> = ({
  cloze,
  onOpenCalc,
}) => (
  <div className="space-y-8">
    <ChapterTldr
      subject="asd3"
      what="Organiser des clés dans un Arbre Binaire de Recherche (≤ à gauche, > à droite), découper/trouver le successeur en O(h) et exploiter les arbres (reconstruction, R-quadtree)."
      why="Obtenir des recherches, insertions et requêtes d’ordre rapides sans décaler tout un tableau à chaque modification."
      example="Pour vérifier qu’un arbre est un ABR, on transmet l’intervalle autorisé ]min, max] en descendant (Θ(n)) ; pour couper un ABR autour de 66, on ne descend qu’une seule branche en O(h)."
    />

    {/* 01 - ABR & Pièges */}
    <SectionHeading
      id="a2-abr"
      num="01"
      title="Arbres Binaires de Recherche (ABR) : définition, suppression et pièges"
      subtitle="Feuille 3, exercices 1 et 2 — Dissymétrie entre ≤ et <, vérification globale et piège du parcours symétrique croissant"
    />

    <CourseBlock title="Principe et définition globale d’un Arbre Binaire de Recherche">
      <p>
        Un <strong>Arbre Binaire de Recherche (ABR)</strong> cherche à réunir le meilleur des listes chaînées (pas de
        décalages en mémoire lors d’une modification) et de la recherche dichotomique (élimination d’une partie des
        données à chaque comparaison). Pour y parvenir, on impose une propriété d’ordre <strong>globale</strong> en
        chaque nœud <code>B</code> de l’arbre : toutes les clés contenues dans son sous-arbre gauche doivent être
        inférieures ou égales à <code>B.val</code>, et toutes les clés contenues dans son sous-arbre droit doivent être{' '}
        <strong>strictement supérieures</strong> à <code>B.val</code>.
      </p>
      <p>
        Grâce à cet invariant, la recherche d’une valeur <code>x</code> consiste à descendre depuis la racine en
        choisissant à chaque nœud la branche gauche si <code>x ≤ B.val</code> ou la branche droite si{' '}
        <code>x &gt; B.val</code>. L’insertion ajoute simplement une nouvelle feuille à l’emplacement vide atteint en
        fin de recherche. Pour la <strong>suppression</strong> d’un nœud, trois cas se présentent :
      </p>
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Le nœud est une feuille :</strong> on le supprime directement en mettant à <code>VIDE</code> le lien
          de son père.
        </li>
        <li>
          <strong>Le nœud ne possède qu’un seul fils :</strong> on le remplace directement par cet unique fils.
        </li>
        <li>
          <strong>Le nœud possède deux fils non vides :</strong> on remplace sa valeur par le maximum de son sous-arbre
          gauche (ou par le minimum de son sous-arbre droit), puis on supprime cet élément extrême, qui possède au plus
          un fils et se ramène donc à l’un des deux cas précédents.
        </li>
      </ul>
      <p>
        Toutes ces opérations ne parcourent qu’une seule branche de l’arbre : leur complexité est proportionnelle à la
        hauteur <code>h</code>, soit <strong>O(h)</strong>. Si l’arbre est bien équilibré, cela donne{' '}
        <MathFormula tex="O(\log n)" />, mais si l’on insère des clés déjà triées, l’ABR dégénère en un peigne de
        hauteur <code>n − 1</code> et les performances retombent en <MathFormula tex="O(n)" />.
      </p>
    </CourseBlock>

    <AbrTrapsSvg />

    <AbrDeleteTwoChildrenSvg />

    <CodeBlock
      label="Opérations fondamentales sur un ABR : Recherche, Insertion & Suppression — O(h)"
      langColor="text-sky-200"
      code={`Fonction InsererABR(A, x) -> Noeud
  Si A = VIDE alors retourner NouveauNoeud(x, VIDE, VIDE)
  Si x <= A.val alors A.gauche ← InsererABR(A.gauche, x)   // doublons à GAUCHE !
  Sinon               A.droit  ← InsererABR(A.droit,  x)
  retourner A

Fonction MaxABR(A) -> entier
  Tant que A.droit ≠ VIDE faire A ← A.droit
  retourner A.val

Fonction SupprimerABR(A, x) -> Noeud
  Si A = VIDE alors retourner VIDE
  Si x < A.val alors      A.gauche ← SupprimerABR(A.gauche, x)
  Sinon si x > A.val alors A.droit ← SupprimerABR(A.droit,  x)
  Sinon                                           // nœud trouvé !
    Si A.gauche = VIDE alors retourner A.droit    // 0 ou 1 fils droit
    Si A.droit  = VIDE alors retourner A.gauche   // 1 fils gauche
    m ← MaxABR(A.gauche)                          // 2 fils : max du SAG
    A.val ← m
    A.gauche ← SupprimerABR(A.gauche, m)
  retourner A`}
    />

    <Callout type="trap" title="Piège classique (Feuille 3, exercice 1) : un parcours symétrique croissant ne garantit pas un ABR !">
      <p>
        Dans le cours d’ASD 3 (Feuille 3, exercice 2), un arbre binaire est un ABR si et seulement si tout nœud{' '}
        <code>B</code> vérifie la double inégalité globale :{' '}
        <Cloze active={cloze}>
          <strong>
            <code>max(SAG) ≤ B.val &lt; min(SAD)</code>
          </strong>
        </Cloze>
        . Les valeurs égales (doublons) sont donc autorisées uniquement dans le sous-arbre gauche, tandis que le
        sous-arbre droit doit contenir des valeurs strictement supérieures.
      </p>
      <p>
        <strong>Contre-exemple à connaître par cœur :</strong> l’arbre réduit à une racine <code>5</code> possédant un{' '}
        <strong>fils droit de valeur <code>5</code></strong> produit un parcours symétrique <code>5, 5</code> qui est
        bien croissant au sens large, mais cet arbre <strong>n’est pas un ABR</strong> car la condition stricte{' '}
        <code>5 &lt; 5</code> dans le sous-arbre droit est violée !
      </p>
    </Callout>

    <WorkedExample
      tag="Feuille 3 · Exercice 2"
      title="Tester si un arbre binaire est un ABR en temps linéaire Θ(n)"
      prompt={
        <p>
          Écrire un algorithme qui teste si un arbre binaire <code>A</code> vérifie la propriété d’ABR{' '}
          <code>max(SAG) ≤ r &lt; min(SAD)</code> en tout nœud, en un seul parcours de complexité linéaire{' '}
          <MathFormula tex="\Theta(n)" />, sans recalculer les minimums et maximums à chaque nœud.
        </p>
      }
    >
      <p>
        L’idée consiste à propager vers le bas l’<strong>intervalle de valeurs autorisées</strong>{' '}
        <code>]minA, maxA]</code> pour le sous-arbre courant. À la racine, aucune contrainte ne s’applique (intervalle{' '}
        <code>]-∞, +∞[</code>). Lorsque l’on descend dans le fils gauche de <code>A</code>, toutes les clés doivent être
        inférieures ou égales à <code>A.val</code> : on resserre donc la borne supérieure à <code>A.val</code>. Lorsque
        l’on descend dans le fils droit, toutes les clés doivent être strictement supérieures à <code>A.val</code> : on
        resserre la borne inférieure à <code>A.val</code>.
      </p>
      <CodeBlock
        label="Version optimale par intervalle autorisé — Θ(n)"
        langColor="text-sky-200"
        code={`(* On passe les bornes autorisées : minAutorise < A.val <= maxAutorise *)
Fonction EstABR_Rec(A, minA, maxA) -> booléen
  Si A = VIDE alors retourner Vrai
  Si A.val <= minA OU A.val > maxA alors
    retourner Faux
  (* À gauche : <= A.val ; à droite : STRICTEMENT > A.val *)
  retourner EstABR_Rec(A.gauche, minA, A.val)
         ET EstABR_Rec(A.droit,  A.val, maxA)

Fonction EstABR(A) -> booléen
  retourner EstABR_Rec(A, -∞, +∞)`}
      />
      <p>
        Une seconde solution équivalente en <strong>Θ(n)</strong> consiste à effectuer un parcours suffixe qui remonte
        le triplet <code>(estABR, minSousArbre, maxSousArbre)</code>. Dans tous les cas, il ne faut{' '}
        <strong>jamais</strong> se contenter de tester localement <code>A.gauche.val ≤ A.val &lt; A.droit.val</code> :
        par exemple, une racine <code>10</code> ayant un fils gauche <code>5</code> qui possède lui-même un fils droit{' '}
        <code>12</code> satisferait le test local partout, alors que <code>12</code> se trouve à gauche de{' '}
        <code>10</code> et viole la définition d’ABR !
      </p>
    </WorkedExample>

    {/* 02 - Coupure, AjoutRacine & Successeur */}
    <SectionHeading
      id="a2-ops"
      num="02"
      title="Opérations avancées sur ABR : coupure en O(h), ajout à la racine et successeur"
      subtitle="Feuille 4+, exercice 1 et Feuille 10, exercice 4 — Exploiter la propriété d’ordre le long d’une seule branche sans tableau auxiliaire"
    />

    <CourseBlock title="Coupure d’un ABR et insertion à la racine">
      <p>
        L’opération <code>Coupure(A, X)</code> (Feuille 4+, exercice 1) prend un ABR <code>A</code> et une valeur{' '}
        <code>X</code>, puis découpe l’arbre en deux ABR <code>(G, D)</code> tels que <code>G</code> contienne toutes
        les clés inférieures ou égales à <code>X</code> et <code>D</code> toutes les clés strictement supérieures à{' '}
        <code>X</code>. Plutôt que de parcourir tout l’arbre, on tire parti de la comparaison à la racine :
      </p>
      <ul className="list-disc pl-5 space-y-1">
        <li>
          Si <code>A.val ≤ X</code>, alors <code>A</code> et l’intégralité de son sous-arbre gauche appartiennent déjà à{' '}
          <code>G</code>. Seul son sous-arbre droit peut encore contenir des éléments inférieurs ou égaux à{' '}
          <code>X</code>. On coupe donc récursivement <code>A.droit</code> en <code>(G1, D1)</code>, on rattache{' '}
          <code>G1</code> comme nouveau fils droit de <code>A</code>, et l’on retourne <code>(A, D1)</code>.
        </li>
        <li>
          Symétriquement, si <code>A.val &gt; X</code>, la racine <code>A</code> et son sous-arbre droit appartiennent
          déjà à <code>D</code> : on coupe récursivement <code>A.gauche</code> en <code>(G1, D1)</code>, on rattache{' '}
          <code>D1</code> comme nouveau fils gauche de <code>A</code>, et l’on retourne <code>(G1, A)</code>.
        </li>
      </ul>
      <p>
        Cette opération ne visite qu’un seul chemin de la racine vers une feuille : sa complexité est en{' '}
        <strong>O(h)</strong>. Elle permet immédiatement d’écrire <code>AjoutRacine(A, X)</code> en deux lignes : il
        suffit de couper <code>A</code> autour de <code>X</code>, puis de créer un nouveau nœud racine portant la valeur{' '}
        <code>X</code> dont les fils sont <code>G</code> et <code>D</code>.
      </p>
    </CourseBlock>

    <CourseBlock title="Trouver le successeur d’une clé sans tableau auxiliaire ni lien vers le père">
      <p>
        Dans l’exercice 4 de la Feuille 10, on demande d’afficher le <strong>successeur</strong> d’une clé{' '}
        <code>x</code> présente dans un ABR (c’est-à-dire la plus petite clé strictement supérieure à <code>x</code>),
        en temps <strong>O(h)</strong> et en espace <strong>O(1)</strong>. Deux configurations géométriques doivent être
        distinguées une fois le nœud contenant <code>x</code> atteint :
      </p>
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Premier cas : le nœud possède un sous-arbre droit non vide.</strong> Son successeur est tout
          simplement le plus petit élément de ce sous-arbre droit : on fait un pas à droite, puis on descend autant que
          possible vers la gauche.
        </li>
        <li>
          <strong>Second cas : son sous-arbre droit est vide.</strong> Le successeur se trouve nécessairement parmi ses
          ancêtres : c’est le dernier ancêtre chez qui le chemin menant à <code>x</code> a bifurqué{' '}
          <strong>vers la gauche</strong> (car tous les nœuds de son sous-arbre gauche lui sont inférieurs). Il suffit
          donc de mémoriser ce candidat <code>cand</code> à chaque virage à gauche pendant la descente depuis la racine.
          Si l’on n’a jamais tourné à gauche, c’est que <code>x</code> est le plus grand élément de l’arbre.
        </li>
      </ul>
    </CourseBlock>

    <div className="grid gap-3 md:grid-cols-2">
      <CodeBlock
        label="Coupure(A, X) et AjoutRacine(A, X) — O(h)"
        langColor="text-cyan-200"
        code={`Fonction Coupure(A, X) -> (ABR, ABR)
  Si A = VIDE alors retourner (VIDE, VIDE)
  Si A.val <= X alors
    (G1, D1) ← Coupure(A.droit, X)
    A.droit ← G1
    retourner (A, D1)
  Sinon   // A.val > X
    (G1, D1) ← Coupure(A.gauche, X)
    A.gauche ← D1
    retourner (G1, A)

Fonction AjoutRacine(A, X) -> ABR
  (G, D) ← Coupure(A, X)
  retourner NouveauNoeud(X, G, D)`}
      />
      <CodeBlock
        label="Successeur(A, x) sans tableau auxiliaire — O(h)"
        langColor="text-sky-200"
        code={`Procédure Successeur(A, x)
  cur ← A ; cand ← VIDE
  Tant que cur ≠ VIDE ET cur.val ≠ x faire
    Si x < cur.val alors
      cand ← cur          // Dernier virage à GAUCHE !
      cur ← cur.gauche
    Sinon
      cur ← cur.droit
  Si cur.droit ≠ VIDE alors
    s ← cur.droit
    Tant que s.gauche ≠ VIDE faire s ← s.gauche
    afficher s.val
  Sinon si cand ≠ VIDE alors afficher cand.val
  Sinon afficher "x est le plus grand élément"`}
      />
    </div>

    {/* 03 - Propriétés en 1 parcours & Reconstruction & R-quadtree */}
    <SectionHeading
      id="a2-proprietes"
      num="03"
      title="Arbre plein, reconstruction, arbre non-discriminatoire et R-quadtree"
      subtitle="Feuille 4+, exercices 3 et 4 ; Feuille 10, exercices 3 et 6 — Les grands patrons de parcours et de représentation arborescente"
    />

    <CourseBlock title="Maîtriser les grands patrons d’algorithmes sur les arbres">
      <p>
        Au-delà des ABR, une grande partie des sujets d’ASD 3 repose sur la capacité à identifier immédiatement la
        nature de l’information à descendre (en paramètre) ou à remonter (en valeur de retour) lors d’un unique parcours
        d’arbre. On retrouve principalement trois familles de problèmes :
      </p>
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          <strong>Vérifier une propriété structurelle en une seule remontée suffixe :</strong> pour tester si un arbre
          binaire est <strong>plein</strong> (tous les nœuds internes ont deux fils et toutes les feuilles sont à la
          même profondeur), il suffit de remonter le couple <code>(estPlein, hauteur)</code> et de vérifier que les deux
          sous-arbres sont pleins et de même hauteur. Pour un arbre <strong>non-discriminatoire</strong> (Feuille 10,
          exercice 6), où chaque sous-arbre <code>B</code> doit avoir un écart d’au plus 1 entre son nombre de sommets
          rouges <code>r(B)</code> et verts <code>v(B)</code>, on remonte le couple <code>(ok, diff = r(B) − v(B))</code>{' '}
          et l’on vérifie en temps constant que <MathFormula tex="|\text{diff}| \le 1" />.
        </li>
        <li>
          <strong>Reconstruire un arbre binaire à partir des parcours préfixe et symétrique :</strong> lorsque toutes
          les étiquettes sont distinctes, le premier élément du parcours préfixe désigne sans ambiguïté la racine. En
          localisant cette racine dans le parcours symétrique, on connaît instantanément les éléments appartenant au
          sous-arbre gauche (à sa gauche) et ceux du sous-arbre droit (à sa droite), ainsi que leurs tailles exactes, ce
          qui permet de reconstruire les deux sous-arbres récursivement.
        </li>
        <li>
          <strong>Compresser une image binaire grâce à un R-quadtree (arbre quaternaire de régions) :</strong> pour
          représenter une image carrée de taille <MathFormula tex="2^k \times 2^k" /> pixels (Feuille 10, exercice 3),
          une zone entièrement uniforme (toute blanche ou toute noire) est codée par une unique feuille. Si la zone
          contient des pixels des deux couleurs, elle devient un nœud interne subdivisé en quatre quadrants égaux
          (Nord-Ouest, Nord-Est, Sud-Ouest, Sud-Est). En descendant le niveau <code>h</code> depuis la racine (au niveau{' '}
          <code>0</code>), chaque feuille située au niveau <code>h</code> couvre un carré de côté{' '}
          <MathFormula tex="2^{k-h}" />, soit exactement <MathFormula tex="4^{k-h}" /> pixels.
        </li>
      </ul>
    </CourseBlock>

    <SheetTable
      headers={['Problème', 'Information remontée ou transmise', 'Condition clé à vérifier', 'Complexité']}
      monoCols={[1, 3]}
      rows={[
        [
          'Arbre plein (Feuille 4+, exercice 3)',
          '(estPlein, h)',
          <Cloze key="p1" active={cloze}>pG ET pD ET (hG = hD)</Cloze>,
          'Θ(n)',
        ],
        [
          'Arbre non-discriminatoire (Feuille 10, exercice 6)',
          '(ok, diff = r(B) − v(B))',
          <Cloze key="p2" active={cloze}>okG ET okD ET (|diff| ≤ 1)</Cloze>,
          'Θ(n)',
        ],
        [
          'Niveau et hauteur d’une clé x (Feuille 3, exercice 3)',
          'Descend niv ; remonte h',
          'Lorsque A.val = x, on mémorise le niveau niv et la hauteur h(A)',
          'Θ(n)',
        ],
        [
          'Reconstruction Préfixe + Symétrique (Feuille 4+, exercice 4)',
          'Pref[p1..p2], Sym[s1..s2]',
          <Cloze key="p3" active={cloze}>Racine = Pref[p1] ; coupure unique dans Sym</Cloze>,
          'O(n²) (O(n) avec index)',
        ],
        [
          'R-quadtree d’une image 2^k × 2^k (Feuille 10, exercice 3)',
          'Descend le niveau h (racine = 0)',
          <Cloze key="p4" active={cloze}>Une feuille blanche de niveau h couvre 4^(k−h) pixels</Cloze>,
          'Θ(|T|)',
        ],
      ]}
    />

    <RQuadtreeSvg />

    <FormulaCard
      title="R-quadtree (Feuille 10, exercice 3) : surface d’une feuille et pourcentage de pixels blancs"
      tex="\text{hauteur}_{\max}(T) = k, \qquad \text{pixels}(w_{\text{niv } h}) = 2^{k-h} \times 2^{k-h} = 4^{k-h}, \qquad \%_{\text{blanc}} = 100 \times \frac{\sum_{w \text{ blanc}} 4^{k - h(w)}}{4^k}"
      cloze={cloze}
      accent="text-cyan-700 dark:text-cyan-400"
      note="Sur une image de taille 8 × 8 (k = 3), un seul pixel noir isolé au milieu d’un fond blanc force la subdivision de proche en proche jusqu’à la hauteur maximale 3 !"
    />

    <KeyPointsList
      title="Points d’attention importants pour les exercices d’examen"
      items={[
        {
          lead: 'Complexité de la reconstruction',
          text: 'Rechercher la position de la racine linéairement dans le tableau symétrique à chaque étape coûte O(n²) au pire cas (arbre peigne). Précalculer un tableau des indices des clés dans le parcours symétrique ramène immédiatement la reconstruction à un temps linéaire O(n).',
        },
        {
          lead: 'Unicité de la reconstruction',
          text: 'La reconstruction à partir des parcours préfixe et symétrique n’est garantie unique que si toutes les clés de l’arbre sont distinctes. En présence de doublons, plusieurs positions de coupure peuvent exister dans le tableau symétrique.',
        },
        {
          lead: 'Complexité d’un parcours de R-quadtree',
          text: 'Calculer le pourcentage de pixels blancs ne coûte que Θ(|T|), proportionnel au nombre de nœuds de l’arbre et non au nombre total de pixels 4^k, ce qui fait tout l’intérêt de cette représentation compressée.',
        },
      ]}
    />

    <MiniExercise
      title="Reconstruction Préfixe + Symétrique et surface dans un R-quadtree"
      onOpenCalc={onOpenCalc}
      prompt={
        <p>
          1) On donne les deux parcours d’un arbre binaire à clés distinctes : <code>Préfixe = [4, 2, 1, 3, 6, 5]</code>{' '}
          et <code>Symétrique = [1, 2, 3, 4, 5, 6]</code>. Quelle est la racine de cet arbre, et quels sont son
          sous-arbre gauche et son sous-arbre droit ?
          <br />
          2) Dans le R-quadtree d’une image de taille <code>16 × 16</code> (soit <code>k = 4</code>), combien de pixels
          représente une feuille blanche située au niveau <code>h = 2</code> ?
        </p>
      }
      solution={
        <div className="space-y-1.5">
          <p>
            1) Le premier élément du parcours préfixe donne la racine, qui est donc <code>4</code>. En repérant{' '}
            <code>4</code> dans le parcours symétrique, on obtient la partition <code>[1, 2, 3 | 4 | 5, 6]</code> : le
            sous-arbre gauche contient trois nœuds (préfixe <code>[2, 1, 3]</code>, donc racine <code>2</code> avec fils
            gauche <code>1</code> et fils droit <code>3</code>), tandis que le sous-arbre droit contient deux nœuds
            (préfixe <code>[6, 5]</code> et symétrique <code>[5, 6]</code>, donc racine <code>6</code> avec un unique
            fils gauche <code>5</code>).
          </p>
          <p>
            2) Une feuille située au niveau <code>h = 2</code> dans une image avec <code>k = 4</code> couvre un carré de
            côté <MathFormula tex="2^{4-2} = 2^2 = 4" /> pixels, soit <MathFormula tex="4^{4-2} = 4^2 = 16" /> pixels au
            total.
          </p>
        </div>
      }
    />

    <Callout type="exam" title="Checklist réflexe d’examen — Chapitre 2 (ABR, Coupure & Propriétés)">
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Piège du test ABR :</strong> tester seulement <code>G.val ≤ x &lt; D.val</code> sur les fils directs
          est FAUX ! Passer les bornes <code>(min, max)</code> globales ou vérifier le parcours symétrique (en prenant
          garde aux doublons : <code>≤</code> à gauche, <code>&lt;</code> strict à droite).
        </li>
        <li>
          <strong>Suppression d’un nœud à 2 fils :</strong> remplacer sa clé par le <strong>max du sous-arbre gauche</strong>{' '}
          (ou min du droit), puis supprimer ce remplaçant (qui a au plus 1 fils).
        </li>
        <li>
          <strong>Reconstruction unique :</strong> il faut obligatoirement <code>Symétrique</code> + (<code>Préfixe</code>{' '}
          ou <code>Suffixe</code>) sur clés distinctes ; <code>Préfixe + Suffixe</code> seuls ne suffisent pas.
        </li>
      </ul>
    </Callout>
  </div>
);
