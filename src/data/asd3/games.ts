import { Asd3MatchDeck, Asd3TrueFalseItem, Asd3WorkshopChallenge } from '../../types';

export const ASD3_TRUE_FALSE_ITEMS: Asd3TrueFalseItem[] = [
  // A1
  {
    id: 'astf01',
    moduleId: 'a1',
    statement: 'Dans un tableau trié, le calcul du minimum et du maximum se fait en temps constant O(1).',
    isTrue: true,
    explanation: 'VRAI ! Le min est à T[1] et le max est à T[n] ⇒ accès direct en O(1).',
  },
  {
    id: 'astf02',
    moduleId: 'a1',
    statement: 'Dans une table de hachage, le calcul du minimum s’effectue en O(1) en moyenne.',
    isTrue: false,
    trapLabel: 'Table de hachage non ordonnée',
    explanation: 'FAUX ! Le hachage ne conserve AUCUN ordre sur les clés : trouver le min ou le max nécessite de parcourir tous les éléments ⇒ O(n) (ou O(n + B)).',
  },
  {
    id: 'astf03',
    moduleId: 'a1',
    statement: 'Le tri par dénombrement (Algo 3) en Θ(n + max) est toujours plus rapide que tout tri en O(n log n), quelle que soit la valeur de max.',
    isTrue: false,
    trapLabel: 'Dépendance en max',
    explanation: 'FAUX ! Si max est gigantesque (ex. max = n² ou 2^n), Θ(n + max) est bien PIRE que O(n log n) ! Il n’est linéaire que lorsque max = O(n).',
  },
  {
    id: 'astf04',
    moduleId: 'a1',
    statement: 'La borne inférieure Ω(n log₂ n) ne s’applique qu’aux algorithmes de tri par comparaisons.',
    isTrue: true,
    explanation: 'VRAI ! Les tris non comparatifs (dénombrement, tri par base / radix) peuvent atteindre O(n) sur des clés entières bornées.',
  },
  {
    id: 'astf05',
    moduleId: 'a1',
    statement: 'Si dans un parcours préfixe d’un arbre à n nœuds on exécute une action en O(1) dans chaque nœud, la complexité totale est Θ(n log n).',
    isTrue: false,
    trapLabel: 'Complexité parcours',
    explanation: 'FAUX ! Chaque nœud n’est visité qu’une seule fois ⇒ Θ(n).',
  },
  {
    id: 'astf06',
    moduleId: 'a1',
    statement: 'Dans le parcours préfixe itératif avec une pile, il faut empiler les fils d’un nœud de DROITE à GAUCHE.',
    isTrue: true,
    explanation: 'VRAI ! La pile étant LIFO, le premier fils (le plus à gauche) se retrouve au sommet et est visité en premier.',
  },
  {
    id: 'astf07',
    moduleId: 'a1',
    statement: 'Selon la convention du cours ASD 3 (Feuille 4 Ex 5), un arbre réduit à sa racine a une hauteur de 0, et un arbre vide a une hauteur de −1.',
    isTrue: true,
    explanation: 'VRAI ! Ainsi `h(A) = 1 + max(h(G), h(D))` donne bien `1 + max(-1, -1) = 0` pour une feuille.',
  },

  // A2
  {
    id: 'astf08',
    moduleId: 'a2',
    statement: 'Tout arbre binaire dont le parcours symétrique donne les clés dans l’ordre croissant (au sens large) est nécessairement un ABR.',
    isTrue: false,
    trapLabel: 'Piège F3 Ex 1 Q3 !',
    explanation: 'FAUX ! Contre-exemple : racine 5 avec fils droit 5. Son parcours symétrique est (5, 5) (croissant), mais il viole la règle stricte r < min(SAD) !',
  },
  {
    id: 'astf09',
    moduleId: 'a2',
    statement: 'Pour vérifier qu’un arbre est un ABR, il suffit de vérifier à chaque nœud que `B.gauche.val ≤ B.val < B.droit.val`.',
    isTrue: false,
    trapLabel: 'Condition locale insuffisante',
    explanation: 'FAUX ! Il faut que B.val soit ≥ au MAX de TOUT son SAG et < au MIN de TOUT son SAD (contre-exemple : 10 → gauche 5 → droite 12).',
  },
  {
    id: 'astf10',
    moduleId: 'a2',
    statement: 'L’algorithme optimal `Coupure(A, X)` (Feuille 4+ Ex 1) ne descend qu’une seule branche de l’ABR, en complexité O(h).',
    isTrue: true,
    explanation: 'VRAI ! À chaque nœud, on garde tout un sous-arbre intact et on ne récurse que sur l’autre côté ⇒ O(h) !',
  },
  {
    id: 'astf11',
    moduleId: 'a2',
    statement: 'Les parcours préfixe et symétrique sur {1..n} (clés distinctes) déterminent de façon UNIQUE l’arbre binaire.',
    isTrue: true,
    explanation: 'VRAI ! La 1re clé du préfixe est la racine, et sa position unique dans le symétrique sépare le SAG et le SAD.',
  },
  {
    id: 'astf12',
    moduleId: 'a2',
    statement: 'Un arbre binaire où tout nœud interne possède exactement 2 fils est forcément un arbre plein (tous niveaux remplis).',
    isTrue: false,
    trapLabel: 'Strictement binaire ≠ Plein',
    explanation: 'FAUX ! Les feuilles peuvent être à des profondeurs différentes. Un arbre plein exige EN PLUS que h(G) = h(D) en tout nœud !',
  },
  {
    id: 'astf13',
    moduleId: 'a2',
    statement: 'Dans un ABR sans pointeur vers le père, on peut trouver le successeur de x en O(h) sans utiliser de tableau.',
    isTrue: true,
    explanation: 'VRAI ! Si x.droit ≠ VIDE, c’est min(x.droit) ; sinon c’est le dernier ancêtre par lequel on a bifurqué à gauche en descendant vers x.',
  },
  {
    id: 'astf14',
    moduleId: 'a2',
    statement: 'Tester si un arbre binaire rouge/vert est non-discriminatoire (∀B, |r(B) − v(B)| ≤ 1) demande nécessairement un temps Θ(n²).',
    isTrue: false,
    trapLabel: 'Parcours suffixe Θ(n)',
    explanation: 'FAUX ! Un seul parcours suffixe remontant `(ok, r(B) − v(B))` suffit en temps linéaire Θ(n) !',
  },
  {
    id: 'astf15',
    moduleId: 'a2',
    statement: 'Dans un R-quadtree d’une image 2^k × 2^k, une feuille blanche au niveau h représente 2^(k−h) pixels blancs.',
    isTrue: false,
    trapLabel: 'Surface = côté² = 4^(k−h)',
    explanation: 'FAUX ! 2^(k−h) est le CÔTÉ du carré ; le nombre de pixels est sa SURFACE : 2^(k−h) × 2^(k−h) = 4^(k−h) !',
  },

  // A3
  {
    id: 'astf16',
    moduleId: 'a3',
    statement: 'Un arbre binaire dont tous les nœuds ont une balance dans {−1, 0, +1} est automatiquement un AVL.',
    isTrue: false,
    trapLabel: 'Oubli de la condition ABR !',
    explanation: 'FAUX ! Un AVL doit être À LA FOIS équilibré (|bal| ≤ 1) ET un Arbre Binaire de Recherche (ABR) !',
  },
  {
    id: 'astf17',
    moduleId: 'a3',
    statement: 'Une insertion dans un AVL provoque au maximum UNE rotation (simple ou double).',
    isTrue: true,
    explanation: 'VRAI ! Dès la première rotation sur le plus bas ancêtre déséquilibré, la hauteur de son sous-arbre retrouve sa valeur initiale ⇒ aucune autre rotation plus haut.',
  },
  {
    id: 'astf18',
    moduleId: 'a3',
    statement: 'Une suppression dans un AVL provoque toujours au maximum UNE rotation.',
    isTrue: false,
    trapLabel: 'Suppression AVL : O(log n) rotations',
    explanation: 'FAUX ! Lors d’une suppression, une rotation peut réduire la hauteur du sous-arbre de 1 et propager un déséquilibre jusqu’à la racine (F10 Ex 5 Q3) !',
  },
  {
    id: 'astf19',
    moduleId: 'a3',
    statement: 'Avec bal(X) = h(D) − h(G), le cas bal(A) = +2 et bal(A.droit) = 0 se corrige par une rotation gauche simple ROTG(A).',
    isTrue: true,
    explanation: 'VRAI ! Cas particulier de la suppression : bal(B) = 0 ⇒ ROTG(A) simple (et la hauteur du sous-arbre reste inchangée !).',
  },
  {
    id: 'astf20',
    moduleId: 'a3',
    statement: 'Si l’on stocke l’attribut `X.hauteur` dans chaque nœud, `DROTG(A)` met à jour pointeurs, hauteurs et balances en temps constant O(1).',
    isTrue: true,
    explanation: 'VRAI ! On réaffecte 4 pointeurs, puis on met à jour A.hauteur, B.hauteur, C.hauteur (dans cet ordre) et leurs 3 balances en O(1) !',
  },
  {
    id: 'astf21',
    moduleId: 'a3',
    statement: 'À partir d’un tableau trié de n entiers, on peut construire un AVL en Θ(n) sans aucune rotation.',
    isTrue: true,
    explanation: 'VRAI ! Par diviser-pour-régner en prenant l’élément médian comme racine à chaque étape (Feuille 4 Ex 4).',
  },
  {
    id: 'astf22',
    moduleId: 'a3',
    statement: 'Un AVL à n sommets a toujours une hauteur h < 2 log₂ n (et même ≈ 1,44 log₂ n).',
    isTrue: true,
    explanation: 'VRAI ! Prouvé en Feuille 4 Ex 5 via S(h) = S(h−1) + S(h−2) + 1 > 2^(h/2).',
  },
  {
    id: 'astf23',
    moduleId: 'a3',
    statement: 'Si `ROTGbruteforce` appelle la fonction récursive `Hauteur` (en O(n)), l’ajout dans un AVL reste malgré tout en O(log n).',
    isTrue: false,
    trapLabel: 'Dégradation en O(n)',
    explanation: 'FAUX ! Une seule rotation coûtant O(n) suffit à faire passer l’ajout dans l’AVL de O(log n) à O(n) !',
  },

  // A4
  {
    id: 'astf24',
    moduleId: 'a4',
    statement: 'Calculer le degré entrant d⁻(v) d’un sommet dans un graphe orienté est plus rapide en listes d’adjacence (O(1)) qu’en matrice d’adjacence (Θ(n)).',
    isTrue: false,
    trapLabel: 'Entrant d⁻ vs sortant d⁺',
    explanation: 'FAUX ! Les listes d’adjacence stockent les successeurs (degré SORTANT). Pour le degré ENTRANT d⁻(v), il faut parcourir toutes les listes en Θ(n + m), contre seulement Θ(n) pour une colonne de la matrice !',
  },
  {
    id: 'astf25',
    moduleId: 'a4',
    statement: 'Dans un graphe non pondéré, le parcours en profondeur (DFS) garantit de trouver le plus court chemin entre x et y.',
    isTrue: false,
    trapLabel: 'BFS vs DFS',
    explanation: 'FAUX ! C’est le parcours en LARGEUR (BFS) avec une file qui garantit le plus court chemin en nombre d’arcs !',
  },
  {
    id: 'astf26',
    moduleId: 'a4',
    statement: 'Dans un DAG, le calcul de `s.VoitRouge` (existence d’un sommet rouge autre que s atteignable depuis s) s’effectue en Θ(n + m) par un unique DFS.',
    isTrue: true,
    explanation: 'VRAI ! Grâce à l’absence de circuits et au marquage `visite`, chaque sommet et chaque arc est traversé une seule fois.',
  },
  {
    id: 'astf27',
    moduleId: 'a4',
    statement: 'Si une suite décroissante d’entiers a une somme paire et tous ses éléments ≤ n − 1, alors elle est forcément graphique.',
    isTrue: false,
    trapLabel: 'Contre-exemple 3, 3, 1, 1',
    explanation: 'FAUX ! `3, 3, 1, 1` a somme 8 (paire) et 3 ≤ 3, mais n’est PAS graphique ! Il faut appliquer Havel-Hakimi.',
  },
  {
    id: 'astf28',
    moduleId: 'a4',
    statement: 'La suite `5, 3, 2, 1, 1, 1` est graphique.',
    isTrue: false,
    trapLabel: 'Somme impaire (13)',
    explanation: 'FAUX ! La somme des degrés vaut 13 (impaire), ce qui viole le lemme des poignées de main ∑ d(v) = 2m.',
  },
  {
    id: 'astf29',
    moduleId: 'a4',
    statement: 'La suite `3, 3, 2, 2` est graphique.',
    isTrue: true,
    explanation: 'VRAI ! Havel-Hakimi : (3,3,2,2) → (2,1,1) → (0,0). C’est K₄ privé d’une arête.',
  },
  {
    id: 'astf30',
    moduleId: 'a4',
    statement: 'La complexité du BFS en listes d’adjacence est Θ(n + m), et en matrice d’adjacence elle est Θ(n²).',
    isTrue: true,
    explanation: 'VRAI ! En matrice, on inspecte toute la ligne de taille n pour chaque sommet défilé.',
  },

  // A5
  {
    id: 'astf31',
    moduleId: 'a5',
    statement: 'Pour maximiser le nombre d’intervalles compatibles (location de voiture), le tri glouton par date de DÉBUT croissante est toujours optimal.',
    isTrue: false,
    trapLabel: 'Début vs Fin croissante',
    explanation: 'FAUX ! Contre-exemple : [5h, 23h], [6h, 8h], [9h, 11h]. C’est le tri par date de FIN croissante qui est toujours optimal !',
  },
  {
    id: 'astf32',
    moduleId: 'a5',
    statement: 'Dans la sélection d’activités triées par fin croissante, il suffit de comparer `d[j]` uniquement à la date de fin de la dernière activité acceptée.',
    isTrue: true,
    explanation: 'VRAI ! Car toutes les activités précédemment acceptées ont fini avant ou en même temps que `derniereFin` ⇒ test en O(1) !',
  },
  {
    id: 'astf33',
    moduleId: 'a5',
    statement: 'Dans un graphe connexe pondéré, Kruskal et Prim trouvent toujours un arbre couvrant de même poids total minimal.',
    isTrue: true,
    explanation: 'VRAI ! Les deux algorithmes sont optimaux et renvoient toujours le poids minimal exact (ici 10,4 sur les 8 villages).',
  },
  {
    id: 'astf34',
    moduleId: 'a5',
    statement: 'L’arbre de Huffman pour des fréquences égales aux n premiers nombres de Fibonacci est un arbre parfaitement équilibré.',
    isTrue: false,
    trapLabel: 'Peigne de hauteur n − 1 !',
    explanation: 'FAUX ! C’est exactement l’inverse : c’est le pire cas de déséquilibre, un PEIGNE de hauteur n − 1 !',
  },
  {
    id: 'astf35',
    moduleId: 'a5',
    statement: 'Dans un code de Huffman canonique, il est inutile de transmettre l’arbre complet : la liste ordonnée des symboles et la distribution des longueurs suffisent à reconstruire les codes.',
    isTrue: true,
    explanation: 'VRAI ! C’est précisément ce qu’on fait dans la Feuille 8 Ex 2 Q2 avec `min=1, max=5, distribution: 1,1,1,1,2` !',
  },
  {
    id: 'astf36',
    moduleId: 'a5',
    statement: 'Dans le mot binaire des nombres premiers < 100 découpé en 50 blocs de 2 bits, le bloc `11` apparaît 1 fois (pour 2 et 3).',
    isTrue: false,
    trapLabel: 'Alignement des blocs (2n−1, 2n)',
    explanation: 'FAUX ! Les blocs sont (1,2), (3,4), (5,6)... Donc 2 est dans le bloc (1,2) = `01` et 3 dans le bloc (3,4) = `10`. Le bloc `11` apparaît 0 fois !',
  },
  {
    id: 'astf37',
    moduleId: 'a5',
    statement: 'Dans le problème des stations-service (Feuille 7 Ex 3), s’arrêter uniquement lorsque le réservoir ne suffit plus pour atteindre la station suivante minimise le nombre d’arrêts.',
    isTrue: true,
    explanation: 'VRAI ! Par argument d’échange, retarder chaque arrêt le plus loin possible ne peut jamais faire pire que toute autre stratégie.',
  },

  // A6
  {
    id: 'astf38',
    moduleId: 'a6',
    statement: 'L’algorithme récursif `PLSSCSansMemoire` a une complexité quadratique O(n²).',
    isTrue: false,
    trapLabel: 'Exponentiel Θ(2^n) !',
    explanation: 'FAUX ! Sans mémoïsation, il recalcule exponentiellement les mêmes sous-problèmes : pire cas Θ(2^n) sur une suite croissante !',
  },
  {
    id: 'astf39',
    moduleId: 'a6',
    statement: 'Avec mémoïsation, le calcul de tous les L[i] pour la PLSSC s’exécute en temps O(n²).',
    isTrue: true,
    explanation: 'VRAI ! Chaque L[i] n’est calculé qu’une seule fois en O(n − i), soit O(n²) au total.',
  },
  {
    id: 'astf40',
    moduleId: 'a6',
    statement: 'Une sous-séquence croissante d’un tableau S doit impérativement être formée d’éléments contigus dans S.',
    isTrue: false,
    trapLabel: 'Sous-séquence ≠ sous-tableau',
    explanation: 'FAUX ! On peut sauter des éléments tout en conservant l’ordre des indices `i₁ < i₂ < ... < iₖ`.',
  },
  {
    id: 'astf41',
    moduleId: 'a6',
    statement: 'Sur `S = [3, 8, 12, 1, 3, 9, 13, 14, 15, 16]`, la PLSSC est de longueur 7.',
    isTrue: true,
    explanation: 'VRAI ! Par exemple `1, 3, 9, 13, 14, 15, 16` ou `3, 8, 9, 13, 14, 15, 16` (longueur 7).',
  },
  {
    id: 'astf42',
    moduleId: 'a6',
    statement: 'Pour trouver la longueur globale de la PLSSC, il suffit toujours de retourner L[1].',
    isTrue: false,
    trapLabel: 'Prendre max_{1..n} L[i]',
    explanation: 'FAUX ! La PLSSC peut démarrer à un indice i > 1 (par ex. si S[1] = 1000 et le reste est 1, 2, 3, 4 ⇒ L[1] = 1 mais max L[i] = 4) ! Il faut prendre max_{1 ≤ i ≤ n} L[i].',
  },
];

