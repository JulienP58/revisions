import React from 'react';
import { MathFormula } from '../MathText';
import { Cloze } from '../Cloze';
import {
  CourseBlock,
  FormulaCard,
  KeyPointsList,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from './SheetPrimitives';

export const SheetM7: React.FC<{ cloze: boolean; onOpenCalc?: () => void }> = ({
  cloze,
  onOpenCalc,
}) => (
  <div className="space-y-10 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
    {/* 01 - Pipeline 5 étages */}
    <section className="space-y-5">
      <SectionHeading
        id="m7-pipeline"
        num="01"
        title="Le pipeline à 5 étages (IF → ID → EX → MEM → WB)"
        subtitle="Augmenter le débit d’exécution en découpant chaque instruction en 5 étapes superposées, comme sur une chaîne de montage industrielle."
      />

      <CourseBlock title="Pourquoi découper un processeur en pipeline ?">
        <p>
          Dans un processeur mono-cycle, la période d’horloge doit être assez longue pour laisser l’instruction la plus
          lente (généralement <code className="font-mono">lw</code>, qui traverse tous les blocs) s’achever entièrement
          en un seul cycle. Pendant qu’un bloc travaille, tous les autres restent inactifs. Le <strong>pipeline</strong>{' '}
          résout ce gaspillage en découpant le chemin de données en <strong>5 étages indépendants</strong> séparés par
          quatre registres tampons (<code className="font-mono">IF/ID</code>, <code className="font-mono">ID/EX</code>,{' '}
          <code className="font-mono">EX/MEM</code> et <code className="font-mono">MEM/WB</code>).
        </p>
        <p>
          Ainsi, le pipeline <strong>ne réduit pas le temps d’exécution individuel (latence)</strong> d’une instruction
          isolée, mais il multiplie le <strong>débit global</strong> : jusqu’à 5 instructions progressent simultanément
          à des stades différents, et en régime permanent une instruction se termine à chaque cycle. Sans aléa,{' '}
          <MathFormula tex="N" /> instructions s’exécutent en <MathFormula tex="N + 4" /> cycles (4 cycles de remplissage
          plus <MathFormula tex="N" /> cycles de sortie), au lieu de <MathFormula tex="5N" /> cycles sans recouvrement.
        </p>
      </CourseBlock>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-5">
        {[
          {
            st: '1. IF',
            name: 'Instruction Fetch',
            desc: 'Lit l’instruction à l’adresse RAM[PC] et prépare l’adresse suivante PC + 4.',
          },
          {
            st: '2. ID',
            name: 'Instruction Decode',
            desc: 'Décode l’opcode et lit les registres opérandes rs1 et rs2 dans le RegFile (durant la seconde demi-période).',
          },
          {
            st: '3. EX',
            name: 'Execute',
            desc: 'Effectue l’opération arithmétique ou logique dans l’ALU, ou calcule l’adresse mémoire (base + offset).',
          },
          {
            st: '4. MEM',
            name: 'Memory Access',
            desc: 'Accède à la mémoire de données uniquement pour les instructions lw (lecture) et sw (écriture).',
          },
          {
            st: '5. WB',
            name: 'Write Back',
            desc: 'Écrit le résultat final dans le registre destination rd (durant la première demi-période).',
          },
        ].map((s) => (
          <div
            key={s.st}
            className="rounded-xl border border-teal-500/25 bg-teal-50/40 dark:bg-teal-950/20 p-3.5 space-y-1"
          >
            <p className="font-mono text-sm font-extrabold text-teal-700 dark:text-teal-400">{s.st}</p>
            <p className="text-[11px] font-bold text-zinc-500">{s.name}</p>
            <p className="text-xs leading-relaxed">
              <Cloze active={cloze}>{s.desc}</Cloze>
            </p>
          </div>
        ))}
      </div>
    </section>

    {/* 02 - Aléas & Chronogrammes */}
    <section className="space-y-5">
      <SectionHeading
        id="m7-aleas"
        num="02"
        title="Aléas de données (RAW), court-circuit (Forwarding), Load-Use et aléas de contrôle"
        subtitle="Comprendre d’où viennent les conflits entre instructions consécutives et savoir calculer exactement le nombre de bulles (nop) nécessaires."
      />

      <CourseBlock title="Pourquoi le recouvrement d’instructions crée-t-il des aléas ?">
        <p>
          Un <strong>aléa de données RAW</strong> (<em>Read After Write</em>) survient lorsqu’une instruction{' '}
          <MathFormula tex="I_2" /> tente de lire en étage <code className="font-mono">ID</code> un registre qu’une
          instruction précédente <MathFormula tex="I_1" /> n’a pas encore eu le temps d’écrire en étage{' '}
          <code className="font-mono">WB</code>. Sans mécanisme matériel spécifique, le compilateur ou le processeur
          doit insérer des cycles d’attente (des bulles <code className="font-mono">nop</code>) jusqu’à ce que{' '}
          <MathFormula tex="I_1" /> atteigne <code className="font-mono">WB</code>.
        </p>
        <p>
          Pour éliminer la plupart de ces attentes, on ajoute des chemins de <strong>court-circuit (forwarding ou
          bypassing)</strong> qui acheminent directement le résultat calculé à la sortie de{' '}
          <code className="font-mono">EX</code> (ou de <code className="font-mono">MEM</code>) vers l’entrée de l’ALU
          de l’instruction suivante, sans attendre son passage par le banc de registres. Un seul cas résiste au
          court-circuit : l’aléa <strong>Load-Use</strong> (un <code className="font-mono">lw</code> immédiatement suivi
          d’une instruction qui lit le registre chargé), car la donnée issue de la mémoire n’est disponible qu’à la fin
          de l’étage <code className="font-mono">MEM</code>, soit un cycle trop tard pour l’étage{' '}
          <code className="font-mono">EX</code> de l’instruction suivante.
        </p>
      </CourseBlock>

      <SheetTable
        headers={['Situation (I1 écrit reg → I2 lit reg)', 'Sans Forwarding', 'Avec Forwarding (EX→EX, MEM→EX)', 'Explication temporelle']}
        monoCols={[1, 2]}
        rows={[
          [
            'ALU → ALU (distance 1 : immédiatement après)',
            <Cloze key="h1" active={cloze}>2 nop</Cloze>,
            <Cloze key="h2" active={cloze}>0 nop</Cloze>,
            'Sans court-circuit : WB au cycle 5 tandis que ID voudrait lire au cycle 3 (+2). Avec court-circuit : chemin direct EX → EX.',
          ],
          [
            'ALU → ALU (distance 2 : 1 instruction entre les deux)',
            <Cloze key="h3" active={cloze}>1 nop</Cloze>,
            <Cloze key="h4" active={cloze}>0 nop</Cloze>,
            'Sans court-circuit : WB au cycle 5 contre ID au cycle 4 (+1). Avec court-circuit : chemin direct MEM → EX.',
          ],
          [
            'ALU → ALU (distance 3 : 2 instructions entre les deux)',
            '0 nop',
            '0 nop',
            'WB écrit durant la 1re demi-période du cycle 5 et ID lit durant la 2e demi-période du même cycle 5 : aucun aléa.',
          ],
          [
            'lw → ALU (distance 1 : aléa Load-Use)',
            <Cloze key="h5" active={cloze}>2 nop</Cloze>,
            <Cloze key="h6" active={cloze}>1 bulle obligatoire</Cloze>,
            'La donnée chargée par lw ne sort de la mémoire qu’à la fin de MEM (cycle 4), trop tard pour l’étage EX de I2 au cycle 4.',
          ],
          [
            'Branchement pris (beq, bne, saut)',
            'Flush (annulation)',
            'Flush (annulation)',
            'Les instructions déjà engagées dans le pipeline après le branchement pris doivent être annulées (aléa de contrôle).',
          ],
        ]}
      />

      <div className="space-y-4">
        <WorkedExample
          tag="Chronogramme 1 · Piège Load-Use"
          title="Pourquoi lw suivi immédiatement de add impose 1 bulle même avec forwarding"
          prompt={
            <p>
              Tracez l’exécution sur un pipeline à 5 étages <strong>avec forwarding activé</strong> de la séquence{' '}
              <code className="font-mono">I1 : lw x2, 0(x1)</code> suivie de{' '}
              <code className="font-mono">I2 : add x4, x2, x5</code>. Combien de bulles (<code className="font-mono">nop</code>)
              sont indispensables et comment le compilateur peut-il supprimer ce cycle perdu ?
            </p>
          }
        >
          <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-3 font-mono text-xs">
            <table className="w-full text-center">
              <thead>
                <tr className="text-zinc-400">
                  <th className="text-left p-1.5">Instruction (Forwarding activé)</th>
                  <th>C1</th><th>C2</th><th>C3</th><th>C4</th><th>C5</th><th>C6</th><th>C7</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-left p-1.5 font-bold">I1 : lw x2, 0(x1)</td>
                  <td>IF</td><td>ID</td><td>EX</td>
                  <td className="rounded bg-violet-500/20 text-violet-700 dark:text-violet-300 font-bold">MEM ★</td>
                  <td>WB</td><td></td><td></td>
                </tr>
                <tr>
                  <td className="text-left p-1.5 font-bold">I2 : add x4, x2, x5</td>
                  <td></td><td>IF</td><td>ID</td>
                  <td className="rounded bg-rose-500/20 text-rose-600 dark:text-rose-400 font-bold">nop</td>
                  <td className="rounded bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold">EX ⚡</td>
                  <td>MEM</td><td>WB</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs leading-relaxed">
            La valeur de <code className="font-mono">x2</code> n’est disponible qu’à la fin du cycle 4 (étage{' '}
            <code className="font-mono">MEM</code> de <code className="font-mono">I1</code>) : elle ne peut donc être
            transmise par court-circuit à l’étage <code className="font-mono">EX</code> de{' '}
            <code className="font-mono">I2</code> qu’au début du <strong>cycle 5</strong>, ce qui impose une bulle au
            cycle 4. Pour rentabiliser ce cycle sans modifier le résultat du programme, le compilateur réordonnance le
            code en glissant une <strong>instruction indépendante</strong> entre le <code className="font-mono">lw</code>{' '}
            et le <code className="font-mono">add</code>.
          </p>
        </WorkedExample>

        <WorkedExample
          tag="Chronogramme 2 · TD 7, exercice 7.2"
          title="Analyser une séquence complète sans puis avec forwarding"
          prompt={
            <p>
              Identifiez tous les aléas de données (RAW) présents dans la séquence RISC-V ci-dessous, puis déterminez le
              nombre minimal de <code className="font-mono">nop</code> et le nombre total de cycles requis{' '}
              <strong>sans forwarding</strong> puis <strong>avec forwarding</strong>.
            </p>
          }
        >
          <pre className="rounded-xl bg-zinc-950 p-3.5 font-mono text-xs text-zinc-100 overflow-x-auto">{`I1: sub x2, x1, x3   # écrit x2
I2: and x4, x2, x5   # lit x2 (distance 1 -> ALÉA)  et écrit x4
I3: or  x8, x2, x6   # lit x2 (distance 2 -> ALÉA)
I4: add x9, x4, x2   # lit x4 (distance 2 -> ALÉA)  et lit x2 (distance 3 -> OK)
I5: slt x1, x6, x7   # totalement indépendante`}</pre>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
            <li>
              <strong>Sans forwarding :</strong> on insère d’abord <strong>2 <code className="font-mono">nop</code></strong>{' '}
              entre <code className="font-mono">I1</code> et <code className="font-mono">I2</code> (ce qui porte la
              distance de <code className="font-mono">I1 → I2</code> à 3 et résout du même coup{' '}
              <code className="font-mono">I1 → I3</code>). Ensuite, il subsiste un aléa à distance 2 entre{' '}
              <code className="font-mono">I2</code> (écrit <code className="font-mono">x4</code>) et{' '}
              <code className="font-mono">I4</code> (lit <code className="font-mono">x4</code>), ce qui impose{' '}
              <strong>1 <code className="font-mono">nop</code></strong> supplémentaire entre{' '}
              <code className="font-mono">I3</code> et <code className="font-mono">I4</code>. Bilan :{' '}
              <strong>3 <code className="font-mono">nop</code></strong>, soit 8 instructions exécutées en{' '}
              <MathFormula tex="8 + 4 = \mathbf{12\text{ cycles}}" />.
            </li>
            <li>
              <strong>Avec forwarding :</strong> toutes les instructions dépendantes étant purement ALU (aucun{' '}
              <code className="font-mono">lw</code>), tous les aléas sont résolus par court-circuit :{' '}
              <strong>0 <code className="font-mono">nop</code></strong>, soit 5 instructions exécutées en{' '}
              <MathFormula tex="5 + 4 = \mathbf{9\text{ cycles}}" />.
            </li>
          </ul>
        </WorkedExample>
      </div>
    </section>

    {/* 03 - Wait States & L1/L2 */}
    <section className="space-y-5">
      <SectionHeading
        id="m7-waitstates"
        num="03"
        title="Mémoire cache : états d’attente (Wait States) et hiérarchie L1 / L2"
        subtitle="Mesurer l’écart de vitesse entre le processeur et la mémoire principale, puis quantifier le bénéfice d’une hiérarchie de caches."
      />

      <CourseBlock title="Pourquoi la hiérarchie mémoire est-elle vitale ?">
        <p>
          Le processeur et le bus mémoire cadencent à des fréquences bien plus élevées que le temps d’accès physique de
          la mémoire vive (RAM). Lorsqu’une lecture doit aller jusqu’en RAM, le processeur doit patienter plusieurs
          cycles de bus : le premier cycle correspond au cycle normal de transfert, et tous les cycles supplémentaires
          d’attente sont appelés des <strong>états d’attente (Wait States)</strong>.
        </p>
        <p>
          Pour éviter de subir cette pénalité en permanence, on intercale entre le processeur et la RAM des mémoires{' '}
          <strong>cache</strong> très rapides mais de petite capacité (niveau L1, puis niveau L2). Elles exploitent deux
          propriétés empiriques des programmes : la <strong>localité temporelle</strong> (une donnée récemment utilisée
          a de fortes chances d’être réutilisée bientôt) et la <strong>localité spatiale</strong> (les données stockées
          à des adresses voisines, comme les cases d’un tableau, sont souvent accédées successivement).
        </p>
      </CourseBlock>

      <div className="grid gap-4 md:grid-cols-2">
        <FormulaCard
          title="Calcul des états d’attente (Wait States) d’un accès RAM"
          cloze={cloze}
          accent="text-teal-600 dark:text-teal-400"
          tex="T_{\text{bus}} = \frac{1}{f_{\text{bus}}} \quad ; \quad \text{Cycles} = \left\lceil \frac{T_{\text{RAM}}}{T_{\text{bus}}} \right\rceil \quad ; \quad \text{WS} = \text{Cycles} - 1"
          note="Arrondissez toujours à l’entier supérieur (fonction plafond ⌈·⌉) pour obtenir le nombre de cycles complets nécessaires, puis retranchez 1 pour obtenir le nombre de Wait States."
        />
        <FormulaCard
          title="Proportion d’accès atteignant la RAM avec caches L1 (h₁) et L2 (h₂)"
          cloze={cloze}
          accent="text-teal-600 dark:text-teal-400"
          tex="P_{\text{RAM}} = (1 - h_1) \times (1 - h_2)"
          note="Une requête mémoire n’atteint la RAM que si elle subit un défaut dans L1 (probabilité 1 − h₁) suivi d’un second défaut dans L2 (probabilité 1 − h₂)."
        />
      </div>

      <WorkedExample
        tag="Exemple chiffré · Wait States et L1/L2"
        title="Bus à 133 MHz, RAM de 25 ns, cache L1 à 90 % et cache L2 à 80 %"
        prompt={
          <p>
            Un système dispose d’un bus mémoire cadencé à <strong>133 MHz</strong>, d’une RAM dont le temps d’accès vaut{' '}
            <strong>25 ns</strong>, d’un cache L1 ayant un taux de succès de <strong>90 %</strong> et d’un cache L2
            ayant un taux de succès de <strong>80 %</strong>. Calculez : (1) le nombre de cycles et d’états d’attente
            (Wait States) par accès RAM ; (2) le pourcentage d’accès mémoire qui atteignent finalement la RAM.
          </p>
        }
      >
        <ol className="list-decimal pl-5 space-y-1.5">
          <li>
            <strong>Période du bus :</strong>{' '}
            <MathFormula tex="T_{\text{bus}} = \frac{1}{133 \times 10^6\text{ Hz}} = \frac{1\,000}{133} \approx 7{,}52\text{ ns}" />.
          </li>
          <li>
            <strong>Cycles et Wait States :</strong> un accès RAM exige{' '}
            <MathFormula tex="\lceil 25 / 7{,}52 \rceil = \lceil 3{,}32 \rceil = \mathbf{4\text{ cycles}}" />, ce qui
            représente donc <MathFormula tex="4 - 1 = \mathbf{3\text{ Wait States}}" />.
          </li>
          <li>
            <strong>Proportion d’accès atteignant la RAM :</strong>{' '}
            <MathFormula tex="P_{\text{RAM}} = (1 - 0{,}90) \times (1 - 0{,}80) = 0{,}10 \times 0{,}20 = 0{,}02 = \mathbf{2\%}" />.
            Les deux caches filtrent ainsi 98 % des accès mémoire !
          </li>
        </ol>
      </WorkedExample>
    </section>

    {/* 04 - Cache Direct-Mapped */}
    <section className="space-y-5">
      <SectionHeading
        id="m7-cache"
        num="04"
        title="Cache à correspondance directe (Direct-Mapped)"
        subtitle="Calculer l’emplacement unique (Index) et l’étiquette (Tag) d’une adresse, simuler une suite d’accès et distinguer Hit, Miss et Conflit."
      />

      <CourseBlock title="Principe du placement direct dans le cache">
        <p>
          Dans un <strong>cache à correspondance directe</strong> comportant <MathFormula tex="N_{\text{blocs}}" />{' '}
          lignes de <MathFormula tex="K" /> mots chacune, chaque bloc de la mémoire principale ne peut être rangé qu’à{' '}
          <strong>une seule ligne fixe</strong> du cache, déterminée par le reste modulo{' '}
          <MathFormula tex="N_{\text{blocs}}" /> (l’<strong>Index</strong>). Comme plusieurs blocs mémoire partagent le
          même Index, chaque ligne du cache stocke en plus une <strong>étiquette (Tag)</strong> identifiant quel bloc
          est actuellement présent, ainsi qu’un <strong>bit de validité</strong> (initialement à 0 au démarrage)
          indiquant si la ligne contient déjà une donnée réelle.
        </p>
      </CourseBlock>

      <FormulaCard
        title="Les 3 formules du cache à correspondance directe (N_blocs lignes de K mots)"
        cloze={cloze}
        accent="text-teal-600 dark:text-teal-400"
        tex="\text{Bloc} = \lfloor \text{Adresse\_mot} / K \rfloor \qquad ; \qquad \text{Index} = \text{Bloc} \bmod N_{\text{blocs}} \qquad ; \qquad \text{Tag} = \lfloor \text{Bloc} / N_{\text{blocs}} \rfloor"
        note={
          <>
            On observe un <strong>Succès (Hit)</strong> si et seulement si{' '}
            <Cloze active={cloze}>
              <strong>le bit de validité vaut 1 ET le Tag stocké est égal au Tag demandé</strong>
            </Cloze>
            . Sinon, il s’agit d’un <strong>Défaut (Miss)</strong> : on charge depuis la RAM l’intégralité du bloc de K
            mots dans la ligne désignée par l’Index. Si cette ligne était déjà valide avec un autre Tag, l’ancien bloc
            est écrasé : on parle de <em>défaut de conflit (éviction)</em>.
          </>
        }
      />

      <KeyPointsList
        title="Les deux effets à retenir sur la taille des blocs K"
        items={[
          {
            lead: 'Gain par localité spatiale',
            text: 'Charger un bloc de K mots à la fois amène gratuitement dans le cache les adresses contiguës, ce qui transforme les accès suivants dans un tableau en Hits immédiats.',
          },
          {
            lead: 'Risque accru de conflits',
            text: 'À capacité totale fixe, agrandir K réduit le nombre de lignes N_blocs disponibles dans le cache, ce qui augmente les collisions (évictions) entre adresses qui tombent sur le même Index.',
          },
        ]}
      />

      <div className="space-y-4">
        <WorkedExample
          tag="Exemple 1 · TD 7, exercice 7.5 (K = 1 mot)"
          title="Simulation sur un cache de 8 blocs de 1 mot — Séquence 22, 26, 22, 26, 16, 4, 16, 18"
          prompt={
            <p>
              On considère un cache à correspondance directe de <strong>8 blocs de 1 mot</strong>, initialement vide
              (tous les bits de validité à 0). Pour la séquence d’adresses mots{' '}
              <code className="font-mono font-bold">22, 26, 22, 26, 16, 4, 16, 18</code>, calculez l’Index, le Tag et le
              résultat (Hit, Miss ou Conflit) à chaque étape, puis donnez le taux de succès global.
            </p>
          }
        >
          <SheetTable
            headers={['Adresse', 'Index (mod 8)', 'Tag (÷ 8)', 'Résultat', 'Action effectuée dans le cache']}
            monoCols={[0, 1, 2, 3]}
            rows={[
              ['22', '6', '2', 'MISS', 'Ligne 6 ← Valid = 1, Tag = 2 (charge le mot 22)'],
              ['26', '2', '3', 'MISS', 'Ligne 2 ← Valid = 1, Tag = 3 (charge le mot 26)'],
              ['22', '6', '2', 'HIT', 'La ligne 6 est déjà valide avec Tag = 2'],
              ['26', '2', '3', 'HIT', 'La ligne 2 est déjà valide avec Tag = 3'],
              ['16', '0', '2', 'MISS', 'Ligne 0 ← Valid = 1, Tag = 2 (charge le mot 16)'],
              ['4', '4', '0', 'MISS', 'Ligne 4 ← Valid = 1, Tag = 0 (charge le mot 4)'],
              ['16', '0', '2', 'HIT', 'La ligne 0 est déjà valide avec Tag = 2'],
              ['18', '2', '2', 'CONFLIT (MISS)', 'Ligne 2 : Tag 2 écrase Tag 3 (le mot 26 est évincé)'],
            ]}
          />
          <p className="font-semibold text-emerald-700 dark:text-emerald-400">
            Bilan : 3 Hits sur 8 accès, soit un taux de succès de 37,5 %.
          </p>
        </WorkedExample>

        <WorkedExample
          tag="Exemple 2 · Blocs multi-mots (K = 4 mots)"
          title="Illustrer la localité spatiale et les évictions sur 4 blocs de 4 mots"
          prompt={
            <p>
              Soit un cache à correspondance directe de <strong>4 blocs de 4 mots</strong> (
              <MathFormula tex="N_{\text{blocs}} = 4,\; K = 4" />), initialement vide. Simulez la séquence d’adresses
              mots <code className="font-mono font-bold">0, 1, 2, 3, 16, 17, 0</code> et calculez le taux de succès.
            </p>
          }
        >
          <SheetTable
            headers={['Adresse', 'Bloc = ⌊Adr/4⌋', 'Index (mod 4)', 'Tag (÷ 4)', 'Résultat', 'Contenu de la ligne']}
            monoCols={[0, 1, 2, 3, 4]}
            rows={[
              ['0', '0', '0', '0', 'MISS', 'Ligne 0 ← Bloc 0 : mots [0, 1, 2, 3]'],
              ['1', '0', '0', '0', 'HIT', 'Déjà présent grâce au chargement du bloc entier'],
              ['2', '0', '0', '0', 'HIT', 'Localité spatiale : succès immédiat'],
              ['3', '0', '0', '0', 'HIT', 'Localité spatiale : succès immédiat'],
              ['16', '4', '0', '1', 'CONFLIT', 'Ligne 0 ← Bloc 4 [16, 17, 18, 19] (écrase le Bloc 0)'],
              ['17', '4', '0', '1', 'HIT', 'Déjà présent dans le Bloc 4 chargé juste avant'],
              ['0', '0', '0', '0', 'CONFLIT', 'Le Bloc 0 ayant été évincé par 16, nouveau défaut'],
            ]}
          />
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
            Bilan : 4 Hits sur 7 accès (57,1 %). Cet exemple illustre parfaitement le compromis entre le gain de localité
            spatiale (3 Hits gratuits sur 1, 2, 3) et l’éviction provoquée par le retour sur l’Index 0.
          </p>
        </WorkedExample>
      </div>

      <MiniExercise
        title="Cache multi-mots : calculer Bloc, Index, Tag et repérer un conflit"
        onOpenCalc={onOpenCalc}
        prompt={
          <p>
            Dans un cache à correspondance directe composé de <strong>4 blocs de 2 mots</strong> (
            <MathFormula tex="N_{\text{blocs}} = 4,\; K = 2" />), initialement vide, on accède successivement aux
            adresses mots <strong>10, 11, 26, 10</strong>. Déterminez Bloc, Index, Tag et le résultat (Hit / Miss /
            Conflit) pour chacun des 4 accès.
          </p>
        }
        solution={
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Adresse 10 :</strong> Bloc = ⌊10/2⌋ = 5, Index = 5 mod 4 = <strong>1</strong>, Tag = ⌊5/4⌋ ={' '}
              <strong>1</strong> → <strong>MISS</strong> (la ligne 1 charge le bloc des mots <code>[10, 11]</code>).
            </li>
            <li>
              <strong>Adresse 11 :</strong> Bloc = ⌊11/2⌋ = 5, Index = <strong>1</strong>, Tag = <strong>1</strong> →{' '}
              <strong>HIT</strong> (localité spatiale : déjà présent en ligne 1).
            </li>
            <li>
              <strong>Adresse 26 :</strong> Bloc = ⌊26/2⌋ = 13, Index = 13 mod 4 = <strong>1</strong>, Tag = ⌊13/4⌋ ={' '}
              <strong>3</strong> → <strong>CONFLIT (MISS)</strong> (la ligne 1 est écrasée par <code>[26, 27]</code>).
            </li>
            <li>
              <strong>Adresse 10 :</strong> Bloc = 5, Index = <strong>1</strong>, Tag = <strong>1</strong> →{' '}
              <strong>CONFLIT (MISS)</strong> (le Tag présent en ligne 1 est 3 ≠ 1). Bilan : 1 Hit sur 4 accès (25 %).
            </li>
          </ul>
        }
      />
    </section>
  </div>
);
