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
      <div className="space-y-2">
        <p>
          On considère quatre structures de données classiques contenant <code>n</code> éléments : un{' '}
          <strong>tableau non trié</strong>, un <strong>tableau trié</strong>, une <strong>liste chaînée</strong> et une{' '}
          <strong>table de hachage</strong> de <code>B</code> alvéoles.
        </p>
        <p>
          Pour chacune de ces structures, décrire l’algorithme optimal et sa complexité au pire cas (ou en moyenne pour
          le hachage) pour les quatre opérations suivantes :
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Tester si la structure est vide.</li>
          <li>Ajouter ou supprimer un élément.</li>
          <li>Rechercher la présence d’un élément donné.</li>
          <li>Calculer le minimum et le maximum.</li>
        </ol>
      </div>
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
      <div className="space-y-2">
        <p>
          Soit <code>T[1..n]</code> un tableau contenant <code>n</code> entiers compris entre <code>1</code> et une
          borne connue <code>max</code>. On étudie trois variantes du <strong>tri par dénombrement</strong> :
          l’Algorithme 1 (itératif, valeur par valeur), l’Algorithme 2 (récursif avec tableau auxiliaire <code>A</code>)
          et l’Algorithme 3 (itératif en un seul parcours de <code>T</code>).
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Écrire le pseudo-code de chacun des trois algorithmes.</li>
          <li>Calculer la complexité en temps et en espace auxiliaire de chaque variante.</li>
          <li>Discuter les performances de l’Algorithme 3 face à la borne inférieure du tri par comparaisons (<MathFormula tex="\Omega(n \log_2 n)" />).</li>
        </ol>
      </div>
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
      <div className="space-y-2">
        <p>
          On souhaite déterminer si une valeur <code>x</code> appartient à un tableau <code>S[1..n]</code> trié par
          ordre croissant, à l’aide d’une <strong>recherche dichotomique</strong>. On note <code>C(n)</code> le nombre
          maximal de comparaisons effectuées.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Écrire l’algorithme de recherche dichotomique de <code>x</code> dans <code>S[1..n]</code>.</li>
          <li>Établir une inégalité majorant <code>C(n)</code> en fonction de <code>C(⌊n/2⌋)</code>.</li>
          <li>Résoudre cette inégalité de récurrence.</li>
          <li>En déduire la complexité temporelle asymptotique de l’algorithme.</li>
        </ol>
      </div>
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
      <div className="space-y-2">
        <p>
          On considère l’arbre binaire d’expression arithmétique représentant <code>((c * (a + b)) − (a − d))</code>{' '}
          (Figure 1 de la Feuille 2).
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Donner la suite des étiquettes affichées par le <strong>parcours préfixe</strong> de cet arbre.</li>
          <li>
            Pour un arbre quelconque à <code>n</code> nœuds, quelle est la complexité d’un parcours préfixe si le
            traitement exécuté dans chaque nœud consiste à : (a) compter jusqu’à <code>64</code> ; (b) compter jusqu’à{' '}
            <code>n</code> ?
          </li>
        </ol>
      </div>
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
      <div className="space-y-2">
        <p>
          Soit <code>A</code> un arbre binaire à <code>n</code> nœuds représentant une expression arithmétique (opérateurs
          aux nœuds internes, variables aux feuilles).
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Écrire les algorithmes récursifs des parcours préfixe, symétrique et suffixe, et donner leurs complexités.</li>
          <li>Écrire un algorithme affichant l’expression arithmétique complètement parenthésée (par exemple <code>((c*(a+b))−(a−d))</code>) et préciser sa complexité.</li>
        </ol>
      </div>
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
      <div className="space-y-2">
        <p>
          Soit <code>A</code> un arbre binaire où chaque nœud <code>B</code> dispose d’un champ <code>B.hauteur</code>.
          On dit que <code>A</code> est <strong>sympa</strong> si, pour tout sous-arbre <code>B</code> de{' '}
          <code>A</code>, on a <code>hauteur(G(B)) ≤ hauteur(D(B))</code> (avec <code>hauteur(VIDE) = −1</code>).
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Écrire une procédure <code>Hauteurs(A)</code> qui calcule et stocke <code>B.hauteur</code> pour tous les nœuds en un seul parcours.</li>
          <li>Modifier cet algorithme pour écrire une fonction <code>HauteursSympa(A)</code> qui remplit toutes les hauteurs et retourne vrai si et seulement si l’arbre est sympa, toujours en un seul parcours <MathFormula tex="\Theta(n)" />.</li>
        </ol>
      </div>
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
      <div className="space-y-2">
        <p>
          On considère un arbre général à <code>n</code> nœuds dont chaque nœud interne possède un nombre arbitraire de
          fils (<code>u.fils[1..u.nbFils]</code>).
        </p>
        <p>
          Écrire une version <strong>itérative</strong> (sans récursion, à l’aide d’une pile) du parcours en profondeur
          préfixe de cet arbre, puis justifier sa complexité temporelle.
        </p>
      </div>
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
