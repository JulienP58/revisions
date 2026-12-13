import { TlpQuizQuestion } from '../../types';

export const TLP_QUIZ_QUESTIONS: TlpQuizQuestion[] = [
  // ======================== T1 : RELATIONS, ORDRES, TREILLIS (13) ========================
  {
    id: 'tq-01',
    moduleId: 't1',
    difficulty: 'facile',
    question: 'Quelle propriété manque à la relation « être sur la même ligne de tramway » (Ex 1.1) pour être une relation d’équivalence ?',
    options: ['La transitivité', 'La réflexivité', 'La symétrie', 'L’antisymétrie'],
    correctIndex: 0,
    explanation:
      'Un arrêt est sur la même ligne que lui-même (réflexive) et si x partage une ligne avec y alors y avec x (symétrique). Mais Commerce–Bouffay (L1) et Commerce–Michelet (L2) n’impliquent pas Bouffay–Michelet : elle n’est PAS transitive.',
  },
  {
    id: 'tq-02',
    moduleId: 't1',
    difficulty: 'moyen',
    question: 'Sur les chiffres à cristaux liquides (7 segments, Ex 1.2), pourquoi a R’ b ⇔ |seg(a)| ≤ |seg(b)| n’est-elle PAS un ordre ?',
    options: [
      'Elle n’est pas antisymétrique (ex : 2, 3 et 5 ont tous 5 segments)',
      'Elle n’est pas réflexive',
      'Elle n’est pas transitive',
      'Elle n’est pas symétrique',
    ],
    correctIndex: 0,
    explanation:
      'On a |seg(2)| = |seg(3)| = 5, donc 2 R’ 3 et 3 R’ 2 alors que 2 ≠ 3. C’est uniquement un préordre (réflexive + transitive).',
    explanationLatex: '|\\mathrm{seg}(2)| = |\\mathrm{seg}(3)| = |\\mathrm{seg}(5)| = 5 \\implies 2\\mathcal{R}\'3 \\land 3\\mathcal{R}\'2 \\text{ avec } 2\\neq 3',
  },
  {
    id: 'tq-03',
    moduleId: 't1',
    difficulty: 'moyen',
    question: 'Parmi ces 4 relations sur les fiches de paye (S, P) de l’Ex 1.3, laquelle est un ordre PARTIEL (et non total) ?',
    latex: '\\mathcal{R}_1 : S\\le S\' \\lor P\\le P\' \\quad|\\quad \\mathcal{R}_2 : S<S\' \\lor (S=S\'\\land P\\le P\') \\quad|\\quad \\mathcal{R}_3 : S+P\\le S\'+P\' \\quad|\\quad \\mathcal{R}_4 : S\\le S\' \\land P\\ge P\'',
    options: ['R4 uniquement', 'R2 uniquement', 'R2 et R4', 'R3 uniquement'],
    correctIndex: 0,
    explanation:
      'R2 et R4 sont bien des ordres, mais R2 (lexicographique) est TOTAL, tandis que R4 (ordre produit ≤ × ≥) est PARTIEL : (1, 1) et (2, 2) sont incomparables pour R4.',
  },
  {
    id: 'tq-04',
    moduleId: 't1',
    difficulty: 'examen',
    question: 'Dans l’Ex 1.3, pourquoi R1 définie par (S,P) R1 (S’,P’) ⇔ S ≤ S’ ou P ≤ P’ échoue-t-elle en transitivité ?',
    options: [
      '(2,2) R1 (3,0) et (3,0) R1 (1,1), mais ¬((2,2) R1 (1,1))',
      '(1,2) R1 (2,1) et (2,1) R1 (1,2), donc pas transitive',
      'Parce que R1 n’est pas réflexive sur (0,0)',
      'Parce que S ≤ S’ et P ≤ P’ sont incompatibles',
    ],
    correctIndex: 0,
    explanation:
      'On a 2 ≤ 3 donc (2,2) R1 (3,0), et 0 ≤ 1 donc (3,0) R1 (1,1). Pourtant 2 > 1 et 2 > 1, donc (2,2) n’est pas en relation avec (1,1).',
  },
  {
    id: 'tq-05',
    moduleId: 't1',
    difficulty: 'moyen',
    question: 'Dans l’Ex 1.4 sur E = {0,1,2,3,4,5}, on donne 0 ≤ x (x ∈ {0,1,2,3,5}), 1 ≤ 3, 3 ≤ 5, 1 ≤ 5, 2 ≤ 4. Que manque-t-il EXACTEMENT pour en faire un ordre ?',
    options: [
      '0 ≤ 4 (transitivité) et x ≤ x pour x ∈ {1,2,3,4,5} (réflexivité)',
      'Seulement 0 ≤ 4 (transitivité)',
      'Seulement 4 ≤ 5 et 2 ≤ 5',
      'Seulement 1 ≤ 1, 2 ≤ 2, 3 ≤ 3, 4 ≤ 4, 5 ≤ 5',
    ],
    correctIndex: 0,
    explanation:
      'Il manque 0 ≤ 4 car 0 ≤ 2 et 2 ≤ 4 (transitivité), ET les 5 paires réflexives 1 ≤ 1, …, 5 ≤ 5 (seul 0 ≤ 0 était donné).',
  },
  {
    id: 'tq-06',
    moduleId: 't1',
    difficulty: 'moyen',
    question: 'Dans l’ordre complété de l’Ex 1.4 (chaînes 0–1–3–5 et 0–2–4), que valent inf{3, 4} et sup{4, 5} ?',
    options: [
      'inf{3, 4} = 0 et sup{4, 5} n’existe pas',
      'inf{3, 4} = 1 et sup{4, 5} = 5',
      'inf{3, 4} n’existe pas et sup{4, 5} = 5',
      'inf{3, 4} = 0 et sup{4, 5} = 5',
    ],
    correctIndex: 0,
    explanation:
      'L’unique minorant commun à 3 et 4 est 0, donc inf{3,4} = 0. En revanche, 4 et 5 n’ont aucun majorant commun, donc sup{4,5} n’existe pas (ce n’est pas encore un treillis).',
  },
  {
    id: 'tq-07',
    moduleId: 't1',
    difficulty: 'examen',
    question: 'Dans le diagramme en sablier de l’Ex 1.5 (f en bas, d et e au milieu reliés chacun à b et c, a en haut), pourquoi cet ordre n’est-il PAS un treillis ?',
    options: [
      'inf{b, c} et sup{d, e} n’existent pas (minorants/majorants incomparables)',
      'Il ne possède ni plus petit ni plus grand élément',
      'sup{b, c} n’existe pas car a est incomparable à b',
      'La relation n’est pas transitive entre f et a',
    ],
    correctIndex: 0,
    explanation:
      'f est bien le min et a le max, MAIS d et e sont deux minorants de {b, c} incomparables entre eux (donc pas de plus grand minorant inf{b,c}) et b, c sont deux majorants de {d,e} incomparables (pas de sup{d,e}).',
  },
  {
    id: 'tq-08',
    moduleId: 't1',
    difficulty: 'moyen',
    question: 'Dans le diagramme de l’Ex 1.5 sur A = {a,b,c,d,e,f}, combien de paires (x, y) contient exactement la relation d’ordre R ?',
    options: ['19 paires', '13 paires', '15 paires', '21 paires'],
    correctIndex: 0,
    explanation:
      '6 paires réflexives (x,x) + 5 paires vers a (b,c,d,e,f) + 3 vers b (d,e,f) + 3 vers c (d,e,f) + 2 depuis f (f,d et f,e) = 6 + 5 + 3 + 3 + 2 = 19 paires.',
  },
  {
    id: 'tq-09',
    moduleId: 't1',
    difficulty: 'examen',
    question: 'Dans un treillis complet (E, ≤), si E1 ⊆ E2 sont deux parties NON VIDES, quelle inégalité est TOUJOURS vraie ?',
    options: [
      'inf(E2) ≤ inf(E1) ≤ sup(E1) ≤ sup(E2)',
      'inf(E1) ≤ inf(E2) ≤ sup(E1) ≤ sup(E2)',
      'inf(E2) ≤ sup(E2) ≤ inf(E1) ≤ sup(E1)',
      'sup(E2) ≤ sup(E1) ≤ inf(E1) ≤ inf(E2)',
    ],
    correctIndex: 0,
    explanation:
      'Tout minorant de E2 minore E1 ⊆ E2, donc inf(E2) ≤ inf(E1) (attention au sens inversé pour inf !). Symétriquement sup(E1) ≤ sup(E2). Comme E1 ≠ ∅, il existe x ∈ E1 tel que inf(E1) ≤ x ≤ sup(E1).',
    explanationLatex: 'E_1 \\subseteq E_2 \\implies \\inf(E_2) \\le \\inf(E_1) \\le x \\le \\sup(E_1) \\le \\sup(E_2)',
  },
  {
    id: 'tq-10',
    moduleId: 't1',
    difficulty: 'facile',
    question: 'L’ensemble ordonné (ℚ, ≤) est-il bien-fondé ? Est-il dense ?',
    options: [
      'NON bien-fondé, OUI dense',
      'OUI bien-fondé, OUI dense',
      'NON bien-fondé, NON dense',
      'OUI bien-fondé, NON dense',
    ],
    correctIndex: 0,
    explanation:
      '(1/n)_{n≥1} est une chaîne infinie strictement décroissante dans ℚ ⇒ non bien-fondé. Entre x < z, y = (x+z)/2 ∈ ℚ vérifie x < y < z ⇒ dense.',
  },
  {
    id: 'tq-11',
    moduleId: 't1',
    difficulty: 'examen',
    question: 'Quelle suite infinie prouve que l’ordre lexicographique (dictionnaire) sur {a, b}* n’est PAS bien-fondé ?',
    options: [
      'b ≻ ab ≻ aab ≻ aaab ≻ … (suite a^n b)',
      'a ≻ aa ≻ aaa ≻ aaaa ≻ … (suite a^n)',
      'a ≻ b ≻ aa ≻ bb ≻ …',
      'ab ≻ ba ≻ aba ≻ bab ≻ …',
    ],
    correctIndex: 0,
    explanation:
      'Dans le dictionnaire, « aab » vient AVANT « ab » qui vient AVANT « b » (car à la position où ils diffèrent, a < b). Donc b ≻ ab ≻ aab ≻ … est strictement décroissante et infinie ! (À l’inverse, a ≺ aa ≺ aaa est croissante.)',
    explanationLatex: '\\dots \\prec a^{n+1}b \\prec a^n b \\prec \\dots \\prec ab \\prec b',
  },
  {
    id: 'tq-12',
    moduleId: 't1',
    difficulty: 'moyen',
    question: 'Pourquoi l’ensemble des mots muni de l’ordre lexicographique n’est-il PAS dense ?',
    options: [
      'Il n’existe aucun mot strictement compris entre a et aa',
      'Il possède un plus petit élément ε',
      'Il est fini sur un alphabet fini',
      'Il est bien-fondé',
    ],
    correctIndex: 0,
    explanation:
      'On a a ≺ aa, et tout mot commençant par a différent de a a une longueur ≥ 2 et commence au minimum par aa : il n’existe aucun mot y tel que a ≺ y ≺ aa.',
  },
  {
    id: 'tq-13',
    moduleId: 't1',
    difficulty: 'examen',
    question: 'Par définition, un ordre (E, ⪯) est bien-ordonné si et seulement si :',
    options: [
      'Il est totalement ordonné ET bien-fondé',
      'Il est un treillis complet',
      'Il est bien-fondé (même partiel)',
      'Il est totalement ordonné ET dense',
    ],
    correctIndex: 0,
    explanation:
      'Théorème de l’Ex 1.8 : « total + toute partie non vide a un plus petit élément » ⇔ « total + aucune chaîne infinie strictement décroissante » (démonstration par l’absurde dans les deux sens).',
  },

  // ======================== T2 : DEFINITIONS INDUCTIVES & KLEENE (13) ========================
  {
    id: 'tq-14',
    moduleId: 't2',
    difficulty: 'facile',
    question: 'Soit E défini par (Base) -1, 1 ∈ E et (Ind) x ∈ E ⇒ 3x ∈ E. Quelle est la fonction F : P(ℤ) → P(ℤ) associée ?',
    options: [
      'F(X) = {-1, 1} ∪ {3x | x ∈ X}',
      'F(X) = {-1, 1} ∩ {3x | x ∈ X}',
      'F(X) = X ∪ {3x | x ∈ X}',
      'F(X) = {3x | x ∈ X}',
    ],
    correctIndex: 0,
    explanation:
      'F(X) unit les éléments de base {-1, 1} (indépendants de X) et l’image de X par la clause inductive {3x | x ∈ X}.',
    explanationLatex: 'F(X) = \\{-1, 1\\} \\cup \\{3x \\mid x \\in X\\}',
  },
  {
    id: 'tq-15',
    moduleId: 't2',
    difficulty: 'moyen',
    question: 'Avec F(X) = {-1, 1} ∪ {3x | x ∈ X}, que vaut exactement F³(∅) ?',
    options: [
      '{-9, -3, -1, 1, 3, 9}',
      '{-27, -9, -3, -1, 1, 3, 9, 27}',
      '{-9, 9}',
      '{-3, -1, 1, 3}',
    ],
    correctIndex: 0,
    explanation:
      'F(∅) = {-1, 1} ; F²(∅) = {-3, -1, 1, 3} ; F³(∅) = {-9, -3, -1, 1, 3, 9}. En général F^n(∅) = {±3^i | 0 ≤ i ≤ n − 1} : attention au n − 1 !',
    explanationLatex: 'F^3(\\emptyset) = \\{\\pm 3^0, \\pm 3^1, \\pm 3^2\\} = \\{-9, -3, -1, 1, 3, 9\\}',
  },
  {
    id: 'tq-16',
    moduleId: 't2',
    difficulty: 'moyen',
    question: 'Pour E défini par (0,0) ∈ E, (x,y) ⇒ (x+2,y) et (x,y) ⇒ (x,y+3) (Ex 2.2), quels couples sont dans F³(∅) ?',
    options: [
      '{(0,0), (2,0), (0,3), (4,0), (2,3), (0,6)}',
      '{(0,0), (2,0), (0,3)}',
      '{(4,0), (2,3), (0,6)}',
      '{(0,0), (2,3), (4,6)}',
    ],
    correctIndex: 0,
    explanation:
      'F^n(∅) = {(2i, 3j) | 0 ≤ i + j ≤ n − 1}. Pour n = 3, i + j ≤ 2 donne (i,j) ∈ {(0,0),(1,0),(0,1),(2,0),(1,1),(0,2)}, soit 6 couples.',
    explanationLatex: 'F^3(\\emptyset) = \\{(2i, 3j) \\mid 0 \\le i + j \\le 2\\}',
  },
  {
    id: 'tq-17',
    moduleId: 't2',
    difficulty: 'facile',
    question: 'Que permet de conclure le théorème de Kleene une fois F^n(∅) calculé ?',
    options: [
      'Le plus petit point fixe E vaut la réunion ⋃_{n∈ℕ} F^n(∅)',
      'E est égal à F(∅) ∩ F²(∅)',
      'E est le plus grand point fixe de F',
      'F possède toujours un unique point fixe',
    ],
    correctIndex: 0,
    explanation:
      'F étant continu sur le treillis complet (P(U), ⊆), son plus petit point fixe est μF = ⋃_{n∈ℕ} F^n(∅). Attention : F peut avoir d’autres points fixes plus grands (comme U tout entier) !',
  },
  {
    id: 'tq-18',
    moduleId: 't2',
    difficulty: 'moyen',
    question: 'Dans l’Ex 2.2, combien d’arbres de dérivation DISTINCTS prouvent que (2, 3) ∈ E ?',
    options: [
      '2 arbres (via (0,3) puis +2, ou via (2,0) puis +3)',
      '1 seul arbre (la dérivation est toujours unique)',
      '3 arbres',
      'Une infinité d’arbres',
    ],
    correctIndex: 0,
    explanation:
      'On peut appliquer Ind-d puis Ind-g : (0,0) → (0,3) → (2,3), OU Ind-g puis Ind-d : (0,0) → (2,0) → (2,3). Une définition inductive peut être ambiguë (plusieurs dérivations).',
  },
  {
    id: 'tq-19',
    moduleId: 't2',
    difficulty: 'examen',
    question: 'Dans le paradoxe des voitures de même couleur (Ex 2.3), pourquoi la preuve par récurrence est-elle fausse ?',
    options: [
      'Pour k = 1, les 1 première et 1 dernière parmi 2 voitures ne se chevauchent pas : P(1) ⇒ P(2) échoue',
      'Le cas de base P(1) est faux',
      'L’hypothèse d’induction P(k) ne peut pas être utilisée deux fois',
      'On ne peut pas numéroter k + 1 voitures',
    ],
    correctIndex: 0,
    explanation:
      'L’argument « il y a chevauchement entre {1..k} et {2..k+1} » n’est vrai que pour k ≥ 2 ! Pour k = 1, {1} ∩ {2} = ∅, donc P(1) ⇒ P(2) est faux.',
  },
  {
    id: 'tq-20',
    moduleId: 't2',
    difficulty: 'facile',
    question: 'Pour le langage de Dyck D (ε ∈ D, x ⇒ [x], x,y ⇒ x·y), lequel de ces mots N’appartient PAS à D ?',
    options: ['][[]', '[[]][]', '[[][]]', 'ε'],
    correctIndex: 0,
    explanation:
      '][[] a autant de [ que de ] mais commence par un crochet fermant ] : aucune règle de D ne permet d’obtenir un préfixe ayant plus de ] que de [. (Attention : |u|_[ = |u|_] est nécessaire mais PAS suffisante !)',
  },
  {
    id: 'tq-21',
    moduleId: 't2',
    difficulty: 'moyen',
    question: 'Dans la preuve par induction structurelle sur Dyck (Ex 2.4) pour z = x · y, quelles hypothèses d’induction utilise-t-on ?',
    options: [
      '|x|_[ = |x|_] ET |y|_[ = |y|_]',
      'Uniquement |x|_[ = |x|_]',
      '|x| = |y| (même longueur)',
      'x = ε ou y = ε',
    ],
    correctIndex: 0,
    explanation:
      'La règle Ind-2 possède DEUX prémisses x ∈ D et y ∈ D : on dispose donc de l’hypothèse d’induction sur chacun des deux sous-mots x et y, puis on additionne : |x·y|_] = |x|_] + |y|_] = |x|_[ + |y|_[ = |x·y|_[.',
  },
  {
    id: 'tq-22',
    moduleId: 't2',
    difficulty: 'facile',
    question: 'Quelle définition inductive engendre EXACTEMENT L = {a^n b c^n | n ∈ ℕ} (Ex 2.5) ?',
    options: [
      '(Base) b ∈ L ; (Ind) w ∈ L ⇒ a w c ∈ L',
      '(Base) ε ∈ L ; (Ind) w ∈ L ⇒ a w c ∈ L',
      '(Base) a b c ∈ L ; (Ind) w ∈ L ⇒ a w c ∈ L',
      '(Base) b ∈ L ; (Ind-1) w ⇒ a w ; (Ind-2) w ⇒ w c',
    ],
    correctIndex: 0,
    explanation:
      'Pour n = 0, a^0 b c^0 = b (donc base b ∈ L, et NON abc qui omettrait n = 0). La règle w ⇒ awc garantit l’ajout synchronisé d’un a à gauche et d’un c à droite.',
  },
  {
    id: 'tq-23',
    moduleId: 't2',
    difficulty: 'examen',
    question: 'Dans l’Ex 2.6 sur les arbres binaires Bin_E, quel est le codomaine exact de la fonction récursive elements ?',
    options: ['P(E) (l’ensemble des parties de E)', 'E', 'Bin_E', 'E ∪ {◇}'],
    correctIndex: 0,
    explanation:
      'elements renvoie un ENSEMBLE d’éléments de E (∅ pour △, ou {e} ∪ elements(a1) ∪ elements(a2)). Son type est donc Bin_E → P(E) !',
  },
  {
    id: 'tq-24',
    moduleId: 't2',
    difficulty: 'moyen',
    question: 'Quel est le codomaine de plusPetitElement sur BinRech_E (Ex 2.6) ?',
    options: ['E ∪ {◇}', 'P(E)', 'E', 'BinRech_E'],
    correctIndex: 0,
    explanation:
      'Un arbre vide △ n’a pas d’élément : la fonction renvoie la valeur sentinelle ◇. Sa signature est donc BinRech_E → E ∪ {◇}.',
  },
  {
    id: 'tq-25',
    moduleId: 't2',
    difficulty: 'examen',
    question: 'Dans la définition inductive de BinRech_E, pourquoi ajoute-t-on « ∨ a1 = △ » dans (e ≥ max(elements(a1)) ∨ a1 = △) ?',
    options: [
      'Parce que max(∅) n’est pas défini quand le sous-arbre gauche a1 est une feuille △',
      'Pour autoriser les doublons dans l’arbre',
      'Pour forcer l’arbre à être équilibré',
      'Pour que la complexité soit O(n log n)',
    ],
    correctIndex: 0,
    explanation:
      'Si a1 = △, alors elements(a1) = ∅, qui n’a pas de maximum. La garde « ∨ a1 = △ » (et « ∨ a2 = △ ») évite d’évaluer max(∅) ou min(∅).',
  },
  {
    id: 'tq-26',
    moduleId: 't2',
    difficulty: 'moyen',
    question: 'Dans plusPetitElement(node(a1, e, a2)), quel cas retourne immédiatement e ?',
    options: ['Quand a1 = △ (sous-arbre gauche vide)', 'Quand a2 = △ (sous-arbre droit vide)', 'Quand a1 = △ ET a2 = △ uniquement', 'Toujours'],
    correctIndex: 0,
    explanation:
      'Si a1 = △, alors tous les autres éléments sont dans a2 et vérifient e ≤ min(elements(a2)) : e est donc le minimum même si a2 ≠ △ !',
  },

  // ======================== T3 : SUBSTITUTIONS & UNIFICATION (13) ========================
  {
    id: 'tq-27',
    moduleId: 't3',
    difficulty: 'moyen',
    question: 'Soit σ = [x ↦ g(a, y), y ↦ b] (Ex 3.1). Que vaut σ̂(f(f(a, y), g(x, b))) ?',
    options: [
      'f(f(a, b), g(g(a, y), b))',
      'f(f(a, b), g(g(a, b), b))',
      'f(f(a, y), g(g(a, b), b))',
      'f(f(a, g(a, y)), g(b, b))',
    ],
    correctIndex: 0,
    explanation:
      'PIÈGE CLASSIQUE : une substitution s’applique SIMULTANÉMENT ! Le y d’origine devient b, mais le y introduit en remplaçant x par g(a, y) RESTE y !',
    explanationLatex: '\\hat{\\sigma}(f(f(a,\\underline{y}),\\, g(\\underline{x}, b))) = f(f(a, b),\\, g(g(a, y), b))',
  },
  {
    id: 'tq-28',
    moduleId: 't3',
    difficulty: 'moyen',
    question: 'Soit σ = [x ↦ i(y), y ↦ e] (Ex 3.1 Q2). Que vaut σ̂(f(y, f(x, y))) ?',
    options: [
      'f(e, f(i(y), e))',
      'f(e, f(i(e), e))',
      'f(y, f(i(y), e))',
      'f(e, f(x, e))',
    ],
    correctIndex: 0,
    explanation:
      'Application simultanée : les deux y d’origine deviennent e, et x devient i(y) sans substituer le y frais qu’il contient.',
  },
  {
    id: 'tq-29',
    moduleId: 't3',
    difficulty: 'moyen',
    question: 'Soit τ = [x ↦ z, y ↦ f(z), z ↦ f(a)] (Ex 3.2). Que vaut la composée (τ ∘ τ)(y) ?',
    options: ['f(f(a))', 'f(z)', 'f(f(z))', 'f(a)'],
    correctIndex: 0,
    explanation:
      '(τ ∘ τ)(y) = τ̂(τ(y)) = τ̂(f(z)) = f(τ(z)) = f(f(a)).',
    explanationLatex: '(\\tau\\circ\\tau)(y) = \\hat{\\tau}(f(z)) = f(\\tau(z)) = f(f(a))',
  },
  {
    id: 'tq-30',
    moduleId: 't3',
    difficulty: 'moyen',
    question: 'Avec σ = [x ↦ z, y ↦ f(z)] et ρ = [x ↦ f(a), y ↦ f(f(a)), z ↦ f(a)] (Ex 3.2), quelle substitution α vérifie ρ = α ∘ σ ?',
    options: [
      'α = [z ↦ f(a)]',
      'α = [x ↦ f(a), y ↦ f(f(a))]',
      'α = [z ↦ a]',
      'Aucune substitution α ne convient',
    ],
    correctIndex: 0,
    explanation:
      '(α ∘ σ)(x) = α̂(z) = f(a), (α ∘ σ)(y) = α̂(f(z)) = f(f(a)), et (α ∘ σ)(z) = α̂(z) = f(a) car z ∉ Dom(σ) donc σ(z) = z !',
  },
  {
    id: 'tq-31',
    moduleId: 't3',
    difficulty: 'facile',
    question: 'Dans la preuve que σ ∼ τ (∃ρ renommage, σ = ρ ∘ τ) est symétrique (Ex 3.3), quel renommage montre τ ∼ σ ?',
    options: ['ρ⁻¹ (la bijection réciproque de ρ)', 'ρ lui-même', 'ρ ∘ ρ', 'L’identité id'],
    correctIndex: 0,
    explanation:
      'Un renommage est une BIJECTION sur les variables V, donc il admet un inverse ρ⁻¹ qui est aussi un renommage : σ = ρ ∘ τ ⇒ ρ⁻¹ ∘ σ = τ.',
  },
  {
    id: 'tq-32',
    moduleId: 't3',
    difficulty: 'moyen',
    question: 'Pourquoi E2 = {f(a, g(V), X + V) ?= f(a, g(g(V)), g(a) + g(b))} (Ex 3.5) n’est-il PAS unifiable ?',
    options: [
      'Échec de cyclicité (occurs-check) sur V ?= g(V)',
      'Clash de symboles entre a et g(a)',
      'Clash de symboles entre f et g',
      'La variable X n’apparaît pas à droite',
    ],
    correctIndex: 0,
    explanation:
      'Décomposition sur f puis sur g donne g(V) ?= g(g(V)) ⇝ V ?= g(V). Comme V ∈ Var(g(V)) et V ≠ g(V), l’occurs-check échoue immédiatement !',
  },
  {
    id: 'tq-33',
    moduleId: 't3',
    difficulty: 'moyen',
    question: 'Quel est le MGU de E3 = {f(g(k(b)), y) ?= f(y, g(x))} (Ex 3.5) ?',
    options: [
      '[y ↦ g(k(b)), x ↦ k(b)]',
      '[y ↦ g(x), x ↦ g(k(b))]',
      'Non unifiable (occurs-check)',
      '[y ↦ k(b), x ↦ g(k(b))]',
    ],
    correctIndex: 0,
    explanation:
      'Décomp → {g(k(b)) ?= y ; y ?= g(x)} ⇝ orient {y ?= g(k(b)) ; y ?= g(x)} ⇝ élim y {y ?= g(k(b)) ; g(k(b)) ?= g(x)} ⇝ décomp+orient {y ?= g(k(b)) ; x ?= k(b)}.',
  },
  {
    id: 'tq-34',
    moduleId: 't3',
    difficulty: 'moyen',
    question: 'Quel type d’échec provoque E4 = {f(y, k(y), g(x)) ?= f(k(x), k(y), y)} (Ex 3.5) ?',
    options: [
      'Clash de symboles sur g(x) ?= k(x) après élimination de y',
      'Occurs-check sur y ?= k(y)',
      'Clash d’arité sur f',
      'Aucun échec : le MGU est [y ↦ k(x)]',
    ],
    correctIndex: 0,
    explanation:
      'Décomp → {y ?= k(x) ; k(y) ?= k(y) ; g(x) ?= y}. On élimine y (= k(x)) dans la 3e équation → g(x) ?= k(x). Les symboles g ≠ k provoquent un CLASH !',
  },
  {
    id: 'tq-35',
    moduleId: 't3',
    difficulty: 'moyen',
    question: 'Quel est le MGU de E6 = {f(g(x), x) ?= f(y, g(z)) ; g(x) ?= y} (Ex 3.5) ?',
    options: [
      '[x ↦ g(z), y ↦ g(g(z))]',
      '[x ↦ g(z), y ↦ g(x)]',
      '[x ↦ z, y ↦ g(z)]',
      'Non unifiable (cyclicité)',
    ],
    correctIndex: 0,
    explanation:
      'Décomp sur f donne {g(x) ?= y ; x ?= g(z)} (doublon g(x) ?= y fusionné). Élimination de x dans g(x) ?= y donne g(g(z)) ?= y, puis orientation → {x ?= g(z) ; y ?= g(g(z))}. Attention : [x ↦ g(z), y ↦ g(x)] n’est PAS en forme résolue !',
  },
  {
    id: 'tq-36',
    moduleId: 't3',
    difficulty: 'examen',
    question: 'Pourquoi h(a, g(x, b), y) ?= h(y, g(y, b), b) (Ex 3.6 Q1) est-il NON unifiable ?',
    options: [
      'Il impose simultanément y ?= a et y ?= b, donc le clash a ?= b',
      'Il produit un occurs-check x ?= g(x, b)',
      'Les arités de h sont différentes',
      'Il est en fait unifiable par [x ↦ a, y ↦ b]',
    ],
    correctIndex: 0,
    explanation:
      'Décomposition de h donne {a ?= y ; g(x,b) ?= g(y,b) ; y ?= b}. Par orientation y ?= a puis élimination de y dans y ?= b, on obtient a ?= b : CLASH de constantes !',
  },
  {
    id: 'tq-37',
    moduleId: 't3',
    difficulty: 'examen',
    question: 'Pourquoi f(x, a, y) ?= f(g(y, b), y, x) (Ex 3.6 Q4) échoue-t-il à l’unification ?',
    options: [
      'Clash a ?= g(a, b) (ou occurs-check x ?= g(x, b) selon l’ordre des règles)',
      'Uniquement parce que b ≠ a',
      'Il est unifiable par [y ↦ a, x ↦ g(a, b)]',
      'Arity mismatch sur g',
    ],
    correctIndex: 0,
    explanation:
      'Décomposition donne {x ?= g(y,b) ; a ?= y ; y ?= x}. Si on élimine y=a puis x=g(a,b), on tombe sur a ?= g(a,b) (clash). Si on élimine y=x d’abord, on obtient x ?= g(x,b) (occurs-check) ! Les deux chemins concluent ÉCHEC.',
  },
  {
    id: 'tq-38',
    moduleId: 't3',
    difficulty: 'facile',
    question: 'Parmi les systèmes suivants, lequel est déjà en FORME RÉSOLUE ?',
    options: [
      '{x ?= g(z) ; y ?= g(g(z))}',
      '{x ?= g(z) ; y ?= g(x)}',
      '{g(z) ?= x ; y ?= a}',
      '{x ?= a ; x ?= b}',
    ],
    correctIndex: 0,
    explanation:
      'En forme résolue : chaque gauche est une variable distincte qui n’apparaît dans AUCUN membre droit. Dans le 2e choix, x apparaît à droite dans g(x) ; dans le 3e, g(z) est à gauche ; dans le 4e, x est dupliqué à gauche.',
  },
  {
    id: 'tq-39',
    moduleId: 't3',
    difficulty: 'moyen',
    question: 'Si σ est un MGU d’un système E, quelle forme a TOUTE autre solution θ de E ?',
    options: [
      'θ = τ ∘ σ pour une certaine substitution τ',
      'θ = σ ∘ τ pour une certaine substitution τ',
      'θ = σ nécessairement (unicité stricte)',
      'θ = ρ ∘ σ où ρ est obligatoirement un renommage',
    ],
    correctIndex: 0,
    explanation:
      'Toute solution θ raffine (instancie) le MGU σ : θ = τ ∘ σ (on applique σ puis on spécialise les variables libres restantes par τ). Ce sont seulement les autres MGU qui diffèrent par un renommage ρ.',
  },

  // ======================== T4 : REECRITURE, TERMINAISON & NEWMAN (13) ========================
  {
    id: 'tq-40',
    moduleId: 't4',
    difficulty: 'moyen',
    question: 'Pour E = {ab ↪ aa, bba ↪ bb} (Ex 4.1), quelle fonction de mesure h : {a,b}* → ℕ prouve la terminaison ?',
    options: [
      'h(u) = |u| + |u|_b',
      'h(u) = |u|',
      'h(u) = |u|_b',
      'h(u) = |u|_a',
    ],
    correctIndex: 0,
    explanation:
      '|u| ne diminue pas sur ab ↪ aa (2 → 2), et |u|_b ne diminue pas sur bba ↪ bb (2 → 2). Mais h(u) = |u| + |u|_b donne h(ab) = 3 > h(aa) = 2 et h(bba) = 5 > h(bb) = 4 !',
    explanationLatex: 'h(ab)=2+1=3 > h(aa)=2+0=2 \\quad;\\quad h(bba)=3+2=5 > h(bb)=2+2=4',
  },
  {
    id: 'tq-41',
    moduleId: 't4',
    difficulty: 'moyen',
    question: 'Dans E = {ab ↪ aa, bba ↪ bb} (Ex 4.1), quel mot démontre que le système n’est PAS localement confluent ?',
    options: [
      'bbab (qui se réduit en bb et en bbb, deux formes normales distinctes)',
      'abba (qui se réduit uniquement en aaaa)',
      'bab (qui se réduit uniquement en baa)',
      'bba (une seule règle s’applique)',
    ],
    correctIndex: 0,
    explanation:
      'Chevauchement de bba et ab sur ba dans bbab : bbab → bbaa → bba → bb (FN) ET bbab → bbb (FN). Comme bb ≠ bbb sont irréductibles, la paire critique n’est pas joignable !',
  },
  {
    id: 'tq-42',
    moduleId: 't4',
    difficulty: 'moyen',
    question: 'Dans le théorème du morphisme compatible (Ex 4.2), pourquoi h(uv) = h(u) + h(v) et h(l) > h(r) suffisent-ils pour la terminaison ?',
    options: [
      'Parce que pour w = xlz → xrz = w’, on a h(w) − h(w’) = h(l) − h(r) > 0',
      'Parce que h est bijective entre Σ* et ℕ',
      'Parce que le nombre de règles est inférieur à h(w)',
      'Parce que h(x) = 0 pour tout contexte x',
    ],
    correctIndex: 0,
    explanation:
      'La propriété de morphisme fait que le contexte gauche h(x) et le contexte droit h(z) s’annulent : h(x)+h(l)+h(z) > h(x)+h(r)+h(z) dès que h(l) > h(r).',
  },
  {
    id: 'tq-43',
    moduleId: 't4',
    difficulty: 'examen',
    question: 'Dans l’Ex 4.5 (a → b, b → a, a → c, b → d), quelles propriétés vérifie cette relation abstraite ?',
    options: [
      'Localement confluente, mais NI confluente NI terminante',
      'Confluente, mais pas terminante',
      'Terminante et localement confluente, donc confluente',
      'Ni localement confluente, ni confluente',
    ],
    correctIndex: 0,
    explanation:
      'C’est LE contre-exemple canonique au lemme de Newman sans terminaison ! Chaque divergence en 1 pas se rejoint (b→a→c rejoint c ; a→b→d rejoint d), mais a → c et a → b → d ne se rejoignent pas !',
  },
  {
    id: 'tq-44',
    moduleId: 't4',
    difficulty: 'moyen',
    question: 'Pour la règle ba ↪ ab (Ex 4.6), quel mot prouve que le nombre d’occurrences de « ba » n’est PAS une fonction de mesure ?',
    options: [
      'bba → bab (1 occurrence de ba avant, encore 1 après)',
      'ba → ab (1 → 0)',
      'aba → aab (1 → 0)',
      'baba → abba (2 → 1)',
    ],
    correctIndex: 0,
    explanation:
      'En réécrivant le « ba » de droite dans bba, on obtient bab, qui crée un nouveau « ba » à gauche ! Le compteur reste bloqué à 1.',
  },
  {
    id: 'tq-45',
    moduleId: 't4',
    difficulty: 'moyen',
    question: 'Dans le système de tri bulle {ba ↪ ab, ca ↪ ac, cb ↪ bc} (Ex 4.6), quelle est l’UNIQUE paire critique ?',
    options: [
      'cba → cab et cba → bca (qui se rejoignent toutes deux en abc)',
      'cab → acb et cab → cba',
      'bca → bac et bca → cba',
      'Il n’y a aucune paire critique',
    ],
    correctIndex: 0,
    explanation:
      'Seuls cb et ba se chevauchent (sur b), formant cba. Branche 1 : cba → cab → acb → abc. Branche 2 : cba → bca → bac → abc. Paire joignable ⇒ localement confluent ⇒ confluent par Newman !',
  },
  {
    id: 'tq-46',
    moduleId: 't4',
    difficulty: 'facile',
    question: 'Quelles sont les formes normales du système {ba ↪ ab, ca ↪ ac, cb ↪ bc} sur {a, b, c}* ?',
    options: [
      'Les mots triés de la forme a^i b^j c^k (i, j, k ∈ ℕ)',
      'Uniquement le mot abc',
      'Les mots sans la lettre c',
      'Les mots de longueur ≤ 3',
    ],
    correctIndex: 0,
    explanation:
      'Un mot est irréductible s’il ne contient aucun des facteurs ba, ca, cb — autrement dit tous les a sont avant les b, qui sont avant les c : a^i b^j c^k.',
  },
  {
    id: 'tq-47',
    moduleId: 't4',
    difficulty: 'facile',
    question: 'Avec add(succ(x), y) ↪ add(x, succ(y)) et add(zero, x) ↪ x (Ex 4.7), combien d’étapes de réécriture réduit add(2, 2) en 4 ?',
    options: ['3 étapes', '2 étapes', '4 étapes', '5 étapes'],
    correctIndex: 0,
    explanation:
      'add(2, 2) → add(1, 3) → add(0, 4) → 4 : deux applications de la règle 1 puis une application de la règle 2, soit exactement 3 étapes.',
  },
  {
    id: 'tq-48',
    moduleId: 't4',
    difficulty: 'moyen',
    question: 'Dans l’Ex 4.9 initial {ca → aa, bc → bb}, pourquoi le système n’est-il PAS confluent ?',
    options: [
      'Paire critique bca → bba (FN) et bca → baa (FN), deux formes normales distinctes',
      'Le mot ccca boucle à l’infini',
      'La règle ca → aa augmente la taille du mot',
      'Paire critique cab → aab et cab → cbb',
    ],
    correctIndex: 0,
    explanation:
      'bc et ca se chevauchent sur c dans bca : bca → bba (aucune règle applicable) et bca → baa (aucune règle applicable). Deux formes normales distinctes ⇒ non confluent.',
  },
  {
    id: 'tq-49',
    moduleId: 't4',
    difficulty: 'examen',
    question: 'En ajoutant ba → aa à {ca → aa, bc → bb} (Ex 4.9), quelle fonction de mesure h : {a,b,c}* → ℕ prouve la terminaison ?',
    options: [
      'h(u) = |u|_b + 2·|u|_c',
      'h(u) = |u|_b + |u|_c',
      'h(u) = |u| + |u|_c',
      'h(u) = 2·|u|_b + |u|_c',
    ],
    correctIndex: 0,
    explanation:
      'Avec w(a)=0, w(b)=1, w(c)=2 : h(ca)=2 > h(aa)=0 ; h(bc)=3 > h(bb)=2 ; h(ba)=1 > h(aa)=0 ! (Attention : |u|_b + |u|_c échoue sur bc → bb car 2 = 2 !)',
    explanationLatex: 'h(ca)=2>0 \\quad;\\quad h(bc)=1+2=3 > h(bb)=2 \\quad;\\quad h(ba)=1>0',
  },
  {
    id: 'tq-50',
    moduleId: 't4',
    difficulty: 'examen',
    question: 'Dans le système complété {ca → aa, bc → bb, ba → aa} (Ex 4.9), que valent les formes normales de bccba, aabca et aabcb ?',
    options: [
      'NF(bccba) = aaaaa, NF(aabca) = aaaaa, NF(aabcb) = aabbb',
      'NF(bccba) = bbbbb, NF(aabca) = aaaaa, NF(aabcb) = aabbb',
      'NF(bccba) = aaaaa, NF(aabca) = aabbb, NF(aabcb) = aabbb',
      'Les trois mots ont la même forme normale aaaaa',
    ],
    correctIndex: 0,
    explanation:
      'Tout mot contenant un « a » à droite propage les a vers la gauche : bccba →* aaaaa et aabca →* aaaaa (donc bccba ↔* aabca est VRAI). En revanche aabcb n’a pas de « a » après les b/c : aabcb → aabbb (FN), donc bccba ↔* aabcb est FAUX !',
  },
  {
    id: 'tq-51',
    moduleId: 't4',
    difficulty: 'facile',
    question: 'Quelle hypothèse est INDISPENSABLE au Lemme de Newman en plus de la confluence locale ?',
    options: [
      'La terminaison (propriété noethérienne)',
      'La finitude de l’alphabet Σ',
      'L’absence totale de paires critiques',
      'La conservation de la longueur des mots',
    ],
    correctIndex: 0,
    explanation:
      'Lemme de Newman : Terminaison + Confluence locale ⇒ Confluence. Sans terminaison, le contre-exemple Ex 4.5 (c ← a ⇄ b → d) met le théorème en défaut.',
  },
  {
    id: 'tq-52',
    moduleId: 't4',
    difficulty: 'moyen',
    question: 'Un système de réécriture est dit CONVERGENT (ou complet) lorsqu’il est :',
    options: [
      'À la fois terminant et confluent (donc chaque élément a une UNIQUE forme normale)',
      'Uniquement confluent',
      'Uniquement terminant',
      'Symétrique et réflexif',
    ],
    correctIndex: 0,
    explanation:
      'Terminaison garantit l’EXISTENCE d’au moins une forme normale ; confluence garantit l’UNICITÉ (au plus une). Les deux ensemble = convergence = existence et unicité de NF(u), décidant ↔* !',
  },
];
