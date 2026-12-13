import React from 'react';
import { Cloze } from '../Cloze';
import {
  Callout,
  CodeBlock,
  MiniExercise,
  SectionHeading,
  SheetTable,
  SideBySideCode,
} from './SheetPrimitives';

export const SheetM6: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
    {/* 01 - Registres ABI */}
    <SectionHeading
      id="m6-regs"
      num="01"
      title="Registres & Conventions d’appel RISC-V (32 bits)"
      subtitle="Connaître exactement quel registre utiliser et qui doit le sauvegarder sur la pile."
    />

    <SheetTable
      headers={['Registres', 'Numéros', 'Rôle exact', 'Sauvegardé par la fonction appelée ?']}
      monoCols={[0, 1]}
      rows={[
        ['zero', 'x0', <Cloze key="r0" active={cloze}>Toujours égal à 0 (écriture ignorée)</Cloze>, '— (constante)'],
        ['ra', 'x1', <Cloze key="r1" active={cloze}>Return Address (adresse de retour de fonction)</Cloze>, 'OUI si non-feuille / récursive !'],
        ['sp', 'x2', <Cloze key="r2" active={cloze}>Stack Pointer (descend vers adresses basses : -4, -8, -16)</Cloze>, 'OUI (doit revenir à sa valeur initiale)'],
        ['a0 – a7', 'x10 – x17', <Cloze key="r3" active={cloze}>Arguments de fonction ; a0 (et a1) = valeur de retour</Cloze>, 'Non (caller-saved)'],
        ['t0 – t6', 'x5–7, x28–31', <Cloze key="r4" active={cloze}>Registres temporaires (calculs locaux)</Cloze>, 'Non (caller-saved)'],
        ['s0 – s11', 'x8–9, x18–27', <Cloze key="r5" active={cloze}>Registres sauvegardés (variables persistantes)</Cloze>, 'OUI (callee-saved : empiler si modifiés)'],
      ]}
    />

    {/* 02 - Antisèche des instructions */}
    <SectionHeading
      id="m6-inst"
      num="02"
      title="Antisèche complète des instructions RISC-V indispensables"
    />

    <SheetTable
      headers={['Catégorie', 'Instructions', 'Effet exact / Astuce']}
      monoCols={[1]}
      rows={[
        ['Arithmétique', 'add / sub / addi', 'add rd, rs1, rs2 (rd = rs1 + rs2) · addi rd, rs1, imm'],
        ['Bits & ×/÷ par 2ᵏ', 'slli / srai / andi / ori', 'slli ×2ᵏ · srai ÷2ᵏ (signé) · andi r, x, 1 (parité x % 2)'],
        ['Mémoire (int 4B)', 'la / lw / sw', 'la rd, label (adresse) · lw rd, off(base) · sw val, off(base)'],
        ['Mémoire (char 1B)', 'lb / sb', 'Lecture/écriture d’1 octet (offset = i × 1 au lieu de i × 4)'],
        ['Branchements', 'beq / bne / blt / bge', 'Saute si ==, !=, <, >= · Variantes vs 0 : beqz, bnez, blez, bgtz'],
        ['Sauts & Fonctions', 'j / jal / jalr / ret', 'jal ra, f (appelle f) · ret (= jalr zero, 0(ra))'],
        ['Pseudo-inst.', 'li / mv / nop', 'li rd, 42 (charge constante) · mv rd, rs (= addi rd, rs, 0)'],
      ]}
    />

    {/* 03 - Variables .data */}
    <SectionHeading
      id="m6-data"
      num="03"
      title="Déclarer et manipuler variables globales & tableaux (.data / .text)"
    />

    <CodeBlock
      label="RISC-V — Section .data et accès mémoire (.word = 4 octets, .byte = 1 octet)"
      langColor="text-emerald-300"
      code={`.data
x:      .word 42                # int x = 42;             (4 octets)
tab:    .word 10, 20, 30, 40    # int tab[4] = {10..40};  (4 × 4 = 16 octets)
lettre: .byte 'A'               # char lettre = 'A';      (1 octet)
msg:    .asciz "Bonjour"        # char msg[] = "Bonjour"; (terminée par '\\0')

.text
main:
    # 1. Lire variable globale (t0 = x) : TOUJOURS 2 étapes (la puis lw) !
    la t1, x            # t1 = ADRESSE de x
    lw t0, 0(t1)        # t0 = VALEUR à l'adresse t1 (42)

    # 2. Modifier variable globale (x = x + 1)
    addi t0, t0, 1      # t0 = 43
    sw t0, 0(t1)        # Attention à l'ordre : sw VALEUR, offset(ADRESSE) !

    # 3. Lire tab[2] : chaque int fait 4 octets -> offset = 2 * 4 = 8
    la t2, tab          # t2 = &tab[0]
    lw t3, 8(t2)        # t3 = tab[2] (vaut 30)

    # 4. Accès dynamique tab[i] quand l'indice i est dans t4 :
    slli t5, t4, 2      # t5 = i * 4 (décalage en octets)
    add  t5, t2, t5     # t5 = &tab[0] + 4*i = &tab[i]
    lw   t6, 0(t5)      # t6 = tab[i]`}
    />

    {/* 04 - Tous les patrons C++ -> RISC-V */}
    <SectionHeading
      id="m6-patrons"
      num="04"
      title="Les 7 patrons C++ → RISC-V côte à côte (à savoir écrire les yeux fermés)"
    />

    <div className="space-y-4">
      <SideBySideCode
        title="Patron 1 — Expressions arithmétiques sans mul ni div (TD 5 Ex 5.1)"
        cpp={`a0 = t0 - (t1 + t2);

a0 = 3 * t0;

a0 = 5 * t0;

a0 = (t0 + t1) / 8 + t2 % 2;`}
        asm={`add t3, t1, t2
sub a0, t0, t3

slli t1, t0, 1     # 2 * t0
add  a0, t1, t0    # 3 * t0

slli t1, t0, 2     # 4 * t0
add  a0, t1, t0    # 5 * t0

add  t3, t0, t1
srai t3, t3, 3     # ÷ 8 (2^3)
andi t4, t2, 1     # % 2 (LSB)
add  a0, t3, t4`}
      />

      <SideBySideCode
        title="Patron 2 — Condition if / else (TOUJOURS tester la condition inverse + j fin_si !)"
        cpp={`if (t0 == t1) {
    a0 = 1;
} else {
    a0 = 0;
}`}
        asm={`    bne t0, t1, sinon  # Condition INVERSE (!=)
    li a0, 1           # Bloc if
    j fin_si           # CRUCIAL : sauter le else !
sinon:
    li a0, 0           # Bloc else
fin_si:`}
        note={
          <>
            <strong>Tableau des conditions inverses :</strong>{' '}
            <code className="font-mono">== → bne</code> · <code className="font-mono">!= → beq</code> ·{' '}
            <code className="font-mono">&lt; → bge</code> · <code className="font-mono">&gt;= → blt</code> ·{' '}
            <code className="font-mono">&gt; → ble</code> · <code className="font-mono">&lt;= → bgt</code>.
          </>
        }
      />

      <SideBySideCode
        title="Patron 3 — Boucle while"
        cpp={`while (t0 < t1) {
    t0 = t0 + 1;
}`}
        asm={`debut_while:
    bge t0, t1, fin_while  # Si t0 >= t1, on sort
    addi t0, t0, 1         # Corps
    j debut_while          # Retour au test
fin_while:`}
      />

      <SideBySideCode
        title="Patron 4 — Boucle for sur tableau d’entiers (pointeur +4 octets)"
        cpp={`int sum = 0;
for (int i = 0; i < 10; ++i) {
    sum += tab[i];
}`}
        asm={`    li t0, 0            # sum = 0
    li t1, 0            # i = 0
    li t2, 10           # limite = 10
    la t3, tab          # t3 = &tab[i]
debut_for:
    bge t1, t2, fin_for # i >= 10 -> sortie
    lw t4, 0(t3)        # t4 = tab[i]
    add t0, t0, t4      # sum += tab[i]
    addi t3, t3, 4      # Pointeur +4 octets !
    addi t1, t1, 1      # ++i
    j debut_for
fin_for:`}
      />

      <SideBySideCode
        title="Patron 5 — Fonctions feuilles (aucun appel interne ⇒ PAS besoin de sauvegarder ra !)"
        cpp={`int impair(int x) {
    return x % 2;
}

int max2(int a, int b) {
    if (a > b) return a;
    return b;
}`}
        asm={`impair:                 # x dans a0
    andi a0, a0, 1      # bit de poids faible
    ret                 # retourne a0

max2:                   # a dans a0, b dans a1
    bge a0, a1, fin_max # si a >= b, a0 est déjà bon
    mv a0, a1           # sinon a0 = b
fin_max:
    ret`}
      />

      <SideBySideCode
        title="Patron 6 — Fonction non-feuille (Gestion de la pile sp)"
        cpp={`int ma_fonction(int x) {
    autre_f(x);
    return x;
}`}
        asm={`ma_fonction:
    addi sp, sp, -8     # 1. Réserve 2 mots (8 octets)
    sw ra, 4(sp)        # 2. Sauvegarde ra (écrasé par jal)
    sw a0, 0(sp)        # 3. Sauvegarde a0 (argument)

    jal ra, autre_f     # Appel (modifie ra et a0 !)

    lw a0, 0(sp)        # 4. Restaure a0
    lw ra, 4(sp)        # 5. Restaure ra
    addi sp, sp, 8      # 6. Libère la pile
    ret                 # 7. Retour (= jalr zero, 0(ra))`}
      />

      <SideBySideCode
        title="Patron 7 — Fonction RÉCURSIVE complète : factorielle(n)"
        cpp={`int fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}`}
        asm={`fact:                   # n dans a0
    li t0, 1
    ble a0, t0, cas_base # Si n <= 1 -> retourne 1

    # Prologue : sauvegarder ra et n (a0)
    addi sp, sp, -8
    sw ra, 4(sp)
    sw a0, 0(sp)

    addi a0, a0, -1     # argument = n - 1
    jal ra, fact        # appel récursif -> fact(n-1) dans a0

    # Épilogue : restaurer n dans t1 et ra
    lw t1, 0(sp)        # t1 = n d'origine
    lw ra, 4(sp)
    addi sp, sp, 8
    mul a0, t1, a0      # a0 = n * fact(n - 1)
    ret

cas_base:
    li a0, 1
    ret`}
        note="Remarque clé : on restaure le n sauvegardé dans `t1` (et pas dans `a0` !) pour ne pas écraser le résultat de `fact(n-1)` qui vient d’arriver dans `a0` !"
      />
    </div>

    <Callout type="trap" title="Les 4 erreurs classiques en RISC-V à éviter le jour J">
      <p>1. Confondre <code className="font-mono">la</code> (charge une <strong>adresse</strong>) et <code className="font-mono">lw</code> (lit une <strong>valeur</strong> en mémoire).</p>
      <p>2. Oublier le <code className="font-mono">× 4</code> pour parcourir un tableau de <code className="font-mono">.word</code> (<code className="font-mono">addi ptr, ptr, 4</code>).</p>
      <p>3. Oublier <code className="font-mono">j fin_si</code> à la fin du bloc <code className="font-mono">if</code> (sinon le bloc <code className="font-mono">else</code> s’exécute aussi !).</p>
      <p>4. Oublier de sauvegarder <code className="font-mono">ra</code> sur la pile avant un <code className="font-mono">jal</code> (boucle infinie au <code className="font-mono">ret</code> !).</p>
    </Callout>

    <MiniExercise
      title="Traduire int somme_pairs(int n) (somme de 2 + 4 + … jusqu'à n)"
      prompt={
        <p>
          Écrire la fonction feuille RISC-V <code className="font-mono">somme_pairs(int n)</code> (<code className="font-mono">n</code> dans <code className="font-mono">a0</code>) qui calcule la somme des entiers pairs de <code className="font-mono">0</code> à <code className="font-mono">n</code> inclus (<code className="font-mono">for (int i = 0; i &lt;= n; i += 2) s += i;</code>).
        </p>
      }
      solution={
        <CodeBlock
          code={`somme_pairs:            # n dans a0 (fonction feuille -> pas de pile)
    li t0, 0            # s = 0
    li t1, 0            # i = 0
boucle:
    bgt t1, a0, fin     # condition inverse de i <= n : si i > n -> fin
    add t0, t0, t1      # s += i
    addi t1, t1, 2      # i += 2
    j boucle
fin:
    mv a0, t0           # valeur de retour dans a0
    ret`}
          langColor="text-emerald-300"
        />
      }
    />
  </div>
);
