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
import { DagNoirVsVoitRougeSvg, GraphRepSvg } from '../Asd3SheetVisuals';

export const Asd3Sheet4: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    <ChapterTldr
      subject="asd3"
      what="Représenter un graphe (matrice vs listes), trouver les plus courts chemins non pondérés (BFS), propager des infos dans un DAG en 1 DFS et tester une suite de degrés (Havel-Hakimi)."
      why="Modéliser tout réseau (routes, dépendances de tâches, liens sociaux) et résoudre les requêtes en temps linéaire Θ(n + m)."
      example="Sur un réseau de métro non pondéré, un BFS (file FIFO) trouve le trajet avec le moins de stations ; pour tester si [3, 3, 1, 1] est un graphe valide, Havel-Hakimi échoue en 2 étapes sur un degré négatif."
    />

    {/* 01 - Représentations & BFS/DFS */}
    <SectionHeading
      id="a4-rep"
      num="01"
      title="Représentations de graphes, degré entrant et parcours BFS / DFS"
      subtitle="Feuille 6 Exercices 1 et 2 — Choisir entre matrice et listes d’adjacence et maîtriser le BFS."
    />

    <CourseBlock title="Pourquoi le choix de représentation change-t-il radicalement la complexité ?">
      <p>
        Un graphe orienté ou non orienté <MathFormula tex="G = (S, A)" /> comporte <MathFormula tex="n = |S|" />{' '}
        sommets et <MathFormula tex="m = |A|" /> arcs (ou arêtes). En mémoire, deux représentations classiques
        s’opposent : la <strong>matrice d’adjacence</strong>, qui stocke un tableau booléen de taille{' '}
        <MathFormula tex="n \times n" />, et les <strong>listes d’adjacence</strong>, qui associent à chaque sommet la
        liste chaînée de ses successeurs directs.
      </p>
      <p>
        Dans un graphe <strong>creux</strong> (la majorité des graphes réels, où <MathFormula tex="m \ll n^2" />), les
        listes d’adjacence économisent énormément de mémoire et rendent les parcours linéaires en{' '}
        <MathFormula tex="\Theta(n + m)" />. En contrepartie, connaître les arcs qui <em>entrent</em> dans un sommet{' '}
        <code>v</code> impose de parcourir toutes les listes de successeurs (car on ne stocke que les arcs sortants).
      </p>
    </CourseBlock>

    <GraphRepSvg />

    <SheetTable
      headers={['Opération sur G = (S, A)', 'Matrice d’adjacence', 'Listes d’adjacence (successeurs)']}
      monoCols={[1, 2]}
      rows={[
        ['Espace mémoire occupé', 'Θ(n²)', 'Θ(n + m)'],
        ['Tester l’existence de l’arc (u, v)', 'O(1)', 'O(d⁺(u))'],
        ['Calculer le degré sortant d⁺(v)', 'Θ(n) (ligne v)', 'O(d⁺(v)) (ou O(1) si taille stockée)'],
        [
          'Calculer le degré entrant d⁻(v) d’un sommet',
          <Cloze key="dm" active={cloze}>Θ(n) (colonne v)</Cloze>,
          <Cloze key="dl" active={cloze}>Θ(n + m) (toutes les listes)</Cloze>,
        ],
        [
          'Calculer d⁻(v) pour TOUS les sommets',
          'Θ(n²)',
          <Cloze key="dall" active={cloze}>Θ(n + m) (1 seul passage + tableau)</Cloze>,
        ],
        [
          'Effectuer un parcours BFS ou DFS complet',
          <Cloze key="bm" active={cloze}>Θ(n²)</Cloze>,
          <Cloze key="bl" active={cloze}>Θ(n + m)</Cloze>,
        ],
      ]}
    />

    <KeyPointsList
      title="Comment choisir entre parcours en largeur (BFS) et parcours en profondeur (DFS) ?"
      items={[
        {
          lead: 'Parcours en largeur (BFS — File FIFO)',
          text: (
            <>
              Il explore les sommets couche par couche, à distance croissante (0, 1, 2, …) depuis la source{' '}
              <code>s₀</code>. C’est l’algorithme de référence pour calculer le{' '}
              <strong>plus court chemin en nombre d’arcs</strong> dans tout graphe non pondéré (Feuille 6, Ex. 2 Q1).
            </>
          ),
        },
        {
          lead: 'Parcours en profondeur (DFS — Pile ou Récursion)',
          text: (
            <>
              Il plonge le plus loin possible le long d’un chemin avant de revenir en arrière (post-ordre). C’est l’outil
              idéal pour détecter des cycles, établir un tri topologique, trouver les composantes connexes ou propager
              une propriété des successeurs vers les prédécesseurs dans un DAG en <MathFormula tex="\Theta(n + m)" />.
            </>
          ),
        },
      ]}
    />

    <WorkedExample
      tag="Feuille 6 · Exercice 2 (Q1)"
      title="Plus court chemin non pondéré par BFS (distance + reconstruction du chemin)"
      prompt={
        <p>
          Écrire l’algorithme BFS calculant depuis un sommet source <code>s₀</code> la distance minimale{' '}
          <code>dist[v]</code> (en nombre d’arcs) et le prédécesseur <code>pere[v]</code> pour reconstruire le plus
          court chemin vers n’importe quel sommet <code>t</code>.
        </p>
      }
    >
      <CodeBlock
        label="BFS — Plus court chemin non pondéré en Θ(n + m)"
        langColor="text-sky-200"
        code={`Procédure BFS_PlusCourtChemin(G, s0)
  Pour tout u ∈ S faire
    dist[u] ← +∞ ;  pere[u] ← NIL
  dist[s0] ← 0
  F ← FileVide() ;  Enfiler(F, s0)

  Tant que NON EstVide(F) faire
    u ← Defiler(F)
    Pour tout v ∈ succ(u) faire
      Si dist[v] = +∞ alors          // v découvert pour la 1re fois !
        dist[v] ← dist[u] + 1        // distance minimale garantie par la file FIFO
        pere[v] ← u
        Enfiler(F, v)

// Reconstruction du chemin s0 -> t : remonter pere[t], pere[pere[t]], ..., s0`}
      />
      <Callout type="trap" title="Piège classique : marquer le sommet à l’ENFILEMENT, jamais au défilement !">
        <p>
          Si l’on attend de défiler un sommet pour le marquer comme visité, il risque d’être enfilé plusieurs fois par
          différents voisins, ce qui dégrade la complexité et fausse les distances. En mettant à jour{' '}
          <code>dist[v] ← dist[u] + 1</code> <strong>dès la découverte</strong> (avant <code>Enfiler(F, v)</code>),
          chaque sommet est enfilé au plus une seule fois.
        </p>
      </Callout>
    </WorkedExample>

    {/* 02 - DAG : s.noir vs s.VoitRouge */}
    <SectionHeading
      id="a4-dag"
      num="02"
      title="Programmation sur un DAG en un unique DFS : s.noir contre s.VoitRouge"
      subtitle="Feuille 6 Exercice 2 et Feuille 10 Exercice 1 — Propagation en post-ordre sans recalcul."
    />

    <CourseBlock title="Pourquoi l’absence de circuits rend-elle le calcul linéaire ?">
      <p>
        Un <strong>DAG</strong> (<em>Directed Acyclic Graph</em>) est un graphe orienté qui ne contient aucun circuit.
        Lorsqu’un DFS visite un sommet <code>s</code> et explore récursivement ses successeurs <code>v</code>, aucun
        chemin issu de <code>v</code> ne peut jamais revenir vers <code>s</code>. Ainsi, dès qu’un successeur{' '}
        <code>v</code> est déjà marqué <code>visite[v] = Vrai</code>, sa valeur finale est{' '}
        <strong>définitivement calculée</strong> et peut être lue immédiatement en <code>O(1)</code>.
      </p>
      <p>
        <strong>Distinction critique en examen :</strong> lisez toujours si un chemin de longueur 0 (le sommet{' '}
        <code>s</code> lui-même) compte ou non !
      </p>
    </CourseBlock>

    <DagNoirVsVoitRougeSvg />

    <WorkedExample
      tag="Feuille 6 Ex. 2 vs Feuille 10 Ex. 1"
      title="Comparer côte à côte s.noir (lui-même inclus) et s.VoitRouge (au moins 1 arc)"
      prompt={
        <p>
          Comparer les deux algorithmes en un unique DFS sur un DAG : <code>s.noir</code> (existe-t-il un chemin{' '}
          <strong>éventuellement vide</strong> de <code>s</code> vers un sommet noir ?) contre{' '}
          <code>s.VoitRouge</code> (existe-t-il un chemin d’<strong>au moins un arc</strong> de <code>s</code> vers un
          sommet rouge ?).
        </p>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <CodeBlock
          label="Feuille 6 : s.noir (s inclus → longueur ≥ 0)"
          langColor="text-sky-200"
          code={`Procédure DFS_Noir(s)
  visite[s] ← Vrai
  s.noir ← (s.couleur = noir)   // s compte lui-même !
  Pour tout v ∈ succ(s) faire
    Si NON visite[v] alors
      DFS_Noir(v)
    Si v.noir alors
      s.noir ← Vrai`}
        />
        <CodeBlock
          label="Feuille 10 : s.VoitRouge (≥ 1 arc → s exclu)"
          langColor="text-teal-200"
          code={`Procédure DFS_VoitRouge(s)
  visite[s] ← Vrai
  s.VoitRouge ← Faux            // s ne compte PAS !
  Pour tout v ∈ succ(s) faire
    Si NON visite[v] alors
      DFS_VoitRouge(v)
    Si (v.couleur = rouge) OU v.VoitRouge alors
      s.VoitRouge ← Vrai`}
        />
      </div>
      <p className="text-xs sm:text-sm">
        Dans les deux cas, le programme principal initialise <code>visite[s] ← Faux</code> pour tout <code>s ∈ S</code>,
        puis lance le DFS sur chaque sommet non encore visité : chaque sommet et chaque arc n’est traversé qu’une seule
        fois ⇒ complexité garantie <MathFormula tex="\Theta(n + m)" />.
      </p>
    </WorkedExample>

    {/* 03 - Suites graphiques & Havel-Hakimi */}
    <SectionHeading
      id="a4-hh"
      num="03"
      title="Suites graphiques, lemme des poignées de main et Havel-Hakimi"
      subtitle="Feuille 6 Exercice 3 — Décider s’il existe un graphe simple correspondant à une liste de degrés."
    />

    <CourseBlock title="Condition nécessaire (parité) et théorème de Havel-Hakimi">
      <p>
        Une suite d’entiers <MathFormula tex="(d_1, d_2, \dots, d_n)" /> est dite <strong>graphique</strong> s’il existe
        un graphe non orienté <em>simple</em> (sans boucle ni arête multiple) possédant exactement ces degrés.
      </p>
      <p>
        Deux tests éliminatoires instantanés s’appliquent avant même de dérouler l’algorithme : (1) la somme des degrés
        doit être <strong>paire</strong> (lemme des poignées de main) ; (2) aucun degré ne peut dépasser{' '}
        <MathFormula tex="n - 1" /> (car un sommet a au plus <MathFormula tex="n - 1" /> autres sommets voisins).
        Attention : ces deux conditions sont <em>nécessaires mais non suffisantes</em> (contre-exemple :{' '}
        <code>3, 3, 1, 1</code> a une somme paire de 8 et <MathFormula tex="3 \le 3" />, mais n’est pas graphique !).
      </p>
    </CourseBlock>

    <div className="grid gap-3 md:grid-cols-2">
      <FormulaCard
        title="Lemme des poignées de main"
        tex="\sum_{v \in S} d(v) = 2m \quad (\text{toujours pair !})"
        cloze={cloze}
        accent="text-teal-700 dark:text-teal-400"
        note="Conséquence immédiate : dans tout graphe non orienté, le nombre de sommets de degré IMPAIR est forcément pair."
      />
      <FormulaCard
        title="Nombre d’arêtes d’un graphe simple / d’un arbre"
        tex="m_{\max} = \frac{n(n-1)}{2} \quad;\quad m_{\text{arbre}} = n - 1"
        cloze={cloze}
        accent="text-sky-700 dark:text-sky-400"
        note="Un arbre (connexe et acyclique) à n sommets possède toujours exactement n − 1 arêtes."
      />
    </div>

    <KeyPointsList
      title="Algorithme de Havel-Hakimi (à rédiger étape par étape en examen)"
      ordered
      items={[
        {
          lead: 'Tests rapides (parité et borne)',
          text: (
            <>
              Si <MathFormula tex="\sum d_i" /> est impaire ou si un degré dépasse <MathFormula tex="n - 1" />, répondre
              immédiatement <strong>NON</strong>.
            </>
          ),
        },
        {
          lead: 'Tri décroissant et extraction du maximum d',
          text: 'Trier la suite par ordre décroissant et retirer son premier élément d.',
        },
        {
          lead: 'Condition d’arrêt',
          text: 'Si d = 0, tous les degrés restants valent 0 ⇒ répondre OUI (suite graphique). Si d dépasse le nombre d’éléments restants ⇒ répondre NON.',
        },
        {
          lead: 'Connexion aux d plus grands voisins',
          text: 'Soustraire 1 aux d éléments qui suivent immédiatement. Si un élément devient strictement négatif (< 0), répondre NON ; sinon, trier à nouveau et recommencer à l’étape 2.',
        },
      ]}
    />

    <CodeBlock
      label="Pseudo-code complet de Havel-Hakimi — Décider si D est graphique"
      langColor="text-teal-200"
      code={`Fonction EstGraphique(D) -> booléen
  Tant que Vrai faire
    TrierDecroissant(D)
    Si D est vide OU D[1] = 0 alors retourner Vrai
    d ← RetirerPremier(D)
    Si d > taille(D) alors retourner Faux
    Pour i de 1 à d faire
      D[i] ← D[i] - 1
      Si D[i] < 0 alors retourner Faux`}
    />

    <MiniExercise
      title="Appliquer Havel-Hakimi sur deux suites de la Feuille 6 (Exercice 3)"
      prompt={
        <p>
          Déterminer si les suites <code>b) 3, 3, 1, 1</code> et <code>d) 4, 2, 1, 1, 1, 1</code> sont graphiques en
          détaillant chaque itération.
        </p>
      }
      solution={
        <div className="space-y-2">
          <p>
            <strong>Suite b) <code>3, 3, 1, 1</code> :</strong> somme = 8 (paire). Retirer <code>3</code> et décrémenter
            les 3 suivants ⇒ <code>2, 0, 0</code>. Retirer <code>2</code> et décrémenter les 2 suivants ⇒{' '}
            <code>−1, −1</code> &lt; 0 ⇒ <strong>NON graphique</strong>.
          </p>
          <p>
            <strong>Suite d) <code>4, 2, 1, 1, 1, 1</code> :</strong> somme = 10 (paire). Retirer <code>4</code> et
            décrémenter les 4 suivants ⇒ <code>1, 0, 0, 0, 1</code> → tri ⇒ <code>1, 1, 0, 0, 0</code>. Retirer{' '}
            <code>1</code> et décrémenter le suivant ⇒ <code>0, 0, 0, 0</code> ⇒ <strong>OUI, graphique</strong>.
          </p>
        </div>
      }
    />

    <Callout type="exam" title="Checklist réflexe d’examen — Chapitre 4 (Graphes & DAG)">
      <ul className="list-disc pl-5 space-y-1">
        <li>Toujours préciser la structure utilisée avant de donner une complexité : <code>Θ(n + m)</code> en listes contre <code>Θ(n²)</code> en matrice.</li>
        <li>Sur un DAG, ne pas oublier la boucle externe <code>Pour tout s ∈ S : Si NON visite[s]</code> pour couvrir les sommets sources multiples ou déconnectés.</li>
        <li>Dans Havel-Hakimi, penser à <strong>re-trier par ordre décroissant</strong> après chaque soustraction !</li>
      </ul>
    </Callout>
  </div>
);
