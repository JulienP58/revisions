import React from 'react';
import { MathFormula } from '../../MathText';
import { Cloze } from '../../Cloze';
import {
  Callout,
  FormulaCard,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { PrecedenceGraphsSvg } from '../Bd3Visuals';

export const Bd3Sheet6: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 1. ACID */}
    <section className="space-y-4">
      <SectionHeading
        id="b6-acid"
        num="01"
        title="Les 4 Propriétés ACID & Techniques Associées (Cours 4)"
        subtitle="À savoir définir et associer à leur mécanisme SGBD."
      />

      <SheetTable
        headers={['Propriété', 'Définition', 'Techniques SGBD qui la garantissent']}
        rows={[
          [<strong>A — Atomicité</strong>, '« Tout ou rien » : soit toutes les opérations de la transaction s’appliquent, soit aucune.', 'Journalisation (Undo Log / WAL) et annulation (ROLLBACK / ABORT).'],
          [<strong>C — Cohérence</strong>, 'La transaction fait passer la BD d’un état cohérent à un autre état cohérent.', 'Contraintes d’intégrité (PK, FK, CHECK, triggers), logique applicative + contrôle de concurrence.'],
          [<strong>I — Isolation</strong>, 'Les effets d’une exécution concurrente sont identiques à une exécution séquentielle.', 'Protocoles de contrôle de concurrence (2PL, S-2PL, estampillage, MVCC).'],
          [<strong>D — Durabilité</strong>, 'Une fois validée (COMMIT), les mises à jour persistent même en cas de panne système/disque.', 'Journalisation (Redo Log / WAL sur disque) + points de reprise (checkpoints).'],
        ]}
      />
    </section>

    {/* 2. Conflit-sérialisabilité & Graphe de dépendances */}
    <section className="space-y-4">
      <SectionHeading
        id="b6-serial"
        num="02"
        title="Table des Conflits, Conflit-Sérialisabilité & Graphe de Dépendances"
        subtitle="Le critère graphique imparable pour tester la sérialisabilité (TD 6 Ex 1)."
      />

      <div className="grid gap-3 md:grid-cols-2">
        <SheetTable
          headers={['T1 \\ T2 (sur même X)', 'Lecture T1(X)', 'Écriture T1(X)']}
          rows={[
            [<strong>Lecture T2(X)</strong>, <span key="ll" className="font-bold text-emerald-600">Pas de conflit</span>, <span key="el" className="font-bold text-rose-600">CONFLIT (EL)</span>],
            [<strong>Écriture T2(X)</strong>, <span key="le" className="font-bold text-rose-600">CONFLIT (LE)</span>, <span key="ee" className="font-bold text-rose-600">CONFLIT (EE)</span>],
          ]}
        />
        <FormulaCard
          title="Règle du Graphe de Dépendances (Précédence)"
          tex="T_i \to T_j \iff \exists x,\; \big(E_i(x)\prec E_j(x)\big) \lor \big(E_i(x)\prec L_j(x)\big) \lor \big(L_i(x)\prec E_j(x)\big)"
          cloze={cloze}
          accent="text-rose-600 dark:text-rose-400"
          note="Conflit-sérialisable ⇔ Graphe ACYCLIQUE ! Un tri topologique du graphe donne un ordonnancement séquentiel équivalent."
        />
      </div>

      <PrecedenceGraphsSvg />
    </section>

    {/* 3. Phénomènes, Niveaux et Protocoles */}
    <section className="space-y-4">
      <SectionHeading
        id="b6-protocoles"
        num="03"
        title="3 Phénomènes, 3 Niveaux d’Isolation & Protocoles (Excl. mutuelle, 2PL, S-2PL)"
        subtitle="Comparer les niveaux garantis et les inconvénients exacts de chaque protocole."
      />

      <SheetTable
        headers={['Phénomène', 'Conflit', 'Mécanisme', 'Évité dès…']}
        rows={[
          [<strong>Perte de màj</strong>, 'EE', 'T2 écrase une valeur modifiée par T1 non validée (ex. e1(x) puis e2(x)).', <strong>Niveau 1</strong>],
          [<strong>Lecture impropre (sale)</strong>, 'EL', 'T2 lit une valeur écrite par T1 avant que T1 ne valide (risque si T1 fait ABORT).', <strong>Niveau 2</strong>],
          [<strong>Lecture non-reproductible</strong>, 'LE', 'T1 lit x, puis T2 modifie/valide x, puis T1 relit x et obtient une autre valeur.', <strong>Niveau 3</strong>],
        ]}
      />

      <SheetTable
        headers={['Protocole', 'Règles clés', 'Garanties', 'Inconvénients']}
        rows={[
          [
            <strong>Exclusion mutuelle</strong>,
            'Verrou exclusif unique avant toute L/E.',
            'Niveau 1 (si libération précoce) / Niveau 3 si gardé jusqu’à la fin.',
            'Zéro concurrence en lecture + interblocages possibles.',
          ],
          [
            <strong>2PL (2 Phases)</strong>,
            'vp (lecture partagée) & ve (écriture exclusive) ; après la 1re libération, plus aucune acquisition !',
            'Niveau 3 · Conflit-sérialisable garanti !',
            'NON recouvrable (annulations en cascade) + interblocages !',
          ],
          [
            <strong>S-2PL (2PL Strict)</strong>,
            'Comme 2PL, mais TOUS les verrous sont libérés à la FIN (COMMIT / ABORT).',
            'Niveau 3 · Conflit-sérialisable + RECOUVRABLE (zéro cascade) !',
            'Interblocages toujours possibles + parallélisme légèrement réduit.',
          ],
        ]}
      />

      <Callout type="trap" title="Interblocages (Deadlocks) & Graphe Qui Attend Quoi (QAQ)">
        <p>
          Ni l’exclusion mutuelle, ni 2PL, ni S-2PL n’empêchent les <strong>interblocages</strong> ! On les détecte via
          un <strong>cycle dans le graphe Qui Attend Quoi</strong> (arête <MathFormula tex="\text{Objet} \to T_i" /> si{' '}
          <MathFormula tex="T_i" /> détient le verrou ; <MathFormula tex="T_i \to \text{Objet}" /> si{' '}
          <MathFormula tex="T_i" /> l’attend). En cas de cycle, le SGBD choisit une{' '}
          <Cloze active={cloze}><strong>transaction victime, l’annule (ABORT/ROLLBACK)</strong></Cloze> pour libérer
          ses verrous, puis la relance.
        </p>
      </Callout>

      <WorkedExample
        title="Tester S-2PL sur O5 — TD 6 Ex 2 Q3"
        prompt={
          <p>
            <code>O5 = vp1(x); l1(x); ve1(z); e1(z); lib1(x); ve2(x); e2(x); lib1(z); c1; vp2(z); l2(z); lib2(x); lib2(z); c2</code>{' '}
            peut-il provenir de S-2PL ?
          </p>
        }
      >
        <p>
          <strong>NON !</strong> En S-2PL, une transaction ne doit relâcher aucun verrou avant son <code>commit</code>{' '}
          (ou <code>abort</code>). Ici <code>T1</code> exécute <code>lib1(x)</code> et <code>lib1(z)</code>{' '}
          <strong>AVANT <code>c1</code></strong> (et <code>T2</code> libère aussi avant <code>c2</code>). En revanche,
          O5 est parfaitement conforme à <strong>2PL classique</strong> (aucune acquisition après la 1re libération).
        </p>
      </WorkedExample>

      <MiniExercise
        title="Sérialisabilité de O1 (piège Lecture–Lecture !)"
        prompt={
          <p>
            L’ordonnancement <code>O1 = l3(y), l4(x), l4(y), e4(x), e3(y)</code> (TD 6 Ex 1 Q2a) est-il
            conflit-sérialisable ? Si oui, donner l’ordre séquentiel équivalent.
          </p>
        }
        solution={
          <p>
            <strong>OUI !</strong> <code>l3(y)</code> et <code>l4(y)</code> sont deux lectures (aucun conflit !). Le seul
            conflit est <code>l4(y) → e3(y)</code> (arête <MathFormula tex="T_4 \to T_3" />). En échangeant{' '}
            <code>l3(y)</code> vers la droite avec <code>l4(x), l4(y), e4(x)</code>, on obtient l’ordonnancement
            séquentiel <strong><code>T4 ; T3</code></strong> !
          </p>
        }
      />
    </section>
  </div>
);
