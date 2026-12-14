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
    title: 'Contrôle Continu 13 mars 2020 — Partie 1 : DF, Couverture Minimale, FNBC & Bernstein',
    prompt: (
      <div className="space-y-1.5">
        <p>
          Base Films : <code>R(idArtiste, nom, prénom, annéeNaissance, idFilm, titre, année, idRéalisateur, genre, résumé, nomRôle)</code>{' '}
          muni de 7 DF : (1) <code>idArtiste, nom → annéeNaissance, prenom</code> ; (2){' '}
          <code>idArtiste, annéeNaissance → nom, prénom</code> ; (3) <code>idFilm → titre, idRéalisateur, genre, résumé</code> ;
          (4) <code>idFilm, idArtiste → nomRôle</code> ; (5) <code>idFilm, idArtiste, genre → nomRôle</code> ;
          (6) <code>idFilm, titre → année, idRéalisateur, titre</code> ; (7) <code>idArtiste → nom, prénom</code>.
        </p>
        <p>
          <strong>Q1 :</strong> Clés possibles ? <strong>Q2 :</strong> DF 5 élémentaire ? <strong>Q3 ♣ :</strong> DF
          apportant de la redondance ? <strong>Q4 :</strong> Couverture minimale CV(DF) ? <strong>Q5 ♣ :</strong> Types de DF
          autorisés en FNBC ? <strong>Q6 :</strong> Nombre de relations obtenues par Bernstein ?
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Q1 & Q2. Recherche de clé et test d’élémentarité de la DF 5',
        body: (
          <div className="space-y-2 text-xs sm:text-sm">
            <p>
              <strong>Q1 :</strong> Les seuls attributs qui n’apparaissent JAMAIS en partie droite sont{' '}
              <code>idArtiste</code> et <code>idFilm</code>. Vérifions leur fermeture :
              (7) donne <code>nom, prénom</code> ; (1) donne <code>annéeNaissance</code> ; (3) donne{' '}
              <code>titre, idRéalisateur, genre, résumé</code> ; (6) donne <code>année</code> ; (4) donne <code>nomRôle</code>.
              On obtient tous les 11 attributs ⇒ <strong>unique clé <code>{'{idArtiste, idFilm}'}</code></strong> !
            </p>
            <p>
              <strong>Q2 : NON !</strong> La DF (5) <code>idFilm, idArtiste, genre → nomRôle</code> n’est PAS élémentaire car
              le sous-ensemble strict <code>{'{idFilm, idArtiste}'}</code> détermine déjà <code>nomRôle</code> via (4) !
            </p>
            <ResultBanner>Q1 : {'{idArtiste, idFilm}'} · Q2 : Non.</ResultBanner>
          </div>
        ),
      },
      {
        title: 'Q3 ♣ & Q4. Détection des DF redondantes et calcul de CV(DF)',
        body: (
          <div className="space-y-2 text-xs sm:text-sm">
            <ExTable
              headers={['DF', 'Redondante (même partiellement) ?', 'Analyse exacte']}
              rows={[
                ['(1) idArtiste, nom → annéeNaissance, prenom', '✓ OUI', 'nom est superflu à gauche (via 7) ET prenom est déjà dans (7) ! Seul idArtiste → annéeNaissance est utile.'],
                ['(2) idArtiste, annéeNaissance → nom, prénom', '✓ OUI', 'Entièrement redondante avec (7) idArtiste → nom, prénom !'],
                ['(3) idFilm → titre, idRéalisateur, genre, résumé', '✗ Non', 'Aucun attribut superflu ni redondant.'],
                ['(4) idFilm, idArtiste → nomRôle', '✗ Non', 'Élémentaire et indispensable.'],
                ['(5) idFilm, idArtiste, genre → nomRôle', '✓ OUI', 'Entièrement redondante avec (4) (genre superflu).'],
                ['(6) idFilm, titre → année, idRéalisateur, titre', '✓ OUI', 'titre superflu à gauche (via 3), titre→titre trivial, idRéalisateur déjà dans (3) ! Seul idFilm → année reste.'],
                ['(7) idArtiste → nom, prénom', '✗ Non', 'Élémentaire et indispensable.'],
              ]}
            />
            <ResultBanner>
              Q3 : DF 1, 2, 5, 6 · Q4 — CV(DF) = {'{idArtiste→nom, idArtiste→prenom, idArtiste→anneeNaissance, idFilm→titre, idFilm→annee, idFilm→idRealisateur, idFilm→genre, idFilm→resume, idFilm,idArtiste→nomRole}'} (9 DF élémentaires).
            </ResultBanner>
          </div>
        ),
      },
      {
        title: 'Q5 ♣ & Q6. Types de DF en FNBC & Nombre de relations par Bernstein',
        body: (
          <div className="space-y-2 text-xs sm:text-sm">
            <p>
              <strong>Q5 ♣ (FNBC) :</strong> En FNBC, la partie gauche de toute DF doit être une clé (ou super-clé) <code>C</code> !
              Les seules formes autorisées parmi les choix sont <strong><code>C → NC</code></strong> et{' '}
              <strong><code>C → PC</code></strong> (triviale car <code>PC ⊂ C</code>). Toutes les autres (<code>PC→PC</code>,{' '}
              <code>NC→PC</code>, <code>NC→NC</code>, <code>PC→NC</code>) sont interdites en FNBC (rappel : <code>NC→PC</code>{' '}
              et <code>PC→PC</code> ne sont tolérées qu’en 3FN !).
            </p>
            <p>
              <strong>Q6 (Bernstein sur CV(DF)) :</strong> On regroupe les 9 DF par partie gauche :
            </p>
            <ol className="list-decimal pl-5 space-y-0.5 font-mono text-xs">
              <li>R1(<u>idArtiste</u>, nom, prenom, anneeNaissance)</li>
              <li>R2(<u>idFilm</u>, titre, annee, idRealisateur, genre, resume)</li>
              <li>R3(<u>idFilm, idArtiste</u>, nomRole) — contient DÉJÀ la clé globale {'{idArtiste, idFilm}'} !</li>
            </ol>
            <ResultBanner>Q5 : C → NC et C → PC · Q6 : 3 relations (pas de 4e table nécessaire car R3 contient la clé globale !).</ResultBanner>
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
    title: 'Contrôle Continu 13 mars 2020 — Partie 2 : Plans, Octets, 24 Plans & 537 Blocs',
    needsCalc: true,
    prompt: (
      <div className="space-y-1.5">
        <p>
          <code>Film(<u>idFilm</u> number, titre varchar2(20), année number, genre varchar2(20))</code> (<MathFormula tex="|Film| = 5\,000" />) ·{' '}
          <code>Roles(<u>idFilm</u> number, <u>idArtiste</u> number, nomRole varchar2(20))</code> (<MathFormula tex="|Roles| = 100\,000" />, FK vers <code>Film</code>).
          Clés primaires indexées par B+. Tailles : <code>date=12, number=6, varchar2(m)=m</code>. Bloc = <code>8192 octets</code>.
        </p>
        <p>
          <strong>Q7 :</strong> Meilleur plan pour <code>SELECT titre, nomRole FROM Film NATURAL JOIN Roles WHERE année=2016</code>.{' '}
          <strong>Q8 :</strong> Cardinalité de <code>Film NATURAL JOIN Roles</code>.{' '}
          <strong>Q9 :</strong> Octets de <code>WHERE genre='science-fiction'</code> (<MathFormula tex="nd=20" />).{' '}
          <strong>Q10 :</strong> Nb de plans possibles pour <code>WHERE année&gt;2010</code>.{' '}
          <strong>Q11 :</strong> Nb de blocs pour stocker <code>Roles</code> (entête 8 o, enregistrement multiple de 4 o).
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Q7 & Q8. Meilleur plan physique & Cardinalité de la jointure naturelle',
        body: (
          <div className="space-y-2 text-xs sm:text-sm">
            <p>
              <strong>Q7 :</strong> (1) Il n’y a d’index B+ QUE sur les clés primaires — <strong>aucun index sur <code>année</code></strong> ⇒
              la sélection sur <code>Film</code> DOIT être séquentielle <MathFormula tex="\sigma^{O(n)}_{\text{annee}=2016}(\text{Film})" />{' '}
              (tous les plans avec <MathFormula tex="\sigma^{O(\log n)}" /> sont invalides !). (2) On pousse la sélection avant la
              jointure. (3) Sur <code>Roles</code>, la clé primaire <code>(idFilm, idArtiste)</code> a un index B+ ⇒ jointure par
              boucles imbriquées avec index <MathFormula tex="\bowtie^{O(n\cdot\log m)}" />. (4) Pas de <code>DISTINCT</code> ⇒
              projection linéaire <MathFormula tex="\pi^{O(n)}_{\text{titre, nomRole}}" />.
            </p>
            <MathFormula block tex="\pi^{O(n)}_{\text{titre, nomRole}}\!\Big(\sigma^{O(n)}_{\text{annee}=2016}(\text{Film}) \bowtie^{O(n\cdot\log m)} \text{Roles}\Big)" />
            <p>
              <strong>Q8 :</strong> <code>Roles.idFilm</code> est clé étrangère vers clé primaire <code>Film.idFilm</code> ⇒
              chaque tuple de <code>Roles</code> joint avec exactement 1 tuple de <code>Film</code> ⇒ cardinalité = <strong><code>|Roles|</code></strong> (100 000).
            </p>
          </div>
        ),
      },
      {
        title: 'Q9 (13 000 octets) & Q10 (24 plans possibles)',
        body: (
          <div className="space-y-2 text-xs sm:text-sm">
            <p>
              <strong>Q9 :</strong> <MathFormula tex="S_\sigma(\text{genre}=\text{'science-fiction'}) = 1/20" /> ⇒{' '}
              <MathFormula tex="5\,000 / 20 = 250" /> tuples. Largeur d’un tuple <code>Film</code> :{' '}
              <MathFormula tex="6 + 20 + 6 + 20 = 52\text{ octets}" />. Volume ={' '}
              <MathFormula tex="250 \times 52 = \mathbf{13\,000\text{ octets}}" /> !
            </p>
            <p>
              <strong>Q10 :</strong> Pour <code>SELECT * FROM Film NATURAL JOIN Roles WHERE année &gt; 2010</code> (pas de projection) :
            </p>
            <ul className="list-disc pl-5 space-y-0.5">
              <li><strong>2</strong> positions de sélection (avant ou après la jointure) × <strong>2</strong> ordres de jointure (<code>Film ⋈ Roles</code> ou <code>Roles ⋈ Film</code>) = <strong>4</strong> arbres logiques ;</li>
              <li><strong>2</strong> algorithmes de sélection × <strong>3</strong> algorithmes de jointure = <strong>6</strong> combinaisons physiques ;</li>
              <li>Total = <MathFormula tex="2 \times 2 \times 2 \times 3 = \mathbf{24\text{ plans}}" /> !</li>
            </ul>
            <ResultBanner>Q9 : 13 000 octets · Q10 : 24 plans.</ResultBanner>
          </div>
        ),
      },
      {
        title: 'Q11. Piège d’alignement mémoire : pourquoi 537 blocs pour Roles ?',
        body: (
          <div className="space-y-2 text-xs sm:text-sm">
            <p>
              <strong>Attention au piège d’alignement sur 4 octets !</strong> Chaque champ <code>number</code> (6 octets) est
              aligné sur le multiple de 4 supérieur (<strong>8 octets</strong>) :
            </p>
            <ExTable
              headers={['Champ de Roles', 'Taille brute', 'Aligné sur 4 octets']}
              monoCols={[1, 2]}
              rows={[
                ['Entête de l’enregistrement', '8 o', '8 o'],
                ['idFilm (number)', '6 o', '8 o'],
                ['idArtiste (number)', '6 o', '8 o'],
                ['nomRole (varchar2(20))', '20 o', '20 o'],
                [<strong>Total par enregistrement</strong>, '40 o', <strong key="t">44 o</strong>],
              ]}
            />
            <MathFormula block tex="\text{Tuples / bloc} = \left\lfloor \frac{8192}{44} \right\rfloor = 186 \qquad;\qquad \frac{100\,000 \times 44}{8192} = 537{,}11 \approx \mathbf{537\text{ blocs}}" />
            <ResultBanner>Q11 : 537 blocs (piège classique : sans aligner chaque champ number 6→8, on trouverait 40 o et aucun des choix ne correspondrait !).</ResultBanner>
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
    title: 'Contrôle Continu 13 mars 2020 — Partie 3 : Split Arbre B+ (Q12), Clairsemé & Bloc 4096',
    needsCalc: true,
    prompt: (
      <div className="space-y-2">
        <p>
          <strong>Q12 ♣ :</strong> Sur l’arbre B+ ci-dessous (<MathFormula tex="n = 3" />), quelle séquence d’insertions
          entraîne l’ajout d’un 3e niveau : <code>(26, 32, 76)</code>, <code>(52, 70, 85)</code> ou <code>(200, 70, 100, 150)</code> ?<br />
          <strong>Q13 :</strong> Index clairsemé de 100 pointeurs, max 20 enregistrements/bloc → max enregistrements ?<br />
          <strong>Q14 :</strong> Bloc de 4096 o, clés 4 o, pointeurs 8 o → nb max de clés par bloc ?
        </p>
        <BPlusAnnale2020Svg />
      </div>
    ),
    steps: [
      {
        title: 'Q12 ♣. Simulation exacte des 3 séquences d’insertions (n = 3)',
        body: (
          <div className="space-y-2 text-xs sm:text-sm">
            <p>
              La racine <code>[78 | 103 | _]</code> a encore <strong>1 place libre</strong> : il faut donc{' '}
              <strong>2 éclatements de feuilles</strong> pour faire déborder la racine et créer un 3e niveau !
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong><code>(26, 32, 76)</code> → AJOUTE UN NIVEAU !</strong>
                <br />• Insert <code>26</code> dans <code>[1, 22, 31]</code> (pleine) → <strong>Split 1</strong> : <code>[1, 22]</code> et <code>[26, 31]</code>, Copy-Up de <code>26</code> → racine <code>[26 | 78 | 103]</code> (désormais PLEINE !).
                <br />• Insert <code>32</code> dans <code>[26, 31]</code> → <code>[26, 31, 32]</code> (pleine).
                <br />• Insert <code>76</code> dans <code>[26, 31, 32]</code> (pleine) → <strong>Split 2</strong> : <code>[26, 31]</code> et <code>[32, 76]</code>, Copy-Up de <code>32</code> dans racine pleine → <strong>éclatement de la racine → 3 niveaux</strong> !
              </li>
              <li>
                <strong><code>(52, 70, 85)</code> → reste à 2 niveaux :</strong> <code>52</code> éclate la 1re feuille (racine pleine <code>[31|78|103]</code>), <code>70</code> entre dans <code>[31, 52, _]</code>, <code>85</code> entre dans <code>[78, 82, _]</code> (1 seul split).
              </li>
              <li>
                <strong><code>(200, 70, 100, 150)</code> → reste à 2 niveaux :</strong> <code>200</code> → <code>[103, 200]</code> ; <code>70</code> éclate la 1re feuille ; <code>100</code> → <code>[78, 82, 100]</code> ; <code>150</code> → <code>[103, 150, 200]</code> (1 seul split).
              </li>
            </ul>
            <ResultBanner>Q12 : uniquement (26, 32, 76).</ResultBanner>
          </div>
        ),
      },
      {
        title: 'Q13 (2000 enregistrements) & Q14 (340 clés par bloc)',
        body: (
          <div className="space-y-2 text-xs sm:text-sm">
            <p>
              <strong>Q13 :</strong> Un index <strong>clairsemé</strong> possède exactement 1 pointeur par bloc disque. Avec 100
              pointeurs (100 blocs) contenant au plus 20 enregistrements chacun :{' '}
              <MathFormula tex="100 \times 20 = \mathbf{2\,000\text{ enregistrements}}" /> !
            </p>
            <p>
              <strong>Q14 :</strong> Bloc = 4096 o, clé = 4 o, pointeur = 8 o. Un nœud B+ contient <MathFormula tex="n" /> clés et{' '}
              <MathFormula tex="n + 1" /> pointeurs :
            </p>
            <MathFormula block tex="4n + 8(n + 1) \le 4096 \iff 12n + 8 \le 4096 \iff n \le \left\lfloor \frac{4088}{12} \right\rfloor = \mathbf{340\text{ clés}}" />
            <ResultBanner>Q13 : 2000 · Q14 : 340 clés (340×4 + 341×8 = 4088 ≤ 4096 octets).</ResultBanner>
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
    title: 'Contrôle Continu 13 mars 2020 — Partie 4 : Sérialisabilité, Deadlock 2PL & ACID',
    prompt: (
      <div className="space-y-1">
        <p>
          <strong>Q15 ♣ :</strong> Cocher les ordonnancements sérialisables parmi 6 propositions.<br />
          <strong>Q16 & Q17 :</strong> En 2PL sur <code>l1(A); e1(A); l2(B); e2(B); l1(B); e1(B); l2(A); e2(A)</code>, à quelle
          opération se produit un deadlock (Q16), et à quelle opération s’interrompt T1 (Q17) ?<br />
          <strong>Q18 :</strong> Quel ordonnancement crée une perte de mise à jour ? <strong>Q19 :</strong> Conséquence de la
          sérialisabilité de T1 et T2 ? <strong>Q20 ♣ :</strong> Quelles propriétés ACID assure la tolérance aux pannes ?
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Q15 ♣. Vérification des 6 ordonnancements par graphe de dépendances',
        body: (
          <ExTable
            headers={['Ordonnancement', 'Arêtes du graphe', 'Sérialisable ?']}
            monoCols={[0]}
            rows={[
              ['1. l1(A); e2(A); e1(A); l2(A)', 'T1 → T2 (l1→e2) ET T2 → T1 (e2→e1)', '✗ NON (cycle)'],
              ['2. l1(A); e2(A); l2(A); e1(A)', 'T1 → T2 (l1→e2) ET T2 → T1 (e2→e1)', '✗ NON (cycle)'],
              ['3. l1(A); e1(A); l2(A); e2(A)', 'T1 → T2 uniquement (déjà séquentiel !)', '✓ OUI (T1;T2)'],
              ['4. l1(A); e2(B); l2(B); e1(A)', 'Aucune arête (objets A et B disjoints !)', '✓ OUI (T1;T2 ou T2;T1)'],
              ['5. l2(A); l1(A); e2(A); e1(B)', 'T1 → T2 uniquement (l1→e2 ; LL sans conflit)', '✓ OUI (T1;T2)'],
              ['6. l1(A); e2(A); l2(A); e1(B)', 'T1 → T2 uniquement (l1→e2 ; B que T1)', '✓ OUI (T1;T2)'],
            ]}
          />
        ),
      },
      {
        title: 'Q16 & Q17. Trace 2PL : blocage de T1 puis Deadlock',
        body: (
          <div className="space-y-2 text-xs sm:text-sm">
            <ol className="list-decimal pl-5 space-y-1">
              <li><code>l1(A); e1(A)</code> : T1 acquiert <code>vp1(A)</code> puis <code>ve1(A)</code> (T1 détient A).</li>
              <li><code>l2(B); e2(B)</code> : T2 acquiert <code>vp2(B)</code> puis <code>ve2(B)</code> (T2 détient B).</li>
              <li>
                <strong><code>l1(B)</code> (Q17) :</strong> T1 demande <code>vp1(B)</code>, refusé car T2 détient{' '}
                <code>ve2(B)</code> ⇒ <strong>T1 s’interrompt (attend T2) dès <code>lT1(B)</code></strong> !
              </li>
              <li>
                <strong><code>l2(A)</code> (Q16) :</strong> T2 continue et demande <code>vp2(A)</code>, refusé car T1 détient{' '}
                <code>ve1(A)</code> ⇒ cycle QAQ <code>T1 → B → T2 → A → T1</code> ⇒{' '}
                <strong>DEADLOCK à <code>lT2(A)</code></strong> !
              </li>
            </ol>
            <ResultBanner>Q16 (Deadlock) : lT2(A) · Q17 (T1 s’interrompt) : lT1(B).</ResultBanner>
          </div>
        ),
      },
      {
        title: 'Q18 (Perte de màj), Q19 (Sérialisabilité) & Q20 ♣ (Tolérance aux pannes)',
        body: (
          <div className="space-y-2 text-xs sm:text-sm">
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Q18 :</strong> <code>l1(A); l2(A); e2(A); l1(B); e1(A)</code> — T1 et T2 lisent toutes deux la valeur
                initiale de A ; T2 écrit A, puis T1 écrit A en écrasant la modification de T2 = <strong>perte de mise à jour</strong> !
                (Note : <code>l1(A); l2(A); e2(A); l1(A)</code> est une <em>lecture non-reproductible</em>, pas une perte de màj !)
              </li>
              <li>
                <strong>Q19 :</strong> Un ordonnancement sérialisable sur T1 et T2 garantit un résultat équivalent à{' '}
                <strong><code>(T1 puis T2) OU (T2 puis T1)</code></strong> (au moins un des deux ordres séquentiels, pas forcément les deux !).
              </li>
              <li>
                <strong>Q20 ♣ :</strong> Les mécanismes de <strong>tolérance aux pannes</strong> (journalisation undo/redo, WAL,
                checkpoints) assurent l’<strong>Atomicité</strong> (annuler les transactions inachevées après crash) et la{' '}
                <strong>Durabilité</strong> (rejouer les transactions validées avant crash).
              </li>
            </ul>
            <ResultBanner>Q18 : l1(A);l2(A);e2(A);l1(B);e1(A) · Q19 : (T1 puis T2) OU (T2 puis T1) · Q20 : Atomicité et Durabilité.</ResultBanner>
          </div>
        ),
      },
    ],
  },
];