export const ASD3_MATCH_DECKS: Asd3MatchDeck[] = [
  {
    id: 'asm-comp',
    title: 'Deck 1 · Complexités & Structures (F1)',
    subtitle: 'Associe chaque opération / algorithme à sa complexité exacte',
    moduleId: 'a1',
    pairs: [
      { id: 'c1', left: 'Recherche dans un tableau trié', right: 'O(log n) — dichotomie' },
      { id: 'c2', left: 'Min/Max dans une table de hachage', right: 'O(n) — aucun ordre sur les clés' },
      { id: 'c3', left: 'Tri par dénombrement (Algo 3)', right: 'Θ(n + max) temps, Θ(max) espace' },
      { id: 'c4', left: 'Tri par dénombrement (Algo 1)', right: 'Θ(n · max) temps' },
      { id: 'c5', left: 'Borne inférieure tri par comparaison', right: 'Ω(n log₂ n)' },
      { id: 'c6', left: 'Parcours préfixe avec boucle 1..n par nœud', right: 'Θ(n²)' },
    ],
  },
  {
    id: 'asm-trees',
    title: 'Deck 2 · ABR & Propriétés d’Arbres (F2, F3, F4+)',
    subtitle: 'Associe chaque problème sur arbres à sa méthode optimale',
    moduleId: 'a2',
    pairs: [
      { id: 't1', left: 'Parcours préfixe itératif', right: 'Pile LIFO : empiler fils de droite à gauche' },
      { id: 't2', left: 'Coupure(A, X) d’un ABR', right: 'Descend une seule branche en O(h)' },
      { id: 't3', left: 'Test arbre plein en 1 passe', right: 'pG ∧ pD ∧ (hG = hD) en Θ(n)' },
      { id: 't4', left: 'Arbre non-discriminatoire (F10)', right: 'Post-ordre remontant (ok, r(B) − v(B)) en Θ(n)' },
      { id: 't5', left: 'Successeur de x si x.droit = VIDE', right: 'Dernier ancêtre où l’on a bifurqué à gauche' },
      { id: 't6', left: 'Pixels d’une feuille R-quadtree niv. h', right: '4^(k − h) pixels' },
    ],
  },
  {
    id: 'asm-avl',
    title: 'Deck 3 · Arbres AVL & Rotations (F4, F10)',
    subtitle: 'Associe chaque cas de déséquilibre / propriété AVL à la bonne réponse (bal = h(D) − h(G))',
    moduleId: 'a3',
    pairs: [
      { id: 'v1', left: 'bal(A) = +2 et bal(A.droit) ∈ {0, +1}', right: 'ROTG(A) — rotation gauche simple' },
      { id: 'v2', left: 'bal(A) = +2 et bal(A.droit) = −1', right: 'DROTG(A) = ROTD(A.droit) puis ROTG(A)' },
      { id: 'v3', left: 'bal(A) = −2 et bal(A.gauche) ∈ {0, −1}', right: 'ROTD(A) — rotation droite simple' },
      { id: 'v4', left: 'bal(A) = −2 et bal(A.gauche) = +1', right: 'DROTD(A) = ROTG(A.gauche) puis ROTD(A)' },
      { id: 'v5', left: 'Nb max rotations : insertion vs suppression', right: 'Insertion : 1 max · Suppression : O(log n)' },
      { id: 'v6', left: 'AVL depuis tableau trié S[1..n]', right: 'Diviser pour régner (milieu) en Θ(n)' },
    ],
  },
  {
    id: 'asm-graph',
    title: 'Deck 4 · Graphes, DAG & Suites Graphiques (F6, F10)',
    subtitle: 'Associe chaque tâche sur graphe à son algorithme / complexité',
    moduleId: 'a4',
    pairs: [
      { id: 'g1', left: 'Degré entrant d⁻(v) en matrice', right: 'Θ(n) — parcours de la colonne v' },
      { id: 'g2', left: 'Degré entrant d⁻(v) en listes d’adj.', right: 'Θ(n + m) — parcours de toutes les listes' },
      { id: 'g3', left: 'Plus court chemin dans un DAG non pondéré', right: 'BFS (file FIFO) en Θ(n + m)' },
      { id: 'g4', left: 's.VoitRouge (autre que s) sur un DAG', right: 'DFS : ⋁_{v∈succ(s)} (v rouge ∨ v.VoitRouge)' },
      { id: 'g5', left: 'Suite 5, 3, 2, 1, 1, 1', right: 'NON graphique (somme = 13 impaire)' },
      { id: 'g6', left: 'Algorithme de Havel-Hakimi', right: 'Retirer d₁, soustraire 1 aux d₁ suivants, retrier' },
    ],
  },
  {
    id: 'asm-greedy',
    title: 'Deck 5 · Gloutons, ACM & Huffman (F7, F8)',
    subtitle: 'Associe chaque problème glouton à sa propriété ou son résultat clé',
    moduleId: 'a5',
    pairs: [
      { id: 'h1', left: 'Sélection d’intervalles (voiture)', right: 'Trier par fin f[j] croissante — O(n log n)' },
      { id: 'h2', left: 'Kruskal vs Prim (8 villages F7 Ex 2)', right: 'ACM à 7 arêtes de poids total 10,4' },
      { id: 'h3', left: 'Stations-service (autonomie n)', right: 'S’arrêter seulement si reste < d[i+1] — Θ(k)' },
      { id: 'h4', left: 'Huffman sur F(1)..F(n) (Fibonacci)', right: 'Peigne de hauteur n − 1 (gain 30 bits pour n=8)' },
      { id: 'h5', left: 'Huffman canonique (F8 Ex 2)', right: 'Décodage de 1110111111100 = EFAC' },
      { id: 'h6', left: 'Blocs premiers < 100 (F8 Ex 3)', right: '00:25, 10:24, 01:1, 11:0 ⇒ 75 bits' },
    ],
  },
  {
    id: 'asm-dp',
    title: 'Deck 6 · Programmation Dynamique PLSSC (F9)',
    subtitle: 'Associe chaque notion de programmation dynamique à sa valeur / formule',
    moduleId: 'a6',
    pairs: [
      { id: 'd1', left: 'Récurrence L[i]', right: '1 + max({0} ∪ {L[j] | j > i, S[j] > S[i]})', isCode: true },
      { id: 'd2', left: 'PLSSCSansMemoire (pire cas)', right: 'Θ(2^n) — suite strictement croissante' },
      { id: 'd3', left: 'PLSSCAvecMemoire (mémoïsation)', right: 'O(n²) temps, Θ(n) espace' },
      { id: 'd4', left: 'Cas de base L[n]', right: '1 (un seul élément)' },
      { id: 'd5', left: 'Résultat global PLSSC', right: 'max_{1 ≤ i ≤ n} L[i]' },
      { id: 'd6', left: 'PLSSC sur [3,8,12,1,3,9,13,14,15,16]', right: 'Longueur 7 (L[1] = L[4] = 7)' },
    ],
  },
];

