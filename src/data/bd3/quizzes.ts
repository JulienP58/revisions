import { Bd3QuizQuestion } from '../../types';

export const BD3_QUIZ_QUESTIONS: Bd3QuizQuestion[] = [
  // ======================== B1 : ALGEBRE & SQL (9) ========================
  {
    id: 'bq-01',
    moduleId: 'b1',
    difficulty: 'facile',
    question: 'Parmi ces ensembles d’opérateurs d’algèbre relationnelle, lequel contient EXACTEMENT les 5 opérations de base ?',
    options: [
      'Projection (π), Sélection (σ), Union (∪), Différence (−), Produit cartésien (×)',
      'Projection (π), Sélection (σ), Union (∪), Intersection (∩), Jointure naturelle (⋈)',
      'Projection (π), Sélection (σ), Jointure interne, Jointure externe, Division',
      'Union (∪), Intersection (∩), Différence (−), Complément, Produit cartésien (×)',
    ],
    correctIndex: 0,
    explanation:
      'Les 5 opérateurs primitifs sont π, σ, ∪, − et ×. L’intersection (R − (R − S)), la jointure naturelle (π(σ(R × S))), la semi-jointure et la division en dérivent.',
  },
  {
    id: 'bq-02',
    moduleId: 'b1',
    difficulty: 'facile',
    question: 'Dans le modèle relationnel (Cours 1 Q2), que désignent respectivement le degré δ(R) et la cardinalité |R| ?',
    options: [
      'δ(R) = nombre d’attributs (colonnes) ; |R| = nombre de tuples (lignes)',
      'δ(R) = nombre de tuples (lignes) ; |R| = nombre d’attributs (colonnes)',
      'δ(R) = nombre de clés étrangères ; |R| = nombre de tables',
      'δ(R) = taille en octets ; |R| = nombre de pages disque',
    ],
    correctIndex: 0,
    explanation:
      'Ne pas confondre ! Degré δ(R) = nombre d’attributs du schéma ; Cardinalité Card(R) = |R| = nombre d’instances (tuples) dans la relation.',
  },
  {
    id: 'bq-03',
    moduleId: 'b1',
    difficulty: 'moyen',
    question: 'Soient R(A,B,C) et S(A,C). Comment se simplifie l’expression π_{R.A,R.B,R.C}(σ_{R.A=S.A ∧ R.C=S.C}(R × S)) (Cours 1 Q5b) ?',
    latex: '\\pi_{R.A, R.B, R.C}\\big(\\sigma_{R.A = S.A \\land R.C = S.C}(R \\times S)\\big) \\equiv \\;?',
    options: [
      'R ⋉ S (semi-jointure gauche de R par S)',
      'R ⋈ S (jointure naturelle)',
      'R •⋈ S (jointure externe gauche)',
      'R − S (différence)',
    ],
    correctIndex: 0,
    explanation:
      'On filtre R × S par égalité des attributs communs (A et C), puis on ne projette QUE sur les attributs de R : c’est la définition exacte de la semi-jointure gauche R ⋉ S ! (Remarque : comme S(A,C) ⊆ R(A,B,C), les attributs de R ⋈ S sont aussi {A,B,C}, donc en Q5a la projection sur R ∪ S donne R ⋈ S.)',
  },
  {
    id: 'bq-04',
    moduleId: 'b1',
    difficulty: 'facile',
    question: 'Que représente R − (R − S) sur deux relations R(A,B,C) et S(A,B,C) de même schéma (Cours 1 Q4) ?',
    options: ['R ∩ S (l’intersection)', 'R ∪ S (l’union)', 'S − R', 'R (la relation entière)'],
    correctIndex: 0,
    explanation:
      'On enlève de R les éléments qui ne sont pas dans S (i.e. R − S) : il ne reste exactement que les tuples communs à R et S, soit R ∩ S !',
  },
  {
    id: 'bq-05',
    moduleId: 'b1',
    difficulty: 'moyen',
    question: 'Dans le diagramme de Venn de la jointure externe gauche R •⋈_{A=A} S, quelle zone est coloriée ?',
    options: [
      'Tout le cercle gauche R (partie exclusive à R complétée par NULL + intersection R ⋈ S)',
      'Uniquement la partie de R qui n’est pas dans S',
      'Uniquement l’intersection centrale',
      'Les deux cercles R et S entièrement',
    ],
    correctIndex: 0,
    explanation:
      'La jointure externe gauche (LEFT OUTER JOIN) conserve TOUS les tuples de R : ceux qui matchent S (zone centrale) et ceux sans correspondance (partie gauche, attributs de S mis à NULL).',
  },
  {
    id: 'bq-06',
    moduleId: 'b1',
    difficulty: 'moyen',
    question: 'En SQL (TD 1 Q3.2), comment sélectionne-t-on les employés qui travaillent sur TOUS les projets ayant débuté le 01/01/2013 ?',
    options: [
      'Double NOT EXISTS : aucun projet du 01/01/2013 n’est tel que l’employé n’y a pas travaillé',
      'Un simple WHERE datedebut = \'01-JAN-2013\'',
      'Un seul EXISTS sur la table Travail',
      'Une jointure externe RIGHT JOIN sur Projet',
    ],
    correctIndex: 0,
    explanation:
      'La division relationnelle « pour tout p ∈ P, e travaille sur p » s’écrit logiquement ¬∃p ∈ P, ¬(e travaille sur p) → SELECT matrempl FROM Employe e WHERE NOT EXISTS (SELECT * FROM Projet p WHERE p.datedebut = … AND NOT EXISTS (SELECT * FROM Travail t WHERE t.matrempl = e.matrempl AND t.nuproj = p.nuproj)).',
  },
  {
    id: 'bq-07',
    moduleId: 'b1',
    difficulty: 'examen',
    question: 'Dans TD 1 Q3.5 (« afficher CHAQUE service et sa contribution au projet 222, même s’il n’a pas contribué »), quelle erreur détruit les services à 0 contribution ?',
    options: [
      'Mettre WHERE t.nuproj = \'222\' après le LEFT JOIN au lieu de filtrer dans le ON (ou une sous-requête)',
      'Utiliser GROUP BY s.nuserv, s.libserv',
      'Utiliser FLOOR(COALESCE(SUM(t.tpsjourm), 0) / 60)',
      'Utiliser LEFT OUTER JOIN',
    ],
    correctIndex: 0,
    explanation:
      'Si l’on met WHERE t.nuproj = \'222\' sur le résultat d’un LEFT JOIN, les services sans travail sur le projet 222 ont t.nuproj = NULL et sont éliminés par le WHERE ! Il faut filtrer t.nuproj = \'222\' dans le ON ou dans une sous-requête pré-filtrée.',
  },
  {
    id: 'bq-08',
    moduleId: 'b1',
    difficulty: 'moyen',
    question: 'Dans TD 1 Q3.3 (« employés ayant travaillé sur au moins 2 lots différents d’un même projet un même jour »), quelle clause SQL est indispensable ?',
    options: [
      'GROUP BY t.matrempl, e.nom, e.prenom, t.datejour, p.nuproj, p.libproj HAVING COUNT(DISTINCT t.nulot) >= 2',
      'WHERE COUNT(t.nulot) >= 2',
      'GROUP BY t.matrempl HAVING COUNT(*) >= 2',
      'ORDER BY t.nulot DESC',
    ],
    correctIndex: 0,
    explanation:
      'On regroupe par (employé, jour, projet) et on filtre le groupe avec HAVING COUNT(DISTINCT t.nulot) >= 2 (impossible d’utiliser une fonction d’agrégation dans WHERE !).',
  },
  {
    id: 'bq-09',
    moduleId: 'b1',
    difficulty: 'facile',
    question: 'Dans TD 1 Q1, l’énoncé précise « un employé ne peut être directeur que d’un seul service ». Quelle contrainte SQL impose cette unicité sur Service(nuserv, libserv, matrdir) ?',
    options: [
      'UNIQUE (et FOREIGN KEY REFERENCES Employe(matrempl)) sur matrdir',
      'PRIMARY KEY sur matrdir uniquement',
      'CHECK (matrdir > 0)',
      'NOT NULL suffit pour garantir l’unicité',
    ],
    correctIndex: 0,
    explanation:
      'nuserv est déjà la clé primaire de Service ; la contrainte UNIQUE sur matrdir empêche un même employé d’être directeur de deux services différents, et la clé étrangère garantit que le directeur existe dans Employe.',
  },

  // ======================== B2 : DF & FORMES NORMALES (9) ========================
  {
    id: 'bq-10',
    moduleId: 'b2',
    difficulty: 'moyen',
    question: 'Sur l’instance Notes (Cours 1 p.5), laquelle de ces DF est FAUSSE sur l’instance ?',
    options: [
      'cc → diplome (cc = 15 apparaît en L3 info ET en L3 miage)',
      'noetu → nom, prenom, diplome',
      'codemat → titre, resp',
      'noetu, codemat → cc, exam',
    ],
    correctIndex: 0,
    explanation:
      '27845E (L3 info) a cc = 15 en BD2 et 64289C (L3 miage) a aussi cc = 15 en IHM : même valeur de cc mais diplôme différent ⇒ cc → diplome est violée !',
  },
  {
    id: 'bq-11',
    moduleId: 'b2',
    difficulty: 'facile',
    question: 'Quelle règle de dérivation (Cours 1 p.4) permet de déduire X, W → Z à partir de X → Y et W, Y → Z ?',
    options: ['Pseudo-transitivité', 'Augmentation', 'Union', 'Décomposition'],
    correctIndex: 0,
    explanation:
      'Pseudo-transitivité : X → Y et W, Y → Z ⇒ X, W → Z (on remplace Y par X dans la seconde DF).',
    explanationLatex: 'X \\to Y \\;\\land\\; W,Y \\to Z \\implies X,W \\to Z',
  },
  {
    id: 'bq-12',
    moduleId: 'b2',
    difficulty: 'moyen',
    question: 'Dans TD 2 Ex 1 (emploi du temps collège), pourquoi un professeur NE peut-il PAS être responsable de plusieurs groupes ?',
    options: [
      'À cause de la DF (3) : id_prof_resp → id_groupe',
      'À cause de la DF (2) : id_groupe → id_prof_resp',
      'À cause de la DF (1) : id_matiere, id_groupe → id_prof_ens',
      'Un prof peut en fait être responsable de plusieurs groupes',
    ],
    correctIndex: 0,
    explanation:
      'La DF (3) id_prof_resp → id_groupe signifie qu’à un id_prof_resp correspond AU PLUS UN id_groupe ! (Tandis que (2) dit qu’un groupe n’a qu’un seul prof responsable.)',
  },
  {
    id: 'bq-13',
    moduleId: 'b2',
    difficulty: 'examen',
    question: 'Dans TD 2 Ex 1 Q4, combien de clés candidates possède R’(id_matiere, id_groupe, id_prof_ens, id_corresp_ele, id_prof_resp) muni des DF (1)–(5) ?',
    options: [
      '4 clés : {mat,grp}, {mat,prof_resp}, {grp,prof_ens} et {prof_resp,prof_ens}',
      '1 seule clé : {id_matiere, id_groupe}',
      '2 clés : {mat,grp} et {grp,prof_ens}',
      '3 clés : {mat,grp}, {mat,prof_resp} et {grp,prof_ens}',
    ],
    correctIndex: 0,
    explanation:
      'Comme id_groupe ↔ id_prof_resp (DF 2 et 3), on peut substituer l’un par l’autre dans {mat, grp} et dans {grp, prof_ens}, ce qui donne 2 × 2 = 4 clés candidates !',
  },
  {
    id: 'bq-14',
    moduleId: 'b2',
    difficulty: 'moyen',
    question: 'Pour R(A..J) muni de {A,B,D→E ; A,B→G ; B→F ; C→J ; C,J→I ; G→H} (TD 2 Ex 3), que vaut {A, C, G}+ et quelle est la clé de R ?',
    options: [
      '{A, C, G}+ = {A, C, G, H, I, J} ; unique clé = {A, B, C, D}',
      '{A, C, G}+ = {A, C, G, H, J} ; unique clé = {A, B, D}',
      '{A, C, G}+ = {A, B, C, G, H, I, J} ; clé = {A, B, C}',
      '{A, C, G}+ = {A, C, G, H} ; clé = {A, B, C, D, G}',
    ],
    correctIndex: 0,
    explanation:
      'G→H, C→J puis C,J→I donnent {A,C,G}+ = {A,C,G,H,I,J}. Les attributs jamais en partie droite sont {A,B,C,D} et {A,B,C,D}+ = U tout entier ⇒ unique clé {A,B,C,D}.',
  },
  {
    id: 'bq-15',
    moduleId: 'b2',
    difficulty: 'examen',
    question: 'Dans TD 2 Ex 4 (Laboratoire végétaux), quelles sont TOUTES les clés du schéma complet (DF 1 à 9) ?',
    options: [
      '{mois, jour, noplant} et {mois, jour, emplacement}',
      '{jour, noplant} uniquement',
      '{mois, noplant} et {mois, emplacement}',
      '{jour, emplacement, idprotocole}',
    ],
    correctIndex: 0,
    explanation:
      'mois et jour n’apparaissent jamais en partie droite, donc sont obligatoires dans toute clé. Ni {mois, jour}+ ne suffit ; en ajoutant noplant OU emplacement (interchangeables via (1) et (2)), on détermine les 15 attributs !',
  },
  {
    id: 'bq-16',
    moduleId: 'b2',
    difficulty: 'examen',
    question: 'Soit R(A,B,C,D,E) avec DF = {A→B ; B,C→E ; E,D→A} (TD 2 Ex 5 Q2). Quelle est sa forme normale maximale ?',
    options: [
      '3FN, mais PAS FNBCK',
      'FNBCK (donc 3FN)',
      '2FN seulement (pas 3FN)',
      '1FN seulement (pas 2FN)',
    ],
    correctIndex: 0,
    explanation:
      'Les 3 clés candidates sont {A,C,D}, {B,C,D} et {C,D,E}. Tout attribut (A,B,C,D,E) appartient à une clé ⇒ R est en 3FN ! En revanche, aucune partie gauche (A ; B,C ; E,D) n’est super-clé ⇒ PAS en FNBCK !',
  },
  {
    id: 'bq-17',
    moduleId: 'b2',
    difficulty: 'facile',
    question: 'Soit R(A, B, C, D) avec DF = {} (aucune dépendance non triviale, TD 2 Ex 5 Q3). Est-elle en FNBCK ?',
    options: [
      'OUI, elle est en FNBCK (unique clé = {A,B,C,D})',
      'NON, il faut au moins une DF pour être en FNBCK',
      'Elle est en 2FN mais pas 3FN',
      'Impossible de conclure sans instance',
    ],
    correctIndex: 0,
    explanation:
      'Toute relation sans aucune DF non triviale a pour unique clé l’ensemble de tous ses attributs et vérifie vacuement la condition FNBCK !',
  },
  {
    id: 'bq-18',
    moduleId: 'b2',
    difficulty: 'moyen',
    question: 'Dans TD 2 Ex 2 (approvisionnement : (1) codef→nomf, (2) codep→designation, (3) codep,codef→prix_unit, (4) codef→adressef, (5) codep,codef→tva, (6) codep,codef,jourlivr→qte), quelle est l’unique clé ?',
    options: [
      '{codep, codef, jourlivr}',
      '{codep, codef}',
      '{codef, jourlivr}',
      '{codep, codef, jourlivr, qte}',
    ],
    correctIndex: 0,
    explanation:
      'codep, codef et jourlivr n’apparaissent jamais en partie droite, donc appartiennent à toute clé. Leur fermeture contient tous les attributs ⇒ unique clé {codep, codef, jourlivr}. (Pas 3FN ni 2FN car codef→nomf dépend d’une partie de la clé !)',
  },

  // ======================== B3 : NORMALISATION (9) ========================
  {
    id: 'bq-19',
    moduleId: 'b3',
    difficulty: 'moyen',
    question: 'Dans TD 3 Ex 1, R(nopers, nomevt, datevt, salle) avec nopers→salle, salle,datevt→nomevt, nomevt,datevt→salle est décomposée en R1(nopers, salle) et R2(salle, datevt, nomevt). Pourquoi cette décomposition est-elle NON SPI ?',
    options: [
      'L’attribut commun salle n’est clé ni de R1 ni de R2 : on perd qui gère quel événement à quelle date',
      'Elle perd la DF nopers → salle',
      'R1 et R2 n’ont aucun attribut en commun',
      'Elle est en fait SPI mais pas SPDF',
    ],
    correctIndex: 0,
    explanation:
      'R1 ∩ R2 = {salle}. Or salle ne détermine ni nopers (plusieurs gestionnaires par salle) ni (datevt, nomevt) (plusieurs dates par salle) : la jointure génère des tuples parasites ! Pour la rendre SPI + SPDF + 3FN, il faut ajouter R3(nopers, datevt) (la clé globale).',
  },
  {
    id: 'bq-20',
    moduleId: 'b3',
    difficulty: 'examen',
    question: 'Dans TD 3 Ex 2 (DF2 = {A,B→C ; C→A ; C→D}), on décompose R(A,B,C,D) en R1(A,C,D) et R2(B,C). Quelles propriétés vérifie cette décomposition ?',
    options: [
      'SPI (oui) et NON SPDF (perd A,B → C)',
      'NON SPI et SPDF',
      'SPI et SPDF',
      'NON SPI et NON SPDF',
    ],
    correctIndex: 0,
    explanation:
      'R1 ∩ R2 = {C} et C+ = {C,A,D} = R1 ⇒ SPI par Heath ! Mais DF1 = {C→A, C→D} et DF2 = ∅ ne permettent pas de retrouver A,B → C ⇒ NON SPDF !',
  },
  {
    id: 'bq-21',
    moduleId: 'b3',
    difficulty: 'examen',
    question: 'Dans TD 3 Ex 2 (DF1 = {B→C ; D→A}), on décompose R(A,B,C,D) en R1(B,C) et R2(A,D). Quelles propriétés vérifie cette décomposition ?',
    options: [
      'SPDF (oui) et NON SPI (intersection vide !)',
      'SPI et SPDF',
      'SPI et NON SPDF',
      'NON SPI et NON SPDF',
    ],
    correctIndex: 0,
    explanation:
      'Les 2 DF sont conservées (SPDF), mais R1 ∩ R2 = ∅ : R1 ⋈ R2 est un produit cartésien qui invente des combinaisons inexistantes (il manque la clé R3(B,D)) !',
  },
  {
    id: 'bq-22',
    moduleId: 'b3',
    difficulty: 'examen',
    question: 'Dans TD 3 Ex 2 (DF3 = {A→B ; B→C ; C→D}), on décompose R en R1(A,B), R2(A,D), R3(C,D). Quelles propriétés vérifie-t-elle ?',
    options: [
      'NON SPI et NON SPDF (perd B → C et jointure sur D non-clé)',
      'SPI et SPDF',
      'SPI et NON SPDF',
      'NON SPI et SPDF',
    ],
    correctIndex: 0,
    explanation:
      'B → C est perdue (NON SPDF) et la jointure finale avec R3(C,D) se fait sur D qui n’est clé ni de R12(A,B,D) ni de R3(C,D) (NON SPI) !',
  },
  {
    id: 'bq-23',
    moduleId: 'b3',
    difficulty: 'moyen',
    question: 'Dans l’algorithme de synthèse de Bernstein (3FN), à quel moment doit-on AJOUTER une relation supplémentaire ?',
    options: [
      'Quand aucune des relations créées à partir des DF de la couverture minimale ne contient une clé globale de R',
      'Toujours, pour dupliquer chaque clé étrangère',
      'Uniquement quand la relation de départ est déjà en FNBCK',
      'Quand deux DF ont la même partie gauche',
    ],
    correctIndex: 0,
    explanation:
      'Cette étape finale garantit que la décomposition obtenue par Bernstein est toujours SPI (sans perte d’information) en plus d’être 3FN et SPDF ! (Ex. TD 3 Ex 1, Ex 4, Ex 5.)',
  },
  {
    id: 'bq-24',
    moduleId: 'b3',
    difficulty: 'moyen',
    question: 'Dans TD 3 Ex 4 (Films/Festivals : TITRE→DATE,REAL ; TITRE,NOMFEST→PRIX ; NOMACT→NAT), quelle est la clé globale de R qu’il faut ajouter à la fin de Bernstein ?',
    options: [
      'R4(TITRE, NOMFEST, NOMACT)',
      'R4(TITRE, NOMFEST)',
      'R4(TITRE, NOMACT)',
      'Aucune table supplémentaire n’est nécessaire',
    ],
    correctIndex: 0,
    explanation:
      'TITRE, NOMFEST et NOMACT n’apparaissent jamais à droite et déterminent tous les attributs ⇒ clé unique {TITRE, NOMFEST, NOMACT}. Aucune des 3 tables issues des DF ne la contient, donc on ajoute R4(TITRE, NOMFEST, NOMACT) !',
  },
  {
    id: 'bq-25',
    moduleId: 'b3',
    difficulty: 'examen',
    question: 'Dans TD 3 Ex 5 (Personnel/Expériences : noe→nome,nobur ; noms→chef ; nobur→bat ; noe,nobur→noms ; bat,projet→exp), quelle DF contient un attribut SUPERFLU à gauche ?',
    options: [
      'noe, nobur → noms se réduit à noe → noms (car noe → nobur)',
      'bat, projet → exp se réduit à projet → exp',
      'noe → nome, nobur est redondante',
      'Aucune DF n’a d’attribut superflu',
    ],
    correctIndex: 0,
    explanation:
      'Comme noe → nobur est déjà dans DF, on a {noe}+ ⊇ {noe, nobur} ⊇ {noms} : nobur est superflu dans noe, nobur → noms !',
  },
  {
    id: 'bq-26',
    moduleId: 'b3',
    difficulty: 'moyen',
    question: 'Dans TD 3 Ex 5 Q2, pourquoi la décomposition R1(noe,nome,nobur,noms), R2(noms,chef), R3(nobur,bat), R4(bat,projet,exp) est-elle NON SPI ?',
    options: [
      'Elle perd la liaison (noe, projet) : la jointure avec R4 se fait sur bat qui n’est pas clé !',
      'Elle perd la DF noms → chef',
      'R1 et R2 ne partagent aucun attribut',
      'nobur n’est pas clé de R3',
    ],
    correctIndex: 0,
    explanation:
      'La clé globale est {noe, projet}. En joignant sur bat, si deux employés du même bâtiment travaillent sur deux projets distincts, la jointure les associe tous aux deux projets : on perd quel employé travaille sur quel projet !',
  },
  {
    id: 'bq-27',
    moduleId: 'b3',
    difficulty: 'facile',
    question: 'Compare les garanties de Bernstein (3FN) et de l’algorithme de décomposition (FNBCK) :',
    options: [
      'Bernstein : toujours 3FN + SPI + SPDF ; Décomposition FNBC : toujours FNBCK + SPI (SPDF non garanti)',
      'Décomposition FNBC garantit toujours FNBCK + SPI + SPDF',
      'Bernstein peut perdre des informations (non SPI)',
      'Les deux produisent toujours exactement les mêmes tables',
    ],
    correctIndex: 0,
    explanation:
      'C’est le théorème fondamental de la normalisation : 3FN autorise toujours SPI + SPDF simultanément, alors qu’en FNBCK on peut parfois être contraint de sacrifier SPDF.',
  },

  // ======================== B4 : EVALUATION & OPTIMISATION (9) ========================
  {
    id: 'bq-28',
    moduleId: 'b4',
    difficulty: 'facile',
    question: 'Dans la chaîne « Analyse/traduction → Optimisation → Exécution » (Cours 2 Q1), quelle étape exploite les statistiques collectées par le SGBD ?',
    options: [
      'L’Optimisation uniquement',
      'L’Analyse/traduction uniquement',
      'L’Exécution uniquement',
      'Les trois étapes également',
    ],
    correctIndex: 0,
    explanation:
      'L’analyse/traduction vérifie la syntaxe/droits et traduit SQL en arbre algébrique initial ; l’OPTIMISEUR utilise les statistiques pour estimer les coûts et choisir le meilleur plan physique.',
  },
  {
    id: 'bq-29',
    moduleId: 'b4',
    difficulty: 'facile',
    question: 'Quel est l’ordre de grandeur du coût d’une jointure par TRI-FUSION sur deux relations NON triées de n et m pages (Cours 2) ?',
    options: [
      'O(n log n + m log m)',
      'O(n + m)',
      'O(n · m)',
      'O(n log m)',
    ],
    correctIndex: 0,
    explanation:
      'Trier R coûte O(n log n), trier S coûte O(m log m), et la fusion coûte O(n + m), dominé par O(n log n + m log m). Si elles sont déjà triées, il ne reste que O(n + m) !',
  },
  {
    id: 'bq-30',
    moduleId: 'b4',
    difficulty: 'moyen',
    question: 'Dans TD 4 Ex 1 : WHERE annee = 2009 OR (annee = 2009 AND id_auteur = \'Gard\'), que fait la phase d’analyse/simplification booléenne ?',
    options: [
      'Par absorption (A ∨ (A ∧ B) ≡ A), la condition se simplifie en annee = 2009, permettant d’utiliser l’index B+ en O(log n) !',
      'Elle force un parcours séquentiel O(n) à cause du OR',
      'Elle élimine le prédicat annee = 2009',
      'Elle crée un produit cartésien',
    ],
    correctIndex: 0,
    explanation:
      'Tout tuple vérifiant (annee=2009 AND id_auteur=\'Gard\') vérifie déjà annee=2009 ! La simplification en σ_{annee=2009}(livres) permet d’exploiter l’index B+ sur annee !',
  },
  {
    id: 'bq-31',
    moduleId: 'b4',
    difficulty: 'moyen',
    question: 'Avec distribution uniforme et attributs indépendants, quelle est la sélectivité S d’une DISJONCTION (c1 OR c2) (Cours 2 Q5) ?',
    options: [
      'S(c1) + S(c2) − S(c1) × S(c2)',
      'S(c1) + S(c2)',
      'S(c1) × S(c2)',
      'max(S(c1), S(c2))',
    ],
    correctIndex: 0,
    explanation:
      'Formule de Poincaré (probabilité d’une union d’événements indépendants) : P(A ∪ B) = P(A) + P(B) − P(A)P(B) = 1 − (1−S1)(1−S2).',
    explanationLatex: 'S(c_1 \\lor c_2) = S_1 + S_2 - S_1 \\cdot S_2',
  },
  {
    id: 'bq-32',
    moduleId: 'b4',
    difficulty: 'moyen',
    question: 'Dans TD 4 Ex 3 (auteurs : Ta = 10 000, tailles 2+4+4+3+4 = 17 o ; livres : Tl = 200 000, tailles 2+3+4+2+1 = 12 o, id_auteur FK→PK), quelle est la cardinalité de auteurs ⋈ livres (Q2.3) ?',
    options: [
      '200 000 tuples (chaque livre a exactement 1 auteur)',
      '10 000 tuples',
      '2 000 000 000 tuples (Ta × Tl)',
      '210 000 tuples (Ta + Tl)',
    ],
    correctIndex: 0,
    explanation:
      'id_auteur est clé étrangère dans livres référençant la clé primaire de auteurs : chaque tuple de livres joint avec exactement 1 tuple de auteurs ⇒ cardinalité = Tl = 200 000 (et taille par tuple = 17 + 12 = 29 octets en SELECT *, soit 5 800 000 octets) !',
  },
  {
    id: 'bq-33',
    moduleId: 'b4',
    difficulty: 'examen',
    question: 'Dans TD 4 Ex 3 Q2.4 : SELECT * FROM livres WHERE annee >= 2007 (Tl = 200 000, annee entière uniforme dans [2000..2010], 11 années), quelle est la cardinalité estimée ?',
    options: [
      '≈ 72 727 tuples (sélectivité 4/11 : années 2007, 2008, 2009, 2010)',
      '≈ 60 000 tuples (3/10)',
      '≈ 18 182 tuples (1/11)',
      '200 000 tuples',
    ],
    correctIndex: 0,
    explanation:
      'Entre 2000 et 2010 inclus, il y a nd5 = 11 années distinctes ; annee >= 2007 retient 4 années (2007, 2008, 2009, 2010), soit S = 4/11 et 200 000 × 4 / 11 ≈ 72 727 tuples (ou en continu (2010−2007)/(2010−2000) = 3/10 = 60 000 ; en examen on précise bien discrète 4/11 vs continue 3/10 !).',
  },
  {
    id: 'bq-34',
    moduleId: 'b4',
    difficulty: 'moyen',
    question: 'Quelles opérations d’algèbre relationnelle peuvent produire un résultat de taille SUPÉRIEURE à la taille de leurs opérandes (TD 4 Ex 3 Q3) ?',
    options: [
      'Le produit cartésien (×), la jointure (⋈) et l’union (∪)',
      'La sélection (σ) et la projection (π)',
      'Uniquement la différence (−)',
      'Aucune opération n’augmente jamais la taille',
    ],
    correctIndex: 0,
    explanation:
      '× multiplie les cardinalités et additionne les largeurs ; ⋈ peut dépasser max(|R|,|S|) et élargit les tuples ; ∪ additionne les cardinalités. À l’inverse, σ, π, ∩ et − réduisent (ou conservent) toujours la taille.',
  },
  {
    id: 'bq-35',
    moduleId: 'b4',
    difficulty: 'moyen',
    question: 'Dans TD 4 Ex 3 Q4, pourquoi effectuer σ_{annee=2009}(livres) AVANT la jointure avec auteurs est-il bien meilleur que de faire la jointure d’abord ?',
    options: [
      'La sélection divise par 11 la taille de livres (~18 182 tuples au lieu de 200 000) AVANT d’élargir les tuples par jointure !',
      'Parce que la jointure ne fonctionne pas sur 200 000 tuples',
      'Parce que le résultat final contient moins de tuples',
      'Cela change la sémantique de la requête SQL',
    ],
    correctIndex: 0,
    explanation:
      'Jointure d’abord produit 200 000 × 29 o = 5,8 Mo intermédiaires ! Sélection d’abord produit seulement ~18 182 × 12 o ≈ 218 Ko, puis jointure ~18 182 × 29 o ≈ 527 Ko : près de 8× moins d’octets manipulés !',
  },
  {
    id: 'bq-36',
    moduleId: 'b4',
    difficulty: 'facile',
    question: 'Quel est le coût d’une projection de R (n pages) SANS élimination de doublons vs AVEC élimination de doublons et tri ?',
    options: [
      'O(n) sans doublons ; O(n log n) avec tri et élimination des doublons',
      'O(log n) sans doublons ; O(n) avec tri',
      'O(n²) dans les deux cas',
      'O(1) sans doublons ; O(n) avec tri',
    ],
    correctIndex: 0,
    explanation:
      'Sans DISTINCT, un simple balayage séquentiel suffit : O(n). Avec DISTINCT par tri, il faut trier les n pages : O(n log n).',
  },

  // ======================== B5 : INDEX & ARBRES B+ (9) ========================
  {
    id: 'bq-37',
    moduleId: 'b5',
    difficulty: 'facile',
    question: 'Un index SECONDAIRE (construit sur un attribut sur lequel le fichier de données n’est PAS trié) peut-il être clairsemé ?',
    options: [
      'NON, un index secondaire doit obligatoirement être DENSE (1 entrée par tuple)',
      'OUI, il suffit d’une entrée par bloc',
      'OUI, si l’attribut est une clé candidate',
      'Un index secondaire ne contient aucun pointeur',
    ],
    correctIndex: 0,
    explanation:
      'Un index clairsemé ne pointe que sur la première clé de chaque bloc et suppose que les tuples soient triés physiquement dans le fichier (index primaire). Sur un fichier non trié, il faut pointer chaque tuple ⇒ index dense obligatoire !',
  },
  {
    id: 'bq-38',
    moduleId: 'b5',
    difficulty: 'facile',
    question: 'Dans un arbre B+ où chaque bloc contient au maximum n clés, combien de pointeurs contient au maximum chaque bloc ?',
    options: ['n + 1 pointeurs', 'n pointeurs', '2n pointeurs', 'n − 1 pointeurs'],
    correctIndex: 0,
    explanation:
      'Nœud interne : n clés séparent n + 1 intervalles, donc n + 1 pointeurs fils. Feuille : n pointeurs vers les données + 1 pointeur vers la feuille suivante = n + 1 pointeurs.',
  },
  {
    id: 'bq-39',
    moduleId: 'b5',
    difficulty: 'moyen',
    question: 'Selon Garcia-Molina, Ullman & Widom (TD 5 Ex 1), combien de pointeurs AU MINIMUM doit utiliser un nœud INTERMÉDIAIRE d’ordre n ?',
    options: [
      '⌈(n + 1) / 2⌉ pointeurs',
      '⌊n / 2⌋ pointeurs',
      '2 pointeurs',
      'n pointeurs',
    ],
    correctIndex: 0,
    explanation:
      'Racine : min 2 pointeurs. Intermédiaire : min ⌈(n+1)/2⌉ pointeurs. Feuille : min ⌊(n+1)/2⌋ pointeurs de données (+ 1 pointeur chaînage).',
    explanationLatex: '\\lceil (n+1) / 2 \\rceil',
  },
  {
    id: 'bq-40',
    moduleId: 'b5',
    difficulty: 'examen',
    question: 'Un arbre B+ a 2 niveaux SANS compter la racine (donc 3 niveaux : racine → intermédiaires → feuilles) et n = 5 clés par bloc (TD 5 Ex 2 Q8–9). Quel est le nb MAX et MIN de clés indexées ?',
    options: [
      'Max = 180 clés (6 × 6 × 5) ; Min = 18 clés (2 × 3 × 3)',
      'Max = 30 clés (6 × 5) ; Min = 6 clés (2 × 3)',
      'Max = 125 clés (5 × 5 × 5) ; Min = 12 clés (2 × 3 × 2)',
      'Max = 216 clés (6³) ; Min = 8 clés (2³)',
    ],
    correctIndex: 0,
    explanation:
      'Max : racine 6 ptrs → 6 internes × 6 ptrs = 36 feuilles × 5 clés = 180 clés. Min : racine 2 ptrs → 2 internes × ⌈6/2⌉=3 ptrs = 6 feuilles × ⌊6/2⌋=3 clés = 18 clés !',
    explanationLatex: '\\max = 6 \\times 6 \\times 5 = 180 \\qquad;\\qquad \\min = 2 \\times 3 \\times 3 = 18',
  },
  {
    id: 'bq-41',
    moduleId: 'b5',
    difficulty: 'moyen',
    question: 'Un bloc disque fait 8192 octets, une clé fait 4 octets et un pointeur fait 4 octets (TD 5 Q10). Combien de clés n un bloc B+ peut-il stocker au maximum ?',
    options: ['1023 clés', '1024 clés', '2048 clés', '511 clés'],
    correctIndex: 0,
    explanation:
      'Un bloc stocke n clés (4n octets) et n + 1 pointeurs (4(n+1) octets) : 4n + 4(n+1) ≤ 8192 ⇔ 8n ≤ 8188 ⇔ n = ⌊8188/8⌋ = 1023 clés ! (Piège classique : 1024 dépasserait de 4 octets !)',
    explanationLatex: '4n + 4(n+1) = 8n + 4 \\le 8192 \\implies n = 1023',
  },
  {
    id: 'bq-42',
    moduleId: 'b5',
    difficulty: 'facile',
    question: 'Dans un bloc intermédiaire B+ (n = 3) contenant les clés [14 | 52 | 78] (TD 5 Q7), vers quelles clés k dirige le 2e pointeur (entre 14 et 52) ?',
    options: [
      '14 ≤ k < 52',
      '14 < k ≤ 52',
      '14 < k < 52',
      'k ≤ 14',
    ],
    correctIndex: 0,
    explanation:
      'Dans un arbre B+ (convention Garcia-Molina & Fig. 1 du TD 5), une clé égale au séparateur part toujours vers le sous-arbre DROIT (≥) : P0: k < 14 ; P1: 14 ≤ k < 52 ; P2: 52 ≤ k < 78 ; P3: k ≥ 78 !',
  },
  {
    id: 'bq-43',
    moduleId: 'b5',
    difficulty: 'examen',
    question: 'Sur l’arbre B+ de la Figure 1 (n = 4, racine [14|24|33]), que provoque l’insertion successive de 28, puis 20, puis 8 (TD 5 Q11) ?',
    options: [
      '28 s’insère sans split ; 20 éclate la 2e feuille (monte 19) ; 8 éclate la 1re feuille ET éclate la racine (hauteur passe à 3) !',
      'Aucune clé ne provoque d’éclatement',
      'Seule l’insertion de 28 éclate la racine',
      'Les 3 clés s’insèrent dans la même feuille',
    ],
    correctIndex: 0,
    explanation:
      'Feuille 3 [24,27,29,_] a une place libre pour 28. Feuille 2 [14,16,19,22] est pleine → 20 la scinde en [14,16] et [19,20,22], racine devient [14|19|24|33] (pleine !). Puis 8 scinde [2,3,5,7] → monte 5, ce qui éclate la racine [5|14|19|24|33] : nouvelle racine [19] !',
  },
  {
    id: 'bq-44',
    moduleId: 'b5',
    difficulty: 'moyen',
    question: 'Dans TD 5 Q13, pourquoi insérer 20 puis supprimer 20 sur la Figure 1 NE redonne-t-il PAS l’arbre initial (Q13b) ?',
    options: [
      'Parce que l’insertion de 20 a scindé la 2e feuille en [14,16] et [19,20,22] ; en supprimant 20, [19,22] a encore 2 clés (≥ min = 2) donc ne fusionne PAS !',
      'Parce que la suppression dans un arbre B+ est impossible',
      'Parce que 20 n’est jamais supprimé de la racine',
      'Insérer puis supprimer la même clé redonne toujours exactement l’arbre initial',
    ],
    correctIndex: 0,
    explanation:
      'Comme la feuille droite [19, 22] respecte le minimum de 2 clés après suppression de 20, aucune fusion n’a lieu : on reste avec 5 feuilles au lieu de 4 ! (À l’inverse, [28] inséré puis supprimé sans split redonne exactement l’arbre original = Q13a !)',
  },
  {
    id: 'bq-45',
    moduleId: 'b5',
    difficulty: 'facile',
    question: 'Comment peut-on adapter un arbre B+ pour gérer efficacement des clés avec DOUBLONS (TD 5 Q14) ?',
    options: [
      'Soit utiliser des pages de débordement / listes de RIDs au niveau des feuilles, soit rendre chaque clé unique en la couplant au RID : (clé, RID)',
      'Interdire l’insertion de doublons dans la table',
      'Créer un nouvel arbre B+ séparé par doublon',
      'Doubler la taille de tous les blocs',
    ],
    correctIndex: 0,
    explanation:
      'Les deux solutions standards sont : (1) stocker une liste/bucket de RIDs (avec pages de débordement) par valeur distincte aux feuilles, ou (2) indexer la clé composite unique (k, RID).',
  },

  // ======================== B6 : TRANSACTIONS (9) ========================
  {
    id: 'bq-46',
    moduleId: 'b6',
    difficulty: 'facile',
    question: 'Quelle propriété ACID garantit qu’après un COMMIT, les modifications survivent même en cas de panne électrique, et par quelle technique ?',
    options: [
      'Durabilité — assurée par la journalisation (redo log / WAL) et les points de reprise (checkpoints)',
      'Isolation — assurée par le protocole 2PL',
      'Atomicité — assurée uniquement par les contraintes CHECK',
      'Cohérence — assurée par les index B+',
    ],
    correctIndex: 0,
    explanation:
      'Durabilité = persistance définitive après COMMIT grâce au journal (Write-Ahead Logging / Redo Log) écrit sur stockage non volatile + checkpoints.',
  },
  {
    id: 'bq-47',
    moduleId: 'b6',
    difficulty: 'moyen',
    question: 'Dans le Cours 4 Q5–6, l’ordonnancement S2 = L1(A); E1(A); L2(A); E2(A); L1(B); E1(B); L2(B); E2(B) est-il conflit-sérialisable ?',
    options: [
      'OUI, équivalent à S1 = T1 ; T2 (graphe acyclique T1 → T2 uniquement !)',
      'NON, il contient un cycle T1 ↔ T2',
      'NON, car T1 et T2 accèdent toutes deux à A et B',
      'OUI, équivalent à T2 ; T1',
    ],
    correctIndex: 0,
    explanation:
      'Sur A : E1(A) précède L2(A) et E2(A) ⇒ T1 → T2. Sur B : E1(B) précède L2(B) et E2(B) ⇒ T1 → T2 ! Aucune flèche T2 → T1 : on échange L2(A);E2(A) avec L1(B);E1(B) (objets différents) pour retomber sur S1 = T1 ; T2 !',
  },
  {
    id: 'bq-48',
    moduleId: 'b6',
    difficulty: 'examen',
    question: 'Dans TD 6 Ex 1 Q2a, l’ordonnancement O1 = l3(y), l4(x), l4(y), e4(x), e3(y) est-il conflit-sérialisable ?',
    options: [
      'OUI, conflit-équivalent à l’ordonnancement séquentiel T4 ; T3 (unique arête T4 → T3)',
      'NON, il y a un cycle T3 ↔ T4 sur y',
      'OUI, conflit-équivalent à T3 ; T4',
      'NON, car l3(y) et l4(y) sont en conflit',
    ],
    correctIndex: 0,
    explanation:
      'PIÈGE CLASSIQUE : l3(y) et l4(y) sont DEUX LECTURES (pas de conflit !). Le seul conflit est l4(y) → e3(y) (arête T4 → T3). En faisant glisser l3(y) après l4(x), l4(y), e4(x), on obtient T4 ; T3 !',
  },
  {
    id: 'bq-49',
    moduleId: 'b6',
    difficulty: 'examen',
    question: 'Dans TD 6 Ex 1 Q3, lesquels parmi O3 et O4 sont conflit-sérialisables ?',
    code: 'O3 = l2(y); l2(x); e2(y); l3(z); l3(y); l1(x); e2(x); l1(z); e3(z)\nO4 = l4(x); e4(x); l5(y); l5(x); l5(z); l4(y); e4(y); e3(z)',
    options: [
      'O3 est conflit-sérialisable (T1 → T2 → T3) ; O4 NE l’est PAS (cycle T4 ↔ T5)',
      'O3 et O4 sont tous deux conflit-sérialisables',
      'Ni O3 ni O4 ne sont conflit-sérialisables',
      'O4 est conflit-sérialisable, pas O3',
    ],
    correctIndex: 0,
    explanation:
      'Pour O3 : sur x, l1(x)→e2(x) (T1→T2) ; sur y, e2(y)→l3(y) (T2→T3) ; sur z, l1(z)→e3(z) (T1→T3) ⇒ acyclique (T1;T2;T3) ! Pour O4 : sur x, e4(x)→l5(x) (T4→T5) et sur y, l5(y)→e4(y) (T5→T4) ⇒ CYCLE !',
  },
  {
    id: 'bq-50',
    moduleId: 'b6',
    difficulty: 'facile',
    question: 'Quel phénomène survient lorsqu’une transaction T2 lit une valeur modifiée par T1 avant que T1 ne valide (puis T1 annule) ?',
    options: [
      'Lecture impropre (ou lecture sale / dirty read) — conflit EL',
      'Perte de mise à jour (lost update) — conflit EE',
      'Lecture non-reproductible — conflit LE',
      'Interblocage (deadlock)',
    ],
    correctIndex: 0,
    explanation:
      'Écriture non validée suivie d’une lecture par une autre transaction = lecture impropre (sale). Elle est empêchée à partir du Niveau 2 de cohérence (et par S-2PL).',
  },
  {
    id: 'bq-51',
    moduleId: 'b6',
    difficulty: 'moyen',
    question: 'Dans TD 6 Ex 2 Q3, l’ordonnancement O5 peut-il être le résultat d’une exécution sous S-2PL ?',
    code: 'O5 = vp1(x); l1(x); ve1(z); e1(z); lib1(x); ve2(x); e2(x); lib1(z); c1; vp2(z); l2(z); lib2(x); lib2(z); c2',
    options: [
      'NON (lib1(x) et lib1(z) ont lieu AVANT la validation c1 ! Mais O5 respecte 2PL classique)',
      'OUI, car chaque transaction libère tous ses verrous',
      'NON, car T1 acquiert ve1(z) après vp1(x)',
      'OUI, car il n’y a aucun interblocage',
    ],
    correctIndex: 0,
    explanation:
      'En S-2PL (2PL Strict), TOUS les verrous d’une transaction doivent être retenus jusqu’au COMMIT/ABORT. Ici T1 relâche x (lib1(x)) et z (lib1(z)) AVANT c1 (et T2 relâche avant c2) : interdit en S-2PL, mais valide en 2PL standard !',
  },
  {
    id: 'bq-52',
    moduleId: 'b6',
    difficulty: 'moyen',
    question: 'Quel problème subsiste avec le protocole 2PL classique mais est ÉLIMINÉ par S-2PL (2PL Strict) ?',
    options: [
      'Les ordonnancements non recouvrables et annulations en cascade (lectures sales)',
      'Les interblocages (deadlocks)',
      'La non-conflit-sérialisabilité',
      'Le besoin de verrous exclusifs',
    ],
    correctIndex: 0,
    explanation:
      '2PL classique autorise à relâcher un verrou exclusif avant COMMIT, permettant à T2 de lire une donnée non validée (annulation en cascade si T1 échoue). S-2PL retient les verrous jusqu’au COMMIT/ABORT ⇒ recouvrable et sans cascades ! (Mais les deadlocks restent possibles !)',
  },
  {
    id: 'bq-53',
    moduleId: 'b6',
    difficulty: 'facile',
    question: 'Dans le protocole d’exclusion mutuelle (verrou exclusif avant toute lecture/écriture, Cours 4), quel est le principal inconvénient de performance ?',
    options: [
      'Aucune concurrence en lecture : deux transactions ne peuvent pas lire X simultanément (plus risque d’interblocage)',
      'Il ne verrouille jamais les écritures',
      'Il nécessite un index B+ sur chaque table',
      'Il ne fonctionne que pour une seule transaction',
    ],
    correctIndex: 0,
    explanation:
      'Puisqu’il n’existe qu’un verrou exclusif (pas de verrou partagé), deux lectures simultanées sur X se bloquent inutilement — d’où l’introduction des verrous partagés/exclusifs en 2PL !',
  },
  {
    id: 'bq-54',
    moduleId: 'b6',
    difficulty: 'facile',
    question: 'Lorsqu’un cycle est détecté dans le graphe Qui Attend Quoi (QAQ), quelle action doit entreprendre le SGBD (Cours 4 Q18) ?',
    options: [
      'Choisir une transaction victime dans le cycle, l’annuler (ABORT/ROLLBACK) pour libérer ses verrous, puis la relancer',
      'Valider (COMMIT) de force toutes les transactions du cycle',
      'Supprimer les verrous sans annuler aucune écriture',
      'Attendre indéfiniment que l’une des transactions termine',
    ],
    correctIndex: 0,
    explanation:
      'Pour briser un interblocage (deadlock), le SGBD sélectionne une victime (ex. la plus jeune ou celle ayant fait le moins d’écritures), fait un ROLLBACK complet (libérant ses verrous) et la redémarre.',
  },

  // ======================== ANNALE CC 13 MARS 2020 (12 QUESTIONS) ========================
  {
    id: 'bq-55',
    moduleId: 'b2',
    difficulty: 'examen',
    question: '[Annale CC 2020 · Q3] Base Films (7 DF) : lesquelles des DF apportent de la redondance (même partiellement) ?',
    code: '1. idArtiste,nom → anneeNaissance,prenom\n2. idArtiste,anneeNaissance → nom,prenom\n3. idFilm → titre,idRealisateur,genre,resume\n4. idFilm,idArtiste → nomRole\n5. idFilm,idArtiste,genre → nomRole\n6. idFilm,titre → annee,idRealisateur,titre\n7. idArtiste → nom,prenom',
    options: [
      'Les DF 1, 2, 5 et 6',
      'Uniquement les DF 2 et 5',
      'Les DF 1, 2, 5, 6 et 7',
      'Uniquement les DF 5 et 6',
    ],
    correctIndex: 0,
    explanation:
      'DF 1 : nom superflu à gauche et prenom déjà dans (7). DF 2 : entièrement redondante avec (7). DF 5 : redondante avec (4) (genre superflu). DF 6 : titre superflu à gauche, titre→titre trivial et idRealisateur déjà dans (3) !',
  },
  {
    id: 'bq-56',
    moduleId: 'b2',
    difficulty: 'examen',
    question: '[Annale CC 2020 · Q5] En notant C = clé, PC = partie de clé et NC = non-clé, quels types de DF sont POSSIBLES dans une relation en FNBC ?',
    options: [
      'Uniquement C → NC et C → PC',
      'C → NC, C → PC, PC → PC et NC → PC',
      'Uniquement C → NC (C → PC est interdite)',
      'C → NC, PC → NC et NC → PC',
    ],
    correctIndex: 0,
    explanation:
      'En FNBC, toute partie gauche de DF doit être une clé (ou super-clé) C ! Donc seuls C → NC et C → PC (triviale car PC ⊂ C) sont possibles. PC → PC et NC → PC ne sont autorisées qu’en 3FN !',
  },
  {
    id: 'bq-57',
    moduleId: 'b3',
    difficulty: 'moyen',
    question: '[Annale CC 2020 · Q6] En appliquant l’algorithme de Bernstein à la base Films (clé globale {idArtiste, idFilm}), combien de relations obtient-on ?',
    options: [
      '3 relations : R1(idArtiste,…), R2(idFilm,…) et R3(idFilm, idArtiste, nomRole)',
      '4 relations (il faut ajouter une table pour la clé globale)',
      '5 relations',
      '2 relations',
    ],
    correctIndex: 0,
    explanation:
      'Les 9 DF de la couverture minimale se regroupent en 3 parties gauches distinctes (idArtiste, idFilm, et (idFilm, idArtiste)). Comme R3 contient déjà la clé globale {idArtiste, idFilm}, on n’ajoute PAS de 4e table !',
  },
  {
    id: 'bq-58',
    moduleId: 'b4',
    difficulty: 'examen',
    question: '[Annale CC 2020 · Q7] Seules les clés primaires (Film.idFilm et Roles.(idFilm,idArtiste)) ont un index B+. Quel est le plan correct ET le plus optimisé pour SELECT titre, nomRole FROM Film NATURAL JOIN Roles WHERE année=2016 ?',
    options: [
      'π^{O(n)}_{titre,nomRole}( σ^{O(n)}_{annee=2016}(Film)  ⋈^{O(n·log m)}  Roles )',
      'π^{O(n)}_{titre,nomRole}( σ^{O(log n)}_{annee=2016}(Film)  ⋈^{O(n·log m)}  Roles )',
      'π^{O(n log n)}_{titre,nomRole}( σ^{O(n)}_{annee=2016}(Film)  ⋈^{O(n·m)}  Roles )',
      'π^{O(n)}_{titre,nomRole}( σ^{O(n)}_{annee=2016}(Film  ⋈^{O(n·m)}  Roles) )',
    ],
    correctIndex: 0,
    explanation:
      'PIÈGE D’EXAMEN : il n’y a PAS d’index sur année, donc σ^{O(log n)} est impossible ! Il faut σ^{O(n)} sur Film (poussée avant la jointure), jointure par index B+ sur Roles en O(n·log m), et projection sans DISTINCT en O(n).',
  },
  {
    id: 'bq-59',
    moduleId: 'b4',
    difficulty: 'moyen',
    question: '[Annale CC 2020 · Q9] Film(idFilm:6, titre:20, annee:6, genre:20) a 5 000 tuples et nd(genre) = 20. Quelle est la taille en octets de SELECT * FROM Film WHERE genre = \'science-fiction\' ?',
    options: ['13 000 octets', '250 octets', '14 000 octets', '52 000 octets'],
    correctIndex: 0,
    explanation:
      'Cardinalité = 5 000 / 20 = 250 tuples. Taille d’un tuple Film = 6 + 20 + 6 + 20 = 52 octets. Volume = 250 × 52 = 13 000 octets !',
    explanationLatex: '\\frac{5000}{20} \\times (6 + 20 + 6 + 20) = 250 \\times 52 = 13\\,000\\text{ octets}',
  },
  {
    id: 'bq-60',
    moduleId: 'b4',
    difficulty: 'examen',
    question: '[Annale CC 2020 · Q10] Avec 2 algos de sélection et 3 algos de jointure, combien de plans d’exécution possibles existe-t-il pour SELECT * FROM Film NATURAL JOIN Roles WHERE année > 2010 ?',
    options: ['24 plans', '12 plans', '6 plans', '18 plans'],
    correctIndex: 0,
    explanation:
      '2 positions pour σ (avant/après ⋈) × 2 ordres de jointure (F⋈R / R⋈F) × 2 algos de sélection × 3 algos de jointure = 2 × 2 × 2 × 3 = 24 plans !',
  },
  {
    id: 'bq-61',
    moduleId: 'b4',
    difficulty: 'examen',
    question: '[Annale CC 2020 · Q11] Roles(idFilm number, idArtiste number, nomRole varchar2(20)) contient 100 000 tuples (bloc 8192 o, entête 8 o, number = 6 o, alignement multiple de 4 o). Combien de blocs faut-il ?',
    options: ['537 blocs', '390 blocs', '781 blocs', '490 blocs'],
    correctIndex: 0,
    explanation:
      'Chaque attribut number (6 o) aligné sur un multiple de 4 occupe 8 octets ⇒ enregistrement = 8 (entête) + 8 + 8 + 20 = 44 octets ! 100 000 × 44 / 8192 = 537,1 ≈ 537 blocs !',
    explanationLatex: '8 + 8 + 8 + 20 = 44\\text{ o/tuple} \\implies \\frac{100\\,000 \\times 44}{8192} \\approx 537\\text{ blocs}',
  },
  {
    id: 'bq-62',
    moduleId: 'b5',
    difficulty: 'examen',
    question: '[Annale CC 2020 · Q12] Sur l’arbre B+ d’ordre n = 3 de racine [78 | 103 | _] et feuilles [1,22,31], [78,82,_], [103,_,_], quelle séquence d’insertions ajoute un 3e niveau ?',
    options: [
      '(26, 32, 76)',
      '(52, 70, 85)',
      '(200, 70, 100, 150)',
      'Aucune des trois séquences',
    ],
    correctIndex: 0,
    explanation:
      'La racine [78|103|_] a 1 place libre : il faut 2 splits de feuilles pour la faire déborder ! Avec (26,32,76) : 26 éclate [1,22,31] → [1,22] et [26,31] (racine [26|78|103] pleine), 32 remplit [26,31,32], et 76 l’éclate → split racine (3e niveau) !',
  },
  {
    id: 'bq-63',
    moduleId: 'b5',
    difficulty: 'facile',
    question: '[Annale CC 2020 · Q13] Un index CLAIRSEMÉ contient 100 pointeurs et chaque bloc stocke au plus 20 enregistrements. Combien d’enregistrements peut contenir au plus la relation ?',
    options: ['2 000 enregistrements', '100 enregistrements', '200 enregistrements', '20 000 enregistrements'],
    correctIndex: 0,
    explanation:
      'Dans un index clairsemé, chaque pointeur désigne un BLOC de données (jusqu’à 20 enregistrements) ⇒ 100 × 20 = 2 000 enregistrements au plus ! (Pour un index dense, ce serait 100.)',
  },
  {
    id: 'bq-64',
    moduleId: 'b5',
    difficulty: 'moyen',
    question: '[Annale CC 2020 · Q14] Bloc B+ de 4096 octets, clés de 4 octets, pointeurs de 8 octets. Combien de clés peut stocker un bloc ?',
    options: ['340 clés', '511 clés', '360 clés', '341 clés'],
    correctIndex: 0,
    explanation:
      '4n + 8(n + 1) ≤ 4096 ⇔ 12n ≤ 4088 ⇔ n = ⌊4088 / 12⌋ = 340 clés (340×4 + 341×8 = 4088 ≤ 4096 ; 341 ferait 4100 > 4096) !',
    explanationLatex: '4n + 8(n+1) \\le 4096 \\implies n = \\lfloor 4088 / 12 \\rfloor = 340',
  },
  {
    id: 'bq-65',
    moduleId: 'b6',
    difficulty: 'examen',
    question: '[Annale CC 2020 · Q16 & Q17] En 2PL sur l1(A); e1(A); l2(B); e2(B); l1(B); e1(B); l2(A); e2(A), à quelles opérations T1 s’interrompt-elle et le deadlock se produit-il ?',
    options: [
      'T1 s’interrompt à l1(B), puis le deadlock survient à l2(A)',
      'T1 s’interrompt à e1(B), puis le deadlock survient à e2(A)',
      'T1 s’interrompt à l2(B), sans aucun deadlock',
      'Aucun blocage : les verrous partagés autorisent l1(B) et l2(A)',
    ],
    correctIndex: 0,
    explanation:
      'T1 détient ve1(A) et T2 détient ve2(B). Dès que T1 demande vp1(B) pour l1(B), elle est bloquée par ve2(B). Puis quand T2 demande vp2(A) pour l2(A), elle est bloquée par ve1(A) ⇒ cycle QAQ = DEADLOCK !',
  },
  {
    id: 'bq-66',
    moduleId: 'b6',
    difficulty: 'facile',
    question: '[Annale CC 2020 · Q20] Quelles propriétés ACID sont assurées par les mécanismes de tolérance aux pannes (journalisation undo/redo, checkpoints) ?',
    options: [
      'Atomicité et Durabilité',
      'Isolation et Cohérence',
      'Durabilité uniquement',
      'Les 4 propriétés ACID',
    ],
    correctIndex: 0,
    explanation:
      'La tolérance aux pannes garantit l’Atomicité (annuler les transactions interrompues par le crash via undo log) et la Durabilité (rejouer les transactions validées via redo log).',
  },
];
