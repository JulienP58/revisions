import { PfWorkedExercise } from './pfExTypes';
import { ExCode, ExTable, ResultBanner } from '../../exercises/exPrimitives';
import { MathFormula } from '../../../components/MathText';

export const PF_EX_TD2: PfWorkedExercise[] = [
  {
    id: 'pf-td2-ex1',
    group: 'td2',
    moduleId: 'p2',
    ref: 'TD 2 · Ex 1',
    title: 'Suite de Syracuse, Application partielle & Ordre supérieur',
    prompt: (
      <div className="space-y-2">
        <p>
          Soit <MathFormula tex="m > 0" />. La suite de Syracuse est définie par :
        </p>
        <MathFormula block tex="u_0 = m, \quad u_{n+1} = \begin{cases} u_n / 2 & \text{si } u_n \text{ pair} \\ 3 u_n + 1 & \text{si } u_n \text{ impair} \end{cases}" />
        <p>
          1) <code>est_pair</code> · 2) <code>syracuse</code> (justifier les choix) · 3) <code>altitude_max</code> ·
          4) Appliquer à Syracuse ? Souhaitable ? · 5) <code>test_vol</code> et <code>test_altitude</code> (statut de{' '}
          <code>m</code>) · 6) Typage et écriture de <code>applique_test</code>.
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Q1 — est_pair : int -> bool',
        body: (
          <ExCode
            color="text-amber-200"
            code={`let est_pair n = (n mod 2 = 0)`}
          />
        ),
      },
      {
        title: 'Q2 — syracuse : int -> int -> int & Justification des choix',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-emerald-200"
              code={`let rec syracuse m k =
  if k < 0 then invalid_arg "syracuse : k doit être >= 0"
  else if k = 0 then m
  else
    let suivant = if est_pair m then m / 2 else 3 * m + 1 in
    syracuse suivant (k - 1)`}
            />
            <p>
              <strong>Deux justifications majeures à mentionner en examen :</strong>
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Récursion terminale :</strong> en avançant <code>m</code> vers <code>u_1</code> pendant qu’on
                décrémente <code>k</code>, l’appel récursif est terminal ⇒ espace pile <strong>O(1)</strong> (au lieu de
                O(k) avec la version naïve <code>let prev = syracuse m (k - 1) in ...</code>).
              </li>
              <li>
                <strong>Ordre des paramètres (<code>m</code> avant <code>k</code>) :</strong> grâce à la curryfication,{' '}
                <code>syracuse m</code> a immédiatement le type <code>int -&gt; int</code> (la fonction{' '}
                <code>k ↦ u_k</code>), directement compatible avec les questions suivantes !
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: 'Q3 — altitude_max : (int -> int) -> int -> int',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-amber-200"
              code={`(* Version récursive terminale parcourant 0..k *)
let altitude_max f k =
  let rec aux i best =
    if i > k then best
    else aux (i + 1) (max best (f i))
  in
  aux 1 (f 0)`}
            />
            <p>
              On initialise <code>best</code> avec <code>f 0</code> (et surtout pas <code>0</code>, afin que la fonction
              reste correcte même si <code>f</code> prend des valeurs négatives !).
            </p>
          </div>
        ),
      },
      {
        title: 'Q4 — Peut-on appeler altitude_max (syracuse m) k ? Est-ce souhaitable ?',
        body: (
          <div className="space-y-2">
            <ResultBanner>
              <strong>OUI</strong> c’est possible par application partielle (<code>syracuse m : int -&gt; int</code>),
              mais <strong>NON</strong> ce n’est pas souhaitable car la complexité explose en <strong>O(k²)</strong> !
            </ResultBanner>
            <p>
              Pour calculer <code>f 0, f 1, ..., f k</code>, <code>syracuse m i</code> repart à zéro depuis{' '}
              <code>u_0 = m</code> à chaque appel : on fait{' '}
              <MathFormula tex="0 + 1 + 2 + \dots + k = \frac{k(k+1)}{2} = O(k^2)" /> étapes.
              Une fonction dédiée <code>altitude_syracuse m k</code> qui mémorise le terme courant <code>u</code> et le
              maximum courant s’exécute en une seule passe <strong>O(k)</strong> !
            </p>
          </div>
        ),
      },
      {
        title: 'Q5 — test_vol et test_altitude (statut de m)',
        body: (
          <div className="space-y-2">
            <ExCode
              color="text-amber-200"
              code={`let test_vol x = (x = 1)           (* int -> bool *)
let test_altitude m x = (x < m)    (* int -> int -> bool *)`}
            />
            <p>
              <strong>Statut de <code>m</code> :</strong> <code>m</code> est passé en <strong>premier paramètre</strong>{' '}
              de <code>test_altitude</code>. Ainsi, par application partielle, <code>test_altitude m</code> a exactement
              le type <strong><code>int -&gt; bool</code></strong>, identique à celui de <code>test_vol</code> !
            </p>
          </div>
        ),
      },
      {
        title: 'Q6 — Typage & écriture de applique_test',
        body: (
          <div className="space-y-2">
            <p>
              <strong>Réflexion sur le typage :</strong> <code>test : int -&gt; bool</code>,{' '}
              <code>suite : int -&gt; int</code>, <code>k : int</code>, résultat <code>int</code> (indice minimal ou{' '}
              <code>-1</code>). Donc :{' '}
              <code>applique_test : (int -&gt; bool) -&gt; (int -&gt; int) -&gt; int -&gt; int</code>.
            </p>
            <ExCode
              color="text-emerald-200"
              code={`let applique_test test suite k =
  let rec aux n =
    if n > k then -1
    else if test (suite n) then n
    else aux (n + 1)
  in
  aux 0

(* Temps de vol (t_v) et temps de vol en altitude (t_a) : *)
let temps_vol m k = applique_test test_vol (syracuse m) k
let temps_altitude m k = applique_test (test_altitude m) (syracuse m) k`}
            />
            <p>
              Le parcours <strong>croissant</strong> à partir de <code>n = 0</code> garantit de trouver le{' '}
              <strong>plus petit</strong> entier <code>n ≤ k</code> satisfaisant le test et de s’arrêter immédiatement.
              (Remarque : pour <code>u₀ = m</code>, <code>test_altitude m m</code> est faux car <code>m &lt; m</code>{' '}
              est faux, donc <code>t_a ≥ 1</code> dès que <code>m ≥ 2</code>.)
            </p>
          </div>
        ),
      },
    ],
  },
  {
    id: 'pf-td2-ex2',
    group: 'td2',
    moduleId: 'p2',
    ref: 'TD 2 · Ex 2',
    title: 'Évaluation, Environnements lexicaux, Fermeture & Random.int',
    prompt: (
      <div className="space-y-2">
        <p>
          <strong>Partie 1 :</strong> Décrire les évaluations des expressions/sous-expressions et l’évolution de
          l’environnement. <strong>Partie 2 :</strong> Analyser le piège <code>Random.int 100</code>.
        </p>
        <div className="grid gap-2 md:grid-cols-2">
          <ExCode
            label="Partie 1"
            color="text-amber-200"
            code={`let x = 3 + 5
let y = x
let x = if (y > 10) then y + 3 else x + 4
let f x = y + x
let y = 3
let z = f 9`}
          />
          <ExCode
            label="Partie 2"
            color="text-orange-200"
            code={`let myRandom = Random.int 100
let x = myRandom
let y = myRandom`}
          />
        </div>
      </div>
    ),
    steps: [
      {
        title: 'Partie 1 (Lignes 1–3) — Évaluation stricte et masquage de x',
        body: (
          <ExTable
            headers={['Déclaration', 'Évaluation des sous-expressions', 'Environnement après']}
            monoCols={[0, 2]}
            rows={[
              ['let x = 3 + 5', '3 → 3, 5 → 5, 3 + 5 → 8', '[x ↦ 8]'],
              ['let y = x', 'Recherche x dans l’env → 8', '[x ↦ 8 ; y ↦ 8]'],
              [
                'let x = if (y>10) then y+3 else x+4',
                'Condition : y → 8, 8 > 10 → false. On n’évalue QUE le else : x → 8 (ancien x !), 8 + 4 → 12. Le nouveau x masque l’ancien.',
                '[x ↦ 12 ; y ↦ 8]',
              ],
            ]}
          />
        ),
      },
      {
        title: 'Partie 1 (Lignes 4–6) — Fermeture lexicale & calcul de z = 17',
        body: (
          <div className="space-y-2">
            <ExTable
              headers={['Déclaration', 'Évaluation', 'Environnement après']}
              monoCols={[0, 2]}
              rows={[
                [
                  'let f x = y + x',
                  'Définition de fonction (non évaluée) : crée une fermeture capturant env₁ = [x ↦ 12 ; y ↦ 8].',
                  '[x ↦ 12 ; y ↦ 8 ; f ↦ <fun x -> y+x, env₁>]',
                ],
                [
                  'let y = 3',
                  '3 → 3. Ajoute une NOUVELLE liaison y ↦ 3 qui masque l’ancien y global SANS modifier env₁ !',
                  '[x ↦ 12 ; y ↦ 3 ; f ↦ <..., env₁>]',
                ],
                [
                  'let z = f 9',
                  'Évalue l’argument 9 → 9. Applique la fermeture de f : évalue y + x dans [x ↦ 9] étendant env₁ = [x ↦ 12 ; y ↦ 8]. Ici y → 8 et x → 9 ⇒ 8 + 9 = 17 !',
                  '[... ; z ↦ 17]',
                ],
              ]}
            />
            <ResultBanner>
              Valeur finale : <code>z = 17</code> (et SURTOUT PAS <code>3 + 9 = 12</code> : portée lexicale ≠ dynamique).
            </ResultBanner>
          </div>
        ),
      },
      {
        title: 'Partie 2 — Piège Random.int 100 : propriété x = y & correction',
        body: (
          <div className="space-y-2">
            <p>
              <strong>Ce qui se passe :</strong> par évaluation stricte, <code>Random.int 100</code> est exécuté{' '}
              <strong>une seule et unique fois</strong> lors de la déclaration <code>let myRandom = Random.int 100</code>.
              L’identifiant <code>myRandom</code> est alors simplement un <code>int</code> fixé (par ex. <code>42</code>).
            </p>
            <p>
              <strong>Propriété toujours vraie :</strong> <strong><code>x = y</code></strong> (les deux reçoivent la
              même valeur constante stockée dans <code>myRandom</code>).
            </p>
            <p>
              <strong>Comment éviter cela :</strong> encapsuler l’appel dans une <em>fonction</em> prenant{' '}
              <code>() : unit</code> (un <em>thunk</em>) pour différer l’exécution à chaque appel :
            </p>
            <ExCode
              color="text-emerald-200"
              code={`let myRandom () = Random.int 100   (* type : unit -> int *)
let x = myRandom ()                (* 1er tirage aléatoire *)
let y = myRandom ()                (* 2e tirage indépendant ! *)`}
            />
          </div>
        ),
      },
    ],
  },
];
