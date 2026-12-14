import { Asd3WorkedExercise } from './asd3ExTypes';
import { ExCode, ExTable, ResultBanner } from '../../exercises/exPrimitives';
import { MathFormula } from '../../../components/MathText';

export const ASD3_EX_F1_F2: Asd3WorkedExercise[] = [
  // ==================== FEUILLE 1 ====================
  {
    id: 'asd3-f1-ex1',
    group: 'f1',
    moduleId: 'a1',
    ref: 'Feuille 1 · Ex 1',
    title: 'Complexités des opérations sur les structures de base',
    prompt: (
      <p>
        Pour chaque case du tableau (tableau, tableau trié, liste chaînée, table de hachage de taille B), décrire
        rapidement l’algorithme qui réalise : <strong>Tester vide</strong>, <strong>Ajouter / Enlever</strong>,{' '}
        <strong>Chercher un élément</strong> et <strong>Calcul Min / Max</strong> dans la complexité indiquée.
      </p>
    ),
    steps: [
      {
        title: 'Tableau non trié & Tableau trié',
        body: (
          <ExTable
            headers={['Opération', 'Tableau non trié', 'Tableau trié']}
            rows={[
              ['Tester vide', 'O(1) : tester si n = 0.', 'O(1) : tester si n = 0.'],
              [
                'Ajouter / Enlever',
                'Ajouter en fin O(1)* (T[n+1] ← x). Enlever à l’indice i : remplacer par T[n] en O(1), ou chercher+décaler en O(n).',
                'O(n) : trouver la position (O(log n)) puis décaler jusqu’à n éléments d’une case pour maintenir l’ordre.',
              ],
              ['Chercher un élém.', 'O(n) : parcours séquentiel de 1 à n.', 'O(log n) : recherche dichotomique.'],
              ['Calcul Min / Max', 'O(n) : 1 parcours mettant à jour Min/Max.', 'O(1) : lire directement T[1] (Min) ou T[n] (Max) !'],
            ]}
          />
        ),
      },
      {
        title: 'Liste chaînée & Table de hachage (taille B)',
        body: (
          <ExTable
            headers={['Opération', 'Liste chaînée', 'Table de hachage (taille B)']}
            rows={[
              ['Tester vide', 'O(1) : tester si tete = VIDE.', 'O(B) : parcourir les B alvéoles pour vérifier qu’elles sont toutes vides (sans compteur global).'],
              [
                'Ajouter / Enlever',
                'O(1)* : insertion en tête (ou suppression connaissant le pointeur précédent).',
                'O(1) en moyenne : calculer h(x) en O(1), puis insérer/retirer dans la petite liste de l’alvéole h(x).',
              ],
              ['Chercher un élém.', 'O(n) : parcourir les maillons depuis la tête.', 'O(1) en moyenne : aller en alvéole h(x) et parcourir sa liste (longueur moyenne n/B = O(1)).'],
              ['Calcul Min / Max', 'O(n) : parcourir toute la liste.', 'O(n) (ou O(n+B)) : aucun ordre sur les clés, il faut inspecter tous les éléments stockés !'],
            ]}
          />
        ),
      },
    ],
  },
  {
    id: 'asd3-f1-ex2',
    group: 'f1',
    moduleId: 'a1',
    ref: 'Feuille 1 · Ex 2',
    title: 'Tri par dénombrement : 3 algorithmes & borne Ω(n log n)',
    prompt: (
      <p>
        Soit <code>T[1..n]</code> un tableau d’entiers dans <code>[1..max]</code>. Pour chacun des 3 algorithmes
        (Algo 1 itératif valeur par valeur, Algo 2 récursif avec tableau auxiliaire <code>A</code>, Algo 3 itératif en un
        seul parcours) : 1) pseudo-code, 2) complexité temps et espace, 3) discussion face à la borne théorique du tri
        par comparaisons.
      </p>
    ),
    steps: [
      {
        title: 'Algorithme 1 (Itératif, comptage valeur par valeur) — Θ(n · max)',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-sky-200"
              code={`Procédure TriDenombrement1(T, n, max)
  // Comptage valeur par valeur
  Pour v de 1 à max faire
    C[v] ← 0
    Pour i de 1 à n faire
      Si T[i] = v alors C[v] ← C[v] + 1
  // Remplissage d'un coup
  pos ← 1
  Pour v de 1 à max faire
    Pour k de 1 à C[v] faire
      T[pos] ← v ; pos ← pos + 1`}
            />
            <p>
              <strong>Complexité :</strong> Temps = <strong>Θ(n · max)</strong> (double boucle <code>max × n</code> +
              remplissage <code>n + max</code>). Espace auxiliaire = <strong>Θ(max)</strong> (tableau <code>C[1..max]</code>).
            </p>
          </div>
        ),
      },
      {
        title: 'Algorithme 2 (Récursif avec tableau auxiliaire A) — Pire cas Θ(n · max)',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-cyan-200"
              code={`Procédure TriRec(T, A, deb, n, v, max)
  Si deb > n OU v > max alors retourner
  nv ← 0
  Pour i de deb à n faire
    Si T[i] = v alors nv ← nv + 1
  Pour k de 0 à nv - 1 faire A[deb + k] ← v
  pos ← deb + nv
  Pour i de deb à n faire
    Si T[i] > v alors A[pos] ← T[i] ; pos ← pos + 1
  Pour i de deb à n faire
    T[i] ← A[i] ; A[i] ← 0
  TriRec(T, A, deb + nv, n, v + 1, max)
// Appel : TriRec(T, A, 1, n, 1, max)`}
            />
            <p>
              <strong>Complexité :</strong> Au pire cas (tous les éléments valent <code>max</code>), <code>deb</code>{' '}
              reste à <code>1</code> pendant <code>max</code> appels, chacun coûtant Θ(n) ⇒ Temps{' '}
              <strong>Θ(n · max)</strong>, Espace <strong>Θ(n + max)</strong> (tableau <code>A[1..n]</code> + pile
              récursive jusqu’à <code>max</code>).
            </p>
          </div>
        ),
      },
      {
        title: 'Algorithme 3 (Itératif en 1 parcours) — Θ(n + max) & Discussion Ω(n log n)',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`Procédure TriDenombrement3(T, n, max)
  Pour v de 1 à max faire C[v] ← 0
  Pour i de 1 à n faire C[T[i]] ← C[T[i]] + 1
  pos ← 1
  Pour v de 1 à max faire
    Pour k de 1 à C[v] faire
      T[pos] ← v ; pos ← pos + 1`}
            />
            <ResultBanner>
              Temps : <strong>Θ(n + max)</strong> · Espace : <strong>Θ(max)</strong>. La borne inférieure du tri par
              comparaisons est <strong>Ω(n log₂ n)</strong>. L’Algo 3 peut faire mieux (linéaire Θ(n) si{' '}
              <code>max = O(n)</code>) car <strong>il n’effectue aucune comparaison entre éléments</strong> : il utilise
              directement les valeurs comme indices de tableau ! (En revanche, si <code>max ≫ n log n</code>, un tri
              fusion redevient préférable.)
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'asd3-f1-ex3',
    group: 'f1',
    moduleId: 'a1',
    ref: 'Feuille 1 · Ex 3',
    title: 'Recherche dichotomique : pseudo-code, récurrence C(n) & complexité',
    prompt: (
      <p>
        1) Écrire la recherche dichotomique de <code>x</code> dans une suite triée <code>S[1..n]</code> ; 2) Écrire
        une inégalité majorant <code>C(n)</code> en fonction de <code>C(n/2)</code> ; 3) Résoudre l’inégalité ; 4)
        Déduire la complexité.
      </p>
    ),
    steps: [
      {
        title: 'Q1 — Pseudo-code itératif de la recherche dichotomique',
        body: (
          <ExCode
            color="text-sky-200"
            code={`Fonction Dichotomie(S, n, x) -> booléen
  g ← 1 ; d ← n
  Tant que g <= d faire
    m ← (g + d) div 2
    Si S[m] = x alors retourner Vrai
    Sinon si x < S[m] alors d ← m - 1
    Sinon g ← m + 1
  retourner Faux`}
          />
        ),
      },
      {
        title: 'Q2, Q3 & Q4 — Récurrence, résolution et complexité O(log n)',
        body: (
          <div className="space-y-2">
            <p>
              À chaque tour, 1 comparaison à trois issues (ou au plus 2 comparaisons booléennes <code>=</code> et{' '}
              <code>&lt;</code>) réduit la taille restante à au plus <MathFormula tex="\lfloor n/2 \rfloor" /> :
            </p>
            <MathFormula
              block
              tex="C(n) \le C\!\left(\lfloor n/2 \rfloor\right) + 1 \quad (C(1) = 1)"
            />
            <p>
              En déroulant <MathFormula tex="k" /> fois (pour <MathFormula tex="n = 2^k" />, soit{' '}
              <MathFormula tex="k = \log_2 n" />) :
            </p>
            <MathFormula
              block
              tex="C(n) \le C\!\left(\frac{n}{2^k}\right) + k = C(1) + \log_2 n = 1 + \log_2 n"
            />
            <ResultBanner>
              Dans le cas général, <MathFormula tex="C(n) \le \lfloor \log_2 n \rfloor + 1" /> (ou{' '}
              <MathFormula tex="2\lfloor \log_2 n \rfloor + 1" /> en comptant deux tests par itération). Chaque itération
              effectuant un nombre constant d’opérations, la complexité est <strong>O(log n)</strong> !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  // ==================== FEUILLE 2 ====================
  {
    id: 'asd3-f2-ex1',
    group: 'f2',
    moduleId: 'a1',
    ref: 'Feuille 2 · Ex 1',
    title: 'Parcours préfixe de la Figure 1 & coût d’une action locale',
    prompt: (
      <p>
        1) Donner le parcours préfixe de la Figure 1 (<code>((c*(a+b))−(a−d))</code>). 2) Pour un arbre quelconque à{' '}
        <code>n</code> nœuds, quelle est la complexité si l’action dans chaque nœud consiste à : (a) compter jusqu’à 64,
        (b) compter jusqu’à <code>n</code> ?
      </p>
    ),
    steps: [
      {
        title: 'Q1 — Parcours préfixe (Racine → Gauche → Droite)',
        body: (
          <ResultBanner>
            Parcours préfixe : <code>− * c + a b − a d</code>
          </ResultBanner>
        ),
      },
      {
        title: 'Q2 — Complexité selon l’action locale dans chaque nœud',
        body: (
          <div className="space-y-2">
            <p>
              Un parcours préfixe visite chaque nœud exactement <strong>1 fois</strong> et chaque arête 1 fois (il y a{' '}
              <code>n − 1</code> arêtes dans un arbre à <code>n</code> nœuds).
            </p>
            <p>
              • <strong>(a) Compter jusqu’à 64 :</strong> 64 est une constante ⇒ coût <code>O(1)</code> par nœud ⇒
              complexité totale <strong>Θ(n)</strong>.
            </p>
            <p>
              • <strong>(b) Compter jusqu’à n :</strong> coût <code>Θ(n)</code> dans chacun des <code>n</code> nœuds ⇒
              complexité totale <strong>Θ(n²)</strong> !
            </p>
          </div>
        ),
      },
    ],
  },
  {
    id: 'asd3-f2-ex2',
    group: 'f2',
    moduleId: 'a1',
    ref: 'Feuille 2 · Ex 2',
    title: 'Parcours préfixe/symétrique/suffixe & affichage d’expression parenthésée',
    prompt: (
      <p>
        1) Écrire les algorithmes récursifs de parcours préfixe, symétrique et suffixe pour un arbre binaire + leurs
        complexités. 2) Écrire l’algorithme affichant l’expression arithmétique parenthésée (ex.{' '}
        <code>((c*(a+b))−(a−d))</code>) et donner sa complexité.
      </p>
    ),
    steps: [
      {
        title: 'Q1 — Les 3 parcours récursifs (chacun en Θ(n))',
        body: (
          <ExCode
            color="text-sky-200"
            code={`Procédure Prefixe(A)          Procédure Symetrique(A)       Procédure Suffixe(A)
  Si A ≠ VIDE alors              Si A ≠ VIDE alors              Si A ≠ VIDE alors
    Afficher(A.val)                Symetrique(A.gauche)           Suffixe(A.gauche)
    Prefixe(A.gauche)              Afficher(A.val)                Suffixe(A.droit)
    Prefixe(A.droit)               Symetrique(A.droit)            Afficher(A.val)
// Complexité des 3 algorithmes : Θ(n) (chaque nœud visité une seule fois en O(1)).`}
          />
        ),
      },
      {
        title: 'Q2 — Affichage de l’expression parenthésée — Θ(n)',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`Procédure AfficherExpression(A)
  Si A = VIDE alors retourner
  Si A.gauche = VIDE ET A.droit = VIDE alors
    Afficher(A.val)                  // Feuille : pas de parenthèses !
  Sinon
    Afficher("(")
    AfficherExpression(A.gauche)
    Afficher(A.val)
    AfficherExpression(A.droit)
    Afficher(")")`}
            />
            <p>
              <strong>Complexité :</strong> chaque nœud est appelé 1 fois et effectue O(1) affichages ⇒{' '}
              <strong>Θ(n)</strong> !
            </p>
          </div>
        ),
      },
    ],
  },
  {
    id: 'asd3-f2-ex3',
    group: 'f2',
    moduleId: 'a1',
    ref: 'Feuille 2 · Ex 3',
    title: 'Calculer toutes les hauteurs & tester la propriété Sympa en 1 seul parcours',
    prompt: (
      <p>
        1) Écrire <code>Hauteurs(A)</code> stockant dans <code>B.hauteur</code> la hauteur de chaque sous-arbre{' '}
        <code>B</code>. 2) Modifier l’algorithme pour retourner le booléen <code>Sympa</code> vrai ssi pour tout
        sous-arbre <code>B</code>, <code>hauteur(G(B)) ≤ hauteur(D(B))</code>, toujours en un seul parcours.
      </p>
    ),
    steps: [
      {
        title: 'Q1 — Hauteurs(A) en un seul parcours post-ordre Θ(n)',
        body: (
          <ExCode
            color="text-sky-200"
            code={`// Convention : hauteur(VIDE) = -1, hauteur(feuille) = 0
Procédure Hauteurs(A)
  Si A = VIDE alors retourner
  Hauteurs(A.gauche)
  Hauteurs(A.droit)
  hG ← si A.gauche = VIDE alors -1 sinon A.gauche.hauteur
  hD ← si A.droit  = VIDE alors -1 sinon A.droit.hauteur
  A.hauteur ← 1 + max(hG, hD)`}
          />
        ),
      },
      {
        title: 'Q2 — HauteursSympa(A) retournant le booléen Sympa en Θ(n)',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`Fonction HauteursSympa(A) -> booléen
  Si A = VIDE alors retourner Vrai
  sG ← HauteursSympa(A.gauche)
  sD ← HauteursSympa(A.droit)
  hG ← si A.gauche = VIDE alors -1 sinon A.gauche.hauteur
  hD ← si A.droit  = VIDE alors -1 sinon A.droit.hauteur
  A.hauteur ← 1 + max(hG, hD)
  retourner sG ET sD ET (hG <= hD)`}
            />
            <p>
              <strong>Point clé (note importante du sujet) :</strong> il faut appeler récursivement sur les deux fils
              (sans court-circuit avant le calcul des hauteurs si on veut tous les <code>B.hauteur</code> remplis !),
              puis combiner en O(1) ⇒ <strong>Θ(n)</strong> !
            </p>
          </div>
        ),
      },
    ],
  },
  {
    id: 'asd3-f2-ex4',
    group: 'f2',
    moduleId: 'a1',
    ref: 'Feuille 2 · Ex 4',
    title: 'Parcours en profondeur préfixe itératif (arité arbitraire)',
    prompt: (
      <p>
        Écrire une variante <strong>itérative</strong> du parcours en profondeur préfixe sur un arbre dont le nombre de
        fils par nœud interne est arbitraire, et calculer sa complexité.
      </p>
    ),
    steps: [
      {
        title: 'Algorithme itératif avec Pile LIFO & Complexité Θ(n)',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`Procédure PrefixeIteratif(A)
  Si A = VIDE alors retourner
  P ← PileVide()
  Empiler(P, A)
  Tant que NON EstVide(P) faire
    u ← Dépiler(P)
    Traiter(u)
    // Empiler les fils de DROITE à GAUCHE pour dépiler le 1er fils en premier !
    Pour i de u.nbFils à 1 pas -1 faire
      Empiler(P, u.fils[i])`}
            />
            <ResultBanner>
              <strong>Complexité :</strong> chaque nœud de l’arbre est empilé 1 fois et dépilé 1 fois (coût O(1) par
              opération de pile). Comme la somme des <code>u.nbFils</code> sur tout l’arbre vaut <code>n − 1</code>, la
              complexité est exactement <strong>Θ(n)</strong> !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
];
