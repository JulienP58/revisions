import { Asd3WorkedExercise } from './asd3ExTypes';
import { ExCode, ExTable, ResultBanner } from '../../exercises/exPrimitives';

export const ASD3_EX_F6_F7: Asd3WorkedExercise[] = [
  // ==================== FEUILLE 6 (GRAPHES) ====================
  {
    id: 'asd3-f6-ex1',
    group: 'f6',
    moduleId: 'a4',
    ref: 'Feuille 6 · Ex 1',
    title: 'Calcul du degré entrant d⁻(v) : Matrice vs Listes d’adjacence',
    prompt: (
      <div className="space-y-2">
        <p>
          Soit <code>G = (S, A)</code> un graphe orienté simple comportant <code>n</code> sommets et <code>m</code>{' '}
          arcs. Le <strong>degré entrant</strong> <code>d⁻(v)</code> d’un sommet <code>v</code> est le nombre d’arcs
          arrivant en <code>v</code>.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Écrire un algorithme calculant <code>d⁻(v)</code> lorsque <code>G</code> est représenté par une <strong>matrice d’adjacence</strong> <code>M</code>.</li>
          <li>Écrire un algorithme calculant <code>d⁻(v)</code> lorsque <code>G</code> est représenté par des <strong>listes d’adjacence</strong> (listes de successeurs <code>Adj</code>).</li>
          <li>Comparer leurs complexités et conclure sur la meilleure représentation selon la densité du graphe.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Les deux algorithmes & Comparaison des complexités',
        body: (
          <div className="space-y-2">
            <div className="grid gap-2 md:grid-cols-2">
              <ExCode
                label="Matrice d'adjacence M — Θ(n)"
                color="text-sky-200"
                code={`Fonction DegreEntrant_Mat(M, n, v) -> entier
  deg ← 0
  Pour u de 1 à n faire
    Si M[u][v] = 1 alors deg ← deg + 1
  retourner deg`}
              />
              <ExCode
                label="Listes d'adjacence Adj — Θ(n + m)"
                color="text-cyan-200"
                code={`Fonction DegreEntrant_List(Adj, n, v) -> entier
  deg ← 0
  Pour u de 1 à n faire
    Pour tout w ∈ Adj[u] faire
      Si w = v alors deg ← deg + 1
  retourner deg`}
              />
            </div>
            <ResultBanner>
              <strong>Conclusion :</strong> aucune représentation ne domine l’autre universellement ! Pour{' '}
              <code>d⁻(v)</code>, la <strong>matrice</strong> est en <strong>Θ(n)</strong> alors que les{' '}
              <strong>listes</strong> (qui stockent les successeurs) nécessitent de tout parcourir en{' '}
              <strong>Θ(n + m)</strong> : la matrice gagne dès que le graphe est dense (<code>m ≫ n</code>), mais les
              listes restent plus économes en mémoire Θ(n + m) et plus rapides pour BFS/DFS sur graphes creux !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'asd3-f6-ex2',
    group: 'f6',
    moduleId: 'a4',
    ref: 'Feuille 6 · Ex 2',
    title: 'DAG blanc/noir : Plus court chemin (BFS) & champ s.noir en un DFS',
    prompt: (
      <div className="space-y-2">
        <p>
          Soit <code>G = (S, A)</code> un graphe orienté sans circuits (<strong>DAG</strong>) dont chaque sommet est
          colorié en <code>blanc</code> ou en <code>noir</code>.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Proposer un algorithme trouvant un plus court chemin (en nombre minimal d’arcs/sommets) entre deux sommets <code>x</code> et <code>y</code>.</li>
          <li>Donner la complexité de cet algorithme selon que <code>G</code> est stocké en matrice d’adjacence ou en listes d’adjacence.</li>
          <li>Écrire un algorithme calculant en un <strong>unique DFS</strong>, pour tout sommet <code>s</code>, le booléen <code>s.noir</code> indiquant s’il existe un chemin (éventuellement vide) de <code>s</code> vers un sommet noir.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q1 & Q2 — Plus court chemin par BFS (File FIFO) & Complexités',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-sky-200"
              code={`Fonction PlusCourtChemin(G, x, y) -> entier
  Pour tout s ∈ S faire dist[s] ← -1
  dist[x] ← 0    // (ou 1 si l'on compte le nombre de sommets du chemin)
  F ← FileVide() ; Enfiler(F, x)
  Tant que NON EstVide(F) faire
    u ← Défiler(F)
    Si u = y alors retourner dist[y]   // (+ 1 pour nb de sommets)
    Pour tout v ∈ succ(u) faire
      Si dist[v] = -1 alors
        dist[v] ← dist[u] + 1
        Enfiler(F, v)`}
            />
            <p>
              <strong>Complexité :</strong> <strong>Θ(n²)</strong> en matrice d’adjacence ; <strong>Θ(n + m)</strong> en
              listes d’adjacence.
            </p>
          </div>
        ),
      },
      {
        title: 'Q3 — Calcul de s.noir pour tout s en un unique DFS — Θ(n + m)',
        body: (
          <ExCode
            color="text-emerald-200"
            code={`Procédure DFS_Noir(s)
  visite[s] ← Vrai
  s.noir ← (s.couleur = noir)
  Pour tout v ∈ succ(s) faire
    Si NON visite[v] alors DFS_Noir(v)
    Si v.noir alors s.noir ← Vrai

Procédure CalculerNoir(G)
  Pour tout s ∈ S faire visite[s] ← Faux
  Pour tout s ∈ S faire
    Si NON visite[s] alors DFS_Noir(s)
// Valide car G est un DAG (aucun cycle) ⇒ si visite[v] est Vrai, v.noir est définitif !`}
          />
        ),
      },
    ],
  },
  {
    id: 'asd3-f6-ex3',
    group: 'f6',
    moduleId: 'a4',
    ref: 'Feuille 6 · Ex 3',
    title: 'Suites graphiques (a à f) & Algorithme de Havel-Hakimi',
    prompt: (
      <div className="space-y-2">
        <p>
          Une suite décroissante d’entiers est dite <strong>graphique</strong> s’il existe un graphe non orienté simple
          (sans boucle ni arête multiple) dont les sommets ont exactement ces degrés.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>
            Déterminer lesquelles parmi les six suites suivantes sont graphiques : (a) <code>3, 3, 2, 1, 1</code> ·
            (b) <code>3, 3, 1, 1</code> · (c) <code>3, 3, 2, 2</code> · (d) <code>4, 2, 1, 1, 1, 1</code> ·
            (e) <code>5, 3, 2, 1, 1, 1</code> · (f) <code>5, 4, 3, 1, 1, 1, 1</code>.
          </li>
          <li>Écrire l’algorithme général de <strong>Havel-Hakimi</strong> décidant si une suite est graphique.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q1 — Verdict et trace Havel-Hakimi pour les 6 suites',
        body: (
          <ExTable
            headers={['Suite', 'Somme', 'Trace Havel-Hakimi', 'Graphique ?']}
            monoCols={[0, 1, 2]}
            rows={[
              ['a) 3, 3, 2, 1, 1', '10', '[2,1,0,1] → [2,1,1,0] → [0,0,0]', 'OUI'],
              ['b) 3, 3, 1, 1', '8', '[2,0,0] → [−1,−1] (négatif !)', 'NON'],
              ['c) 3, 3, 2, 2', '10', '[2,1,1] → [0,0] (K₄ − 1 arête)', 'OUI'],
              ['d) 4, 2, 1, 1, 1, 1', '10', '[1,0,0,0,1] → [1,1,0,0,0] → [0,0,0,0]', 'OUI'],
              ['e) 5, 3, 2, 1, 1, 1', '13', 'Somme IMPAIRE (viole ∑ d = 2m) !', 'NON'],
              ['f) 5, 4, 3, 1, 1, 1, 1', '16', '[3,2,0,0,0,1] → [3,2,1,0,0,0] → [1,0,−1,0,0]', 'NON'],
            ]}
          />
        ),
      },
      {
        title: 'Q2 — Algorithme de Havel-Hakimi',
        body: (
          <ExCode
            color="text-emerald-200"
            code={`Fonction EstGraphique(D) -> booléen   // D triée en ordre décroissant
  Tant que Vrai faire
    TrierDecroissant(D)
    Si D est vide OU D[1] = 0 alors retourner Vrai
    d ← RetirerPremier(D)
    Si d > taille(D) alors retourner Faux
    Pour i de 1 à d faire
      D[i] ← D[i] - 1
      Si D[i] < 0 alors retourner Faux`}
          />
        ),
      },
    ],
  },
];
