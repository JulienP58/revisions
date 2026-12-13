import React from 'react';
import { Cloze } from '../Cloze';
import {
  Callout,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from './SheetPrimitives';

export const SheetM5: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
    {/* 01 - Les 5 blocs */}
    <SectionHeading
      id="m5-blocs"
      num="01"
      title="Le trajet complet d’un cycle — Processeur Hamilton PC-8"
      subtitle="Savoir expliquer en 5 phrases le parcours exact d'une instruction du PC jusqu'au front CLOCK."
    />

    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {[
        { n: '1', name: 'PC + RAM', desc: 'PC fournit l’adresse courante à la RAM. L’instruction qui sort est découpée en champs : op (3b), ri (registre) et Imm5.' },
        { n: '2', name: 'Controller', desc: 'Décode l’opcode (op) via un décodeur et active les signaux de contrôle : enableWrite, IncOrDec, isJmp, isIsz, isStp (+ isClr).' },
        { n: '3', name: 'RegFile', desc: 'Lit le registre $ri via un MUX vers l’ALU. En écriture, active 1 seul registre cible via Décodeur + enableWrite.' },
        { n: '4', name: 'ALU', desc: 'Calcule la nouvelle valeur (+1 ou -1) et génère le drapeau eq0 (vaut 1 si la valeur du registre vaut 0).' },
        { n: '5', name: 'nextAddrLogic', desc: 'Prépare l’adresse suivante : PC+1, PC+2 (si isIsz & eq0), Imm5 (si isJmp) ou PC figé (si isStp). Validé au top CLOCK !' },
      ].map((b) => (
        <div
          key={b.n}
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-1.5"
        >
          <span className="font-mono text-[11px] font-bold text-violet-600 dark:text-violet-400">
            Étape {b.n}
          </span>
          <p className="font-mono text-sm font-extrabold text-slate-900 dark:text-white">{b.name}</p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            <Cloze active={cloze}>{b.desc}</Cloze>
          </p>
        </div>
      ))}
    </div>

    <Callout type="exam" title="Les 3 réflexes d’examen qui valent des points garantis">
      <p>• <strong>Décodeur = écriture :</strong> <Cloze active={cloze}>1 numéro en entrée active 1 seul fil de sortie (`en`) parmi N registres</Cloze>.</p>
      <p>• <strong>MUX (Multiplexeur) = choix / lecture :</strong> <Cloze active={cloze}>N entrées de données, 1 seule passe vers la sortie selon le sélecteur</Cloze>.</p>
      <p>• <strong><code className="font-mono">CLOCK</code> vs <code className="font-mono">en</code> :</strong> <Cloze active={cloze}>CLOCK = QUAND (synchronisation globale), en = QUI (autorisation d’écriture sur tel registre)</Cloze>.</p>
    </Callout>

    {/* 02 - Table des signaux PC-8 */}
    <SectionHeading
      id="m5-table"
      num="02"
      title="Table complète des signaux de contrôle (Hamilton PC-8)"
      subtitle="Indispensable pour remplir un tableau de contrôle ou modifier le Controller sans hésiter."
    />

    <SheetTable
      headers={['Instruction', 'op', 'enableWrite', 'IncOrDec', 'isJmp', 'isIsz', 'isStp', 'isClr', 'Prochain PC']}
      monoCols={[0, 1, 2, 3, 4, 5, 6, 7, 8]}
      rows={[
        ['inc $ri', '000', '1', '0 (+1)', '0', '0', '0', '0', 'PC + 1'],
        ['dec $ri', '001', '1', '1 (-1)', '0', '0', '0', '0', 'PC + 1'],
        ['isz $ri', '010', '0', 'X', '0', '1', '0', '0', 'PC+2 si eq0=1, sinon PC+1'],
        ['jmp Imm5', '011', '0', 'X', '1', '0', '0', '0', 'Imm5'],
        ['stp', '100', '0', 'X', '0', '0', '1', '0', 'PC (figé)'],
        ['clr $ri (ajout)', '101', '1', 'X', '0', '0', '0', '1', 'PC + 1'],
      ]}
    />

    {/* 03 - Méthode universelle ajout d'instruction */}
    <SectionHeading
      id="m5-ajout"
      num="03"
      title="Méthode universelle : ajouter une nouvelle instruction (Exemples complets)"
    />

    <div className="space-y-4">
      <WorkedExample
        tag="Exemple rédigé 1 · Hamilton PC-8"
        title="Ajouter clr i (opcode 101, met $ri à 0) en 5 étapes"
        prompt={
          <p>
            On souhaite enrichir le jeu d’instructions du processeur <strong>Hamilton PC-8</strong> avec l’instruction <code className="font-mono font-bold">clr $ri</code> (opcode <code className="font-mono">101</code>) qui remet à zéro le registre <code className="font-mono">$ri</code> et passe à l’instruction suivante. Détailler le codage binaire, les blocs inchangés et les modifications matérielles exactes.
          </p>
        }
      >
        <ol className="list-decimal list-inside space-y-2">
          <li>
            <strong>Format binaire :</strong> format R sur 8 bits : <code className="font-mono font-bold">op = 101 | ri (3 bits) | 00</code>.
          </li>
          <li>
            <strong>Blocs qui restent 100 % INCHANGÉS :</strong>{' '}
            <Cloze active={cloze}><strong>`RAM`, `RegFile` et `nextAddrLogic`</strong></Cloze> (la RAM lit déjà l’instruction, RegFile sait déjà écrire dans `$ri` si `enableWrite=1`, et le PC avance simplement à `PC + 1`).
          </li>
          <li>
            <strong>Modifier `Controller` :</strong>
            <ul className="ml-5 mt-1 list-disc space-y-0.5 text-xs">
              <li>Sortir un nouveau fil <code className="font-mono font-bold">isClr</code> branché sur la <strong>sortie 5</strong> (`101`) du décodeur d’opcode.</li>
              <li>Ajouter <code className="font-mono font-bold">isClr</code> en entrée de la porte <code className="font-mono">OR</code> qui fabrique <code className="font-mono">enableWrite</code> (car `clr` écrit dans `$ri` au même titre que `inc` et `dec` !).</li>
            </ul>
          </li>
          <li>
            <strong>Modifier `ALU` :</strong> ajouter une entrée de commande <code className="font-mono">isClr</code> et un{' '}
            <Cloze active={cloze}><strong>MUX 2-vers-1</strong></Cloze> en sortie : entrée <code className="font-mono">0</code> = résultat normal (`+1`/`-1`), entrée <code className="font-mono">1</code> = constante <code className="font-mono">00</code>.
          </li>
          <li>
            <strong>Relier dans le circuit principal (`main`) :</strong> tirer 1 seul fil <code className="font-mono">isClr</code> depuis la sortie du `Controller` vers l’entrée de l’`ALU`.
          </li>
        </ol>
      </WorkedExample>

      <WorkedExample
        tag="Exemple rédigé 2 · TD 6 RISC-V mono-cycle"
        title="Ajouter jal rd, Imm20 sur un processeur RISC-V"
        prompt={
          <p>
            Un processeur RISC-V mono-cycle sait déjà exécuter <code className="font-mono">add, lw, sw, beq</code>. Quelles modifications matérielles minimales faut-il apporter au chemin de données et à l’unité de contrôle pour supporter <code className="font-mono font-bold">jal rd, Imm20</code> ?
          </p>
        }
      >
        <p>
          <strong>Ce que fait `jal rd, Imm20` en un seul cycle (2 actions simultanées) :</strong>
        </p>
        <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm">
          <li>Action 1 (sauvegarde du retour) : <Cloze active={cloze}><code className="font-mono font-bold">rd ← PC + 4</code></Cloze> (nécessite <code className="font-mono">RegWr = 1</code>).</li>
          <li>Action 2 (saut relatif) : <Cloze active={cloze}><code className="font-mono font-bold">PC ← PC + SignExt(Imm20 &lt;&lt; 1)</code></Cloze>.</li>
        </ul>
        <p className="font-bold text-slate-900 dark:text-white pt-1">Modifications matérielles exactes à citer sur la copie :</p>
        <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm">
          <li><strong>Unité de contrôle :</strong> ajouter un signal de contrôle <code className="font-mono font-bold">Jump</code> (vaut `1` pour `jal`) et passer <code className="font-mono">RegWr = 1</code>.</li>
          <li><strong>Bloc IFU (calcul du prochain PC) :</strong> ajouter un <strong>MUX</strong> commandé par <code className="font-mono">Jump</code> pour sélectionner l’adresse cible <code className="font-mono">PC + SignExt(Imm20 &lt;&lt; 1)</code>.</li>
          <li><strong>Chemin Write-Back :</strong> étendre le <strong>MUX `MemtoReg` de 2 à 3 entrées</strong> (`00`: résultat ALU, `01`: sortie mémoire, `10`: <code className="font-mono font-bold">PC + 4</code>) afin d’acheminer `PC + 4` vers le banc de registres !</li>
        </ol>
      </WorkedExample>
    </div>

    {/* Table récap signaux RISC-V */}
    <SectionHeading
      id="m5-riscv-ctrl"
      num="04"
      title="Récapitulatif des signaux de contrôle RISC-V mono-cycle"
    />

    <SheetTable
      headers={['Instruction', 'RegWr (écrit rd)', 'ALUSrc (imm ?)', 'MemRd', 'MemWr', 'MemtoReg', 'Branch / Jump']}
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
      title="Ajouter une nouvelle instruction double $ri (multiplie $ri par 2) sur Hamilton PC-8"
      prompt={
        <p>
          On veut ajouter l’instruction <code className="font-mono font-bold">dbl $ri</code> (opcode <code className="font-mono">110</code>) qui remplace <code className="font-mono">$ri</code> par <code className="font-mono">2 × $ri</code> (décalage de 1 bit à gauche). Quels blocs modifier et comment ?
        </p>
      }
      solution={
        <>
          <p>1. <strong>Blocs inchangés :</strong> <code className="font-mono">RAM</code>, <code className="font-mono">RegFile</code> et <code className="font-mono">nextAddrLogic</code> (PC avance de +1).</p>
          <p>2. <strong>Controller :</strong> sortir <code className="font-mono">isDbl</code> depuis la sortie 6 (`110`) du décodeur et l’ajouter au <code className="font-mono">OR</code> de <code className="font-mono">enableWrite</code>.</p>
          <p>3. <strong>ALU :</strong> ajouter un câblage de décalage à gauche de 1 bit (bit 0 = 0, bit k = entrée k-1) et une entrée supplémentaire sur le MUX de sortie commandée par <code className="font-mono">isDbl</code>.</p>
          <p>4. <strong>Main :</strong> relier le fil <code className="font-mono">isDbl</code> du `Controller` vers l’`ALU`.</p>
        </>
      }
    />
  </div>
);
