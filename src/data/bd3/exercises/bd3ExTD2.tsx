import { MathFormula } from '../../../components/MathText';
import { ExTable, ResultBanner } from '../../exercises/exPrimitives';
import { Bd3WorkedExercise } from './bd3ExTypes';

export const BD3_EX_TD2: Bd3WorkedExercise[] = [
  /* ===================== TD 2 EX 1 ===================== */
  {
    id: 'bex-2-1',
    group: 'td2',
    moduleId: 'b2',
    ref: 'TD 2 · Ex 1',
    title: 'Emploi du temps d’un collège : violations d’instance, fermetures & 4 clés',
    prompt: (
      <div className="space-y-1">
        <p>
          <code>R(id_matiere, id_groupe, id_prof_ens, id_corresp_ele, id_prof_resp, no_creneau_h, jour, salle)</code> muni de :
          (1) <code>mat, grp → prof_ens</code> ; (2) <code>grp → prof_resp</code> ; (3) <code>prof_resp → grp</code> ;
          (4) <code>grp, prof_ens → mat</code> ; (5) <code>mat, grp → corresp_ele</code> ;
          (6) <code>creneau, jour, salle → mat</code> ; (7) <code>creneau, jour, salle → grp</code>.
        </p>
        <p>Q1 : Prof responsable de plusieurs groupes ? Plusieurs matières ? Q2 : Instance valide ? Q3 : Fermeture et clés de R. Q4 : Clés de R’ sans (creneau, jour, salle).</p>
      </div>
    ),
    steps: [
      {
        title: 'Q1 & Q2. Analyse sémantique et violations dans l’instance',
        body: (
          <div className="space-y-2">
            <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
              <li>
                <strong>Q1.1 : NON !</strong> La DF (3) <code>id_prof_resp → id_groupe</code> impose qu’à un professeur responsable
                corresponde au plus UN groupe.
              </li>
              <li>
                <strong>Q1.2 : OUI</strong>, mais dans des <strong>groupes différents</strong> ! La DF (4){' '}
                <code>id_groupe, id_prof_ens → id_matiere</code> interdit seulement qu’un prof enseigne 2 matières au{' '}
                <em>même</em> groupe.
              </li>
              <li>
                <strong>Q2 : NON, l’instance viole 3 DF !</strong>
                <ul className="list-disc pl-5 mt-1">
                  <li>Lignes 1 & 3 : <code>(6A, dupont)</code> donne <code>math</code> ET <code>français</code> ⇒ viole <strong>(4)</strong>.</li>
                  <li>Lignes 3 & 4 : <code>lerouge</code> est responsable de <code>6A</code> ET <code>5E</code> ⇒ viole <strong>(3)</strong>.</li>
                  <li>Lignes 3 & 4 : <code>(10, 4, 111)</code> a deux groupes <code>6A</code> et <code>5E</code> ⇒ viole <strong>(7)</strong>.</li>
                </ul>
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: 'Q3 & Q4. Fermeture, clé de R et les 4 clés candidates de R’',
        body: (
          <div className="space-y-2">
            <p>
              <strong>Q3 :</strong> <MathFormula tex="\{\text{id\_matiere, id\_groupe}\}^+ = \{\text{id\_matiere, id\_groupe, id\_prof\_ens, id\_prof\_resp, id\_corresp\_ele}\}" />{' '}
              (via DF 1, 2, 5 — ne contient pas <code>no_creneau_h, jour, salle</code>). Ces 3 derniers attributs n’apparaissent
              jamais à droite et par (6)+(7) puis (1)+(2)+(5) déterminent tout <MathFormula tex="R" /> :
            </p>
            <ResultBanner>Unique clé de R : {'{no_creneau_h, jour, salle}'}. </ResultBanner>
            <p>
              <strong>Q4 (schéma R’ avec DF 1–5) :</strong> <code>id_corresp_ele</code> n’est jamais à gauche ;{' '}
              <code>id_groupe ↔ id_prof_resp</code> (bijection par 2 et 3) ; et par (4) <code>grp, prof_ens → mat</code>. On
              obtient exactement <strong>4 clés candidates</strong> :
            </p>
            <ResultBanner>
              {'{id_matiere, id_groupe}'} · {'{id_matiere, id_prof_resp}'} · {'{id_groupe, id_prof_ens}'} · {'{id_prof_resp, id_prof_ens}'}.
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== TD 2 EX 2 ===================== */
  {
    id: 'bex-2-2',
    group: 'td2',
    moduleId: 'b2',
    ref: 'TD 2 · Ex 2',
    title: 'Approvisionnement : redondance, clé unique & réfutation 3FN',
    prompt: (
      <p>
        <code>R(codef, nomf, codep, designation, prix_unit, tva, jourlivr, qte, adressef)</code> avec (1) <code>codef→nomf</code>,
        (2) <code>codep→designation</code>, (3) <code>codep,codef→prix_unit</code>, (4) <code>codef→adressef</code>,
        (5) <code>codep,codef→tva</code>, (6) <code>codep,codef,jourlivr→qte</code>. Q1–Q4 : questions OUI/NON, anomalie, clés et 3FN.
      </p>
    ),
    steps: [
      {
        title: 'Q1 & Q2. Réponses OUI/NON et illustration d’une anomalie de redondance',
        body: (
          <div className="space-y-2">
            <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
              <li><strong>1. OUI</strong> — la TVA dépend du couple <code>(codep, codef)</code> (DF 5), donc un fournisseur peut avoir une TVA différente par produit.</li>
              <li><strong>2. OUI</strong> — <code>codep → designation</code> n’interdit pas à deux codes distincts d’avoir la même désignation (pas de DF inverse).</li>
              <li><strong>3. OUI</strong> — <code>qte</code> dépend du triplet <code>(codep, codef, jourlivr)</code> (DF 6), donc dépend aussi du fournisseur !</li>
            </ul>
            <p className="text-xs sm:text-sm">
              <strong>Q2 (Redondance) :</strong> Si le fournisseur <code>F1</code> (nom <code>Dupont</code>, adresse{' '}
              <code>Nantes</code>) effectue 500 livraisons, son nom et son adresse sont <strong>répétés 500 fois</strong>{' '}
              (anomalie de mise à jour si son adresse change : risque d’incohérence si on oublie une ligne !).
            </p>
          </div>
        ),
      },
      {
        title: 'Q3 & Q4. Clé unique et réfutation de la 3FN (et même 2FN)',
        body: (
          <div className="space-y-2">
            <p>
              <strong>Q3 :</strong> <code>codep</code>, <code>codef</code> et <code>jourlivr</code> n’apparaissent jamais à
              droite, donc sont dans toute clé. Leur fermeture via (1)–(6) donne tous les 9 attributs ⇒{' '}
              <strong>unique clé <code>{'{codep, codef, jourlivr}'}</code></strong>.
            </p>
            <p>
              <strong>Q4 :</strong> La DF (1) <code>codef → nomf</code> fait dépendre l’attribut non-clé <code>nomf</code>{' '}
              d’une <strong>partie stricte</strong> <code>codef</code> de la clé : <MathFormula tex="R" /> n’est même pas en
              2FN, donc a fortiori <strong>PAS en 3FN</strong> !
            </p>
            <ResultBanner>Unique clé : {'{codep, codef, jourlivr}'} ; R n’est ni en 2FN ni en 3FN.</ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== TD 2 EX 3 ===================== */
  {
    id: 'bex-2-3',
    group: 'td2',
    moduleId: 'b2',
    ref: 'TD 2 · Ex 3',
    title: 'Calcul de fermetures & clés sur R(A, B, C, D, E, F, G, H, I, J)',
    prompt: (
      <p>
        <MathFormula tex="R(A,B,C,D,E,F,G,H,I,J)" /> avec{' '}
        <MathFormula tex="DF = \{A,B,D\to E;\; A,B\to G;\; B\to F;\; C\to J;\; C,J\to I;\; G\to H\}" />.
        1) Calculer <MathFormula tex="\{A,C,G\}^+" /> et <MathFormula tex="\{A,B,C\}^+" />. 2) Clés de R. 3) 3FN ?
      </p>
    ),
    steps: [
      {
        title: '1. Fermetures pas à pas',
        body: (
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
            <li><MathFormula tex="\{A,C,G\}^+ : \{A,C,G\} \xrightarrow{G\to H} \{A,C,G,H\} \xrightarrow{C\to J} \{A,C,G,H,J\} \xrightarrow{C,J\to I} \mathbf{\{A, C, G, H, I, J\}}" />.</li>
            <li><MathFormula tex="\{A,B,C\}^+ : \{A,B,C\} \xrightarrow{AB\to G} +G \xrightarrow{G\to H} +H \xrightarrow{B\to F} +F \xrightarrow{C\to J} +J \xrightarrow{CJ\to I} +I = \mathbf{\{A, B, C, F, G, H, I, J\}}" />.</li>
          </ul>
        ),
      },
      {
        title: '2 & 3. Clé unique et forme normale',
        body: (
          <div className="space-y-2">
            <p>
              Les attributs absents de toute partie droite sont <MathFormula tex="\{A, B, C, D\}" />. Comme{' '}
              <MathFormula tex="\{A,B,C,D\}^+ = \{A,B,C,D,E,F,G,H,I,J\} = U" />, c’est l’<strong>UNIQUE clé</strong> de{' '}
              <MathFormula tex="R" />.
            </p>
            <ResultBanner>
              Clé unique : {'{A, B, C, D}'}. R n’est PAS en 3FN (ni en 2FN : B → F est partielle ; et G → H est transitive entre non-clés).
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== TD 2 EX 4 ===================== */
  {
    id: 'bex-2-4',
    group: 'td2',
    moduleId: 'b2',
    ref: 'TD 2 · Ex 4',
    title: 'Laboratoire de suivi de végétaux : 15 attributs, 2 clés & redondance',
    prompt: (
      <div className="space-y-1">
        <p>
          DF (1)–(9) : (1) <code>mois, noplant → emplacement</code> ; (2) <code>emplacement, mois → noplant</code> ;
          (3) <code>jour, emplacement → responsable</code> ; (4) <code>emplacement → typeplante</code> ;
          (5) <code>noplant → idprotocole</code> ; (6) <code>idprotocole → nokit</code> ;
          (7) <code>jour → temperaturej, soleilj, ventj</code> ; (8) <code>idprotocole, temp, soleil, vent → qtéeau, qtéengrais, typeengrais</code> ;
          (9) <code>responsable, qtéeau → modeadministration</code>.
        </p>
        <p>Q1 : Clés & FN de R(mois, noplant, emplacement) avec (1)–(2). Q2 : {'{jour, noplant}+'}, clés du schéma complet, 3FN & redondance.</p>
      </div>
    ),
    steps: [
      {
        title: 'Q1. Sous-schéma R(mois, noplant, emplacement) avec (1) et (2)',
        body: (
          <div className="space-y-2">
            <p>
              <code>mois</code> n’apparaît jamais à droite (obligatoire). En lui adjoignant <code>noplant</code> ou{' '}
              <code>emplacement</code>, on obtient tous les 3 attributs : les clés sont{' '}
              <strong><code>{'{mois, noplant}'}</code></strong> et <strong><code>{'{mois, emplacement}'}</code></strong>.
            </p>
            <ResultBanner>
              Les parties gauches de (1) et (2) sont exactement les 2 clés ⇒ ce sous-schéma est en FNBCK (donc 3FN, 2FN, 1FN) !
            </ResultBanner>
          </div>
        ),
      },
      {
        title: 'Q2. Fermeture {jour, noplant}+, 2 clés globales & réfutation 3FN',
        body: (
          <div className="space-y-2">
            <p>
              <strong>1. <MathFormula tex="\{\text{jour, noplant}\}^+" /> :</strong> (5) donne <code>idprotocole</code>, (6)
              donne <code>nokit</code>, (7) donne <code>temperaturej, soleilj, ventj</code>, puis (8) donne{' '}
              <code>qtéeau, qtéengrais, typeengrais</code> (10 attributs). Sans <code>mois</code>, on ne peut déclencher (1)
              ni trouver <code>emplacement, responsable, typeplante, modeadministration</code> !
            </p>
            <p>
              <strong>2. Clés globales :</strong> <code>mois</code> et <code>jour</code> n’apparaissent jamais à droite.
              <code>{'{mois, jour}+'}</code> ne donne ni <code>noplant</code> ni <code>emplacement</code>. En ajoutant l’un ou
              l’autre, on atteint les 15 attributs ⇒ <strong>2 clés : <code>{'{mois, jour, noplant}'}</code> et{' '}
              <code>{'{mois, jour, emplacement}'}</code></strong> !
            </p>
            <p>
              <strong>3. Pas en 3FN :</strong> <code>jour → temperaturej</code> viole déjà la 2FN (dépendance partielle) et{' '}
              <code>idprotocole → nokit</code> viole la 3FN (dépendance transitive entre non-clés : le kit d’un protocole est
              répété chaque jour pour chaque plant utilisant ce protocole !).
            </p>
            <ResultBanner>Clés : {'{mois, jour, noplant}'} et {'{mois, jour, emplacement}'} ; schéma NON 3FN.</ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== TD 2 EX 5 ===================== */
  {
    id: 'bex-2-5',
    group: 'td2',
    moduleId: 'b2',
    ref: 'TD 2 · Ex 5',
    title: '3 tests de FNBCK (dont le cas piège 3FN mais NON FNBCK !)',
    prompt: (
      <ol className="list-decimal pl-5 text-xs sm:text-sm space-y-0.5">
        <li><MathFormula tex="R(A,B,C)" />, <MathFormula tex="DF = \{B \to C\}" />. Si <MathFormula tex="A" /> est une clé, R peut-elle être en FNBCK ?</li>
        <li><MathFormula tex="R(A,B,C,D,E)" />, <MathFormula tex="DF = \{A\to B;\; B,C\to E;\; E,D\to A\}" />. En FNBCK ?</li>
        <li><MathFormula tex="R(A,B,C,D)" />, <MathFormula tex="DF = \{\}" />. En FNBCK ?</li>
      </ol>
    ),
    steps: [
      {
        title: 'Résolution détaillée des 3 cas',
        body: (
          <div className="space-y-2">
            <ExTable
              headers={['Cas', 'Clés candidates', 'FNBCK ?', 'Justification']}
              rows={[
                [
                  '1. R(A,B,C), B→C, A clé',
                  '{A}',
                  <strong key="1" className="text-rose-600">NON</strong>,
                  'B → C est non triviale, mais B n’est pas une super-clé (B+ = {B, C} ∌ A) ⇒ pas en FNBCK (ni en 3FN).',
                ],
                [
                  '2. R(A..E), A→B, BC→E, ED→A',
                  '{A,C,D}, {B,C,D}, {C,D,E}',
                  <strong key="2" className="text-rose-600">NON (mais 3FN !)</strong>,
                  'C et D jamais à droite ; A, B, E sont dans des clés (donc 3FN OK !), mais aucun membre gauche (A ; BC ; ED) n’est super-clé ⇒ PAS FNBCK !',
                ],
                [
                  '3. R(A,B,C,D), DF = ∅',
                  '{A,B,C,D}',
                  <strong key="3" className="text-emerald-600">OUI</strong>,
                  'Aucune DF non triviale ne viole la condition FNBCK !',
                ],
              ]}
            />
          </div>
        ),
      },
    ],
  },
];
