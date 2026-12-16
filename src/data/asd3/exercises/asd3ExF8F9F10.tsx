import { Asd3WorkedExercise } from './asd3ExTypes';
import { ExCode, ExTable, ResultBanner } from '../../exercises/exPrimitives';
import { MathFormula } from '../../../components/MathText';

export const ASD3_EX_F8_F9_F10: Asd3WorkedExercise[] = [
  // ==================== FEUILLE 8 (HUFFMAN) ====================
  {
    id: 'asd3-f8-ex1',
    group: 'f8',
    moduleId: 'a5',
    ref: 'Feuille 8 · Ex 1',
    title: 'Huffman et Fibonacci : codage, gain exact & généralisation à n lettres',
    needsCalc: true,
    prompt: (
      <div className="space-y-2">
        <p>
          On considère un alphabet de 8 lettres dont les fréquences suivent les 8 premiers nombres de Fibonacci :{' '}
          <code>a : 1, b : 1, c : 2, d : 3, e : 5, f : 8, g : 13, h : 21</code> (soit 54 caractères au total).
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Construire l’arbre et la table du <strong>codage de Huffman</strong> pour ces 8 fréquences.</li>
          <li>Calculer le gain exact en nombre de bits par rapport à un codage de longueur fixe (3 bits par lettre).</li>
          <li>Généraliser la forme de l’arbre et les longueurs des codes pour <code>n</code> lettres de fréquences <code>F(1), …, F(n)</code>.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q1 — Fusions successives (arbre en peigne) & Table des codes',
        body: (
          <div className="space-y-2">
            <p>
              Fusions successives (toujours les 2 plus petits poids) : <code>a(1)+b(1)=2</code>, <code>2+c(2)=4</code>,{' '}
              <code>4+d(3)=7</code>, <code>7+e(5)=12</code>, <code>12+f(8)=20</code>, <code>20+g(13)=33</code>,{' '}
              <code>33+h(21)=54</code>.
            </p>
            <ExTable
              headers={['Lettre', 'Fréq.', 'Code Huffman', 'Longueur', 'Coût (fréq × long)']}
              monoCols={[0, 1, 2, 3, 4]}
              rows={[
                ['h', '21', '0', '1', '21'],
                ['g', '13', '10', '2', '26'],
                ['f', '8', '110', '3', '24'],
                ['e', '5', '1110', '4', '20'],
                ['d', '3', '11110', '5', '15'],
                ['c', '2', '111110', '6', '12'],
                ['b', '1', '1111110', '7', '7'],
                ['a', '1', '1111111', '7', '7'],
              ]}
            />
          </div>
        ),
      },
      {
        title: 'Q2 & Q3 — Gain de 30 bits & Généralisation à n lettres',
        body: (
          <div className="space-y-2">
            <p>
              • <strong>Codage fixe (8 lettres ⇒ 3 bits/lettre) :</strong> total lettres = 54 ⇒{' '}
              <code>54 × 3 = 162 bits</code>.
            </p>
            <p>
              • <strong>Codage de Huffman :</strong> <code>21+26+24+20+15+12+7+7 = 132 bits</code> ⇒{' '}
              <strong>Gain = 162 − 132 = 30 bits</strong> (≈ 18,5 %).
            </p>
            <ResultBanner>
              <strong>Généralisation (<MathFormula tex="n \ge 2" />) :</strong> par l’identité{' '}
              <MathFormula tex="\sum_{i=1}^{k} F(i) = F(k+2) - 1 < F(k+2)" />, à chaque étape la somme cumulée fusionne
              avec le terme suivant <MathFormula tex="F(k+1)" /> ⇒ l’arbre est toujours un{' '}
              <strong>peigne de hauteur n − 1</strong> ! Les longueurs sont : <code>1</code> pour <MathFormula tex="F(n)" />,{' '}
              <code>2</code> pour <MathFormula tex="F(n-1)" />, …, <code>n − 1</code> pour <MathFormula tex="F(2)" /> et{' '}
              <MathFormula tex="F(1)" />.
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'asd3-f8-ex2',
    group: 'f8',
    moduleId: 'a5',
    ref: 'Feuille 8 · Ex 2',
    title: 'Code de Huffman canonique & Décodage sans arbre (S = 1110111111100)',
    prompt: (
      <div className="space-y-2">
        <p>
          On encode les 6 notes <code>A, B, C, D, E, F</code> dont les probabilités respectives sont{' '}
          <code>0.10, 0.20, 0.55, 0.06, 0.07, 0.02</code>.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Déterminer le codage de Huffman associé, puis le transformer en <strong>code de Huffman canonique</strong>.</li>
          <li>
            En ne transmettant que l’ordre des notes et les longueurs (<code>min = 1</code>, <code>max = 5</code>,
            distribution : <code>1, 1, 1, 1, 2</code>), reconstruire les codes et décoder le flux binaire{' '}
            <code>S = 1110111111100</code>.
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q1 — Arbre de Huffman & Transformation canonique',
        body: (
          <div className="space-y-2">
            <p>
              Tri par proba croissante : <code>F(0.02), D(0.06), E(0.07), A(0.10), B(0.20), C(0.55)</code>. Fusions :{' '}
              <code>F+D=0.08</code>, <code>E+0.08=0.15</code>, <code>A+0.15=0.25</code>, <code>B+0.25=0.45</code>,{' '}
              <code>0.45+C=1.00</code> ⇒ longueurs <code>C:1, B:2, A:3, E:4, D:5, F:5</code> (distribution{' '}
              <code>1, 1, 1, 1, 2</code> !).
            </p>
            <ExTable
              headers={['Note', 'Proba', 'Longueur', 'Code canonique']}
              monoCols={[0, 1, 2, 3]}
              rows={[
                ['C', '0.55', '1', '0'],
                ['B', '0.20', '2', '10'],
                ['A', '0.10', '3', '110'],
                ['E', '0.07', '4', '1110'],
                ['D', '0.06', '5', '11110'],
                ['F', '0.02', '5', '11111'],
              ]}
            />
          </div>
        ),
      },
      {
        title: 'Q2 — Décodage pas à pas de S = 1110111111100',
        body: (
          <div className="space-y-2">
            <p className="font-mono text-xs sm:text-sm">
              1110 | 11111 | 110 | 0 → E | F | A | C
            </p>
            <ResultBanner>
              Le texte décodé est exactement <strong><code>EFAC</code></strong> !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'asd3-f8-ex3',
    group: 'f8',
    moduleId: 'a5',
    ref: 'Feuille 8 · Ex 3',
    title: 'Compression Huffman par blocs de taille 2 (nombres premiers < 100)',
    needsCalc: true,
    prompt: (
      <div className="space-y-2">
        <p>
          On forme un mot binaire de 100 bits <code>u₁…u₁₀₀</code> tel que <code>uᵢ = 1</code> si et seulement si{' '}
          <code>i</code> est un nombre premier (il y a 25 nombres premiers inférieurs à 100). On découpe ce mot en 50
          blocs consécutifs de 2 bits : <code>u₁u₂, u₃u₄, …, u₉₉u₁₀₀</code>.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Déterminer le nombre d’occurrences de chacun des 4 blocs possibles (<code>00</code>, <code>01</code>, <code>10</code>, <code>11</code>) sans écrire tout le mot.</li>
          <li>Construire l’arbre de Huffman correspondant à ces blocs.</li>
          <li>Calculer la taille totale (en bits) du message compressé et le gain par rapport aux 100 bits initiaux.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q1 — Dénombrement exact des 50 blocs (sans écrire le mot !)',
        body: (
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>
              <strong>Bloc <code>11</code> : 0 occurrence !</strong> Car <code>2n</code> est pair ; le seul premier pair
              est <code>2</code> (pour <code>n = 1</code>), mais <code>2n − 1 = 1</code> n’est pas premier.
            </li>
            <li>
              <strong>Bloc <code>01</code> : 1 occurrence</strong> (le bloc <code>u₁u₂ = 01</code> correspondant à{' '}
              <code>(1, 2)</code>).
            </li>
            <li>
              <strong>Bloc <code>10</code> : 24 occurrences</strong> (les 24 autres nombres premiers sont impairs,
              suivis d’un nombre pair composé).
            </li>
            <li>
              <strong>Bloc <code>00</code> : 50 − 24 − 1 = 25 occurrences</strong> (vérification : 25 + 24 + 1 = 50).
            </li>
          </ul>
        ),
      },
      {
        title: 'Q2 & Q3 — Arbre de Huffman & Taille compressée = 75 bits',
        body: (
          <div className="space-y-2">
            <p>
              Fusions sur les 3 blocs présents : <code>01(1) + 10(24) = 25</code>, puis <code>25 + 00(25) = 50</code>.
              Codes : <code>00 → 0</code> (1 bit), <code>10 → 10</code> (2 bits), <code>01 → 11</code> (2 bits).
            </p>
            <ResultBanner>
              Taille compressée = <code>25 × 1 + 24 × 2 + 1 × 2 = 25 + 48 + 2 = </code><strong>75 bits</strong> (au
              lieu de 100 bits : gain de 25 % !).
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  // ==================== FEUILLE 9 (PROG. DYNAMIQUE) ====================
  {
    id: 'asd3-f9-ex1',
    group: 'f9',
    moduleId: 'a6',
    ref: 'Feuille 9 · Ex 1',
    title: 'PLSSC : Sans mémoire Θ(2^n) vs Avec mémoïsation O(n²)',
    prompt: (
      <div className="space-y-2">
        <p>
          On cherche la <strong>Plus Longue Sous-Séquence Strictement Croissante (PLSSC)</strong> d’un tableau d’entiers{' '}
          <code>S[1..n]</code>. On note <code>L[i]</code> la longueur de la plus longue sous-séquence strictement
          croissante <strong>commençant à l’indice <code>i</code></strong>.
        </p>
        <p>
          Suite exemple (<code>n = 10</code>) : <code>S = [3, 8, 12, 1, 3, 9, 13, 14, 15, 16]</code>.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Écrire une fonction récursive <code>PLSSCSansMemoire(i)</code> qui calcule et retourne <code>L[i]</code> sans stocker les résultats intermédiaires.</li>
          <li>Déterminer sa complexité au pire cas (en précisant l’entrée qui réalise ce pire cas).</li>
          <li>Écrire une procédure récursive <code>PLSSCAvecMemoire(i)</code> utilisant un tableau global <code>L[1..n]</code> (initialisé à 0) pour mémoïser chaque sous-problème.</li>
          <li>Calculer le tableau <code>L</code> sur la suite exemple et justifier la nouvelle complexité en temps et en espace.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q1 & Q2 — PLSSCSansMemoire(i) & Complexité exponentielle Θ(2^n)',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-rose-200"
              code={`Fonction PLSSCSansMemoire(i) -> entier
  best ← 0
  Pour j de i + 1 à n faire
    Si S[j] > S[i] alors
      v ← PLSSCSansMemoire(j)
      Si v > best alors best ← v
  retourner 1 + best`}
            />
            <p>
              <strong>Complexité :</strong> au pire cas (suite strictement croissante),{' '}
              <MathFormula tex="T(i) = 1 + \sum_{j=i+1}^{n} T(j) = 2^{n-i}" /> ⇒ <strong>Θ(2^n)</strong> appels !
            </p>
          </div>
        ),
      },
      {
        title: 'Q3 & Q4 — PLSSCAvecMemoire(i), Tableau sur exemple & Complexité O(n²)',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`// Tableau global L[1..n] initialisé à 0
Procédure PLSSCAvecMemoire(i)
  best ← 0
  Pour j de i + 1 à n faire
    Si S[j] > S[i] alors
      Si L[j] = 0 alors PLSSCAvecMemoire(j)
      Si L[j] > best alors best ← L[j]
  L[i] ← 1 + best

// Appel global :
// Pour i de 1 à n faire : Si L[i] = 0 alors PLSSCAvecMemoire(i)
// Longueur PLSSC = max(L[1..n])`}
            />
            <ResultBanner>
              Sur l’exemple : <code>L = [7, 6, 5, 7, 6, 5, 4, 3, 2, 1]</code> ⇒ <strong>PLSSC = 7</strong>. Chaque{' '}
              <code>L[j]</code> est calculé 1 seule fois en <code>O(n − j)</code> ⇒ complexité globale{' '}
              <strong>O(n²)</strong> (espace Θ(n)) !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  // ==================== FEUILLE 10 (RÉVISIONS 2) ====================
  {
    id: 'asd3-f10-ex1',
    group: 'f10',
    moduleId: 'a4',
    ref: 'Feuille 10 · Ex 1',
    title: 'DAG rouge/vert : calculer s.VoitRouge (autre que s lui-même) en 1 DFS',
    prompt: (
      <div className="space-y-2">
        <p>
          Soit <code>G = (S, A)</code> un graphe orienté sans circuits (<strong>DAG</strong>) dont chaque sommet{' '}
          <code>s</code> possède un attribut <code>s.couleur ∈ {'{rouge, vert}'}</code>.
        </p>
        <p>
          Écrire un algorithme en un <strong>unique parcours en profondeur (DFS)</strong> <MathFormula tex="\Theta(n + m)" />{' '}
          qui calcule pour tout sommet <code>s</code> le booléen <code>s.VoitRouge</code>, vrai si et seulement s’il
          existe un sommet rouge <strong>autre que <code>s</code> lui-même</strong> atteignable depuis <code>s</code>{' '}
          (chemin d’au moins un arc).
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Algorithme par unique DFS post-ordre — Θ(n + m)',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`Procédure DFS_VR(s)
  visite[s] ← Vrai
  s.VoitRouge ← Faux
  Pour tout v ∈ succ(s) faire
    Si NON visite[v] alors DFS_VR(v)
    Si (v.couleur = rouge) OU v.VoitRouge alors
      s.VoitRouge ← Vrai

Procédure VoitRouge(G)
  Pour tout s ∈ S faire visite[s] ← Faux
  Pour tout s ∈ S faire
    Si NON visite[s] alors DFS_VR(s)`}
            />
            <p>
              <strong>Subtilité clé :</strong> <code>s.VoitRouge</code> ne teste PAS <code>s.couleur = rouge</code>, mais
              chaque prédécesseur de <code>s</code> teste <code>(s.couleur = rouge) OU s.VoitRouge</code> ! Complexité :{' '}
              <strong>Θ(n + m)</strong> (grâce au DAG et au marquage <code>visite</code>).
            </p>
          </div>
        ),
      },
    ],
  },
  {
    id: 'asd3-f10-ex3',
    group: 'f10',
    moduleId: 'a2',
    ref: 'Feuille 10 · Ex 3',
    title: 'R-quadtree d’une image 2^k × 2^k : hauteur, niveaux, pixels & pourcentage',
    needsCalc: true,
    prompt: (
      <div className="space-y-2">
        <p>
          Une image carrée en noir et blanc de taille <MathFormula tex="2^k \times 2^k" /> pixels est compressée par un{' '}
          <strong>R-quadtree</strong> <code>T</code> (arbre quaternaire où chaque nœud <code>v</code> possède{' '}
          <code>v.couleur</code>, quatre fils <code>v.1, v.2, v.3, v.4</code> et un champ <code>v.niveau</code>{' '}
          initialisé à 0).
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Quelle est la hauteur maximale de <code>T</code> en fonction de <code>k</code> ? Donner un exemple concret pour <code>k = 3</code> (image 8 × 8).</li>
          <li>Écrire un algorithme qui met à jour le champ <code>v.niveau</code> de chaque sommet de <code>T</code> avec sa vraie profondeur (racine au niveau 0).</li>
          <li>Combien de pixels blancs représente une feuille blanche située au niveau <code>h</code> ?</li>
          <li>Écrire un algorithme calculant le pourcentage total de pixels blancs de l’image en temps linéaire <MathFormula tex="\Theta(|T|)" />.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q1 & Q3 — Hauteur max = k & Surface d’une feuille au niveau h = 4^(k − h)',
        body: (
          <div className="space-y-2">
            <p>
              • <strong>Q1 :</strong> chaque subdivision divise la largeur et la hauteur par 2 (<MathFormula tex="2^k \to 2^{k-1} \to \dots \to 1" />) ⇒{' '}
              <strong>hauteur maximale = k</strong>. Exemple pour <code>k = 3</code> (image 8 × 8) : une image toute
              blanche sauf 1 unique pixel noir en haut à gauche (ou un damier alterné) impose 3 subdivisions successives ⇒
              hauteur = 3.
            </p>
            <p>
              • <strong>Q3 :</strong> un sommet blanc <code>w</code> au niveau <code>h</code> représente un carré de côté{' '}
              <MathFormula tex="2^{k-h}" />, soit <MathFormula tex="2^{k-h} \times 2^{k-h} = 4^{k-h}" />{' '}
              <strong>pixels blancs</strong> !
            </p>
          </div>
        ),
      },
      {
        title: 'Q2 & Q4 — Calcul des vrais niveaux & Pourcentage de pixels blancs — Θ(|T|)',
        body: (
          <ExCode
            color="text-emerald-200"
            code={`// Q2 : Mettre à jour v.niveau (appel : VraisNiveaux(T, 0))
Procédure VraisNiveaux(v, niv)
  Si v = VIDE alors retourner
  v.niveau ← niv
  VraisNiveaux(v.1, niv + 1) ; VraisNiveaux(v.2, niv + 1)
  VraisNiveaux(v.3, niv + 1) ; VraisNiveaux(v.4, niv + 1)

// Q4 : Pourcentage de pixels blancs
Fonction PixelsBlancs(v, k) -> entier
  Si v = VIDE alors retourner 0
  Si v.1 = VIDE alors   // Feuille !
    Si v.couleur = blanc alors retourner 4^(k - v.niveau)
    Sinon retourner 0
  retourner PixelsBlancs(v.1, k) + PixelsBlancs(v.2, k)
          + PixelsBlancs(v.3, k) + PixelsBlancs(v.4, k)

Fonction PourcentageBlancs(T, k) -> réel
  VraisNiveaux(T, 0)
  retourner 100.0 * PixelsBlancs(T, k) / (4^k)`}
          />
        ),
      },
    ],
  },
  {
    id: 'asd3-f10-ex4',
    group: 'f10',
    moduleId: 'a2',
    ref: 'Feuille 10 · Ex 4',
    title: 'Successeur d’un élément x dans un ABR sans tableau — O(h)',
    prompt: (
      <div className="space-y-2">
        <p>
          On dispose d’un Arbre Binaire de Recherche <code>A</code> (sans pointeur vers le père) et d’une clé{' '}
          <code>x</code> présente dans <code>A</code>.
        </p>
        <p>
          Écrire une procédure itérative qui affiche le <strong>successeur</strong> de <code>x</code> dans l’ordre
          croissant (ou un message indiquant que <code>x</code> est le plus grand élément de l’arbre), en temps{' '}
          <code>O(h)</code> et <strong>sans utiliser de tableau auxiliaire</strong>.
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Algorithme itératif en O(h) temps et O(1) espace',
        body: (
          <ExCode
            color="text-emerald-200"
            code={`Procédure SuccesseurABR(A, x)
  cur ← A
  cand ← VIDE       // Dernier ancêtre où l'on a tourné à GAUCHE
  Tant que cur ≠ VIDE ET cur.val ≠ x faire
    Si x < cur.val alors
      cand ← cur
      cur ← cur.gauche
    Sinon
      cur ← cur.droit

  Si cur.droit ≠ VIDE alors
    // Cas 1 : minimum du sous-arbre droit de x
    s ← cur.droit
    Tant que s.gauche ≠ VIDE faire s ← s.gauche
    Afficher("Successeur = ", s.val)
  Sinon si cand ≠ VIDE alors
    // Cas 2 : dernier ancêtre à gauche
    Afficher("Successeur = ", cand.val)
  Sinon
    Afficher("x est le plus grand élément de l'ABR")`}
          />
        ),
      },
    ],
  },
  {
    id: 'asd3-f10-ex5',
    group: 'f10',
    moduleId: 'a3',
    ref: 'Feuille 10 · Ex 5',
    title: 'AVL complet : vérif., +6.5, +7.5, −9, −8, −2 & exemple à 2 rotations',
    prompt: (
      <div className="space-y-2">
        <p>
          On considère l’arbre binaire <code>5(3(1(_, 2), 4), 10(8(6(_, 7), 9), 11(_, 12)))</code> (convention{' '}
          <code>bal = h(D) − h(G)</code>, et remplacement par le max du sous-arbre gauche lors d’une suppression).
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Calculer les balances de tous les nœuds pour vérifier que cet arbre est bien un AVL.</li>
          <li>Exécuter successivement les cinq opérations <code>+6.5</code>, <code>+7.5</code>, <code>−9</code>, <code>−8</code> puis <code>−2</code>, en indiquant chaque rotation effectuée.</li>
          <li>Construire un exemple d’arbre AVL dans lequel une unique suppression déclenche <strong>au moins 2 rotations</strong> en remontant.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q1 — Vérification AVL (balances bal = h(D) − h(G))',
        body: (
          <p className="font-mono text-xs leading-relaxed">
            5[+1] (SAG h=2, SAD h=3) · 3[−1] · 1[+1] · 2[0] · 4[0] · 10[−1] (SAG h=2, SAD h=1) · 8[−1] · 6[+1] · 7[0] ·
            9[0] · 11[+1] · 12[0]. Toutes les balances sont dans {'{−1, 0, +1}'} et l’ordre ABR est respecté ⇒{' '}
            <strong>c’est bien un AVL !</strong>
          </p>
        ),
      },
      {
        title: 'Q2 — Séquence complète (+6.5, +7.5, −9, −8, −2)',
        body: (
          <ExTable
            headers={['Opération', 'Rotation / Détail', 'Arbre résultant']}
            monoCols={[0, 2]}
            rows={[
              ['(a) +6.5', 'Sous 7 (gauche) ⇒ bal(6)=+2, bal(7)=−1 ⇒ DROTG(6) = ROTD(7) puis ROTG(6)', '5[+1](3[-1](1[+1](_,2[0]),4[0]), 10[-1](8[-1](6.5[0](6[0],7[0]),9[0]), 11[+1](_,12[0])))'],
              ['(b) +7.5', 'Sous 7 (droite) ⇒ bal(8)=−2, bal(6.5)=+1 ⇒ DROTD(8) = ROTG(6.5) puis ROTD(8)', '5[+1](3[-1](1[+1](_,2[0]),4[0]), 10[-1](7[0](6.5[-1](6[0],_),8[0](7.5[0],9[0])), 11[+1](_,12[0])))'],
              ['(c) −9', 'Feuille supprimée : bal(8) passe à −1. Aucune rotation.', '5[+1](3[-1](1[+1](_,2[0]),4[0]), 10[-1](7[0](6.5[-1](6[0],_),8[-1](7.5[0],_)), 11[+1](_,12[0])))'],
              ['(d) −8', 'Fils unique 7.5 remplace 8 : bal(7) passe à −1. Aucune rotation.', '5[+1](3[-1](1[+1](_,2[0]),4[0]), 10[-1](7[-1](6.5[-1](6[0],_),7.5[0]), 11[+1](_,12[0])))'],
              ['(e) −2', 'SAG de 5 passe de h=2 à h=1 ⇒ bal(5)=+2, bal(10)=−1 ⇒ DROTG(5) = ROTD(10) puis ROTG(5) !', '7[0](5[0](3[0](1[0],4[0]), 6.5[-1](6[0],_)), 10[+1](7.5[0], 11[+1](_,12[0])))'],
            ]}
          />
        ),
      },
      {
        title: 'Q3 — Exemple vérifié d’AVL où 1 suppression déclenche 2 rotations',
        body: (
          <div className="space-y-2">
            <ExCode
              label="AVL initial (13 nœuds, hauteur 4) — puis suppression de 1"
              color="text-sky-200"
              code={`Init : 5[+1]( 2[+1](1[0], 3[+1](_, 4[0])),  9[+1](7[0](6[0], 8[0]), 11[+1](10[0], 12[+1](_, 13[0]))) )

Suppression de 1 :
  1) Nœud 2 passe à bal = +2 (fils droit 3 à bal = +1) ⇒ ROTG(2) -> 3[0](2[0], 4[0]) !
     La hauteur du SAG de 5 passe de 2 à 1 !
  2) En remontant, racine 5 passe à bal = 3 - 1 = +2 (fils droit 9 à bal = +1) ⇒ ROTG(5) !
  Final : 9[0]( 5[0](3[0](2[0], 4[0]), 7[0](6[0], 8[0])),  11[+1](10[0], 12[+1](_, 13[0])) )`}
            />
          </div>
        ),
      },
    ],
  },
  {
    id: 'asd3-f10-ex6',
    group: 'f10',
    moduleId: 'a2',
    ref: 'Feuille 10 · Ex 6',
    title: 'Tester si un arbre binaire rouge/vert est non-discriminatoire — Θ(n)',
    prompt: (
      <div className="space-y-2">
        <p>
          Dans un arbre binaire <code>A</code> à <code>n</code> nœuds, chaque nœud <code>B</code> porte une couleur{' '}
          <code>B.col ∈ {'{rouge, vert}'}</code>. On dit que <code>A</code> est <strong>non-discriminatoire</strong> si,
          pour tout sous-arbre <code>B</code>, l’écart entre le nombre de sommets rouges <code>r(B)</code> et le nombre
          de sommets verts <code>v(B)</code> vérifie <code>|r(B) − v(B)| ≤ 1</code>.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Écrire l’algorithme le plus efficace possible testant si <code>A</code> est non-discriminatoire.</li>
          <li>Donner sa complexité temporelle et justifier son optimalité.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q1 & Q2 — Parcours suffixe remontant (ok, r(B) − v(B)) — Θ(n)',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`// Remonte (ok, diff) où diff = r(B) - v(B)
Fonction NonDiscrim_Rec(B) -> (booléen, entier)
  Si B = VIDE alors retourner (Vrai, 0)
  (okG, dG) ← NonDiscrim_Rec(B.gauche)
  (okD, dD) ← NonDiscrim_Rec(B.droit)
  delta ← si B.col = rouge alors +1 sinon -1
  diff ← dG + dD + delta
  ok ← okG ET okD ET (|diff| <= 1)
  retourner (ok, diff)

Fonction EstNonDiscriminatoire(A) -> booléen
  (ok, _) ← NonDiscrim_Rec(A)
  retourner ok`}
            />
            <ResultBanner>
              <strong>Complexité : Θ(n) !</strong> Chaque nœud est visité une seule fois et effectue O(1) opérations
              arithmétiques et booléennes. (C’est optimal car il faut au moins lire la couleur de chaque nœud.)
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'asd3-f10-ex7',
    group: 'f10',
    moduleId: 'a3',
    ref: 'Feuille 10 · Ex 7',
    title: 'Algorithme complet DROTG(A) en temps constant O(1)',
    prompt: (
      <div className="space-y-2">
        <p>
          Dans un arbre AVL dont chaque nœud <code>X</code> stocke son champ <code>X.hauteur</code> et sa balance{' '}
          <code>X.bal</code>, un nœud <code>A</code> présente un déséquilibre <code>bal(A) = +2</code> avec{' '}
          <code>bal(A.droit) = −1</code>.
        </p>
        <p>Écrire la fonction complète <code>DROTG(A)</code> de sorte qu’elle réalise les étapes suivantes en <strong>temps constant O(1)</strong> :</p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Réorganiser les pointeurs pour effectuer la double rotation gauche.</li>
          <li>Mettre à jour les champs <code>hauteur</code> dans le bon ordre.</li>
          <li>Mettre à jour les champs <code>bal</code> <strong>à partir des hauteurs stockées</strong>.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Implémentation complète en O(1)',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`Fonction H(X) -> entier
  Si X = VIDE alors retourner -1 sinon retourner X.hauteur

Fonction DROTG(A) -> Noeud
  B ← A.droit
  C ← B.gauche
  // 1. Rotation (préserve T1 < A < T2 < C < T3 < B < T4)
  A.droit  ← C.gauche
  B.gauche ← C.droit
  C.gauche ← A
  C.droit  ← B
  // 2. Mise à jour des hauteurs (A et B AVANT C !)
  A.hauteur ← 1 + max(H(A.gauche), H(A.droit))
  B.hauteur ← 1 + max(H(B.gauche), H(B.droit))
  C.hauteur ← 1 + max(A.hauteur,   B.hauteur)
  // 3. Mise à jour des balances en utilisant les hauteurs
  A.bal ← H(A.droit) - H(A.gauche)
  B.bal ← H(B.droit) - H(B.gauche)
  C.bal ← B.hauteur  - A.hauteur
  retourner C`}
            />
            <ResultBanner>
              <strong>Complexité : O(1)</strong> — nombre fixe d’affectations de pointeurs, d’additions, de{' '}
              <code>max</code> et de soustractions, sans aucun appel récursif ni parcours de sous-arbre !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
];
