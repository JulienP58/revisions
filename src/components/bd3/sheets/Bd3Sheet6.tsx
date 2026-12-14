import React from 'react';
import { MathFormula } from '../../MathText';
import { Cloze } from '../../Cloze';
import {
  Callout,
  CourseBlock,
  FormulaCard,
  KeyPointsList,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { PrecedenceGraphsSvg } from '../Bd3Visuals';

export const Bd3Sheet6: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-10">
    {/* 1. ACID */}
    <section className="space-y-5">
      <SectionHeading
        id="b6-acid"
        num="01"
        title="Les transactions et les 4 propriétés ACID (Cours 4)"
        subtitle="Comprendre comment un SGBD préserve l’intégrité des données face aux accès concurrents et aux pannes matérielles."
      />

      <CourseBlock title="Qu’est-ce qu’une transaction ?">
        <p>
          Dans une base de données réelle, plusieurs utilisateurs ou applications lisent et modifient les mêmes tables
          simultanément. Une <strong>transaction</strong> regroupe une séquence logique d’opérations de lecture et
          d’écriture (par exemple débiter un compte A puis créditer un compte B) qui doit être traitée comme une{' '}
          <strong>unité de travail indivisible</strong>. Elle se termine soit par une validation définitive (
          <code>COMMIT</code>), soit par une annulation complète (<code>ROLLBACK</code> ou <code>ABORT</code>).
        </p>
        <p>
          Pour garantir que la base reste fiable en toutes circonstances, le SGBD s’appuie sur un contrat fondamental
          résumé par l’acronyme <strong>ACID</strong>. Chacune de ces quatre propriétés correspond à un mécanisme précis
          au cœur du moteur de base de données.
        </p>
      </CourseBlock>

      <SheetTable
        headers={['Propriété', 'Définition précise', 'Mécanismes SGBD qui la garantissent']}
        rows={[
          [
            <strong>A — Atomicité</strong>,
            'Principe du « tout ou rien » : soit l’intégralité des opérations de la transaction est appliquée à la base, soit aucune ne laisse de trace.',
            'Journalisation préalable sur disque (Undo Log / Write-Ahead Logging) permettant d’annuler proprement les écritures en cas d’échec (ROLLBACK / ABORT).',
          ],
          [
            <strong>C — Cohérence</strong>,
            'Une transaction exécutée sur un état cohérent de la base doit impérativement laisser la base dans un nouvel état cohérent respectant toutes les règles métier.',
            'Vérification des contraintes d’intégrité (clés primaires, clés étrangères, CHECK, déclencheurs), logique applicative correcte et contrôle de concurrence.',
          ],
          [
            <strong>I — Isolation</strong>,
            'Même lorsque plusieurs transactions s’exécutent en parallèle, le résultat observable doit être équivalent à une exécution séquentielle (l’une après l’autre, sans interférence).',
            'Protocoles de contrôle de concurrence fondés sur le verrouillage (2PL, S-2PL), l’estampillage ou le contrôle multiversion (MVCC).',
          ],
          [
            <strong>D — Durabilité</strong>,
            'Dès qu’une transaction a été validée par un COMMIT, ses modifications sont enregistrées de manière permanente et survivent à toute panne de courant ou crash système.',
            'Journalisation des validations (Redo Log / WAL écrit sur stockage persistant avant la confirmation du COMMIT) associée à des points de reprise (checkpoints).',
          ],
        ]}
      />
    </section>

    {/* 2. Conflit-sérialisabilité & Graphe de dépendances */}
    <section className="space-y-5">
      <SectionHeading
        id="b6-serial"
        num="02"
        title="Conflits, conflit-sérialisabilité et graphe de dépendances"
        subtitle="Le critère mathématique et graphique pour vérifier qu’un entrelacement d’opérations ne corrompt pas les données (TD 6, exercice 1)."
      />

      <CourseBlock title="Comment définir rigoureusement la correction d’un ordonnancement ?">
        <p>
          Exécuter les transactions strictement les unes après les autres (ordonnancement <em>séquentiel</em>) garantit
          parfaitement l’isolation, mais interdit tout parallélisme et effondre les performances. Le SGBD entrelace donc
          les lectures (<MathFormula tex="L_i(x)" />) et les écritures (<MathFormula tex="E_i(x)" />) de plusieurs
          transactions dans un <strong>ordonnancement concurrent</strong>.
        </p>
        <p>
          Deux opérations provenant de <strong>transactions distinctes</strong> (<MathFormula tex="T_i \neq T_j" />)
          sont dites <strong>en conflit</strong> si elles portent sur le <strong>même objet</strong>{' '}
          <MathFormula tex="x" /> et qu’<strong>au moins l’une d’elles est une écriture</strong>. L’ordre relatif de
          deux opérations non conflictuelles (deux lectures, ou des opérations sur des objets différents) peut être
          inversé sans changer le résultat. Un ordonnancement est dit <strong>conflit-sérialisable</strong> s’il peut
          être ramené à un ordonnancement séquentiel par une suite d’échanges d’opérations adjacentes non
          conflictuelles — ce qui se teste instantanément grâce au <strong>graphe de dépendances</strong> (aussi appelé
          graphe de précédence).
        </p>
      </CourseBlock>

      <div className="grid gap-4 md:grid-cols-2">
        <SheetTable
          headers={['T1 \\ T2 (sur un même objet X)', 'Lecture T1(X)', 'Écriture T1(X)']}
          rows={[
            [
              <strong>Lecture T2(X)</strong>,
              <span key="ll" className="font-bold text-emerald-600 dark:text-emerald-400">Aucun conflit (LL)</span>,
              <span key="el" className="font-bold text-rose-600 dark:text-rose-400">Conflit (EL)</span>,
            ],
            [
              <strong>Écriture T2(X)</strong>,
              <span key="le" className="font-bold text-rose-600 dark:text-rose-400">Conflit (LE)</span>,
              <span key="ee" className="font-bold text-rose-600 dark:text-rose-400">Conflit (EE)</span>,
            ],
          ]}
        />
        <FormulaCard
          title="Construction du graphe de dépendances (précédence)"
          tex="T_i \to T_j \iff \exists x,\; \big(E_i(x)\prec E_j(x)\big) \lor \big(E_i(x)\prec L_j(x)\big) \lor \big(L_i(x)\prec E_j(x)\big)"
          cloze={cloze}
          accent="text-rose-600 dark:text-rose-400"
          note="Théorème fondamental : un ordonnancement est conflit-sérialisable si et seulement si son graphe de dépendances est ACYCLIQUE (sans circuit). Tout tri topologique du graphe fournit alors un ordonnancement séquentiel équivalent."
        />
      </div>

      <PrecedenceGraphsSvg />

      <KeyPointsList
        title="Méthode en 4 étapes pour tester la conflit-sérialisabilité en examen"
        ordered
        items={[
          {
            lead: 'Lister les sommets',
            text: 'Placez un sommet par transaction distincte présente dans l’ordonnancement (T1, T2, T3, etc.).',
          },
          {
            lead: 'Repérer toutes les paires conflictuelles',
            text: 'Pour chaque objet x, comparez chaque opération avec toutes les opérations qui suivent sur le même x dans une autre transaction ; ignorez les paires Lecture–Lecture.',
          },
          {
            lead: 'Tracer les arêtes orientées',
            text: 'Pour chaque conflit trouvé où Ti agit avant Tj, tracez une arête orientée Ti → Tj (inutile de tracer plusieurs fois la même arête).',
          },
          {
            lead: 'Conclure grâce aux cycles',
            text: 'S’il existe au moins un cycle (par exemple T1 → T2 → T1), l’ordonnancement n’est pas conflit-sérialisable. S’il n’y a aucun cycle, un ordre topologique donne immédiatement l’ordonnancement séquentiel équivalent.',
          },
        ]}
      />
    </section>

    {/* 3. Phénomènes, Niveaux et Protocoles */}
    <section className="space-y-5">
      <SectionHeading
        id="b6-protocoles"
        num="03"
        title="Anomalies de concurrence, niveaux d’isolation et protocoles de verrouillage"
        subtitle="Relier chaque phénomène indésirable à son conflit, puis comparer l’exclusion mutuelle, le verrouillage à deux phases (2PL) et sa variante stricte (S-2PL)."
      />

      <CourseBlock title="Les trois phénomènes indésirables et les trois niveaux d’isolation du cours">
        <p>
          Lorsqu’un ordonnancement n’est pas suffisamment isolé, les trois types de conflits (Écriture–Écriture,
          Écriture–Lecture et Lecture–Écriture) se traduisent respectivement par trois anomalies classiques : la{' '}
          <strong>perte de mise à jour</strong>, la <strong>lecture impropre (ou lecture sale)</strong> et la{' '}
          <strong>lecture non reproductible</strong>. Les niveaux d’isolation 1, 2 et 3 empêchent progressivement
          l’apparition de chacun de ces phénomènes.
        </p>
      </CourseBlock>

      <SheetTable
        headers={['Phénomène indésirable', 'Conflit source', 'Mécanisme concret', 'Empêché dès…']}
        rows={[
          [
            <strong>Perte de mise à jour</strong>,
            'Écriture–Écriture (EE)',
            'Une transaction T2 écrase la valeur modifiée par une transaction T1 qui n’a pas encore validé son travail (par exemple e1(x) puis e2(x)).',
            <strong>Niveau 1</strong>,
          ],
          [
            <strong>Lecture impropre (sale)</strong>,
            'Écriture–Lecture (EL)',
            'Une transaction T2 lit une donnée modifiée par T1 avant le COMMIT de T1 : si T1 est annulée ensuite (ABORT), T2 a travaillé sur une donnée qui n’a jamais existé.',
            <strong>Niveau 2</strong>,
          ],
          [
            <strong>Lecture non reproductible</strong>,
            'Lecture–Écriture (LE)',
            'Une transaction T1 lit un objet x, puis T2 modifie et valide x, et lorsque T1 relit x plus tard, elle obtient une valeur différente au sein de la même transaction.',
            <strong>Niveau 3</strong>,
          ],
        ]}
      />

      <CourseBlock title="Les protocoles de verrouillage : de l’exclusion mutuelle au S-2PL">
        <p>
          Plutôt que d’analyser un ordonnancement après coup, le SGBD impose un <strong>protocole de verrouillage</strong>{' '}
          qui régule dynamiquement l’accès aux objets. L’idée la plus simple consiste à utiliser un verrou exclusif
          unique (<em>exclusion mutuelle</em>), mais elle empêche deux transactions de lire simultanément la même
          donnée. On distingue donc deux types de verrous : un <strong>verrou partagé</strong> (<code>vp</code>,
          compatible avec d’autres lectures) pour lire, et un <strong>verrou exclusif</strong> (<code>ve</code>,
          incompatible avec tout autre verrou) pour écrire.
        </p>
        <p>
          Le <strong>verrouillage à deux phases (2PL)</strong> impose à chaque transaction une première phase de{' '}
          <em>croissance</em> (elle acquiert ses verrous) suivie d’une phase de <em>décroissance</em> (elle les libère) :
          dès qu’une transaction a relâché son premier verrou, elle n’a plus le droit d’en demander aucun autre. Ce
          protocole garantit la conflit-sérialisabilité, mais autorise encore des lectures sales suivies d’annulations
          en cascade. En pratique, les SGBD utilisent le <strong>2PL strict (S-2PL)</strong>, qui conserve tous les
          verrous jusqu’à la toute fin de la transaction (<code>COMMIT</code> ou <code>ABORT</code>).
        </p>
      </CourseBlock>

      <SheetTable
        headers={['Protocole', 'Règles de fonctionnement', 'Garanties offertes', 'Limites et inconvénients']}
        rows={[
          [
            <strong>Exclusion mutuelle</strong>,
            'Un seul type de verrou exclusif est posé avant toute lecture ou toute écriture.',
            'Assure le niveau 1 en cas de libération précoce, ou le niveau 3 si les verrous sont conservés jusqu’à la fin.',
            'Interdit toute lecture concurrente (performances faibles) et reste exposé aux interblocages.',
          ],
          [
            <strong>2PL (Verrouillage à deux phases)</strong>,
            'Distingue vp (lecture partagée) et ve (écriture exclusive) ; aucune nouvelle acquisition de verrou n’est permise après la première libération.',
            'Assure le niveau 3 et garantit que tout ordonnancement produit est conflit-sérialisable.',
            'Les ordonnancements ne sont pas forcément recouvrables (risque d’annulations en cascade) et des interblocages restent possibles.',
          ],
          [
            <strong>S-2PL (2PL Strict)</strong>,
            'Même distinction entre vp et ve que 2PL, mais tous les verrous détenus sont conservés et libérés uniquement lors du COMMIT ou de l’ABORT.',
            'Assure le niveau 3, la conflit-sérialisabilité et la recouvrabilité sans aucune annulation en cascade.',
            'Les interblocages demeurent possibles et le degré de parallélisme est légèrement inférieur au 2PL classique.',
          ],
        ]}
      />

      <Callout type="trap" title="Interblocages (Deadlocks) et graphe « Qui Attend Quoi » (QAQ)">
        <p>
          Aucun des trois protocoles de verrouillage ci-dessus (exclusion mutuelle, 2PL ou S-2PL) n’empêche les{' '}
          <strong>interblocages</strong> : deux transactions peuvent s’attendre mutuellement de manière indéfinie si
          chacune détient un verrou réclamé par l’autre.
        </p>
        <p>
          Le SGBD détecte ces situations en construisant le <strong>graphe Qui Attend Quoi (QAQ)</strong> : une arête{' '}
          <MathFormula tex="\text{Objet} \to T_i" /> indique que la transaction <MathFormula tex="T_i" /> détient le
          verrou sur l’objet, et une arête <MathFormula tex="T_i \to \text{Objet}" /> indique que{' '}
          <MathFormula tex="T_i" /> attend ce verrou. Un cycle dans ce graphe signale un interblocage ; le système choisit
          alors une{' '}
          <Cloze active={cloze}>
            <strong>transaction victime, l’annule (ABORT / ROLLBACK)</strong>
          </Cloze>{' '}
          afin de libérer ses verrous et permettre aux autres transactions de progresser, avant de la relancer plus tard.
        </p>
      </Callout>

      <WorkedExample
        tag="TD 6 · Exercice 2 (Question 3)"
        title="Vérifier si l’ordonnancement O5 peut être généré par S-2PL ou par 2PL"
        prompt={
          <p>
            L’ordonnancement{' '}
            <code>
              O5 = vp1(x); l1(x); ve1(z); e1(z); lib1(x); ve2(x); e2(x); lib1(z); c1; vp2(z); l2(z); lib2(x); lib2(z);
              c2
            </code>{' '}
            peut-il avoir été produit par le protocole S-2PL ? Est-il conforme au protocole 2PL classique ?
          </p>
        }
      >
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Conformité à S-2PL : NON.</strong> Dans le protocole 2PL strict, une transaction doit conserver
            l’ensemble de ses verrous jusqu’à son <code>commit</code> (ou son <code>abort</code>). Or ici, la
            transaction <code>T1</code> exécute <code>lib1(x)</code> et <code>lib1(z)</code> <strong>avant</strong> son
            validation <code>c1</code> (de même, <code>T2</code> libère ses verrous avant <code>c2</code>).
          </li>
          <li>
            <strong>Conformité à 2PL classique : OUI.</strong> Si l’on suit les deux transactions séparément,{' '}
            <code>T1</code> pose <code>vp1(x)</code> puis <code>ve1(z)</code> avant de commencer ses libérations (
            <code>lib1(x)</code>, <code>lib1(z)</code>), et <code>T2</code> pose <code>ve2(x)</code> puis{' '}
            <code>vp2(z)</code> avant de libérer <code>lib2(x)</code> et <code>lib2(z)</code>. Aucune transaction ne
            redemande de verrou après en avoir libéré un, et tous les verrous respectent les compatibilités :{' '}
            <code>O5</code> est donc parfaitement valide en 2PL.
          </li>
        </ul>
      </WorkedExample>

      <MiniExercise
        title="Tester la sérialisabilité de O1 sans tomber dans le piège Lecture–Lecture (TD 6, exercice 1)"
        prompt={
          <p>
            L’ordonnancement <code>O1 = l3(y), l4(x), l4(y), e4(x), e3(y)</code> est-il conflit-sérialisable ? Si oui,
            précisez l’ordre séquentiel équivalent.
          </p>
        }
        solution={
          <div className="space-y-1.5">
            <p>
              <strong>Oui, O1 est conflit-sérialisable.</strong> Le piège consiste à croire que{' '}
              <code>l3(y)</code> et <code>l4(y)</code> sont en conflit, alors qu’il s’agit de deux lectures sur le même
              objet (aucun conflit).
            </p>
            <p>
              Le seul conflit de tout l’ordonnancement oppose <code>l4(y)</code> (avant) et <code>e3(y)</code> (après)
              sur l’objet <code>y</code>, ce qui crée l’unique arête <MathFormula tex="T_4 \to T_3" /> dans le graphe de
              dépendances. Le graphe étant acyclique, <code>O1</code> est équivalent à l’ordonnancement séquentiel{' '}
              <strong><code>T4 ; T3</code></strong> (on peut déplacer <code>l3(y)</code> vers la droite juste devant{' '}
              <code>e3(y)</code> sans traverser aucune opération conflictuelle).
            </p>
          </div>
        }
      />
    </section>
  </div>
);
