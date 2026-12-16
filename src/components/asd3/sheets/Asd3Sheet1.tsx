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
import { CountingSortSvg, DichoTraceSvg, TreeHeightDepthSvg } from '../Asd3SheetVisuals';

export const Asd3Sheet1: React.FC<{ cloze: boolean; onOpenCalc?: () => void }> = ({
  cloze,
  onOpenCalc,
}) => (
  <div className="space-y-8">
    <ChapterTldr
      subject="asd3"
      what="Mesurer le coût (temps et mémoire) des structures de base (tableaux, listes, hachage), trier sans comparaisons (dénombrement) et parcourir un arbre binaire en une seule passe."
      why="Savoir instantanément quelle structure choisir et éviter le piège classique des parcours d’arbres en O(n²) quand Θ(n) suffit."
      example="Sur 1 024 éléments triés, la dichotomie trouve une valeur en au plus 11 comparaisons ; sur des entiers de 1 à 100, le tri par dénombrement trie en Θ(n + 100) sans jamais comparer deux clés."
    />

    {/* 01 - Structures & Tableau des complexités */}
    <SectionHeading
      id="a1-structures"
      num="01"
      title="Complexités des structures de base et recherche dichotomique"
      subtitle="Feuille 1, exercices 1 et 3 — Tableau de référence au pire cas et preuve de la complexité logarithmique"
    />

    <CourseBlock title="Pourquoi comparer les structures de données fondamentales ?">
      <p>
        En algorithmique, le choix d’une structure de données dépend toujours des opérations que l’on souhaite exécuter
        le plus fréquemment sur un ensemble dynamique de clés : tester si l’ensemble est vide, insérer ou supprimer un
        élément, vérifier si une valeur est présente, ou encore extraire le minimum et le maximum. Aucune structure
        élémentaire n’est simultanément optimale sur toutes ces opérations.
      </p>
      <p>
        Un <strong>tableau non trié</strong> et une <strong>liste chaînée</strong> autorisent des ajouts immédiats en
        temps constant (à la fin du tableau ou en tête de liste), mais comme les clés ne suivent aucun ordre, toute
        recherche ou recherche d’extremum impose de parcourir l’ensemble des éléments en temps linéaire. À l’inverse, un{' '}
        <strong>tableau trié</strong> permet d’obtenir le minimum et le maximum instantanément aux extrémités{' '}
        <code>T[1]</code> et <code>T[n]</code> et accélère considérablement la recherche grâce à la dichotomie, mais
        chaque insertion ou suppression oblige à décaler potentiellement tous les autres éléments pour maintenir le tri.
      </p>
      <p>
        La <strong>table de hachage</strong> contourne ce problème en calculant directement l’emplacement d’une clé, ce
        qui offre des ajouts, suppressions et recherches en temps constant <em>en moyenne</em>. Toutefois, le hachage
        détruit complètement l’ordre entre les clés : trouver le minimum ou le maximum oblige à parcourir toute la
        collection en temps linéaire, et tester si une table de taille <code>B</code> est vide (sans compteur dédié)
        demande d’inspecter les <code>B</code> alvéoles. Tout l’enjeu des chapitres suivants sur les{' '}
        <strong>arbres équilibrés (AVL)</strong> sera précisément de garantir toutes ces opérations en temps
        logarithmique au pire cas.
      </p>
    </CourseBlock>

    <SheetTable
      headers={[
        'Structure de données',
        'Tester si vide',
        'Ajouter / Enlever',
        'Rechercher un élément',
        'Calculer Min / Max',
      ]}
      monoCols={[1, 2, 3, 4]}
      rows={[
        ['Tableau non trié', 'O(1)', 'O(1)* / O(n)', 'O(n)', 'O(n)'],
        [
          'Tableau trié',
          'O(1)',
          <Cloze key="tt1" active={cloze}>O(n) (décalages)</Cloze>,
          <Cloze key="tt2" active={cloze}>O(log n) (dichotomie)</Cloze>,
          <Cloze key="tt3" active={cloze}>O(1) (T[1] et T[n])</Cloze>,
        ],
        ['Liste chaînée', 'O(1)', 'O(1)* (en tête)', 'O(n)', 'O(n)'],
        [
          'Table de hachage (taille B)',
          <Cloze key="h1" active={cloze}>O(B)</Cloze>,
          'O(1) en moyenne',
          'O(1) en moyenne',
          <Cloze key="h2" active={cloze}>O(n) (non ordonnée)</Cloze>,
        ],
        [
          'Objectif du cours : arbre équilibré (AVL)',
          'O(1)',
          'O(log n)',
          'O(log n)',
          'O(log n)',
        ],
      ]}
    />
    <p className="text-xs text-zinc-500 dark:text-zinc-400">
      * Sans test d’appartenance préalable. En algorithmique, les logarithmes sont toujours exprimés en base 2 (
      <MathFormula tex="\log_2 n" />).
    </p>

    <CourseBlock title="Intuition de la recherche dichotomique et borne inférieure des tris par comparaisons">
      <p>
        Sur un tableau trié de taille <code>n</code>, la <strong>recherche dichotomique</strong> compare la valeur
        cherchée à l’élément situé au milieu de l’intervalle courant. Si l’élément n’est pas trouvé, la comparaison
        indique de quel côté poursuivre : on élimine donc d’un seul coup au moins la moitié des éléments restants. Le
        nombre maximal de comparaisons décroît ainsi selon une récurrence logarithmique.
      </p>
      <p>
        En parallèle, tout algorithme de tri qui ne s’appuie que sur des <strong>comparaisons deux à deux</strong> entre
        éléments peut être modélisé par un arbre de décision binaire. Puisqu’il existe <MathFormula tex="n!" />{' '}
        permutations possibles en entrée et que chacune doit aboutir à une feuille distincte, un arbre binaire de
        hauteur <code>h</code> (qui possède au plus <MathFormula tex="2^h" /> feuilles) doit nécessairement vérifier{' '}
        <MathFormula tex="2^h \ge n!" />. D’après l’approximation de Stirling, cela impose une borne inférieure
        incontournable en <MathFormula tex="\Omega(n \log_2 n)" /> comparaisons au pire cas.
      </p>
    </CourseBlock>

    <div className="grid gap-3 md:grid-cols-2">
      <FormulaCard
        title="Récurrence de la recherche dichotomique"
        tex="C(n) \le C\!\left(\lfloor n/2 \rfloor\right) + 1, \quad C(1)=1 \;\implies\; C(n) \le \lfloor \log_2 n \rfloor + 1 = O(\log n)"
        cloze={cloze}
        accent="text-sky-700 dark:text-sky-400"
        note="Chaque comparaison élimine au moins la moitié des éléments restants, ce qui garantit un nombre logarithmique d’étapes."
      />
      <FormulaCard
        title="Borne inférieure du tri par comparaisons"
        tex="h \ge \lceil \log_2(n!) \rceil = \Omega(n \log_2 n)"
        cloze={cloze}
        accent="text-indigo-700 dark:text-indigo-400"
        note="Un arbre de décision binaire doit distinguer les n! permutations possibles : aucun tri par comparaisons ne peut faire mieux que Ω(n log n) au pire cas."
      />
    </div>

    <DichoTraceSvg />

    <CodeBlock
      label="Recherche dichotomique itérative — O(log n) temps, O(1) espace"
      langColor="text-sky-200"
      code={`Fonction RechercheDicho(T[1..n], x) -> entier   // renvoie l'indice ou -1
  g ← 1 ;  d ← n
  Tant que g <= d faire
    m ← (g + d) div 2
    Si T[m] = x alors retourner m
    Sinon si x < T[m] alors d ← m - 1
    Sinon g ← m + 1
  retourner -1`}
    />

    <KeyPointsList
      title="Comment choisir sa structure en pratique ?"
      items={[
        {
          lead: 'Tableau trié',
          text: 'À privilégier lorsque les données sont statiques (peu ou pas d’insertions), car la recherche dichotomique et l’accès aux extrema sont excellents.',
        },
        {
          lead: 'Table de hachage',
          text: 'Idéale pour un dictionnaire pur (tester une présence ou associer une valeur à une clé en temps constant en moyenne), dès lors que l’on n’a pas besoin d’ordre ni de minimum ou maximum.',
        },
        {
          lead: 'Arbre équilibré (AVL)',
          text: 'Indispensable lorsque l’on a besoin à la fois de modifications fréquentes, de recherches garanties rapides au pire cas et de requêtes d’ordre (minimum, maximum, successeur).',
        },
      ]}
    />

    {/* 02 - Tri par dénombrement */}
    <SectionHeading
      id="a1-denombrement"
      num="02"
      title="Tri par dénombrement : trois algorithmes face à la borne Ω(n log n)"
      subtitle="Feuille 1, exercice 2 — Trier un tableau T[1..n] d’entiers compris entre 1 et max sans aucune comparaison entre clés"
    />

    <CourseBlock title="Principe du tri par dénombrement et comparaison de trois variantes">
      <p>
        Supposons que l’on souhaite trier un tableau <code>T[1..n]</code> dont on sait par avance que toutes les valeurs
        sont des entiers appartenant à l’intervalle <code>[1..max]</code>. Plutôt que de comparer les éléments entre
        eux, l’idée du <strong>tri par dénombrement</strong> consiste à compter le nombre d’occurrences de chaque entier{' '}
        <code>v</code> compris entre <code>1</code> et <code>max</code>, puis à réécrire dans <code>T</code> chaque
        valeur <code>v</code> exactement autant de fois qu’elle est apparue.
      </p>
      <p>
        La Feuille 1 (exercice 2) compare trois manières d’implémenter cette idée, et montre à quel point l’organisation
        des parcours bouleverse la complexité temporelle :
      </p>
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          <strong>Algorithme 1 (itératif naïf) :</strong> pour chaque valeur <code>v</code> de <code>1</code> à{' '}
          <code>max</code>, on parcourt tout le tableau <code>T</code> afin de compter le nombre d’occurrences{' '}
          <code>nb[v]</code>, avant de remplir <code>T</code>. Comme on effectue <code>max</code> parcours complets d’un
          tableau de taille <code>n</code>, la complexité atteint <MathFormula tex="\Theta(n \cdot \text{max})" />.
        </li>
        <li>
          <strong>Algorithme 2 (récursif avec tableau auxiliaire A) :</strong> à chaque étape pour une valeur{' '}
          <code>v</code>, l’algorithme compte les occurrences de <code>v</code>, les écrit dans un tableau auxiliaire{' '}
          <code>A</code>, recopie les éléments strictement supérieurs à <code>v</code> dans <code>A</code>, transfère{' '}
          <code>A</code> dans <code>T</code>, vide <code>A</code> puis s’appelle récursivement. Ces recopies répétées
          maintiennent un coût temporel en <MathFormula tex="\Theta(n \cdot \text{max})" /> tout en augmentant l’espace
          auxiliaire à <MathFormula tex="\Theta(n + \text{max})" />.
        </li>
        <li>
          <strong>Algorithme 3 (itératif optimal) :</strong> on initialise un tableau de compteurs <code>C[1..max]</code>{' '}
          à zéro, puis on effectue <strong>un seul parcours</strong> de <code>T</code> au cours duquel chaque élément{' '}
          <code>T[i]</code> incrémente directement sa propre case <code>C[T[i]]</code>. Il ne reste plus qu’à parcourir{' '}
          <code>C</code> de <code>1</code> à <code>max</code> pour réécrire les valeurs dans <code>T</code>. Les deux
          boucles s’additionnent au lieu de se multiplier, ce qui donne une complexité optimale en{' '}
          <MathFormula tex="\Theta(n + \text{max})" />.
        </li>
      </ul>
    </CourseBlock>

    <SheetTable
      headers={['Variante (Feuille 1, exercice 2)', 'Principe de fonctionnement', 'Temps (pire cas)', 'Espace auxiliaire']}
      monoCols={[2, 3]}
      rows={[
        [
          'Algorithme 1 (itératif naïf)',
          'Pour chaque valeur v de 1 à max, parcourir tout le tableau T pour compter nb[v], puis remplir T.',
          <Cloze key="d1" active={cloze}>Θ(n · max)</Cloze>,
          'Θ(max)',
        ],
        [
          'Algorithme 2 (récursif avec tableau A)',
          'Compter les v, écrire les v dans A, recopier les éléments strictement supérieurs à v dans A, recopier A dans T, vider A et récurser.',
          <Cloze key="d2" active={cloze}>Θ(n · max)</Cloze>,
          'Θ(n + max)',
        ],
        [
          'Algorithme 3 (itératif optimal)',
          'Effectuer un seul parcours de T pour incrémenter C[T[i]], puis reconstruire T en parcourant C[1..max].',
          <Cloze key="d3" active={cloze}>Θ(n + max)</Cloze>,
          'Θ(max)',
        ],
      ]}
    />

    <CountingSortSvg />

    <CodeBlock
      label="Algorithme 3 — Tri par dénombrement optimal en Θ(n + max)"
      langColor="text-sky-200"
      code={`Procédure TriDenombrement(T[1..n], max)
  Pour v de 1 à max faire
    C[v] ← 0
  Pour i de 1 à n faire
    C[T[i]] ← C[T[i]] + 1
  k ← 1
  Pour v de 1 à max faire
    Pour j de 1 à C[v] faire
      T[k] ← v
      k ← k + 1`}
    />

    <Callout type="exam" title="Question classique d’examen : pourquoi l’algorithme 3 bat-il la borne Ω(n log n) ?">
      <p>
        Lorsque la valeur maximale reste proportionnelle à la taille du tableau (<code>max = O(n)</code>), l’algorithme 3
        s’exécute en temps linéaire <strong>Θ(n)</strong>, ce qui est asymptotiquement meilleur que{' '}
        <MathFormula tex="\Omega(n \log n)" />. Il n’y a pourtant aucune contradiction avec le théorème de la borne
        inférieure, car{' '}
        <Cloze active={cloze}>
          <strong>le tri par dénombrement n’est pas un tri par comparaisons</strong> : il exploite l’hypothèse forte que
          les clés sont des entiers bornés dans <code>[1..max]</code> afin d’indexer directement le tableau{' '}
          <code>C</code> en temps constant !
        </Cloze>{' '}
        En revanche, si <code>max</code> est très grand devant <MathFormula tex="n \log n" /> (par exemple si{' '}
        <code>max = n²</code>), le coût <MathFormula tex="\Theta(n + \text{max})" /> devient quadratique et bien moins
        performant qu’un tri fusion en <MathFormula tex="\Theta(n \log n)" />.
      </p>
    </Callout>

    {/* 03 - Arbres binaires & Parcours */}
    <SectionHeading
      id="a1-arbres"
      num="03"
      title="Arbres binaires, parcours et calculs en une seule passe"
      subtitle="Feuille 2, exercices 1 à 4 — Parcours préfixe, symétrique et suffixe, calcul des hauteurs et dérécursivation par pile"
    />

    <CourseBlock title="Conventions sur les arbres binaires et les trois parcours en profondeur">
      <p>
        Un <strong>arbre binaire</strong> est soit l’arbre vide (noté <code>VIDE</code>), soit une racine possédant un
        sous-arbre gauche <code>G</code> et un sous-arbre droit <code>D</code> qui sont eux-mêmes des arbres binaires. En
        ASD 3, il est impératif de retenir la convention de hauteur utilisée dans tous les exercices : la hauteur de
        l’arbre vide vaut <strong>−1</strong>, la hauteur d’une feuille (un nœud sans enfants) vaut <strong>0</strong>,
        et la hauteur d’un nœud interne vaut <MathFormula tex="1 + \max(h(G), h(D))" />.
      </p>
      <p>
        Un parcours en profondeur visite récursivement chaque nœud exactement une fois. On distingue trois ordres selon le
        moment où l’on traite la racine <code>r</code> par rapport à ses deux sous-arbres :
      </p>
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Parcours préfixe (racine, gauche, droite) :</strong> on traite la racine avant de descendre dans ses
          fils. Sur un arbre d’expression, il produit la notation polonaise préfixée (sans parenthèses).
        </li>
        <li>
          <strong>Parcours symétrique ou infixe (gauche, racine, droite) :</strong> on visite le sous-arbre gauche, puis
          on traite la racine, puis le sous-arbre droit. Il restitue l’ordre naturel d’une expression arithmétique et,
          dans le cas d’un arbre binaire de recherche, les valeurs en ordre croissant.
        </li>
        <li>
          <strong>Parcours suffixe ou postfixe (gauche, droite, racine) :</strong> on descend d’abord dans les deux
          sous-arbres, puis on traite la racine en remontant. C’est le parcours naturel dès que la valeur d’un nœud
          dépend des résultats déjà calculés sur ses enfants (évaluation d’une expression, calcul de hauteur ou de
          taille).
        </li>
      </ul>
    </CourseBlock>

    <TreeHeightDepthSvg />

    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/50 p-4 space-y-2.5">
        <p className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
          Figure 1 (Feuille 2) — Arbre de l’expression ((c * (a + b)) − (a − d))
        </p>
        <svg viewBox="0 0 320 185" className="w-full max-w-xs mx-auto">
          {/* Edges */}
          <g stroke="currentColor" strokeWidth="1.8" className="text-zinc-400 dark:text-zinc-600">
            <line x1="160" y1="24" x2="95" y2="68" />
            <line x1="160" y1="24" x2="235" y2="68" />
            <line x1="95" y1="68" x2="50" y2="115" />
            <line x1="95" y1="68" x2="135" y2="115" />
            <line x1="135" y1="115" x2="105" y2="160" />
            <line x1="135" y1="115" x2="165" y2="160" />
            <line x1="235" y1="68" x2="205" y2="115" />
            <line x1="235" y1="68" x2="265" y2="115" />
          </g>
          {/* Nodes */}
          {[
            [160, 24, '−', true],
            [95, 68, '*', true],
            [235, 68, '−', true],
            [50, 115, 'c', false],
            [135, 115, '+', true],
            [105, 160, 'a', false],
            [165, 160, 'b', false],
            [205, 115, 'a', false],
            [265, 115, 'd', false],
          ].map(([cx, cy, label, op], idx) => (
            <g key={idx}>
              <circle
                cx={cx as number}
                cy={cy as number}
                r="14"
                className={
                  op
                    ? 'fill-sky-600 stroke-sky-700'
                    : 'fill-white dark:fill-zinc-900 stroke-sky-500'
                }
                strokeWidth="2"
              />
              <text
                x={cx as number}
                y={(cy as number) + 4}
                textAnchor="middle"
                className={`font-mono text-xs font-bold ${
                  op ? 'fill-white' : 'fill-zinc-800 dark:fill-zinc-100'
                }`}
              >
                {label as string}
              </text>
            </g>
          ))}
        </svg>
        <div className="text-xs space-y-1 font-mono text-zinc-700 dark:text-zinc-300">
          <p>
            <strong>Préfixe :</strong> <Cloze active={cloze}>− * c + a b − a d</Cloze>
          </p>
          <p>
            <strong>Symétrique :</strong> c * a + b − a − d
          </p>
          <p>
            <strong>Suffixe :</strong> c a b + * a d − −
          </p>
        </div>
      </div>

      <Callout type="method" title="Le réflexe fondamental en ASD 3 : calculer en un seul parcours suffixe Θ(n)">
        <p>
          Comme le montre l’exercice 3 de la Feuille 2, il ne faut <strong>jamais</strong> appeler une fonction
          indépendante <code>Hauteur(B)</code> à l’intérieur de chaque nœud d’un parcours récursif : sur un arbre
          dégénéré en peigne, les hauteurs des sous-arbres sont recalculées encore et encore, ce qui fait exploser la
          complexité en <MathFormula tex="O(n^2)" />.
        </p>
        <p>
          La bonne méthode consiste à effectuer un <strong>unique parcours suffixe (post-ordre)</strong> :
        </p>
        <ul className="list-disc pl-4 space-y-1">
          <li>
            On applique la convention de base : <strong>hauteur(VIDE) = −1</strong> et{' '}
            <strong>hauteur(feuille) = 0</strong>.
          </li>
          <li>
            On résout d’abord récursivement les sous-arbres gauche et droit, ce qui renseigne leurs champs{' '}
            <code>hauteur</code>. En remontant, chaque nœud calcule en temps constant <strong>O(1)</strong> sa propre
            hauteur <code>1 + max(hG, hD)</code> ainsi que le booléen demandé (<code>Sympa</code>, <code>estPlein</code>,{' '}
            <code>estAVL</code> ou <code>nonDiscriminatoire</code>) qu’il retourne à son père.
          </li>
        </ul>
      </Callout>
    </div>

    <CourseBlock title="Dérécursiver un parcours préfixe à l’aide d’une pile explicite">
      <p>
        Dans l’exercice 4 de la Feuille 2, on souhaite parcourir un arbre d’arité arbitraire en ordre préfixe sans
        utiliser d’appel récursif. On simule alors la pile d’appels du programme avec une <strong>pile explicite</strong>{' '}
        (fonctionnement dernier entré, premier sorti). Après avoir dépilé et traité un nœud <code>u</code>, on empile
        ses enfants. Attention à l’ordre d’empilement : pour visiter le premier fils avant les suivants, il faut empiler
        les enfants <strong>de la droite vers la gauche</strong>, afin que le fils le plus à gauche se retrouve au
        sommet de la pile et soit dépilé immédiatement au tour suivant.
      </p>
    </CourseBlock>

    <WorkedExample
      tag="Feuille 2 · Exercices 3 et 4"
      title="Calcul des hauteurs et de la propriété Sympa en une passe, puis parcours préfixe itératif"
      prompt={
        <p>
          1) Écrire une fonction <code>HauteursSympa(A)</code> qui calcule le champ <code>B.hauteur</code> de chaque
          nœud <code>B</code> et retourne vrai si et seulement si l’arbre est « sympa » (c’est-à-dire si pour tout
          sous-arbre <code>B</code>, <MathFormula tex="h(G(B)) \le h(D(B))" />), le tout en un seul parcours linéaire.
          <br />
          2) Écrire la procédure itérative réalisant un parcours préfixe sur un arbre d’arité arbitraire.
        </p>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <CodeBlock
          label="Post-ordre Θ(n) — Hauteurs et propriété Sympa"
          langColor="text-sky-200"
          code={`Fonction HauteursSympa(A) -> booléen
  Si A = VIDE alors
    retourner Vrai
  sG ← HauteursSympa(A.gauche)
  sD ← HauteursSympa(A.droit)
  hG ← si A.gauche=VIDE alors -1 sinon A.gauche.hauteur
  hD ← si A.droit=VIDE  alors -1 sinon A.droit.hauteur
  A.hauteur ← 1 + max(hG, hD)
  retourner sG ET sD ET (hG <= hD)`}
        />
        <CodeBlock
          label="Préfixe itératif (Pile LIFO) — Θ(n)"
          langColor="text-cyan-200"
          code={`Procédure PrefixeIteratif(A)
  Si A = VIDE alors retourner
  P ← PileVide() ; Empiler(P, A)
  Tant que NON EstVide(P) faire
    u ← Dépiler(P)
    Traiter(u)
    Pour i de nbFils(u) à 1 pas -1 faire
      Empiler(P, u.fils[i])   // De droite à gauche !`}
        />
      </div>
      <p>
        Dans <code>HauteursSympa</code>, chaque nœud n’est visité qu’une seule fois et n’effectue qu’un nombre constant
        d’opérations après ses deux appels récursifs : la complexité totale est donc strictement linéaire en{' '}
        <strong>Θ(n)</strong>. De même, dans <code>PrefixeIteratif</code>, chaque nœud est empilé une fois et dépilé une
        fois, ce qui donne également une complexité en <strong>Θ(n)</strong>.
      </p>
    </WorkedExample>

    <MiniExercise
      title="Recherche dichotomique et complexité d’un parcours d’arbre"
      onOpenCalc={onOpenCalc}
      prompt={
        <p>
          1) Combien de comparaisons au maximum effectue une recherche dichotomique sur un tableau trié contenant{' '}
          <code>n = 1024</code> éléments (en utilisant la borne <MathFormula tex="C(n) \le \lfloor \log_2 n \rfloor + 1" />) ?
          <br />
          2) Quelle est la complexité d’un parcours préfixe d’un arbre à <code>n</code> nœuds lorsque le traitement
          effectué dans chaque nœud consiste à compter jusqu’à 64 ? Que devient cette complexité si le traitement dans
          chaque nœud consiste à compter jusqu’à <code>n</code> ?
        </p>
      }
      solution={
        <div className="space-y-1.5">
          <p>
            1) Comme <MathFormula tex="2^{10} = 1024" />, on a <MathFormula tex="\log_2(1024) = 10" />. La borne donne
            alors <MathFormula tex="10 + 1 = 11" />, donc la recherche dichotomique effectue au plus{' '}
            <strong>11 comparaisons</strong>.
          </p>
          <p>
            2) Un parcours visite chacun des <code>n</code> nœuds exactement une fois. Compter jusqu’à 64 est une
            opération en temps constant <MathFormula tex="O(1)" /> (indépendante de <code>n</code>), ce qui donne une
            complexité totale en <strong>Θ(n)</strong>. En revanche, compter jusqu’à <code>n</code> dans chacun des{' '}
            <code>n</code> nœuds coûte <MathFormula tex="\Theta(n)" /> par nœud, ce qui donne une complexité totale
            quadratique en <strong>Θ(n²)</strong>.
          </p>
        </div>
      }
    />

    <Callout type="exam" title="Checklist réflexe d’examen — Chapitre 1 (Complexité, Dénombrement & Arbres)">
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Tri par dénombrement (Θ(n + max)) :</strong> il ne contredit pas <code>Ω(n log n)</code> car il ne
          procède pas par comparaisons d’éléments — mais attention si <code>max</code> est gigantesque (ex. <code>max = n²</code>) !
        </li>
        <li>
          <strong>Hauteurs en 1 passe (Θ(n)) :</strong> toujours remonter <code>h = 1 + max(hG, hD)</code> en parcours
          <strong>suffixe</strong> (avec <code>h(VIDE) = −1</code> et <code>h(feuille) = 0</code>), jamais d’appels imbriqués à une fonction <code>Hauteur()</code> !
        </li>
        <li>
          <strong>Préfixe itératif par pile :</strong> empiler les fils de <strong>droite à gauche</strong> pour les
          dépiler de gauche à droite.
        </li>
      </ul>
    </Callout>
  </div>
);
