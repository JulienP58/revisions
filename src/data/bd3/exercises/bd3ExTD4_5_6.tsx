import { MathFormula } from '../../../components/MathText';
import { ExCode, ExTable, ResultBanner } from '../../exercises/exPrimitives';
import {
  BPlusAfterInsert8Svg,
  BPlusFig1Svg,
  PrecedenceGraphsSvg,
} from '../../../components/bd3/Bd3Visuals';
import { Bd3WorkedExercise } from './bd3ExTypes';

export const BD3_EX_TD4_5_6: Bd3WorkedExercise[] = [
  /* ===================== TD 4 EX 1 ===================== */
  {
    id: 'bex-4-1',
    group: 'td4',
    moduleId: 'b4',
    ref: 'TD 4 · Ex 1',
    title: 'Simplification booléenne & plans d’exécution sur livres (index B+)',
    prompt: (
      <div className="space-y-1">
        <p>
          <code>SELECT titre FROM livres WHERE annee = 2009 OR (annee = 2009 AND id_auteur = 'Gard');</code> sur{' '}
          <code>livres(<u>cote</u>, isbn, titre, id_auteur, annee)</code> avec un index B+ sur <code>annee</code>.
        </p>
        <p>Q1 : Phase analyse/traduction. Q2 : Tous les plans possibles. Q3 : Meilleur plan et complexité en n pages.</p>
      </div>
    ),
    steps: [
      {
        title: 'Q1. Phase analyse / traduction & simplification',
        body: (
          <p>
            Vérification lexicale/syntaxique, existence de la table <code>livres</code> et des colonnes, droits d’accès, puis
            traduction en arbre algébrique initial{' '}
            <MathFormula tex="\pi_{\text{titre}}(\sigma_{\text{annee}=2009 \lor (\text{annee}=2009 \land \text{id\_auteur}=\text{'Gard'})}(\text{livres}))" />.
            Par <strong>absorption booléenne</strong> (<MathFormula tex="A \lor (A \land B) \equiv A" />), le prédicat se
            réduit à <strong><MathFormula tex="\pi_{\text{titre}}(\sigma_{\text{annee}=2009}(\text{livres}))" /></strong> !
          </p>
        ),
      },
      {
        title: 'Q2 & Q3. Les 2 plans physiques et choix du meilleur plan',
        body: (
          <div className="space-y-2">
            <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
              <li><strong>Plan 1 :</strong> Sélection par parcours séquentiel (<MathFormula tex="O(n)" />) + Projection simple sans tri (pipelinée : surcoût <MathFormula tex="O(1)" /> en I/O, soit <MathFormula tex="O(n)" /> total).</li>
              <li><strong>Plan 2 :</strong> Sélection par <strong>index B+ sur <code>annee</code></strong> (<MathFormula tex="O(\log n)" /> pour atteindre les feuilles + accès aux pages des tuples matchés) + Projection pipelinée.</li>
            </ul>
            <ResultBanner>
              Le Plan 2 (index B+) est intuitivement le meilleur dès que la sélectivité sur annee=2009 est faible : complexité O(log n + k) (ou O(log n) en ordre de grandeur de sélection).
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== TD 4 EX 2 ===================== */
  {
    id: 'bex-4-2',
    group: 'td4',
    moduleId: 'b4',
    ref: 'TD 4 · Ex 2',
    title: 'Plans d’exécution de livres NATURAL JOIN auteurs & infos manquantes',
    prompt: (
      <p>
        <code>SELECT * FROM livres NATURAL JOIN auteurs WHERE annee = 2009 AND labo = 'LINA';</code> (<code>livres</code> : n
        pages, <code>auteurs</code> : m pages ; 3 algos de jointure : boucles imbriquées, boucles+index, tri-fusion). Q1 : Tous
        les plans possibles & coûts. Q2 : Statistiques manquantes.
      </p>
    ),
    steps: [
      {
        title: 'Q1. Familles de plans logiques et physiques',
        body: (
          <div className="space-y-2">
            <p className="text-xs sm:text-sm">
              <strong>Arbres logiques :</strong> (a) Jointure d’abord puis sélections (mauvais) ; (b) Sélections poussées en bas :{' '}
              <MathFormula tex="\sigma_{\text{annee}=2009}(\text{livres}) \bowtie \sigma_{\text{labo}=\text{'LINA'}}(\text{auteurs})" /> (meilleur !).
              Notons <MathFormula tex="n', m'" /> le nb de pages après sélection (<MathFormula tex="O(n)" /> et <MathFormula tex="O(m)" />).
            </p>
            <ExTable
              headers={['Algorithme de jointure (sur n’ et m’ pages)', 'Ordre de grandeur du coût']}
              monoCols={[1]}
              rows={[
                ['Boucles imbriquées (L externe ou A externe)', 'O(n’ · m’)'],
                ['Boucles imbriquées avec index sur table intérieure (si index existant)', 'O(n’ · log m’)  ou  O(m’ · log n’)'],
                ['Tri-fusion (si non triées / si déjà triées sur id_auteur)', 'O(n’ log n’ + m’ log m’)  /  O(n’ + m’)'],
              ]}
            />
          </div>
        ),
      },
      {
        title: 'Q2. Informations statistiques manquantes pour un calcul exact en pages',
        body: (
          <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
            <li>Cardinalités <MathFormula tex="|livres|, |auteurs|" />, tailles des tuples et facteur de blocage (tuples/page).</li>
            <li>Sélectivités / valeurs distinctes <MathFormula tex="nd(\text{annee}), nd(\text{labo}), nd(\text{id\_auteur})" /> pour connaître <MathFormula tex="n'" /> et <MathFormula tex="m'" />.</li>
            <li>Existence et hauteur des index sur <code>id_auteur</code>, <code>annee</code>, <code>labo</code>, ordre physique de tri des fichiers et taille de la mémoire tampon (buffer RAM).</li>
          </ul>
        ),
      },
    ],
  },

  /* ===================== TD 4 EX 3 ===================== */
  {
    id: 'bex-4-3',
    group: 'td4',
    moduleId: 'b4',
    ref: 'TD 4 · Ex 3',
    title: 'Calcul complet des cardinalités & volumes en octets (Livres & Auteurs)',
    needsCalc: true,
    prompt: (
      <div className="space-y-1">
        <p>
          <code>livres(cote:2, isbn:3, titre:4, id_auteur:2, annee:1)</code> → <strong>12 o/tuple</strong>,{' '}
          <MathFormula tex="T_l = 200\,000" />, <code>annee ∈ [2000..2010]</code>.<br />
          <code>auteurs(id_auteur:2, nom:4, prenom:4, labo:3, email:4)</code> → <strong>17 o/tuple</strong>,{' '}
          <MathFormula tex="T_a = 10\,000" />. <code>id_auteur</code> est FK dans <code>livres</code> → PK dans <code>auteurs</code>.
        </p>
        <p>Q1 : Valeurs de nd1..nd5 et nd’1..nd’5. Q2 : Cardinalité & octets (4 requêtes). Q3 : Opérateurs qui grossissent. Q4 : Volume des 2 arbres syntaxiques. Q5 : Règles de transformation.</p>
      </div>
    ),
    steps: [
      {
        title: 'Q1. Estimation réaliste des valeurs distinctes nd',
        body: (
          <ExTable
            headers={['Relation', 'Paramètres nd (valeurs réalistes cohérentes)']}
            rows={[
              ['livres (Tl = 200 000)', 'nd1(cote) = 200 000 (PK) · nd2(isbn) ≈ 200 000 · nd3(titre) ≈ 180 000 · nd4(id_auteur) ≤ 10 000 (ex. 10 000) · nd5(annee) = 11 (2000 à 2010 inclus)'],
              ['auteurs (Ta = 10 000)', 'nd’1(id_auteur) = 10 000 (PK) · nd’2(nom) ≈ 8 000 · nd’3(prenom) ≈ 1 000 · nd’4(labo) ≈ 50 (ou 100) · nd’5(email) = 10 000'],
            ]}
          />
        ),
      },
      {
        title: 'Q2 & Q3. Cardinalité et taille en octets des 4 requêtes',
        body: (
          <div className="space-y-2">
            <ExTable
              headers={['Requête', 'Cardinalité (tuples)', 'Largeur tuple', 'Taille totale (octets)']}
              monoCols={[1, 2, 3]}
              rows={[
                ['1. SELECT id_auteur, nom, prenom FROM auteurs', '10 000', '2+4+4 = 10 o', '100 000 o (100 Ko)'],
                ['2. SELECT * FROM auteurs WHERE labo=\'LINA\'', '10 000 / nd’4 (ex. 200 si nd’4=50)', '17 o', '3 400 o (si nd’4=50)'],
                ['3. SELECT * FROM auteurs ⋈ livres (FK→PK)', '200 000 (= Tl)', '17+12 = 29 o', '5 800 000 o (5,8 Mo)'],
                ['4. SELECT * FROM livres WHERE annee >= 2007', '200 000 × 4/11 ≈ 72 727', '12 o', '≈ 872 727 o (≈ 873 Ko)'],
              ]}
            />
            <p className="text-xs sm:text-sm">
              <strong>Q3 :</strong> Les opérations pouvant produire un résultat plus gros que leurs opérandes sont le{' '}
              <strong>produit cartésien (×)</strong>, la <strong>jointure (⋈)</strong> et l’<strong>union (∪)</strong>.
            </p>
          </div>
        ),
      },
      {
        title: 'Q4 & Q5. Comparaison des 2 arbres syntaxiques & Règles d’optimisation',
        body: (
          <div className="space-y-2">
            <ExTable
              headers={['Plan', 'Étape 1 (volume créé)', 'Étape 2 (volume créé)', 'Sortie π_nom (4 o)', 'Total intermédiaire']}
              monoCols={[1, 2, 3, 4]}
              rows={[
                [
                  'Arbre 1 (⋈ puis σ)',
                  'A ⋈ L : 200 000 × 29 = 5 800 000 o',
                  'σ_{2009} : 18 182 × 29 ≈ 527 273 o',
                  '18 182 × 4 ≈ 72 727 o',
                  '≈ 6,40 Mo !',
                ],
                [
                  'Arbre 2 (σ puis ⋈)',
                  'σ_{2009}(L) : 18 182 × 12 ≈ 218 182 o',
                  'A ⋈ L’ : 18 182 × 29 ≈ 527 273 o',
                  '18 182 × 4 ≈ 72 727 o',
                  '≈ 818 Ko (÷ 8 !)',
                ],
              ]}
            />
            <ResultBanner>
              Conclusion (Q4 & Q5) : Pousser σ avant ⋈ divise le volume manipulé par ~8 ! Règles : décomposition de AND, commutativité σ/⋈, puis descente de π (en gardant les colonnes de sortie + de jointure).
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== TD 5 EX 1 ===================== */
  {
    id: 'bex-5-1',
    group: 'td5',
    moduleId: 'b5',
    ref: 'TD 5 · Ex 1',
    title: 'Types d’index & théorie des Arbres B+ (Garcia-Molina, 2 niveaux)',
    prompt: (
      <p>
        Partie 1 : Définir et illustrer index primaire, secondaire, dense, clairsemé et multiniveaux. Partie 2 : Arbre B+ à 2
        niveaux (racine + feuilles) stockant <MathFormula tex="n" /> clés par bloc — pointeurs max/min, nb clés max/min,
        intérêt de l’équilibre et du remplissage minimal, et routage sur <code>[14 | 52 | 78]</code>.
      </p>
    ),
    steps: [
      {
        title: '1. Les 5 définitions d’index (avec exemples)',
        body: (
          <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
            <li><strong>Primaire :</strong> index sur l’attribut qui définit l’ordre physique du fichier (ex. <code>id_auteur</code> trié).</li>
            <li><strong>Secondaire :</strong> index sur un attribut non trié physiquement (ex. <code>labo</code>) — toujours dense.</li>
            <li><strong>Dense :</strong> une entrée pour chaque tuple du fichier (permet un accès direct à tout tuple).</li>
            <li><strong>Clairsemé :</strong> une seule entrée par bloc disque (1re clé du bloc) — très compact, exige un fichier trié.</li>
            <li><strong>Multiniveaux :</strong> un index clairsemé construit par-dessus l’index de niveau inférieur (ex. Arbre B+).</li>
          </ul>
        ),
      },
      {
        title: '2. Questions 1 à 7 sur l’Arbre B+ (2 niveaux : racine + feuilles, ordre n)',
        body: (
          <ExTable
            headers={['Question', 'Réponse exacte']}
            rows={[
              ['1) Pointeurs max par bloc', 'n + 1 pointeurs'],
              ['2) Pointeurs min (racine / interne / feuille)', 'Racine : 2 · Intermédiaire : ⌈(n+1)/2⌉ · Feuille : ⌊(n+1)/2⌋ données (+ 1 chaînage)'],
              ['3) Clés MAX (2 niveaux : racine + feuilles)', '(n + 1) feuilles × n clés = n(n + 1) clés'],
              ['4) Clés MIN (2 niveaux : racine + feuilles)', '2 feuilles × ⌊(n + 1)/2⌋ clés'],
              ['5) Intérêt d’un arbre équilibré', 'Temps de recherche O(log_n N) uniforme (même profondeur = même nb d’E/S disque pour toute clé).'],
              ['6) Intérêt du minimum de pointeurs', 'Garantit ≥ 50 % d’occupation des blocs ⇒ évite le gaspillage disque et limite la hauteur de l’arbre.'],
              ['7) Intervalles pour [14 | 52 | 78] (n=3)', 'P0 : k < 14  |  P1 : 14 ≤ k < 52  |  P2 : 52 ≤ k < 78  |  P3 : k ≥ 78'],
            ]}
          />
        ),
      },
    ],
  },

  /* ===================== TD 5 EX 2 ===================== */
  {
    id: 'bex-5-2',
    group: 'td5',
    moduleId: 'b5',
    ref: 'TD 5 · Ex 2 (Q8–Q14)',
    title: 'Calculs B+ (n=5, bloc 8192 o), Insertions/Suppressions sur Fig. 1 & Doublons',
    needsCalc: true,
    prompt: (
      <div className="space-y-2">
        <p>
          Q8–Q9 : Arbre B+ de 2 niveaux <em>sans compter la racine</em> (<MathFormula tex="n = 5" />). Q10 : Bloc 8192 o (clé
          4 o, ptr 4 o). Q11–Q13 : Insertions <code>28, 20, 8</code>, suppressions <code>5, 19, 7</code> et réversibilité sur
          Figure 1. Q14 : Gestion des doublons.
        </p>
        <BPlusFig1Svg />
      </div>
    ),
    steps: [
      {
        title: 'Q8, Q9 & Q10. Capacités numériques et taille de bloc',
        body: (
          <div className="space-y-1.5 text-xs sm:text-sm">
            <p>
              <strong>Q8 (Max, 3 niveaux, n=5) :</strong> racine 6 ptrs → 6 internes × 6 ptrs = 36 feuilles × 5 clés ={' '}
              <strong>180 clés</strong>.
            </p>
            <p>
              <strong>Q9 (Min, 3 niveaux, n=5) :</strong> racine 2 ptrs → 2 internes × <MathFormula tex="\lceil 6/2 \rceil = 3" />{' '}
              ptrs = 6 feuilles × <MathFormula tex="\lfloor 6/2 \rfloor = 3" /> clés = <strong>18 clés</strong>.
            </p>
            <p>
              <strong>Q10 (Bloc 8192 o) :</strong> <MathFormula tex="4n + 4(n+1) \le 8192 \iff 8n \le 8188 \implies n = \mathbf{1023}" />{' '}
              clés (et 1024 pointeurs).
            </p>
          </div>
        ),
      },
      {
        title: 'Q11. Insertions successives de 28, 20 et 8 sur la Figure 1',
        body: (
          <div className="space-y-3">
            <ol className="list-decimal pl-5 text-xs sm:text-sm space-y-1">
              <li><strong>Insert 28 :</strong> feuille 3 devient <code>[24*, 27*, 28*, 29*]</code> (aucun split).</li>
              <li><strong>Insert 20 :</strong> feuille 2 éclate en <code>[14*, 16*]</code> et <code>[19*, 20*, 22*]</code> ; Copy-Up de <code>19</code> → racine pleine <code>[14 | 19 | 24 | 33]</code>.</li>
              <li><strong>Insert 8 :</strong> feuille 1 éclate en <code>[2*, 3*]</code> et <code>[5*, 7*, 8*]</code> ; Copy-Up de <code>5</code> déborde la racine → Push-Up de <code>19</code> en nouvelle racine <code>[19]</code> avec 2 internes <code>[5 | 14]</code> et <code>[24 | 33]</code> !</li>
            </ol>
            <BPlusAfterInsert8Svg />
          </div>
        ),
      },
      {
        title: 'Q12, Q13 & Q14. Suppressions (5, 19, 7), réversibilité et doublons',
        body: (
          <div className="space-y-2 text-xs sm:text-sm">
            <p><strong>Q12 (Suppressions sur la Figure 1 initiale, min = 2 clés/feuille) :</strong></p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Delete 5 :</strong> feuille 1 <code>[2*, 3*, 5*, 7*]</code> → <code>[2*, 3*, 7*]</code> (3 ≥ 2, rien à rééquilibrer).</li>
              <li><strong>Delete 19 :</strong> feuille 2 <code>[14*, 16*, 19*, 22*]</code> → <code>[14*, 16*, 22*]</code> (3 ≥ 2, OK).</li>
              <li><strong>Delete 7 :</strong> feuille 1 <code>[2*, 3*, 7*]</code> → <code>[2*, 3*]</code> (2 ≥ 2, toujours valide ! Racine inchangée <code>[14 | 24 | 33]</code>).</li>
            </ul>
            <p><strong>Q13 (Insertions puis suppressions en ordre inverse) :</strong></p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>a) Même arbre :</strong> liste <code>[28]</code> (pas de split à l’insertion, pas de fusion à la suppression → retour exact à la Fig. 1).</li>
              <li><strong>b) Arbre différent :</strong> liste <code>[20]</code> (insert 20 split la 2e feuille en <code>[14*,16*]</code> et <code>[19*,20*,22*]</code> avec racine <code>[14|19|24|33]</code> ; delete 20 laisse <code>[19*,22*]</code> qui a 2 ≥ 2 clés ⇒ aucune fusion, on garde 5 feuilles !).</li>
            </ul>
            <p>
              <strong>Q14 (Doublons) :</strong> (1) associer à chaque clé en feuille une liste/page de débordement (bucket) de
              RIDs, OU (2) stocker des clés composites uniques <code>(clé, RID)</code> afin que chaque entrée reste distincte
              et que tous les algorithmes standards B+ s’appliquent sans modification !
            </p>
          </div>
        ),
      },
    ],
  },

  /* ===================== TD 6 EX 1 ===================== */
  {
    id: 'bex-6-1',
    group: 'td6',
    moduleId: 'b6',
    ref: 'TD 6 · Ex 1',
    title: 'Conflit-sérialisabilité (O1, O2, O3, O4), graphes & 3 phénomènes',
    prompt: (
      <div className="space-y-1">
        <p>
          1) T2 avec/sans interférence face à T1 = l1(x),e1(x),l1(y),e1(y),l1(z). 2) Échanges adjacents sur O1 et O2.
          3) Graphes de dépendances de O3, O4, O1 et O2. 4) Construire les 3 phénomènes (EL, EE, LE) avec T1 et T2.
        </p>
      </div>
    ),
    steps: [
      {
        title: '1 & 2. Interférences & Méthode d’échange d’opérations sur O1 et O2',
        body: (
          <div className="space-y-2 text-xs sm:text-sm">
            <p>
              <strong>1)</strong> Avec interférence : <code>T2 = e2(x)</code> (conflit avec l1(x)/e1(x)). Sans interférence :{' '}
              <code>T2 = l2(z), e2(w)</code> (l2(z) ne conflite pas avec l1(z), et w n’est pas utilisé par T1 !).
            </p>
            <p>
              <strong>2a) O1 = l3(y), l4(x), l4(y), e4(x), e3(y) :</strong> <code>l3(y)</code> ne conflite ni avec{' '}
              <code>l4(x)</code> (objet ≠), ni avec <code>l4(y)</code> (LL = pas conflit !), ni avec <code>e4(x)</code> (objet ≠).
              On la fait glisser à droite ⇒ <strong><code>l4(x), l4(y), e4(x), l3(y), e3(y)</code> = <code>T4 ; T3</code></strong> (conflit-sérialisable !).
            </p>
            <p>
              <strong>2b) O2 = l1(x), l2(y), e1(y), l3(y), e2(z), e1(x), l3(x), e3(z) :</strong> on échange <code>l2(y)</code>{' '}
              avant <code>l1(x)</code>, on remonte <code>e2(z)</code> juste après <code>l2(y)</code> (aucun conflit avec x/y),
              puis <code>e1(x)</code> avant <code>l3(y)</code> ⇒{' '}
              <strong><code>l2(y), e2(z), l1(x), e1(y), e1(x), l3(y), l3(x), e3(z)</code> = <code>T2 ; T1 ; T3</code></strong> (conflit-sérialisable !).
            </p>
          </div>
        ),
      },
      {
        title: '3. Graphes de dépendances de O3, O4, O1 et O2',
        body: (
          <div className="space-y-3">
            <PrecedenceGraphsSvg />
            <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
              <li><strong>O3 :</strong> arêtes <MathFormula tex="T_1 \to T_2" /> (x), <MathFormula tex="T_2 \to T_3" /> (y), <MathFormula tex="T_1 \to T_3" /> (z) ⇒ <strong>Acyclique → conflit-sérialisable (T1 ; T2 ; T3)</strong>.</li>
              <li><strong>O4 :</strong> <MathFormula tex="T_4 \to T_5" /> (x), <MathFormula tex="T_5 \to T_4" /> (y), <MathFormula tex="T_5 \to T_3" /> (z) ⇒ <strong>CYCLE T4 ↔ T5 → NON conflit-sérialisable !</strong></li>
              <li><strong>O1 :</strong> unique arête <MathFormula tex="T_4 \to T_3" /> (y) ⇒ acyclique (T4 ; T3).</li>
              <li><strong>O2 :</strong> <MathFormula tex="T_2 \to T_1" /> (y), <MathFormula tex="T_1 \to T_3" /> (x, y), <MathFormula tex="T_2 \to T_3" /> (z) ⇒ acyclique (T2 ; T1 ; T3).</li>
            </ul>
          </div>
        ),
      },
      {
        title: '4. Construction des 3 phénomènes sur T1 = l1(x);l1(y);e1(x) et T2 = l2(x);l2(y);e2(x);e2(y);l2(x)',
        body: (
          <ExTable
            headers={['Phénomène', 'Ordonnancement illustrant le conflit']}
            monoCols={[1]}
            rows={[
              ['a) Lecture impropre (EL)', 'l1(x); l1(y); e1(x); l2(x); …  (T2 lit x modifié par T1 non encore validée !)'],
              ['b) Perte de màj (EE)', 'l1(x); l2(x); l1(y); l2(y); e1(x); e2(x); e2(y); l2(x)  (e2(x) écrase e1(x) !)'],
              ['c) Lecture non-reproductible (LE)', 'l2(x); l2(y); e2(x); e2(y); l1(x); l1(y); e1(x); l2(x)  (T2 relit x modifié par e1(x) !)'],
            ]}
          />
        ),
      },
    ],
  },

  /* ===================== TD 6 EX 2 ===================== */
  {
    id: 'bex-6-2',
    group: 'td6',
    moduleId: 'b6',
    ref: 'TD 6 · Ex 2',
    title: 'Protocole 2PL, O3’ & O4’, diagnostic S-2PL sur O5 & Graphes QAQ',
    prompt: (
      <p>
        1) Comment 2PL empêche les 3 anomalies. 2) Ordonnancements 2PL pour T1/T2, O3’ et O4’. 3) O5 est-il S-2PL ?
        4) Graphes Qui Attend Quoi (QAQ) et moments d’interblocage. 5) Avantages / inconvénients de 2PL vs S-2PL.
      </p>
    ),
    steps: [
      {
        title: '1 & 2. Blocage des anomalies par 2PL & traces O3’ et O4’',
        body: (
          <div className="space-y-2 text-xs sm:text-sm">
            <p>
              <strong>1)</strong> En 2PL, chaque lecture exige <code>vp</code> et chaque écriture exige <code>ve</code>
              (incompatible avec <code>vp</code> et <code>ve</code> d’une autre transaction), et une transaction ne peut plus
              acquérir de verrou après sa première libération ⇒ aucun cycle de conflits ne peut se former (et en S-2PL, les
              écritures restent verrouillées jusqu’au <code>commit</code>, bloquant aussi toute lecture sale !).
            </p>
            <ExCode
              label="2a) Exemple 2PL pour T1 puis T2 (sans interblocage)"
              code={`vp1(x); l1(x); vp1(y); l1(y); ve1(x); e1(x); lib1(y); lib1(x); c1;
vp2(x); l2(x); vp2(y); l2(y); ve2(x); e2(x); ve2(y); e2(y); l2(x); lib2(x); lib2(y); c2`}
            />
            <p>
              <strong>2b) Transactions extraites :</strong>
              • De O3 : <code>T1 = l1(x); l1(z)</code> · <code>T2 = l2(y); l2(x); e2(y); e2(x)</code> · <code>T3 = l3(z); l3(y); e3(z)</code> → ordonnancement 2PL <code>O3’</code> selon <code>T1 ; T2 ; T3</code>.<br />
              • De O4 : <code>T3 = e3(z)</code> · <code>T4 = l4(x); e4(x); l4(y); e4(y)</code> · <code>T5 = l5(y); l5(x); l5(z)</code> → comme O4 avait un cycle, <code>O4’</code> doit sérialiser en <code>T4 ; T5 ; T3</code> (ou <code>T5 ; T4 ; T3</code>) avec <code>vp/ve/lib/c</code> !
            </p>
          </div>
        ),
      },
      {
        title: '3, 4 & 5. Diagnostic O5 (S-2PL), Graphes QAQ & Comparatif 2PL vs S-2PL',
        body: (
          <div className="space-y-2 text-xs sm:text-sm">
            <ResultBanner>
              3) O5 NE peut PAS provenir de S-2PL ! T1 libère x (lib1(x)) et z (lib1(z)) AVANT son commit c1 (et T2 libère avant c2). Il est en revanche valide en 2PL classique.
            </ResultBanner>
            <p>
              <strong>4) Graphe QAQ et risques d’interblocage :</strong>
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>O4 (fort risque de deadlock !) :</strong> <code>T4</code> verrouille <code>x</code> (<code>x → T4</code>)
                et <code>T5</code> verrouille <code>y</code> (<code>y → T5</code>). Quand <code>T5</code> demande <code>x</code>{' '}
                (<code>T5 → x</code>) et <code>T4</code> demande <code>y</code> (<code>T4 → y</code>), on obtient le cycle{' '}
                <strong><code>T4 → y → T5 → x → T4</code> ⇒ INTERBLOCAGE !</strong>
              </li>
              <li>
                <strong>O3 :</strong> <code>T2</code> détient <code>vp2(x)</code>, <code>T1</code> détient <code>vp1(x)</code> ;
                quand <code>T2</code> veut promouvoir en <code>ve2(x)</code> elle attend <code>T1</code> (<code>T2 → x → T1</code>),
                et si <code>T1</code> attend <code>z</code> détenu par <code>T3</code> qui attend <code>y</code> détenu par{' '}
                <code>T2</code> ⇒ cycle possible <code>T1 → z → T3 → y → T2 → x → T1</code> !
              </li>
              <li><strong>O5 :</strong> aucun cycle dans le QAQ (<code>T2</code> attend <code>z</code> libéré par <code>T1</code> avant que <code>T1</code> ne demande quoi que ce soit à <code>T2</code>) ⇒ pas d’interblocage.</li>
            </ul>
            <ExTable
              headers={['Protocole', 'Avantages', 'Inconvénients']}
              rows={[
                ['2PL', 'Conflit-sérialisabilité garantie · Plus de concurrence (libération anticipée)', 'NON recouvrable (annulations en cascade) · Interblocages possibles'],
                ['S-2PL', 'Conflit-sérialisabilité + Recouvrabilité + zéro cascade !', 'Interblocages toujours possibles · Verrous tenus plus longtemps (concurrence réduite)'],
              ]}
            />
          </div>
        ),
      },
    ],
  },
];
