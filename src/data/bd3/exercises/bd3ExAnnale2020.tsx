import { MathFormula } from '../../../components/MathText';
import { ExTable, ResultBanner } from '../../exercises/exPrimitives';
import { BPlusAnnale2020Svg } from '../../../components/bd3/Bd3Visuals';
import { Bd3WorkedExercise } from './bd3ExTypes';

export const BD3_EX_ANNALE_2020: Bd3WorkedExercise[] = [
  /* ===================== ANNALE 2020 — PARTIE 1 : DF, FN, BERNSTEIN (Q1–Q6) ===================== */
  {
    id: 'bex-ann20-1',
    group: 'annale',
    moduleId: 'b3',
    ref: 'Annale CC 2020 · Q1–Q6',
    title: 'CC 13 mars 2020 — Partie 1 : DF, Couverture Minimale, FNBC & Bernstein (Q1 à Q6)',
    prompt: (
      <div className="space-y-2">
        <p>
          <strong>Contrôle Continu — 13 mars 2020 (durée 60 min · ♣ = 0, 1 ou plusieurs bonnes réponses).</strong>
          <br />
          On considère la relation <code>R(idArtiste, nom, prénom, annéeNaissance, idFilm, titre, année, idRéalisateur, genre, résumé, nomRôle)</code>{' '}
          munie des 7 dépendances fonctionnelles suivantes :
        </p>
        <ol className="list-decimal pl-5 space-y-0.5 font-mono text-xs">
          <li>idArtiste, nom → annéeNaissance, prenom</li>
          <li>idArtiste, annéeNaissance → nom, prénom</li>
          <li>idFilm → titre, idRéalisateur, genre, résumé</li>
          <li>idFilm, idArtiste → nomRôle</li>
          <li>idFilm, idArtiste, genre → nomRôle</li>
          <li>idFilm, titre → année, idRéalisateur, titre</li>
          <li>idArtiste → nom, prénom</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Question 1 — Quelles sont les clés possibles pour R ?',
        body: (
          <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
            <p>
              <strong>Méthode :</strong> On repère d’abord les attributs qui n’apparaissent dans{' '}
              <strong>aucune partie droite</strong> des 7 DF : ce sont uniquement <code>idArtiste</code> et{' '}
              <code>idFilm</code>. Par réflexivité, ils appartiennent obligatoirement à toute clé candidate. Calculons
              la fermeture <code>{'{idArtiste, idFilm}'}+</code> :
            </p>
            <ul className="list-disc pl-5 space-y-0.5">
              <li>Par (7) : <code>idArtiste → nom, prénom</code> ⇒ ajout de <code>nom, prénom</code> ;</li>
              <li>Par (1) : <code>idArtiste, nom → annéeNaissance, prénom</code> ⇒ ajout de <code>annéeNaissance</code> ;</li>
              <li>Par (3) : <code>idFilm → titre, idRéalisateur, genre, résumé</code> ⇒ ajout de ces 4 attributs ;</li>
              <li>Par (6) : <code>idFilm, titre → année, idRéalisateur, titre</code> ⇒ ajout de <code>année</code> ;</li>
              <li>Par (4) : <code>idFilm, idArtiste → nomRôle</code> ⇒ ajout de <code>nomRôle</code>.</li>
            </ul>
            <p>
              On retrouve les 11 attributs de <code>R</code>. Comme aucun sous-ensemble strict (ni <code>{'{idArtiste}'}</code>{' '}
              ni <code>{'{idFilm}'}</code>) ne peut déterminer l’autre, <code>{'{idArtiste, idFilm}'}</code> est{' '}
              <strong>l’unique clé candidate</strong> de <code>R</code>.
            </p>
            <ExTable
              headers={['Proposition', 'Verdict', 'Explication']}
              monoCols={[0]}
              rows={[
                ['{idArtiste, idFilm}', '☑ VRAI', 'Unique super-clé minimale : sa fermeture couvre les 11 attributs et aucun attribut n’est retirable.'],
                ['{idArtiste, anneeNaissance, titre, idFilm}', '☐ FAUX', 'C’est une super-clé, mais PAS une clé (non minimale : anneeNaissance et titre sont superflus).'],
                ['{idArtiste, idFilm, genre}', '☐ FAUX', 'Super-clé non minimale : genre est déjà déterminé par idFilm via (3).'],
                ['{idArtiste}, {idArtiste, idFilm}', '☐ FAUX', '{idArtiste}+ = {idArtiste, nom, prénom, annéeNaissance} ne contient pas les attributs de Film.'],
                ['Aucune de ces réponses n’est correcte.', '☐ FAUX', '{idArtiste, idFilm} figure bien dans les choix.'],
              ]}
            />
            <ResultBanner>Réponse Q1 : {'{idArtiste, idFilm}'}.</ResultBanner>
          </div>
        ),
      },
      {
        title: 'Question 2 — Selon DF, la dépendance fonctionnelle 5 est-elle élémentaire ?',
        body: (
          <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
            <p>
              <strong>Définition :</strong> Une DF <code>X → A</code> (avec <code>A</code> attribut unique) est{' '}
              <strong>élémentaire</strong> si <code>A ∉ X</code> et s’il n’existe aucun sous-ensemble strict{' '}
              <code>X' ⊂ X</code> tel que <code>X' → A</code>.
            </p>
            <ExTable
              headers={['Proposition', 'Verdict', 'Explication']}
              rows={[
                ['Non', '☑ VRAI', 'Dans (5) idFilm, idArtiste, genre → nomRôle, le sous-ensemble strict {idFilm, idArtiste} détermine déjà nomRôle grâce à la DF (4) ! L’attribut genre est superflu à gauche.'],
                ['Oui', '☐ FAUX', 'Faux car on peut retirer genre de la partie gauche tout en conservant la dépendance vers nomRôle.'],
                ['On ne peut pas savoir', '☐ FAUX', 'La DF (4) fait explicitement partie de DF : on peut donc trancher immédiatement.'],
              ]}
            />
            <ResultBanner>Réponse Q2 : Non (la DF 5 n’est pas élémentaire à cause de la DF 4).</ResultBanner>
          </div>
        ),
      },
      {
        title: 'Question 3 ♣ — Quelles DF apportent de la redondance (même partiellement) ?',
        body: (
          <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
            <p>
              Une DF apporte de la redondance (totale ou partielle) dès qu’elle contient au moins un attribut superflu
              à gauche, un attribut trivial à droite (<code>A ∈ X</code>), ou une dépendance déjà déductible des
              autres DF de l’ensemble :
            </p>
            <ExTable
              headers={['DF', 'Verdict', 'Explication complète']}
              rows={[
                ['1. idArtiste, nom → annéeNaissance, prenom', '☑ OUI', 'Redondante partiellement : nom est superflu à gauche (idArtiste → nom par 7) ET prenom en partie droite est déjà donné par (7). Seule idArtiste → annéeNaissance est nouvelle.'],
                ['2. idArtiste, annéeNaissance → nom, prénom', '☑ OUI', 'Totalement redondante avec (7) idArtiste → nom, prénom (qui donne déjà nom et prénom avec moins d’attributs à gauche).'],
                ['3. idFilm → titre, idRéalisateur, genre, résumé', '☐ NON', 'Partie gauche minimale (1 seul attribut) et chaque attribut de droite dépend directement de idFilm sans être redondant avec une DF plus simple.'],
                ['4. idFilm, idArtiste → nomRôle', '☐ NON', 'DF élémentaire et indispensable (unique source minimale de nomRôle).'],
                ['5. idFilm, idArtiste, genre → nomRôle', '☑ OUI', 'Totalement redondante avec (4) : c’est une simple augmentation de (4) par genre.'],
                ['6. idFilm, titre → année, idRéalisateur, titre', '☑ OUI', 'Triplement redondante : titre est superflu à gauche (via 3), titre → titre est triviale, et idRéalisateur est déjà déterminé par (3). Seule idFilm → année reste utile.'],
                ['7. idArtiste → nom, prénom', '☐ NON', 'DF élémentaire et indispensable (source minimale de nom et prénom).'],
                ['Aucune de ces réponses n’est correcte.', '☐ NON', 'Les DF 1, 2, 5 et 6 apportent de la redondance.'],
              ]}
            />
            <ResultBanner>Réponse Q3 ♣ : 1, 2, 5 et 6.</ResultBanner>
          </div>
        ),
      },
      {
        title: 'Question 4 — Quelle est la couverture minimale CV(DF) ?',
        body: (
          <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
            <p>
              Une <strong>couverture minimale</strong> doit satisfaire 3 règles : (1) <strong>1 seul attribut à droite</strong>{' '}
              (décomposition), (2) <strong>aucun attribut superflu à gauche</strong> (élémentarité), (3){' '}
              <strong>aucune DF redondante</strong>. En appliquant ces 3 étapes sur les 7 DF de la Q3 :
            </p>
            <ul className="list-disc pl-5 space-y-0.5 font-mono text-xs">
              <li>De (7) : idArtiste → nom ; idArtiste → prenom</li>
              <li>De (1) simplifiée : idArtiste → anneeNaissance</li>
              <li>De (3) : idFilm → titre ; idFilm → idRealisateur ; idFilm → genre ; idFilm → resume</li>
              <li>De (6) simplifiée : idFilm → annee</li>
              <li>De (4) : idFilm, idArtiste → nomRole</li>
            </ul>
            <ExTable
              headers={['Proposition', 'Verdict', 'Explication']}
              rows={[
                [
                  'Prop. 1 (contient idArtiste,annéeNaissance→nom/prénom et idFilm,titre→année)',
                  '☐ FAUX',
                  'Conserve des DF redondantes issues de (2) et un attribut superflu titre à gauche de (6).',
                ],
                [
                  'Prop. 2 (idArtiste→nom,prénom,annéeNaissance ; idFilm,titre→année ; idFilm→titre,idRéalisateur,genre,résumé...)',
                  '☐ FAUX',
                  'Viole 2 règles : parties droites non atomiques (plusieurs attributs à droite) ET titre superflu dans idFilm,titre→année.',
                ],
                [
                  'Aucune de ces réponses n’est correcte.',
                  '☐ FAUX',
                  'La 4e proposition donne exactement la couverture minimale.',
                ],
                [
                  'Prop. 4 (les 9 DF élémentaires ci-dessus)',
                  '☑ VRAI',
                  'Exactement 9 DF atomiques à droite, sans attribut superflu à gauche et sans aucune redondance.',
                ],
              ]}
            />
            <ResultBanner>
              Réponse Q4 : la 4e proposition (9 DF élémentaires : 3 issues de idArtiste, 5 issues de idFilm, 1 issue de idFilm,idArtiste).
            </ResultBanner>
          </div>
        ),
      },
      {
        title: 'Question 5 ♣ — Quel type de DF est possible dans une relation en FNBC ?',
        body: (
          <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
            <p>
              <strong>Définition exacte de la FNBC (BCNF) :</strong> Pour toute dépendance fonctionnelle non triviale{' '}
              <code>X → Y</code>, la partie gauche <code>X</code> doit obligatoirement être une{' '}
              <strong>clé (ou super-clé) <code>C</code></strong>. Ici <code>C</code> = clé, <code>PC</code> = partie
              d’une clé, <code>NC</code> = hors clé :
            </p>
            <ExTable
              headers={['Type de DF', 'Verdict', 'Explication']}
              monoCols={[0]}
              rows={[
                ['C → NC', '☑ VRAI', 'Autorisée : la partie gauche est une clé C (dépendance normale d’un attribut non-clé envers la clé).'],
                ['C → PC', '☑ VRAI', 'Autorisée : la partie gauche est une clé C (et en plus triviale car PC ⊂ C).'],
                ['PC → PC', '☐ FAUX', 'Interdite en FNBC (si non triviale) : PC est une partie stricte de clé, donc PAS une super-clé (tolérée seulement en 3FN).'],
                ['NC → PC', '☐ FAUX', 'Interdite en FNBC : NC n’est pas une super-clé ! C’est précisément le cas toléré en 3FN mais interdit en FNBC.'],
                ['NC → NC', '☐ FAUX', 'Dépendance transitive entre non-clés : viole déjà la 3FN, donc a fortiori la FNBC.'],
                ['PC → NC', '☐ FAUX', 'Dépendance partielle sur une partie de clé : viole déjà la 2FN, donc la 3FN et la FNBC.'],
                ['Aucune de ces réponses n’est correcte.', '☐ FAUX', 'C → NC et C → PC sont valides en FNBC.'],
              ]}
            />
            <ResultBanner>Réponse Q5 ♣ : C → NC et C → PC.</ResultBanner>
          </div>
        ),
      },
      {
        title: 'Question 6 — Combien de relations obtient-on avec l’algorithme de Bernstein (3FN) ?',
        body: (
          <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
            <p>
              L’algorithme de synthèse de Bernstein regroupe les DF de la couverture minimale <code>CV(DF)</code> ayant
              la <strong>même partie gauche</strong> pour former une relation par groupe, puis vérifie si une clé
              globale est présente dans au moins une relation :
            </p>
            <ol className="list-decimal pl-5 space-y-1 font-mono text-xs">
              <li>R1(<u>idArtiste</u>, nom, prenom, anneeNaissance)</li>
              <li>R2(<u>idFilm</u>, titre, annee, idRealisateur, genre, resume)</li>
              <li>R3(<u>idFilm, idArtiste</u>, nomRole)</li>
            </ol>
            <p>
              <strong>Vérification clé globale (SPI) :</strong> l’unique clé candidate de <code>R</code> est{' '}
              <code>{'{idArtiste, idFilm}'}</code>, qui est <strong>déjà contenue dans <code>R3</code></strong> ! On
              n’ajoute donc aucune relation supplémentaire.
            </p>
            <ExTable
              headers={['Proposition', 'Verdict', 'Explication']}
              rows={[
                ['3', '☑ VRAI', '3 groupes de parties gauches distinctes dans CV(DF) et R3 contient déjà la clé globale.'],
                ['4', '☐ FAUX', 'Piège si on oublie de simplifier idFilm,titre→année (qui créerait une 4e table inutile) ou si on ajoute une table clé alors que R3 l’a déjà.'],
                ['5 / Aucune', '☐ FAUX', 'Aucune autre partie gauche n’existe dans CV(DF).'],
              ]}
            />
            <ResultBanner>Réponse Q6 : 3 relations (R1, R2, R3).</ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== ANNALE 2020 — PARTIE 2 : EVALUATION DE REQUETES (Q7–Q11) ===================== */
  {
    id: 'bex-ann20-2',
    group: 'annale',
    moduleId: 'b4',
    ref: 'Annale CC 2020 · Q7–Q11',
    title: 'CC 13 mars 2020 — Partie 2 : Évaluation de requêtes, Plans, Octets & Blocs (Q7 à Q11)',
    needsCalc: true,
    prompt: (
      <div className="space-y-1.5">
        <p>
          Schéma : <code>Film(<u>idFilm</u> number, titre varchar2(20), année number, genre varchar2(20))</code> (
          <MathFormula tex="|Film| = 5\,000" />) et{' '}
          <code>Roles(<u>idFilm</u> number, <u>idArtiste</u> number, nomRole varchar2(20))</code> (
          <MathFormula tex="|Roles| = 100\,000" />, clé étrangère <code>idFilm</code> vers <code>Film</code>).
        </p>
        <p>
          <strong>Hypothèses :</strong> Index B+ <strong>uniquement sur les clés primaires</strong> ·{' '}
          <code>date = 12 o</code>, <code>number = 6 o</code>, <code>varchar2(m) = m o</code> · Bloc ={' '}
          <code>8192 octets</code> · 2 sélections (<MathFormula tex="\sigma^{O(n)}, \sigma^{O(\log n)}" />), 2
          projections (<MathFormula tex="\pi^{O(n)}, \pi^{O(n\log n)}" />), 3 jointures (
          <MathFormula tex="\bowtie^{O(n\cdot m)}, \bowtie^{O(n\log m)}, \bowtie^{O(n + m\log m)}" />).
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Question 7 — Meilleur plan d’exécution pour SELECT titre, nomRole FROM Film NATURAL JOIN Roles WHERE année=2016',
        body: (
          <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
            <p>
              Construisons le plan correct et optimal étape par étape :
            </p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>
                <strong>Position et coût de la sélection :</strong> on pousse toujours <code>σ_{'{année=2016}'}</code>{' '}
                directement sur <code>Film</code> avant la jointure. Comme <strong>seules les clés primaires sont indexées</strong>,
                il n’y a <strong>aucun index sur <code>année</code></strong> ⇒ balayage séquentiel obligatoire{' '}
                <MathFormula tex="\sigma^{O(n)}_{\text{annee}=2016}(\text{Film})" /> !
              </li>
              <li>
                <strong>Coût de la jointure :</strong> pour chaque film de 2016 trouvé, on cherche ses rôles par{' '}
                <code>idFilm</code> dans <code>Roles</code>. Or <code>idFilm</code> est le premier attribut de la clé
                primaire indexée B+ <code>(idFilm, idArtiste)</code> de <code>Roles</code> ⇒ boucles imbriquées avec
                index <MathFormula tex="\bowtie^{O(n\cdot\log m)}" /> !
              </li>
              <li>
                <strong>Coût de la projection :</strong> la requête ne contient pas <code>DISTINCT</code> (pas
                d’élimination de doublons ni de tri demandé) ⇒ projection linéaire <MathFormula tex="\pi^{O(n)}_{\text{titre,nomRole}}" />.
              </li>
            </ol>
            <ExTable
              headers={['Proposition', 'Verdict', 'Pourquoi vraie ou fausse']}
              rows={[
                ['π^{O(n)}(σ^{O(n)}_{annee=2016}(Film) ⋈^{O(n*log m)} Roles)', '☑ VRAI', 'Seul plan à la fois valide (σ séquentielle sur année non indexée) ET optimal (σ poussée avant ⋈, index B+ sur Roles, π sans tri inutile).'],
                ['π^{O(n)}(σ^{O(log n)}_{annee=2016}(Film) ⋈^{O(n*log m)} Roles)', '☐ FAUX', 'INVALIDE : suppose un index B+ sur année (O(log n)), qui n’existe pas !'],
                ['π^{O(n*log n)}(σ^{O(n)}_{annee=2016}(Film) ⋈^{O(n*m)} Roles)', '☐ FAUX', 'Sous-optimal : ignore l’index B+ de Roles (O(n*m)) et trie inutilement en projection (O(n*log n)).'],
                ['π^{O(n*log n)}(σ^{O(log n)}_{annee=2016}(Film ⋈ π^{O(n*log n)}(Roles)))', '☐ FAUX', 'Triplement faux : index inexistant sur année, sélection faite APRÈS la jointure, et tris inutiles.'],
                ['π^{O(n)}(σ^{O(n)}_{annee=2016}(Film ⋈^{O(n*m)} Roles))', '☐ FAUX', 'Sous-optimal : sélection exécutée APRÈS une jointure en boucles imbriquées naïves O(n*m).'],
                ['π^{O(n*log n)}(σ^{O(n)}_{annee=2016}(Film ⋈^{O(n*log m)} Roles))', '☐ FAUX', 'Sous-optimal : sélection après la jointure + projection avec tri O(n*log n) inutile.'],
                ['Aucune de ces réponses n’est correcte.', '☐ FAUX', 'La 3e case est bien le plan exact.'],
              ]}
            />
            <ResultBanner>
              Réponse Q7 : π^O(n)_(titre,nomRole)(σ^O(n)_(annee=2016)(Film) ⋈^O(n*log m) Roles).
            </ResultBanner>
          </div>
        ),
      },
      {
        title: 'Question 8 — Estimation du nombre de tuples de SELECT * FROM Film NATURAL JOIN Roles',
        body: (
          <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
            <p>
              La jointure naturelle relie <code>Roles.idFilm</code> (<strong>clé étrangère</strong>) à{' '}
              <code>Film.idFilm</code> (<strong>clé primaire</strong>). Par contrainte d’intégrité référentielle,
              chaque ligne de <code>Roles</code> correspond à <strong>exactement 1</strong> ligne dans <code>Film</code>.
            </p>
            <ExTable
              headers={['Proposition', 'Verdict', 'Explication']}
              monoCols={[0]}
              rows={[
                ['|Roles|', '☑ VRAI', 'Chaque tuple de Roles matche exactement 1 film ⇒ exactement |Roles| = 100 000 tuples en sortie.'],
                ['|Film| * |Roles|', '☐ FAUX', 'C’est la taille du produit cartésien (500 millions), pas d’une jointure sur clé !'],
                ['|Film|', '☐ FAUX', 'Un même film comporte plusieurs rôles (en moyenne 20 rôles/film ici).'],
                ['|Film| * |Roles| * selectivité de la jointure', '☐ FAUX', 'Formule générique non simplifiée ; dans le cas FK → PK, la sélectivité vaut 1/|Film|, ce qui se simplifie directement en |Roles|.'],
              ]}
            />
            <ResultBanner>Réponse Q8 : |Roles| (100 000 tuples).</ResultBanner>
          </div>
        ),
      },
      {
        title: 'Question 9 — Nombre d’octets estimé pour SELECT * FROM Film WHERE genre=\'science-fiction\'',
        body: (
          <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
            <p>
              Deux étapes simples : calculer d’abord le nombre de tuples sélectionnés, puis multiplier par la taille
              d’un tuple de <code>Film</code> :
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Sélectivité et nb de tuples :</strong> <MathFormula tex="nd(\text{genre}) = 20" /> ⇒{' '}
                <MathFormula tex="S = 1/20" /> ⇒ <MathFormula tex="5\,000 \times \frac{1}{20} = 250\text{ tuples}" />.
              </li>
              <li>
                <strong>Taille d’un tuple <code>Film</code> :</strong> <code>idFilm</code> (6 o) + <code>titre</code>{' '}
                (20 o) + <code>année</code> (6 o) + <code>genre</code> (20 o) = <strong>52 octets</strong>.
              </li>
              <li>
                <strong>Volume total :</strong> <MathFormula tex="250 \times 52 = \mathbf{13\,000\text{ octets}}" />.
              </li>
            </ul>
            <ExTable
              headers={['Proposition', 'Verdict', 'Explication']}
              monoCols={[0]}
              rows={[
                ['13 000', '☑ VRAI', '250 tuples × 52 octets/tuple = 13 000 octets.'],
                ['250', '☐ FAUX', 'Piège classique ! 250 est le nombre de TUPLES, mais la question demande le nombre d’OCTETS.'],
                ['14 000', '☐ FAUX', 'Correspondrait à 250 × 56 octets (erreur d’addition sur les tailles d’attributs).'],
                ['Aucune de ces réponses n’est correcte.', '☐ FAUX', '13 000 est bien proposé.'],
              ]}
            />
            <ResultBanner>Réponse Q9 : 13 000 octets.</ResultBanner>
          </div>
        ),
      },
      {
        title: 'Question 10 — Nombre de plans d’exécution possibles pour SELECT * FROM Film NATURAL JOIN Roles WHERE année>2010',
        body: (
          <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
            <p>
              Comme la requête fait <code>SELECT *</code>, il n’y a pas de projection <code>π</code>. Un plan complet
              combine le choix d’un <strong>arbre algébrique</strong> (plan logique) et le choix d’une{' '}
              <strong>implémentation physique</strong> pour chaque opérateur :
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Position de la sélection <code>σ</code> :</strong> <strong>2</strong> choix (poussée sur <code>Film</code> avant la jointure, ou appliquée après la jointure).</li>
              <li><strong>Ordre de la jointure <code>⋈</code> :</strong> <strong>2</strong> choix (<code>Film ⋈ Roles</code> ou <code>Roles ⋈ Film</code>).</li>
              <li><strong>Algorithme de sélection :</strong> <strong>2</strong> implémentations (<MathFormula tex="\sigma^{O(n)}" /> ou <MathFormula tex="\sigma^{O(\log n)}" />).</li>
              <li><strong>Algorithme de jointure :</strong> <strong>3</strong> implémentations (<MathFormula tex="O(n\cdot m)" />, <MathFormula tex="O(n\log m)" />, <MathFormula tex="O(n+m\log m)" />).</li>
            </ul>
            <MathFormula block tex="\text{Nombre total de plans} = 2 \times 2 \times 2 \times 3 = \mathbf{24}" />
            <ExTable
              headers={['Proposition', 'Verdict', 'Explication']}
              monoCols={[0]}
              rows={[
                ['24', '☑ VRAI', '4 arbres logiques (2 positions de σ × 2 ordres de ⋈) × 6 choix physiques (2 σ × 3 ⋈) = 24 plans.'],
                ['12', '☐ FAUX', 'Oublie soit la commutativité de la jointure, soit la position de la sélection (÷ 2).'],
                ['6', '☐ FAUX', 'Ne compte que les 2 × 3 = 6 implémentations physiques pour un unique arbre logique.'],
                ['Aucune de ces réponses n’est correcte.', '☐ FAUX', '24 est bien dans les propositions.'],
              ]}
            />
            <ResultBanner>Réponse Q10 : 24 plans possibles.</ResultBanner>
          </div>
        ),
      },
      {
        title: 'Question 11 — Nombre de blocs nécessaires pour stocker Roles (alignement multiple de 4 o, entête 8 o)',
        body: (
          <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
            <p>
              <strong>Piège d’alignement mémoire sur 4 octets :</strong> chaque champ doit commencer/occuper un multiple
              de 4 octets. Les deux champs <code>number</code> (6 octets bruts) sont donc alignés à{' '}
              <strong>8 octets</strong> chacun :
            </p>
            <ExTable
              headers={['Champ de Roles', 'Taille brute', 'Taille alignée (multiple de 4 o)']}
              monoCols={[1, 2]}
              rows={[
                ['Entête de l’enregistrement', '8 o', '8 o'],
                ['idFilm (number)', '6 o', '8 o'],
                ['idArtiste (number)', '6 o', '8 o'],
                ['nomRole (varchar2(20))', '20 o', '20 o'],
                [<strong>Total par enregistrement</strong>, '40 o', <strong key="tot">44 o</strong>],
              ]}
            />
            <MathFormula block tex="\text{Blocs} = \frac{100\,000 \times 44}{8192} = 537{,}11 \approx \mathbf{537\text{ blocs}}" />
            <ExTable
              headers={['Proposition', 'Verdict', 'Explication']}
              monoCols={[0]}
              rows={[
                ['537', '☑ VRAI', '100 000 × 44 / 8192 = 537,11 (soit 537 dans le corrigé officiel).'],
                ['390', '☐ FAUX', 'Correspond à 32 octets/tuple (oubli de l’entête de 8 o et de l’alignement : 100 000 × 32 / 8192 = 390,6).'],
                ['781', '☐ FAUX', 'Correspond à 64 octets/tuple (100 000 × 64 / 8192 = 781,25).'],
                ['Aucune de ces réponses n’est correcte.', '☐ FAUX', '537 est bien présent.'],
              ]}
            />
            <ResultBanner>Réponse Q11 : 537 blocs.</ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== ANNALE 2020 — PARTIE 3 : INDEXATION (Q12–Q14) ===================== */
  {
    id: 'bex-ann20-3',
    group: 'annale',
    moduleId: 'b5',
    ref: 'Annale CC 2020 · Q12–Q14',
    title: 'CC 13 mars 2020 — Partie 3 : Indexation & Arbres B+ (Q12 à Q14)',
    needsCalc: true,
    prompt: (
      <div className="space-y-2">
        <p>
          <strong>Q12 ♣ :</strong> Insertion sur l’arbre B+ ci-dessous (<MathFormula tex="n = 3" /> clés par bloc) ·{' '}
          <strong>Q13 :</strong> Capacité d’un index clairsemé · <strong>Q14 :</strong> Nombre de clés par bloc de 4096
          octets.
        </p>
        <BPlusAnnale2020Svg />
      </div>
    ),
    steps: [
      {
        title: 'Question 12 ♣ — Quelle séquence d’insertions ajoute un niveau supplémentaire à l’arbre B+ ?',
        body: (
          <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
            <p>
              <strong>Observation clé :</strong> Chaque bloc stocke au plus <strong>3 clés</strong>. La racine{' '}
              <code>[78 | 103 | _]</code> contient déjà 2 clés : il ne lui reste qu’<strong>1 seule place libre</strong>.
              Pour créer un 3e niveau (éclatement de la racine), la séquence doit donc provoquer{' '}
              <strong>au moins 2 éclatements (splits) de feuilles</strong> ! Simulons les 3 séquences :
            </p>
            <ExTable
              headers={['Séquence', 'Verdict', 'Simulation pas à pas']}
              monoCols={[0]}
              rows={[
                [
                  '(26, 32, 76)',
                  '☑ VRAI',
                  '1) 26 va dans [1, 22, 31] (pleine) → Split 1 : [1, 22] et [26, 31], Copy-Up de 26 → racine [26 | 78 | 103] (PLEINE !). 2) 32 va dans [26, 31] → [26, 31, 32] (pleine). 3) 76 va dans [26, 31, 32] (pleine) → Split 2 : [26, 31] et [32, 76], Copy-Up de 32 vers la racine pleine → éclatement de la racine ⇒ 3e NIVEAU !',
                ],
                [
                  '(52, 70, 85)',
                  '☐ FAUX',
                  '1) 52 éclate [1, 22, 31] → [1, 22] & [31, 52], racine [31 | 78 | 103] (1er split). 2) 70 entre dans [31, 52] → [31, 52, 70] (pas de split). 3) 85 entre dans [78, 82] → [78, 82, 85] (pas de split). Reste à 2 niveaux.',
                ],
                [
                  '(200, 70, 100, 150)',
                  '☐ FAUX',
                  '1) 200 → [103, 200]. 2) 70 éclate [1, 22, 31] → [1, 22] & [31, 70], racine [31 | 78 | 103] (1 seul split). 3) 100 → [78, 82, 100]. 4) 150 → [103, 150, 200]. Aucun 2e split ⇒ reste à 2 niveaux.',
                ],
                [
                  'Aucune de ces réponses n’est correcte.',
                  '☐ FAUX',
                  '(26, 32, 76) provoque bien l’ajout d’un niveau.',
                ],
              ]}
            />
            <ResultBanner>Réponse Q12 ♣ : uniquement (26, 32, 76).</ResultBanner>
          </div>
        ),
      },
      {
        title: 'Question 13 — Index clairsemé : 100 pointeurs, max 20 enregistrements/bloc → max enregistrements ?',
        body: (
          <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
            <p>
              Un <strong>index clairsemé</strong> (non dense) ne stocke qu’<strong>un seul pointeur par bloc de données</strong>{' '}
              (et non un pointeur par tuple). S’il contient 100 pointeurs, il adresse au plus <strong>100 blocs</strong>,
              et chaque bloc stocke au plus 20 enregistrements :
            </p>
            <MathFormula block tex="100\text{ blocs} \times 20\text{ enregistrements/bloc} = \mathbf{2\,000\text{ enregistrements}}" />
            <ExTable
              headers={['Proposition', 'Verdict', 'Explication']}
              monoCols={[0]}
              rows={[
                ['2000', '☑ VRAI', '100 pointeurs = 100 blocs × 20 enregistrements max = 2000.'],
                ['100', '☐ FAUX', 'Piège ! 100 serait la réponse pour un index DENSE (1 pointeur par enregistrement).'],
                ['200', '☐ FAUX', 'Erreur de calcul (10 × 20 au lieu de 100 × 20).'],
              ]}
            />
            <ResultBanner>Réponse Q13 : 2000 enregistrements.</ResultBanner>
          </div>
        ),
      },
      {
        title: 'Question 14 — Bloc de 4096 octets, clés 4 octets, pointeurs 8 octets → combien de clés par bloc ?',
        body: (
          <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
            <p>
              Dans un bloc d’arbre B+, <MathFormula tex="n" /> clés s’accompagnent de{' '}
              <MathFormula tex="n + 1" /> pointeurs (les <MathFormula tex="n" /> pointeurs d’entrées/fils plus le
              dernier pointeur de droite ou vers la feuille suivante) :
            </p>
            <MathFormula block tex="4n + 8(n + 1) \le 4096 \iff 12n + 8 \le 4096 \iff 12n \le 4088 \iff n \le \left\lfloor\frac{4088}{12}\right\rfloor = \mathbf{340}" />
            <ExTable
              headers={['Proposition', 'Verdict', 'Explication']}
              monoCols={[0]}
              rows={[
                ['340', '☑ VRAI', '340 × 4 + 341 × 8 = 1360 + 2728 = 4088 ≤ 4096 octets (341 clés nécessiteraient 4100 > 4096).'],
                ['511', '☐ FAUX', 'Erreur classique : ⌊4096/8⌋ − 1 = 511 oublie totalement la place des clés (4 octets) !'],
                ['360', '☐ FAUX', '360 × 12 + 8 = 4328 octets > 4096 : dépasse largement la taille du bloc.'],
                ['Aucune de ces réponses n’est correcte.', '☐ FAUX', '340 est bien dans les propositions.'],
              ]}
            />
            <ResultBanner>Réponse Q14 : 340 clés par bloc.</ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== ANNALE 2020 — PARTIE 4 : TRANSACTIONS (Q15–Q20) ===================== */
  {
    id: 'bex-ann20-4',
    group: 'annale',
    moduleId: 'b6',
    ref: 'Annale CC 2020 · Q15–Q20',
    title: 'CC 13 mars 2020 — Partie 4 : Sérialisabilité, Protocole 2PL, Anomalies & ACID (Q15 à Q20)',
    prompt: (
      <div className="space-y-1.5">
        <p>
          Notation : <code>l_Ti(x)</code> = lecture de <code>x</code> par <code>Ti</code>, <code>e_Ti(x)</code> =
          écriture de <code>x</code> par <code>Ti</code>.
        </p>
        <p>
          <strong>Q15 ♣ :</strong> Ordonnancements sérialisables · <strong>Q16 &amp; Q17 :</strong> Deadlock et blocage
          en 2PL · <strong>Q18 :</strong> Perte de mise à jour · <strong>Q19 :</strong> Conséquence de la
          sérialisabilité · <strong>Q20 ♣ :</strong> Tolérance aux pannes &amp; ACID.
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Question 15 ♣ — Parmi les 6 ordonnancements, lesquels sont sérialisables ?',
        body: (
          <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
            <p>
              <strong>Méthode du graphe de précédence :</strong> on trace un arc <code>Ti → Tj</code> dès que{' '}
              <code>Ti</code> puis <code>Tj</code> accèdent au <strong>même objet</strong> avec{' '}
              <strong>au moins une écriture</strong> (L-E, E-L ou E-E ; jamais L-L). L’ordonnancement est sérialisable
              si et seulement si le graphe n’a <strong>aucun cycle</strong> :
            </p>
            <ExTable
              headers={['Ordonnancement', 'Verdict', 'Conflits & graphe de précédence']}
              monoCols={[0]}
              rows={[
                ['1. l1(A); e2(A); e1(A); l2(A)', '☐ FAUX', 'l1(A) → e2(A) donne T1 → T2, mais e2(A) → e1(A) donne T2 → T1 ⇒ CYCLE T1 ↔ T2 (non sérialisable).'],
                ['2. l1(A); e2(A); l2(A); e1(A)', '☐ FAUX', 'l1(A) → e2(A) donne T1 → T2, et e2(A) → e1(A) (ainsi que l2(A) → e1(A)) donne T2 → T1 ⇒ CYCLE T1 ↔ T2.'],
                ['3. l1(A); e1(A); l2(A); e2(A)', '☑ VRAI', 'Déjà strictement séquentiel (T1 puis T2) ! Unique arc T1 → T2 ⇒ acyclique.'],
                ['4. l1(A); e2(B); l2(B); e1(A)', '☑ VRAI', 'T1 ne touche que A et T2 ne touche que B : 0 conflit, 0 arc ⇒ acyclique (équivalent à T1;T2 et T2;T1).'],
                ['5. l2(A); l1(A); e2(A); e1(B)', '☑ VRAI', 'l2(A) et l1(A) sont deux lectures (pas de conflit) ; l1(A) → e2(A) donne T1 → T2 ; B n’est touché que par T1 ⇒ unique arc T1 → T2 (équivalent à T1;T2).'],
                ['6. l1(A); e2(A); l2(A); e1(B)', '☑ VRAI', 'l1(A) → e2(A) donne T1 → T2 ; e1(B) porte sur B (pas de conflit avec A) ⇒ unique arc T1 → T2 (équivalent à T1;T2).'],
                ['Aucune de ces réponses n’est correcte.', '☐ FAUX', 'Les 4 derniers ordonnancements (3, 4, 5, 6) sont sérialisables.'],
              ]}
            />
            <ResultBanner>Réponse Q15 ♣ : les ordonnancements 3, 4, 5 et 6.</ResultBanner>
          </div>
        ),
      },
      {
        title: 'Question 16 & Question 17 — Trace 2PL sur l1(A); e1(A); l2(B); e2(B); l1(B); e1(B); l2(A); e2(A)',
        body: (
          <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
            <p>
              En verrouillage à 2 phases (<strong>2PL</strong>), une transaction acquiert un verrou partagé (<code>vp</code>)
              avant une lecture, un verrou exclusif (<code>ve</code>) avant une écriture, et ne libère aucun verrou tant
              qu’elle doit encore en acquérir d’autres. Déroulons les opérations dans l’ordre :
            </p>
            <ExTable
              headers={['Opération', 'Verrou demandé', 'État / Effet en 2PL']}
              monoCols={[0, 1]}
              rows={[
                ['1. l_T1(A)', 'vp1(A)', 'Accordé — T1 verrouille A en lecture.'],
                ['2. e_T1(A)', 've1(A)', 'Accordé (promotion) — T1 est seule sur A et obtient le verrou exclusif sur A.'],
                ['3. l_T2(B)', 'vp2(B)', 'Accordé — T2 verrouille B en lecture.'],
                ['4. e_T2(B)', 've2(B)', 'Accordé (promotion) — T2 est seule sur B et obtient le verrou exclusif sur B.'],
                ['5. l_T1(B)', 'vp1(B)', 'REFUSÉ car T2 détient ve2(B) ⇒ T1 S’INTERROMPT et attend T2 (Réponse Q17) ! (e_T1(B) ne peut donc pas s’exécuter.)'],
                ['6. l_T2(A)', 'vp2(A)', 'REFUSÉ car T1 détient ve1(A) ⇒ T2 attend T1 alors que T1 attend T2 : cycle T1 ↔ T2 ⇒ DEADLOCK (Réponse Q16) !'],
              ]}
            />
            <p>
              <strong>Pourquoi les autres choix sont faux :</strong>
            </p>
            <ul className="list-disc pl-5 space-y-0.5">
              <li><code>e_T1(A)</code> et <code>l_T2(B)</code> s’exécutent sans aucun conflit (objets libres).</li>
              <li><code>e_T1(B)</code> n’est jamais atteinte car T1 est déjà bloquée dès <code>l_T1(B)</code>.</li>
              <li>Avant <code>l_T2(A)</code>, il y a une attente simple (<code>T1 → T2</code>) mais pas encore de cycle (donc pas encore de deadlock).</li>
            </ul>
            <ResultBanner>Réponse Q16 (Deadlock) : l_T2(A) · Réponse Q17 (T1 s’interrompt) : l_T1(B).</ResultBanner>
          </div>
        ),
      },
      {
        title: 'Question 18 — Quel ordonnancement produit une anomalie de perte de mise à jour ?',
        body: (
          <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
            <p>
              Une <strong>perte de mise à jour</strong> (<em>Lost Update</em>) survient lorsque deux transactions lisent
              toutes deux la même donnée initiale, puis écrivent successivement leur résultat : la seconde écriture
              écrase et fait disparaître celle de la première !
            </p>
            <ExTable
              headers={['Proposition', 'Verdict', 'Analyse exacte']}
              monoCols={[0]}
              rows={[
                [
                  'l1(A); l2(A); e2(A); l1(B); e1(A)',
                  '☑ VRAI',
                  'T1 et T2 lisent toutes deux l’état initial de A ; T2 met à jour A (e2(A)), puis T1 écrit A (e1(A)) en se basant sur son ancienne lecture → la mise à jour de T2 est PERDUE !',
                ],
                [
                  'l1(A); e1(A); l2(A); e2(A)',
                  '☐ FAUX',
                  'Exécution purement séquentielle (T1 finit avant T2) : aucune anomalie.',
                ],
                [
                  'l1(A); l2(A); e2(A); l1(A)',
                  '☐ FAUX',
                  'Piège ! T1 lit A deux fois pendant que T2 modifie A entre les deux : c’est une LECTURE NON-REPRODUCTIBLE (T1 n’écrit pas A, aucune mise à jour n’est écrasée).',
                ],
                [
                  'l1(A); l1(B); e1(A); l2(B); e2(B)',
                  '☐ FAUX',
                  'T1 ne modifie que A, T2 ne modifie que B (après la lecture de B par T1) : sérialisable (T1 puis T2), aucune perte.',
                ],
              ]}
            />
            <ResultBanner>Réponse Q18 : l_T1(A); l_T2(A); e_T2(A); l_T1(B); e_T1(A).</ResultBanner>
          </div>
        ),
      },
      {
        title: 'Question 19 — Si un ensemble d’opérations de T1 et T2 est sérialisable, alors…',
        body: (
          <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
            <p>
              Par définition, un ordonnancement de deux transactions <code>T1</code> et <code>T2</code> est{' '}
              <strong>sérialisable</strong> s’il est équivalent à <strong>au moins un</strong> ordonnancement
              séquentiel (soit <code>T1</code> puis <code>T2</code>, soit <code>T2</code> puis <code>T1</code>).
            </p>
            <ExTable
              headers={['Proposition', 'Verdict', 'Explication']}
              rows={[
                ['On est sûr de pouvoir exécuter (T1 puis T2) OU (T2 puis T1).', '☑ VRAI', 'Définition exacte : il existe au moins un ordre série équivalent (ordre topologique du graphe acyclique).'],
                ['On est sûr de pouvoir exécuter T1 puis T2.', '☐ FAUX', 'Trop restrictif : l’ordonnancement peut imposer T2 → T1 (ex. e2(A); l1(A)), donc seul T2 puis T1 convient.'],
                ['On est sûr de pouvoir exécuter T2 puis T1.', '☐ FAUX', 'Trop restrictif : l’ordonnancement peut imposer T1 → T2 (ex. e1(A); l2(A)), donc seul T1 puis T2 convient.'],
                ['On n’est sûr de rien.', '☐ FAUX', 'La sérialisabilité garantit justement l’existence d’au moins une exécution séquentielle équivalente.'],
              ]}
            />
            <ResultBanner>Réponse Q19 : On est sûr de pouvoir exécuter (T1 puis T2) OU (T2 puis T1).</ResultBanner>
          </div>
        ),
      },
      {
        title: 'Question 20 ♣ — Quelles propriétés ACID assurent les mécanismes de tolérance aux pannes ?',
        body: (
          <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
            <p>
              Dans un SGBD, chaque propriété ACID est prise en charge par un sous-système distinct :
            </p>
            <ExTable
              headers={['Propriété ACID', 'Verdict', 'Mécanisme responsable dans le SGBD']}
              rows={[
                ['Atomicité', '☑ VRAI', 'Tolérance aux pannes (journal Log + UNDO) : en cas de crash avant COMMIT, on annule tous les effets partiels (« tout ou rien »).'],
                ['Durabilité', '☑ VRAI', 'Tolérance aux pannes (journal Log WAL + REDO + checkpoints) : en cas de crash après COMMIT, on rejoue les modifications validées pas encore écrites sur disque.'],
                ['Cohérence', '☐ FAUX', 'Assurée par les contraintes d’intégrité du schéma (clés, domaines, CHECK, triggers) et le code des transactions, pas par la reprise sur panne.'],
                ['Isolation', '☐ FAUX', 'Assurée par le gestionnaire de CONCURRENCE (verrous 2PL/S-2PL, estampilles, MVCC), pas par la tolérance aux pannes.'],
                ['Aucune de ces réponses n’est correcte.', '☐ FAUX', 'Atomicité et Durabilité sont bien assurées par la tolérance aux pannes.'],
              ]}
            />
            <ResultBanner>Réponse Q20 ♣ : Atomicité et Durabilité.</ResultBanner>
          </div>
        ),
      },
    ],
  },
];