export const ASD3_WORKSHOP_CHALLENGES: Asd3WorkshopChallenge[] = [
  {
    id: 'asw-coupure',
    moduleId: 'a2',
    kindLabel: 'Feuille 4+ · ABR',
    title: 'Coupure(A, 66) & AjoutRacine en O(h)',
    difficulty: 'moyen',
    problemCode: `ABR A : racine 51
  SAG : 21(13, 25)
  SAD : 67(56(53, _), 80)
Objectif : Coupure(A, 66) -> (G ≤ 66, D > 66), puis AjoutRacine(A, 66)`,
    contextNote:
      'Déroule pas à pas la coupure efficace qui ne descend qu’une seule branche de l’ABR !',
    steps: [
      {
        currentState: 'Racine courante : A = 51. On compare 51 à X = 66.',
        prompt: 'Comme 51 ≤ 66, que fait `Coupure(51, 66)` ?',
        correctChoice: '51 et son SAG 21(13,25) restent dans G ; on coupe récursivement le SAD (67) selon 66',
        choices: [
          '51 et son SAG 21(13,25) restent dans G ; on coupe récursivement le SAD (67) selon 66',
          '51 et son SAD vont dans D ; on coupe le SAG (21)',
          'On parcourt tout l’arbre et on réinsère chaque nœud un par un',
          'On supprime 51 de l’arbre',
        ],
        badge: '51 ≤ 66',
        explanation:
          'Tous les éléments du SAG de 51 sont ≤ 51 ≤ 66 ⇒ inutiles à visiter ! Seul le SAD peut contenir des clés ≤ 66.',
      },
      {
        currentState: 'Appel récursif sur 67(56(53,_), 80) avec X = 66.',
        prompt: 'Comme 67 > 66, que fait `Coupure(67, 66)` ?',
        correctChoice: '67 et son SAD (80) vont dans D ; on coupe récursivement le SAG (56) selon 66',
        choices: [
          '67 et son SAD (80) vont dans D ; on coupe récursivement le SAG (56) selon 66',
          '67 va dans G et 80 va dans D',
          'Tout le sous-arbre 67 va dans D sans couper 56',
          'On renvoie (VIDE, 67)',
        ],
        badge: '67 > 66',
        explanation:
          'Tout le SAD de 67 (80) est > 67 > 66, donc reste attaché à 67 dans D. On coupe uniquement le SAG `56`.',
      },
      {
        currentState: 'Appel récursif sur 56(53, VIDE) avec X = 66 : 56 ≤ 66 et 56.droit = VIDE ⇒ G₂ = 56(53, _), D₂ = VIDE.',
        prompt: 'Lors de la remontée, comment se recollent `67.gauche` et `51.droit`, puis quelle est la racine finale de `AjoutRacine(A, 66)` ?',
        correctChoice: '67.gauche ← VIDE, 51.droit ← 56(53,_) ; puis 66 devient racine avec SAG = 51(...) et SAD = 67(_, 80)',
        choices: [
          '67.gauche ← VIDE, 51.droit ← 56(53,_) ; puis 66 devient racine avec SAG = 51(...) et SAD = 67(_, 80)',
          '67.gauche ← 56(53,_) et 51.droit ← VIDE',
          '66 est inséré en feuille à droite de 56',
          '56 devient la racine globale avec 66 à droite',
        ],
        badge: 'Recollage + AjoutRacine',
        explanation:
          'En remontant : `D = 67(VIDE, 80)` et `G = 51(21(13,25), 56(53,VIDE))`. Enfin `AjoutRacine` crée le nœud `66(G, D)` en O(1) !',
      },
    ],
    finalSummary:
      'Coupure(A, X) descend une unique branche en O(h) et permet d’insérer X directement à la racine tout en préservant l’invariant ABR !',
  },
  {
    id: 'asw-avl-f10',
    moduleId: 'a3',
    kindLabel: 'Feuille 10 · Ex 5 (AVL)',
    title: 'Rééquilibrer l’AVL (+6.5, +7.5, -9, -8, -2)',
    difficulty: 'examen',
    problemCode: `AVL initial (bal = h(D) - h(G)) :
  5[+1]
  ├── 3[-1](1[+1](_, 2[0]), 4[0])
  └── 10[-1](8[-1](6[+1](_, 7[0]), 9[0]), 11[+1](_, 12[0]))`,
    contextNote:
      'Exécute les 5 opérations de la Feuille 10 Ex 5 en identifiant exactement chaque rotation et la racine résultante !',
    steps: [
      {
        currentState: '(a) Insertion de 6.5 (en fils gauche de 7). `6` prend bal = +2 et son fils droit `7` prend bal = −1.',
        prompt: 'Quelle rotation rééquilibre le nœud `6` ?',
        correctChoice: 'DROTG(6) = ROTD(7) puis ROTG(6) ⇒ sous-arbre 6.5[0](6[0], 7[0])',
        choices: [
          'DROTG(6) = ROTD(7) puis ROTG(6) ⇒ sous-arbre 6.5[0](6[0], 7[0])',
          'ROTG(6) simple ⇒ sous-arbre 7[-1](6[0], 6.5[0])',
          'DROTD(8) ⇒ 6.5 remplace 8',
          'Aucune rotation nécessaire',
        ],
        badge: '+6.5 : DROTG(6)',
        explanation:
          'Configuration +2 / −1 sur (6, 7) ⇒ double rotation gauche DROTG(6). La hauteur du sous-arbre reste 1 : aucun déséquilibre au-dessus !',
      },
      {
        currentState: '(b) Insertion de 7.5 (en fils droit de 7). `6.5` prend bal = +1 et `8` passe à bal = −2.',
        prompt: 'Quelle rotation rééquilibre le nœud `8` ?',
        correctChoice: 'DROTD(8) = ROTG(6.5) puis ROTD(8) ⇒ 7[0](6.5[-1](6[0], _), 8[0](7.5[0], 9[0]))',
        choices: [
          'DROTD(8) = ROTG(6.5) puis ROTD(8) ⇒ 7[0](6.5[-1](6[0], _), 8[0](7.5[0], 9[0]))',
          'ROTD(8) simple ⇒ 6.5 remplace 8',
          'ROTG(6.5) seule suffit',
          'DROTG(10) au niveau de 10',
        ],
        badge: '+7.5 : DROTD(8)',
        explanation:
          'Configuration −2 / +1 sur (8, 6.5) ⇒ double rotation droite DROTD(8) : `7` remonte au-dessus de `6.5` et `8`, la hauteur reste 2 !',
      },
      {
        currentState: '(c) −9 puis (d) −8 (remplacé par son fils unique 7.5) : aucune rotation ! Puis (e) suppression de `2`.',
        prompt: 'La hauteur du SAG de `5` passe de 2 à 1 : `5` passe à bal = +2 et son fils droit `10` a bal = −1. Que se passe-t-il ?',
        correctChoice: 'DROTG(5) = ROTD(10) puis ROTG(5) ⇒ la nouvelle racine globale est 7 !',
        choices: [
          'DROTG(5) = ROTD(10) puis ROTG(5) ⇒ la nouvelle racine globale est 7 !',
          'ROTG(5) simple ⇒ la nouvelle racine globale est 10',
          'ROTD(3) rééquilibre le SAG',
          'DROTD(5) ⇒ la racine devient 3',
        ],
        badge: '-2 : DROTG(5)',
        explanation:
          'Configuration +2 / −1 sur (5, 10) ⇒ DROTG(5) fait monter `7` (fils gauche de 10) à la racine globale : `7[0](5[0](3[0](1,4), 6.5[-1](6,_)), 10[+1](7.5, 11[+1](_,12)))` !',
      },
    ],
    finalSummary:
      'Tu maîtrises parfaitement la séquence complète F10 Ex 5 : 3 doubles rotations (+6.5: DROTG(6), +7.5: DROTD(8), -2: DROTG(5)) et racine finale 7 !',
  },
  {
    id: 'asw-drotg',
    moduleId: 'a3',
    kindLabel: 'Feuille 10 · Ex 7 (AVL O(1))',
    title: 'Coder DROTG(A) complet en O(1)',
    difficulty: 'examen',
    problemCode: `Déséquilibre en A (bal = +2) :
  B = A.droit (bal = -1), C = B.gauche
  Sous-arbres : T1 = A.gauche, T2 = C.gauche, T3 = C.droit, T4 = B.droit`,
    contextNote:
      'Réalise la double rotation gauche complète en temps constant O(1) : pointeurs, ordre des hauteurs et balances.',
    steps: [
      {
        currentState: 'Étape 1 : Mise à jour des pointeurs pour faire monter C à la racine (fils gauche A, fils droit B).',
        prompt: 'Quelles sont les 4 réaffectations exactes des pointeurs ?',
        correctChoice: 'A.droit ← C.gauche ; B.gauche ← C.droit ; C.gauche ← A ; C.droit ← B',
        choices: [
          'A.droit ← C.gauche ; B.gauche ← C.droit ; C.gauche ← A ; C.droit ← B',
          'A.droit ← C.droit ; B.gauche ← C.gauche ; C.gauche ← A ; C.droit ← B',
          'A.gauche ← C.gauche ; B.droit ← C.droit ; C.gauche ← B ; C.droit ← A',
          'A.droit ← B.droit ; B.gauche ← A ; C.droit ← B',
        ],
        badge: 'Pointeurs (ordre ABR)',
        explanation:
          'L’ordre symétrique T1 < A < T2 < C < T3 < B < T4 est strictement préservé : A garde (T1, T2), B garde (T3, T4), et C devient racine de (A, B) !',
      },
      {
        currentState: 'Étape 2 : Mise à jour des attributs `X.hauteur` (avec H(VIDE) = −1).',
        prompt: 'Dans quel ordre OBLIGATOIRE doit-on recalculer les hauteurs ?',
        correctChoice: 'D’abord A.hauteur et B.hauteur, puis ENSUITE C.hauteur = 1 + max(A.hauteur, B.hauteur)',
        choices: [
          'D’abord A.hauteur et B.hauteur, puis ENSUITE C.hauteur = 1 + max(A.hauteur, B.hauteur)',
          'D’abord C.hauteur, puis A.hauteur et B.hauteur',
          'Uniquement C.hauteur car A et B ne changent pas',
          'Il faut rappeler Hauteur(T1..T4) sur tout l’arbre',
        ],
        badge: 'Ordre des hauteurs',
        explanation:
          'C a désormais A et B comme fils : sa hauteur dépend de leurs NOUVELLES hauteurs ! Il faut donc calculer A et B avant C.',
      },
      {
        currentState: 'Étape 3 : Mise à jour des balances en utilisant les hauteurs.',
        prompt: 'Quelle formule met à jour `X.bal` en O(1) pour X ∈ {A, B, C} ?',
        correctChoice: 'X.bal ← H(X.droit) − H(X.gauche)  (où H(N) = −1 si N = VIDE sinon N.hauteur)',
        choices: [
          'X.bal ← H(X.droit) − H(X.gauche)  (où H(N) = −1 si N = VIDE sinon N.hauteur)',
          'X.bal ← 0 pour A, B et C dans tous les cas',
          'X.bal ← X.hauteur − 1',
          'X.bal ← H(X.droit) + H(X.gauche)',
        ],
        badge: 'Balances en O(1)',
        explanation:
          'Attention : `A.bal` et `B.bal` ne valent PAS forcément 0 (ils dépendent de `T2` et `T3`) ! Utiliser `H(X.droit) − H(X.gauche)` est exact, général et en O(1) !',
      },
    ],
    finalSummary:
      'DROTG(A) retourne la nouvelle racine C en temps strictement constant O(1) : 4 pointeurs, 3 hauteurs (A, B, puis C) et 3 balances !',
  },
  {
    id: 'asw-hh',
    moduleId: 'a4',
    kindLabel: 'Feuille 6 · Ex 3 (Havel-Hakimi)',
    title: 'Tester une suite graphique avec Havel-Hakimi',
    difficulty: 'facile',
    problemCode: `Suites à tester :
  (a) 3, 3, 2, 1, 1
  (f) 5, 4, 3, 1, 1, 1, 1`,
    contextNote:
      'Applique l’algorithme glouton de Havel-Hakimi étape par étape pour décider si (a) et (f) sont graphiques.',
    steps: [
      {
        currentState: 'Suite (a) : [3, 3, 2, 1, 1] (somme = 10 paire).',
        prompt: 'On retire la tête d₁ = 3 et on soustrait 1 aux 3 éléments suivants, puis on retrie en ordre décroissant. Qu’obtient-on ?',
        correctChoice: '[2, 1, 0, 1] → trié : [2, 1, 1, 0]',
        choices: [
          '[2, 1, 0, 1] → trié : [2, 1, 1, 0]',
          '[2, 2, 1, 0]',
          '[3, 1, 0, 0]',
          '[2, 1, 1, 1]',
        ],
        badge: 'Havel-Hakimi (a) #1',
        explanation:
          '3−1=2, 2−1=1, 1−1=0, et le dernier 1 reste intact ⇒ `[2, 1, 0, 1]`, qui trié donne `[2, 1, 1, 0]`.',
      },
      {
        currentState: 'Suite (a) réduite : [2, 1, 1, 0].',
        prompt: 'On retire d₁ = 2 et on décrémente les 2 suivants. Conclusion pour (a) ?',
        correctChoice: '[0, 0, 0] ⇒ tous nuls ⇒ (a) EST graphique !',
        choices: [
          '[0, 0, 0] ⇒ tous nuls ⇒ (a) EST graphique !',
          '[0, −1, 0] ⇒ NON graphique',
          '[1, 0, 0] ⇒ il faut encore une étape',
          'Somme impaire ⇒ NON graphique',
        ],
        badge: '(a) = OUI',
        explanation:
          '1−1=0, 1−1=0, 0 reste 0 ⇒ `[0, 0, 0]` : suite graphique !',
      },
      {
        currentState: 'Suite (f) : [5, 4, 3, 1, 1, 1, 1]. Étape 1 : retirer 5 → [3, 2, 0, 0, 0, 1] → trié [3, 2, 1, 0, 0, 0].',
        prompt: 'Étape 2 sur [3, 2, 1, 0, 0, 0] : on retire 3 et on décrémente les 3 suivants. Qu’obtient-on ?',
        correctChoice: '[1, 0, −1, 0, 0] ⇒ présence d’un −1 ⇒ (f) N’EST PAS graphique !',
        choices: [
          '[1, 0, −1, 0, 0] ⇒ présence d’un −1 ⇒ (f) N’EST PAS graphique !',
          '[1, 0, 0, 0, 0] ⇒ (f) EST graphique',
          '[2, 1, 0, 0, 0] ⇒ on continue',
          'Erreur car 3 > 5',
        ],
        badge: '(f) = NON',
        explanation:
          'Les 3 suivants sont `2, 1, 0` → `1, 0, −1` : un degré devient négatif, donc il n’existe aucun graphe simple ayant ces degrés !',
      },
    ],
    finalSummary:
      'Havel-Hakimi tranche toute suite décroissante en O(n² log n) : vérifier la parité d’abord, puis retirer d₁, décrémenter les d₁ suivants et retrier !',
  },
  {
    id: 'asw-kruskal',
    moduleId: 'a5',
    kindLabel: 'Feuille 7 · Ex 2 (ACM)',
    title: 'Relier les 8 villages : Kruskal & Prim (10,4)',
    difficulty: 'moyen',
    problemCode: `Arêtes les plus légères (8 sommets → 7 arêtes à choisir) :
  (7,8):1.0  (6,7):1.2  (1,5):1.4  (4,5):1.4  (5,8):1.6
  (1,4):1.8  (2,3):1.8  (4,8):1.8  (5,6):1.8  (3,8):2.0  (6,8):2.0`,
    contextNote:
      'Construis l’Arbre Couvrant Minimum des 8 villages en filtrant exactement les arêtes créant un cycle !',
    steps: [
      {
        currentState: 'Kruskal accepte les 5 premières arêtes (aucun cycle) : (7,8)=1.0, (6,7)=1.2, (1,5)=1.4, (4,5)=1.4, (5,8)=1.6.',
        prompt: 'À ce stade (poids = 6,6), quelles sont les composantes connexes ?',
        correctChoice: '{1, 4, 5, 6, 7, 8} (un seul arbre de 6 sommets), {2} et {3}',
        choices: [
          '{1, 4, 5, 6, 7, 8} (un seul arbre de 6 sommets), {2} et {3}',
          '{1, 4, 5}, {6, 7, 8}, {2} et {3}',
          'Tous les 8 villages sont déjà reliés',
          '{1, 2, 3, 4, 5} et {6, 7, 8}',
        ],
        badge: '5 arêtes = 6 sommets',
        explanation:
          'L’arête `(5,8)=1.6` a fusionné `{1, 4, 5}` et `{6, 7, 8}` en une unique composante de 6 sommets ! Il ne reste à connecter que `{2}` et `{3}`.',
      },
      {
        currentState: 'On examine maintenant les 4 arêtes de poids 1,8 : (1,4), (2,3), (4,8), (5,6).',
        prompt: 'Laquelle (ou lesquelles) est ACCEPTÉE sans créer de cycle ?',
        correctChoice: 'Uniquement (2, 3) = 1.8 ! Les trois autres relient deux sommets déjà dans {1,4,5,6,7,8}',
        choices: [
          'Uniquement (2, 3) = 1.8 ! Les trois autres relient deux sommets déjà dans {1,4,5,6,7,8}',
          '(1, 4) et (2, 3)',
          'Toutes les 4',
          'Aucune : elles forment toutes un cycle',
        ],
        badge: 'Élimination des cycles',
        explanation:
          '`(1,4)`, `(4,8)` et `(5,6)` sont internes à `{1,4,5,6,7,8}` ⇒ cycles ! Seule `(2,3)=1.8` fusionne `{2}` et `{3}` en `{2, 3}`.',
      },
      {
        currentState: 'Il reste 2 composantes : {1,4,5,6,7,8} et {2,3}. Arêtes suivantes : (3,8)=2.0 et (6,8)=2.0.',
        prompt: 'Quelle 7e et dernière arête conclut l’ACM, et quel est le poids total ?',
        correctChoice: '(3, 8) = 2.0 (car (6,8) est un cycle) ⇒ poids total = 6,6 + 1,8 + 2,0 = 10,4',
        choices: [
          '(3, 8) = 2.0 (car (6,8) est un cycle) ⇒ poids total = 6,6 + 1,8 + 2,0 = 10,4',
          '(6, 8) = 2.0 ⇒ poids total = 10,4',
          '(2, 8) = 2.2 ⇒ poids total = 10,6',
          '(2, 5) = 2.4 ⇒ poids total = 10,8',
        ],
        badge: 'ACM = 10,4',
        explanation:
          '`(3,8)=2.0` connecte `{2,3}` à `{1,4,5,6,7,8}` ⇒ 7 arêtes, 8 sommets, poids total minimal = 10,4 ! (Prim depuis 1 trouve exactement le même arbre !)',
      },
    ],
    finalSummary:
      'ACM unique de poids 10,4 : (7,8), (6,7), (1,5), (4,5), (5,8), (2,3), (3,8). Identique par Kruskal et par Prim !',
  },
  {
    id: 'asw-huffman',
    moduleId: 'a5',
    kindLabel: 'Feuille 8 · Ex 2 (Huffman Canonique)',
    title: 'Reconstruire et décoder un Huffman Canonique',
    difficulty: 'examen',
    problemCode: `Notes (probabilités) : C:0.55, B:0.20, A:0.10, E:0.07, D:0.06, F:0.02
Infos transmises : min = 1, max = 5, distribution = 1, 1, 1, 1, 2
Texte encodé : S = 1110111111100`,
    contextNote:
      'Reconstruis les codes canoniques uniquement à partir de la distribution des longueurs, puis décode S !',
    steps: [
      {
        currentState: 'Distribution des longueurs : long 1 → 1 lettre, long 2 → 1, long 3 → 1, long 4 → 1, long 5 → 2.',
        prompt: 'En associant les longueurs croissantes aux fréquences décroissantes (C, B, A, E, D, F), quelles sont les longueurs de chaque note ?',
        correctChoice: 'C:1, B:2, A:3, E:4, D:5, F:5',
        choices: [
          'C:1, B:2, A:3, E:4, D:5, F:5',
          'A:1, B:2, C:3, D:4, E:5, F:5',
          'C:1, B:1, A:2, E:3, D:4, F:5',
          'C:2, B:2, A:3, E:3, D:4, F:4',
        ],
        badge: 'Affectation longueurs',
        explanation:
          'Les lettres les plus fréquentes reçoivent toujours les codes les plus courts : C(0.55)→1, B(0.20)→2, A(0.10)→3, E(0.07)→4, D(0.06) et F(0.02)→5.',
      },
      {
        currentState: 'Règle canonique : 1er code = 0 ; à même longueur on ajoute +1 ; quand longueur augmente de Δ, on fait (code + 1) << Δ.',
        prompt: 'Quels sont les 6 codes binaires canoniques de C, B, A, E, D, F ?',
        correctChoice: 'C=0, B=10, A=110, E=1110, D=11110, F=11111',
        choices: [
          'C=0, B=10, A=110, E=1110, D=11110, F=11111',
          'C=1, B=01, A=001, E=0001, D=00001, F=00000',
          'C=0, B=01, A=011, E=0111, D=01111, F=11111',
          'C=0, B=10, A=110, E=1110, D=11111, F=11110',
        ],
        badge: 'Codes canoniques',
        explanation:
          'C(1): `0` → (0+1)<<1 = `10` B(2) → (10+1)<<1 = `110` A(3) → `1110` E(4) → `11110` D(5) → +1 = `11111` F(5) !',
      },
      {
        currentState: 'Flux binaire à décoder : S = 1110111111100',
        prompt: 'Quel est le texte décodé en consommant les préfixes valides de gauche à droite ?',
        correctChoice: '1110 (E) | 11111 (F) | 110 (A) | 0 (C) ⇒ "EFAC"',
        choices: [
          '1110 (E) | 11111 (F) | 110 (A) | 0 (C) ⇒ "EFAC"',
          '1110 (E) | 11110 (D) | 110 (A) | 0 (C) ⇒ "EDAC"',
          '111 (A) | 0 (C) | 11111 (F) | 110 (A) | 0 (C) ⇒ "ACFAC"',
          'Impossible à décoder sans l’arbre complet',
        ],
        badge: 'Décodage = EFAC',
        explanation:
          'Chaque mot de code est reconnu de façon unique dès qu’on lit un `0` (ou cinq `1` pour F) ⇒ `EFAC` !',
      },
    ],
    finalSummary:
      'Le codage canonique est entièrement reconstruit depuis `min, max, distribution` et décode `1110111111100` en `EFAC` sans jamais transmettre d’arbre !',
  },
  {
    id: 'asw-plssc',
    moduleId: 'a6',
    kindLabel: 'Feuille 9 · Prog. Dynamique',
    title: 'Calculer la PLSSC & passer de 2^n à O(n²)',
    difficulty: 'moyen',
    problemCode: `S = [3, 8, 12, 1, 3, 9, 13, 14, 15, 16]   (indices 1..10)
L[i] = longueur de la PLSSC de S débutant à l'indice i`,
    contextNote:
      'Remplis le tableau L[i] de droite à gauche et vérifie la transition vers la mémoïsation en O(n²).',
    steps: [
      {
        currentState: 'Indices 7..10 : S[7..10] = [13, 14, 15, 16] ⇒ L[10]=1, L[9]=2, L[8]=3, L[7]=4.',
        prompt: 'En remontant aux indices 6 (S[6]=9), 5 (S[5]=3) et 4 (S[4]=1), que valent L[6], L[5], L[4] ?',
        correctChoice: 'L[6] = 5, L[5] = 6, L[4] = 7 (chaîne 1 < 3 < 9 < 13 < 14 < 15 < 16)',
        choices: [
          'L[6] = 5, L[5] = 6, L[4] = 7 (chaîne 1 < 3 < 9 < 13 < 14 < 15 < 16)',
          'L[6] = 4, L[5] = 5, L[4] = 6',
          'L[6] = 5, L[5] = 5, L[4] = 5',
          'L[6] = 1, L[5] = 2, L[4] = 3',
        ],
        badge: 'L[6..4]',
        explanation:
          '9 < 13 ⇒ L[6]=1+4=5 ; 3 < 9 ⇒ L[5]=1+5=6 ; 1 < 3 ⇒ L[4]=1+6=7 !',
      },
      {
        currentState: 'Indices 3 (S[3]=12), 2 (S[2]=8), 1 (S[1]=3).',
        prompt: 'Que valent L[3], L[2] et L[1] ?',
        correctChoice: 'L[3] = 5 (12→13), L[2] = 6 (8→9 ou 8→12), L[1] = 7 (3→8)',
        choices: [
          'L[3] = 5 (12→13), L[2] = 6 (8→9 ou 8→12), L[1] = 7 (3→8)',
          'L[3] = 8, L[2] = 9, L[1] = 10',
          'L[3] = 6, L[2] = 7, L[1] = 8',
          'L[3] = 5, L[2] = 5, L[1] = 6',
        ],
        badge: 'L[3..1] & max = 7',
        explanation:
          'Pour i=3 (12), les j>3 avec S[j]>12 commencent à j=7 (13, L[7]=4) ⇒ L[3]=5. Pour i=2 (8), max(L[3]=5, L[6]=5)=5 ⇒ L[2]=6. Pour i=1 (3), max sur {8,12,9,13..16} est L[2]=6 ⇒ L[1]=7 !',
      },
      {
        currentState: 'Mémoïsation (`PLSSCAvecMemoire(i)` qui ne retourne rien, tableau global `L[1..n]` initialisé à 0).',
        prompt: 'Avant d’appeler récursivement sur un indice `j > i` tel que `S[j] > S[i]`, quel test garantit la complexité O(n²) ?',
        correctChoice: 'Si L[j] = 0 alors PLSSCAvecMemoire(j) ; puis utiliser L[j] directement !',
        choices: [
          'Si L[j] = 0 alors PLSSCAvecMemoire(j) ; puis utiliser L[j] directement !',
          'Appeler toujours PLSSCAvecMemoire(j) sans condition',
          'Si L[j] > 0 alors rappeler PLSSCAvecMemoire(j)',
          'Trier le tableau S au préalable',
        ],
        badge: 'Mémoïsation O(n²)',
        explanation:
          'En ne lançant l’appel récursif que si `L[j] = 0`, chaque indice `j` n’est calculé qu’une seule fois ⇒ O(n²) au lieu de Θ(2^n) !',
      },
    ],
    finalSummary:
      'Tableau complet L = [7, 6, 5, 7, 6, 5, 4, 3, 2, 1], PLSSC = 7, et complexité réduite de Θ(2^n) à O(n²) par mémoïsation !',
  },
];
