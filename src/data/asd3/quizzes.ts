import { Asd3QuizQuestion } from '../../types';

export const ASD3_QUIZ_QUESTIONS: Asd3QuizQuestion[] = [
  // ==================== A1 : Complexité, Tri & Arbres (10 Q) ====================
  {
    id: 'asq01',
    moduleId: 'a1',
    difficulty: 'facile',
    question: 'Dans le tableau de la Feuille 1 Ex 1, quelle est la complexité au pire cas de « Chercher un élément » et « Calcul Min/Max » dans un tableau TRIÉ ?',
    options: [
      'Chercher : O(log n) ; Min/Max : O(1)',
      'Chercher : O(n) ; Min/Max : O(1)',
      'Chercher : O(log n) ; Min/Max : O(log n)',
      'Chercher : O(1) ; Min/Max : O(n)',
    ],
    correctIndex: 0,
    explanation:
      'Dans un tableau trié, la recherche dichotomique s’effectue en O(log n), tandis que le minimum (T[1]) et le maximum (T[n]) s’obtiennent immédiatement en temps constant O(1) !',
  },
  {
    id: 'asq02',
    moduleId: 'a1',
    difficulty: 'moyen',
    question: 'Dans la Feuille 1 Ex 2 (Tri par dénombrement sur [1..max]), quelle est la complexité en temps de l’Algorithme 3 (un seul parcours pour compter tous les éléments) ?',
    options: [
      'Θ(n + max)',
      'Θ(n · max)',
      'Θ(n log n)',
      'Θ(n²)',
    ],
    correctIndex: 0,
    explanation:
      'Un parcours de T en Θ(n) incrémente C[T[i]], puis un parcours de C[1..max] réécrit les n éléments dans T en Θ(n + max). L’espace auxiliaire est Θ(max).',
  },
  {
    id: 'asq03',
    moduleId: 'a1',
    difficulty: 'examen',
    question: 'Pourquoi le tri par dénombrement (Algo 3) en Θ(n + max) ne contredit-il PAS la borne inférieure Ω(n log n) du tri ?',
    options: [
      'Car Ω(n log n) ne s’applique qu’aux tris par COMPARAISON, alors que le tri par dénombrement utilise l’indexation directe sur des entiers bornés',
      'Car Ω(n log n) est fausse dès que n > 1000',
      'Car n + max est toujours supérieur à n log n',
      'Car l’algorithme 3 utilise un arbre AVL en interne',
    ],
    correctIndex: 0,
    explanation:
      'La preuve par arbre de décision (n! feuilles ⇒ hauteur ≥ log₂(n!) = Ω(n log n)) suppose qu’on n’obtient d’information que par comparaisons binaires. Ici on exploite la valeur entière comme indice de tableau.',
  },
  {
    id: 'asq04',
    moduleId: 'a1',
    difficulty: 'moyen',
    question: 'Dans la Feuille 1 Ex 2, quelle est la complexité au pire cas de l’Algorithme 1 (pour chaque v ∈ [1..max], parcourir T) ?',
    options: [
      'Θ(n · max)',
      'Θ(n + max)',
      'Θ(n log max)',
      'Θ(max²)',
    ],
    correctIndex: 0,
    explanation:
      'Pour chacune des `max` valeurs possibles, on parcourt tout le tableau T de taille n ⇒ max × n = Θ(n · max).',
  },
  {
    id: 'asq05',
    moduleId: 'a1',
    difficulty: 'facile',
    question: 'Pour l’arbre d’expression de la Feuille 2 Figure 1 (`((c*(a+b))-(a-d))`), quel est le résultat du parcours PRÉFIXE ?',
    options: [
      '- * c + a b - a d',
      'c a b + * a d - -',
      'c * a + b - a - d',
      '- - a d * c + a b',
    ],
    correctIndex: 0,
    explanation:
      'Préfixe = Racine, Gauche, Droite : racine `-`, puis SAG (`*`, `c`, `+`, `a`, `b`), puis SAD (`-`, `a`, `d`) ⇒ `- * c + a b - a d`.',
  },
  {
    id: 'asq06',
    moduleId: 'a1',
    difficulty: 'facile',
    question: 'Un parcours préfixe visite chaque nœud d’un arbre à n nœuds en comptant jusqu’à n dans chaque nœud (Feuille 2 Ex 1 Q2b). Quelle est la complexité totale ?',
    options: [
      'Θ(n²)',
      'Θ(n)',
      'Θ(n log n)',
      'Θ(2^n)',
    ],
    correctIndex: 0,
    explanation:
      'Chaque nœud est visité 1 fois, et l’action locale coûte Θ(n) ⇒ n × Θ(n) = Θ(n²). (En revanche, compter jusqu’à 64 coûte O(1) par nœud ⇒ Θ(n).)',
  },
  {
    id: 'asq07',
    moduleId: 'a1',
    difficulty: 'moyen',
    question: 'Dans la Feuille 2 Ex 3, quelle propriété vérifie le booléen `Sympa` calculé en un seul parcours post-ordre ?',
    options: [
      'Pour tout sous-arbre B de A, hauteur(G(B)) ≤ hauteur(D(B))',
      'La racine a une hauteur paire',
      'Pour tout sous-arbre B de A, |hauteur(G(B)) − hauteur(D(B))| ≤ 1',
      'Toutes les feuilles sont au même niveau',
    ],
    correctIndex: 0,
    explanation:
      'Ex 3 Q2 demande : pour tout sous-arbre B, la hauteur du SAG G(B) est ≤ la hauteur du SAD D(B). On calcule simultanément `B.hauteur` et `Sympa` en un unique parcours suffixe Θ(n) !',
  },
  {
    id: 'asq08',
    moduleId: 'a1',
    difficulty: 'moyen',
    question: 'Dans la variante itérative du parcours préfixe (Feuille 2 Ex 4) pour un arbre d’arité arbitraire, que fait-on après avoir dépilé un nœud u ?',
    options: [
      'On traite u, puis on empile les fils de u de DROITE à GAUCHE',
      'On empile les fils de u de gauche à droite, puis on traite u',
      'On enfile les fils de u dans une file FIFO',
      'On empile uniquement le premier et le dernier fils de u',
    ],
    correctIndex: 0,
    explanation:
      'La pile étant LIFO, empiler les fils en ordre inverse (du dernier au premier) garantit que le 1er fils sera dépilé en premier, reproduisant exactement l’ordre préfixe récursif en Θ(n) !',
  },
  {
    id: 'asq09',
    moduleId: 'a1',
    difficulty: 'facile',
    question: 'Dans la recherche dichotomique (Feuille 1 Ex 3), quelle inégalité majore C(n) ?',
    options: [
      'C(n) ≤ C(⌊n/2⌋) + 1  (ou +2 selon le comptage), donc C(n) = O(log n)',
      'C(n) ≤ 2 · C(n/2) + 1, donc C(n) = O(n)',
      'C(n) ≤ C(n − 1) + 1, donc C(n) = O(n)',
      'C(n) ≤ C(n/2) + n, donc C(n) = O(n)',
    ],
    correctIndex: 0,
    explanation:
      'À chaque étape, on compare x à l’élément du milieu et on élimine au moins la moitié du tableau ⇒ un seul sous-problème de taille ≤ n/2 ⇒ C(n) = O(log₂ n).',
  },
  {
    id: 'asq10',
    moduleId: 'a1',
    difficulty: 'moyen',
    question: 'Pour afficher une expression arithmétique parenthésée `((c*(a+b))-(a-d))` (Feuille 2 Ex 2), quand affiche-t-on les parenthèses ?',
    options: [
      'Uniquement autour des nœuds internes (opérateurs) : "(" avant SAG, puis opérateur, puis SAD, puis ")" ; rien autour des feuilles',
      'Autour de chaque nœud y compris les feuilles',
      'En parcours préfixe uniquement',
      'En parcours suffixe uniquement',
    ],
    correctIndex: 0,
    explanation:
      'Les feuilles (`a`, `b`, `c`, `d`) s’affichent sans parenthèses ; tout nœud interne (opérateur) affiche `(`, visite son SAG, affiche son opérateur, visite son SAD, puis affiche `)` ⇒ Θ(n).',
  },

  // ==================== A2 : ABR & Algorithmes sur Arbres (10 Q) ====================
  {
    id: 'asq11',
    moduleId: 'a2',
    difficulty: 'examen',
    question: 'Lequel de ces arbres a un parcours symétrique croissant, tout en N’ÉTANT PAS un ABR selon la convention ASD 3 (≤ à gauche, < à droite) (Feuille 3 Ex 1 Q3) ?',
    options: [
      'Racine 5 avec un fils droit 5 (et pas de fils gauche)',
      'Racine 5 avec un fils gauche 5 (et pas de fils droit)',
      'Racine 5 avec fils gauche 3 et fils droit 7',
      'Un arbre vide',
    ],
    correctIndex: 0,
    explanation:
      'Dans un ABR (Feuille 3 Ex 2), r doit être STRICTEMENT inférieur au min du SAD (r < min(SAD)). Avec 5 en fils droit de 5, le parcours symétrique donne `5, 5` (croissant) mais 5 < 5 est FAUX ⇒ pas un ABR !',
  },
  {
    id: 'asq12',
    moduleId: 'a2',
    difficulty: 'moyen',
    question: 'Après insertions successives dans un ABR vide de `12, 8, 9, 14, 16, 13, 11, 10, 7` (F3 Ex 1), quels sont les fils du nœud `9` ?',
    options: [
      'Aucun fils gauche, fils droit = 11 (qui a 10 en fils gauche)',
      'Fils gauche = 8, fils droit = 10',
      'Fils gauche = 7, fils droit = 11',
      '9 est une feuille',
    ],
    correctIndex: 0,
    explanation:
      '12 racine → 8 à gauche de 12 → 9 à droite de 8 → 11 va à gauche de 12, droite de 8, droite de 9 → 10 va à gauche de 11. Donc `9` a pour seul fils droit `11(10, _)` !',
  },
  {
    id: 'asq13',
    moduleId: 'a2',
    difficulty: 'moyen',
    question: 'Dans l’ABR de F3 Ex 1, on supprime successivement `11`, `14`, puis `12` (en remplaçant par le max du SAG). Quelle devient la racine finale ?',
    options: ['10', '13', '9', '8'],
    correctIndex: 0,
    explanation:
      'Suppr 11 → 10 monte à la place de 11 (à droite de 9). Suppr 14 → remplacé par max(SAG de 14) = 13. Suppr 12 → max du SAG de 12 (`8(7, 9(_, 10))`) est `10`, qui devient la nouvelle racine !',
  },
  {
    id: 'asq14',
    moduleId: 'a2',
    difficulty: 'examen',
    question: 'Dans `Coupure(A, 66)` appliquée à l’ABR de la Feuille 4+ Ex 1 (`51(21(13,25), 67(56(53,_), 80))`), que valent les deux arbres résultants G (≤ 66) et D (> 66) ?',
    options: [
      'G = 51(21(13, 25), 56(53, _))  et  D = 67(_, 80)',
      'G = 51(21(13, 25), _)  et  D = 67(56(53, _), 80)',
      'G = 56(51(21(13, 25), 53), _)  et  D = 67(_, 80)',
      'G = 66(51, 56)  et  D = 67(_, 80)',
    ],
    correctIndex: 0,
    explanation:
      '51 ≤ 66 va dans G et coupe son SAD 67 ; 67 > 66 va dans D et coupe son SAG 56 ; 56 ≤ 66 (avec 53) va dans G et se rattache en fils droit de 51 ! D garde 67(_, 80).',
  },
  {
    id: 'asq15',
    moduleId: 'a2',
    difficulty: 'moyen',
    question: 'Dans la Feuille 10 Ex 4, comment trouve-t-on le successeur d’un nœud `u` dans un ABR quand `u.droit = VIDE` (sans tableau ni pointeur père) ?',
    options: [
      'C’est le dernier ancêtre `cand` par lequel on a bifurqué à GAUCHE en descendant vers x (ou message "plus grand" si aucun)',
      'C’est le maximum du sous-arbre gauche de u',
      'C’est toujours la racine de l’ABR',
      'C’est le dernier ancêtre par lequel on a bifurqué à DROITE',
    ],
    correctIndex: 0,
    explanation:
      'Si `u` n’a pas de sous-arbre droit, son successeur est le plus bas ancêtre dont `u` est dans le sous-arbre gauche — donc exactement le dernier ancêtre où l’on est parti à gauche (`x < cur.val`) !',
  },
  {
    id: 'asq16',
    moduleId: 'a2',
    difficulty: 'moyen',
    question: 'Dans la Feuille 4+ Ex 3, quelle condition testée à chaque nœud garantit qu’un arbre binaire est PLEIN (tous les niveaux remplis) en un seul parcours Θ(n) ?',
    options: [
      'G est plein ET D est plein ET hauteur(G) = hauteur(D)',
      'Chaque nœud a 0 ou 2 fils',
      '|hauteur(G) − hauteur(D)| ≤ 1',
      'Le nombre de nœuds est pair',
    ],
    correctIndex: 0,
    explanation:
      'Attention : « 0 ou 2 fils » (arbre strictement binaire) ne suffit pas si deux feuilles sont à des niveaux différents ! Il faut que G et D soient pleins ET aient exactement la MÊME hauteur (`hG = hD`).',
  },
  {
    id: 'asq17',
    moduleId: 'a2',
    difficulty: 'moyen',
    question: 'On donne les parcours Préfixe = `[1, 2, 4, 5, 3]` et Symétrique = `[4, 2, 5, 1, 3]` (Feuille 4+ Ex 4). Quels sont les fils de la racine `1` ?',
    options: [
      'Fils gauche = 2 (avec fils 4 et 5) ; fils droit = 3',
      'Fils gauche = 4 ; fils droit = 2',
      'Fils gauche = 3 ; fils droit = 2',
      'Plusieurs arbres différents sont possibles',
    ],
    correctIndex: 0,
    explanation:
      '1er du préfixe = racine `1`. Dans le symétrique `[4, 2, 5 | 1 | 3]`, le SAG contient `{4, 2, 5}` (racine `2` en préfixe, puis `4` à gauche et `5` à droite) et le SAD est `{3}` !',
  },
  {
    id: 'asq18',
    moduleId: 'a2',
    difficulty: 'examen',
    question: 'Dans la Feuille 10 Ex 6 (arbre rouge/vert non-discriminatoire : ∀B, |r(B) − v(B)| ≤ 1), quelle est la complexité optimale de l’algorithme de test ?',
    options: [
      'Θ(n) en un seul parcours suffixe remontant (ok, r(B) − v(B))',
      'Θ(n²) car il faut recompter r(B) et v(B) pour chaque nœud B',
      'O(log n) par dichotomie',
      'Θ(n log n) en triant les nœuds',
    ],
    correctIndex: 0,
    explanation:
      'En remontant la différence `diff = r(B) − v(B)` (ou le couple `(r, v)`) avec le booléen `ok`, chaque nœud n’est visité qu’une seule fois en O(1) ⇒ complexité optimale Θ(n) !',
  },
  {
    id: 'asq19',
    moduleId: 'a2',
    difficulty: 'moyen',
    question: 'Dans un R-quadtree représentant une image 2^k × 2^k (Feuille 10 Ex 3), combien de pixels blancs représente une feuille blanche située au niveau h (racine au niveau 0) ?',
    options: [
      '4^(k − h)  (= 2^(2(k − h)))',
      '2^(k − h)',
      '4^h',
      'k − h',
    ],
    correctIndex: 0,
    explanation:
      'Chaque niveau divise les deux dimensions par 2 : au niveau h, le carré a pour côté 2^(k−h), donc sa surface en pixels est 2^(k−h) × 2^(k−h) = 4^(k−h) !',
  },
  {
    id: 'asq20',
    moduleId: 'a2',
    difficulty: 'facile',
    question: 'Quelle est la complexité de l’algorithme de la Feuille 3 Ex 3 (trouver le niveau de x et la hauteur du sous-arbre de racine x dans un arbre binaire quelconque) ?',
    options: [
      'Θ(n) en un seul parcours',
      'O(log n) car c’est un ABR',
      'Θ(n²)',
      'O(1)',
    ],
    correctIndex: 0,
    explanation:
      'L’énoncé dit « arbre binaire » (pas ABR !), donc x peut être n’importe où. On parcourt l’arbre une seule fois en passant `niv` en descendant et en remontant la hauteur de chaque sous-arbre ⇒ Θ(n).',
  },

  // ==================== A3 : Arbres AVL & Rotations (12 Q) ====================
  {
    id: 'asq21',
    moduleId: 'a3',
    difficulty: 'facile',
    question: 'Avec la convention bal(X) = h(D) − h(G), un nœud A a bal(A) = +2 et son fils droit B a bal(B) = −1. Quelle rotation faut-il effectuer ?',
    options: [
      'Double rotation gauche : DROTG(A) = ROTD(B) puis ROTG(A)',
      'Rotation gauche simple : ROTG(A)',
      'Double rotation droite : DROTD(A) = ROTG(B) puis ROTD(A)',
      'Rotation droite simple : ROTD(A)',
    ],
    correctIndex: 0,
    explanation:
      'Signes opposés (+2 à la racine, −1 au fils droit : configuration « coude droite-gauche ») ⇒ double rotation gauche DROTG(A) = ROTD(A.droit) puis ROTG(A) !',
  },
  {
    id: 'asq22',
    moduleId: 'a3',
    difficulty: 'moyen',
    question: 'Dans la Feuille 4 Ex 1, après insertion successive de `12, 8, 9` dans un AVL vide, quelle rotation se produit et quelle devient la racine ?',
    options: [
      'DROTD(12) (= ROTG(8) puis ROTD(12)) ⇒ nouvelle racine = 9',
      'ROTD(12) ⇒ nouvelle racine = 8',
      'ROTG(12) ⇒ nouvelle racine = 9',
      'Aucune rotation nécessaire ⇒ racine = 12',
    ],
    correctIndex: 0,
    explanation:
      'Après `12, 8, 9`, le nœud `12` a balance −2 et son fils gauche `8` a balance +1 ⇒ double rotation droite DROTD(12) ⇒ `9(8, 12)` !',
  },
  {
    id: 'asq23',
    moduleId: 'a3',
    difficulty: 'examen',
    question: 'Dans la Feuille 10 Ex 5 (AVL initial de racine 5), on insère `6.5` (à gauche de `7`, fils droit de `6`). Quelle rotation se déclenche ?',
    options: [
      'DROTG(6) (= ROTD(7) puis ROTG(6)) ⇒ 6.5 devient racine du sous-arbre (6, 7)',
      'ROTG(6) simple ⇒ 7 devient racine du sous-arbre',
      'DROTD(8) ⇒ 7 remonte à la place de 8',
      'Aucune rotation, l’arbre reste équilibré',
    ],
    correctIndex: 0,
    explanation:
      'Le nœud `6` passe à balance +2 (h(G)=−1, h(D)=1) et son fils droit `7` passe à balance −1 (`6.5` à gauche) ⇒ DROTG(6) donne `6.5[0](6[0], 7[0])` !',
  },
  {
    id: 'asq24',
    moduleId: 'a3',
    difficulty: 'examen',
    question: 'Suite de la Feuille 10 Ex 5 : juste après `+6.5`, on insère `7.5` (à droite de `7`). Quelle rotation se déclenche ?',
    options: [
      'DROTD(8) (= ROTG(6.5) puis ROTD(8)) ⇒ 7 remonte à la place de 8',
      'ROTD(8) simple ⇒ 6.5 remonte à la place de 8',
      'DROTG(5) à la racine',
      'Aucune rotation',
    ],
    correctIndex: 0,
    explanation:
      'Après `+7.5`, `6.5` prend la balance +1 (h(7)=1, h(6)=0) et `8` passe à balance −2 (h(6.5)=2, h(9)=0) ⇒ DROTD(8) fait monter `7` comme racine du sous-arbre `7(6.5(6,_), 8(7.5,9))` !',
  },
  {
    id: 'asq25',
    moduleId: 'a3',
    difficulty: 'examen',
    question: 'Fin de la Feuille 10 Ex 5 : après `+6.5, +7.5, -9, -8`, on supprime `2`. Quelle rotation se produit et quelle devient la racine globale de l’AVL ?',
    options: [
      'DROTG(5) (= ROTD(10) puis ROTG(5)) ⇒ la racine globale devient 7',
      'ROTG(5) simple ⇒ la racine globale devient 10',
      'ROTD(3) ⇒ la racine reste 5',
      'Aucune rotation ⇒ la racine reste 5',
    ],
    correctIndex: 0,
    explanation:
      'Supprimer `2` ramène la hauteur du SAG `3(1,4)` de 2 à 1. La racine `5` passe à balance `3 − 1 = +2` tandis que `10` a balance `1 − 2 = −1` ⇒ DROTG(5) fait monter `7` à la racine globale !',
  },
  {
    id: 'asq26',
    moduleId: 'a3',
    difficulty: 'moyen',
    question: 'Dans la Feuille 4+ Ex 2, après insertions de `13, 26, 31, 18, 12, 20` dans un AVL vide, quelle est la racine après l’insertion de `20` ?',
    options: ['18', '26', '13', '20'],
    correctIndex: 0,
    explanation:
      '13, 26, 31 → ROTG(13) donne `26(13, 31)`. Puis `+18, +12` donne `26(13(12, 18), 31)`. Puis `+20` (à droite de 18) déséquilibre `26` en −2 avec fils gauche `13` en +1 ⇒ DROTD(26) ⇒ nouvelle racine `18` !',
  },
  {
    id: 'asq27',
    moduleId: 'a3',
    difficulty: 'moyen',
    question: 'Dans la Feuille 4 Ex 3, si `ROTGbruteforce(A)` appelle la fonction récursive `Hauteur` (en O(n)) pour recalculer les balances, quelle devient la complexité de l’ajout dans un AVL ?',
    options: [
      'O(n) au lieu de O(log n)',
      'Toujours O(log n)',
      'O(n²)',
      'O(1)',
    ],
    correctIndex: 0,
    explanation:
      'La recherche/insertion descend en O(log n), et au plus 1 rotation est effectuée, mais cette unique rotation appelle `Hauteur` en O(n) ⇒ total O(log n) + O(n) = O(n) !',
  },
  {
    id: 'asq28',
    moduleId: 'a3',
    difficulty: 'moyen',
    question: 'Dans `DROTG(A)` (Feuille 10 Ex 7), avec `B = A.droit` et `C = B.gauche`, quel est le temps d’exécution en utilisant l’attribut `X.hauteur` ?',
    options: [
      'O(1) : 4 réaffectations de pointeurs, 3 mises à jour de hauteurs (A, B, puis C) et 3 mises à jour de balances',
      'O(log n)',
      'O(n)',
      'O(h)',
    ],
    correctIndex: 0,
    explanation:
      'Les sous-arbres T1, T2, T3, T4 ne changent pas de hauteur ! Seuls A, B et C (dans cet ordre exact : A et B d’abord, puis C) ont leur hauteur et balance recalculées en O(1).',
  },
  {
    id: 'asq29',
    moduleId: 'a3',
    difficulty: 'facile',
    question: 'Quelle est la complexité optimale pour construire un AVL à partir d’un tableau TRIÉ de n entiers sans rotation (Feuille 4 Ex 4) ?',
    options: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'O(log n)'],
    correctIndex: 0,
    explanation:
      'L’algorithme diviser-pour-régner prenant `m = (g + d) / 2` comme racine crée exactement 1 nœud par élément du tableau en O(1) par appel ⇒ Θ(n) !',
  },
  {
    id: 'asq30',
    moduleId: 'a3',
    difficulty: 'moyen',
    question: 'Dans la preuve de la Feuille 4 Ex 5 (`S(h) = S(h−1) + S(h−2) + 1`), quelle inégalité intermédiaire permet de déduire rapidement `h < 2 log₂ n` ?',
    options: [
      'S(h) > 2 · S(h − 2), d’où S(h) > 2^(h/2)',
      'S(h) ≥ 2^h',
      'S(h) = h² + 1',
      'S(h) ≤ 2 · S(h − 1)',
    ],
    correctIndex: 0,
    explanation:
      'Comme S est strictement croissante, S(h−1) > S(h−2), donc S(h) = S(h−1) + S(h−2) + 1 > 2 S(h−2). Par récurrence par pas de 2, S(h) > 2^(h/2), donc n ≥ S(h) > 2^(h/2) ⇒ h < 2 log₂ n.',
  },
  {
    id: 'asq31',
    moduleId: 'a3',
    difficulty: 'examen',
    question: 'Peut-on avoir une suppression dans un AVL qui entraîne AU MOINS DEUX rotations (Feuille 10 Ex 5 Q3) ?',
    options: [
      'OUI : après la 1re rotation, la hauteur du sous-arbre peut diminuer de 1 et déséquilibrer un ancêtre plus haut (jusqu’à O(log n) rotations)',
      'NON : comme l’insertion, toute suppression fait au plus 1 rotation',
      'OUI, mais uniquement sur un arbre de plus de 1000 nœuds',
      'NON, car la hauteur ne change jamais après une rotation',
    ],
    correctIndex: 0,
    explanation:
      'Contrairement à l’insertion, une rotation lors d’une suppression (quand bal du fils ≠ 0) réduit la hauteur du sous-arbre de 1, pouvant propager un déséquilibre ±2 jusqu’à la racine ! Dès 12–13 nœuds (hauteur 4), une suppression peut provoquer 2 rotations.',
  },
  {
    id: 'asq32',
    moduleId: 'a3',
    difficulty: 'facile',
    question: 'Quel est le nombre minimal de sommets S(3) d’un AVL de hauteur 3 (avec S(0) = 1, S(1) = 2) ?',
    options: ['7', '4', '8', '12'],
    correctIndex: 0,
    explanation:
      'S(0) = 1, S(1) = 2, S(2) = 2 + 1 + 1 = 4, S(3) = 4 + 2 + 1 = 7 (et S(4) = 7 + 4 + 1 = 12).',
  },

  // ==================== A4 : Graphes, DAG & Havel-Hakimi (10 Q) ====================
  {
    id: 'asq33',
    moduleId: 'a4',
    difficulty: 'facile',
    question: 'Dans un graphe orienté G = (S, A) à n sommets et m arcs (Feuille 6 Ex 1), quelle est la complexité du calcul du degré entrant d⁻(v) en matrice d’adjacence vs en listes d’adjacence ?',
    options: [
      'Matrice : Θ(n) ; Listes d’adjacence : Θ(n + m)',
      'Matrice : Θ(n²) ; Listes d’adjacence : Θ(1)',
      'Matrice : Θ(1) ; Listes d’adjacence : Θ(n)',
      'Matrice : Θ(m) ; Listes d’adjacence : Θ(n)',
    ],
    correctIndex: 0,
    explanation:
      'En matrice, il suffit de sommer la colonne v en Θ(n). En listes d’adjacence (qui stockent les successeurs), il faut parcourir TOUTES les listes pour trouver les arcs pointant vers v ⇒ Θ(n + m) !',
  },
  {
    id: 'asq34',
    moduleId: 'a4',
    difficulty: 'facile',
    question: 'Pour calculer la longueur du plus court chemin (nombre minimum de sommets) de x à y dans un DAG (Feuille 6 Ex 2), quel parcours utilise-t-on et en quelle complexité (listes d’adjacence) ?',
    options: [
      'Parcours en largeur (BFS) — Θ(n + m)',
      'Parcours en profondeur (DFS) — Θ(n + m)',
      'Algorithme de Kruskal — O(m log n)',
      'Parcours en largeur (BFS) — Θ(n²)',
    ],
    correctIndex: 0,
    explanation:
      'Les arcs n’étant pas pondérés, BFS explore couche par couche depuis x et garantit le plus court chemin en Θ(n + m) avec listes d’adjacence (Θ(n²) en matrice).',
  },
  {
    id: 'asq35',
    moduleId: 'a4',
    difficulty: 'examen',
    question: 'Dans la Feuille 10 Ex 1 (DAG rouge/vert), `s.VoitRouge` vaut Vrai s’il existe un sommet rouge AUTRE QUE `s` LUI-MÊME atteignable depuis `s`. Quelle formule dans DFS(s) est exacte ?',
    options: [
      's.VoitRouge ← ⋁_{v ∈ succ(s)} (v.couleur = rouge OU v.VoitRouge)',
      's.VoitRouge ← (s.couleur = rouge) OU ⋁_{v ∈ succ(s)} v.VoitRouge',
      's.VoitRouge ← ⋁_{v ∈ succ(s)} v.VoitRouge',
      's.VoitRouge ← ⋀_{v ∈ succ(s)} (v.couleur = rouge)',
    ],
    correctIndex: 0,
    explanation:
      'Si on mettait `s.couleur = rouge`, un sommet rouge sans successeur rouge renverrait Vrai à tort ! Si on omettait `v.couleur = rouge`, un sommet pointant directement vers une feuille rouge renverrait Faux ! Il faut tester `(v.couleur = rouge) OU v.VoitRouge` pour chaque successeur v.',
  },
  {
    id: 'asq36',
    moduleId: 'a4',
    difficulty: 'moyen',
    question: 'Dans la Feuille 6 Ex 3, parmi les suites suivantes, pourquoi `5, 3, 2, 1, 1, 1` (e) N’est-elle PAS graphique ?',
    options: [
      'La somme des degrés vaut 13 (impaire), or ∑ d(v) = 2m doit être paire',
      'Le degré max est 5 et il y a 6 sommets (impossible)',
      'Elle contient trois 1 consécutifs',
      'Elle est en fait graphique !',
    ],
    correctIndex: 0,
    explanation:
      'Par le lemme des poignées de main, la somme des degrés d’un graphe non orienté vaut toujours 2m (donc paire). Ici 5+3+2+1+1+1 = 13 est impaire ⇒ impossible !',
  },
  {
    id: 'asq37',
    moduleId: 'a4',
    difficulty: 'examen',
    question: 'Dans la Feuille 6 Ex 3, la suite `b) 3, 3, 1, 1` est-elle graphique ?',
    options: [
      'NON : après suppression du premier 3, on obtient (2, 0, 0), puis (−1, −1) — négatif !',
      'OUI : sa somme vaut 8 (paire) et 3 ≤ 4 − 1',
      'OUI : c’est un cycle à 4 sommets',
      'Impossible de conclure par Havel-Hakimi',
    ],
    correctIndex: 0,
    explanation:
      'Attention au piège : somme paire et max ≤ n−1 sont NÉCESSAIRES mais PAS suffisantes ! Dans un graphe simple à 4 sommets, deux sommets de degré 3 sont reliés à tous les autres, donc aucun sommet ne peut avoir degré 1.',
  },
  {
    id: 'asq38',
    moduleId: 'a4',
    difficulty: 'moyen',
    question: 'Dans la Feuille 6 Ex 3, laquelle de ces suites EST graphique ?',
    options: [
      'a) 3, 3, 2, 1, 1',
      'b) 3, 3, 1, 1',
      'e) 5, 3, 2, 1, 1, 1',
      'f) 5, 4, 3, 1, 1, 1, 1',
    ],
    correctIndex: 0,
    explanation:
      '`3, 3, 2, 1, 1` → retire 3 → `(2, 1, 0, 1)` → trie `(2, 1, 1, 0)` → retire 2 → `(0, 0, 0)` ⇒ OUI ! (c et d sont aussi graphiques ; b, e et f ne le sont pas.)',
  },
  {
    id: 'asq39',
    moduleId: 'a4',
    difficulty: 'examen',
    question: 'Dans la Feuille 6 Ex 3, pourquoi la suite `f) 5, 4, 3, 1, 1, 1, 1` N’est-elle PAS graphique malgré sa somme paire (16) ?',
    options: [
      'Havel-Hakimi donne (3, 2, 1, 0, 0, 0), puis retirer 3 décrémente un 0 en −1 ⇒ NON',
      'Car 5 > 7 − 1',
      'Car il y a quatre 1',
      'Elle est en réalité graphique',
    ],
    correctIndex: 0,
    explanation:
      'Étape 1 : retirer 5 de `(5, 4, 3, 1, 1, 1, 1)` donne `(3, 2, 0, 0, 0, 1)` → trié `(3, 2, 1, 0, 0, 0)`. Étape 2 : retirer 3 donne `(1, 0, −1, 0, 0)` : degré négatif ⇒ NON graphique !',
  },
  {
    id: 'asq40',
    moduleId: 'a4',
    difficulty: 'moyen',
    question: 'Quelle est la complexité d’un BFS sur un graphe représenté par une MATRICE d’adjacence (Feuille 6 Ex 2 Q2) ?',
    options: ['Θ(n²)', 'Θ(n + m)', 'Θ(m log n)', 'Θ(n)'],
    correctIndex: 0,
    explanation:
      'Pour chacun des n sommets défilés, il faut parcourir toute sa ligne de longueur n dans la matrice d’adjacence pour trouver ses successeurs ⇒ Θ(n²).',
  },
  {
    id: 'asq41',
    moduleId: 'a4',
    difficulty: 'moyen',
    question: 'Dans la Feuille 6 Ex 3, la suite `c) 3, 3, 2, 2` est-elle graphique ? Quel graphe représente-t-elle ?',
    options: [
      'OUI : un graphe complet K₄ auquel on a retiré une seule arête',
      'NON : deux sommets de degré 3 sont incompatibles avec des degrés 2',
      'OUI : un cycle simple C₄',
      'NON : somme impaire',
    ],
    correctIndex: 0,
    explanation:
      'Retirer 3 → `(2, 1, 1)` → retirer 2 → `(0, 0)` ⇒ OUI ! C’est un diamant (K₄ privé d’une arête entre les deux sommets de degré 2).',
  },
  {
    id: 'asq42',
    moduleId: 'a4',
    difficulty: 'moyen',
    question: 'Pourquoi faut-il marquer chaque sommet `visite[s] ← Vrai` dans le DFS de `s.noir` / `s.VoitRouge` sur un DAG ?',
    options: [
      'Pour ne calculer chaque sommet qu’une seule fois (mémoïsation) et garantir Θ(n + m) au lieu d’une explosion exponentielle en nombre de chemins',
      'Uniquement pour éviter les boucles infinies',
      'Ce n’est pas nécessaire dans un DAG car il n’y a pas de circuits',
      'Pour trier les sommets par couleur',
    ],
    correctIndex: 0,
    explanation:
      'Même sans circuit, un DAG (ex. suite de losanges) peut avoir 2^(n/2) chemins ! Sans marquage `visite`, le DFS explorerait chaque chemin séparément en temps exponentiel ; avec marquage, chaque sommet et chaque arc n’est visité qu’une fois ⇒ Θ(n + m) !',
  },

  // ==================== A5 : Gloutons, ACM & Huffman (12 Q) ====================
  {
    id: 'asq43',
    moduleId: 'a5',
    difficulty: 'facile',
    question: 'Dans la Feuille 7 Ex 1 (location de voiture), quel contre-exemple réfute le tri glouton par date de DÉBUT croissante ?',
    options: [
      '[5h, 23h], [6h, 8h], [9h, 11h] : il ne choisit que [5h, 23h] (1 client) au lieu de 2 clients',
      '[5h, 6h], [7h, 8h], [9h, 10h]',
      '[5h, 7h], [6h, 8h]',
      'Aucun : le tri par date de début croissante est toujours optimal',
    ],
    correctIndex: 0,
    explanation:
      'Une demande très longue commençant très tôt bloque toute la journée si on trie par `d[j]` croissant ! En triant par date de FIN `f[j]` croissante, on accepte `[6h, 8h]` puis `[9h, 11h]` (2 clients, optimal).',
  },
  {
    id: 'asq44',
    moduleId: 'a5',
    difficulty: 'moyen',
    question: 'Dans la Feuille 7 Ex 1 Q5, quelle est la meilleure complexité atteignable pour l’algorithme glouton optimal des intervalles (tri par fin croissante) ?',
    options: [
      'O(n log n) grâce au tri + test en O(1) via `d[j] >= derniereFin`',
      'O(n²) car il faut tester les conflits avec toutes les demandes acceptées',
      'O(n) sans aucun tri',
      'O(2^n)',
    ],
    correctIndex: 0,
    explanation:
      'Le tri coûte O(n log n), et la boucle suivante ne fait qu’une comparaison O(1) (`d[j] >= derniereFin`) par demande ⇒ O(n log n) + O(n) = O(n log n) !',
  },
  {
    id: 'asq45',
    moduleId: 'a5',
    difficulty: 'examen',
    question: 'Dans la Feuille 7 Ex 2 (réseau minimal reliant les 8 villages), quel est le poids TOTAL de l’Arbre Couvrant Minimum trouvé par Kruskal et Prim ?',
    options: ['10,4', '11,2', '9,8', '12,0'],
    correctIndex: 0,
    explanation:
      'Les 7 arêtes retenues sont : (7,8)=1, (6,7)=1.2, (1,5)=1.4, (4,5)=1.4, (5,8)=1.6, (2,3)=1.8, (3,8)=2.0. Somme = 1 + 1,2 + 1,4 + 1,4 + 1,6 + 1,8 + 2,0 = 10,4 !',
  },
  {
    id: 'asq46',
    moduleId: 'a5',
    difficulty: 'moyen',
    question: 'Dans la Feuille 7 Ex 2 (8 villages), pourquoi Kruskal REJETTE-t-il l’arête `(1, 4)` de poids 1,8 ?',
    options: [
      'Parce que (1, 5)=1,4 et (4, 5)=1,4 ont déjà été choisies, donc (1, 4) formerait le cycle 1–5–4–1',
      'Parce que 1,8 est trop grand',
      'Parce que le village 4 est déjà de degré 2',
      'Il ne la rejette pas, elle appartient à l’ACM',
    ],
    correctIndex: 0,
    explanation:
      'Les arêtes (1,5) et (4,5) de poids 1,4 relient déjà les sommets 1 et 4 via 5 : ajouter (1,4) créerait un cycle ⇒ rejetée par Kruskal !',
  },
  {
    id: 'asq47',
    moduleId: 'a5',
    difficulty: 'facile',
    question: 'Dans la Feuille 7 Ex 3 (stations-service, autonomie n, k tronçons), quelle est la complexité de l’algorithme glouton optimal ?',
    options: ['Θ(k)', 'Θ(k log k)', 'Θ(k²)', 'Θ(n · k)'],
    correctIndex: 0,
    explanation:
      'Un unique parcours linéaire des k tronçons en maintenant le carburant restant `reste` : O(1) par station ⇒ Θ(k) !',
  },
  {
    id: 'asq48',
    moduleId: 'a5',
    difficulty: 'examen',
    question: 'Dans la Feuille 8 Ex 1 (Huffman sur les 8 premiers nombres de Fibonacci : 1, 1, 2, 3, 5, 8, 13, 21), quel est le gain en bits par rapport à un codage de longueur fixe ?',
    options: [
      '30 bits (162 bits en fixe vs 132 bits par Huffman)',
      '54 bits',
      '12 bits (162 vs 150)',
      '0 bit (même taille)',
    ],
    correctIndex: 0,
    explanation:
      'Somme des fréquences = 54. Longueur fixe : 3 bits/lettre ⇒ 54 × 3 = 162 bits. Huffman (longueurs 1,2,3,4,5,6,7,7) : 21×1+13×2+8×3+5×4+3×5+2×6+1×7+1×7 = 132 bits. Gain = 162 − 132 = 30 bits !',
  },
  {
    id: 'asq49',
    moduleId: 'a5',
    difficulty: 'moyen',
    question: 'Dans la Feuille 8 Ex 1 Q3, pour n lettres de fréquences F(1), ..., F(n), quelle est la longueur du code de la lettre la plus fréquente F(n) et des deux moins fréquentes F(1), F(2) ?',
    options: [
      'F(n) : 1 bit ; F(1) et F(2) : n − 1 bits (arbre en peigne)',
      'Toutes à ⌈log₂ n⌉ bits (arbre équilibré)',
      'F(n) : 2 bits ; F(1) : n bits',
      'F(n) : 1 bit ; F(1) : n bits et F(2) : n − 1 bits',
    ],
    correctIndex: 0,
    explanation:
      'L’arbre de Fibonacci-Huffman est un peigne de hauteur n − 1 : F(n) est directement fils de la racine (1 bit), et les deux plus petites F(1), F(2) sont tout en bas au niveau n − 1 !',
  },
  {
    id: 'asq50',
    moduleId: 'a5',
    difficulty: 'examen',
    question: 'Dans la Feuille 8 Ex 2 (Huffman canonique : C:0.55, B:0.20, A:0.10, E:0.07, D:0.06, F:0.02 ; dist 1,1,1,1,2), quel mot est encodé par `S = 1110111111100` ?',
    options: ['EFAC', 'EDAC', 'FECA', 'CEFA'],
    correctIndex: 0,
    explanation:
      'Codes canoniques : C=`0`, B=`10`, A=`110`, E=`1110`, D=`11110`, F=`11111`. Découpage unique de `1110111111100` : `1110` (E) | `11111` (F) | `110` (A) | `0` (C) ⇒ **`EFAC`** !',
  },
  {
    id: 'asq51',
    moduleId: 'a5',
    difficulty: 'examen',
    question: 'Dans la Feuille 8 Ex 3 (mot des nombres premiers < 100 découpé en 50 blocs de taille 2), quelle est la taille du message compressé par Huffman ?',
    options: ['75 bits', '100 bits', '62 bits', '88 bits'],
    correctIndex: 0,
    explanation:
      'Occurrences : `00` = 25, `10` = 24, `01` = 1, `11` = 0. Huffman donne 1 bit à `00` et 2 bits à `10` et `01` ⇒ 25×1 + 24×2 + 1×2 = 25 + 48 + 2 = **75 bits** !',
  },
  {
    id: 'asq52',
    moduleId: 'a5',
    difficulty: 'facile',
    question: 'Pourquoi le bloc `11` n’apparaît-il JAMAIS dans le découpage en blocs u_{2n−1}u_{2n} du mot des nombres premiers < 100 (Feuille 8 Ex 3) ?',
    options: [
      'Parce que le seul nombre premier pair est 2, et son prédécesseur 1 n’est pas premier !',
      'Parce que deux nombres premiers ne sont jamais consécutifs (y compris 2 et 3)',
      'Parce qu’il y a trop peu de nombres premiers',
      'Il apparaît 1 fois pour (2, 3)',
    ],
    correctIndex: 0,
    explanation:
      'Les blocs sont `(1,2), (3,4), (5,6), ..., (99,100)` : `(2,3)` est à cheval sur DEUX blocs ! Dans chaque bloc `(2n−1, 2n)`, le second nombre est pair : seul `n=1` a `2n=2` premier, mais `2n−1=1` n’est pas premier ⇒ 0 bloc `11` !',
  },
  {
    id: 'asq53',
    moduleId: 'a5',
    difficulty: 'facile',
    question: 'Un code est {A: "0", B: "01", C: "11"}. Est-ce un code préfixe valide pour Huffman ?',
    options: [
      'NON, car "0" (code de A) est un préfixe de "01" (code de B)',
      'OUI, car tous les codes sont distincts',
      'OUI, car la longueur moyenne est faible',
      'NON, car "11" a longueur 2',
    ],
    correctIndex: 0,
    explanation:
      'Dans un code préfixe, aucun code ne peut être le début d’un autre. Ici `0` est préfixe de `01` ⇒ impossible d’obtenir cet ensemble par Huffman.',
  },
  {
    id: 'asq54',
    moduleId: 'a5',
    difficulty: 'moyen',
    question: 'Combien d’arêtes contient nécessairement un Arbre Couvrant Minimum d’un graphe connexe à n sommets ?',
    options: ['n − 1', 'n', 'n(n − 1)/2', 'log₂ n'],
    correctIndex: 0,
    explanation:
      'Tout arbre sur n sommets possède exactement n − 1 arêtes (connexe et sans cycle). Pour les 8 villages de F7 Ex 2, l’ACM a donc 7 arêtes.',
  },

  // ==================== A6 : Programmation Dynamique (PLSSC) (6 Q) ====================
  {
    id: 'asq55',
    moduleId: 'a6',
    difficulty: 'moyen',
    question: 'Sur la suite exemple de la Feuille 9 Ex 1 `S = [3, 8, 12, 1, 3, 9, 13, 14, 15, 16]`, quelle est la longueur de la Plus Longue Sous-Séquence Croissante (PLSSC) ?',
    options: ['7', '6', '5', '8'],
    correctIndex: 0,
    explanation:
      'L = [7, 6, 5, 7, 6, 5, 4, 3, 2, 1]. Le maximum vaut 7, par exemple `1, 3, 9, 13, 14, 15, 16` ou `3, 8, 9, 13, 14, 15, 16` ou `3, 8, 12, 13, 14, 15, 16` !',
  },
  {
    id: 'asq56',
    moduleId: 'a6',
    difficulty: 'moyen',
    question: 'Pour la même suite `S = [3, 8, 12, 1, 3, 9, 13, 14, 15, 16]`, que vaut `L[3]` (longueur de la PLSSC débutant à S[3] = 12) ?',
    options: ['5', '6', '4', '7'],
    correctIndex: 0,
    explanation:
      'Les éléments strictement supérieurs à 12 après l’indice 3 sont `13, 14, 15, 16`, donc la plus longue sous-séquence débutant à S[3]=12 est `12, 13, 14, 15, 16` de longueur 5.',
  },
  {
    id: 'asq57',
    moduleId: 'a6',
    difficulty: 'examen',
    question: 'Quelle est la complexité au pire cas de `PLSSCSansMemoire(1)` (Feuille 9 Ex 1 Q2) ?',
    options: [
      'Θ(2^n) (exponentielle, atteinte sur une suite strictement croissante)',
      'Θ(n²)',
      'Θ(n log n)',
      'Θ(n!)',
    ],
    correctIndex: 0,
    explanation:
      'Sur une suite croissante `1, 2, ..., n`, `PLSSCSansMemoire(1)` appelle récursivement tous les indices `2..n` ⇒ T(n) = 1 + ∑_{k=1}^{n−1} T(k) = 2^(n−1) = Θ(2^n) !',
  },
  {
    id: 'asq58',
    moduleId: 'a6',
    difficulty: 'facile',
    question: 'Quelle est la complexité au pire cas de `PLSSCAvecMemoire` (calcul de tous les L[i] avec mémoïsation, Feuille 9 Ex 1 Q4) ?',
    options: ['O(n²)', 'O(2^n)', 'O(n)', 'O(n³)'],
    correctIndex: 0,
    explanation:
      'Chaque L[j] n’est calculé qu’une seule fois (au plus n − j comparaisons), puis relu en O(1) à chaque appel ultérieur ⇒ ∑_{j=1}^n (n − j) = n(n − 1)/2 = O(n²).',
  },
  {
    id: 'asq59',
    moduleId: 'a6',
    difficulty: 'moyen',
    question: 'Si `PLSSCAvecMemoire(i)` est lancé uniquement pour `i = 1`, cela suffit-il toujours à remplir tout le tableau `L[1..n]` ?',
    options: [
      'NON : si certains indices j > 1 ont S[j] ≤ S[1] (ex. S[4]=1 < S[1]=3), ils ne sont pas appelés depuis i = 1 ! Il faut boucler sur tout i = 1..n (si L[i] = 0)',
      'OUI : l’appel depuis i = 1 visite forcément tous les indices 1..n',
      'OUI, mais seulement si n est pair',
      'NON, il faut appeler uniquement depuis i = n',
    ],
    correctIndex: 0,
    explanation:
      'Piège classique ! Sur l’exemple `S = [3, 8, 12, 1, 3, ...]`, `S[4] = 1 < S[1] = 3` donc `i = 1` n’appelle JAMAIS `i = 4` ! Pour calculer la PLSSC globale, on boucle `Pour i = 1 à n : si L[i] = 0 alors PLSSCAvecMemoire(i)` puis on prend `max L[i]`.',
  },
  {
    id: 'asq60',
    moduleId: 'a6',
    difficulty: 'facile',
    question: 'Dans la récurrence de `L[i]`, que vaut `L[n]` (le dernier élément de la suite) ?',
    options: ['1', '0', 'n', 'S[n]'],
    correctIndex: 0,
    explanation:
      'Aucun indice j > n n’existe, donc la seule sous-séquence croissante débutant à n est `[S[n]]`, de longueur 1 !',
  },
];
