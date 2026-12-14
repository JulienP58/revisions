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

export const SheetM3: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
    {/* 01 - Algèbre de Boole */}
    <SectionHeading
      id="m3-boole"
      num="01"
      title="Algèbre de Boole et simplifications algébriques"
      subtitle="Réduire une équation logique revient directement à économiser des transistors, de l’énergie et du temps de calcul."
    />

    <CourseBlock title="À quoi sert l’algèbre de Boole en architecture matérielle ?">
      <p>
        Un <strong>circuit combinatoire</strong> est un circuit logique dépourvu de mémoire : à tout
        instant, ses sorties dépendent exclusivement de la combinaison de 0 et de 1 présente sur ses
        entrées. Chaque opération logique (ET noté <MathFormula tex="\cdot" />, OU noté{' '}
        <MathFormula tex="+" />, NON noté par une barre supérieure) correspond physiquement à une{' '}
        <strong>porte logique</strong> construite avec des transistors.
      </p>
      <p>
        Simplifier une expression booléenne n’est donc pas un simple exercice mathématique : une
        formule plus courte signifie moins de portes à graver sur la puce, une consommation
        électrique réduite et un chemin électrique plus court (donc une fréquence d’horloge plus
        élevée). Parmi toutes les identités ci-dessous, deux familles reviennent constamment dans
        les sujets d’examen : les lois d’<strong>absorption</strong> (notamment{' '}
        <MathFormula tex="A + \overline{A}\cdot B = A + B" />, car si <MathFormula tex="A=1" /> la
        somme vaut déjà 1, et si <MathFormula tex="A=0" /> le terme{' '}
        <MathFormula tex="\overline{A}" /> vaut 1 et disparaît) et les{' '}
        <strong>lois de De Morgan</strong> (« on casse la barre de négation et on échange le ET et
        le OU »).
      </p>
    </CourseBlock>

    <SheetTable
      headers={['Nom de la loi', 'Forme avec OU (+)', 'Forme avec ET (·)']}
      rows={[
        [
          'Élément neutre et élément absorbant',
          <MathFormula key="n1" tex="A + 0 = A \quad ; \quad A + 1 = 1" />,
          <MathFormula key="n2" tex="A \cdot 1 = A \quad ; \quad A \cdot 0 = 0" />,
        ],
        [
          'Idempotence et complémentarité',
          <MathFormula key="c1" tex="A + A = A \quad ; \quad A + \overline{A} = 1" />,
          <MathFormula key="c2" tex="A \cdot A = A \quad ; \quad A \cdot \overline{A} = 0" />,
        ],
        [
          'Première loi d’absorption',
          <Cloze key="a1" active={cloze}>
            <MathFormula tex="A + A \cdot B = A" />
          </Cloze>,
          <Cloze key="a2" active={cloze}>
            <MathFormula tex="A \cdot (A + B) = A" />
          </Cloze>,
        ],
        [
          'Seconde loi d’absorption (essentielle)',
          <Cloze key="b1" active={cloze}>
            <MathFormula tex="A + \overline{A} \cdot B = A + B" />
          </Cloze>,
          <Cloze key="b2" active={cloze}>
            <MathFormula tex="A \cdot (\overline{A} + B) = A \cdot B" />
          </Cloze>,
        ],
        [
          'Théorèmes de De Morgan',
          <Cloze key="m1" active={cloze}>
            <MathFormula tex="\overline{A + B} = \overline{A} \cdot \overline{B}" />
          </Cloze>,
          <Cloze key="m2" active={cloze}>
            <MathFormula tex="\overline{A \cdot B} = \overline{A} + \overline{B}" />
          </Cloze>,
        ],
      ]}
    />

    <WorkedExample
      tag="Exemple 1 · Simplifications"
      title="Simplifier trois expressions booléennes par manipulation algébrique"
      prompt={
        <p>
          À l’aide des lois de Boole (factorisation, absorption et théorèmes de De Morgan),
          simplifier au maximum les trois expressions suivantes : 1){' '}
          <MathFormula tex="F_1 = A\cdot B + A\cdot \overline{B}" /> ; 2){' '}
          <MathFormula tex="F_2 = A + \overline{A}\cdot B + A\cdot C" /> ; 3){' '}
          <MathFormula tex="F_3 = \overline{A\cdot(B + \overline{C})}" />.
        </p>
      }
    >
      <ol className="list-decimal pl-5 space-y-2.5">
        <li>
          On met en facteur la variable commune <MathFormula tex="A" />, puis on applique la
          complémentarité (<MathFormula tex="B + \overline{B} = 1" />) :{' '}
          <MathFormula tex="F_1 = A\cdot B + A\cdot \overline{B} = A\cdot(B + \overline{B}) = A\cdot 1 = \mathbf{A}" />
          .
        </li>
        <li>
          On regroupe d’abord <MathFormula tex="A + A\cdot C" /> pour appliquer la première
          absorption (ce qui élimine <MathFormula tex="A\cdot C" />), puis on applique la seconde
          absorption sur <MathFormula tex="A + \overline{A}\cdot B" /> :{' '}
          <MathFormula tex="F_2 = (A + A\cdot C) + \overline{A}\cdot B = A + \overline{A}\cdot B = \mathbf{A + B}" />
          .
        </li>
        <li>
          On applique De Morgan deux fois de suite en cassant la grande barre puis la barre
          intérieure (et en simplifiant la double négation <MathFormula tex="\overline{\overline{C}} = C" />) :{' '}
          <MathFormula tex="F_3 = \overline{A\cdot(B + \overline{C})} = \overline{A} + \overline{B + \overline{C}} = \mathbf{\overline{A} + \overline{B}\cdot C}" />
          .
        </li>
      </ol>
    </WorkedExample>

    {/* 02 - Formes canoniques */}
    <SectionHeading
      id="m3-canoniques"
      num="02"
      title="Formes canoniques : FND (Mintermes) et FNC (Maxtermes)"
      subtitle="Comment traduire mécaniquement n’importe quelle table de vérité en une expression algébrique exacte."
    />

    <CourseBlock title="Passer d’une spécification (table de vérité) à une équation">
      <p>
        Lorsqu’un ingénieur conçoit un nouveau circuit, il commence par décrire son comportement
        dans une <strong>table de vérité</strong> qui fixe la sortie voulue pour chaque combinaison
        d’entrées. Deux formes dites <strong>canoniques</strong> permettent ensuite d’écrire
        immédiatement l’équation exacte de la fonction (où chaque terme fait intervenir toutes les
        variables).
      </p>
      <p>
        La <strong>Forme Normale Disjonctive (FND)</strong> s’intéresse aux lignes où la sortie vaut{' '}
        <strong>1</strong> : chaque ligne est traduite par un <em>minterme</em> (un produit ET qui
        vaut 1 uniquement pour cette ligne), puis on réunit tous les mintermes par des OU. De façon
        exactement symétrique, la <strong>Forme Normale Conjonctive (FNC)</strong> s’intéresse aux
        lignes où la sortie vaut <strong>0</strong> : chaque ligne donne un <em>maxterme</em> (une
        somme OU qui s’annule uniquement pour cette ligne), puis on multiplie tous les maxtermes par
        des ET.
      </p>
    </CourseBlock>

    <KeyPointsList
      title="Règle d’écriture des littéraux et choix entre FND et FNC"
      items={[
        {
          lead: 'Écrire un minterme (FND, lignes où F = 1)',
          text: (
            <>
              Une variable à <strong>1</strong> s’écrit directement (<MathFormula tex="A" />) et une
              variable à <strong>0</strong> s’écrit complémentée (
              <MathFormula tex="\overline{A}" />). Privilégiez la FND lorsque la table contient peu
              de 1.
            </>
          ),
        },
        {
          lead: 'Écrire un maxterme (FNC, lignes où F = 0)',
          text: (
            <>
              Les conventions s’inversent afin que la somme OU vaille 0 sur la ligne visée : une
              variable à <strong>0</strong> s’écrit directement (<MathFormula tex="A" />) et une
              variable à <strong>1</strong> s’écrit complémentée (
              <MathFormula tex="\overline{A}" />). Privilégiez la FNC lorsque la table contient peu
              de 0.
            </>
          ),
        },
      ]}
    />

    <WorkedExample
      tag="Exemple 2 · FND vs FNC"
      title="Construire la FND et la FNC à partir de la même table de vérité"
      prompt={
        <p>
          Soit une fonction booléenne <MathFormula tex="F(A, B)" /> qui vaut <strong>1</strong> pour{' '}
          <code className="font-mono">(0,1)</code> et <code className="font-mono">(1,1)</code>, et{' '}
          <strong>0</strong> pour <code className="font-mono">(0,0)</code> et{' '}
          <code className="font-mono">(1,0)</code>. Écrire sa première forme canonique (
          <strong>FND</strong> par mintermes) puis sa seconde forme canonique (<strong>FNC</strong>{' '}
          par maxtermes).
        </p>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-500/25 bg-white dark:bg-zinc-900 p-4 space-y-2">
          <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
            FND — Somme de produits (lignes où F = 1)
          </p>
          <p className="text-xs leading-relaxed">
            La ligne <code className="font-mono">(0, 1)</code> produit le minterme{' '}
            <MathFormula tex="\overline{A}\cdot B" /> et la ligne{' '}
            <code className="font-mono">(1, 1)</code> produit le minterme{' '}
            <MathFormula tex="A\cdot B" />.
          </p>
          <MathFormula block tex="F = \overline{A}\cdot B + A\cdot B \quad (= B)" />
        </div>
        <div className="rounded-xl border border-amber-500/25 bg-white dark:bg-zinc-900 p-4 space-y-2">
          <p className="text-xs font-bold text-amber-700 dark:text-amber-400">
            FNC — Produit de sommes (lignes où F = 0, inversées)
          </p>
          <p className="text-xs leading-relaxed">
            La ligne <code className="font-mono">(0, 0)</code> produit le maxterme{' '}
            <MathFormula tex="(A + B)" /> et la ligne <code className="font-mono">(1, 0)</code>{' '}
            produit le maxterme <MathFormula tex="(\overline{A} + B)" />.
          </p>
          <MathFormula block tex="F = (A + B)\cdot(\overline{A} + B) \quad (= B)" />
        </div>
      </div>
    </WorkedExample>

    {/* 03 - Tableaux de Karnaugh */}
    <SectionHeading
      id="m3-karnaugh"
      num="03"
      title="Tableaux de Karnaugh (4 variables, topologie torique et états X)"
      subtitle="La méthode graphique la plus rapide et la plus sûre pour obtenir une équation minimale sans calcul pénible."
    />

    <CourseBlock title="Pourquoi le tableau de Karnaugh simplifie-t-il automatiquement ?">
      <p>
        Toute simplification algébrique repose sur l’identité{' '}
        <MathFormula tex="X\cdot Y + X\cdot \overline{Y} = X" /> : deux mintermes qui ne diffèrent
        que par l’état d’une unique variable fusionnent et font disparaître cette variable. L’idée
        du <strong>tableau de Karnaugh</strong> consiste à ranger les cases de la table de vérité en{' '}
        <strong>code de Gray</strong> (<code className="font-mono">00, 01, 11, 10</code>) afin que
        deux cases géométriquement adjacentes ne diffèrent jamais que d’un seul bit.
      </p>
      <p>
        Plus encore, la première et la dernière colonne (respectivement{' '}
        <code className="font-mono">00</code> et <code className="font-mono">10</code>) ne diffèrent
        elles aussi que par un seul bit ; il en va de même pour la première et la dernière ligne. Le
        tableau doit donc être imaginé comme un <strong>tore</strong> (une surface refermée sur
        elle-même) où les bords opposés et les quatre coins se touchent. Enfin, certaines
        combinaisons d’entrées peuvent être physiquement impossibles dans un circuit : on y place un
        état indifférent noté <code className="font-mono font-bold">X</code> (<em>don’t care</em>),
        que l’on traite librement comme un <code className="font-mono">1</code> s’il permet
        d’agrandir un bloc, ou comme un <code className="font-mono">0</code> sinon.
      </p>
    </CourseBlock>

    <Callout type="exam" title="Les 4 règles impératives du tableau de Karnaugh">
      <ol className="list-decimal pl-5 space-y-1.5">
        <li>
          <strong>Ordre de Gray obligatoire :</strong> numérotez toujours les lignes et les colonnes
          dans l’ordre{' '}
          <Cloze active={cloze}>
            <code className="font-mono font-bold">00, 01, 11, 10</code>
          </Cloze>{' '}
          (ne placez jamais <code className="font-mono">10</code> avant{' '}
          <code className="font-mono">11</code>, sous peine de rendre tous vos regroupements faux).
        </li>
        <li>
          <strong>Tailles autorisées :</strong> ne formez que des rectangles contenant une puissance
          de 2 cases, soit{' '}
          <Cloze active={cloze}>
            <strong>1, 2, 4, 8 ou 16 cases</strong>
          </Cloze>{' '}
          (jamais 3, jamais 6, et jamais en forme de L). Cherchez toujours les plus grands groupes
          possibles ; une même case <code className="font-mono">1</code> peut être couverte par
          plusieurs groupes si cela agrandit chacun d’eux.
        </li>
        <li>
          <strong>Surface torique :</strong> n’oubliez jamais les regroupements qui enjambent les
          bords opposés (gauche avec droite, haut avec bas) ainsi que le regroupement des{' '}
          <strong>4 coins</strong>.
        </li>
        <li>
          <strong>Lecture de l’équation :</strong> un bloc de <MathFormula tex="2^k" /> cases élimine
          exactement <strong>k</strong> variables (un groupe de 2 élimine 1 variable, un groupe de 4
          en élimine 2, un groupe de 8 en élimine 3). Pour chaque bloc, conservez uniquement les
          variables qui gardent une valeur constante sur tout le bloc. Les{' '}
          <code className="font-mono">X</code> ne doivent jamais être couverts seuls : ils ne
          servent qu’à grossir un bloc qui contient déjà au moins un{' '}
          <code className="font-mono">1</code>.
        </li>
      </ol>
    </Callout>

    <WorkedExample
      tag="Exemple 3 · Karnaugh Torique"
      title="Regrouper les 4 coins et exploiter un état indifférent X"
      prompt={
        <p>
          Simplifier la fonction à 4 variables <MathFormula tex="F(A,B,C,D)" /> donnée par le
          tableau de Karnaugh ci-dessous, sachant que la case{' '}
          <code className="font-mono">(AB=01, CD=11)</code> correspond à une combinaison impossible
          (<code className="font-mono">X</code>).
        </p>
      }
    >
      <div className="grid gap-4 md:grid-cols-2 items-center">
        <div className="overflow-x-auto">
          <table className="mx-auto text-center font-mono text-xs border-collapse">
            <thead>
              <tr>
                <th className="p-2 text-zinc-400">AB \ CD</th>
                <th className="p-2 text-zinc-500">00</th>
                <th className="p-2 text-zinc-500">01</th>
                <th className="p-2 text-amber-600 dark:text-amber-400 font-extrabold">11</th>
                <th className="p-2 text-amber-600 dark:text-amber-400 font-extrabold">10</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['00', ['1', 'c1'], ['0', ''], ['0', ''], ['1', 'c1']],
                ['01', ['0', ''], ['1', 'c2'], ['X', 'c2'], ['0', '']],
                ['11', ['0', ''], ['1', 'c2'], ['1', 'c2'], ['0', '']],
                ['10', ['1', 'c1'], ['0', ''], ['0', ''], ['1', 'c1']],
              ].map(([rowLbl, ...cells]) => (
                <tr key={rowLbl as string}>
                  <td
                    className={`p-2 font-bold ${
                      rowLbl === '11' || rowLbl === '10'
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-zinc-500'
                    }`}
                  >
                    {rowLbl as string}
                  </td>
                  {(cells as [string, string][]).map(([val, grp], ci) => (
                    <td
                      key={ci}
                      className={`h-10 w-10 border border-zinc-200 dark:border-zinc-700 font-bold ${
                        grp === 'c1'
                          ? 'bg-indigo-500/20 text-indigo-700 dark:text-indigo-300'
                          : grp === 'c2'
                          ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                          : 'text-zinc-400'
                      }`}
                    >
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="space-y-3 text-xs sm:text-sm">
          <p>
            <strong className="text-indigo-600 dark:text-indigo-400">
              Bloc bleu (les 4 coins en topologie torique) :
            </strong>{' '}
            il couvre les lignes <code className="font-mono">00</code> et{' '}
            <code className="font-mono">10</code> (où <MathFormula tex="A" /> varie mais{' '}
            <MathFormula tex="B = 0" /> reste fixe) ainsi que les colonnes{' '}
            <code className="font-mono">00</code> et <code className="font-mono">10</code> (où{' '}
            <MathFormula tex="C" /> varie mais <MathFormula tex="D = 0" /> reste fixe). Ce bloc de 4
            cases donne donc <MathFormula tex="\mathbf{\overline{B}\cdot\overline{D}}" />.
          </p>
          <p>
            <strong className="text-emerald-600 dark:text-emerald-400">
              Bloc vert (carré de 4 cases grâce au X) :
            </strong>{' '}
            en incluant la case indifférente <code className="font-mono">X</code>, on obtient un
            carré sur les lignes <code className="font-mono">01</code> et{' '}
            <code className="font-mono">11</code> (<MathFormula tex="B = 1" /> fixe) et les colonnes{' '}
            <code className="font-mono">01</code> et <code className="font-mono">11</code> (
            <MathFormula tex="D = 1" /> fixe), ce qui donne <MathFormula tex="\mathbf{B\cdot D}" />.
          </p>
          <div className="rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 font-bold">
            Équation minimale obtenue : <MathFormula tex="F = \overline{B}\cdot\overline{D} + B\cdot D" />
          </div>
        </div>
      </div>
    </WorkedExample>

    {/* 04 - Circuits combinatoires */}
    <SectionHeading
      id="m3-circuits"
      num="04"
      title="Circuits combinatoires classiques (Code de Gray, Full Adder et tout-NAND)"
      subtitle="Trois briques fondamentales qui servent directement à bâtir capteurs, unités arithmétiques et portes CMOS."
    />

    <CourseBlock title="Pourquoi ces trois circuits sont-ils incontournables ?">
      <p>
        Le <strong>code de Gray</strong> (ou binaire réfléchi) garantit qu’un seul bit change entre
        deux nombres consécutifs. Sur un capteur rotatif mécanique, passer de{' '}
        <code className="font-mono">011</code> (3) à <code className="font-mono">100</code> (4) en
        binaire pur fait basculer trois pistes en même temps : la moindre imperfection mécanique
        crée une lecture transitoire aberrante (comme <code className="font-mono">111</code>). Le
        code de Gray supprime définitivement ce risque, et la conversion dans les deux sens se
        réalise exclusivement avec des portes OU exclusif (XOR).
      </p>
      <p>
        L’<strong>additionneur complet 1 bit (Full Adder)</strong> constitue quant à lui le cœur
        arithmétique d’un processeur : il additionne deux bits <MathFormula tex="A" /> et{' '}
        <MathFormula tex="B" /> ainsi qu’une retenue entrante <MathFormula tex="R_e" /> pour
        produire un bit de somme <MathFormula tex="S" /> et une retenue sortante{' '}
        <MathFormula tex="R_s" />. Enfin, la synthèse <strong>tout-NAND</strong> (ou tout-NOR)
        répond à une contrainte industrielle : en technologie CMOS, la porte NAND est plus simple,
        plus compacte et plus rapide qu’une porte ET ; de plus, elle est <em>universelle</em>, ce
        qui signifie que l’on peut bâtir absolument n’importe quel circuit logique en n’utilisant que
        des portes NAND.
      </p>
    </CourseBlock>

    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/75 dark:bg-zinc-900/60 p-4 space-y-2.5">
        <p className="font-bold text-zinc-950 dark:text-white">
          Conversion Code de Gray ↔ Binaire sur 4 bits (tout XOR)
        </p>
        <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          Du binaire vers le code de Gray (en parallèle) :
        </p>
        <Cloze active={cloze} block>
          <MathFormula
            block
            tex="g_3 = b_3,\; g_2 = b_3 \oplus b_2,\; g_1 = b_2 \oplus b_1,\; g_0 = b_1 \oplus b_0"
          />
        </Cloze>
        <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
          Du code de Gray vers le binaire (en cascade depuis le poids fort) :
        </p>
        <Cloze active={cloze} block>
          <MathFormula
            block
            tex="b_3 = g_3,\; b_2 = b_3 \oplus g_2,\; b_1 = b_2 \oplus g_1,\; b_0 = b_1 \oplus g_0"
          />
        </Cloze>
        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Exemple concret : pour convertir <code className="font-mono font-bold">1011₂</code> en
          code de Gray, on conserve <MathFormula tex="g_3 = 1" />, puis on calcule{' '}
          <MathFormula tex="g_2 = 1 \oplus 0 = 1" />, <MathFormula tex="g_1 = 0 \oplus 1 = 1" /> et{' '}
          <MathFormula tex="g_0 = 1 \oplus 1 = 0" />, ce qui donne{' '}
          <code className="font-mono font-bold">1110</code> en code de Gray.
        </p>
      </div>

      <div className="rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/75 dark:bg-zinc-900/60 p-4 space-y-2.5">
        <p className="font-bold text-zinc-950 dark:text-white">
          Additionneur complet 1 bit (Full Adder)
        </p>
        <Cloze active={cloze} block>
          <MathFormula block tex="S = A \oplus B \oplus R_e" />
          <MathFormula block tex="R_s = A\cdot B + R_e\cdot(A \oplus B)" />
        </Cloze>
        <ul className="list-disc pl-4 space-y-1 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
          <li>
            La somme <MathFormula tex="S" /> vaut 1 lorsqu’un nombre <strong>impair</strong>{' '}
            d’entrées vaut 1 (soit 1 ou 3 entrées à 1).
          </li>
          <li>
            La retenue sortante <MathFormula tex="R_s" /> vaut 1 dès qu’
            <strong>au moins deux</strong> entrées valent 1 (fonction de majorité).
          </li>
          <li>
            Pour bâtir un <strong>additionneur sur n bits à propagation de retenue</strong> (
            <em>Ripple-Carry Adder</em>), il suffit de chaîner <em>n</em> additionneurs complets en
            reliant la retenue sortante <MathFormula tex="R_s" /> de l’étage <em>i</em> à la retenue
            entrante <MathFormula tex="R_e" /> de l’étage <em>i + 1</em>.
          </li>
        </ul>
      </div>
    </div>

    <WorkedExample
      tag="Exemple 4 · Portes Universelles"
      title="Réaliser F = A·B + C·D en circuit exclusivement NAND"
      prompt={
        <p>
          Réaliser la fonction combinatoire <MathFormula tex="F = A\cdot B + C\cdot D" /> en
          utilisant <strong>uniquement des portes NAND à 2 entrées</strong>, avec le nombre minimal
          de portes.
        </p>
      }
    >
      <p className="text-xs sm:text-sm">
        Rappelons d’abord comment reconstruire les trois opérateurs de base avec des portes NAND :
        l’inverseur s’obtient en reliant les deux entrées ensemble (
        <MathFormula tex="\overline{X} = X \text{ NAND } X" />), le ET en inversant la sortie d’une
        NAND (<MathFormula tex="X \cdot Y = \overline{\overline{X\cdot Y}}" />), et le OU en
        inversant les entrées d’une NAND (<MathFormula tex="X + Y = \overline{\overline{X}\cdot\overline{Y}}" />
        ).
      </p>
      <p className="text-xs sm:text-sm">
        Pour convertir efficacement une somme de produits comme{' '}
        <MathFormula tex="F = A\cdot B + C\cdot D" />, la méthode systématique consiste à appliquer
        une <strong>double négation</strong> globale puis à casser la barre intérieure par le
        théorème de <strong>De Morgan</strong> :
      </p>
      <MathFormula
        block
        tex="F = \overline{\overline{A\cdot B + C\cdot D}} = \overline{\left(\overline{A\cdot B}\right) \cdot \left(\overline{C\cdot D}\right)} = \text{NAND}\big(\text{NAND}(A, B),\; \text{NAND}(C, D)\big)"
      />
      <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
        Règle de synthèse à retenir : toute architecture à deux niveaux « portes ET suivies d’une
        porte OU » se transforme directement en « portes NAND suivies d’une porte NAND », sans
        ajouter le moindre inverseur (ici, 3 portes NAND suffisent). Par dualité, un produit de
        sommes (« OU suivis d’un ET ») se convertit directement en circuit tout-NOR.
      </p>
    </WorkedExample>

    <MiniExercise
      title="Synthèse rapide d’un détecteur de majorité sur 3 bits"
      prompt={
        <p>
          Une sortie <MathFormula tex="M(A, B, C)" /> vaut 1 si et seulement si{' '}
          <strong>au moins 2 bits parmi A, B et C valent 1</strong>. Donner sa forme normale
          disjonctive (FND) puis son équation minimale simplifiée (qui coïncide exactement avec la
          retenue sortante d’un additionneur complet).
        </p>
      }
      solution={
        <ol className="list-decimal pl-5 space-y-1.5">
          <li>
            Les combinaisons comportant au moins deux bits à 1 sont{' '}
            <code className="font-mono">011</code>, <code className="font-mono">101</code>,{' '}
            <code className="font-mono">110</code> et <code className="font-mono">111</code>. La
            forme canonique FND s’écrit donc :{' '}
            <MathFormula tex="M = \overline{A}BC + A\overline{B}C + AB\overline{C} + ABC" />.
          </li>
          <li>
            Par idempotence (<MathFormula tex="ABC = ABC + ABC + ABC" />), on peut associer le
            minterme <MathFormula tex="ABC" /> à chacun des trois autres termes (ce qui correspond à
            trois regroupements de 2 cases dans un tableau de Karnaugh). On obtient alors la forme
            minimale <MathFormula tex="M = \mathbf{AB + AC + BC}" />, qui est parfaitement
            équivalente à la formule de retenue <MathFormula tex="AB + C(A \oplus B)" />.
          </li>
        </ol>
      }
    />
  </div>
);
