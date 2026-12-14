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

export const SheetM4: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
    {/* 01 - Fondamentaux */}
    <SectionHeading
      id="m4-bases"
      num="01"
      title="Circuits séquentiels : bascules, dimensionnement et Moore vs Mealy"
      subtitle="Comment doter un circuit numérique de mémoire pour qu’il réagisse selon l’historique de ses entrées."
    />

    <CourseBlock title="Pourquoi les circuits combinatoires ne suffisent-ils plus ?">
      <p>
        Les circuits étudiés au module précédent sont sans mémoire : à entrées égales, ils produisent
        toujours la même sortie. Or un digicode, un feu tricolore, un compteur ou l’unité de
        contrôle d’un processeur doivent se souvenir de ce qui s’est produit aux instants précédents.
        C’est précisément le rôle des <strong>circuits séquentiels synchrones</strong>, qui
        associent un bloc combinatoire (chargé de calculer le futur état) et un ensemble de{' '}
        <strong>bascules</strong> (<em>flip-flops</em>) chargées de mémoriser l’état courant.
      </p>
      <p>
        Toutes les bascules d’un circuit synchrone partagent un même signal d’horloge (
        <code className="font-mono">CLOCK</code>). Entre deux fronts d’horloge, les sorties{' '}
        <MathFormula tex="q" /> des bascules restent figées, ce qui laisse au bloc combinatoire le
        temps de calculer tranquillement l’état suivant <MathFormula tex="q'" />. Au front actif
        suivant, toutes les bascules capturent simultanément leur nouvel état. Selon la manière dont
        la sortie est calculée, on distingue enfin deux modèles d’automates finis :{' '}
        <strong>Moore</strong> et <strong>Mealy</strong>.
      </p>
    </CourseBlock>

    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/75 dark:bg-zinc-900/60 p-4 space-y-2 text-xs sm:text-sm">
        <p className="font-bold text-zinc-950 dark:text-white">
          Dimensionner le nombre minimal de bascules
        </p>
        <p>
          Chaque bascule stocke exactement <strong>1 bit d’état</strong>, mis à jour au front
          d’horloge (<code className="font-mono">CLOCK</code>). Pour coder{' '}
          <MathFormula tex="N" /> états distincts, il faut choisir le plus petit entier{' '}
          <MathFormula tex="k" /> vérifiant{' '}
          <Cloze active={cloze}>
            <MathFormula tex="2^k \ge N" />
          </Cloze>
          .
        </p>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Exemples courants : 4 états nécessitent 2 bascules, entre 5 et 8 états nécessitent 3
          bascules, et entre 9 et 16 états nécessitent 4 bascules. Les codes non utilisés servent
          ensuite d’états indifférents (<code className="font-mono">X</code>) dans les tableaux de
          Karnaugh.
        </p>
      </div>

      <div className="rounded-xl border border-amber-500/30 bg-amber-50/45 dark:bg-amber-950/15 p-4 space-y-2 text-xs sm:text-sm">
        <p className="font-bold text-zinc-950 dark:text-white">
          Automate de Moore contre automate de Mealy
        </p>
        <ul className="list-disc pl-4 space-y-1.5">
          <li>
            <strong>Automate de Moore (le plus fréquent en TD) :</strong> la sortie dépend{' '}
            <Cloze active={cloze}>
              <strong>uniquement de l’état actuel</strong>
            </Cloze>
            . Sur le graphe, on inscrit la sortie à l’intérieur de chaque bulle (par exemple{' '}
            <MathFormula tex="S = q_1 \cdot q_0" />). La sortie est très stable et ne change qu’au
            rythme de l’horloge.
          </li>
          <li>
            <strong>Automate de Mealy :</strong> la sortie dépend à la fois de l’état actuel{' '}
            <strong>et des entrées</strong> courantes (on l’inscrit sur les flèches de transition).
            Il comporte souvent un état de moins qu’un automate de Moore équivalent, mais sa sortie
            réagit instantanément aux variations d’entrée.
          </li>
        </ul>
      </div>
    </div>

    <Callout
      type="method"
      title="Méthode universelle de synthèse en 5 étapes (à dérouler dans cet ordre en partiel)"
    >
      <ol className="list-decimal pl-5 space-y-1.5">
        <li>
          <strong>Construire le diagramme d’états :</strong> recensez tous les états nécessaires,
          indiquez la sortie dans les bulles (si Moore) et vérifiez que chaque bulle possède une
          flèche sortante pour chaque valeur possible de l’entrée.
        </li>
        <li>
          <strong>Choisir le codage binaire :</strong> affectez un mot unique sur <em>k</em> bits (
          <MathFormula tex="q_{k-1}\dots q_0" />) à chaque état ainsi qu’à chaque entrée symbolique.
        </li>
        <li>
          <strong>Dresser les tables de transitions et de sortie :</strong> pour chaque couple (état
          actuel, entrée), notez l’état suivant <MathFormula tex="q'" /> et la sortie{' '}
          <MathFormula tex="S" />.
        </li>
        <li>
          <strong>Calculer l’excitation et simplifier par Karnaugh :</strong> traduisez chaque
          transition bit à bit <MathFormula tex="q \to q'" /> en commandes de bascules (
          <code className="font-mono">D</code>, <code className="font-mono">T</code> ou{' '}
          <code className="font-mono">J, K</code>), puis simplifiez chaque équation via un tableau
          de Karnaugh en tirant parti des états <code className="font-mono">X</code>.
        </li>
        <li>
          <strong>Tracer le schéma du circuit :</strong> reliez les entrées externes et la{' '}
          <strong>boucle de retour</strong> des sorties <MathFormula tex="q" /> vers les portes
          combinatoires qui pilotent les bascules, toutes synchronisées sur le même fil{' '}
          <code className="font-mono">CLOCK</code>.
        </li>
      </ol>
    </Callout>

    {/* 02 - Tables d'excitation */}
    <SectionHeading
      id="m4-bascules"
      num="02"
      title="Les trois bascules (D, T, JK) et leurs tables d’excitation"
      subtitle="Savoir passer sans hésiter de la transition souhaitée q → q’ aux commandes matérielles des bascules."
    />

    <CourseBlock title="Ne confondez pas table de fonctionnement et table d’excitation">
      <p>
        La table de fonctionnement répond à la question « si j’envoie telle commande sur les
        entrées, quel sera le prochain état ? ». En synthèse d’automate, le problème est inversé :
        nous connaissons déjà l’état courant <MathFormula tex="q" /> et l’état futur voulu{' '}
        <MathFormula tex="q'" />, et nous cherchons quelles commandes placer sur les bascules pour
        provoquer la transition <MathFormula tex="q \to q'" />. C’est exactement ce que donne la{' '}
        <strong>table d’excitation</strong> ci-dessous.
      </p>
      <p>
        Chaque type de bascule répond à une logique simple : la <strong>bascule D</strong> (
        <em>Data</em>) recopie purement et simplement son entrée (<MathFormula tex="D = q'" />). La{' '}
        <strong>bascule T</strong> (<em>Toggle</em>) maintient sa valeur si{' '}
        <MathFormula tex="T = 0" /> et l’inverse si <MathFormula tex="T = 1" /> (donc{' '}
        <MathFormula tex="T = q \oplus q'" />). La <strong>bascule JK</strong> combine quatre modes
        : maintien (<code className="font-mono">00</code>), mise à zéro ou <em>Reset</em> (
        <code className="font-mono">01</code>), mise à un ou <em>Set</em> (
        <code className="font-mono">10</code>) et basculement ou <em>Toggle</em> (
        <code className="font-mono">11</code>). Comme deux commandes différentes réalisent toujours
        chaque transition, sa table regorge d’états indifférents{' '}
        <code className="font-mono">X</code>.
      </p>
    </CourseBlock>

    <SheetTable
      headers={[
        "Transition q → q'",
        "Bascule D (D = q')",
        "Bascule T (T = q ⊕ q')",
        'Bascule JK (J, K)',
        'Interprétation physique (JK)',
      ]}
      monoCols={[0, 1, 2, 3]}
      rows={[
        [
          '0 → 0',
          <Cloze key="d00" active={cloze}>
            0
          </Cloze>,
          <Cloze key="t00" active={cloze}>
            0
          </Cloze>,
          <Cloze key="jk00" active={cloze}>
            J = 0, K = X
          </Cloze>,
          'Maintien (00) ou Reset forcé à zéro (01)',
        ],
        [
          '0 → 1',
          <Cloze key="d01" active={cloze}>
            1
          </Cloze>,
          <Cloze key="t01" active={cloze}>
            1
          </Cloze>,
          <Cloze key="jk01" active={cloze}>
            J = 1, K = X
          </Cloze>,
          'Set forcé à un (10) ou Toggle (11)',
        ],
        [
          '1 → 0',
          <Cloze key="d10" active={cloze}>
            0
          </Cloze>,
          <Cloze key="t10" active={cloze}>
            1
          </Cloze>,
          <Cloze key="jk10" active={cloze}>
            J = X, K = 1
          </Cloze>,
          'Reset forcé à zéro (01) ou Toggle (11)',
        ],
        [
          '1 → 1',
          <Cloze key="d11" active={cloze}>
            1
          </Cloze>,
          <Cloze key="t11" active={cloze}>
            0
          </Cloze>,
          <Cloze key="jk11" active={cloze}>
            J = X, K = 0
          </Cloze>,
          'Maintien (00) ou Set forcé à un (10)',
        ],
      ]}
    />

    <Callout type="tip" title="Astuce mécanique infaillible pour JK et arbitrage D contre JK">
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          Lorsque l’état courant vaut <MathFormula tex="q = 0" />, vous recopiez directement{' '}
          <Cloze active={cloze}>
            <strong>q&apos; dans J</strong>
          </Cloze>{' '}
          et vous placez{' '}
          <Cloze active={cloze}>
            <strong>X dans K</strong>
          </Cloze>
          .
        </li>
        <li>
          Lorsque l’état courant vaut <MathFormula tex="q = 1" />, vous placez{' '}
          <Cloze active={cloze}>
            <strong>X dans J</strong>
          </Cloze>{' '}
          et vous recopiez{' '}
          <Cloze active={cloze}>
            <strong>q̄&apos; (l’inverse de q&apos;) dans K</strong>
          </Cloze>
          .
        </li>
        <li>
          <strong>Quand choisir D ou JK ?</strong> La bascule <strong>D</strong> demande deux fois
          moins de tableaux de Karnaugh (une seule entrée par bascule, sans aucun{' '}
          <code className="font-mono">X</code> créé par la bascule), tandis que la bascule{' '}
          <strong>JK</strong> demande deux tableaux par bascule mais aboutit très souvent à des
          équations beaucoup plus courtes — et donc à moins de portes logiques — grâce à la moitié
          de cases en <code className="font-mono">X</code>.
        </li>
      </ul>
    </Callout>

    {/* 03 - Exemples complets */}
    <SectionHeading
      id="m4-exemples"
      num="03"
      title="Les deux grands exemples complets du TD 4"
      subtitle="Un automate réactif avec entrées externes (le digicode) et un circuit autonome (le compteur de Johnson)."
    />

    <CourseBlock title="Ce qu’il faut observer dans ces deux problèmes">
      <p>
        Ces deux exercices couvrent l’intégralité des techniques évaluées en contrôle : la gestion
        des préfixes recouvrants dans un reconnaisseur de séquence, la comparaison concrète des
        équations entre bascules D et bascules JK, et l’exploitation des états jamais atteints comme
        états indifférents dans un compteur autonome.
      </p>
    </CourseBlock>

    <div className="space-y-5">
      <WorkedExample
        tag="Exemple complet 1 · TD 4 Ex 4.1"
        title="Le Digicode ABD (automate de Moore à 4 états, bascules D puis JK)"
        prompt={
          <p>
            On conçoit un digicode à 4 touches (<code className="font-mono">A=00, B=01, C=10, D=11</code>
            ) qui ouvre une porte (<MathFormula tex="S=1" />) uniquement lorsque la séquence{' '}
            <code className="font-mono font-bold">A → B → D</code> vient d’être saisie. Donner la
            table de transitions de l’automate de Moore à 4 états, l’équation de sortie{' '}
            <MathFormula tex="S" />, puis les équations d’entrée en bascules <strong>D</strong> et
            en bascules <strong>JK</strong>.
          </p>
        }
      >
        <KeyPointsList
          title="Signification et codage des 4 états (2 bascules q₁ et q₀)"
          items={[
            {
              lead: 'E₀ (00, sortie S = 0)',
              text: 'État initial ou après une erreur : aucun début de code valide n’est mémorisé.',
            },
            {
              lead: 'E₁ (01, sortie S = 0)',
              text: 'La dernière touche valide reçue est un A (premier caractère du code).',
            },
            {
              lead: 'E₂ (10, sortie S = 0)',
              text: 'La séquence A suivie de B vient d’être reconnue ; on attend désormais un D.',
            },
            {
              lead: 'E₃ (11, sortie S = 1)',
              text: 'La séquence complète A → B → D a été saisie : la porte s’ouvre (S = 1).',
            },
          ]}
        />

        <SheetTable
          headers={[
            'État actuel (q₁q₀)',
            'Sortie S',
            'Si A (00)',
            'Si B (01)',
            'Si C (10)',
            'Si D (11)',
          ]}
          monoCols={[0, 1, 2, 3, 4, 5]}
          rows={[
            ['E₀ (00) — Rien', '0', 'E₁ (01)', 'E₀ (00)', 'E₀ (00)', 'E₀ (00)'],
            ['E₁ (01) — Reçu A', '0', 'E₁ (01)', 'E₂ (10)', 'E₀ (00)', 'E₀ (00)'],
            ['E₂ (10) — Reçu AB', '0', 'E₁ (01)', 'E₀ (00)', 'E₀ (00)', 'E₃ (11) ★'],
            ['E₃ (11) — ABD !', '1', 'E₁ (01)', 'E₀ (00)', 'E₀ (00)', 'E₀ (00)'],
          ]}
        />

        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
          <strong>Piège classique des préfixes recouvrants :</strong> depuis n’importe quel état (y
          compris <MathFormula tex="E_1" />, <MathFormula tex="E_2" /> ou <MathFormula tex="E_3" />
          ), appuyer sur la touche <strong>A</strong> ne renvoie pas vers <MathFormula tex="E_0" />,
          mais vers <strong>E₁</strong>. En effet, ce nouveau A peut amorcer immédiatement une
          nouvelle séquence valide (par exemple, dans la saisie <code className="font-mono">A A B D</code>
          , la porte doit bien s’ouvrir).
        </p>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 space-y-2">
            <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
              Équation de sortie et synthèse en bascules D
            </p>
            <Cloze active={cloze} block>
              <MathFormula block tex="S = q_1 \cdot q_0" />
              <MathFormula
                block
                tex="D_1 = \overline{q_1}\,q_0\,\overline{e_1}\,e_0 + q_1\,\overline{q_0}\,e_1\,e_0"
              />
              <MathFormula
                block
                tex="D_0 = \overline{e_1}\,\overline{e_0} + q_1\,\overline{q_0}\,e_1\,e_0"
              />
            </Cloze>
          </div>
          <div className="rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 space-y-2">
            <p className="text-xs font-bold text-amber-600 dark:text-amber-400">
              Synthèse en bascules JK (équations nettement allégées grâce aux X)
            </p>
            <Cloze active={cloze} block>
              <MathFormula
                block
                tex="J_1 = q_0\,\overline{e_1}\,e_0 \qquad ; \qquad K_1 = q_0 + \overline{e_1} + \overline{e_0}"
              />
              <MathFormula
                block
                tex="J_0 = \overline{e_1}\,\overline{e_0} + q_1\,e_1\,e_0 \qquad ; \qquad K_0 = e_1 + e_0"
              />
            </Cloze>
          </div>
        </div>
      </WorkedExample>

      <WorkedExample
        tag="Exemple complet 2 · TD 4 Ex 4.2"
        title="Le compteur de Johnson sur 3 bits (bascules D puis bascules T)"
        prompt={
          <p>
            Synthétiser un circuit séquentiel autonome (sans entrée externe) dont les 3 sorties{' '}
            <MathFormula tex="(x, y, z)" /> parcourent cycliquement les 6 états :{' '}
            <code className="font-mono font-bold">000 → 100 → 110 → 111 → 011 → 001 → 000</code>.
            Déterminer les équations des bascules en version <strong>D</strong> puis en version{' '}
            <strong>T</strong>.
          </p>
        }
      >
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
          Avec 3 bascules, il existe <MathFormula tex="2^3 = 8" /> combinaisons possibles, mais le
          cycle de Johnson n’en visite que 6. Les deux états jamais atteints (
          <code className="font-mono">010</code> et <code className="font-mono">101</code>)
          deviennent donc des cases indifférentes <code className="font-mono font-bold">X</code>{' '}
          dans les tableaux de Karnaugh, ce qui rend les équations remarquablement simples.
        </p>
        <SheetTable
          headers={[
            'État actuel (x y z)',
            "État suivant (x' y' z')",
            'Bascules D (Dx Dy Dz)',
            "Bascules T (q ⊕ q')",
          ]}
          monoCols={[0, 1, 2, 3]}
          rows={[
            ['000', '100', '100', '100'],
            ['100', '110', '110', '010'],
            ['110', '111', '111', '001'],
            ['111', '011', '011', '100'],
            ['011', '001', '001', '010'],
            ['001', '000', '000', '001'],
          ]}
        />
        <Cloze active={cloze} block>
          <MathFormula
            block
            tex="\text{Bascules D : } D_x = \overline{z}, \quad D_y = x, \quad D_z = y \qquad | \qquad \text{Bascules T : } T_x = \overline{x \oplus z}, \quad T_y = y \oplus x, \quad T_z = z \oplus y"
          />
        </Cloze>
        <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          Observation remarquable : en bascules D, chaque bit décale simplement d’un cran vers la
          droite (<MathFormula tex="y' = x" /> et <MathFormula tex="z' = y" />) pendant que l’inverse
          du dernier bit revient en tête (<MathFormula tex="x' = \overline{z}" />). Un simple
          registre à décalage doté d’une unique porte NON suffit donc à réaliser tout le compteur !
        </p>
      </WorkedExample>
    </div>

    {/* 04 - Mini-Exo */}
    <SectionHeading
      id="m4-exos"
      num="04"
      title="Exercice d’entraînement guidé"
      subtitle="Appliquer la table d’excitation des bascules JK à un compteur binaire synchrone."
    />

    <CourseBlock>
      <p>
        Pour concevoir rapidement un compteur binaire avec des bascules JK, observez à quel moment
        chaque bit change d’état : si un bit bascule à chaque coup d’horloge, il fonctionne en mode
        Toggle permanent (<MathFormula tex="J = 1, K = 1" />).
      </p>
    </CourseBlock>

    <MiniExercise
      title="Compteur binaire modulo 4 (00 → 01 → 10 → 11 → 00) en bascules JK"
      prompt={
        <p>
          Déterminer les équations <MathFormula tex="(J_1, K_1)" /> et{' '}
          <MathFormula tex="(J_0, K_0)" /> d’un compteur synchrone 2 bits qui incrémente de 1 à
          chaque front d’horloge <code className="font-mono">CLOCK</code> (circuit autonome sans
          entrée).
        </p>
      }
      solution={
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Table de transitions</strong> <MathFormula tex="q_1 q_0 \to q_1' q_0'" /> :{' '}
            <code className="font-mono">00 → 01</code>, <code className="font-mono">01 → 10</code>,{' '}
            <code className="font-mono">10 → 11</code> et{' '}
            <code className="font-mono">11 → 00</code>.
          </li>
          <li>
            <strong>Bit de poids faible</strong> <MathFormula tex="q_0" /> : il s’inverse à chaque
            coup d’horloge (transitions <code className="font-mono">0→1, 1→0, 0→1, 1→0</code>), ce
            qui donne successivement <code className="font-mono">(1,X), (X,1), (1,X), (X,1)</code>.
            En couvrant les <code className="font-mono">X</code> par des 1, on obtient{' '}
            <MathFormula tex="\mathbf{J_0 = 1, \; K_0 = 1}" /> : la bascule reste en permanence en
            mode Toggle.
          </li>
          <li>
            <strong>Bit de poids fort</strong> <MathFormula tex="q_1" /> : les quatre transitions
            sont <code className="font-mono">0→0 (0,X)</code> quand <MathFormula tex="q_0 = 0" />,{' '}
            <code className="font-mono">0→1 (1,X)</code> quand <MathFormula tex="q_0 = 1" />,{' '}
            <code className="font-mono">1→1 (X,0)</code> quand <MathFormula tex="q_0 = 0" /> et{' '}
            <code className="font-mono">1→0 (X,1)</code> quand <MathFormula tex="q_0 = 1" />. On lit
            immédiatement <MathFormula tex="\mathbf{J_1 = q_0, \; K_1 = q_0}" /> : le bit de poids
            fort ne bascule que lorsque le bit de poids faible vaut 1 (retenue binaire).
          </li>
        </ol>
      }
    />
  </div>
);
