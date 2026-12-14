import { MathFormula } from '../../../components/MathText';
import { ExCode, ExTable, ResultBanner } from '../../exercises/exPrimitives';
import { VennJoinsGrid } from '../../../components/bd3/Bd3Visuals';
import { Bd3WorkedExercise } from './bd3ExTypes';

export const BD3_EX_TD1: Bd3WorkedExercise[] = [
  /* ===================== COURS 1 COMPLET ===================== */
  {
    id: 'bex-c1',
    group: 'td1',
    moduleId: 'b1',
    ref: 'Cours 1 · Synthèse',
    title: 'Corrigé intégral de la Feuille de Cours 1 (Algèbre, Instance Notes & 12 V/F)',
    prompt: (
      <div className="space-y-1">
        <p>
          Corrigé complet des exercices de la Feuille de Cours 1 (pages 2 à 6) : associations EA/Relationnel, opérations de
          base, diagrammes de Venn, simplifications Q5, analyse des 12 DF sur la table <code>Notes</code> et les 12 Vrai/Faux
          sur 1FN–FNBCK.
        </p>
      </div>
    ),
    steps: [
      {
        title: '1. Associations EA (Q1), Relationnel (Q2) & Opérations de base (Q3)',
        body: (
          <div className="space-y-2.5">
            <ExTable
              headers={['Question', 'Correspondances exactes']}
              rows={[
                ['Q1 (EA)', '1-d (Entité) · 2-e (Attribut) · 3-a (Clé) · 4-b (Association) · 5-c (Cardinalité) · 6-f (Domaine)'],
                ['Q2 (Rel.)', '1-b (Relation) · 2-c (Tuple) · 3-d (Degré δ(R)) · 4-a (Schéma) · 5-e (Cardinalité |R|)'],
                ['Q3 (Base)', 'À souligner : a. Projection (π), b. Sélection (σ), c. Union (∪), d. Différence (−), e. Produit cartésien (×)'],
              ]}
            />
          </div>
        ),
      },
      {
        title: '2. Diagrammes de Venn (Q4) & Simplifications (Q5)',
        body: (
          <div className="space-y-3">
            <VennJoinsGrid />
            <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
              <li>
                <strong>Q5a :</strong> <MathFormula tex="\pi_{(R.A,R.B,R.C)\cup(S.A,S.C)}(\sigma_{R.A=S.A \land R.C=S.C}(R\times S)) \equiv \mathbf{R \bowtie S}" />{' '}
                (jointure naturelle sur les attributs communs A et C).
              </li>
              <li>
                <strong>Q5b :</strong> <MathFormula tex="\pi_{R.A,R.B,R.C}(\sigma_{R.A=S.A \land R.C=S.C}(R\times S)) \equiv \mathbf{R \ltimes S}" />{' '}
                (semi-jointure gauche : ne garde que les colonnes de R).
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: '3. Analyse des 12 DF sur l’instance Notes (p.5) & 12 Vrai/Faux (p.6)',
        body: (
          <div className="space-y-3">
            <ExTable
              headers={['DF candidate', 'Verdict', 'Preuve / Contre-exemple sur l’instance Notes']}
              rows={[
                ['a. noetu → nom, prenom, diplome', '✓ VRAI', 'Chaque noetu correspond à un unique étudiant et diplôme.'],
                ['b. codemat → titre, resp', '✓ VRAI', 'X6I0050→(BD2,E512), X6I0010→(Prog fonct,E860), etc.'],
                ['c. titre → resp', '✓ VRAI', 'Sur cette instance, chaque titre a un unique responsable.'],
                ['d. noetu, codemat → cc, exam', '✓ VRAI', 'Toutes les paires (noetu, codemat) sont distinctes (clé !).'],
                ['e. diplome, titre → codemat, resp', '✓ VRAI', 'Aucune contradiction sur les 14 lignes.'],
                ['f. noetu,codemat,nom,prenom → cc,exam,titre', '✓ VRAI', 'Sur-ensemble de la clé (noetu, codemat) : augmentation !'],
                ['g. nom → prenom', '✗ FAUX', 'Dupont a Isabelle (27845E) ET Letitia (64289C).'],
                ['h. resp → cc, exam', '✗ FAUX', 'E512 a (15,12), (10.2,11), (10,8), (13.1,12).'],
                ['i. diplome → noetu', '✗ FAUX', 'L3 info a 27845E, 34561C et 45678D.'],
                ['j. titre, codemat → noetu', '✗ FAUX', '(BD2, X6I0050) apparaît pour 4 étudiants différents.'],
                ['k. cc → diplome', '✗ FAUX', 'cc = 15 apparaît en L3 info (27845E) ET en L3 miage (64289C).'],
                ['l. noetu → nom', '✓ VRAI', 'Conséquence directe de (a) par décomposition.'],
              ]}
              monoCols={[0]}
            />
            <ResultBanner>
              Page 6 (Q4 — Formes Normales) : les 12 affirmations (1 à 12) sont TOUTES VRAIES ! (Retenir surtout Q9 & Q10 : la 3FN autorise encore des DF vers une partie de clé, et Q12 : en FNBCK, SPI est garanti mais pas SPDF !)
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== TD 1 EX 1 (Q1 & Q2) ===================== */
  {
    id: 'bex-1-1',
    group: 'td1',
    moduleId: 'b1',
    ref: 'TD 1 · Ex 1 (Q1–Q2)',
    title: 'Création DDL (PK/FK/UNIQUE/CHECK) & Algèbre → SQL (Projets/Lots)',
    prompt: (
      <div className="space-y-1">
        <p>
          Schéma : <code>Employe(<u>matrempl</u>, nom, prenom, adresse, qualif, servaffect)</code>,{' '}
          <code>Service(<u>nuserv</u>, libserv, matrdir)</code>,{' '}
          <code>Projet(<u>nuproj</u>, libproj, matrchef, datedebut)</code>,{' '}
          <code>Compoproj(<u>nuproj, nulot</u>, tpstotprevh, tpsencoursh, tpsencoursm)</code>,{' '}
          <code>Travail(<u>nuproj, nulot, datejour, matrempl</u>, tpsjourm)</code>.
        </p>
        <p>Q1 : DDL complet avec contraintes. Q2 : Algèbre + SQL pour les 4 recherches (employés, projets S1 2018, 06PR14 avec chef de projet, 06PR14 aujourd’hui).</p>
      </div>
    ),
    steps: [
      {
        title: 'Q1. Requêtes SQL CREATE TABLE + contraintes circulaires Employe ↔ Service',
        body: (
          <div className="space-y-2">
            <p className="text-xs text-slate-500">
              Astuce DDL : <code>Employe.servaffect</code> référence <code>Service</code> et <code>Service.matrdir</code>{' '}
              référence <code>Employe</code> (référence mutuelle). On crée les tables puis on ajoute l’une des FK avec{' '}
              <code>ALTER TABLE</code> ! Ne pas oublier <code>UNIQUE</code> sur <code>matrdir</code> (« directeur d’un seul service ») et <code>CHECK (tpsencoursm BETWEEN 0 AND 59)</code>.
            </p>
            <ExCode
              label="SQL DDL (Oracle / Standard)"
              color="text-violet-300"
              code={`CREATE TABLE Service (
  nuserv  CHAR(2) PRIMARY KEY,
  libserv VARCHAR2(25) NOT NULL,
  matrdir CHAR(6) UNIQUE
);
CREATE TABLE Employe (
  matrempl   CHAR(6) PRIMARY KEY,
  nom        VARCHAR2(25) NOT NULL,
  prenom     VARCHAR2(25) NOT NULL,
  adresse    VARCHAR2(50),
  qualif     VARCHAR2(25),
  servaffect CHAR(2) NOT NULL REFERENCES Service(nuserv)
);
ALTER TABLE Service ADD CONSTRAINT fk_serv_dir
  FOREIGN KEY (matrdir) REFERENCES Employe(matrempl);

CREATE TABLE Projet (
  nuproj    CHAR(3) PRIMARY KEY,
  libproj   VARCHAR2(25) NOT NULL,
  matrchef  CHAR(6) NOT NULL REFERENCES Employe(matrempl),
  datedebut DATE NOT NULL
);
CREATE TABLE Compoproj (
  nuproj      CHAR(3) REFERENCES Projet(nuproj),
  nulot       CHAR(3),
  tpstotprevh NUMBER(4) CHECK (tpstotprevh >= 0),
  tpsencoursh NUMBER(4) DEFAULT 0 CHECK (tpsencoursh >= 0),
  tpsencoursm NUMBER(2) DEFAULT 0 CHECK (tpsencoursm BETWEEN 0 AND 59),
  PRIMARY KEY (nuproj, nulot)
);
CREATE TABLE Travail (
  nuproj   CHAR(3),
  nulot    CHAR(3),
  datejour DATE,
  matrempl CHAR(6) REFERENCES Employe(matrempl),
  tpsjourm NUMBER(3) NOT NULL CHECK (tpsjourm > 0),
  PRIMARY KEY (nuproj, nulot, datejour, matrempl),
  FOREIGN KEY (nuproj, nulot) REFERENCES Compoproj(nuproj, nulot)
);`}
            />
          </div>
        ),
      },
      {
        title: 'Q2. Expressions algébriques et requêtes SQL (1 à 4)',
        body: (
          <div className="space-y-3">
            <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1.5">
              <li>
                <strong>2.1 :</strong> <MathFormula tex="\pi_{\text{matrempl, nom, prenom, servaffect}}(\text{Employe})" /> →{' '}
                <code>SELECT matrempl, nom, prenom, servaffect FROM Employe;</code> (pas besoin de DISTINCT car matrempl est clé primaire).
              </li>
              <li>
                <strong>2.2 :</strong> <MathFormula tex="\sigma_{\text{datedebut} \ge \text{'01-JAN-2018'} \land \text{datedebut} \le \text{'01-JUL-2018'}}(\text{Projet})" /> →{' '}
                <code>SELECT * FROM Projet WHERE datedebut BETWEEN TO_DATE('01-01-2018','DD-MM-YYYY') AND TO_DATE('01-07-2018','DD-MM-YYYY');</code>
              </li>
              <li>
                <strong>2.3 (avec chef de projet) :</strong> attention à utiliser <code>DISTINCT</code> (un employé peut travailler plusieurs jours sur le même lot !) et à joindre <code>Projet.matrchef = Chef.matrempl</code> :
                <ExCode
                  code={`SELECT DISTINCT t.nuproj, t.nulot, p.libproj, p.datedebut,
       c.nom, c.prenom, c.servaffect
FROM Travail t
JOIN Projet p  ON p.nuproj = t.nuproj
JOIN Employe c ON c.matrempl = p.matrchef
WHERE t.matrempl = '06PR14';`}
                />
              </li>
              <li>
                <strong>2.4 (aujourd’hui + temps cumulé du lot) :</strong> on joint <code>Travail</code> (filtré sur <code>06PR14</code> et <code>TRUNC(SYSDATE)</code>) avec <code>Compoproj</code> sur <code>(nuproj, nulot)</code> :
                <ExCode
                  code={`SELECT t.nuproj, t.nulot, cp.tpsencoursh, cp.tpsencoursm
FROM Travail t
JOIN Compoproj cp ON cp.nuproj = t.nuproj AND cp.nulot = t.nulot
WHERE t.matrempl = '06PR14'
  AND TRUNC(t.datejour) = TRUNC(SYSDATE);`}
                />
              </li>
            </ul>
          </div>
        ),
      },
    ],
  },

  /* ===================== TD 1 EX 1 (Q3.1 à Q3.5) ===================== */
  {
    id: 'bex-1-2',
    group: 'td1',
    moduleId: 'b1',
    ref: 'TD 1 · Ex 1 (Q3)',
    title: 'Les 5 requêtes SQL avancées (Intersection, Division, HAVING, 50%, LEFT JOIN)',
    prompt: (
      <ol className="list-decimal pl-5 text-xs sm:text-sm space-y-0.5">
        <li>Employés ayant travaillé sur le projet 222 ET le projet 333 le 1er mars 2012.</li>
        <li>Employés travaillant sur TOUS les projets débutés le 1er janvier 2013 (division).</li>
        <li>Employés ayant travaillé sur ≥ 2 lots différents d’un même projet un même jour.</li>
        <li>Employés dont le temps total sur un projet dépasse 50 % du temps en cours total du projet.</li>
        <li>Chaque service (numéro, libellé) et sa contribution en heures entières (arrondi inférieur) au projet 222 (y compris 0 h).</li>
      </ol>
    ),
    steps: [
      {
        title: 'Q3.1 (Projet 222 ET 333) & Q3.2 (Division — TOUS les projets du 01/01/2013)',
        body: (
          <div className="space-y-3">
            <ExCode
              label="Q3.1 — Intersection (deux EXISTS ou INTERSECT)"
              code={`SELECT e.matrempl, e.nom, e.prenom, e.servaffect
FROM Employe e
WHERE EXISTS (
  SELECT 1 FROM Travail t
  WHERE t.matrempl = e.matrempl AND t.nuproj = '222'
    AND t.datejour = TO_DATE('01-03-2012','DD-MM-YYYY')
) AND EXISTS (
  SELECT 1 FROM Travail t
  WHERE t.matrempl = e.matrempl AND t.nuproj = '333'
    AND t.datejour = TO_DATE('01-03-2012','DD-MM-YYYY')
);`}
            />
            <ExCode
              label="Q3.2 — Division relationnelle (double NOT EXISTS)"
              code={`SELECT e.matrempl
FROM Employe e
WHERE NOT EXISTS (
  SELECT 1 FROM Projet p
  WHERE p.datedebut = TO_DATE('01-01-2013','DD-MM-YYYY')
    AND NOT EXISTS (
      SELECT 1 FROM Travail t
      WHERE t.matrempl = e.matrempl AND t.nuproj = p.nuproj
    )
);`}
            />
          </div>
        ),
      },
      {
        title: 'Q3.3 (≥ 2 lots/jour), Q3.4 (> 50% temps projet) & Q3.5 (LEFT JOIN services)',
        body: (
          <div className="space-y-3">
            <ExCode
              label="Q3.3 — Agrégation GROUP BY + HAVING COUNT(DISTINCT nulot) >= 2"
              code={`SELECT e.matrempl, e.nom, e.prenom, t.datejour, p.nuproj, p.libproj,
       COUNT(DISTINCT t.nulot) AS nb_lots
FROM Travail t
JOIN Employe e ON e.matrempl = t.matrempl
JOIN Projet p  ON p.nuproj = t.nuproj
GROUP BY e.matrempl, e.nom, e.prenom, t.datejour, p.nuproj, p.libproj
HAVING COUNT(DISTINCT t.nulot) >= 2;`}
            />
            <ExCode
              label="Q3.4 — Comparaison en minutes (heures * 60 + minutes)"
              code={`SELECT t.matrempl, t.nuproj
FROM Travail t
GROUP BY t.matrempl, t.nuproj
HAVING SUM(t.tpsjourm) > 0.5 * (
  SELECT SUM(cp.tpsencoursh * 60 + cp.tpsencoursm)
  FROM Compoproj cp
  WHERE cp.nuproj = t.nuproj
);`}
            />
            <ExCode
              label="Q3.5 — LEFT JOIN sans perdre les services à 0 h (filtre nuproj='222' dans ON !)"
              code={`SELECT s.nuserv, s.libserv,
       FLOOR(COALESCE(SUM(t.tpsjourm), 0) / 60) AS contrib_heures
FROM Service s
LEFT JOIN Employe e ON e.servaffect = s.nuserv
LEFT JOIN Travail t ON t.matrempl = e.matrempl AND t.nuproj = '222'
GROUP BY s.nuserv, s.libserv;`}
            />
          </div>
        ),
      },
    ],
  },
];
