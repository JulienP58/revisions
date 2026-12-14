import React from 'react';
import { Cloze } from '../Cloze';
import {
  Callout,
  CourseBlock,
  KeyPointsList,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from './SheetPrimitives';

export const SheetM5: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-10 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
    {/* 01 - Les 5 blocs */}
    <section className="space-y-5">
      <SectionHeading
        id="m5-blocs"
        num="01"
        title="Le trajet complet d’une instruction dans un processeur mono-cycle (Hamilton PC-8)"
        subtitle="Comprendre le rôle exact des 5 blocs matériels et la façon dont un signal d’horloge coordonne l’ensemble du chemin de données."
      />

      <CourseBlock title="Comment un processeur exécute-t-il une instruction en un seul cycle ?">
        <p>
          Dans un processeur <strong>mono-cycle</strong> (comme le processeur pédagogique <strong>Hamilton PC-8</strong>{' '}
          étudié en TP ou le processeur RISC-V mono-cycle du TD 6), chaque instruction parcourt l’intégralité du chemin
          de données au cours d’une <strong>unique période d’horloge</strong>. Entre deux fronts montants de l’horloge{' '}
          <code className="font-mono">CLOCK</code>, tous les circuits combinatoires (décodeur, multiplexeurs, ALU, logique
          de calcul d’adresse) stabilisent leurs sorties ; puis, à l’instant précis du front montant suivant, les éléments
          séquentiels (le compteur ordinal <code className="font-mono">PC</code> et le registre cible autorisé dans le
          banc de registres) mémorisent simultanément leur nouvelle valeur.
        </p>
        <p>
          Pour comprendre ou modifier n’importe quelle architecture, il faut savoir suivre le parcours d’une instruction
          à travers ses <strong>cinq blocs fonctionnels</strong> successifs.
        </p>
      </CourseBlock>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {[
          {
            n: '1',
            name: 'PC + RAM',
            desc: 'Le registre PC fournit l’adresse courante à la mémoire RAM. L’instruction de 8 bits qui en sort est aussitôt découpée en champs : le code opération op (3 bits), le numéro de registre ri et la valeur immédiate Imm5.',
          },
          {
            n: '2',
            name: 'Controller',
            desc: 'L’unité de contrôle lit le champ op via un décodeur et active les signaux de commande appropriés : enableWrite, IncOrDec, isJmp, isIsz, isStp (et isClr lors de son ajout).',
          },
          {
            n: '3',
            name: 'RegFile',
            desc: 'Le banc de registres lit le registre $ri grâce à un multiplexeur vers l’ALU. Lors d’une écriture, un décodeur combiné au signal enableWrite n’autorise qu’un seul registre cible à se mettre à jour.',
          },
          {
            n: '4',
            name: 'ALU',
            desc: 'L’unité arithmétique et logique calcule la nouvelle valeur (+1 ou −1 selon IncOrDec) et produit le drapeau eq0, qui vaut 1 lorsque la valeur actuelle du registre est égale à zéro.',
          },
          {
            n: '5',
            name: 'nextAddrLogic',
            desc: 'Ce bloc prépare l’adresse suivante du PC : PC + 1 par défaut, PC + 2 si isIsz et eq0 valent 1, Imm5 si isJmp vaut 1, ou PC inchangé si isStp vaut 1. La mise à jour est validée au front CLOCK.',
          },
        ].map((b) => (
          <div
            key={b.n}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60 p-4 space-y-1.5"
          >
            <span className="font-mono text-[11px] font-bold text-violet-600 dark:text-violet-400">
              Étape {b.n}
            </span>
            <p className="font-mono text-sm font-extrabold text-zinc-950 dark:text-white">{b.name}</p>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              <Cloze active={cloze}>{b.desc}</Cloze>
            </p>
          </div>
        ))}
      </div>

      <Callout type="exam" title="Les 3 réflexes d’architecture qui rapportent des points à coup sûr">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>Décodeur = sélection en écriture :</strong>{' '}
            <Cloze active={cloze}>
              à partir d’un numéro sur k bits en entrée, il active un seul fil de sortie (<code>en</code>) parmi{' '}
              <code>2^k</code> registres cibles.
            </Cloze>
          </li>
          <li>
            <strong>Multiplexeur (MUX) = choix ou lecture :</strong>{' '}
            <Cloze active={cloze}>
              il reçoit plusieurs bus de données en entrée et laisse passer un seul bus vers sa sortie selon la valeur
              du sélecteur.
            </Cloze>
          </li>
          <li>
            <strong>Distinguer <code className="font-mono">CLOCK</code> et <code className="font-mono">en</code> (enable) :</strong>{' '}
            <Cloze active={cloze}>
              <code>CLOCK</code> décide <strong>QUAND</strong> l’état du processeur bascule (synchronisation globale),
              tandis que <code>en</code> décide <strong>QUI</strong> a le droit d’écrire sa nouvelle valeur à cet
              instant.
            </Cloze>
          </li>
        </ul>
      </Callout>
    </section>

    {/* 02 - Table des signaux PC-8 */}
    <section className="space-y-5">
      <SectionHeading
        id="m5-table"
        num="02"
        title="Table complète des signaux de contrôle (Hamilton PC-8)"
        subtitle="Chaque instruction est entièrement définie par la combinaison de bits générée par le Controller (X signifie « indifférent / don’t care »)."
      />

      <CourseBlock title="Lire et vérifier une table de vérité du Controller">
        <p>
          Lorsque vous remplissez une table de contrôle en examen, commencez toujours par vous poser deux questions
          simples pour chaque instruction : <em>écrit-elle dans un registre ?</em> (ce qui fixe{' '}
          <code className="font-mono">enableWrite</code> à 1 ou 0) et <em>comment évolue le PC ?</em> (ce qui fixe{' '}
          <code className="font-mono">isJmp</code>, <code className="font-mono">isIsz</code> et{' '}
          <code className="font-mono">isStp</code>). Dès qu’une instruction n’utilise pas le résultat d’un multiplexeur
          ou d’un opérateur, le signal correspondant peut prendre la valeur indifférente <code className="font-mono">X</code>.
        </p>
      </CourseBlock>

      <SheetTable
        headers={['Instruction', 'op', 'enableWrite', 'IncOrDec', 'isJmp', 'isIsz', 'isStp', 'isClr', 'Prochain PC']}
        monoCols={[0, 1, 2, 3, 4, 5, 6, 7, 8]}
        rows={[
          ['inc $ri', '000', '1', '0 (+1)', '0', '0', '0', '0', 'PC + 1'],
          ['dec $ri', '001', '1', '1 (-1)', '0', '0', '0', '0', 'PC + 1'],
          ['isz $ri', '010', '0', 'X', '0', '1', '0', '0', 'PC + 2 si eq0 = 1, sinon PC + 1'],
          ['jmp Imm5', '011', '0', 'X', '1', '0', '0', '0', 'Imm5'],
          ['stp', '100', '0', 'X', '0', '0', '1', '0', 'PC (figé)'],
          ['clr $ri (ajout)', '101', '1', 'X', '0', '0', '0', '1', 'PC + 1'],
        ]}
      />
    </section>

    {/* 03 - Méthode universelle ajout d'instruction */}
    <section className="space-y-5">
      <SectionHeading
        id="m5-ajout"
        num="03"
        title="Méthode universelle pour ajouter une nouvelle instruction au processeur"
        subtitle="Une démarche rigoureuse en 5 points applicable aussi bien sur Hamilton PC-8 que sur RISC-V mono-cycle."
      />

      <KeyPointsList
        title="La méthode systématique à suivre face à toute nouvelle instruction"
        ordered
        items={[
          {
            lead: 'Préciser le format binaire',
            text: 'Identifiez les bits de l’opcode, des registres source/destination et de l’immédiat éventuel.',
          },
          {
            lead: 'Lister les blocs qui restent inchangés',
            text: 'Mentionner explicitement ce qui fonctionne déjà (par exemple la RAM ou le RegFile) montre que vous maîtrisez parfaitement le rôle de chaque composant.',
          },
          {
            lead: 'Adapter l’unité de contrôle (Controller)',
            text: 'Ajoutez le ou les nouveaux signaux de commande issus du décodage de l’opcode et mettez à jour les portes logiques existantes (notamment enableWrite ou RegWr).',
          },
          {
            lead: 'Enrichir le chemin de données (ALU, IFU, Write-Back)',
            text: 'Ajoutez uniquement les nouveaux calculs et les multiplexeurs nécessaires pour aiguiller la nouvelle donnée au bon endroit.',
          },
          {
            lead: 'Connecter les nouveaux fils dans le circuit principal',
            text: 'Reliez chaque nouveau signal de commande du Controller au bloc concerné dans le schéma global.',
          },
        ]}
      />

      <div className="space-y-4">
        <WorkedExample
          tag="Exemple rédigé 1 · Hamilton PC-8"
          title="Ajouter l’instruction clr $ri (opcode 101, remise à zéro) en 5 étapes"
          prompt={
            <p>
              On souhaite enrichir le jeu d’instructions du processeur <strong>Hamilton PC-8</strong> avec l’instruction{' '}
              <code className="font-mono font-bold">clr $ri</code> (opcode <code className="font-mono">101</code>), qui
              met le registre <code className="font-mono">$ri</code> à zéro puis passe à l’instruction suivante.
              Détaillez le codage binaire, les blocs inchangés et les modifications matérielles exactes.
            </p>
          }
        >
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong>Format binaire :</strong> format registre sur 8 bits :{' '}
              <code className="font-mono font-bold">op = 101 | ri (3 bits) | 00</code>.
            </li>
            <li>
              <strong>Blocs strictement inchangés :</strong>{' '}
              <Cloze active={cloze}>
                <strong>
                  <code className="font-mono">RAM</code>, <code className="font-mono">RegFile</code> et{' '}
                  <code className="font-mono">nextAddrLogic</code>
                </strong>
              </Cloze>{' '}
              (la RAM lit déjà l’instruction, le banc de registres sait déjà écrire dans{' '}
              <code className="font-mono">$ri</code> dès que <code className="font-mono">enableWrite = 1</code>, et le
              compteur ordinal avance normalement à <code className="font-mono">PC + 1</code>).
            </li>
            <li>
              <strong>Modifications dans <code className="font-mono">Controller</code> :</strong> sortez un nouveau fil{' '}
              <code className="font-mono font-bold">isClr</code> branché sur la sortie 5 (<code className="font-mono">101</code>)
              du décodeur d’opcode, puis ajoutez <code className="font-mono font-bold">isClr</code> en entrée de la porte{' '}
              <code className="font-mono">OR</code> qui fabrique <code className="font-mono">enableWrite</code> (puisque{' '}
              <code className="font-mono">clr</code> écrit dans un registre tout comme{' '}
              <code className="font-mono">inc</code> et <code className="font-mono">dec</code>).
            </li>
            <li>
              <strong>Modifications dans <code className="font-mono">ALU</code> :</strong> ajoutez une entrée de commande{' '}
              <code className="font-mono">isClr</code> ainsi qu’un{' '}
              <Cloze active={cloze}>
                <strong>multiplexeur 2-vers-1</strong>
              </Cloze>{' '}
              en sortie : l’entrée <code className="font-mono">0</code> reçoit le résultat normal (
              <code className="font-mono">+1</code> ou <code className="font-mono">-1</code>), tandis que l’entrée{' '}
              <code className="font-mono">1</code> reçoit la constante nulle <code className="font-mono">00</code>.
            </li>
            <li>
              <strong>Câblage dans le circuit principal (<code className="font-mono">main</code>) :</strong> tirez un
              seul fil reliant la sortie <code className="font-mono">isClr</code> du{' '}
              <code className="font-mono">Controller</code> vers la nouvelle entrée de l’<code className="font-mono">ALU</code>.
            </li>
          </ol>
        </WorkedExample>

        <WorkedExample
          tag="Exemple rédigé 2 · TD 6 RISC-V mono-cycle"
          title="Ajouter l’instruction jal rd, Imm20 sur un processeur RISC-V"
          prompt={
            <p>
              Un processeur RISC-V mono-cycle sait déjà exécuter{' '}
              <code className="font-mono">add, addi, lw, sw, beq</code>. Quelles modifications matérielles minimales
              faut-il apporter au chemin de données et à l’unité de contrôle pour exécuter{' '}
              <code className="font-mono font-bold">jal rd, Imm20</code> ?
            </p>
          }
        >
          <p>
            L’instruction <code className="font-mono">jal rd, Imm20</code> (<em>Jump And Link</em>) réalise{' '}
            <strong>deux actions simultanées</strong> au cours du même cycle :
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
            <li>
              Sauvegarde de l’adresse de retour dans le registre destination :{' '}
              <Cloze active={cloze}>
                <code className="font-mono font-bold">rd ← PC + 4</code>
              </Cloze>{' '}
              (ce qui impose <code className="font-mono">RegWr = 1</code>).
            </li>
            <li>
              Saut inconditionnel relatif au PC :{' '}
              <Cloze active={cloze}>
                <code className="font-mono font-bold">PC ← PC + SignExt(Imm20 &lt;&lt; 1)</code>
              </Cloze>
              .
            </li>
          </ul>
          <p className="font-bold text-zinc-900 dark:text-white pt-1">
            Trois modifications matérielles suffisent :
          </p>
          <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm">
            <li>
              <strong>Unité de contrôle :</strong> ajouter un signal de contrôle{' '}
              <code className="font-mono font-bold">Jump</code> (mis à <code className="font-mono">1</code> pour{' '}
              <code className="font-mono">jal</code>), activer <code className="font-mono">RegWr = 1</code> et étendre
              le sélecteur <code className="font-mono">MemtoReg</code> sur 2 bits.
            </li>
            <li>
              <strong>Bloc de calcul du prochain PC (IFU) :</strong> insérer un multiplexeur commandé par{' '}
              <code className="font-mono">Jump</code> pour sélectionner l’adresse cible{' '}
              <code className="font-mono">PC + SignExt(Imm20 &lt;&lt; 1)</code> à la place de{' '}
              <code className="font-mono">PC + 4</code> (ou de la cible de branchement).
            </li>
            <li>
              <strong>Chemin Write-Back :</strong> étendre le multiplexeur <code className="font-mono">MemtoReg</code>{' '}
              de 2 à <strong>3 entrées</strong> (<code className="font-mono">00</code> : résultat ALU,{' '}
              <code className="font-mono">01</code> : donnée issue de la mémoire,{' '}
              <code className="font-mono">10</code> : valeur <code className="font-mono font-bold">PC + 4</code>) afin
              d’acheminer <code className="font-mono">PC + 4</code> vers l’entrée d’écriture du banc de registres.
            </li>
          </ol>
        </WorkedExample>
      </div>
    </section>

    {/* Table récap signaux RISC-V */}
    <section className="space-y-5">
      <SectionHeading
        id="m5-riscv-ctrl"
        num="04"
        title="Tableau récapitulatif des signaux de contrôle RISC-V mono-cycle"
        subtitle="À maîtriser pour remplir un tableau de contrôle ou diagnostiquer une panne de fil dans un processeur RISC-V."
      />

      <SheetTable
        headers={['Instruction', 'RegWr (écrit rd)', 'ALUSrc (immédiat ?)', 'MemRd', 'MemWr', 'MemtoReg', 'Branch / Jump']}
        monoCols={[0, 1, 2, 3, 4, 5, 6]}
        rows={[
          ['add rd, rs1, rs2', '1', '0 (rs2)', '0', '0', '00 (ALU)', '0 / 0'],
          ['addi rd, rs1, imm', '1', '1 (imm)', '0', '0', '00 (ALU)', '0 / 0'],
          ['lw rd, off(rs1)', '1', '1 (imm)', '1', '0', '01 (Mem)', '0 / 0'],
          ['sw rs2, off(rs1)', '0', '1 (imm)', '0', '1', 'X', '0 / 0'],
          ['beq rs1, rs2, lbl', '0', '0 (rs2)', '0', '0', 'X', '1 / 0'],
          ['jal rd, Imm20', '1', 'X', '0', '0', '10 (PC+4)', '0 / 1'],
        ]}
      />

      <MiniExercise
        title="Ajouter l’instruction dbl $ri (multiplie $ri par 2) sur Hamilton PC-8"
        prompt={
          <p>
            On souhaite ajouter l’instruction <code className="font-mono font-bold">dbl $ri</code> (opcode{' '}
            <code className="font-mono">110</code>) qui remplace le contenu de <code className="font-mono">$ri</code> par{' '}
            <code className="font-mono">2 × $ri</code> (réalisé matériellement par un décalage de 1 bit vers la gauche).
            Indiquez quels blocs restent inchangés et quelles modifications exactes il faut effectuer.
          </p>
        }
        solution={
          <ol className="list-decimal pl-5 space-y-1.5">
            <li>
              <strong>Blocs inchangés :</strong> <code className="font-mono">RAM</code>,{' '}
              <code className="font-mono">RegFile</code> et <code className="font-mono">nextAddrLogic</code> (le PC
              passe simplement à <code className="font-mono">PC + 1</code>).
            </li>
            <li>
              <strong>Controller :</strong> sortir un nouveau fil <code className="font-mono">isDbl</code> depuis la
              sortie 6 (<code className="font-mono">110</code>) du décodeur d’opcode et le brancher sur une entrée
              supplémentaire de la porte <code className="font-mono">OR</code> qui commande{' '}
              <code className="font-mono">enableWrite</code>.
            </li>
            <li>
              <strong>ALU :</strong> ajouter un câblage matériel de décalage à gauche d’un bit (le bit de poids faible
              reçoit la constante 0, et chaque bit k reçoit l’ancien bit k − 1) et raccorder ce résultat à une nouvelle
              entrée du multiplexeur de sortie commandée par <code className="font-mono">isDbl</code>.
            </li>
            <li>
              <strong>Circuit principal (<code className="font-mono">main</code>) :</strong> tirer le fil{' '}
              <code className="font-mono">isDbl</code> entre le <code className="font-mono">Controller</code> et
              l’<code className="font-mono">ALU</code>.
            </li>
          </ol>
        }
      />
    </section>
  </div>
);
