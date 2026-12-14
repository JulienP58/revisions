import React from 'react';
import { MathFormula } from '../MathText';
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

export const SheetM2: React.FC<{ cloze: boolean; onOpenCalc?: () => void }> = ({
  cloze,
  onOpenCalc,
}) => (
  <div className="space-y-8 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
    {/* 01 - Bases & Conversions */}
    <SectionHeading
      id="m2-bases"
      num="01"
      title="Numération positionnelle, conversions rapides et parité en base impaire"
      subtitle="Passer instantanément du binaire à l’octal ou à l’hexadécimal, et maîtriser le théorème de parité en base 3."
    />

    <CourseBlock title="Pourquoi l’informatique jongle entre bases 2, 8 et 16">
      <p>
        Au niveau physique, un circuit numérique ne distingue que deux niveaux de tension (0 ou 1) :
        toute information y est donc codée en <strong>base 2 (binaire)</strong>. Dans un système de
        numération positionnelle en base <MathFormula tex="b" />, un entier écrit{' '}
        <MathFormula tex="(d_k \dots d_1 d_0)_b" /> représente la somme pondérée{' '}
        <MathFormula tex="\sum_{i=0}^{k} d_i \cdot b^i" />. Comme l’écriture binaire devient vite
        illisible pour l’être humain sur 32 ou 64 bits, les informaticiens utilisent les bases{' '}
        <strong>8 (octal)</strong> et <strong>16 (hexadécimal)</strong> : parce que{' '}
        <MathFormula tex="8 = 2^3" /> et <MathFormula tex="16 = 2^4" />, chaque chiffre octal
        condense exactement 3 bits et chaque chiffre hexadécimal condense exactement 4 bits, sans
        aucun calcul intermédiaire en base 10.
      </p>
      <p>
        La numération positionnelle cache aussi un piège célèbre en examen : le{' '}
        <strong>test de parité</strong>. En base paire (2, 10 ou 16), toutes les puissances{' '}
        <MathFormula tex="b^i" /> pour <MathFormula tex="i \ge 1" /> sont paires, de sorte que seul
        le dernier chiffre <MathFormula tex="d_0" /> décide si le nombre est pair ou impair. En
        revanche, dans une <strong>base impaire</strong> comme la base 3, toute puissance de 3 est
        impaire (<MathFormula tex="3^i \equiv 1 \pmod 2" />). Chaque chiffre pèse donc de la même
        manière modulo 2 : le nombre est pair si et seulement si la somme de tous ses chiffres est
        paire !
      </p>
    </CourseBlock>

    <KeyPointsList
      title="Règles de conversion et critères de parité à connaître par cœur"
      items={[
        {
          lead: 'Binaire vers Octal (base 8)',
          text: (
            <>
              Regroupez les bits par paquets de{' '}
              <Cloze active={cloze}>
                <strong>3 bits</strong>
              </Cloze>{' '}
              en partant de la droite (<MathFormula tex="2^3 = 8" />), puis complétez éventuellement
              le paquet le plus à gauche avec des zéros.
            </>
          ),
        },
        {
          lead: 'Binaire vers Hexadécimal (base 16)',
          text: (
            <>
              Regroupez les bits par paquets de{' '}
              <Cloze active={cloze}>
                <strong>4 bits</strong>
              </Cloze>{' '}
              en partant de la droite (<MathFormula tex="2^4 = 16" />), et traduisez chaque quartet
              à l’aide des chiffres 0 à 9 et des lettres A à F.
            </>
          ),
        },
        {
          lead: 'Base 10 vers une base b quelconque',
          text: (
            <>
              Effectuez des divisions euclidiennes successives par <MathFormula tex="b" /> jusqu’à
              obtenir un quotient nul, puis lisez les restes de{' '}
              <Cloze active={cloze}>
                <strong>bas en haut</strong>
              </Cloze>{' '}
              (le dernier reste obtenu est le chiffre de poids fort).
            </>
          ),
        },
        {
          lead: 'Parité en base paire (2, 10, 16)',
          text: (
            <>
              Un entier écrit en base paire est pair si et seulement si{' '}
              <Cloze active={cloze}>
                son dernier chiffre <MathFormula tex="d_0" /> est pair
              </Cloze>{' '}
              (en binaire, cela revient simplement à vérifier que <MathFormula tex="d_0 = 0" />).
            </>
          ),
        },
        {
          lead: 'Parité en base impaire (base 3, 5, 7…)',
          text: (
            <>
              Puisque <MathFormula tex="3^k \equiv 1 \pmod 2" />, un entier écrit en base impaire
              est pair si et seulement si{' '}
              <Cloze active={cloze}>
                <strong>
                  la somme de ses chiffres <MathFormula tex="\sum d_i" /> est paire
                </strong>
              </Cloze>
              .
            </>
          ),
        },
      ]}
    />

    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
      Le tableau ci-dessous rassemble les 16 correspondances entre décimal, binaire sur 4 bits et
      hexadécimal. Le connaître par cœur fait gagner un temps précieux dans tous les exercices de
      codage, d’adresses mémoire et d’UTF-8.
    </p>

    {/* Reference 0..15 table */}
    <SheetTable
      headers={[
        'Décimal',
        'Binaire',
        'Hexa',
        'Décimal',
        'Binaire',
        'Hexa',
        'Décimal',
        'Binaire',
        'Hexa',
        'Décimal',
        'Binaire',
        'Hexa',
      ]}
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
      title="Convertir en octal et hexadécimal, passer 45 en binaire et tester la parité en base 3"
      prompt={
        <p>
          1) Convertir <code className="font-mono font-bold">11010110₂</code> en hexadécimal et en
          octal. 2) Convertir <code className="font-mono font-bold">45₁₀</code> en binaire. 3) Sans
          le convertir en base 10, déterminer si <code className="font-mono font-bold">(21201)₃</code>{' '}
          est pair ou impair.
        </p>
      }
    >
      <ol className="list-decimal pl-5 space-y-2">
        <li>
          <strong>De la base 2 vers l’hexadécimal :</strong> on découpe en deux paquets de 4 bits
          depuis la droite : <code className="font-mono">1101 | 0110</code>. Le premier paquet vaut
          13 (chiffre <strong>D</strong>) et le second vaut <strong>6</strong>. On obtient donc{' '}
          <code className="font-mono font-bold">0xD6</code>.
        </li>
        <li>
          <strong>De la base 2 vers l’octal :</strong> on découpe en paquets de 3 bits depuis la
          droite en ajoutant un zéro non significatif à gauche :{' '}
          <code className="font-mono">011 | 010 | 110</code>. Ces trois groupes valent
          respectivement 3, 2 et 6, ce qui donne{' '}
          <code className="font-mono font-bold">(326)₈</code>.
        </li>
        <li>
          <strong>De la base 10 vers le binaire (45₁₀) :</strong> on divise successivement par 2 en
          notant chaque reste : 45 = 2 × 22 + <strong>1</strong> ; 22 = 2 × 11 + <strong>0</strong>{' '}
          ; 11 = 2 × 5 + <strong>1</strong> ; 5 = 2 × 2 + <strong>1</strong> ; 2 = 2 × 1 +{' '}
          <strong>0</strong> ; 1 = 2 × 0 + <strong>1</strong>. En lisant les restes de bas en haut,
          on obtient <code className="font-mono font-bold">101101₂</code> (vérification : 32 + 8 +
          4 + 1 = 45).
        </li>
        <li>
          <strong>Parité en base 3 :</strong> comme la base 3 est impaire, on additionne les
          chiffres de <code className="font-mono">(21201)₃</code> :{' '}
          <MathFormula tex="2 + 1 + 2 + 0 + 1 = 6" />. La somme est paire, donc le nombre est{' '}
          <strong>pair</strong> ! (Vérification :{' '}
          <MathFormula tex="2 \times 81 + 1 \times 27 + 2 \times 9 + 0 \times 3 + 1 = 208" />, qui
          est bien pair malgré son dernier chiffre égal à 1.)
        </li>
      </ol>
    </WorkedExample>

    {/* 02 - Entiers signés */}
    <SectionHeading
      id="m2-signes"
      num="02"
      title="Représentation des entiers signés sur n bits et complément à 2"
      subtitle="Comprendre pourquoi le complément à 2 s’est imposé dans tous les processeurs modernes."
    />

    <CourseBlock title="Quel problème résout le complément à 2 ?">
      <p>
        Pour représenter des entiers négatifs sur <MathFormula tex="n" /> bits, la première idée qui
        vient à l’esprit consiste à réserver le bit de poids fort pour le signe (0 pour positif, 1
        pour négatif) et les <MathFormula tex="n - 1" /> autres bits pour la valeur absolue : c’est
        le codage <strong>Signe + Valeur absolue</strong>. Mais cette approche présente deux défauts
        majeurs pour le matériel : le nombre zéro possède deux codages distincts (+0 et −0), ce qui
        complique les tests d’égalité, et surtout l’addition d’un positif et d’un négatif impose de
        construire un soustracteur séparé.
      </p>
      <p>
        Le <strong>complément à 2</strong> élimine ces deux défauts d’un seul coup. Dans ce codage,
        le bit de poids fort porte un poids négatif égal à <MathFormula tex="-2^{n-1}" />, tandis
        que tous les autres bits conservent leurs poids positifs habituels. Résultat : zéro possède
        une unique représentation (tous les bits à 0), l’intervalle devient légèrement asymétrique
        (<MathFormula tex="[-2^{n-1} ; 2^{n-1} - 1]" />), et surtout la soustraction{' '}
        <MathFormula tex="A - B" /> se réalise exactement comme une addition binaire ordinaire{' '}
        <MathFormula tex="A + (-B)" /> avec le même circuit additionneur que les entiers non signés.
        Enfin, le codage par <strong>excès à K</strong> (décalage systématique de{' '}
        <MathFormula tex="+K" />) est également utilisé dans les formats flottants (exposant IEEE
        754) parce qu’il préserve l’ordre naturel des comparaisons bit à bit.
      </p>
    </CourseBlock>

    <SheetTable
      headers={[
        'Type de codage (n bits)',
        'Intervalle sur 8 bits',
        'Nombre de zéros',
        'Codage de +12 (8 bits)',
        'Codage de −12 (8 bits)',
      ]}
      monoCols={[1, 3, 4]}
      rows={[
        ['Entier non signé', '[0 ; 255]  (0 à 2ⁿ − 1)', '1 seul (0000 0000)', '0000 1100', 'Impossible'],
        [
          'Signe + Valeur absolue',
          '[−127 ; +127]',
          '2 (+0 et −0)',
          '0000 1100',
          '1000 1100',
        ],
        ['Complément à 2', '[−128 ; +127]', '1 seul (0000 0000)', '0000 1100', '1111 0100'],
        [
          'Excès à K = 128',
          '[−128 ; +127] (code x + 128)',
          '1 seul (1000 0000)',
          '1000 1100 (soit 140)',
          '0111 0100 (soit 116)',
        ],
      ]}
    />

    <WorkedExample
      tag="Exemple 2 · Astuce Complément à 2"
      title="Calculer −12, −40 et −1 sur 8 bits sans poser d’addition"
      prompt={
        <p>
          À partir des écritures binaires de <strong>+12</strong> (
          <code className="font-mono">0000 1100</code>), <strong>+40</strong> (
          <code className="font-mono">0010 1000</code>) et <strong>+1</strong> (
          <code className="font-mono">0000 0001</code>), déterminer le codage de{' '}
          <strong>−12</strong>, <strong>−40</strong> et <strong>−1</strong> en complément à 2 sur
          8 bits.
        </p>
      }
    >
      <p>
        La définition algébrique consiste à inverser tous les bits (complément à 1) puis à ajouter
        1. En pratique, l’astuce suivante donne exactement le même résultat en deux secondes, sans
        risque d’erreur de retenue : partez de la <strong>droite</strong>, recopiez tels quels tous
        les bits jusqu’au{' '}
        <Cloze active={cloze}>
          <strong>premier <code className="font-mono">1</code> inclus</strong>
        </Cloze>
        , puis <strong>inversez</strong> tous les bits situés à sa gauche.
      </p>
      <div className="space-y-1.5 font-mono text-xs bg-white dark:bg-zinc-900 rounded-xl p-3.5 border border-zinc-200 dark:border-zinc-800">
        <p>
          +12 = <span className="text-amber-600 dark:text-amber-400">0000 1</span>
          <span className="text-emerald-600 dark:text-emerald-400 font-bold">100</span>{' '}
          &nbsp;→&nbsp; -12 ={' '}
          <span className="text-amber-600 dark:text-amber-400 font-bold">1111 0</span>
          <span className="text-emerald-600 dark:text-emerald-400 font-bold">100</span>
        </p>
        <p>
          +40 = <span className="text-amber-600 dark:text-amber-400">0010 </span>
          <span className="text-emerald-600 dark:text-emerald-400 font-bold">1000</span>{' '}
          &nbsp;→&nbsp; -40 ={' '}
          <span className="text-amber-600 dark:text-amber-400 font-bold">1101 </span>
          <span className="text-emerald-600 dark:text-emerald-400 font-bold">1000</span>
        </p>
        <p>
          {' '}
          +1 = <span className="text-amber-600 dark:text-amber-400">0000 000</span>
          <span className="text-emerald-600 dark:text-emerald-400 font-bold">1</span>{' '}
          &nbsp;→&nbsp; -1 ={' '}
          <span className="text-amber-600 dark:text-amber-400 font-bold">1111 111</span>
          <span className="text-emerald-600 dark:text-emerald-400 font-bold">1</span> (0xFF)
        </p>
      </div>
      <p className="text-xs text-zinc-600 dark:text-zinc-400">
        <em>Vérification directe d’un entier négatif en complément à 2 :</em> le bit de poids fort
        vaut <MathFormula tex="-2^{n-1}" /> (soit <strong>−128</strong> sur 8 bits) et tous les
        autres bits s’additionnent positivement. Ainsi,{' '}
        <code className="font-mono">1111 0100</code> vaut bien{' '}
        <MathFormula tex="-128 + 64 + 32 + 16 + 4 = -12" />.
      </p>
    </WorkedExample>

    {/* 03 - Flags ALU */}
    <SectionHeading
      id="m2-flags"
      num="03"
      title="Les drapeaux de l’ALU (ZF, SF, CF, OF) après une addition"
      subtitle="L’ALU exécute exactement la même addition binaire en signé et en non-signé : seuls les drapeaux consultés changent."
    />

    <CourseBlock title="Comment le processeur détecte un débordement">
      <p>
        Une idée fondamentale à retenir en architecture est que l’unité arithmétique et logique
        (ALU) <strong>ne sait pas</strong> si les deux octets qu’elle additionne représentent des
        entiers non signés (par exemple un indice de tableau) ou des entiers signés en complément à
        2 (par exemple une température). Elle réalise une unique addition binaire sur{' '}
        <MathFormula tex="n" /> bits, puis met automatiquement à jour quatre bits indicateurs appelés{' '}
        <strong>drapeaux</strong> (<em>flags</em>).
      </p>
      <p>
        C’est ensuite le compilateur qui, sachant le type des variables manipulées, choisit le bon
        drapeau pour détecter un dépassement de capacité : le drapeau de retenue{' '}
        <code className="font-mono font-bold">CF</code> signale un débordement en{' '}
        <strong>non signé</strong> (le résultat dépasse <MathFormula tex="2^n - 1" />), tandis que
        le drapeau de débordement <code className="font-mono font-bold">OF</code> signale un
        débordement en <strong>signé (complément à 2)</strong>, c’est-à-dire lorsque la somme de
        deux nombres positifs produit un résultat négatif ou que la somme de deux nombres négatifs
        produit un résultat positif.
      </p>
    </CourseBlock>

    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {[
        {
          f: 'ZF',
          name: 'Zero Flag (drapeau zéro)',
          rule: 'Vaut 1 si tous les bits du résultat sur n bits sont égaux à 0 (0000 0000).',
        },
        {
          f: 'SF',
          name: 'Sign Flag (drapeau de signe)',
          rule: 'Recopie le bit de poids fort (bit 7 sur 8 bits) : vaut 1 si le résultat signé est négatif.',
        },
        {
          f: 'CF',
          name: 'Carry Flag (retenue sortante)',
          rule: 'Vaut 1 lorsqu’une retenue sort du bit de poids fort : signale un débordement en non-signé.',
        },
        {
          f: 'OF',
          name: 'Overflow Flag (débordement signé)',
          rule: 'Vaut 1 si deux positifs donnent un négatif ou si deux négatifs donnent un positif (débordement en complément à 2).',
        },
      ].map((x) => (
        <div
          key={x.f}
          className="rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/75 dark:bg-zinc-900/60 p-4 space-y-1.5"
        >
          <p className="font-mono text-base font-extrabold text-sky-600 dark:text-sky-400">{x.f}</p>
          <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">{x.name}</p>
          <p className="text-xs leading-relaxed">
            <Cloze active={cloze}>{x.rule}</Cloze>
          </p>
        </div>
      ))}
    </div>

    <WorkedExample
      tag="Exemple 3 · 3 Cas Pièges ALU"
      title="Déterminer CF, OF, SF et ZF sur trois additions 8 bits caractéristiques"
      prompt={
        <p>
          Effectuer sur 8 bits les trois additions{' '}
          <code className="font-mono">0110 0000 + 0100 0000</code>,{' '}
          <code className="font-mono">1100 1000 + 0110 0100</code> et{' '}
          <code className="font-mono">1000 0000 + 1000 0000</code>. Pour chacune, déterminer les
          drapeaux <strong>CF, OF, SF, ZF</strong> et préciser s’il y a débordement en non-signé
          et/ou en signé (complément à 2).
        </p>
      }
    >
      <SheetTable
        headers={[
          'Addition sur 8 bits',
          'Résultat 8 bits',
          'Interprétation non signée',
          'Interprétation signée (C2)',
          'CF / OF / SF / ZF',
        ]}
        monoCols={[0, 1, 4]}
        rows={[
          [
            '0110 0000 + 0100 0000',
            '1010 0000',
            '96 + 64 = 160 (valide, ≤ 255)',
            '+96 + (+64) = +160 > 127 (débordement !)',
            'CF=0, OF=1, SF=1, ZF=0',
          ],
          [
            '1100 1000 + 0110 0100',
            '0010 1100',
            '200 + 100 = 300 > 255 (débordement !)',
            '−56 + (+100) = +44 (valide)',
            'CF=1, OF=0, SF=0, ZF=0',
          ],
          [
            '1000 0000 + 1000 0000',
            '0000 0000',
            '128 + 128 = 256 > 255 (débordement !)',
            '−128 + (−128) = −256 (débordement !)',
            'CF=1, OF=1, SF=0, ZF=1',
          ],
        ]}
      />
      <p className="text-xs leading-relaxed">
        <strong>Règle d’or pour le drapeau OF :</strong> si les deux opérandes additionnés sont de{' '}
        <strong>signes opposés</strong> (un positif et un négatif), leur somme reste forcément
        comprise entre les deux et ne peut <strong>jamais</strong> sortir de l’intervalle : on a
        donc <code className="font-mono font-bold">OF = 0</code> de façon garantie. Sur le plan
        matériel, l’ALU calcule d’ailleurs <MathFormula tex="\text{OF} = c_{n-1} \oplus c_n" /> (OU
        exclusif entre la retenue entrante et la retenue sortante du bit de signe).
      </p>
    </WorkedExample>

    {/* 04 - UTF-8 */}
    <SectionHeading
      id="m2-utf8"
      num="04"
      title="Codage des caractères en UTF-8 (de 1 à 4 octets)"
      subtitle="Comment représenter tous les alphabets du monde tout en restant 100 % compatible avec l’ASCII historique."
    />

    <CourseBlock title="Principe du codage à longueur variable UTF-8">
      <p>
        Le code ASCII historique, défini sur 7 bits, ne permet de coder que 128 caractères
        (l’alphabet anglais non accentué, les chiffres et quelques signes de contrôle). Le standard{' '}
        <strong>Unicode</strong> attribue un identifiant numérique unique appelé{' '}
        <strong>point de code</strong> (noté <code className="font-mono">U+XXXX</code>) à plus
        d’un million de caractères issus de toutes les écritures humaines et des emojis.
      </p>
      <p>
        Plutôt que de stocker chaque caractère sur 4 octets fixes (ce qui quadruplerait le poids des
        textes occidentaux), <strong>UTF-8</strong> utilise un codage de longueur variable compris
        entre 1 et 4 octets. Tout caractère ASCII commence par le bit{' '}
        <code className="font-mono">0</code> et tient sur 1 seul octet : un fichier ASCII valide est
        donc automatiquement un fichier UTF-8 valide. Pour un caractère multi-octets, le nombre de
        bits <code className="font-mono">1</code> au début du premier octet indique la longueur
        totale de la séquence (par exemple <code className="font-mono">110</code> pour 2 octets,{' '}
        <code className="font-mono">1110</code> pour 3 octets,{' '}
        <code className="font-mono">11110</code> pour 4 octets), tandis que chaque octet de
        continuation commence obligatoirement par <code className="font-mono">10</code>.
      </p>
    </CourseBlock>

    <SheetTable
      headers={[
        'Taille UTF-8',
        'Plage de points de code',
        'Bits utiles',
        'Gabarit binaire UTF-8',
      ]}
      monoCols={[1, 2, 3]}
      rows={[
        [
          '1 octet (ASCII)',
          'U+0000 à U+007F',
          '7 bits',
          <Cloze key="u1" active={cloze}>
            0xxxxxxx
          </Cloze>,
        ],
        [
          '2 octets (é, à, ç…)',
          'U+0080 à U+07FF',
          '11 bits',
          <Cloze key="u2" active={cloze}>
            110xxxxx 10xxxxxx
          </Cloze>,
        ],
        [
          '3 octets (€, 中…)',
          'U+0800 à U+FFFF',
          '16 bits',
          <Cloze key="u3" active={cloze}>
            1110xxxx 10xxxxxx 10xxxxxx
          </Cloze>,
        ],
        [
          '4 octets (😀…)',
          'U+10000 à U+10FFFF',
          '21 bits',
          <Cloze key="u4" active={cloze}>
            11110xxx 10xxxxxx 10xxxxxx 10xxxxxx
          </Cloze>,
        ],
      ]}
    />

    <WorkedExample
      tag="Exemple 4 · UTF-8"
      title="Encoder l’emoji 😀 (U+1F600) sur 4 octets pas à pas"
      prompt={
        <p>
          Déterminer la séquence d’octets UTF-8 (en binaire puis en hexadécimal) qui code le
          caractère Unicode <code className="font-mono font-bold">U+1F600</code> (😀).
        </p>
      }
    >
      <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm">
        <li>
          <strong>Choisir le bon gabarit :</strong> le point de code{' '}
          <code className="font-mono">1F600₁₆</code> est compris entre{' '}
          <code className="font-mono">U+10000</code> et <code className="font-mono">U+10FFFF</code>{' '}
          : il requiert donc le gabarit à <strong>4 octets</strong>, qui offre 21 bits utiles
          répartis en <code className="font-mono">3 + 6 + 6 + 6</code> bits.
        </li>
        <li>
          <strong>Convertir le point de code en binaire :</strong> chaque chiffre hexadécimal donne
          4 bits : <code className="font-mono">1F600₁₆</code> devient{' '}
          <code className="font-mono">0001 1111 0110 0000 0000</code>. On ajuste sur 21 bits (en
          ajoutant un zéro à gauche) puis on découpe en tranches de <strong>3 | 6 | 6 | 6</strong>{' '}
          depuis la droite : <code className="font-mono font-bold">000 011111 011000 000000</code>
          .
        </li>
        <li>
          <strong>Injecter les bits dans le gabarit</strong>{' '}
          <code className="font-mono">11110xxx 10xxxxxx 10xxxxxx 10xxxxxx</code> puis regrouper par
          4 bits pour lire chaque octet en hexadécimal :
          <div className="mt-2 font-mono text-xs rounded-xl bg-zinc-950 text-emerald-300 p-3.5 border border-zinc-800">
            11110<strong>000</strong> &nbsp; 10<strong>011111</strong> &nbsp; 10
            <strong>011000</strong> &nbsp; 10<strong>000000</strong>
            <br />={' '}
            <span className="text-amber-300 font-bold">
              F0 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 9F
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 98
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 80
            </span>{' '}
            (en hexadécimal)
          </div>
        </li>
      </ol>
    </WorkedExample>

    {/* 05 - Alignement struct C */}
    <SectionHeading
      id="m2-struct"
      num="05"
      title="Alignement naturel en mémoire et bourrage (padding) d’une struct en C"
      subtitle="Pourquoi sizeof(struct) est souvent plus grand que la somme des tailles de ses champs."
    />

    <CourseBlock title="Pourquoi le compilateur insère-t-il des octets vides ?">
      <p>
        Lorsque vous déclarez une structure en langage C, vous pourriez penser que ses champs sont
        simplement collés les uns derrière les autres en mémoire. En réalité, le processeur accède à
        la mémoire centrale par mots alignés (par exemple de 4 ou 8 octets à la fois). Lire un{' '}
        <code className="font-mono">int</code> de 4 octets qui démarrerait à l’adresse{' '}
        <code className="font-mono">1</code> obligerait le contrôleur mémoire à effectuer deux accès
        séparés puis à reconstituer la donnée par décalages de bits — voire déclencherait une faute
        matérielle sur certaines architectures RISC strictes.
      </p>
      <p>
        Pour garantir des accès en un seul cycle, le compilateur respecte l’
        <strong>alignement naturel</strong> : il insère des octets inutilisés appelés octets de{' '}
        <strong>bourrage</strong> (<em>padding</em>) afin que chaque champ commence à une adresse
        multiple de sa propre taille. Pour ne jamais vous tromper en examen, dessinez toujours les
        adresses relatives (<code className="font-mono">+0, +1, +2…</code>) et pensez
        systématiquement au <strong>bourrage final</strong> en fin de structure.
      </p>
    </CourseBlock>

    <Callout type="method" title="Les 3 règles absolues de l’alignement naturel">
      <ol className="list-decimal pl-5 space-y-1.5">
        <li>
          Un champ de taille <strong>k</strong> octets (<code className="font-mono">char</code> : 1
          octet, <code className="font-mono">short</code> : 2 octets,{' '}
          <code className="font-mono">int</code> : 4 octets,{' '}
          <code className="font-mono">double</code> : 8 octets) doit toujours commencer à une
          adresse <strong>multiple de k</strong>.
        </li>
        <li>
          Si l’adresse courante n’est pas un multiple de <em>k</em>, le compilateur ajoute autant
          d’octets de <strong>bourrage (padding)</strong> que nécessaire pour atteindre le prochain
          multiple de <em>k</em>.
        </li>
        <li>
          <strong>Piège le plus fréquent :</strong> la taille totale de la{' '}
          <code className="font-mono">struct</code> doit elle-même être un{' '}
          <strong>multiple du plus grand alignement présent dans la structure</strong> (bourrage
          final). Sans cette règle, dans un tableau <code className="font-mono">struct S tab[N]</code>
          , le second élément <code className="font-mono">tab[1]</code> ne serait plus aligné !
        </li>
      </ol>
    </Callout>

    <WorkedExample
      tag="Exemple 5 · Alignement struct C"
      title="Impact direct de l’ordre des champs sur sizeof(struct)"
      prompt={
        <p>
          En supposant l’alignement naturel (<code className="font-mono">char</code> : 1 octet,{' '}
          <code className="font-mono">int</code> : 4 octets), calculer{' '}
          <code className="font-mono font-bold">sizeof(struct Bad)</code> pour{' '}
          <code className="font-mono">{'struct Bad { char a; int b; char c; }'}</code>, puis
          montrer comment réordonner les champs pour réduire son empreinte mémoire.
        </p>
      }
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-rose-500/30 bg-white dark:bg-zinc-900 p-4 space-y-2.5">
          <p className="font-mono text-xs font-bold text-rose-600 dark:text-rose-400">
            struct Bad {'{ char a; int b; char c; }'} → 12 octets
          </p>
          <div className="grid grid-cols-4 gap-1 font-mono text-[10px] text-center">
            {[
              '0: a',
              '1: PAD',
              '2: PAD',
              '3: PAD',
              '4: b',
              '5: b',
              '6: b',
              '7: b',
              '8: c',
              '9: END',
              '10: END',
              '11: END',
            ].map((cell) => (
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
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Le champ <code className="font-mono">a</code> occupe l’octet 0, puis 3 octets de
            bourrage alignent <code className="font-mono">b</code> à l’adresse 4. Après{' '}
            <code className="font-mono">c</code> en 8, 3 octets de bourrage final portent la taille
            au multiple de 4 suivant (12 octets pour seulement 6 octets utiles).
          </p>
        </div>

        <div className="rounded-xl border border-emerald-500/30 bg-white dark:bg-zinc-900 p-4 space-y-2.5">
          <p className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
            struct Good {'{ int b; char a; char c; }'} → 8 octets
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
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            En regroupant les petits champs après le plus grand, seuls 2 octets de bourrage final
            sont nécessaires. Règle pratique : trier les champs par taille décroissante minimise
            toujours l’espace perdu.
          </p>
        </div>
      </div>
    </WorkedExample>

    <MiniExercise
      title="Structure mixte (double, short, char) : taille initiale et taille optimale"
      onOpenCalc={onOpenCalc}
      prompt={
        <p>
          Calculer <code className="font-mono font-bold">sizeof(struct M)</code> pour{' '}
          <code className="font-mono">struct M {'{ char a; double d; short s; char c; };'}</code>{' '}
          (avec <code className="font-mono">char</code> : 1 octet,{' '}
          <code className="font-mono">short</code> : 2 octets,{' '}
          <code className="font-mono">double</code> : 8 octets), puis déterminer sa taille minimale
          en réordonnant judicieusement ses champs.
        </p>
      }
      solution={
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Dans l’ordre initial :</strong> le champ <code className="font-mono">a</code> se
            place à l’adresse 0. Pour aligner le <code className="font-mono">double d</code> sur un
            multiple de 8, le compilateur insère <strong>7 octets de bourrage</strong> (adresses 1 à
            7), puis place <code className="font-mono">d</code> aux adresses 8 à 15. Ensuite,{' '}
            <code className="font-mono">s</code> se place aux adresses 16 et 17 (16 est déjà
            multiple de 2) et <code className="font-mono">c</code> à l’adresse 18. Comme le plus
            grand alignement vaut 8, on ajoute <strong>5 octets de bourrage final</strong> pour
            atteindre le multiple de 8 suivant, soit <strong>24 octets</strong> au total.
          </li>
          <li>
            <strong>Dans l’ordre optimal (tailles décroissantes) :</strong> on place d’abord{' '}
            <code className="font-mono">double d</code> (adresses 0 à 7), puis{' '}
            <code className="font-mono">short s</code> (adresses 8 et 9), puis{' '}
            <code className="font-mono">char a</code> (adresse 10) et{' '}
            <code className="font-mono">char c</code> (adresse 11). Il suffit enfin de{' '}
            <strong>4 octets de bourrage final</strong> (adresses 12 à 15) pour atteindre un
            multiple de 8, soit <strong>16 octets</strong> — une économie de 33 % sans perdre aucune
            donnée !
          </li>
        </ol>
      }
    />
  </div>
);
