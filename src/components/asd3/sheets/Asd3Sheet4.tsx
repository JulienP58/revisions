import React from 'react';
import {
  Callout,
  CodeBlock,
  CourseBlock,
  KeyPointsList,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { Cloze } from '../../Cloze';
import { MathFormula } from '../../MathText';

export const Asd3Sheet4: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 01 - Représentations & BFS/DFS */}
    <SectionHeading
      id="a4-rep"
      num="01"
      title="Représentations de graphes, degré entrant et parcours BFS / DFS"
      subtitle="Feuille 6 Exercices 1 et 2 — Choisir entre matrice d’adjacence et listes d’adjacence selon les opérations."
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
        Le choix entre ces deux structures dépend à la fois de la densité du graphe (un graphe creux vérifie{' '}
        <MathFormula tex="m \ll n^2" />) et des opérations fréquemment effectuées. En particulier, lorsque l’on utilise
        des listes de successeurs, connaître les arcs qui <em>sortent</em> d’un sommet est immédiat, tandis que trouver
        les arcs qui <em>entrent</em> dans ce sommet oblige à balayer l’ensemble du graphe.
      </p>
    </CourseBlock>

    <SheetTable
      headers={['Opération sur G = (S, A)', 'Matrice d’adjacence', 'Listes d’adjacence (successeurs)']}
      monoCols={[1, 2]}
      rows={[
        ['Espace mémoire occupé', 'Θ(n²)', 'Θ(n + m)'],
        ['Tester l’existence de l’arc (u, v)', 'O(1)', 'O(d⁺(u))'],
        ['Calculer le degré sortant d⁺(v)', 'Θ(n) (parcours de la ligne v)', 'O(d⁺(v)) (ou O(1) si la taille est stockée)'],
        [
          'Calculer le degré entrant d⁻(v)',
          <Cloze key="dm" active={cloze}>Θ(n) (parcours de la colonne v)</Cloze>,
          <Cloze key="dl" active={cloze}>Θ(n + m) (parcours de toutes les listes)</Cloze>,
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
          lead: 'Parcours en largeur (BFS, géré par une file FIFO)',
          text: (
            <>
              Il explore les sommets couche par couche, à distance croissante depuis le sommet de départ. C’est
              l’algorithme de référence pour calculer le <strong>plus court chemin en nombre d’arcs</strong> entre deux
              sommets dans tout graphe non pondéré (Feuille 6, Exercice 2, question 1).
            </>
          ),
        },
        {
          lead: 'Parcours en profondeur (DFS, géré par une pile ou par récursion)',
          text: (
            <>
              Il plonge le plus loin possible le long d’un chemin avant de revenir en arrière (post-ordre). Il est idéal
              pour détecter des cycles, établir un tri topologique ou propager une information des successeurs vers les
              prédécesseurs sur un graphe acyclique (DAG) en temps linéaire <MathFormula tex="\Theta(n + m)" />.
            </>
          ),
        },
      ]}
    />

    {/* 02 - DAG : s.noir vs s.VoitRouge */}
    <SectionHeading
      id="a4-dag"
      num="02"
      title="Programmation sur un DAG en un unique DFS : s.noir contre s.VoitRouge"
      subtitle="Feuille 6 Exercice 2 et Feuille 10 Exercice 1 — Maîtriser la propagation en post-ordre."
    />

    <CourseBlock title="Pourquoi l’absence de circuits rend-elle le calcul linéaire ?">
      <p>
        Un <strong>DAG</strong> (<em>Directed Acyclic Graph</em>) est un graphe orienté qui ne contient aucun circuit.
        Cette propriété structurelle est précieuse : lorsqu’un parcours en profondeur (DFS) visite un sommet{' '}
        <code>s</code> et explore récursivement chacun de ses successeurs <code>v</code>, il est mathématiquement
        impossible qu’un successeur <code>v</code> ramène vers <code>s</code>. Par conséquent, dès qu’un sommet{' '}
        <code>v</code> est déjà marqué comme visité, son calcul est intégralement terminé et sa valeur finale peut être
        réutilisée directement.
      </p>
      <p>
        En examen, il faut lire attentivement si le sommet <code>s</code> lui-même est inclus dans la propriété testée :
      </p>
      <ul className="list-disc pl-5 space-y-1.5 text-sm">
        <li>
          <strong>Propriété <code>s.noir</code> (Feuille 6) :</strong> le sommet <code>s</code> peut atteindre un sommet
          noir <em>y compris lui-même</em>. On initialise donc <code>s.noir</code> avec{' '}
          <code>(s.couleur = noir)</code> avant de parcourir ses successeurs.
        </li>
        <li>
          <strong>Propriété <code>s.VoitRouge</code> (Feuille 10) :</strong> le sommet <code>s</code> doit atteindre un
          sommet rouge <em>strictement différent de lui-même</em> (au moins un arc). On initialise donc{' '}
          <code>s.VoitRouge ← Faux</code>, puis on teste pour chaque successeur <code>v</code> si{' '}
          <code>v</code> est rouge <strong>ou</strong> si <code>v.VoitRouge</code> est vrai.
        </li>
      </ul>
    </CourseBlock>

    <WorkedExample
      tag="Feuille 10 · Exercice 1"
      title="Calculer s.VoitRouge pour tous les sommets d’un DAG en Θ(n + m)"
      prompt={
        <p>
          Dans un graphe orienté acyclique dont les sommets sont colorés en rouge ou en vert, concevoir un algorithme
          calculant pour chaque sommet <code>s</code> le booléen <code>s.VoitRouge</code>, vrai si et seulement s’il
          existe un chemin d’au moins un arc menant de <code>s</code> à un sommet rouge (autre que <code>s</code>{' '}
          lui-même). Justifier sa complexité.
        </p>
      }
    >
      <CodeBlock
        label="Unique parcours en profondeur post-ordre sur DAG — Θ(n + m)"
        langColor="text-teal-200"
        code={`Procédure DFS_VoitRouge(s)
  visite[s] ← Vrai
  s.VoitRouge ← Faux
  Pour tout v ∈ succ(s) faire
    Si NON visite[v] alors
      DFS_VoitRouge(v)
    // Ici, v est entièrement résolu grâce à l'absence de circuits
    Si (v.couleur = rouge) OU v.VoitRouge alors
      s.VoitRouge ← Vrai

Procédure CalculerVoitRouge(G)
  Pour tout s ∈ S faire
    visite[s] ← Faux
  Pour tout s ∈ S faire
    Si NON visite[s] alors
      DFS_VoitRouge(s)`}
      />
      <p>
        <strong>Analyse de la complexité :</strong> la boucle principale assure que même les sommets sans prédécesseurs
        ou situés dans des composantes déconnectées sont traités. Grâce au tableau booléen <code>visite</code>, chaque
        sommet n’est exploré qu’une seule fois et chaque arc n’est examiné qu’une seule fois dans la boucle{' '}
        <code>Pour tout v ∈ succ(s)</code>. Le coût total est donc exactement <MathFormula tex="\Theta(n + m)" /> avec
        des listes d’adjacence.
      </p>
    </WorkedExample>

    {/* 03 - Suites graphiques & Havel-Hakimi */}
    <SectionHeading
      id="a4-hh"
      num="03"
      title="Suites graphiques et algorithme glouton de Havel-Hakimi"
      subtitle="Feuille 6 Exercice 3 — Décider s’il existe un graphe simple correspondant à une liste de degrés."
    />

    <CourseBlock title="Qu’est-ce qu’une suite graphique et d’où vient la condition de parité ?">
      <p>
        Une suite d’entiers naturels <MathFormula tex="(d_1, d_2, \dots, d_n)" /> est dite <strong>graphique</strong>{' '}
        s’il existe au moins un graphe non orienté <em>simple</em> (sans boucle sur un sommet et sans arêtes multiples
        entre deux mêmes sommets) dont les sommets possèdent exactement ces degrés.
      </p>
      <p>
        Avant même de lancer un algorithme, le <strong>lemme des poignées de main</strong> fournit un test éliminatoire
        immédiat : chaque arête du graphe possède deux extrémités et augmente donc la somme totale des degrés de 2.
        Ainsi, on a toujours <MathFormula tex="\sum_{v \in S} d(v) = 2m" />. Si la somme des degrés proposés est{' '}
        <strong>impaire</strong>, la suite ne peut jamais être graphique. Attention toutefois : une somme paire est une
        condition <em>nécessaire mais pas suffisante</em>, comme le montre la suite <code>3, 3, 1, 1</code>.
      </p>
    </CourseBlock>

    <KeyPointsList
      title="Déroulement complet de l’algorithme de Havel-Hakimi"
      ordered
      items={[
        {
          lead: 'Vérification de parité',
          text: (
            <>
              Calculer la somme <MathFormula tex="\sum d_i" />. Si elle est impaire, répondre immédiatement{' '}
              <strong>NON</strong>.
            </>
          ),
        },
        {
          lead: 'Tri décroissant et extraction du maximum',
          text: (
            <>
              Trier la suite par ordre décroissant et retirer son premier élément <code>d</code> (le sommet de plus haut
              degré).
            </>
          ),
        },
        {
          lead: 'Tests d’arrêt immédiats',
          text: (
            <>
              Si <code>d = 0</code>, tous les degrés restants valent 0 et la suite est graphique (répondre{' '}
              <strong>OUI</strong>). Si <code>d</code> est strictement supérieur au nombre de sommets restants, il est
              impossible de relier ce sommet à autant de voisins distincts (répondre <strong>NON</strong>).
            </>
          ),
        },
        {
          lead: 'Connexion gloutonne aux d plus grands degrés restants',
          text: (
            <>
              Retrancher <code>1</code> à chacun des <code>d</code> éléments qui suivent immédiatement. Si l’un de ces
              nombres devient strictement négatif, la suite n’est pas graphique (répondre <strong>NON</strong>) ; sinon,
              recommencer à l’étape 2 sur la suite réduite.
            </>
          ),
        },
      ]}
    />

    <MiniExercise
      title="Appliquer Havel-Hakimi sur deux suites de la Feuille 6 (Exercice 3)"
      prompt={
        <p>
          Déterminer si les deux suites <code>b) 3, 3, 1, 1</code> et <code>d) 4, 2, 1, 1, 1, 1</code> sont graphiques
          en détaillant chaque itération de l’algorithme de Havel-Hakimi.
        </p>
      }
      solution={
        <div className="space-y-2">
          <p>
            <strong>Suite b) <code>3, 3, 1, 1</code> :</strong> la somme vaut 8 (paire). On retire le premier{' '}
            <code>3</code> et l’on soustrait 1 aux 3 éléments suivants, ce qui donne <code>2, 0, 0</code>. À l’étape
            suivante, on retire <code>2</code> et l’on soustrait 1 aux 2 éléments suivants, ce qui produit{' '}
            <code>−1, −1</code>. Comme un degré négatif apparaît, la suite n’est <strong>pas graphique</strong>.
          </p>
          <p>
            <strong>Suite d) <code>4, 2, 1, 1, 1, 1</code> :</strong> la somme vaut 10 (paire). On retire <code>4</code>{' '}
            et l’on décrémente les 4 suivants, obtenant <code>1, 0, 0, 0, 1</code>. Après tri décroissant, on obtient{' '}
            <code>1, 1, 0, 0, 0</code>. On retire <code>1</code> et l’on décrémente le suivant, ce qui conduit à{' '}
            <code>0, 0, 0, 0</code> : le premier élément vaut 0, donc la suite est <strong>graphique</strong>.
          </p>
        </div>
      }
    />
  </div>
);
