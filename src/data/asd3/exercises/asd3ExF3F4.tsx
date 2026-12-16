import { Asd3WorkedExercise } from './asd3ExTypes';
import { ExCode, ExTable, ResultBanner } from '../../exercises/exPrimitives';
import { MathFormula } from '../../../components/MathText';

export const ASD3_EX_F3_F4: Asd3WorkedExercise[] = [
  // ==================== FEUILLE 3 ====================
  {
    id: 'asd3-f3-ex1',
    group: 'f3',
    moduleId: 'a2',
    ref: 'Feuille 3 · Ex 1',
    title: 'Insertions, Suppressions ABR & Piège du parcours symétrique croissant',
    prompt: (
      <div className="space-y-2">
        <p>
          On travaille avec des <strong>Arbres Binaires de Recherche (ABR)</strong> respectant la convention du cours :
          <code> max(SAG) ≤ r &lt; min(SAD)</code> en chaque nœud <code>r</code>.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Construire l’ABR obtenu par insertions successives des clés <code>12, 8, 9, 14, 16, 13, 11, 10, 7</code> dans un arbre initialement vide.</li>
          <li>À partir de cet ABR, effectuer successivement les suppressions de <code>11</code>, <code>14</code> puis <code>12</code> (en remplaçant un nœud à 2 fils par le maximum de son sous-arbre gauche).</li>
          <li>Donner un contre-exemple d’arbre binaire dont le parcours symétrique est croissant au sens large, mais qui <strong>n’est pas un ABR</strong>.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q1 — Construction de l’ABR par insertions successives',
        body: (
          <ExCode
            label="ABR après insertions de 12, 8, 9, 14, 16, 13, 11, 10, 7"
            color="text-sky-200"
            code={`          12
        /    \\
       8      14
      / \\    /  \\
     7   9  13  16
          \\
           11
          /
         10`}
          />
        ),
      },
      {
        title: 'Q2 — Suppressions successives de 11, 14 puis 12 (max du SAG)',
        body: (
          <div className="space-y-2">
            <ul className="list-disc pl-5 space-y-1 text-sm">
              <li>
                <strong>Suppression de 11 :</strong> 11 n’a qu’un fils gauche (<code>10</code>) ⇒ <code>10</code> remplace
                directement <code>11</code> en fils droit de <code>9</code>.
              </li>
              <li>
                <strong>Suppression de 14 :</strong> 14 a deux fils (<code>13</code>, <code>16</code>) ⇒ remplacé par le
                max de son SAG (<code>13</code>) ⇒ sous-arbre droit devient <code>13(_, 16)</code>.
              </li>
              <li>
                <strong>Suppression de 12 :</strong> 12 a deux fils ⇒ max de son SAG (<code>8(7, 9(_, 10))</code>) est{' '}
                <code>10</code> ⇒ <code>10</code> devient la nouvelle racine et est retiré de sous <code>9</code> !
              </li>
            </ul>
            <ExCode
              label="ABR final après -11, -14, -12"
              color="text-emerald-200"
              code={`        10
       /  \\
      8    13
     / \\     \\
    7   9     16`}
            />
          </div>
        ),
      },
      {
        title: 'Q3 — Contre-exemple : parcours symétrique croissant mais PAS un ABR !',
        body: (
          <div className="space-y-2">
            <ExCode
              label="Contre-exemple minimal (2 nœuds)"
              color="text-rose-200"
              code={`  5
   \\
    5    // Parcours symétrique : 5, 5 (croissant au sens large !)
         // MAIS viole la définition ABR (5 < min(SAD) = 5 est FAUX !)`}
            />
            <ResultBanner>
              En ASD 3 (voir F3 Ex 2), les valeurs égales ne sont autorisées qu’à <strong>GAUCHE</strong> (
              <code>SAG ≤ r &lt; SAD</code>). Placer un doublon <code>5</code> à droite donne un parcours symétrique
              croissant <code>(5, 5)</code> sans être un ABR !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'asd3-f3-ex2',
    group: 'f3',
    moduleId: 'a2',
    ref: 'Feuille 3 · Ex 2',
    title: 'Tester la propriété ABR (≤ à gauche, < à droite) en Θ(n)',
    prompt: (
      <div className="space-y-2">
        <p>
          Soit <code>A</code> un arbre binaire quelconque à <code>n</code> nœuds.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Écrire un algorithme linéaire en <MathFormula tex="\Theta(n)" /> testant si tout nœud de <code>A</code> est supérieur ou égal au maximum de son sous-arbre gauche et strictement inférieur au minimum de son sous-arbre droit.</li>
          <li>Justifier si cet algorithme renvoie « Oui » si et seulement si <code>A</code> est un ABR.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Algorithme optimal en un seul parcours Θ(n) & Équivalence ABR',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`// Vérifie : minA < A.val <= maxA en tout nœud (un seul parcours Θ(n))
Fonction EstABR_Rec(A, minA, maxA) -> booléen
  Si A = VIDE alors retourner Vrai
  Si A.val <= minA OU A.val > maxA alors retourner Faux
  retourner EstABR_Rec(A.gauche, minA, A.val)
         ET EstABR_Rec(A.droit,  A.val, maxA)

Fonction EstABR(A) -> booléen
  retourner EstABR_Rec(A, -∞, +∞)`}
            />
            <p>
              <strong>Réponse à la question :</strong> <strong>OUI !</strong> La propriété énoncée (« ≥ max(SAG) et &lt;
              min(SAD) en tout nœud ») est la <em>définition exacte</em> d’un ABR : toute clé du SAG est ≤ au nœud et
              toute clé du SAD est strictement &gt; au nœud. L’algorithme retourne donc Oui ssi <code>A</code> est un ABR,
              en <strong>Θ(n)</strong> !
            </p>
          </div>
        ),
      },
    ],
  },
  {
    id: 'asd3-f3-ex3',
    group: 'f3',
    moduleId: 'a2',
    ref: 'Feuille 3 · Ex 3',
    title: 'Niveau de x et hauteur du sous-arbre de racine x en un seul parcours',
    prompt: (
      <div className="space-y-2">
        <p>
          Soit <code>A</code> un arbre binaire quelconque (non nécessairement ABR) contenant une valeur <code>x</code>{' '}
          (la racine est au niveau <code>0</code>, une feuille a une hauteur <code>0</code> et <code>VIDE</code> a une
          hauteur <code>−1</code>).
        </p>
        <p>Écrire un algorithme calculant en <strong>un seul parcours</strong> <MathFormula tex="\Theta(n)" /> :</p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Le <strong>niveau</strong> (profondeur) du nœud contenant <code>x</code> dans <code>A</code>.</li>
          <li>La <strong>hauteur</strong> du sous-arbre enraciné en <code>x</code>.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Algorithme récursif en un unique parcours Θ(n)',
        body: (
          <ExCode
            color="text-emerald-200"
            code={`// Variables de sortie (ou enregistrement retourné) : nivX, hautX
Fonction ChercherNivHaut(A, x, nivCourant) -> entier  // retourne hauteur(A)
  Si A = VIDE alors retourner -1
  hG ← ChercherNivHaut(A.gauche, x, nivCourant + 1)
  hD ← ChercherNivHaut(A.droit,  x, nivCourant + 1)
  h  ← 1 + max(hG, hD)
  Si A.val = x alors
    nivX  ← nivCourant
    hautX ← h
  retourner h

// Appel initial : ChercherNivHaut(A, x, 0)  (racine au niveau 0)
// Complexité : Θ(n) (un seul parcours complet de l'arbre).`}
          />
        ),
      },
    ],
  },

  // ==================== FEUILLE 4 (AVL) ====================
  {
    id: 'asd3-f4-ex1',
    group: 'f4',
    moduleId: 'a3',
    ref: 'Feuille 4 · Ex 1',
    title: 'Construction AVL (12, 8, 9, 14, 16, 13, 11, 10, 7) & Suppressions (11, 14, 12)',
    prompt: (
      <div className="space-y-2">
        <p>
          On utilise la convention du cours : <code>bal(X) = hauteur(X.droit) − hauteur(X.gauche)</code>, et en cas de
          suppression d’un nœud à deux fils, on le remplace par le <strong>maximum de son sous-arbre gauche</strong>.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Construire pas à pas l’arbre AVL obtenu par insertions successives de <code>12, 8, 9, 14, 16, 13, 11, 10, 7</code>, en précisant chaque rotation déclenchée.</li>
          <li>À partir de cet AVL, supprimer successivement <code>11</code>, <code>14</code> puis <code>12</code> et indiquer les rééquilibrages nécessaires.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q1 — Insertions 12, 8, 9, 14, 16, 13, 11, 10, 7 (3 rotations !)',
        body: (
          <ExTable
            headers={['Opération', 'Rotation déclenchée', 'Arbre résultant (noeud[bal])']}
            monoCols={[0, 1, 2]}
            rows={[
              ['+12, +8', 'Aucune', '12[-1](8[0], _)'],
              ['+9', 'DROTD(12) = ROTG(8) puis ROTD(12)', '9[0](8[0], 12[0])'],
              ['+14', 'Aucune', '9[+1](8[0], 12[+1](_, 14[0]))'],
              ['+16', 'ROTG(12) [bal(12)=+2, bal(14)=+1]', '9[+1](8[0], 14[0](12[0], 16[0]))'],
              ['+13', 'DROTG(9) = ROTD(14) puis ROTG(9)', '12[0](9[-1](8[0], _), 14[0](13[0], 16[0]))'],
              ['+11, +10, +7', 'Aucune (équilibré à chaque étape !)', '12[-1](9[0](8[-1](7[0], _), 11[-1](10[0], _)), 14[0](13[0], 16[0]))'],
            ]}
          />
        ),
      },
      {
        title: 'Q2 — Suppressions successives 11, 14, 12 (max du SAG)',
        body: (
          <div className="space-y-2">
            <ExTable
              headers={['Suppression', 'Détail & Rotation', 'Arbre résultant']}
              monoCols={[0, 2]}
              rows={[
                ['-11', 'Fils unique 10 remonte sous 9. Aucune rotation.', '12[-1](9[-1](8[-1](7[0], _), 10[0]), 14[0](13[0], 16[0]))'],
                ['-14', 'Remplacé par max(SAG) = 13. Aucune rotation.', '12[-1](9[-1](8[-1](7[0], _), 10[0]), 13[+1](_, 16[0]))'],
                ['-12', 'Remplacé par max(SAG) = 10 ⇒ 9 passe à bal = −2, fils gauche 8 à bal = −1 ⇒ ROTD(9) !', '10[0](8[0](7[0], 9[0]), 13[+1](_, 16[0]))'],
              ]}
            />
            <ResultBanner>
              AVL final : racine <code>10[0]</code>, SAG <code>8[0](7[0], 9[0])</code>, SAD <code>13[+1](_, 16[0])</code> !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'asd3-f4-ex2',
    group: 'f4',
    moduleId: 'a3',
    ref: 'Feuille 4 · Ex 2',
    title: 'Tester si un arbre binaire est un AVL en un seul parcours Θ(n)',
    prompt: (
      <div className="space-y-2">
        <p>
          Soit <code>A</code> un arbre binaire à <code>n</code> nœuds dont les hauteurs et les balances ne sont{' '}
          <strong>pas stockées</strong> dans les nœuds.
        </p>
        <p>
          Écrire un algorithme qui teste en <strong>un seul parcours linéaire</strong> <MathFormula tex="\Theta(n)" />{' '}
          si <code>A</code> est bien un arbre AVL (c’est-à-dire à la fois un ABR global et équilibré en chaque nœud).
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Vérifier SIMULTANÉMENT ABR + Équilibre |h(D) − h(G)| ≤ 1 en Θ(n)',
        body: (
          <ExCode
            color="text-emerald-200"
            code={`// Retourne un enregistrement (estAVL, hauteur)
// minA < A.val <= maxA garantit la propriété ABR en un seul parcours !
Fonction EstAVL_Rec(A, minA, maxA) -> (booléen, entier)
  Si A = VIDE alors retourner (Vrai, -1)
  Si A.val <= minA OU A.val > maxA alors
    retourner (Faux, 0)
  (okG, hG) ← EstAVL_Rec(A.gauche, minA, A.val)
  (okD, hD) ← EstAVL_Rec(A.droit,  A.val, maxA)
  h ← 1 + max(hG, hD)
  ok ← okG ET okD ET (|hD - hG| <= 1)
  retourner (ok, h)

Fonction EstAVL(A) -> booléen
  (ok, _) ← EstAVL_Rec(A, -∞, +∞)
  retourner ok
// Complexité : Θ(n) (chaque nœud visité au plus une fois en O(1)).`}
          />
        ),
      },
    ],
  },
  {
    id: 'asd3-f4-ex3',
    group: 'f4',
    moduleId: 'a3',
    ref: 'Feuille 4 · Ex 3',
    title: 'Variantes de ROTG(A) : ROTGbruteforce vs ROTGhaut & impact complexité',
    prompt: (
      <div className="space-y-2">
        <p>
          On compare deux manières d’implémenter la rotation gauche simple <code>ROTG(A)</code> sur un AVL :
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Écrire <code>ROTGbruteforce(A)</code>, qui recalcule les balances en appelant une fonction récursive <code>Hauteur()</code> sur les sous-arbres.</li>
          <li>Écrire <code>ROTGhaut(A)</code>, qui exploite un champ <code>X.hauteur</code> maintenu dans chaque nœud.</li>
          <li>Comparer la complexité de ces deux versions ainsi que leur impact sur le rééquilibrage et sur l’insertion dans un AVL.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q1 — ROTGbruteforce(A) : O(n) ⇒ dégrade l’ajout AVL en O(n) !',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-rose-200"
              code={`Fonction ROTGbruteforce(A) -> Noeud
  B ← A.droit
  A.droit ← B.gauche
  B.gauche ← A
  A.bal ← Hauteur(A.droit) - Hauteur(A.gauche)   // O(n) !
  B.bal ← Hauteur(B.droit) - Hauteur(B.gauche)   // O(n) !
  retourner B`}
            />
            <p>
              <strong>Impact :</strong> <code>Hauteur()</code> parcourt tout le sous-arbre en <strong>O(n)</strong>.
              Donc <code>ROTGbruteforce</code> coûte <strong>O(n)</strong>, le rééquilibrage passe à <strong>O(n)</strong>,
              et l’ajout dans l’AVL passe de O(log n) à <strong>O(n)</strong> !
            </p>
          </div>
        ),
      },
      {
        title: 'Q2 — ROTGhaut(A) : O(1) ⇒ préserve l’ajout AVL en O(log n) !',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`Fonction H(X) -> entier
  Si X = VIDE alors retourner -1 sinon retourner X.hauteur

Fonction ROTGhaut(A) -> Noeud
  B ← A.droit
  A.droit ← B.gauche
  B.gauche ← A
  // Mettre à jour A (nouveau fils) AVANT B (nouvelle racine) !
  A.hauteur ← 1 + max(H(A.gauche), H(A.droit))
  B.hauteur ← 1 + max(A.hauteur,   H(B.droit))
  A.bal ← H(A.droit) - H(A.gauche)
  B.bal ← H(B.droit) - A.hauteur
  retourner B`}
            />
            <ResultBanner>
              <strong>Complexité :</strong> <strong>O(1)</strong> ! En mettant aussi à jour <code>X.hauteur</code> en
              O(1) à chaque étape de la remontée (hauteur O(log n)), le rééquilibrage reste en <strong>O(1)</strong> et
              l’ajout reste en <strong>O(log n)</strong> !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'asd3-f4-ex4',
    group: 'f4',
    moduleId: 'a3',
    ref: 'Feuille 4 · Ex 4',
    title: 'Construire un AVL depuis un tableau trié S[1..n] sans rotation en Θ(n)',
    prompt: (
      <div className="space-y-2">
        <p>
          Soit <code>S[1..n]</code> un tableau trié par ordre croissant contenant <code>n</code> entiers distincts.
        </p>
        <p>
          Écrire un algorithme construisant un arbre AVL contenant toutes les clés de <code>S</code>{' '}
          <strong>sans utiliser la procédure d’insertion ni aucune rotation</strong>, en temps optimal{' '}
          <MathFormula tex="\Theta(n)" />, puis justifier sa validité et sa complexité.
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Diviser pour régner par la médiane — Complexité optimale Θ(n)',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`Fonction TableauVersAVL(S, g, d) -> Noeud
  Si g > d alors retourner VIDE
  m ← (g + d) div 2
  G ← TableauVersAVL(S, g, m - 1)
  D ← TableauVersAVL(S, m + 1, d)
  retourner NouveauNoeud(S[m], G, D)

// Appel initial : TableauVersAVL(S, 1, n)`}
            />
            <p>
              <strong>Correction :</strong> <code>S</code> étant trié, tout dans <code>S[g..m-1]</code> est{' '}
              <code>&lt; S[m]</code> et tout dans <code>S[m+1..d]</code> est <code>&gt; S[m]</code> (ABR). De plus les
              tailles des deux moitiés diffèrent d’au plus 1, donc par récurrence leurs hauteurs diffèrent d’au plus 1
              (AVL). <strong>Complexité :</strong> chaque élément est visité 1 fois en O(1) ⇒ <strong>Θ(n)</strong> !
            </p>
          </div>
        ),
      },
    ],
  },
  {
    id: 'asd3-f4-ex5',
    group: 'f4',
    moduleId: 'a3',
    ref: 'Feuille 4 · Ex 5',
    title: 'Preuve de la borne logarithmique de hauteur d’un AVL (h < 2 log₂ n)',
    prompt: (
      <div className="space-y-2">
        <p>
          On note <MathFormula tex="S(h)" /> le <strong>nombre minimal de sommets</strong> d’un arbre AVL de hauteur{' '}
          <MathFormula tex="h" /> (avec la convention qu’une feuille seule a une hauteur <code>0</code>).
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Donner <MathFormula tex="S(0)" /> et <MathFormula tex="S(1)" />, puis justifier la relation de récurrence <MathFormula tex="S(h) = S(h-1) + S(h-2) + 1" /> pour tout <MathFormula tex="h \ge 2" />.</li>
          <li>En déduire la minoration <MathFormula tex="S(h) > 2^{h/2}" />, puis prouver que tout AVL à <code>n</code> sommets vérifie <MathFormula tex="h < 2\log_2 n" />.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Étape 1 — Justification de S(h) = S(h − 1) + S(h − 2) + 1',
        body: (
          <p>
            Cas de base : <MathFormula tex="S(0) = 1" /> (racine seule) et <MathFormula tex="S(1) = 2" /> (racine + 1
            fils). Pour <MathFormula tex="h \ge 2" />, un AVL de hauteur <MathFormula tex="h" /> possède une racine (
            <code>+1</code>), un sous-arbre de hauteur exactement <MathFormula tex="h - 1" /> (pour que l’arbre atteigne
            la hauteur <MathFormula tex="h" />), et par condition d’équilibre <MathFormula tex="|\text{bal}| \le 1" />{' '}
            l’autre sous-arbre a une hauteur au moins <MathFormula tex="h - 2" />. Pour minimiser le nombre total de
            sommets, on choisit ces deux sous-arbres minimaux ⇒{' '}
            <MathFormula tex="S(h) = S(h-1) + S(h-2) + 1" /> !
          </p>
        ),
      },
      {
        title: 'Étape 2 — Minoration S(h) > 2^(h/2) et conclusion h < 2 log₂ n',
        body: (
          <div className="space-y-2">
            <p>
              Comme <MathFormula tex="S" /> est strictement croissante, <MathFormula tex="S(h-1) > S(h-2)" />, donc :
            </p>
            <MathFormula
              block
              tex="S(h) = S(h-1) + S(h-2) + 1 > 2\,S(h-2)"
            />
            <p>
              En appliquant cette inégalité par pas de 2 (et en vérifiant <MathFormula tex="S(0) = 1 = 2^0" /> et{' '}
              <MathFormula tex="S(1) = 2 > 2^{1/2}" />) :
            </p>
            <MathFormula
              block
              tex="n \ge S(h) > 2^{h/2} \;\Longrightarrow\; \log_2 n > \frac{h}{2} \;\Longrightarrow\; h < 2\log_2 n"
            />
          </div>
        ),
      },
    ],
  },

  // ==================== FEUILLE 4+ (RÉVISIONS) ====================
  {
    id: 'asd3-f4p-ex1',
    group: 'f4p',
    moduleId: 'a2',
    ref: 'Feuille 4+ · Ex 1',
    title: 'Coupure(A, X) d’un ABR en O(h) & AjoutRacine(A, X)',
    prompt: (
      <div className="space-y-2">
        <p>
          Étant donnés un ABR <code>A</code> et une clé <code>X</code>, on souhaite découper <code>A</code> en deux ABR{' '}
          <code>G</code> (contenant toutes les clés <code>≤ X</code>) et <code>D</code> (contenant toutes les clés{' '}
          <code>&gt; X</code>).
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Expliquer le principe d’une coupure efficace ne descendant qu’une seule branche en <code>O(h)</code>.</li>
          <li>Dérouler cette coupure sur l’ABR <code>51(21(13, 25), 67(56(53, _), 80))</code> pour <code>X = 66</code>.</li>
          <li>Écrire le pseudo-code récursif de la fonction <code>Coupure(A, X)</code>.</li>
          <li>En déduire la fonction <code>AjoutRacine(A, X)</code> qui insère <code>X</code> directement à la racine de l’ABR.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q1 & Q2 — Principe O(h) & Application avec X = 66',
        body: (
          <div className="space-y-2">
            <p>
              <strong>Trace sur <code>X = 66</code> :</strong>
            </p>
            <ol className="list-decimal pl-5 space-y-1 text-sm">
              <li>
                <code>51 ≤ 66</code> : <code>51</code> et tout son SAG <code>21(13,25)</code> vont dans <code>G</code> ;
                on coupe le SAD <code>67</code>.
              </li>
              <li>
                <code>67 &gt; 66</code> : <code>67</code> et son SAD <code>80</code> vont dans <code>D</code> ; on coupe
                le SAG <code>56(53, _)</code>.
              </li>
              <li>
                <code>56 ≤ 66</code> : <code>56(53, _)</code> va dans <code>G₂</code>, et son SAD est <code>VIDE</code> ⇒{' '}
                <code>D₂ = VIDE</code>.
              </li>
              <li>
                <strong>Recollage :</strong> <code>67.gauche ← VIDE</code> ⇒{' '}
                <code>D = 67(_, 80)</code> ; <code>51.droit ← 56(53, _)</code> ⇒{' '}
                <code>G = 51(21(13,25), 56(53,_))</code> !
              </li>
            </ol>
          </div>
        ),
      },
      {
        title: 'Q3 & Q4 — Fonctions Coupure(A, X) et AjoutRacine(A, X)',
        body: (
          <ExCode
            color="text-emerald-200"
            code={`Fonction Coupure(A, X) -> (ABR, ABR)
  Si A = VIDE alors retourner (VIDE, VIDE)
  Si A.val <= X alors
    (G1, D1) ← Coupure(A.droit, X)
    A.droit ← G1
    retourner (A, D1)
  Sinon
    (G1, D1) ← Coupure(A.gauche, X)
    A.gauche ← D1
    retourner (G1, A)

Fonction AjoutRacine(A, X) -> ABR
  (G, D) ← Coupure(A, X)
  retourner NouveauNoeud(X, G, D)   // Racine 66(51(...), 67(_, 80))`}
          />
        ),
      },
    ],
  },
  {
    id: 'asd3-f4p-ex2',
    group: 'f4p',
    moduleId: 'a3',
    ref: 'Feuille 4+ · Ex 2',
    title: 'AVL : insertions (13, 26, 31, 18, 12, 20, 11, 10) & suppressions (31, 13, 11, 10)',
    prompt: (
      <div className="space-y-2">
        <p>
          On applique la convention <code>bal = h(D) − h(G)</code> et le remplacement par le maximum du sous-arbre
          gauche lors d’une suppression à deux fils.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Construire l’arbre AVL par insertions successives de <code>13, 26, 31, 18, 12, 20, 11, 10</code>.</li>
          <li>À partir de l’AVL obtenu, supprimer successivement <code>31, 13, 11</code> puis <code>10</code> en détaillant chaque rotation.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q1 — Insertions successives (3 rotations : ROTG, DROTD, ROTD)',
        body: (
          <ExTable
            headers={['Insertion', 'Rotation', 'Arbre résultant']}
            monoCols={[0, 1, 2]}
            rows={[
              ['+13, +26', 'Aucune', '13[+1](_, 26[0])'],
              ['+31', 'ROTG(13)', '26[0](13[0], 31[0])'],
              ['+18, +12', 'Aucune', '26[-1](13[0](12[0], 18[0]), 31[0])'],
              ['+20', 'DROTD(26) = ROTG(13) puis ROTD(26)', '18[0](13[-1](12[0], _), 26[0](20[0], 31[0]))'],
              ['+11', 'ROTD(13)', '18[0](12[0](11[0], 13[0]), 26[0](20[0], 31[0]))'],
              ['+10', 'Aucune', '18[-1](12[-1](11[-1](10[0], _), 13[0]), 26[0](20[0], 31[0]))'],
            ]}
          />
        ),
      },
      {
        title: 'Q2 — Suppressions successives de 31, 13, 11, 10',
        body: (
          <ExTable
            headers={['Suppression', 'Rotation / Remplacement', 'Arbre résultant']}
            monoCols={[0, 2]}
            rows={[
              ['-31', 'Feuille supprimée, équilibré.', '18[-1](12[-1](11[-1](10[0], _), 13[0]), 26[-1](20[0], _))'],
              ['-13', '12 passe à bal = −2, fils gauche 11 à bal = −1 ⇒ ROTD(12) !', '18[0](11[0](10[0], 12[0]), 26[-1](20[0], _))'],
              ['-11', 'Remplacé par max(SAG) = 10. Aucune rotation.', '18[0](10[+1](_, 12[0]), 26[-1](20[0], _))'],
              ['-10', 'Fils unique 12 remonte. Arbre final équilibré !', '18[+1](12[0], 26[-1](20[0], _))'],
            ]}
          />
        ),
      },
    ],
  },
  {
    id: 'asd3-f4p-ex3',
    group: 'f4p',
    moduleId: 'a2',
    ref: 'Feuille 4+ · Ex 3',
    title: 'Tester si un arbre binaire est plein en un seul parcours Θ(n)',
    prompt: (
      <div className="space-y-2">
        <p>
          Un arbre binaire est dit <strong>plein</strong> si tous ses niveaux sont complètement remplis (chaque nœud
          interne a exactement 2 fils et toutes les feuilles sont à la même profondeur).
        </p>
        <p>
          Écrire un algorithme qui teste en <strong>un seul parcours</strong> <MathFormula tex="\Theta(n)" /> si un
          arbre binaire <code>A</code> donné est plein.
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Parcours suffixe remontant (estPlein, hauteur) — Θ(n)',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`Fonction EstPlein_Rec(A) -> (booléen, entier)
  Si A = VIDE alors retourner (Vrai, -1)
  (pG, hG) ← EstPlein_Rec(A.gauche)
  (pD, hD) ← EstPlein_Rec(A.droit)
  retourner (pG ET pD ET (hG = hD), 1 + max(hG, hD))

Fonction EstPlein(A) -> booléen
  (p, _) ← EstPlein_Rec(A)
  retourner p`}
            />
            <p>
              <strong>Justification :</strong> un arbre de hauteur <code>h</code> a tous ses niveaux complètement
              remplis ssi ses deux sous-arbres sont eux-mêmes pleins et ont exactement la même hauteur{' '}
              <code>h − 1</code> (ce qui garantit <MathFormula tex="2^{h+1} - 1" /> nœuds). Complexité :{' '}
              <strong>Θ(n)</strong> !
            </p>
          </div>
        ),
      },
    ],
  },
  {
    id: 'asd3-f4p-ex4',
    group: 'f4p',
    moduleId: 'a2',
    ref: 'Feuille 4+ · Ex 4',
    title: 'Reconstruire un arbre binaire depuis ses parcours Préfixe & Symétrique',
    prompt: (
      <div className="space-y-2">
        <p>
          On dispose de deux tableaux <code>Pref[1..n]</code> et <code>Sym[1..n]</code> qui sont deux permutations de{' '}
          <code>{'{1, …, n}'}</code> représentant respectivement le parcours <strong>préfixe</strong> et le parcours{' '}
          <strong>symétrique</strong> d’un même arbre binaire.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Ces deux parcours déterminent-ils toujours l’arbre binaire de manière unique ? Justifier.</li>
          <li>Écrire l’algorithme récursif reconstruisant cet arbre à partir de <code>Pref</code> et <code>Sym</code>, et indiquer sa complexité.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q1 — Unicité : OUI (car tous les éléments sont distincts)',
        body: (
          <p>
            <strong>OUI !</strong> Le premier élément de <code>Pref</code> est nécessairement la racine <code>r</code>.
            Comme <code>Pref</code> et <code>Sym</code> sont des permutations (éléments tous distincts), <code>r</code>{' '}
            apparaît à une position <strong>unique</strong> <code>k</code> dans <code>Sym</code> : les éléments avant{' '}
            <code>k</code> forment le SAG (de taille <code>tailleG</code>), ceux après <code>k</code> forment le SAD.
            Par récurrence sur la taille, l’arbre est unique !
          </p>
        ),
      },
      {
        title: 'Q2 — Algorithme récursif Construire(Pref, Sym)',
        body: (
          <ExCode
            color="text-emerald-200"
            code={`Fonction Construire(Pref, pDeb, pFin, Sym, sDeb, sFin) -> Noeud
  Si pDeb > pFin alors retourner VIDE
  r ← Pref[pDeb]
  // Trouver l'unique indice k tel que Sym[k] = r (O(1) avec tableau Pos[r])
  k ← sDeb
  Tant que Sym[k] ≠ r faire k ← k + 1
  tailleG ← k - sDeb
  G ← Construire(Pref, pDeb + 1, pDeb + tailleG, Sym, sDeb, k - 1)
  D ← Construire(Pref, pDeb + tailleG + 1, pFin, Sym, k + 1, sFin)
  retourner NouveauNoeud(r, G, D)

// Complexité : O(n²) par recherche linéaire de k, ou Θ(n) en précalculant Pos[Sym[i]] ← i !`}
          />
        ),
      },
    ],
  },
];
