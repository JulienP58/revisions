import React from 'react';
import { MathFormula } from '../MathText';
import { Cloze } from '../Cloze';
import {
  Callout,
  FormulaCard,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from './SheetPrimitives';

export const SheetM7: React.FC<{ cloze: boolean; onOpenCalc?: () => void }> = ({
  cloze,
  onOpenCalc,
}) => (
  <div className="space-y-8 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
    {/* 01 - Pipeline 5 étages */}
    <SectionHeading
      id="m7-pipeline"
      num="01"
      title="Le Pipeline à 5 étages (IF → ID → EX → MEM → WB)"
      subtitle="Principe de la chaîne de montage : 5 instructions avancent en parallèle, 1 instruction finit par cycle en régime permanent."
    />

    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-5">
      {[
        { st: '1. IF', name: 'Instruction Fetch', desc: 'Lit l’instruction à RAM[PC] et calcule PC + 4.' },
        { st: '2. ID', name: 'Decode', desc: 'Décode l’instruction et lit rs1, rs2 dans le RegFile (2e demi-période).' },
        { st: '3. EX', name: 'Execute', desc: 'Calcul ALU (add, sub…) ou calcul d’adresse mémoire (base + offset).' },
        { st: '4. MEM', name: 'Memory Access', desc: 'Accès mémoire de données uniquement pour lw (lecture) et sw (écriture).' },
        { st: '5. WB', name: 'Write Back', desc: 'Écrit le résultat final dans rd (1re demi-période).' },
      ].map((s) => (
        <div
          key={s.st}
          className="rounded-2xl border border-teal-500/25 bg-teal-50/40 dark:bg-teal-950/20 p-3.5 space-y-1"
        >
          <p className="font-mono text-sm font-extrabold text-teal-700 dark:text-teal-400">{s.st}</p>
          <p className="text-[11px] font-bold text-slate-500">{s.name}</p>
          <p className="text-xs"><Cloze active={cloze}>{s.desc}</Cloze></p>
        </div>
      ))}
    </div>

    <p className="text-xs text-slate-500">
      <em>Registres tampons entre étages :</em> <code className="font-mono">IF/ID</code>, <code className="font-mono">ID/EX</code>, <code className="font-mono">EX/MEM</code>, <code className="font-mono">MEM/WB</code>. Sans aléa, <MathFormula tex="N" /> instructions prennent <MathFormula tex="N + 4" /> cycles (au lieu de <MathFormula tex="5N" />).
    </p>

    {/* 02 - Aléas & Chronogrammes */}
    <SectionHeading
      id="m7-aleas"
      num="02"
      title="Aléas de données (RAW), Forwarding, Load-Use & Aléas de contrôle"
      subtitle="Savoir compter instantanément le nombre exact de bulles (nop) dans tous les scénarios d'examen."
    />

    <SheetTable
      headers={['Situation (I1 écrit reg → I2 lit reg)', 'SANS Forwarding', 'AVEC Forwarding (EX→EX, MEM→EX)', 'Pourquoi ?']}
      monoCols={[1, 2]}
      rows={[
        ['ALU → ALU (distance 1 : juste après)', <Cloze key="h1" active={cloze}>2 nop</Cloze>, <Cloze key="h2" active={cloze}>0 nop</Cloze>, 'Sans fwd : WB au cycle 5, ID au cycle 3 (+2). Avec fwd : EX→EX !'],
        ['ALU → ALU (distance 2 : 1 inst entre)', <Cloze key="h3" active={cloze}>1 nop</Cloze>, <Cloze key="h4" active={cloze}>0 nop</Cloze>, 'Sans fwd : WB au C5, ID au C4 (+1). Avec fwd : MEM→EX !'],
        ['ALU → ALU (distance 3 : 2 inst entre)', '0 nop', '0 nop', 'WB écrit en 1re demi-période du C5, ID lit en 2e demi-période du C5 !'],
        ['lw → ALU (distance 1 : Load-Use !)', <Cloze key="h5" active={cloze}>2 nop</Cloze>, <Cloze key="h6" active={cloze}>1 bulle OBLIGATOIRE !</Cloze>, 'La donnée de lw n’est prête qu’à la FIN de MEM, trop tard pour EX de I2 !'],
        ['Branchement pris (beq / bne)', 'Flush (annulation)', 'Flush (annulation)', 'Les instructions chargées par anticipation après le saut sont annulées.'],
      ]}
    />

    <div className="space-y-4">
      <WorkedExample
        tag="Chronogramme 1 · Piège Load-Use"
        title="Pourquoi lw suivi de add impose 1 bulle MÊME avec forwarding"
        prompt={
          <p>
            Tracer l’exécution sur un pipeline 5 étages <strong>avec forwarding activé</strong> de la séquence <code className="font-mono">I1: lw x2, 0(x1)</code> suivie de <code className="font-mono">I2: add x4, x2, x5</code>. Combien de bulles (<code className="font-mono">nop</code>) sont nécessaires et comment les éviter à la compilation ?
          </p>
        }
      >
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 font-mono text-xs">
          <table className="w-full text-center">
            <thead>
              <tr className="text-slate-400">
                <th className="text-left p-1.5">Instruction (Forwarding ON)</th>
                <th>C1</th><th>C2</th><th>C3</th><th>C4</th><th>C5</th><th>C6</th><th>C7</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="text-left p-1.5 font-bold">I1: lw x2, 0(x1)</td>
                <td>IF</td><td>ID</td><td>EX</td>
                <td className="rounded bg-violet-500/20 text-violet-700 dark:text-violet-300 font-bold">MEM ★</td>
                <td>WB</td><td></td><td></td>
              </tr>
              <tr>
                <td className="text-left p-1.5 font-bold">I2: add x4, x2, x5</td>
                <td></td><td>IF</td><td>ID</td>
                <td className="rounded bg-rose-500/20 text-rose-600 dark:text-rose-400 font-bold">nop</td>
                <td className="rounded bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold">EX ⚡</td>
                <td>MEM</td><td>WB</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs">
          ★ <code className="font-mono">x2</code> sort de la mémoire à la fin du cycle 4 (MEM) → il ne peut être court-circuité vers EX de I2 qu’au <strong>cycle 5</strong> ⇒ 1 cycle de bulle au C4 !
          <br />
          <strong>Astuce d’optimisation d’examen :</strong> pour supprimer cette bulle sans changer le résultat, le compilateur glisse une <strong>instruction indépendante</strong> entre le <code className="font-mono">lw</code> et le <code className="font-mono">add</code> !
        </p>
      </WorkedExample>

      <WorkedExample
        tag="Chronogramme 2 · TD 7 Ex 7.2"
        title="sub / and / or / add / slt — Sans vs Avec Forwarding"
        prompt={
          <p>
            Identifier tous les aléas de données (RAW) dans la séquence RISC-V ci-dessous, puis indiquer le nombre total de <code className="font-mono">nop</code> (et de cycles) nécessaires <strong>sans forwarding</strong> puis <strong>avec forwarding</strong>.
          </p>
        }
      >
        <pre className="rounded-xl bg-slate-950 p-3 font-mono text-xs text-slate-100">{`I1: sub x2, x1, x3   # écrit x2
I2: and x4, x2, x5   # lit x2 (dist 1 -> ALÉA)  & écrit x4
I3: or  x8, x2, x6   # lit x2 (dist 2 -> ALÉA)
I4: add x9, x4, x2   # lit x4 (dist 2 -> ALÉA)  & lit x2 (dist 3 -> OK !)
I5: slt x1, x6, x7   # indépendant`}</pre>
        <ul className="space-y-1 text-xs sm:text-sm">
          <li>• <strong>Sans forwarding :</strong> <strong>2 <code className="font-mono">nop</code></strong> entre I1 et I2 (résout I1→I2 et I1→I3 d’un coup !), puis <strong>1 <code className="font-mono">nop</code></strong> entre I3 et I4 pour I2→I4 ⇒ <strong>3 <code className="font-mono">nop</code> au total</strong> (12 cycles).</li>
          <li>• <strong>Avec forwarding :</strong> <strong>0 <code className="font-mono">nop</code></strong> (toutes les instructions sont ALU ⇒ 9 cycles au total).</li>
        </ul>
      </WorkedExample>
    </div>

    {/* 03 - Wait States & L1/L2 */}
    <SectionHeading
      id="m7-waitstates"
      num="03"
      title="Mémoire Cache : États d’attente (Wait States) & Hiérarchie L1 / L2"
    />

    <div className="grid gap-4 md:grid-cols-2">
      <FormulaCard
        title="Wait States (États d’attente RAM)"
        cloze={cloze}
        accent="text-teal-600 dark:text-teal-400"
        tex="T_{\text{bus}} = \frac{1}{f_{\text{bus}}} \quad ; \quad \text{Cycles} = \left\lceil \frac{T_{\text{RAM}}}{T_{\text{bus}}} \right\rceil \quad ; \quad \text{WS} = \text{Cycles} - 1"
        note="Toujours arrondir au supérieur (plafond ⌈·⌉) puis retrancher 1 (le 1er cycle est le cycle normal, les suivants sont les états d’attente)."
      />
      <FormulaCard
        title="Accès RAM avec caches L1 (h₁) et L2 (h₂)"
        cloze={cloze}
        accent="text-teal-600 dark:text-teal-400"
        tex="P_{\text{RAM}} = (1 - h_1) \times (1 - h_2)"
        note="Un accès va en RAM uniquement s’il rate L1 (taux de défaut 1−h₁) ET qu’il rate ensuite L2 (taux de défaut 1−h₂)."
      />
    </div>

    <WorkedExample
      tag="Exemple chiffré · Wait States & L1/L2"
      title="Bus 133 MHz, RAM 25 ns, L1=90 %, L2=80 %"
      prompt={
        <p>
          Un processeur dispose d’un bus mémoire à <strong>133 MHz</strong>, d’une RAM de temps d’accès <strong>25 ns</strong>, d’un cache L1 (taux de succès <strong>90 %</strong>) et d’un cache L2 (taux de succès <strong>80 %</strong>). Calculer : 1) le nombre de cycles et d’états d’attente (Wait States) par accès RAM ; 2) la proportion d’accès qui atteignent finalement la RAM.
        </p>
      }
    >
      <ul className="space-y-1">
        <li>1. Période du bus : <MathFormula tex="T_{\text{bus}} = \frac{1000}{133} \approx 7{,}52\text{ ns}" />.</li>
        <li>2. Cycles par accès RAM : <MathFormula tex="\lceil 25 / 7{,}52 \rceil = \lceil 3{,}32 \rceil = \mathbf{4\text{ cycles}}" /> ⇒ <MathFormula tex="4 - 1 = \mathbf{3\text{ Wait States}}" />.</li>
        <li>3. Proportion d’accès atteignant la RAM : <MathFormula tex="(1 - 0{,}90) \times (1 - 0{,}80) = 0{,}10 \times 0{,}20 = 0{,}02 = \mathbf{2\%}" /> !</li>
      </ul>
    </WorkedExample>

    {/* 04 - Cache Direct-Mapped */}
    <SectionHeading
      id="m7-cache"
      num="04"
      title="Cache à Correspondance Directe (Direct-Mapped)"
      subtitle="3 formules simples + la vérification systématique du bit de Validité ET du Tag."
    />

    <FormulaCard
      title="Formules pour un cache direct de N_blocs lignes de K mots"
      cloze={cloze}
      accent="text-teal-600 dark:text-teal-400"
      tex="\text{Bloc} = \lfloor \text{Adresse\_mot} / K \rfloor \qquad ; \qquad \text{Index} = \text{Bloc} \bmod N_{\text{blocs}} \qquad ; \qquad \text{Tag} = \lfloor \text{Bloc} / N_{\text{blocs}} \rfloor"
      note={
        <>
          <strong>Succès (Hit)</strong> ⇔ <Cloze active={cloze}><strong>Bit de validité == 1 ET Tag stocké == Tag demandé</strong></Cloze>. Sinon <strong>Défaut (Miss)</strong> : on charge tout le bloc (en écrasant l’ancien si la ligne était déjà occupée = <em>conflit / éviction</em>).
        </>
      }
    />

    <div className="space-y-4">
      <WorkedExample
        tag="Exemple 1 · TD 7 Ex 7.5 (K = 1 mot)"
        title="Cache 8 blocs de 1 mot — Séquence 22, 26, 22, 26, 16, 4, 16, 18"
        prompt={
          <p>
            On considère un cache à correspondance directe de <strong>8 blocs de 1 mot</strong>, initialement vide. Pour la séquence d’adresses mots <code className="font-mono font-bold">22, 26, 22, 26, 16, 4, 16, 18</code>, déterminer l’Index, le Tag, le résultat (Hit/Miss/Conflit) à chaque accès ainsi que le taux de succès global.
          </p>
        }
      >
        <SheetTable
          headers={['Adresse', 'Index (mod 8)', 'Tag (÷ 8)', 'Résultat', 'Action']}
          monoCols={[0, 1, 2, 3]}
          rows={[
            ['22', '6', '2', 'MISS', 'Ligne 6 ← Valid=1, Tag=2 (mot 22)'],
            ['26', '2', '3', 'MISS', 'Ligne 2 ← Valid=1, Tag=3 (mot 26)'],
            ['22', '6', '2', 'HIT', 'Ligne 6 déjà valide avec Tag=2 !'],
            ['26', '2', '3', 'HIT', 'Ligne 2 déjà valide avec Tag=3 !'],
            ['16', '0', '2', 'MISS', 'Ligne 0 ← Valid=1, Tag=2 (mot 16)'],
            ['4', '4', '0', 'MISS', 'Ligne 4 ← Valid=1, Tag=0 (mot 4)'],
            ['16', '0', '2', 'HIT', 'Ligne 0 déjà valide avec Tag=2 !'],
            ['18', '2', '2', 'CONFLIT (MISS)', 'Ligne 2 : Tag 2 écrase Tag 3 (mot 26 évincé !)'],
          ]}
        />
        <p className="font-semibold text-emerald-700 dark:text-emerald-400">
          Bilan : 3 Hits / 8 accès ⇒ Taux de succès = 37,5 %.
        </p>
      </WorkedExample>

      <WorkedExample
        tag="Exemple 2 · Blocs multi-mots (K = 4 mots)"
        title="Comprendre la localité spatiale (4 blocs de 4 mots)"
        prompt={
          <p>
            Soit un cache direct de <strong>4 blocs de 4 mots</strong> (<MathFormula tex="N=4, K=4" />), initialement vide. Simuler la séquence d’accès mots <code className="font-mono font-bold">0, 1, 2, 3, 16, 17, 0</code> et calculer le taux de succès.
          </p>
        }
      >
        <SheetTable
          headers={['Adr', 'Bloc = ⌊Adr/4⌋', 'Index (mod 4)', 'Tag (÷ 4)', 'Résultat', 'Mots chargés dans la ligne']}
          monoCols={[0, 1, 2, 3, 4, 5]}
          rows={[
            ['0', '0', '0', '0', 'MISS', 'Ligne 0 ← Bloc 0 : mots [0, 1, 2, 3]'],
            ['1', '0', '0', '0', 'HIT !', 'Déjà présent grâce au bloc de 4 mots !'],
            ['2', '0', '0', '0', 'HIT !', 'Localité spatiale : Hit gratuit !'],
            ['3', '0', '0', '0', 'HIT !', 'Localité spatiale : Hit gratuit !'],
            ['16', '4', '0', '1', 'CONFLIT', 'Ligne 0 ← Bloc 4 [16,17,18,19] (écrase Bloc 0 !)'],
            ['17', '4', '0', '1', 'HIT !', 'Dans le Bloc 4 chargé juste avant !'],
            ['0', '0', '0', '0', 'CONFLIT', 'Bloc 0 a été évincé par 16 ⇒ nouveau MISS !'],
          ]}
        />
        <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
          → Bilan : 4 Hits / 7 accès (57,1 %). Un bloc plus grand profite de la <strong>localité spatiale</strong> (parcours de tableaux), mais augmente le risque de <strong>conflits</strong> sur un petit cache !
        </p>
      </WorkedExample>
    </div>

    <MiniExercise
      title="Cache multi-mots : trouver Bloc, Index, Tag et détecter un conflit"
      onOpenCalc={onOpenCalc}
      prompt={
        <p>
          Dans un cache direct de <strong>4 blocs de 2 mots</strong> (<MathFormula tex="N_{\text{blocs}}=4,\; K=2" />), on accède successivement aux adresses mots <strong>10, 11, 26, 10</strong>.
          Donner Bloc, Index, Tag et Hit/Miss pour chacun des 4 accès.
        </p>
      }
      solution={
        <>
          <p>• <strong>10 :</strong> Bloc = ⌊10/2⌋ = 5 · Index = 5 mod 4 = <strong>1</strong> · Tag = ⌊5/4⌋ = <strong>1</strong> → <strong>MISS</strong> (charge mots [10, 11] en ligne 1).</p>
          <p>• <strong>11 :</strong> Bloc = ⌊11/2⌋ = 5 · Index = <strong>1</strong> · Tag = <strong>1</strong> → <strong>HIT</strong> (localité spatiale !).</p>
          <p>• <strong>26 :</strong> Bloc = ⌊26/2⌋ = 13 · Index = 13 mod 4 = <strong>1</strong> · Tag = ⌊13/4⌋ = <strong>3</strong> → <strong>CONFLIT (MISS)</strong> (ligne 1 écrasée par [26, 27] !).</p>
          <p>• <strong>10 :</strong> Bloc = 5 · Index = <strong>1</strong> · Tag = <strong>1</strong> → <strong>CONFLIT (MISS)</strong> (Tag stocké est 3 ≠ 1). Bilan : 1 Hit / 4 (25 %).</p>
        </>
      }
    />
  </div>
);
