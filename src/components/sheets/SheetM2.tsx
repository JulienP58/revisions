import React from 'react';
import { MathFormula } from '../MathText';
import { Cloze } from '../Cloze';
import {
  Callout,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from './SheetPrimitives';

export const SheetM2: React.FC<{ cloze: boolean; onOpenCalc?: () => void }> = ({
  cloze,
  onOpenCalc,
}) => (
  <div className="space-y-8 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
    {/* 01 - Bases & Conversions */}
    <SectionHeading
      id="m2-bases"
      num="01"
      title="Bases, conversions express et parité en base impaire"
      subtitle="Maîtriser les regroupements par paquets de 3 ou 4 bits et le piège de la parité en base 3."
    />

    <div className="grid gap-3 md:grid-cols-2">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4 space-y-2 text-xs sm:text-sm">
        <p className="font-bold text-slate-900 dark:text-white">Règles de conversion</p>
        <p>• <strong>Bin ↔ Octal (base 8) :</strong> paquets de <Cloze active={cloze}><strong>3 bits</strong></Cloze> depuis la droite (<MathFormula tex="2^3 = 8" />).</p>
        <p>• <strong>Bin ↔ Hexa (base 16) :</strong> paquets de <Cloze active={cloze}><strong>4 bits</strong></Cloze> depuis la droite (<MathFormula tex="2^4 = 16" />).</p>
        <p>• <strong>Base 10 → Base b :</strong> divisions euclidiennes successives par <em>b</em>, puis lecture des restes de <Cloze active={cloze}><strong>bas en haut</strong></Cloze>.</p>
      </div>
      <div className="rounded-2xl border border-sky-500/30 bg-sky-50/50 dark:bg-sky-950/20 p-4 space-y-2 text-xs sm:text-sm">
        <p className="font-bold text-sky-900 dark:text-sky-200">Test de parité selon la base</p>
        <p>• <strong>Base paire (2, 10, 16) :</strong> le nombre est pair ⇔ <Cloze active={cloze}>dernier chiffre <MathFormula tex="d_0" /> pair</Cloze> (en base 2 : <MathFormula tex="d_0 = 0" />).</p>
        <p>• <strong>Base impaire (base 3, 5, 7…) :</strong> comme <MathFormula tex="3^k \equiv 1 \pmod 2" />, le nombre est pair ⇔ <Cloze active={cloze}><strong>la somme de ses chiffres <MathFormula tex="\sum d_i" /> est paire</strong></Cloze> !</p>
      </div>
    </div>

    {/* Reference 0..15 table */}
    <SheetTable
      headers={['Déc', 'Bin (4b)', 'Hex', 'Déc', 'Bin (4b)', 'Hex', 'Déc', 'Bin (4b)', 'Hex', 'Déc', 'Bin (4b)', 'Hex']}
      monoCols={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]}
      rows={[
        ['0', '0000', '0', '4', '0100', '4', '8', '1000', '8', '12', '1100', 'C'],
        ['1', '0001', '1', '5', '0101', '5', '9', '1001', '9', '13', '1101', 'D'],
        ['2', '0010', '2', '6', '0110', '6', '10', '1010', 'A', '14', '1110', 'E'],
        ['3', '0011', '3', '7', '0111', '7', '11', '1011', 'B', '15', '1111', 'F'],
      ]}
    />

    <WorkedExample
      tag="Exemple 1 · Conversions & Base 3"
      title="Bin → Oct/Hex, 45₁₀ → Base 2, et parité de (21201)₃"
      prompt={
        <p>
          1) Convertir <code className="font-mono font-bold">11010110₂</code> en hexadécimal et en octal.{' '}
          2) Convertir <code className="font-mono font-bold">45₁₀</code> en binaire.{' '}
          3) Sans le convertir en base 10, dire si <code className="font-mono font-bold">(21201)₃</code> est pair ou impair.
        </p>
      }
    >
      <ul className="space-y-1.5">
        <li>
          • <strong>Binaire → Hexa :</strong> <code className="font-mono">1101 0110</code>₂ → <code className="font-mono">1101</code> = 13 = <strong>D</strong>, <code className="font-mono">0110</code> = <strong>6</strong> ⇒ <code className="font-mono font-bold">0xD6</code>.
        </li>
        <li>
          • <strong>Binaire → Octal :</strong> <code className="font-mono">11010110</code>₂ = <code className="font-mono">011 | 010 | 110</code> (on complète à gauche avec un 0) → 3, 2, 6 ⇒ <code className="font-mono font-bold">(326)₈</code>.
        </li>
        <li>
          • <strong>45₁₀ → Base 2 (divisions par 2) :</strong> 45=2×22+<strong>1</strong> · 22=2×11+<strong>0</strong> · 11=2×5+<strong>1</strong> · 5=2×2+<strong>1</strong> · 2=2×1+<strong>0</strong> · 1=2×0+<strong>1</strong>. Lecture de bas en haut ⇒ <code className="font-mono font-bold">101101₂</code> (32+8+4+1 = 45).
        </li>
        <li>
          • <strong>Parité en base 3 :</strong> <code className="font-mono">(21201)₃</code> a pour somme <MathFormula tex="2+1+2+0+1 = 6" /> (pair) ⇒ <strong>PAIR !</strong> (Vérification : <MathFormula tex="2\cdot 81 + 27 + 2\cdot 9 + 1 = 208" />, bien pair malgré <MathFormula tex="d_0=1" /> !).
        </li>
      </ul>
    </WorkedExample>

    {/* 02 - Entiers signés */}
    <SectionHeading
      id="m2-signes"
      num="02"
      title="Les 4 représentations des entiers sur n bits (et Complément à 2)"
      subtitle="Savoir passer de +x à -x en 2 secondes et connaître les intervalles par cœur."
    />

    <SheetTable
      headers={['Codage (n bits)', 'Intervalle (8 bits)', 'Zéros', 'Exemple +12 (8b)', 'Exemple -12 (8b)']}
      monoCols={[1, 3, 4]}
      rows={[
        ['Non-signé', '[0 ; 255]  (2ⁿ − 1)', '1 seul', '0000 1100', 'Impossible'],
        ['Signe + VA', '[−127 ; +127]', '2 (+0 et −0 !)', '0000 1100', '1000 1100'],
        ['Complément à 2', '[−128 ; +127]', '1 seul', '0000 1100', '1111 0100'],
        ['Excès à K=128', '[−128 ; +127] (stocke x+128)', '1 seul (1000 0000)', '1000 1100 (140)', '0111 0100 (116)'],
      ]}
    />

    <WorkedExample
      tag="Exemple 2 · Astuce Complément à 2"
      title="Calculer −12, −40 et −1 sur 8 bits en 3 secondes"
      prompt={
        <p>
          À partir des écritures binaires de <strong>+12</strong> (<code className="font-mono">0000 1100</code>), <strong>+40</strong> (<code className="font-mono">0010 1000</code>) et <strong>+1</strong> (<code className="font-mono">0000 0001</code>), déterminer le codage de <strong>−12</strong>, <strong>−40</strong> et <strong>−1</strong> en complément à 2 sur 8 bits.
        </p>
      }
    >
      <p>
        <strong>Méthode :</strong> partir de la <strong>droite</strong>, recopier tous les bits jusqu’au{' '}
        <Cloze active={cloze}><strong>premier `1` INCLUS</strong></Cloze>, puis <strong>inverser</strong> tous les bits situés à gauche.
      </p>
      <div className="space-y-1.5 font-mono text-xs bg-white dark:bg-slate-900 rounded-xl p-3.5 border border-slate-200 dark:border-slate-800">
        <p>+12 = <span className="text-amber-600 dark:text-amber-400">0000 1</span><span className="text-emerald-600 dark:text-emerald-400 font-bold">100</span> &nbsp;→&nbsp; -12 = <span className="text-amber-600 dark:text-amber-400 font-bold">1111 0</span><span className="text-emerald-600 dark:text-emerald-400 font-bold">100</span></p>
        <p>+40 = <span className="text-amber-600 dark:text-amber-400">0010 </span><span className="text-emerald-600 dark:text-emerald-400 font-bold">1000</span> &nbsp;→&nbsp; -40 = <span className="text-amber-600 dark:text-amber-400 font-bold">1101 </span><span className="text-emerald-600 dark:text-emerald-400 font-bold">1000</span></p>
        <p> +1 = <span className="text-amber-600 dark:text-amber-400">0000 000</span><span className="text-emerald-600 dark:text-emerald-400 font-bold">1</span> &nbsp;→&nbsp;  -1 = <span className="text-amber-600 dark:text-amber-400 font-bold">1111 111</span><span className="text-emerald-600 dark:text-emerald-400 font-bold">1</span> (0xFF)</p>
      </div>
      <p className="text-xs text-slate-500">
        <em>Astuce de lecture rapide d’un négatif en C2 :</em> le bit de poids fort vaut <MathFormula tex="-2^{n-1}" /> (soit <strong>-128</strong> sur 8 bits), et tous les autres sont positifs ! Exemple : <code className="font-mono">1111 0100</code> = −128 + 64 + 32 + 16 + 4 = <strong>−12</strong>.
      </p>
    </WorkedExample>

    {/* 03 - Flags ALU */}
    <SectionHeading
      id="m2-flags"
      num="03"
      title="Drapeaux de l’ALU (ZF, SF, CF, OF) après une addition"
      subtitle="L'ALU fait LA MÊME addition binaire en signé et en non-signé : ce sont les drapeaux qui diffèrent."
    />

    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {[
        { f: 'ZF', name: 'Zero Flag', rule: '1 si résultat == 0000 0000' },
        { f: 'SF', name: 'Sign Flag', rule: '1 si MSB (bit 7) == 1' },
        { f: 'CF', name: 'Carry Flag', rule: 'Retenue sortante ⇒ débordement NON-SIGNÉ' },
        { f: 'OF', name: 'Overflow Flag', rule: 'pos+pos→nég ou nég+nég→pos ⇒ débordement SIGNÉ (C2)' },
      ].map((x) => (
        <div key={x.f} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3.5">
          <p className="font-mono text-base font-extrabold text-sky-600 dark:text-sky-400">{x.f}</p>
          <p className="text-[11px] font-semibold text-slate-500">{x.name}</p>
          <p className="mt-1.5 text-xs"><Cloze active={cloze}>{x.rule}</Cloze></p>
        </div>
      ))}
    </div>

    <WorkedExample
      tag="Exemple 3 · 3 Cas Pièges ALU"
      title="Déterminer CF, OF, SF et ZF sur 3 additions 8 bits"
      prompt={
        <p>
          Effectuer sur 8 bits les trois additions <code className="font-mono">0110 0000 + 0100 0000</code>, <code className="font-mono">1100 1000 + 0110 0100</code> et <code className="font-mono">1000 0000 + 1000 0000</code>. Pour chacune, déterminer les drapeaux <strong>CF, OF, SF, ZF</strong> et indiquer s’il y a débordement en non-signé et/ou en signé (C2).
        </p>
      }
    >
      <SheetTable
        headers={['Addition 8 bits', 'Résultat 8b', 'Non-signé', 'Signé (C2)', 'CF / OF / SF / ZF']}
        monoCols={[0, 1, 4]}
        rows={[
          ['0110 0000 + 0100 0000', '1010 0000', '96+64 = 160 (OK)', '+96+(+64) = +160 > 127 (ERR!)', 'CF=0, OF=1, SF=1, ZF=0'],
          ['1100 1000 + 0110 0100', '0010 1100', '200+100 = 300 > 255 (ERR!)', '−56+(+100) = +44 (OK)', 'CF=1, OF=0, SF=0, ZF=0'],
          ['1000 0000 + 1000 0000', '0000 0000', '128+128 = 256 (ERR!)', '−128+(−128) = −256 (ERR!)', 'CF=1, OF=1, SF=0, ZF=1'],
        ]}
      />
      <p className="text-xs">
        <strong>Règle d’or pour OF :</strong> si les deux opérandes sont de <strong>signes différents</strong> (un positif + un négatif), il ne peut <strong>JAMAIS</strong> y avoir d’overflow signé (<code className="font-mono">OF = 0</code> garanti !).
      </p>
    </WorkedExample>

    {/* 04 - UTF-8 */}
    <SectionHeading
      id="m2-utf8"
      num="04"
      title="Codage UTF-8 (1 à 4 octets)"
      subtitle="Savoir placer les bits d'un code point Unicode dans le bon gabarit d'octets."
    />

    <SheetTable
      headers={['Octets', 'Plage Unicode', 'Bits utiles', 'Modèle binaire UTF-8']}
      monoCols={[1, 2, 3]}
      rows={[
        ['1 octet (ASCII)', 'U+0000 à U+007F', '7 bits', <Cloze key="u1" active={cloze}>0xxxxxxx</Cloze>],
        ['2 octets (é, à…)', 'U+0080 à U+07FF', '11 bits', <Cloze key="u2" active={cloze}>110xxxxx 10xxxxxx</Cloze>],
        ['3 octets (€, 中…)', 'U+0800 à U+FFFF', '16 bits', <Cloze key="u3" active={cloze}>1110xxxx 10xxxxxx 10xxxxxx</Cloze>],
        ['4 octets (😀…)', 'U+10000 à U+10FFFF', '21 bits', <Cloze key="u4" active={cloze}>11110xxx 10xxxxxx 10xxxxxx 10xxxxxx</Cloze>],
      ]}
    />

    <WorkedExample
      tag="Exemple 4 · UTF-8"
      title="Encoder l’emoji 😀 (U+1F600) sur 4 octets"
      prompt={
        <p>
          Déterminer la séquence d’octets UTF-8 (en binaire puis en hexadécimal) qui code le caractère Unicode <code className="font-mono font-bold">U+1F600</code> (😀).
        </p>
      }
    >
      <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm">
        <li>
          Convertir <code className="font-mono font-bold">1F600₁₆</code> en binaire (4 bits par chiffre hexa) :
          <code className="ml-1 font-mono">0001 1111 0110 0000 0000</code> → on garde les 21 bits :{' '}
          <code className="font-mono font-bold">000 011111 011000 000000</code> (découpés en paquets de <strong>3 | 6 | 6 | 6</strong> depuis la droite !).
        </li>
        <li>
          Insérer dans le gabarit 4 octets <code className="font-mono">11110xxx 10xxxxxx 10xxxxxx 10xxxxxx</code> :
          <div className="mt-1.5 font-mono text-xs rounded-xl bg-slate-950 text-emerald-300 p-3">
            11110<strong>000</strong> &nbsp; 10<strong>011111</strong> &nbsp; 10<strong>011000</strong> &nbsp; 10<strong>000000</strong>
            <br />= <span className="text-amber-300 font-bold">F0 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 9F &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 98 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 80</span> (en hexadécimal)
          </div>
        </li>
      </ol>
    </WorkedExample>

    {/* 05 - Alignement struct C */}
    <SectionHeading
      id="m2-struct"
      num="05"
      title="Alignement naturel & Padding d’une struct en C"
      subtitle="Toujours dessiner les adresses +0, +1, +2… et ne JAMAIS oublier le padding de fin !"
    />

    <Callout type="method" title="Les 3 règles absolues d’alignement">
      <p>1. Un champ de taille <strong>k</strong> octets (<code className="font-mono">char:1, short:2, int:4, double:8</code>) doit démarrer à une adresse <strong>multiple de k</strong>.</p>
      <p>2. Si l’adresse courante n’est pas un multiple de <em>k</em>, le compilateur insère des octets vides de <strong>padding</strong> jusqu’au prochain multiple de <em>k</em>.</p>
      <p>3. <strong>Piège n°1 :</strong> la taille totale de la <code className="font-mono">struct</code> doit être un <strong>multiple du plus grand alignement</strong> présent dans la struct (padding final), afin qu’un tableau <code className="font-mono">struct S tab[N]</code> reste aligné !</p>
    </Callout>

    <WorkedExample
      tag="Exemple 5 · Alignement struct C"
      title="Impact de l’ordre des champs sur sizeof"
      prompt={
        <p>
          En supposant l’alignement naturel (<code className="font-mono">char: 1, int: 4</code>), calculer <code className="font-mono font-bold">sizeof(struct Bad)</code> pour <code className="font-mono">{'struct Bad { char a; int b; char c; }'}</code>, puis montrer comment réordonner les champs pour réduire sa taille mémoire.
        </p>
      }
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-rose-500/30 bg-white dark:bg-slate-900 p-3.5 space-y-2">
          <p className="font-mono text-xs font-bold text-rose-600 dark:text-rose-400">
            struct Bad {'{ char a; int b; char c; }'} → 12 octets !
          </p>
          <div className="grid grid-cols-4 gap-1 font-mono text-[10px] text-center">
            {['0: a', '1: PAD', '2: PAD', '3: PAD', '4: b', '5: b', '6: b', '7: b', '8: c', '9: END', '10: END', '11: END'].map((cell) => (
              <div
                key={cell}
                className={`rounded py-1.5 font-bold ${
                  cell.includes('PAD') || cell.includes('END')
                    ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-dashed border-rose-400/50'
                    : 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                }`}
              >
                {cell}
              </div>
            ))}
          </div>
          <p className="text-[11px] text-slate-500">6 octets utiles + 6 octets perdus en padding (alignement max = 4).</p>
        </div>

        <div className="rounded-xl border border-emerald-500/30 bg-white dark:bg-slate-900 p-3.5 space-y-2">
          <p className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
            struct Good {'{ int b; char a; char c; }'} → 8 octets !
          </p>
          <div className="grid grid-cols-4 gap-1 font-mono text-[10px] text-center">
            {['0: b', '1: b', '2: b', '3: b', '4: a', '5: c', '6: END', '7: END'].map((cell) => (
              <div
                key={cell}
                className={`rounded py-1.5 font-bold ${
                  cell.includes('END')
                    ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-dashed border-amber-400/50'
                    : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                }`}
              >
                {cell}
              </div>
            ))}
          </div>
          <p className="text-[11px] text-slate-500">Astuce : trier les champs par taille décroissante minimise toujours le padding !</p>
        </div>
      </div>
    </WorkedExample>

    <MiniExercise
      title="Double + Short + Char : taille actuelle vs optimale"
      onOpenCalc={onOpenCalc}
      prompt={
        <p>
          Calculer <code className="font-mono font-bold">sizeof(struct M)</code> pour{' '}
          <code className="font-mono">struct M {'{ char a; double d; short s; char c; };'}</code> (char:1, short:2, double:8), puis trouver sa taille minimale si on réordonne les champs.
        </p>
      }
      solution={
        <>
          <p>• <strong>Ordre initial :</strong> <code className="font-mono">a</code> [@0] + <strong>7B pad</strong> → <code className="font-mono">d</code> [@8..15] → <code className="font-mono">s</code> [@16..17] → <code className="font-mono">c</code> [@18] + <strong>5B pad final</strong> (multiple de 8 → 24) ⇒ <strong>24 octets</strong> !</p>
          <p>• <strong>Ordre optimal (taille ↓) :</strong> <code className="font-mono">double d</code> [@0..7] → <code className="font-mono">short s</code> [@8..9] → <code className="font-mono">char a</code> [@10] → <code className="font-mono">char c</code> [@11] + <strong>4B pad final</strong> (multiple de 8 → 16) ⇒ <strong>16 octets</strong> (33 % d’économie !).</p>
        </>
      }
    />
  </div>
);
