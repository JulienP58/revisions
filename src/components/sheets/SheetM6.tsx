import React from 'react';
import { Cloze } from '../Cloze';
import {
  Callout,
  CodeBlock,
  CourseBlock,
  KeyPointsList,
  MiniExercise,
  SectionHeading,
  SheetTable,
  SideBySideCode,
} from './SheetPrimitives';

export const SheetM6: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-10 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
    {/* 01 - Registres ABI */}
    <section className="space-y-5">
      <SectionHeading
        id="m6-regs"
        num="01"
        title="Registres et conventions d’appel ABI en RISC-V (32 bits)"
        subtitle="Savoir quel registre choisir pour chaque usage et respecter scrupuleusement les responsabilités de sauvegarde entre appelant et appelé."
      />

      <CourseBlock title="Pourquoi existe-t-il une convention d’appel (ABI) ?">
        <p>
          L’architecture <strong>RISC-V 32 bits (RV32I)</strong> met à disposition 32 registres généraux de 32 bits
          chacun, numérotés de <code className="font-mono">x0</code> à <code className="font-mono">x31</code>. Sur le
          plan purement matériel, presque tous ces registres sont identiques (seul <code className="font-mono">x0</code>{' '}
          est câblé en dur sur la constante 0). Pour permettre à plusieurs fonctions de s’appeler sans s’écraser
          mutuellement leurs données, la convention logicielle (<strong>ABI</strong>) attribue un nom symbolique et un
          rôle précis à chaque groupe de registres.
        </p>
        <p>
          La distinction la plus importante à retenir oppose les registres <strong>caller-saved</strong> (sauvegardés par
          l’appelant, comme <code className="font-mono">t0–t6</code> et <code className="font-mono">a0–a7</code> : une
          fonction appelée a le droit de les écraser librement) aux registres <strong>callee-saved</strong> (sauvegardés
          par la fonction appelée, comme <code className="font-mono">s0–s11</code> et <code className="font-mono">sp</code> :
          toute fonction qui les modifie doit les empiler dans son prologue et les restaurer à l’identique avant son{' '}
          <code className="font-mono">ret</code>).
        </p>
      </CourseBlock>

      <SheetTable
        headers={['Nom ABI', 'Numéros matériels', 'Rôle précis', 'Sauvegardé par la fonction appelée ?']}
        monoCols={[0, 1]}
        rows={[
          [
            'zero',
            'x0',
            <Cloze key="r0" active={cloze}>Toujours égal à la constante 0 (toute écriture dans zero est ignorée).</Cloze>,
            'Sans objet (registre constant)',
          ],
          [
            'ra',
            'x1',
            <Cloze key="r1" active={cloze}>Return Address : conserve l’adresse de retour déposée par jal.</Cloze>,
            'Oui, impérativement si la fonction appelle une autre fonction (non-feuille ou récursive).',
          ],
          [
            'sp',
            'x2',
            <Cloze key="r2" active={cloze}>Stack Pointer : sommet de la pile, qui grandit vers les adresses basses (−4, −8, −16).</Cloze>,
            'Oui (doit retrouver exactement sa valeur initiale avant le ret).',
          ],
          [
            'a0 – a7',
            'x10 – x17',
            <Cloze key="r3" active={cloze}>Passage des arguments d’appel ; a0 (et éventuellement a1) porte la valeur de retour.</Cloze>,
            'Non (caller-saved : la fonction appelée peut les modifier).',
          ],
          [
            't0 – t6',
            'x5–x7, x28–x31',
            <Cloze key="r4" active={cloze}>Registres temporaires destinés aux calculs locaux intermédiaires.</Cloze>,
            'Non (caller-saved : jamais garantis intacts après un appel jal).',
          ],
          [
            's0 – s11',
            'x8–x9, x18–x27',
            <Cloze key="r5" active={cloze}>Registres sauvegardés pour les variables locales qui doivent survivre aux appels.</Cloze>,
            'Oui (callee-saved : doivent être empilés puis restaurés si modifiés).',
          ],
        ]}
      />
    </section>

    {/* 02 - Antisèche des instructions */}
    <section className="space-y-5">
      <SectionHeading
        id="m6-inst"
        num="02"
        title="Panorama des instructions RISC-V indispensables"
        subtitle="Une architecture Load/Store : les calculs s’effectuent exclusivement sur des registres, jamais directement sur la mémoire."
      />

      <CourseBlock title="La philosophie Load/Store de RISC-V">
        <p>
          Contrairement aux architectures CISC (comme x86), RISC-V est une architecture <strong>Load/Store</strong> :
          seules les instructions de chargement (<code className="font-mono">lw</code>, <code className="font-mono">lb</code>)
          et de rangement (<code className="font-mono">sw</code>, <code className="font-mono">sb</code>) communiquent
          avec la mémoire vive. Toutes les opérations arithmétiques, logiques et de comparaison travaillent uniquement
          sur des registres (ou avec une constante immédiate sur 12 bits).
        </p>
      </CourseBlock>

      <SheetTable
        headers={['Famille', 'Instructions clés', 'Syntaxe et comportement exact']}
        monoCols={[1]}
        rows={[
          [
            'Arithmétique',
            'add / sub / addi',
            'add rd, rs1, rs2 calcule rd = rs1 + rs2 ; addi rd, rs1, imm ajoute une constante signée.',
          ],
          [
            'Bits et puissances de 2',
            'slli / srai / andi / ori',
            'slli multiplie par 2^k ; srai divise par 2^k (en conservant le signe) ; andi r, x, 1 extrait le bit de parité (x % 2).',
          ],
          [
            'Mémoire (entiers 4 octets)',
            'la / lw / sw',
            'la rd, label charge l’adresse du label ; lw rd, off(base) lit un mot ; sw val, off(base) écrit val à l’adresse base + off.',
          ],
          [
            'Mémoire (caractères 1 octet)',
            'lb / sb',
            'Lit ou écrit un seul octet en mémoire (le décalage vaut alors i × 1 au lieu de i × 4).',
          ],
          [
            'Branchements conditionnels',
            'beq / bne / blt / bge',
            'Saute vers l’étiquette si la comparaison est vraie (==, !=, <, >=). Variantes pratiques par rapport à 0 : beqz, bnez, blez, bgtz.',
          ],
          [
            'Sauts et appels de fonction',
            'j / jal / jalr / ret',
            'j saute sans retour ; jal ra, f enregistre PC + 4 dans ra puis saute à f ; ret revient à l’appelant (équivaut à jalr zero, 0(ra)).',
          ],
          [
            'Pseudo-instructions usuelles',
            'li / mv / nop',
            'li rd, 42 charge un entier immédiat ; mv rd, rs copie un registre (addi rd, rs, 0) ; nop ne fait rien (addi zero, zero, 0).',
          ],
        ]}
      />
    </section>

    {/* 03 - Variables .data */}
    <section className="space-y-5">
      <SectionHeading
        id="m6-data"
        num="03"
        title="Déclarer et manipuler des variables globales et des tableaux (.data et .text)"
        subtitle="Distinguer l’adresse d’une variable de sa valeur en mémoire, et convertir un indice de tableau en décalage en octets."
      />

      <CourseBlock title="Organisation de la mémoire et adressage à l’octet">
        <p>
          Un programme assembleur RISC-V est séparé en deux sections principales : la section{' '}
          <code className="font-mono">.data</code> déclare les données statiques (variables globales, tableaux, chaînes
          de caractères), tandis que la section <code className="font-mono">.text</code> contient le code exécutable.
          Comme la mémoire est <strong>adressée à l’octet</strong> et qu’un entier (<code className="font-mono">.word</code>)
          occupe 4 octets consécutifs, l’élément d’indice <code className="font-mono">i</code> d’un tableau{' '}
          <code className="font-mono">tab</code> se situe toujours à l’adresse{' '}
          <code className="font-mono">&amp;tab[0] + 4 × i</code> (calculée efficacement par un décalage à gauche{' '}
          <code className="font-mono">slli</code> de 2 bits).
        </p>
      </CourseBlock>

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
    # 1. Lire une variable globale (t0 = x) : toujours 2 étapes (la puis lw)
    la t1, x            # t1 = ADRESSE de x
    lw t0, 0(t1)        # t0 = VALEUR lue à l'adresse t1 (42)

    # 2. Modifier une variable globale (x = x + 1)
    addi t0, t0, 1      # t0 = 43
    sw t0, 0(t1)        # Attention à l'ordre : sw VALEUR, offset(ADRESSE)

    # 3. Accès statique tab[2] : chaque int fait 4 octets -> décalage = 2 * 4 = 8
    la t2, tab          # t2 = &tab[0]
    lw t3, 8(t2)        # t3 = tab[2] (vaut 30)

    # 4. Accès dynamique tab[i] lorsque l'indice i est dans t4 :
    slli t5, t4, 2      # t5 = i * 4 (décalage en octets)
    add  t5, t2, t5     # t5 = &tab[0] + 4*i = &tab[i]
    lw   t6, 0(t5)      # t6 = tab[i]`}
      />
    </section>

    {/* 04 - Tous les patrons C++ -> RISC-V */}
    <section className="space-y-5">
      <SectionHeading
        id="m6-patrons"
        num="04"
        title="Les 7 patrons de traduction C++ → RISC-V à connaître parfaitement"
        subtitle="De l’expression arithmétique simple jusqu’à la fonction récursive complète gérant son cadre de pile."
      />

      <CourseBlock title="Pourquoi inverse-t-on toujours les conditions dans les if et les boucles ?">
        <p>
          En assembleur, les instructions s’exécutent naturellement les unes à la suite des autres. Pour traduire un
          bloc <code className="font-mono">if (condition) &#123; bloc_vrai &#125;</code> sans saut inutile lorsque la
          condition est vraie, on teste systématiquement la <strong>condition inverse</strong> afin de <em>sauter
          par-dessus</em> le bloc <code className="font-mono">if</code> lorsqu’elle est fausse. La même logique
          s’applique aux boucles <code className="font-mono">while</code> et <code className="font-mono">for</code> :
          en tête de boucle, on teste la condition de <strong>sortie</strong> (inverse de la condition de maintien), et
          en fin de corps on revient au début grâce à un saut inconditionnel <code className="font-mono">j</code>.
        </p>
      </CourseBlock>

      <div className="space-y-4">
        <SideBySideCode
          title="Patron 1 — Expressions arithmétiques sans mul ni div (TD 5, exercice 5.1)"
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
srai t3, t3, 3     # division signée par 8 (2^3)
andi t4, t2, 1     # reste modulo 2 (bit de poids faible)
add  a0, t3, t4`}
        />

        <SideBySideCode
          title="Patron 2 — Alternative if / else (condition inverse et saut j fin_si)"
          cpp={`if (t0 == t1) {
    a0 = 1;
} else {
    a0 = 0;
}`}
          asm={`    bne t0, t1, sinon  # Condition INVERSE (!=)
    li a0, 1           # Bloc if
    j fin_si           # Indispensable pour sauter le bloc else
