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
      <p>
        Dans un graphe orienté simple <code>G = (S, A)</code> à <code>n</code> sommets et <code>m</code> arcs, écrire
        deux algorithmes calculant le degré entrant <code>d⁻(v)</code> selon la représentation (matrice vs listes
        d’adjacence) et comparer leurs complexités.
      </p>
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
      <p>
        Soit <code>G = (S, A)</code> un DAG à sommets blancs/noirs : 1) Plus court chemin (nombre minimal de sommets)
        entre <code>x</code> et <code>y</code> ; 2) Complexité en matrice vs listes ; 3) En un unique DFS, calculer pour
        tout sommet <code>s</code> le booléen <code>s.noir</code> (existence d’un chemin de <code>s</code> à un sommet
        noir).
      </p>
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
    title: 'Suites graphiques (a à f) & Algorithme glouton de Havel-Hakimi',
    prompt: (
      <p>
        1) Parmi les 6 suites décroissantes (a) <code>3,3,2,1,1</code>, (b) <code>3,3,1,1</code>, (c){' '}
        <code>3,3,2,2</code>, (d) <code>4,2,1,1,1,1</code>, (e) <code>5,3,2,1,1,1</code>, (f){' '}
        <code>5,4,3,1,1,1,1</code>, lesquelles sont graphiques ? 2) Proposer l’algorithme glouton (Havel-Hakimi).
      </p>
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
        title: 'Q2 — Algorithme glouton de Havel-Hakimi',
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

  // ==================== FEUILLE 7 (GLOUTONS) ====================
  {
    id: 'asd3-f7-ex1',
    group: 'f7',
    moduleId: 'a5',
    ref: 'Feuille 7 · Ex 1',
    title: 'Location de voiture (sélection d’intervalles) : début vs fin croissante',
    prompt: (
      <p>
        Maximiser le nombre de clients ayant des intervalles <code>[d[j]..f[j]]</code> compatibles : 1–2) Glouton par{' '}
        <code>d[ ]</code> croissant : schéma + optimal ? 3–4) Glouton par <code>f[ ]</code> croissant : schéma +
        optimal ? 5) Détailler le test d’étape 3 le plus efficace et la complexité.
      </p>
    ),
    steps: [
      {
        title: 'Q1 & Q2 — Tri par début d[ ] croissant : NON optimal !',
        body: (
          <div className="space-y-2">
            <p>
              <strong>Condition générique étape 3 :</strong> « Si l’intervalle <code>j</code> ne chevauche aucun
              intervalle déjà dans <code>S</code> (<code>S ∪ {'{j}'}</code> sans conflit), alors{' '}
              <code>S ← S ∪ {'{j}'}</code> ».
            </p>
            <p>
              <strong>Contre-exemple :</strong> <code>c₁ = [5h, 23h]</code>, <code>c₂ = [6h, 8h]</code>,{' '}
              <code>c₃ = [9h, 11h]</code>. L’algorithme par début croissant choisit <code>c₁</code> seul (1 client),
              alors que <code>{'{c₂, c₃}'}</code> satisfait <strong>2 clients</strong> ⇒ NON optimal !
            </p>
          </div>
        ),
      },
      {
        title: 'Q3 & Q4 — Tri par fin f[ ] croissante : TOUJOURS optimal !',
        body: (
          <p>
            <strong>Preuve par argument d’échange :</strong> soit <code>j₁</code> l’intervalle finissant le plus tôt, et{' '}
            <code>O = {'{o₁, o₂, ..., o_k}'}</code> une solution optimale triée par fin croissante. Par définition,{' '}
            <code>f[j₁] ≤ f[o₁] ≤ d[o₂]</code>, donc on peut remplacer <code>o₁</code> par <code>j₁</code> dans{' '}
            <code>O</code> sans créer de conflit et en gardant la même taille <code>k</code> ! Par récurrence sur les
            intervalles restants après <code>f[j₁]</code>, le glouton produit toujours une solution de taille maximale.
          </p>
        ),
      },
      {
        title: 'Q5 — Test optimal en O(1) & Complexité totale O(n log n)',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`Fonction SelectionIntervalles(d, f, n) -> Ensemble
  Trier les indices 1..n par f[j] croissant      // O(n log n)
  S ← {1} ; derniereFin ← f[1]
  Pour j de 2 à n faire                          // O(n)
    Si d[j] >= derniereFin alors                 // Test en O(1) !
      S ← S ∪ {j}
      derniereFin ← f[j]
  retourner S`}
            />
            <ResultBanner>
              En retenant uniquement <code>derniereFin</code> (au lieu de tester contre tous les éléments de{' '}
              <code>S</code> en O(n²)), chaque itération coûte <strong>O(1)</strong> ⇒ complexité totale{' '}
              <strong>O(n log n)</strong> (dominée par le tri) !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'asd3-f7-ex2',
    group: 'f7',
    moduleId: 'a5',
    ref: 'Feuille 7 · Ex 2',
    title: 'Réseau minimal des 8 villages : Kruskal & Prim (ACM = 10,4)',
    needsCalc: true,
    prompt: (
      <p>
        Relier les 8 villages donnés par la matrice des distances en minimisant la longueur totale des chemins. Indiquer
        et dérouler <strong>les deux algorithmes</strong> (Kruskal et Prim).
      </p>
    ),
    steps: [
      {
        title: 'Méthode 1 : Algorithme de Kruskal (tri des arêtes par poids croissant)',
        body: (
          <ExTable
            headers={['Arête', 'Poids', 'Décision Kruskal', 'Motif']}
            monoCols={[0, 1]}
            rows={[
              ['(7, 8)', '1,0', 'ACCEPTÉE (#1)', 'Fusionne {7} et {8}'],
              ['(6, 7)', '1,2', 'ACCEPTÉE (#2)', 'Fusionne {6} et {7,8}'],
              ['(1, 5)', '1,4', 'ACCEPTÉE (#3)', 'Fusionne {1} et {5}'],
              ['(4, 5)', '1,4', 'ACCEPTÉE (#4)', 'Fusionne {4} et {1,5}'],
              ['(5, 8)', '1,6', 'ACCEPTÉE (#5)', 'Fusionne {1,4,5} et {6,7,8}'],
              ['(1, 4)', '1,8', 'REJETÉE', 'Cycle 1–5–4–1'],
              ['(2, 3)', '1,8', 'ACCEPTÉE (#6)', 'Fusionne {2} et {3}'],
              ['(4, 8) & (5, 6)', '1,8', 'REJETÉES', 'Internes à {1,4,5,6,7,8} (cycles)'],
              ['(3, 8)', '2,0', 'ACCEPTÉE (#7 — FIN)', 'Relie {2,3} à {1,4,5,6,7,8} ⇒ 7 arêtes !'],
            ]}
          />
        ),
      },
      {
        title: 'Méthode 2 : Algorithme de Prim (départ au village 1) & Poids total',
        body: (
          <div className="space-y-2">
            <p>
              En démarrant de <code>T = {'{1}'}</code> et en ajoutant à chaque étape l’arête minimale sortant de{' '}
              <code>T</code> :
            </p>
            <ol className="list-decimal pl-5 space-y-0.5 text-sm font-mono">
              <li>(1, 5) = 1,4 → T = {'{1, 5}'}</li>
              <li>(5, 4) = 1,4 → T = {'{1, 4, 5}'}</li>
              <li>(5, 8) = 1,6 → T = {'{1, 4, 5, 8}'}</li>
              <li>(8, 7) = 1,0 → T = {'{1, 4, 5, 7, 8}'}</li>
              <li>(7, 6) = 1,2 → T = {'{1, 4, 5, 6, 7, 8}'}</li>
              <li>(8, 3) = 2,0 → T = {'{1, 3, 4, 5, 6, 7, 8}'}</li>
              <li>(3, 2) = 1,8 → T = {'{1..8}'}</li>
            </ol>
            <ResultBanner>
              Les deux algorithmes trouvent exactement le même réseau optimal de <strong>7 arêtes</strong> et de poids
              total <strong>1,0 + 1,2 + 1,4 + 1,4 + 1,6 + 1,8 + 2,0 = 10,4</strong> !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'asd3-f7-ex3',
    group: 'f7',
    moduleId: 'a5',
    ref: 'Feuille 7 · Ex 3',
    title: 'Stations-service sur l’autoroute (glouton optimal Θ(k))',
    prompt: (
      <p>
        Autonomie <code>n</code> km avec le plein (plein au départ), distances <code>d[1..k+1]</code> (toutes{' '}
        <code>&lt; n</code>) entre domicile, <code>k</code> stations et destination. 1) Décrire en français l’algorithme
        minimisant le nombre d’arrêts. 2) Pseudo-code et complexité.
      </p>
    ),
    steps: [
      {
        title: 'Q1 & Q2 — Stratégie gloutonne, pseudo-code et complexité Θ(k)',
        body: (
          <div className="space-y-2">
            <p>
              <strong>Stratégie :</strong> avancer le plus loin possible sans tomber en panne. En arrivant à la station{' '}
              <code>i</code>, on compare le carburant restant <code>reste</code> à la distance <code>d[i+1]</code>{' '}
              jusqu’à la station suivante (ou destination) : si <code>reste &lt; d[i+1]</code>, on fait le plein (
              <code>reste ← n</code> et <code>arrets ← arrets + 1</code>), sinon on continue sans s’arrêter !
            </p>
            <ExCode
              color="text-emerald-200"
              code={`// d[1] = domicile->st1, d[i] = st(i-1)->st(i), d[k+1] = st(k)->destination
Fonction MinArrets(d, k, n) -> entier
  reste ← n - d[1]
  arrets ← 0
  Pour i de 1 à k faire
    Si reste < d[i + 1] alors
      arrets ← arrets + 1      // Arrêt obligatoire à la station i
      reste ← n
    reste ← reste - d[i + 1]
  retourner arrets
// Complexité : un seul parcours linéaire ⇒ Θ(k) temps et O(1) espace !`}
            />
          </div>
        ),
      },
    ],
  },
];
