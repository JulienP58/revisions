import { Asd3Flashcard } from '../../types';

export const ASD3_FLASHCARDS: Asd3Flashcard[] = [
  // ==================== A1 : Complexité, Tri & Arbres (10) ====================
  {
    id: 'asfc01',
    moduleId: 'a1',
    tag: 'Structures',
    question: 'Quelles sont les complexités au pire cas d’un tableau trié pour : Tester vide, Ajouter/Enlever, Chercher, Min/Max ?',
    answer:
      'Tester vide : O(1) (taille = 0). Ajouter/Enlever : O(n) (décalages pour maintenir l’ordre). Chercher : O(log n) (dichotomie). Min/Max : O(1) (T[1] et T[n]).',
  },
  {
    id: 'asfc02',
    moduleId: 'a1',
    tag: 'Hachage',
    question: 'Pour une table de hachage de taille B, quelle est la complexité de Tester vide, Ajouter/Chercher (en moyenne) et Min/Max ?',
    answer:
      'Tester vide : O(B) (parcourir les B alvéoles si on ne maintient pas un compteur). Ajouter/Chercher : O(1) EN MOYENNE. Min/Max : O(n) (aucun ordre sur les clés !).',
  },
  {
    id: 'asfc03',
    moduleId: 'a1',
    tag: 'Tri dénombrement',
    question: 'Quelle est la borne inférieure théorique de tout tri par comparaison, et pourquoi le tri par dénombrement (Algo 3) peut-il faire mieux ?',
    answer:
      'Borne inférieure du tri par comparaison : Ω(n log₂ n). Le tri par dénombrement (Algo 3) s’exécute en Θ(n + max) et bat Ω(n log n) quand max = O(n), car ce n’est PAS un tri par comparaison : il utilise l’indexation directe sur des entiers bornés [1..max] !',
    answerLatex: '\\Omega(n \\log_2 n) \\quad \\text{vs} \\quad \\Theta(n + \\max)',
  },
  {
    id: 'asfc04',
    moduleId: 'a1',
    tag: 'Tri dénombrement',
    question: 'Comparer les complexités en temps et espace des 3 algorithmes de tri par dénombrement de la Feuille 1 Ex 2.',
    answer:
      'Algo 1 (comptage valeur par valeur) : temps Θ(n · max), espace Θ(max). Algo 2 (récursif avec tableau A) : pire cas Θ(n · max) en temps, espace Θ(n + max). Algo 3 (1 seul parcours) : temps Θ(n + max), espace Θ(max) — optimal !',
  },
  {
    id: 'asfc05',
    moduleId: 'a1',
    tag: 'Dichotomie',
    question: 'Quelle récurrence majore le nombre de comparaisons C(n) de la recherche dichotomique, et quelle est sa solution ?',
    answer:
      'C(n) ≤ C(⌊n/2⌋) + 1 (ou +2 selon le comptage de = et <), avec C(1) = 1. En résolvant pour n = 2^k, C(n) ≤ ⌊log₂ n⌋ + 1 = O(log n).',
    answerLatex: 'C(n) \\le C\\!\\left(\\lfloor n/2 \\rfloor\\right) + 1 \\implies C(n) \\le \\lfloor \\log_2 n \\rfloor + 1 = O(\\log n)',
  },
  {
    id: 'asfc06',
    moduleId: 'a1',
    tag: 'Parcours Arbres',
    question: 'Quels sont les ordres de visite des 3 parcours en profondeur d’un arbre binaire (préfixe, symétrique, suffixe) ?',
    answer:
      'Préfixe : Racine, Gauche, Droite. Symétrique (infixe) : Gauche, Racine, Droite. Suffixe (postfixe) : Gauche, Droite, Racine. Tous s’exécutent en Θ(n) si le traitement par nœud est en O(1).',
  },
  {
    id: 'asfc07',
    moduleId: 'a1',
    tag: 'Complexité parcours',
    question: 'Si dans un parcours préfixe d’un arbre à n nœuds on exécute à chaque nœud une boucle qui compte jusqu’à 64, puis jusqu’à n, quelles sont les complexités ?',
    answer:
      'Compter jusqu’à 64 coûte O(1) par nœud ⇒ Θ(n) au total. Compter jusqu’à n coûte Θ(n) à chacun des n nœuds ⇒ Θ(n²) au total !',
  },
  {
    id: 'asfc08',
    moduleId: 'a1',
    tag: 'Convention hauteur',
    question: 'Quelle est la convention de hauteur d’un arbre utilisée en ASD 3 (Feuilles 2, 4, 10) ?',
    answer:
      'La hauteur d’une feuille (arbre réduit à 1 nœud) est 0, et par convention la hauteur d’un arbre VIDE est −1 ! Ainsi h(A) = 1 + max(h(G), h(D)) fonctionne uniformément partout.',
  },
  {
    id: 'asfc09',
    moduleId: 'a1',
    tag: 'Parcours post-ordre',
    question: 'Pourquoi calcule-t-on les hauteurs de tous les sous-arbres et des propriétés comme Sympa en parcours SUFFIXE (post-ordre) ?',
    answer:
      'Parce que la hauteur (ou propriété) d’un nœud dépend de celles de ses fils gauche et droit ! En post-ordre, on calcule G et D d’abord puis on remonte le résultat en O(1) par nœud ⇒ Θ(n) en un seul parcours (au lieu de O(n²) en recalculant les hauteurs depuis la racine).',
  },
  {
    id: 'asfc10',
    moduleId: 'a1',
    tag: 'Parcours itératif',
    question: 'Dans la version itérative du parcours préfixe d’un arbre d’arité quelconque avec une pile, dans quel ordre doit-on empiler les fils d’un nœud u ?',
    answer:
      'De DROITE à GAUCHE (ordre inverse : du dernier fils au premier fils) ! Comme la pile est LIFO, le premier fils (le plus à gauche) se retrouve au sommet et sera dépilé en premier.',
  },

  // ==================== A2 : ABR & Propriétés en 1 parcours (10) ====================
  {
    id: 'asfc11',
    moduleId: 'a2',
    tag: 'Définition ABR',
    question: 'Quelle est la définition précise d’un ABR dans le cours ASD 3 (Feuille 3 Ex 2) concernant les égalités ?',
    answer:
      'Pour tout nœud B : toute valeur du sous-arbre gauche est ≤ B.val (soit B.val ≥ max(SAG)), et toute valeur du sous-arbre droit est STRICTEMENT > B.val (soit B.val < min(SAD)).',
  },
  {
    id: 'asfc12',
    moduleId: 'a2',
    tag: 'Piège ABR (F3 Ex 1)',
    question: 'Donner un arbre dont le parcours symétrique est croissant, mais qui N’EST PAS un ABR.',
    answer:
      'Une racine 5 avec un fils droit égal à 5 (et aucun fils gauche) ! Son parcours symétrique donne (5, 5) (croissant au sens large), mais il viole la règle stricte 5 < min(SAD) = 5 !',
  },
  {
    id: 'asfc13',
    moduleId: 'a2',
    tag: 'Suppression ABR',
    question: 'Comment supprimer un nœud u possédant DEUX fils dans un ABR / AVL (règle obligatoire F10 Ex 5) ?',
    answer:
      'On remplace u.val par le MAXIMUM de son sous-arbre gauche (nœud le plus à droite dans u.gauche), puis on supprime ce nœud maximum (qui a au plus un fils gauche, donc suppression directe !).',
  },
  {
    id: 'asfc14',
    moduleId: 'a2',
    tag: 'Test ABR',
    question: 'Pourquoi tester uniquement `B.gauche.val <= B.val < B.droit.val` à chaque nœud est-il FAUX pour vérifier un ABR ?',
    answer:
      'Contre-exemple : racine 10, fils gauche 5, fils droit de 5 égal à 12 ! Localement 5 < 12 est vrai, mais 12 est dans le SAG de 10 (12 > 10) ! Il faut comparer à max(SAG) et min(SAD) (ou descendre un intervalle [min, max[) en Θ(n).',
  },
  {
    id: 'asfc15',
    moduleId: 'a2',
    tag: 'Coupure ABR (F4+)',
    question: 'Comment fonctionne `Coupure(A, X)` en O(h) pour séparer un ABR en G (≤ X) et D (> X) ?',
    answer:
      'Si A.val ≤ X : A et tout son SAG vont dans G, on coupe récursivement A.droit en (G1, D1), on rattache A.droit ← G1 et on renvoie (A, D1). Symétrique si A.val > X ! Ne descend qu’une seule branche ⇒ O(h).',
  },
  {
    id: 'asfc16',
    moduleId: 'a2',
    tag: 'Arbre plein (F4+)',
    question: 'Comment tester en UN seul parcours Θ(n) si un arbre binaire est plein (tous les niveaux complètement remplis) ?',
    answer:
      'Remonter `(estPlein, h)` : pour VIDE → `(Vrai, -1)`. Pour un nœud A : `estPlein = pG et pD et (hG = hD)` et `h = 1 + max(hG, hD)`. Si tous les sous-arbres sont pleins et de même hauteur à chaque nœud, tous les niveaux sont remplis !',
  },
  {
    id: 'asfc17',
    moduleId: 'a2',
    tag: 'Reconstruction (F4+)',
    question: 'Les parcours préfixe et symétrique de {1..n} (éléments distincts) identifient-ils toujours de manière UNIQUE un arbre binaire ?',
    answer:
      'OUI ! Le 1er élément du préfixe est toujours la racine r. Comme tous les éléments sont distincts, la position unique de r dans le symétrique partitionne exactement les éléments du SAG (à gauche) et du SAD (à droite), et on recommence récursivement.',
  },
  {
    id: 'asfc18',
    moduleId: 'a2',
    tag: 'Successeur ABR (F10)',
    question: 'Comment trouver le successeur de x dans un ABR sans tableau ni pointeur vers le père, en O(h) ?',
    answer:
      'En descendant vers x, mémoriser `cand` = le dernier ancêtre où l’on est parti à GAUCHE (`x < cur.val`). Une fois à x : si x.droit ≠ VIDE, le successeur est le minimum de x.droit ; sinon c’est `cand` (si `cand = VIDE`, x est le max de l’ABR).',
  },
  {
    id: 'asfc19',
    moduleId: 'a2',
    tag: 'Non-discriminatoire (F10)',
    question: 'Comment tester en Θ(n) si un arbre rouge/vert est non-discriminatoire (∀B, |r(B) − v(B)| ≤ 1) ?',
    answer:
      'En un seul parcours suffixe remontant `(ok, diff)` où `diff = r(B) − v(B) = diffG + diffD + (+1 si rouge, −1 si vert)` et `ok = okG et okD et (|diff| ≤ 1)`. Temps Θ(n), O(1) par nœud !',
  },
  {
    id: 'asfc20',
    moduleId: 'a2',
    tag: 'R-quadtree (F10 Ex 3)',
    question: 'Pour une image 2^k × 2^k représentée par un R-quadtree, quelle est la hauteur max et combien de pixels blancs couvre une feuille blanche au niveau h ?',
    answer:
      'Hauteur maximale = k (racine au niveau 0). Un sommet au niveau h couvre un carré de côté 2^(k−h) × 2^(k−h), soit exactement 2^(2(k−h)) = 4^(k−h) pixels !',
    answerLatex: 'h_{\\max} = k, \\qquad \\text{pixels}(w) = 2^{k-h} \\times 2^{k-h} = 4^{k-h}',
  },

  // ==================== A3 : Arbres AVL & Rotations (10) ====================
  {
    id: 'asfc21',
    moduleId: 'a3',
    tag: 'Définition AVL',
    question: 'Quelles sont les DEUX conditions obligatoires pour qu’un arbre binaire soit un AVL ?',
    answer:
      '1) C’est un ABR (ordre global ≤ à gauche, > à droite). 2) En tout nœud X, la balance bal(X) = h(D(X)) − h(G(X)) appartient à {−1, 0, +1}. (Piège d’examen : ne jamais oublier la condition ABR !)',
  },
  {
    id: 'asfc22',
    moduleId: 'a3',
    tag: 'Tableau des 4 rotations',
    question: 'Avec bal(X) = h(D) − h(G), quelle rotation appliquer selon (bal(A), bal(fils)) en cas de déséquilibre ±2 ?',
    answer:
      'bal(A) = +2 et bal(A.droit) ∈ {0, +1} → ROTG(A). bal(A) = +2 et bal(A.droit) = −1 → DROTG(A) (= ROTD(A.droit) puis ROTG(A)). bal(A) = −2 et bal(A.gauche) ∈ {0, −1} → ROTD(A). bal(A) = −2 et bal(A.gauche) = +1 → DROTD(A) (= ROTG(A.gauche) puis ROTD(A)).',
  },
  {
    id: 'asfc23',
    moduleId: 'a3',
    tag: 'DROTG en O(1)',
    question: 'Dans `DROTG(A)` (avec B = A.droit et C = B.gauche), dans quel ORDRE doit-on mettre à jour les hauteurs de A, B et C ?',
    answer:
      'D’abord les deux nouveaux fils A et B (car C devient la nouvelle racine avec fils gauche A et fils droit B), puis ENSUITE C ! `A.h ← 1+max(...)`, `B.h ← 1+max(...)`, puis `C.h ← 1+max(A.h, B.h)` — le tout en O(1) !',
  },
  {
    id: 'asfc24',
    moduleId: 'a3',
    tag: 'Insertion vs Suppression AVL',
    question: 'Combien de rotations au maximum déclenche une insertion dans un AVL ? Et une suppression ?',
    answer:
      'Insertion : AU PLUS 1 rotation (simple ou double) — dès qu’une rotation rééquilibre un nœud, la hauteur du sous-arbre retrouve sa valeur d’avant insertion ! Suppression : jusqu’à O(log n) rotations (la baisse de hauteur peut se propager jusqu’à la racine !).',
  },
  {
    id: 'asfc25',
    moduleId: 'a3',
    tag: 'ROTGbruteforce vs ROTGhaut',
    question: 'Quel est l’impact sur la complexité d’un ajout AVL si ROTG recalcule les hauteurs naïvement (`Hauteur`) vs si chaque nœud stocke `X.hauteur` ?',
    answer:
      'Avec `Hauteur` (O(n)) : ROTG passe à O(n) et l’ajout AVL dégrade de O(log n) à O(n) ! Avec `X.hauteur` stockée et maintenue : ROTG reste en O(1) et l’ajout reste en O(log n) !',
  },
  {
    id: 'asfc26',
    moduleId: 'a3',
    tag: 'AVL depuis tableau trié',
    question: 'Comment construire un AVL à partir d’un tableau trié S[1..n] sans insertion ni rotation, et en quelle complexité ?',
    answer:
      'Diviser pour régner : choisir le milieu m = ⌊(g+d)/2⌋ comme racine, construire récursivement le SAG sur S[g..m−1] et le SAD sur S[m+1..d]. Complexité optimale Θ(n) (chaque case crée un nœud en O(1)) !',
  },
  {
    id: 'asfc27',
    moduleId: 'a3',
    tag: 'Preuve h < 2 log₂ n',
    question: 'Comment justifier la récurrence S(h) = S(h−1) + S(h−2) + 1 pour le nombre minimal de sommets d’un AVL de hauteur h ?',
    answer:
      'Pour minimiser le nombre de nœuds d’un AVL de hauteur h, la racine (1 nœud) doit avoir un sous-arbre de hauteur h−1 (pour atteindre la hauteur h) et l’autre de hauteur minimale autorisée par |bal| ≤ 1, soit h−2, tous deux minimaux ⇒ S(h) = S(h−1) + S(h−2) + 1.',
    answerLatex: 'S(h) = S(h-1) + S(h-2) + 1 > 2 S(h-2) > 2^{h/2} \\implies h < 2 \\log_2 n',
  },
  {
    id: 'asfc28',
    moduleId: 'a3',
    tag: 'Borne exacte AVL',
    question: 'Quelle est la borne fine connue sur la hauteur d’un AVL à n sommets, et d’où vient le facteur ≈ 1,44 ?',
    answer:
      'h < 1,44 log₂(n + 2) − 0,328 (soit environ 1,45 log₂ n). Cela vient de la croissance des nombres de Fibonacci en φ^h où φ = (1+√5)/2 ≈ 1,618 et 1/log₂(φ) ≈ 1,4404 !',
  },
  {
    id: 'asfc29',
    moduleId: 'a3',
    tag: 'Test AVL en 1 passe',
    question: 'Que doit remonter un algorithme testant en UN SEUL parcours Θ(n) si un arbre binaire est un AVL ?',
    answer:
      'Le quadruplet `(estAVL, h, min, max)` (ou `(estAVL, h)` en passant les bornes `[minAutorise, maxAutorise[` en descendant) : il vérifie simultanément l’ordre ABR global et `|hD − hG| ≤ 1` à chaque nœud !',
  },
  {
    id: 'asfc30',
    moduleId: 'a3',
    tag: 'Remplacement par max SAG',
    question: 'Lors d’une suppression dans un AVL, que se passe-t-il si la balance du fils vaut 0 lors d’un déséquilibre ±2 (ex. bal(A) = +2, bal(A.droit) = 0) ?',
    answer:
      'On effectue une ROTATION SIMPLE (ROTG si +2/0, ROTD si −2/0) ! C’est un cas qui n’arrive JAMAIS à l’insertion, mais qui arrive à la suppression — et dans ce cas la hauteur du sous-arbre NE diminue PAS, donc la remontée s’arrête !',
  },

  // ==================== A4 : Graphes, DAG & Havel-Hakimi (8) ====================
  {
    id: 'asfc31',
    moduleId: 'a4',
    tag: 'Degré entrant d⁻(v)',
    question: 'Quelle est la complexité du calcul du degré entrant d⁻(v) en matrice d’adjacence vs en listes d’adjacence ?',
    answer:
      'Matrice d’adjacence : Θ(n) (parcourir la colonne v). Listes d’adjacence : Θ(n + m) (parcourir toutes les listes de tous les sommets pour compter les apparitions de v). La matrice gagne sur d⁻(v) dès que m ≫ n !',
  },
  {
    id: 'asfc32',
    moduleId: 'a4',
    tag: 'Plus court chemin non pondéré',
    question: 'Quel algorithme trouve le plus court chemin (en nombre d’arcs) de x à y dans un graphe non pondéré (ou DAG), et quelle est sa complexité ?',
    answer:
      'Le Parcours en Largeur (BFS) à l’aide d’une FILE (FIFO) ! Complexité : Θ(n + m) en listes d’adjacence, Θ(n²) en matrice d’adjacence.',
  },
  {
    id: 'asfc33',
    moduleId: 'a4',
    tag: 'DAG : s.noir vs s.VoitRouge',
    question: 'Quelle différence cruciale y a-t-il entre `s.noir` (F6 Ex 2 : chemin vers un noir) et `s.VoitRouge` (F10 Ex 1 : sommet rouge AUTRE que s lui-même) ?',
    answer:
      'Dans `s.noir`, on inclut `s` : `s.noir = (s est noir) ∨ ∃v∈succ(s), v.noir`. Dans `s.VoitRouge` (autre que `s`), on NE met PAS `s.couleur = rouge` dans `s.VoitRouge`, mais chaque père regarde `v.couleur = rouge ∨ v.VoitRouge` !',
  },
  {
    id: 'asfc34',
    moduleId: 'a4',
    tag: 'Pourquoi un DAG ?',
    question: 'Pourquoi le calcul en un unique DFS de `s.noir` ou `s.VoitRouge` fonctionne-t-il grâce à l’hypothèse « graphe sans circuits (DAG) » ?',
    answer:
      'Sans circuit, lorsque DFS rencontre un sommet v déjà visité, l’appel DFS(v) est DÉJÀ TERMINÉ (aucun arc de retour vers un ancêtre en cours de traitement !), donc `v.VoitRouge` est déjà définitivement calculé et réutilisable en O(1) !',
  },
  {
    id: 'asfc35',
    moduleId: 'a4',
    tag: 'Lemme des poignées de main',
    question: 'Quelle condition nécessaire immédiate une suite de degrés (d₁, ..., dₙ) doit-elle vérifier pour être graphique ?',
    answer:
      '1) La somme des degrés ∑ dᵢ = 2m doit être PAIRE ! (Ex. `5,3,2,1,1,1` a somme 13 impaire → impossible). 2) Chaque degré doit vérifier 0 ≤ dᵢ ≤ n − 1.',
  },
  {
    id: 'asfc36',
    moduleId: 'a4',
    tag: 'Algorithme Havel-Hakimi',
    question: 'Décrire une étape de l’algorithme glouton de Havel-Hakimi pour tester si une suite décroissante est graphique.',
    answer:
      'Retirer le plus grand degré d₁ (en tête). Si d₁ = 0 ⇒ VRAI (suite nulle). Si d₁ > nombre d’éléments restants ⇒ FAUX. Sinon soustraire 1 aux d₁ éléments suivants : si l’un devient négatif ⇒ FAUX ; sinon retrier en ordre décroissant et recommencer !',
  },
  {
    id: 'asfc37',
    moduleId: 'a4',
    tag: 'DFS vs BFS',
    question: 'Quelle structure de données sous-tend le DFS vs le BFS, et lequel garantit le plus court chemin en nombre d’arcs ?',
    answer:
      'DFS utilise une PILE (ou la pile d’appels récursive). BFS utilise une FILE (FIFO) et garantit le plus court chemin en nombre d’arcs car il explore les sommets par distance croissante depuis la source.',
  },
  {
    id: 'asfc38',
    moduleId: 'a4',
    tag: 'Complexité BFS/DFS',
    question: 'Comparer la complexité de BFS et DFS en listes d’adjacence vs en matrice d’adjacence.',
    answer:
      'En listes d’adjacence : Θ(n + m) (optimal pour graphes creux). En matrice d’adjacence : Θ(n²) (on parcourt toute la ligne de taille n pour chaque sommet).',
  },

  // ==================== A5 : Gloutons, ACM & Huffman (11) ====================
  {
    id: 'asfc39',
    moduleId: 'a5',
    tag: 'Schéma glouton',
    question: 'Quelles sont les 3 étapes d’un algorithme glouton standard ?',
    answer:
      '1) Trier les candidats selon un critère heuristique (ex. fin croissante, poids croissant). 2) Initialiser la solution S ← ∅. 3) Parcourir chaque candidat c dans l’ordre : si S ∪ {c} reste RÉALISABLE (sans conflit / sans cycle), alors S ← S ∪ {c}.',
  },
  {
    id: 'asfc40',
    moduleId: 'a5',
    tag: 'Sélection d’activités (F7 Ex 1)',
    question: 'Pour maximiser le nombre de clients louant une voiture, faut-il trier par date de début d[j] ou date de fin f[j] croissante ?',
    answer:
      'Par date de FIN f[j] croissante ! Trier par début croissant échoue (contre-exemple : [5h, 23h], [6h, 8h], [9h, 11h] → donne 1 au lieu de 2). Le tri par fin croissante libère la voiture le plus tôt possible ⇒ toujours optimal en O(n log n) !',
  },
  {
    id: 'asfc41',
    moduleId: 'a5',
    tag: 'Test O(1) intervalles',
    question: 'Dans le glouton des intervalles triés par fin croissante, comment tester en O(1) si la demande j est compatible ?',
    answer:
      'Il suffit de retenir `derniereFin` (date de fin de la DERNIÈRE demande acceptée) et de tester `d[j] >= derniereFin` en O(1) ! Pas besoin de vérifier toutes les demandes précédentes (ce qui coûterait O(n²)).',
  },
  {
    id: 'asfc42',
    moduleId: 'a5',
    tag: 'Kruskal vs Prim (ACM)',
    question: 'Comment fonctionnent Kruskal et Prim pour construire un Arbre Couvrant de Poids Minimum (ACM) sur n sommets ?',
    answer:
      'Kruskal : trier toutes les arêtes par poids croissant et ajouter toute arête ne créant PAS de cycle (Union-Find) jusqu’à n−1 arêtes — O(m log n). Prim : partir d’un sommet s et ajouter à chaque étape l’arête de poids minimum reliant l’arbre courant à un sommet extérieur — O(m log n) avec tas (ou O(n²) en matrice).',
  },
  {
    id: 'asfc43',
    moduleId: 'a5',
    tag: 'Stations-service (F7 Ex 3)',
    question: 'Quelle est la stratégie gloutonne optimale pour minimiser le nombre d’arrêts aux stations-service avec autonomie n ?',
    answer:
      'Aller le plus loin possible sans tomber en panne : à la station i, ne faire le plein QUE si le carburant restant est strictement inférieur à la distance jusqu’à la station suivante (ou destination). Temps linéaire Θ(k) !',
  },
  {
    id: 'asfc44',
    moduleId: 'a5',
    tag: 'Principe de Huffman',
    question: 'Comment l’algorithme de Huffman construit-il un code préfixe binaire optimal ?',
    answer:
      'Glouton bottom-up : placer les caractères avec leurs fréquences dans une file de priorité min ; répéter n−1 fois : extraire les DEUX arbres de fréquences minimales, les fusionner sous un père de poids égal à leur somme, et réinsérer. Complexité O(n log n).',
  },
  {
    id: 'asfc45',
    moduleId: 'a5',
    tag: 'Code préfixe',
    question: 'Qu’est-ce qu’un code préfixe (propriété d’un arbre de Huffman) et pourquoi est-il décodable sans ambiguïté ?',
    answer:
      'Aucun mot de code n’est le préfixe d’un autre (les caractères sont uniquement aux FEUILLES de l’arbre). On décode un flux binaire bit par bit en descendant depuis la racine : dès qu’on atteint une feuille, on émet le caractère et on revient à la racine !',
  },
  {
    id: 'asfc46',
    moduleId: 'a5',
    tag: 'Huffman & Fibonacci (F8 Ex 1)',
    question: 'Quelle est la forme de l’arbre de Huffman lorsque les fréquences sont les n premiers nombres de Fibonacci F(1), ..., F(n) ?',
    answer:
      'Un PEIGNE totalement déséquilibré de hauteur n − 1 ! Car F(1)+...+F(k) = F(k+2) − 1 < F(k+2), donc la somme cumulée reste toujours strictement inférieure au nombre de Fibonacci suivant de rang k+2.',
    answerLatex: '\\sum_{i=1}^{k} F(i) = F(k+2) - 1 < F(k+2)',
  },
  {
    id: 'asfc47',
    moduleId: 'a5',
    tag: 'Huffman canonique (F8 Ex 2)',
    question: 'Qu’est-ce qu’un code de Huffman canonique et quel est son immense avantage pratique ?',
    answer:
      'Un code de Huffman de mêmes longueurs par symbole mais réordonné canoniquement : à longueur croissante, codes attribués en ordre binaire croissant (en incrémentant puis décalant à gauche quand la longueur augmente). Avantage : il suffit de transmettre la distribution des longueurs (min, max, nb par longueur) au lieu de tout l’arbre !',
  },
  {
    id: 'asfc48',
    moduleId: 'a5',
    tag: 'Huffman blocs premiers (F8 Ex 3)',
    question: 'Sur le mot binaire des nombres premiers < 100 découpé en 50 blocs de taille 2, quelles sont les occurrences de 00, 01, 10, 11 ?',
    answer:
      '11 : 0 fois (un seul premier pair, 2, et 1 n’est pas premier). 01 : 1 fois (le bloc u₁u₂ pour le seul premier pair 2). 10 : 24 fois (les 24 premiers impairs). 00 : 25 fois. Taille compressée Huffman = 25×1 + 24×2 + 1×2 = 75 bits !',
  },
  {
    id: 'asfc49',
    moduleId: 'a5',
    tag: 'Gain Huffman',
    question: 'Comment calcule-t-on le nombre de bits d’un codage à longueur fixe pour k symboles et un texte de N caractères ?',
    answer:
      'Chaque symbole nécessite ⌈log₂ k⌉ bits, soit N · ⌈log₂ k⌉ bits au total. Ex. F8 Ex 1 : k = 8 symboles ⇒ 3 bits/lettre ; N = 54 lettres ⇒ 162 bits (contre 132 bits par Huffman, gain = 30 bits).',
  },

  // ==================== A6 : Programmation Dynamique (PLSSC) (5) ====================
  {
    id: 'asfc50',
    moduleId: 'a6',
    tag: 'Récurrence PLSSC',
    question: 'Quelle est la relation de récurrence de L[i], longueur de la plus longue sous-séquence croissante débutant à l’indice i dans S[1..n] ?',
    answer:
      'L[i] = 1 + max({0} ∪ { L[j] | i < j ≤ n et S[j] > S[i] }). La longueur globale de la PLSSC est max_{1 ≤ i ≤ n} L[i].',
    answerLatex: 'L[i] = 1 + \\max\\bigl(\\{0\\} \\cup \\{L[j] \\mid i < j \\le n \\text{ et } S[j] > S[i]\\}\\bigr)',
  },
  {
    id: 'asfc51',
    moduleId: 'a6',
    tag: 'PLSSC sans mémoire',
    question: 'Quelle est la complexité au pire cas de `PLSSCSansMemoire(i)` et sur quelle entrée est-il atteint ?',
    answer:
      'Complexité EXPONENTIELLE Θ(2^(n−i)) (soit O(2^n) pour i = 1), atteinte quand S est strictement croissante ! Car T(n) = 1 + ∑_{k=1}^{n−1} T(k) ⇒ T(n) = 2^(n−1) appels récursifs redondants.',
    answerLatex: 'T(n) = 1 + \\sum_{k=1}^{n-1} T(k) \\implies T(n) = 2^{n-1} = \\Theta(2^n)',
  },
  {
    id: 'asfc52',
    moduleId: 'a6',
    tag: 'Mémoïsation PLSSC',
    question: 'Comment la mémoïsation (`PLSSCAvecMemoire`) fait-elle tomber la complexité de Θ(2^n) à O(n²) ?',
    answer:
      'On stocke L[j] dès son premier calcul (tableau initialisé à 0). Tout appel ultérieur sur j réutilise L[j] en O(1) ! Chaque indice j ∈ {1..n} n’est calculé qu’une seule fois (coût n−j) ⇒ ∑ (n−j) = n(n−1)/2 = O(n²).',
  },
  {
    id: 'asfc53',
    moduleId: 'a6',
    tag: 'Sous-séquence vs Sous-tableau',
    question: 'Quelle différence fondamentale existe-t-il entre une sous-séquence et un sous-tableau (facteur contigu) ?',
    answer:
      'Dans une sous-séquence, les éléments gardent leur ordre relatif mais NE sont PAS obligés d’être contigus (on peut en sauter). Ex. dans `3 8 12 1 3 9 13 14 15 16`, `3, 8, 9, 13, 14, 15, 16` est une sous-séquence croissante de longueur 7 !',
  },
  {
    id: 'asfc54',
    moduleId: 'a6',
    tag: 'Prog. dynamique',
    question: 'Quelles sont les deux conditions classiques rendant la programmation dynamique efficace sur un problème ?',
    answer:
      '1) Sous-structure optimale (la solution optimale se construit à partir des solutions optimales de sous-problèmes). 2) Chevauchement des sous-problèmes (les mêmes sous-problèmes sont appelés de nombreuses fois ⇒ la mémoïsation / table évite les recalculs).',
  },
];