sinon:
    li a0, 0           # Bloc else
fin_si:`}
          note={
            <>
              <strong>Correspondance des conditions inverses :</strong>{' '}
              <code className="font-mono">==</code> devient <code className="font-mono">bne</code>,{' '}
              <code className="font-mono">!=</code> devient <code className="font-mono">beq</code>,{' '}
              <code className="font-mono">&lt;</code> devient <code className="font-mono">bge</code>,{' '}
              <code className="font-mono">&gt;=</code> devient <code className="font-mono">blt</code>,{' '}
              <code className="font-mono">&gt;</code> devient <code className="font-mono">ble</code>, et{' '}
              <code className="font-mono">&lt;=</code> devient <code className="font-mono">bgt</code>.
            </>
          }
        />

        <SideBySideCode
          title="Patron 3 — Boucle while"
          cpp={`while (t0 < t1) {
    t0 = t0 + 1;
}`}
          asm={`debut_while:
    bge t0, t1, fin_while  # Si t0 >= t1, on sort de la boucle
    addi t0, t0, 1         # Corps de la boucle
    j debut_while          # Retour au test en tête
fin_while:`}
        />

        <SideBySideCode
          title="Patron 4 — Boucle for sur un tableau d’entiers (avancement par pas de +4 octets)"
          cpp={`int sum = 0;
