import React from 'react';
import { MathFormula } from '../../components/MathText';
import { BitFields, ExCode, ExTable, ResultBanner, WorkedExercise } from './exPrimitives';

export const EXERCISES_TD5_TD6: WorkedExercise[] = [
  // ======================= TD 5 =======================
  {
    id: 'td5-1-2',
    group: 'td5',
    moduleId: 'm6',
    ref: 'TD 5 · Ex 5.1 & 5.2',
    title: 'Les 7 affectations arithmétiques (Ex 5.1) & Extraction du n-ième bit (Ex 5.2)',
    needsRiscv: true,
    prompt: (
      <div className="space-y-1">
        <p>
          <strong>Ex 5.1 :</strong> Traduire en RISC-V (entiers signés, sans <code className="font-mono">mul</code>/<code className="font-mono">div</code>) :
          1) <code className="font-mono">t0+t1-t2</code> · 2) <code className="font-mono">t0-t1+t2</code> · 3) <code className="font-mono">t0-(t1+t2)</code> · 4) <code className="font-mono">4+t0</code> · 5) <code className="font-mono">4*t0</code> · 6) <code className="font-mono">3*t0</code> · 7) <code className="font-mono">(t0+t1)/8 + t2%2</code>.
        </p>
        <p>
          <strong>Ex 5.2 :</strong> Placer dans <code className="font-mono">a2</code> le <code className="font-mono">n</code>-ième bit (en partant de la droite, bit 0) de <code className="font-mono">a0</code>, où <code className="font-mono">n</code> est dans <code className="font-mono">a1</code>.
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Ex 5.1 — Les 7 traductions commentées',
        body: (
          <ExCode
            label="RISC-V — Ex 5.1 (1 à 7)"
            code={`# 1. a0 = t0 + t1 - t2
add t3, t0, t1
sub a0, t3, t2

# 2. a0 = t0 - t1 + t2
sub t3, t0, t1
add a0, t3, t2

# 3. a0 = t0 - (t1 + t2)   (attention à l'ordre des opérandes de sub !)
add t3, t1, t2
sub a0, t0, t3

# 4. a0 = 4 + t0           (addi prend le registre en 2e opérande)
addi a0, t0, 4

# 5. a0 = 4 * t0           (4 = 2^2 -> décalage logique à gauche de 2 bits)
slli a0, t0, 2

# 6. a0 = 3 * t0           (3*t0 = 2*t0 + t0)
slli t3, t0, 1             # t3 = 2 * t0
add  a0, t3, t0            # a0 = 3 * t0

# 7. a0 = (t0 + t1) / 8 + t2 % 2
add  t3, t0, t1            # t3 = t0 + t1
srai t3, t3, 3             # / 8 (2^3) en ARITHMÉTIQUE car entiers signés !
andi t4, t2, 1             # % 2 = bit de poids faible (masque 0b000...001)
add  a0, t3, t4`}
          />
        ),
      },
      {
        title: 'Ex 5.2 — Extraction du n-ième bit (piège srl vs srli !)',
        body: (
          <div className="space-y-2">
            <p className="text-xs">
              Pour isoler le bit en position <MathFormula tex="n" /> (dans <code className="font-mono">a1</code>), on décale d’abord <code className="font-mono">a0</code> de <MathFormula tex="n" /> bits vers la droite pour amener ce bit en position 0, puis on efface les 31 bits supérieurs avec <code className="font-mono">andi ..., 1</code>.
              <br />
              <strong>Attention :</strong> comme <code className="font-mono">n</code> est dans un <em>registre</em> (<code className="font-mono">a1</code>) et non une constante, on utilise <code className="font-mono font-bold">srl</code> (et surtout pas `srli`).
            </p>
            <ExCode
              label="RISC-V — Ex 5.2"
              code={`srl  a2, a0, a1     # a2 = a0 >> a1 (le n-ième bit arrive au bit 0)
andi a2, a2, 1      # a2 = a2 & 1   (garde uniquement 0 ou 1)`}
            />
          </div>
        ),
      },
    ],
  },
  {
    id: 'td5-6-9',
    group: 'td5',
    moduleId: 'm6',
    ref: 'TD 5 · Ex 5.6 & 5.9',
    title: 'Fonctions feuilles : impair(x) et Multiplication Russe multrusse(a, b)',
    needsRiscv: true,
    prompt: (
      <p>
        Traduire les deux fonctions C suivantes en respectant les conventions d’appel RISC-V :{' '}
        <strong>Ex 5.6 :</strong> <code className="font-mono">int impair(int x)</code> (retourne 1 si impair, 0 sinon) ;{' '}
        <strong>Ex 5.9 :</strong> <code className="font-mono">{'int multrusse(int a, int b) { int p=0; while(b>0){ if(b%2==1) p+=a; a=2*a; b=b/2; } return p; }'}</code>.
      </p>
    ),
    steps: [
      {
        title: 'Analyse des registres (les deux sont des fonctions FEUILLES)',
        body: (
          <ul className="space-y-1 text-xs sm:text-sm">
            <li>• Aucune des deux n’appelle une autre fonction (aucun <code className="font-mono">jal</code>) ⇒ <strong>pas besoin de sauvegarder `ra` sur la pile</strong> !</li>
            <li>• On n’utilise que des registres <code className="font-mono">a0, a1, t0, t1</code> (jamais `s0–s11`) ⇒ aucune sauvegarde de pile nécessaire.</li>
            <li>• Conditions inverses : <code className="font-mono">while (b &gt; 0)</code> sort si <code className="font-mono">b &lt;= 0</code> (<code className="font-mono font-bold">blez a1, fin_while</code>) ; <code className="font-mono">if (b % 2 == 1)</code> saute si <code className="font-mono">(b &amp; 1) == 0</code> (<code className="font-mono font-bold">beqz t1, fin_if</code>).</li>
          </ul>
        ),
      },
      {
        title: 'Code RISC-V complet et commenté',
        body: (
          <ExCode
            label="RISC-V — Ex 5.6 & Ex 5.9"
            code={`# Ex 5.6 : int impair(int x) — argument x dans a0, retour dans a0
impair:
    andi a0, a0, 1          # 0 si pair, 1 si impair
    ret                     # équivaut à jalr zero, 0(ra)

# Ex 5.9 : int multrusse(int a, int b) — a dans a0, b dans a1
multrusse:
    li   t0, 0              # int p = 0;
while_mr:
    blez a1, endwhile_mr    # si b <= 0, sortie de boucle
    andi t1, a1, 1          # t1 = b % 2
    beqz t1, endif_mr       # si b pair (t1 == 0), on saute p += a
    add  t0, t0, a0         # p += a;
endif_mr:
    slli a0, a0, 1          # a = 2 * a;
    srai a1, a1, 1          # b = b / 2;
    j    while_mr           # retour au test du while
endwhile_mr:
    mv   a0, t0             # return p; (valeur de retour dans a0)
    ret`}
          />
        ),
      },
    ],
  },
  {
    id: 'td5-7-8-10',
    group: 'td5',
    moduleId: 'm6',
    ref: 'TD 5 · Ex 5.7, 5.8 & 5.10',
    title: 'Parcours mémoire : Déterminant 2×2, Somme tableau avec taille & Produit scalaire',
    needsRiscv: true,
    prompt: (
      <div className="space-y-1">
        <p>• <strong>Ex 5.7 :</strong> Matrice 2×2 <code className="font-mono">[a, b, c, d]</code> (.word) rangée par ligne à <code className="font-mono">Am</code> → stocker <MathFormula tex="ad - bc" /> à <code className="font-mono">Ad</code>.</p>
        <p>• <strong>Ex 5.8 :</strong> Tableau à <code className="font-mono">tab</code> dont le 1er élément est la taille <code className="font-mono">n</code> → calculer la somme de ses <code className="font-mono">n</code> entiers.</p>
        <p>• <strong>Ex 5.10 :</strong> Fonction <code className="font-mono">int prod_scal(int* u, int* v, int n)</code> retournant <MathFormula tex="\sum_{i=0}^{n-1} u[i]\cdot v[i]" />.</p>
      </div>
    ),
    steps: [
      {
        title: 'Ex 5.7 — Carte des offsets d’une matrice 2×2 et code',
        body: (
          <div className="space-y-2">
            <p className="text-xs">
              Chaque entier 32 bits occupe <strong>4 octets</strong> : <code className="font-mono">a</code> est à `0(t0)`, <code className="font-mono">b</code> à `4(t0)`, <code className="font-mono">c</code> à `8(t0)` et <code className="font-mono">d</code> à `12(t0)`.
            </p>
            <ExCode
              label="RISC-V — Ex 5.7 (Déterminant ad - bc)"
              code={`    la  t0, Am          # t0 = adresse de la matrice
    lw  t1, 0(t0)       # t1 = a
    lw  t2, 4(t0)       # t2 = b
    lw  t3, 8(t0)       # t3 = c
    lw  t4, 12(t0)      # t4 = d
    mul t1, t1, t4      # t1 = a * d
    mul t2, t2, t3      # t2 = b * c
    sub t1, t1, t2      # t1 = ad - bc
    la  t5, Ad          # t5 = adresse destination Ad
    sw  t1, 0(t5)       # MEM[Ad] = ad - bc`}
            />
          </div>
        ),
      },
      {
        title: 'Ex 5.8 — Somme d’un tableau préfixé par sa taille (tab[0] = n)',
        body: (
          <ExCode
            label="RISC-V — Ex 5.8 (résultat final dans a0)"
            code={`    la   t0, tab        # t0 = &tab[0]
    lw   t1, 0(t0)      # t1 = n (taille du tableau)
    addi t0, t0, 4      # t0 pointe désormais sur le 1er élément de donnée
    li   a0, 0          # somme = 0
for_sum:
    blez t1, end_sum    # tant que compteur restant > 0
    lw   t2, 0(t0)      # charge l'élément courant
    add  a0, a0, t2     # somme += élément
    addi t0, t0, 4      # avance le pointeur de 4 octets
    addi t1, t1, -1     # décrémente le nombre d'éléments restants
    j    for_sum
end_sum:`}
          />
        ),
      },
      {
        title: 'Ex 5.10 — Fonction produit scalaire prod_scal(u, v, n)',
        body: (
          <ExCode
            label="RISC-V — Ex 5.10 (a0 = &u, a1 = &v, a2 = n)"
            code={`prod_scal:              # Fonction feuille
    li   t0, 0          # acc = 0
for_dot:
    blez a2, end_dot    # si n <= 0, sortie
    lw   t1, 0(a0)      # t1 = *u
    lw   t2, 0(a1)      # t2 = *v
    mul  t1, t1, t2     # t1 = (*u) * (*v)
    add  t0, t0, t1     # acc += (*u) * (*v)
    addi a0, a0, 4      # u++ (+4 octets)
    addi a1, a1, 4      # v++ (+4 octets)
    addi a2, a2, -1     # n--
    j    for_dot
end_dot:
    mv   a0, t0         # valeur de retour dans a0
    ret`}
          />
        ),
      },
    ],
  },
  {
    id: 'td5-11',
    group: 'td5',
    moduleId: 'm6',
    ref: 'TD 5 · Ex 5.11',
    title: 'Double récursion combi(n, p) — Cadre de pile complet (sp % 16 == 0)',
    needsRiscv: true,
    prompt: (
      <p>
        Traduire en RISC-V la fonction récursive double{' '}
        <code className="font-mono">{'int combi(int n, int p) { if (p==0 || p==n || n==0) return 1; else return combi(n-1, p) + combi(n-1, p-1); }'}</code> et son appel dans <code className="font-mono">main()</code>.
      </p>
    ),
    steps: [
      {
        title: 'Étape 1 — Schéma du cadre de pile (4 mots = 16 octets, respecte sp % 16 == 0)',
        body: (
          <div className="space-y-2">
            <p className="text-xs">
              Avant le 1er appel <code className="font-mono">combi(n-1, p)</code>, il faut sauvegarder :
              <strong>`ra`</strong> (écrasé par `jal`), <strong>`a0` (`n`)</strong> et <strong>`a1` (`p`)</strong> (nécessaires pour le 2e appel !), et <strong>`s0`</strong> (car on va stocker le résultat du 1er appel dans `s0`, et comme `s0` est <em>callee-saved</em>, on doit préserver son ancienne valeur !).
            </p>
            <ExTable
              compact
              monoCols={[0, 1]}
              headers={['Offset pile', 'Contenu sauvegardé', 'Rôle']}
              rows={[
                ['12(sp)', 'ra', 'Adresse de retour de l’appel courant'],
                ['8(sp)', 's0', 'Ancienne valeur de s0 (puis s0 sert à stocker combi(n-1, p))'],
                ['4(sp)', 'a0 (n)', 'Paramètre n préservé pour le 2e appel'],
                ['0(sp) ← sp', 'a1 (p)', 'Paramètre p préservé pour le 2e appel'],
              ]}
            />
          </div>
        ),
      },
      {
        title: 'Étape 2 — Code RISC-V complet (combi + main avec ecall PrintInt)',
        body: (
          <ExCode
            label="RISC-V — Ex 5.11 complet"
            code={`combi:                      # n dans a0, p dans a1
    # Test du cas de base : (p == 0 || p == n || n == 0)
    beqz a1, base_combi
    beq  a1, a0, base_combi
    beqz a0, base_combi

    # Prologue : réserver 16 octets (sp % 16 == 0)
    addi sp, sp, -16
    sw   ra, 12(sp)
    sw   s0, 8(sp)
    sw   a0, 4(sp)          # sauve n
    sw   a1, 0(sp)          # sauve p

    # 1er appel récursif : combi(n - 1, p)
    addi a0, a0, -1         # a0 = n - 1 (a1 vaut déjà p)
    jal  ra, combi
    mv   s0, a0             # s0 = combi(n - 1, p) (préservé pendant le 2e appel !)

    # 2e appel récursif : combi(n - 1, p - 1)
    lw   a0, 4(sp)          # restaure n
    lw   a1, 0(sp)          # restaure p
    addi a0, a0, -1         # n - 1
    addi a1, a1, -1         # p - 1
    jal  ra, combi          # a0 = combi(n - 1, p - 1)

    # Combinaison des deux résultats
    add  a0, s0, a0         # a0 = combi(n-1, p) + combi(n-1, p-1)

    # Épilogue symétrique
    lw   s0, 8(sp)
    lw   ra, 12(sp)
    addi sp, sp, 16
    ret

base_combi:
    li   a0, 1
    ret`}
          />
        ),
      },
    ],
  },

  // ======================= TD 6 =======================
  {
    id: 'td6-1',
    group: 'td6',
    moduleId: 'm5',
    ref: 'TD 6 · Ex 6.1',
    title: 'Codage & Décodage binaire 32 bits d’instructions RISC-V (champ par champ)',
    needsCalc: true,
    needsRiscv: true,
    prompt: (
      <p>
        À l’aide du Formulaire RISC-V : 1) Intervalle de l’immédiat de <code className="font-mono">addi</code> ? · 2) Intervalle du pas de décalage de <code className="font-mono">srli</code> ? · 3) Décoder <code className="font-mono">0xfe010113</code>, <code className="font-mono">0x00112623</code> et <code className="font-mono">0xff5ff0ef</code> · 4) Encoder en binaire et en hexa <code className="font-mono">sw ra, 20(sp)</code>, <code className="font-mono">addi sp, sp, 32</code>, <code className="font-mono">srl a0, a0, a1</code> et <code className="font-mono">bne t1, t2, debut</code> (2 instructions en arrière).
      </p>
    ),
    steps: [
      {
        title: 'Questions 1 & 2 — Intervalles maximaux de addi et srli',
        body: (
          <ul className="space-y-1.5 text-xs sm:text-sm">
            <li>• <strong>`addi` (Format I) :</strong> le champ <code className="font-mono">imm[11:0]</code> fait <strong>12 bits signés en complément à 2</strong> ⇒ intervalle <MathFormula tex="[-2^{11},\; 2^{11}-1] = \mathbf{[-2048,\; +2047]}" />.</li>
            <li>• <strong>`srli` (Format I spécial décalage) :</strong> le champ <code className="font-mono">IMM5</code> (bits 24..20) fait <strong>5 bits non-signés</strong> ⇒ intervalle <MathFormula tex="[0,\; 2^5-1] = \mathbf{[0,\; 31]}" />. <em>Justification :</em> un registre RV32 comporte 32 bits, donc un décalage de 32 bits ou plus annulerait toujours le registre (inutile).</li>
          </ul>
        ),
      },
      {
        title: 'Question 3 — Décodage bit à bit des 3 mots hexadécimaux',
        body: (
          <div className="space-y-3">
            <BitFields
              caption="1) 0xfe010113 = 111111100000 00010 000 00010 0010011 (Format I — opcode 0x13)"
              fields={[
                { bits: '31..20', name: 'imm[11:0]', bin: '111111100000', meaning: '0xFE0 = −32 (C2 12b)' },
                { bits: '19..15', name: 'rs1', bin: '00010', meaning: 'x2 = sp' },
                { bits: '14..12', name: 'funct3', bin: '000', meaning: '0 → addi' },
                { bits: '11..7', name: 'rd', bin: '00010', meaning: 'x2 = sp' },
                { bits: '6..0', name: 'opcode', bin: '0010011', meaning: '0x13 (I)' },
              ]}
            />
            <p className="text-xs font-mono pl-1">
              ⇒ <strong className="text-emerald-600 dark:text-emerald-400">addi sp, sp, -32</strong> (astuce C2 12 bits : `0xFE0` → `~FE0 + 1 = 01F + 1 = 0x20 = 32`, donc −32 !).
            </p>

            <BitFields
              caption="2) 0x00112623 = 0000000 00001 00010 010 01100 0100011 (Format S — opcode 0x23)"
              fields={[
                { bits: '31..25', name: 'imm[11:5]', bin: '0000000', meaning: 'bits hauts = 0' },
                { bits: '24..20', name: 'rs2', bin: '00001', meaning: 'x1 = ra' },
                { bits: '19..15', name: 'rs1', bin: '00010', meaning: 'x2 = sp' },
                { bits: '14..12', name: 'funct3', bin: '010', meaning: '2 → sw' },
                { bits: '11..7', name: 'imm[4:0]', bin: '01100', meaning: 'bits bas = 12' },
                { bits: '6..0', name: 'opcode', bin: '0100011', meaning: '0x23 (S)' },
              ]}
            />
            <p className="text-xs font-mono pl-1">
              ⇒ imm = `0000000` || `01100` = +12 ⇒ <strong className="text-emerald-600 dark:text-emerald-400">sw ra, 12(sp)</strong>.
            </p>

            <BitFields
              caption="3) 0xff5ff0ef = 1 1111111010 1 11111111 00001 1101111 (Format J — opcode 0x6f)"
              fields={[
                { bits: '31', name: 'imm[20]', bin: '1', meaning: 'signe (−)' },
                { bits: '30..21', name: 'imm[10:1]', bin: '1111111010', meaning: 'bits 10..1' },
                { bits: '20', name: 'imm[11]', bin: '1', meaning: 'bit 11' },
                { bits: '19..12', name: 'imm[19:12]', bin: '11111111', meaning: 'bits 19..12' },
                { bits: '11..7', name: 'rd', bin: '00001', meaning: 'x1 = ra' },
                { bits: '6..0', name: 'opcode', bin: '1101111', meaning: '0x6f (jal)' },
              ]}
            />
            <p className="text-xs font-mono pl-1">
              ⇒ Réassemblage imm[20:0] (avec bit 0 implicite = 0) : `1 11111111 1 1111111010 0` → inverser + 1 = `000...0001100` = 12 ⇒ imm = −12 ⇒ <strong className="text-emerald-600 dark:text-emerald-400">jal ra, -12</strong> (saut 3 instructions avant).
            </p>
          </div>
        ),
      },
      {
        title: 'Question 4 — Encodage bit à bit des 4 instructions',
        body: (
          <div className="space-y-3">
            <ExTable
              compact
              monoCols={[0, 1, 2]}
              headers={['Instruction', 'Découpage binaire par champ (31..0)', 'Hexadécimal']}
              rows={[
                [
                  'sw ra, 20(sp)',
                  'imm[11:5]=0000000 | rs2(ra=1)=00001 | rs1(sp=2)=00010 | f3=010 | imm[4:0](20)=10100 | op=0100011',
                  '0x00112a23',
                ],
                [
                  'addi sp, sp, 32',
                  'imm(32)=000000100000 | rs1(sp=2)=00010 | f3=000 | rd(sp=2)=00010 | op=0010011',
                  '0x02010113',
                ],
                [
                  'srl a0, a0, a1',
                  'f7=0000000 | rs2(a1=11)=01011 | rs1(a0=10)=01010 | f3=101 | rd(a0=10)=01010 | op=0110011',
                  '0x00b55533',
                ],
                [
                  'bne t1, t2, debut',
                  'offset = −8 octets = 1_1_111111_1100_0 (13b) → [12]=1 | [10:5]=111111 | rs2(7)=00111 | rs1(6)=00110 | f3=001 | [4:1]=1100 | [11]=1 | op=1100011',
                  '0xfe731ce3',
                ],
              ]}
            />
            <p className="text-xs text-slate-600 dark:text-slate-400">
              <em>Vérification de l’offset de `bne` :</em> `debut:` est sur `addi`, suivi de `srl` (+4), puis `bne` (+8). Comme le saut relatif est calculé par rapport au PC de `bne`, le déplacement vaut <code className="font-mono font-bold">0 − 8 = −8 octets</code> !
            </p>
          </div>
        ),
      },
    ],
  },
  {
    id: 'td6-2',
    group: 'td6',
    moduleId: 'm5',
    ref: 'TD 6 · Ex 6.2',
    title: 'Machines à Pile (M₀) vs Accumulateur (M₁) vs Registres (M₂)',
    prompt: (
      <p>
        Écrire la séquence <code className="font-mono">A = B + C ; B = A + C ; D = A - B</code> pour les trois architectures <strong>M₀ (pile)</strong>, <strong>M₁ (accumulateur)</strong> et <strong>M₂ (registres)</strong> (variables A, B, C, D initialement en mémoire), puis comparer leur <strong>taille de code statique</strong> et leur <strong>nombre d’accès mémoire aux données</strong>.
      </p>
    ),
    steps: [
      {
        title: 'Question 1 — Les 3 programmes complets côte à côte',
        body: (
          <div className="grid gap-3 md:grid-cols-3">
            <ExCode
              label="M₀ — Pile (0 adresse)"
              code={`push B   # lit B
push C   # lit C
add      # B+C
pop  A   # écrit A

push A   # lit A
push C   # lit C
add      # A+C
pop  B   # écrit B

push A   # lit A
push B   # lit B
sub      # A-B
pop  D   # écrit D`}
            />
            <ExCode
              label="M₁ — Accumulateur (1 adr)"
              code={`load  B  # lit B
add   C  # lit C
store A  # écrit A

# acc vaut déjà A !
add   C  # lit C
store B  # écrit B

load  A  # lit A
sub   B  # lit B
store D  # écrit D`}
            />
            <ExCode
              label="M₂ — Registres (load/store)"
              code={`load  R1, B        # lit B
load  R2, C        # lit C
add   R3, R1, R2   # R3 = A
store R3, A        # écrit A

add   R1, R3, R2   # R1 = B
store R1, B        # écrit B

sub   R4, R3, R1   # R4 = D
store R4, D        # écrit D`}
            />
          </div>
        ),
      },
      {
        title: 'Question 2 — Tableau comparatif (Code statique & Accès mémoire)',
        body: (
          <div className="space-y-2.5">
            <ExTable
              centerCols={[1, 2]}
              monoCols={[1, 2]}
              headers={['Architecture', 'Nb d’instructions (code statique)', 'Accès mémoire aux données', 'Commentaire']}
              rows={[
                ['M₀ (Pile)', '12 instructions', '9 accès (6 push + 3 pop)', 'Code le plus long (instructions très courtes mais beaucoup de push/pop).'],
                ['M₁ (Accumulateur)', '8 instructions', '8 accès (2 load, 3 ALU-mem, 3 store)', 'Évite 1 load car A reste dans acc, mais ne retient qu’1 seule valeur.'],
                ['M₂ (Registres)', '8 instructions', '5 accès (2 load + 3 store) ★', 'Garde A, B, C en registres : réduit drastiquement le trafic RAM !'],
              ]}
            />
            <ResultBanner>
              La machine à registres M₂ (modèle RISC-V) minimise les accès mémoire (5 contre 8 ou 9), qui sont le principal goulot d’étranglement d’un CPU !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'td6-3',
    group: 'td6',
    moduleId: 'm5',
    ref: 'TD 6 · Ex 6.3',
    title: 'Ajout matériel de jal rd, Imm20 sur le chemin de données RISC-V mono-cycle',
    needsRiscv: true,
    prompt: (
      <p>
        1) Quels éléments (fils, MUX, signaux de contrôle) ajouter au chemin de données mono-cycle pour exécuter <code className="font-mono font-bold">jal rd, Imm20</code> ?<br />
        2) Étendre la table des signaux de contrôle (<code className="font-mono">add, sub, ori, lw, sw, beq</code>) avec la colonne <code className="font-mono">jal</code> et le nouveau signal <code className="font-mono">Jump</code>.
      </p>
    ),
    steps: [
      {
        title: 'Question 1 — Les 4 ajouts matériels précis',
        body: (
          <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm">
            <li><strong>Nouveau signal de contrôle `Jump`</strong> (vaut `1` uniquement pour `jal`, `0` pour toutes les autres).</li>
            <li><strong>Dans l’IFU (calcul du prochain PC) :</strong> extraire `Imm20`, l’étendre en signe et décaler de 1 bit (`SignExt(Imm20 &lt;&lt; 1)`), l’additionner à `PC`, puis ajouter un <strong>MUX 2→1 commandé par `Jump`</strong> après le MUX de branchement pour choisir cette adresse cible.</li>
            <li><strong>Sortir le bus `PC + 4`</strong> depuis l’IFU vers le chemin de Write-Back.</li>
            <li><strong>Étendre le MUX `MemtoReg` de 2 à 3 entrées (sélecteur passe sur 2 bits) :</strong> `00` = sortie ALU · `01` = sortie Mémoire (`lw`) · `10` = <strong>`PC + 4`</strong> (afin d’écrire l’adresse de retour dans `rd` avec `RegWr = 1`).</li>
          </ol>
        ),
      },
      {
        title: 'Question 2 — Table complète étendue des signaux de contrôle',
        body: (
          <ExTable
            compact
            centerCols={[1, 2, 3, 4, 5, 6, 7]}
            monoCols={[0, 1, 2, 3, 4, 5, 6, 7]}
            headers={['Signal', 'add', 'sub', 'ori', 'lw', 'sw', 'beq', 'jal (ajout)']}
            rows={[
              ['ALUSrc', '0', '0', '1', '1', '1', '0', 'X'],
              ['MemtoReg (2b)', '00 (ALU)', '00 (ALU)', '00 (ALU)', '01 (Mem)', 'XX', 'XX', '10 (PC+4)'],
              ['RegWr', '1', '1', '1', '1', '0', '0', '1 ★'],
              ['MemWr', '0', '0', '0', '0', '1', '0', '0'],
              ['Branch', '0', '0', '0', '0', '0', '1', '0'],
              ['Jump (ajout)', '0', '0', '0', '0', '0', '0', '1 ★'],
              ['ALUctr', 'Add', 'Sub', 'Or', 'Add', 'Add', 'Sub', 'X'],
            ]}
          />
        ),
      },
    ],
  },
];
