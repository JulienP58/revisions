import { MathFormula } from '../../../components/MathText';
import { ExTable, ResultBanner } from '../../exercises/exPrimitives';
import { Bd3WorkedExercise } from './bd3ExTypes';

export const BD3_EX_TD3: Bd3WorkedExercise[] = [
  /* ===================== TD 3 EX 1 ===================== */
  {
    id: 'bex-3-1',
    group: 'td3',
    moduleId: 'b3',
    ref: 'TD 3 · Ex 1',
    title: 'Événements & Salles : preuve de perte d’info sur instance & Bernstein',
    prompt: (
      <div className="space-y-1">
        <p>
          <code>R(nopers, nomevt, datevt, salle)</code> avec (1) <code>nopers → salle</code>, (2){' '}
          <code>salle, datevt → nomevt</code>, (3) <code>nomevt, datevt → salle</code>.
        </p>
        <p>
          Q1 : Clés et 3FN ? Q2 : Montrer sur une instance que <code>R1(nopers, salle)</code> et{' '}
          <code>R2(salle, datevt, nomevt)</code> n’est PAS SPI. Q3 : Décomposition 3FN + SPI + SPDF.
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Q1. Clé unique et diagnostic 3FN',
        body: (
          <p>
            <code>nopers</code> et <code>datevt</code> n’apparaissent jamais à droite. Par (1) <code>nopers → salle</code>{' '}
            puis (2) <code>salle, datevt → nomevt</code>, on obtient tous les 4 attributs ⇒ unique clé{' '}
            <strong><code>{'{nopers, datevt}'}</code></strong>. Pas en 3FN (ni en 2FN) car (1) <code>nopers → salle</code>{' '}
            dépend d’une partie stricte de la clé !
          </p>
        ),
      },
      {
        title: 'Q2. Contre-exemple concret montrant la perte d’information (NON SPI)',
        body: (
          <div className="space-y-2">
            <p>
              Prenons l’instance valide <MathFormula tex="r" /> de 2 tuples (deux gestionnaires distincts de la même salle{' '}
              <code>S1</code> sur deux événements/dates distincts) :
            </p>
            <ExTable
              headers={['Table', 'Tuples']}
              rows={[
                ['r (originale, 2 lignes)', '(P1, Concert, 10/05, S1)  ;  (P2, Expo, 12/05, S1)'],
                ['R1 = π(nopers, salle)', '(P1, S1)  ;  (P2, S1)'],
                ['R2 = π(salle, datevt, nomevt)', '(S1, 10/05, Concert)  ;  (S1, 12/05, Expo)'],
                ['R1 ⋈ R2 (4 lignes !)', 'Les 2 lignes d’origine + 2 PARASITES : (P1, Expo, 12/05, S1) et (P2, Concert, 10/05, S1) !'],
              ]}
            />
            <ResultBanner>
              R1 ⋈ R2 ≠ r ⇒ NON SPI ! Information perdue : l’association précise entre chaque personne (nopers) et la date/l’événement auquel elle a participé.
            </ResultBanner>
          </div>
        ),
      },
      {
        title: 'Q3. Décomposition 3FN + SPI + SPDF par Bernstein',
        body: (
          <div className="space-y-2">
            <p>
              On garde <code>R1(<u>nopers</u>, salle)</code> et <code>R2(<u>salle, datevt</u>, nomevt)</code> (qui contient
              aussi la clé alternative <code>{'{nomevt, datevt}'}</code>), et comme aucune des deux ne contient la clé globale{' '}
              <code>{'{nopers, datevt}'}</code>, l’étape 4 de Bernstein ajoute <strong><code>R3(<u>nopers, datevt</u>)</code></strong> !
            </p>
            <ResultBanner>
              R1(nopers, salle), R2(salle, datevt, nomevt) et R3(nopers, datevt) : 3FN + SPI + SPDF !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== TD 3 EX 2 ===================== */
  {
    id: 'bex-3-2',
    group: 'td3',
    moduleId: 'b3',
    ref: 'TD 3 · Ex 2',
    title: 'Qualité SPI / SPDF sur R(A, B, C, D) — 3 cas canoniques',
    prompt: (
      <ul className="list-disc pl-5 text-xs sm:text-sm space-y-0.5">
        <li>DF1 = {'{B→C ; D→A}'} ; décomposition R1(B,C) et R2(A,D).</li>
        <li>DF2 = {'{A,B→C ; C→A ; C→D}'} ; décomposition R1(A,C,D) et R2(B,C).</li>
        <li>DF3 = {'{A→B ; B→C ; C→D}'} ; décomposition R1(A,B), R2(A,D) et R3(C,D).</li>
      </ul>
    ),
    steps: [
      {
        title: 'Analyse complète (Clés, SPI et SPDF) des 3 cas',
        body: (
          <ExTable
            headers={['Cas', 'Clés de R', 'SPI ?', 'SPDF ?', 'Explication']}
            rows={[
              [
                'DF1',
                '{B, D}',
                <strong key="1s" className="text-rose-600">NON</strong>,
                <strong key="1d" className="text-emerald-600">OUI</strong>,
                'R1 ∩ R2 = ∅ ⇒ produit cartésien (manque R3(B,D)). Mais B→C et D→A sont préservées.',
              ],
              [
                'DF2',
                '{A, B}, {B, C}',
                <strong key="2s" className="text-emerald-600">OUI</strong>,
                <strong key="2d" className="text-rose-600">NON</strong>,
                'Heath : R1∩R2 = {C} et C+ = {C,A,D} = R1 ⇒ SPI ! Mais DF1={C→A,C→D}, DF2=∅ perdent A,B → C !',
              ],
              [
                'DF3',
                '{A}',
                <strong key="3s" className="text-rose-600">NON</strong>,
                <strong key="3d" className="text-rose-600">NON</strong>,
                'Perd B → C (NON SPDF). R1⋈R2 sur A donne (A,B,D), mais (A,B,D)⋈R3(C,D) se fait sur D non-clé ⇒ NON SPI !',
              ],
            ]}
          />
        ),
      },
    ],
  },

  /* ===================== TD 3 EX 3 ===================== */
  {
    id: 'bex-3-3',
    group: 'td3',
    moduleId: 'b3',
    ref: 'TD 3 · Ex 3',
    title: 'Algorithme de Bernstein sur la base Végétaux (9 DF, 15 attributs)',
    prompt: (
      <p>
        Appliquer l’algorithme de synthèse de Bernstein aux 9 DF du laboratoire de végétaux (TD 2 Ex 4) pour obtenir une
        décomposition <strong>3FN + SPI + SPDF</strong>.
      </p>
    ),
    steps: [
      {
        title: '1. Couverture minimale & regroupement par partie gauche',
        body: (
          <div className="space-y-1.5 text-xs sm:text-sm">
            <p>
              Les 9 DF sont déjà élémentaires (aucun attribut superflu à gauche) et sans redondance. Remarquons que (1){' '}
              <code>mois, noplant → emplacement</code> et (2) <code>emplacement, mois → noplant</code> forment une{' '}
              <strong>bijection</strong> sur les mêmes 3 attributs : on peut les regrouper dans une même relation{' '}
              <code>R1(mois, noplant, emplacement)</code> !
            </p>
            <ExTable
              headers={['Table', 'Schéma (clé soulignée)', 'DF couvertes']}
              rows={[
                ['R1', 'R1(mois, noplant, emplacement) — clés {mois,noplant} et {mois,emplacement}', '(1) et (2)'],
                ['R2', 'R2(jour, emplacement, responsable)', '(3)'],
                ['R3', 'R3(emplacement, typeplante)', '(4)'],
                ['R4', 'R4(noplant, idprotocole)', '(5)'],
                ['R5', 'R5(idprotocole, nokit)', '(6)'],
                ['R6', 'R6(jour, temperaturej, soleilj, ventj)', '(7)'],
                ['R7', 'R7(idprotocole, temperaturej, soleilj, ventj, qtéeau, qtéengrais, typeengrais)', '(8)'],
                ['R8', 'R8(responsable, qtéeau, modeadministration)', '(9)'],
              ]}
            />
          </div>
        ),
      },
      {
        title: '2. Étape 4 de Bernstein : ajout indispensable de la clé globale !',
        body: (
          <div className="space-y-2">
            <p>
              Les deux clés globales du schéma complet sont <code>{'{mois, jour, noplant}'}</code> et{' '}
              <code>{'{mois, jour, emplacement}'}</code> (TD 2 Ex 4). Or <strong>aucune des tables R1..R8</strong> ne contient
              simultanément <code>mois</code> et <code>jour</code> !
            </p>
            <ResultBanner>
              On ajoute R9(mois, jour, noplant) (ou R9(mois, jour, emplacement)) : les 9 relations R1..R9 sont alors 3FN (et même FNBCK !), SPI et SPDF !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== TD 3 EX 4 ===================== */
  {
    id: 'bex-3-4',
    group: 'td3',
    moduleId: 'b3',
    ref: 'TD 3 · Ex 4',
    title: 'Films & Festivals : comparaison (i) Bernstein vs (ii) Décomposition FNBC',
    prompt: (
      <p>
        <code>R(TITRE, DATE, REAL, NOMFEST, PRIX, NOMACT, NAT)</code> avec (1) <code>TITRE → DATE, REAL</code>, (2){' '}
        <code>TITRE, NOMFEST → PRIX</code>, (3) <code>NOMACT → NAT</code>. Montrer que R n’est pas 3FN et normaliser par
        (i) Bernstein et (ii) Décomposition FNBC.
      </p>
    ),
    steps: [
      {
        title: '1. Clé, réfutation 3FN & (i) Algorithme de synthèse de Bernstein',
        body: (
          <div className="space-y-2">
            <p>
              <strong>Clé unique :</strong> <code>{'{TITRE, NOMFEST, NOMACT}'}</code> (jamais à droite, et détermine tout).
              R n’est même pas en 2FN car (1), (2), (3) dépendent toutes d’une partie stricte de la clé !
            </p>
            <p><strong>(i) Bernstein :</strong></p>
            <ul className="list-disc pl-5 text-xs sm:text-sm space-y-0.5">
              <li><code>R1(<u>TITRE</u>, DATE, REAL)</code></li>
              <li><code>R2(<u>TITRE, NOMFEST</u>, PRIX)</code></li>
              <li><code>R3(<u>NOMACT</u>, NAT)</code></li>
              <li>Aucune ne contient la clé globale ⇒ ajout de <strong><code>R4(<u>TITRE, NOMFEST, NOMACT</u>)</code></strong> !</li>
            </ul>
          </div>
        ),
      },
      {
        title: '2. (ii) Algorithme de décomposition FNBC',
        body: (
          <div className="space-y-2">
            <ol className="list-decimal pl-5 text-xs sm:text-sm space-y-1">
              <li>Violation (1) <code>TITRE → DATE, REAL</code> : couper en <code>R1(TITRE, DATE, REAL)</code> et <code>R’(TITRE, NOMFEST, PRIX, NOMACT, NAT)</code>.</li>
              <li>Violation (2) <code>TITRE, NOMFEST → PRIX</code> sur R’ : couper en <code>R2(TITRE, NOMFEST, PRIX)</code> et <code>R’’(TITRE, NOMFEST, NOMACT, NAT)</code>.</li>
              <li>Violation (3) <code>NOMACT → NAT</code> sur R’’ : couper en <code>R3(NOMACT, NAT)</code> et <code>R4(TITRE, NOMFEST, NOMACT)</code>.</li>
            </ol>
            <ResultBanner>
              Les deux algorithmes aboutissent ici aux MÊMES 4 tables R1..R4 : toutes sont FNBCK, SPI et SPDF !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== TD 3 EX 5 ===================== */
  {
    id: 'bex-3-5',
    group: 'td3',
    moduleId: 'b3',
    ref: 'TD 3 · Ex 5',
    title: 'Personnel & Expériences : SPDF mais non SPI, puis décomposition FNBC complète',
    prompt: (
      <div className="space-y-1">
        <p>
          <code>R(noe, nome, noms, chef, nobur, bat, projet, exp)</code> avec (1) <code>noe → nome, nobur</code>, (2){' '}
          <code>noms → chef</code>, (3) <code>nobur → bat</code>, (4) <code>noe, nobur → noms</code>, (5){' '}
          <code>bat, projet → exp</code>.
        </p>
        <p>Q1 : FNBCK + redondance. Q2 : Montrer que R1..R4 est SPDF mais NON SPI (sur instance). Q3 : Normalisation par décomposition.</p>
      </div>
    ),
    steps: [
      {
        title: 'Q1. Clé, simplification de (4) & non-FNBCK',
        body: (
          <p>
            Note : par (1) <code>noe → nobur</code>, la DF (4) se simplifie en <strong><code>noe → noms</code></strong>.
            <code>noe</code> et <code>projet</code> n’apparaissent jamais à droite et déterminent tout ⇒ unique clé{' '}
            <strong><code>{'{noe, projet}'}</code></strong>. R n’est pas en FNBCK (ni 2FN) car <code>noe → nome</code> a
            une partie stricte de clé à gauche (redondance : le nom, bureau et service d’un employé sont répétés pour chaque
            projet auquel il participe !).
          </p>
        ),
      },
      {
        title: 'Q2. Preuve SPDF et contre-exemple NON SPI pour R1..R4',
        body: (
          <div className="space-y-2">
            <p>
              <strong>SPDF (OUI) :</strong> R1 couvre (1) et (4), R2 couvre (2), R3 couvre (3), R4 couvre (5) ⇒ toutes les 5
              DF sont préservées.
            </p>
            <p>
              <strong>NON SPI (contre-exemple) :</strong> Soient deux employés dans le même bâtiment <code>B1</code> sur deux
              projets différents :
            </p>
            <ExTable
              headers={['Instance r (2 tuples)', 'Jointure R1 ⋈ R2 ⋈ R3 ⋈ R4 (sur bat = B1)']}
              rows={[
                ['(1, Alice, S1, C1, 10, B1, P1, E1)\n(2, Bob, S1, C1, 11, B1, P2, E2)', 'Produit 4 tuples ! Crée les parasites (1, Alice, …, B1, P2, E2) et (2, Bob, …, B1, P1, E1).'],
              ]}
            />
            <ResultBanner>
              Information perdue : on ne sait plus quel employé (noe) participe à quel projet (projet) dès que plusieurs employés partagent un bâtiment !
            </ResultBanner>
          </div>
        ),
      },
      {
        title: 'Q3. Algorithme de décomposition FNBC',
        body: (
          <div className="space-y-2">
            <ol className="list-decimal pl-5 text-xs sm:text-sm space-y-1">
              <li><code>noms → chef</code> ⇒ détacher <code>R2(<u>noms</u>, chef)</code>.</li>
              <li><code>bat, projet → exp</code> ⇒ détacher <code>R4(<u>bat, projet</u>, exp)</code>.</li>
              <li><code>nobur → bat</code> ⇒ détacher <code>R3(<u>nobur</u>, bat)</code>.</li>
              <li><code>noe → nome, nobur, noms</code> ⇒ détacher <code>R1(<u>noe</u>, nome, nobur, noms)</code>.</li>
              <li>Reste <strong><code>R5(<u>noe, projet</u>)</code></strong> !</li>
            </ol>
            <ResultBanner>
              Les 5 relations R1, R2, R3, R4, R5 sont toutes en FNBCK, ET la décomposition est à la fois SPI ET SPDF !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
];