for (int i = 0; i < 10; ++i) {
    sum += tab[i];
}`}
          asm={`    li t0, 0            # sum = 0
    li t1, 0            # i = 0
    li t2, 10           # borne = 10
    la t3, tab          # t3 = pointeur courant &tab[i]
debut_for:
    bge t1, t2, fin_for # si i >= 10, sortie de boucle
    lw t4, 0(t3)        # t4 = tab[i]
    add t0, t0, t4      # sum += tab[i]
    addi t3, t3, 4      # avance le pointeur de 4 octets (un mot)
    addi t1, t1, 1      # ++i
    j debut_for
fin_for:`}
        />

        <SideBySideCode
          title="Patron 5 — Fonctions feuilles (aucun appel interne, donc aucune pile à allouer)"
          cpp={`int impair(int x) {
    return x % 2;
}

int max2(int a, int b) {
    if (a > b) return a;
    return b;
}`}
          asm={`impair:                 # argument x dans a0
    andi a0, a0, 1      # conserve uniquement le bit de poids faible
    ret                 # retourne le résultat dans a0

max2:                   # a dans a0, b dans a1
    bge a0, a1, fin_max # si a >= b, a0 contient déjà le maximum
    mv a0, a1           # sinon on copie b dans a0
fin_max:
    ret`}
        />

        <SideBySideCode
          title="Patron 6 — Fonction non-feuille (prologue et épilogue sur la pile sp)"
          cpp={`int ma_fonction(int x) {
    autre_f(x);
    return x;
}`}
          asm={`ma_fonction:
    addi sp, sp, -8     # 1. Réserve 2 mots (8 octets) sur la pile
    sw ra, 4(sp)        # 2. Sauvegarde ra (qui sera écrasé par jal)
    sw a0, 0(sp)        # 3. Sauvegarde a0 (argument x à réutiliser après)

    jal ra, autre_f     # Appel de sous-fonction (écrase ra et a0)

    lw a0, 0(sp)        # 4. Restaure la valeur initiale de x dans a0
    lw ra, 4(sp)        # 5. Restaure l'adresse de retour ra
    addi sp, sp, 8      # 6. Libère exactement les 8 octets réservés
    ret                 # 7. Retourne à l'appelant (= jalr zero, 0(ra))`}
        />

        <SideBySideCode
          title="Patron 7 — Fonction récursive complète : factorielle(n)"
          cpp={`int fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}`}
          asm={`fact:                   # n reçu dans a0
    li t0, 1
    ble a0, t0, cas_base # Si n <= 1, branche vers le cas de base

    # Prologue : sauvegarder ra et la valeur locale n (a0)
    addi sp, sp, -8
    sw ra, 4(sp)
    sw a0, 0(sp)

    addi a0, a0, -1     # prépare l'argument n - 1 dans a0
    jal ra, fact        # appel récursif -> fact(n - 1) revient dans a0

    # Épilogue : restaurer n dans t1 (surtout pas dans a0 !) et ra
    lw t1, 0(sp)        # t1 = valeur d'origine de n
    lw ra, 4(sp)
    addi sp, sp, 8
    mul a0, t1, a0      # a0 = n * fact(n - 1)
    ret

cas_base:
    li a0, 1
    ret`}
          note={
            <>
              <strong>Point critique sur l’épilogue :</strong> on restaure l’ancienne valeur de <code className="font-mono">n</code>{' '}
              dans <code className="font-mono">t1</code> (et surtout pas dans <code className="font-mono">a0</code>),
              afin de ne pas écraser le résultat de <code className="font-mono">fact(n - 1)</code> qui vient tout juste
              d’être renvoyé dans <code className="font-mono">a0</code> !
            </>
          }
        />
      </div>

      <KeyPointsList
        title="Les 4 erreurs les plus fréquentes en assembleur RISC-V à éviter le jour de l’examen"
        ordered
        items={[
          {
            lead: 'Confondre la et lw',
            text: (
              <span>
                L’instruction <code className="font-mono">la</code> charge une <strong>adresse</strong> en mémoire,
                tandis que <code className="font-mono">lw</code> lit la <strong>valeur</strong> stockée à cette
                adresse.
              </span>
            ),
          },
          {
            lead: 'Oublier le pas de 4 octets sur les tableaux d’entiers',
            text: (
              <span>
                Un tableau de <code className="font-mono">.word</code> avance de 4 octets par élément (
                <code className="font-mono">addi ptr, ptr, 4</code> ou décalage <code className="font-mono">slli</code>{' '}
                de 2 bits), jamais de +1.
              </span>
            ),
          },
          {
            lead: 'Oublier j fin_si à la fin d’une branche if',
            text: (
              <span>
                Sans ce saut inconditionnel avant l’étiquette <code className="font-mono">sinon:</code>, le processeur
                poursuit séquentiellement et exécute aussi le bloc <code className="font-mono">else</code>.
              </span>
            ),
          },
          {
            lead: 'Oublier d’empiler ra avant un appel jal',
            text: (
              <span>
                L’instruction <code className="font-mono">jal</code> écrase automatiquement{' '}
                <code className="font-mono">ra</code> : si vous ne l’avez pas sauvegardé sur la pile, le{' '}
                <code className="font-mono">ret</code> final boucle indéfiniment sur la même instruction.
              </span>
            ),
          },
        ]}
      />

      <Callout type="tip" title="Astuce de relecture rapide pour toute fonction RISC-V">
        <p>
          Vérifiez systématiquement la symétrie de votre pile : chaque <code className="font-mono">addi sp, sp, -K</code>{' '}
          en entrée doit avoir son exact opposé <code className="font-mono">addi sp, sp, +K</code> sur chaque chemin de
          sortie avant <code className="font-mono">ret</code>, et chaque registre sauvegardé au prologue doit être relu
          au même décalage à l’épilogue.
        </p>
      </Callout>

      <MiniExercise
        title="Traduire la fonction int somme_pairs(int n) en RISC-V"
        prompt={
          <p>
            Écrivez en assembleur RISC-V la fonction feuille <code className="font-mono">somme_pairs(int n)</code>{' '}
            (avec <code className="font-mono">n</code> reçu dans <code className="font-mono">a0</code>) qui calcule la
            somme des entiers pairs compris entre <code className="font-mono">0</code> et{' '}
            <code className="font-mono">n</code> inclus, correspondant à{' '}
            <code className="font-mono">for (int i = 0; i &lt;= n; i += 2) s += i;</code>.
          </p>
        }
        solution={
          <CodeBlock
            code={`somme_pairs:            # n dans a0 (fonction feuille -> aucune sauvegarde de pile requise)
    li t0, 0            # s = 0
    li t1, 0            # i = 0
boucle:
    bgt t1, a0, fin     # condition inverse de (i <= n) : si i > n, on sort
    add t0, t0, t1      # s += i
    addi t1, t1, 2      # i += 2
    j boucle
fin:
    mv a0, t0           # place le résultat final dans a0
    ret`}
            langColor="text-emerald-300"
          />
        }
      />
    </section>
  </div>
);
