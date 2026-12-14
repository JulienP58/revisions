import React from 'react';
import { MathFormula } from '../MathText';
import { Cloze } from '../Cloze';
import {
  Callout,
  CourseBlock,
  FormulaCard,
  KeyPointsList,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from './SheetPrimitives';

export const SheetM1: React.FC<{ cloze: boolean; onOpenCalc?: () => void }> = ({
  cloze,
  onOpenCalc,
}) => (
  <div className="space-y-8 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
    {/* 01 - Formules */}
    <SectionHeading
      id="m1-formules"
      num="01"
      title="L’équation fondamentale de la performance et ses 6 formules"
      subtitle="Pourquoi la fréquence d’horloge ne suffit jamais à elle seule à juger un processeur."
    />

    <CourseBlock title="Comprendre ce qui détermine réellement le temps d’exécution">
      <p>
        Lorsque l’on compare deux ordinateurs, l’intuition conduit souvent à regarder uniquement la
        fréquence d’horloge en gigahertz (GHz). En réalité, un processeur cadencé à 4 GHz peut
        exécuter un programme plus lentement qu’un autre cadencé à 2 GHz s’il nécessite davantage
        d’instructions ou davantage de cycles par instruction. En architecture des ordinateurs, la
        mesure objective de référence pour un utilisateur unique est le{' '}
        <strong>temps d’exécution CPU</strong> (<MathFormula tex="T_{\text{exec}}" />), c’est-à-dire
        la durée réelle consacrée par le processeur au calcul du programme.
      </p>
      <p>
        Ce temps d’exécution résulte du produit de trois grandeurs physiques et logicielles
        complémentaires : le nombre total d’instructions que le programme doit exécuter, le nombre
        moyen de cycles d’horloge consommés par chaque instruction (appelé <strong>CPI</strong>,
        pour <em>Cycles Per Instruction</em>), et la durée élémentaire d’un cycle d’horloge
        (<MathFormula tex="T_{\text{horloge}}" />).
      </p>
    </CourseBlock>

    <KeyPointsList
      title="Les trois leviers qui gouvernent la performance d’un processeur"
      items={[
        {
          lead: 'Le nombre d’instructions exécutées',
          text: (
            <>
              Noté <MathFormula tex="N_{\text{inst}}" />, il dépend de l’algorithme choisi, de la
              qualité du compilateur et de la richesse du jeu d’instructions (ISA). Attention : il
              s’agit du nombre d’instructions <em>effectivement exécutées</em> à l’exécution (une
              boucle de 1000 tours compte pour 1000 passages), et non de la taille du code source.
            </>
          ),
        },
        {
          lead: 'Le nombre moyen de cycles par instruction (CPI)',
          text: (
            <>
              Il reflète l’efficacité de la microarchitecture interne (pipeline, mémoire cache,
              prédiction de branchement) ainsi que la répartition des types d’instructions dans le
              programme (une addition en registre est bien plus rapide qu’un accès à la mémoire
              centrale).
            </>
          ),
        },
        {
          lead: 'La période d’horloge et la fréquence',
          text: (
            <>
              Notée <MathFormula tex="T_{\text{horloge}} = 1 / f" />, la période dépend de la
              technologie des transistors et de la longueur du chemin critique entre deux registres.
              Ces trois facteurs interagissent : augmenter la fréquence oblige parfois à découper
              les opérations en plus de cycles, ce qui dégrade le CPI.
            </>
          ),
        },
      ]}
    />

    <div className="grid gap-3.5 md:grid-cols-2">
      <FormulaCard
        title="1. Temps d’exécution CPU"
        cloze={cloze}
        tex="T_{\text{exec}} = N_{\text{inst}} \times \text{CPI} \times T_{\text{horloge}} = \frac{N_{\text{inst}} \times \text{CPI}}{f}"
        note={
          <ul className="list-disc pl-4 space-y-1">
            <li>
              <MathFormula tex="N_{\text{inst}}" /> désigne le nombre total d’instructions
              exécutées par le processeur.
            </li>
            <li>
              <MathFormula tex="\text{CPI}" /> désigne le nombre moyen de cycles d’horloge par
              instruction.
            </li>
            <li>
              <MathFormula tex="T_{\text{horloge}} = 1 / f" /> correspond à la période d’horloge
              exprimée en secondes.
            </li>
          </ul>
        }
      />
      <FormulaCard
        title="2. Nombre total de cycles d’horloge"
        cloze={cloze}
        tex="N_{\text{cycles}} = N_{\text{inst}} \times \text{CPI} = T_{\text{exec}} \times f"
        note="Cette relation est particulièrement précieuse lorsque l’énoncé fournit directement le nombre de cycles d’un programme ou demande de déterminer la fréquence minimale requise pour atteindre un objectif de temps."
      />
      <FormulaCard
        title="3. CPI moyen pour plusieurs classes d’instructions"
        cloze={cloze}
        tex="\text{CPI}_{\text{moy}} = \sum_{i} \left( \text{CPI}_i \times \text{Fréquence}_i \right) = \frac{\sum_{i} (N_i \times \text{CPI}_i)}{N_{\text{total}}}"
        note="Il ne faut jamais calculer une moyenne arithmétique simple des CPI : chaque classe doit obligatoirement être pondérée par sa proportion réelle dans le programme exécuté."
      />
      <FormulaCard
        title="4. Performance et accélération (Speedup)"
        cloze={cloze}
        tex="\text{Perf}_A = \frac{1}{T_A} \qquad ; \qquad \text{Accélération}(A/B) = \frac{\text{Perf}_A}{\text{Perf}_B} = \frac{T_B}{T_A}"
        note={
          <>
            La performance est inversement proportionnelle au temps d’exécution. Si le rapport{' '}
            <MathFormula tex="T_B / T_A = 1{,}5" />, alors la machine A est{' '}
            <strong>1,5 fois plus rapide</strong> que la machine B, ce qui correspond à un gain de{' '}
            <strong>+50 %</strong>. Retenez qu’un doublement de vitesse (
            <MathFormula tex="2\times" />) équivaut à <strong>+100 %</strong>, et non +200 %.
          </>
        }
      />
      <FormulaCard
        title="5. Rentabilité (Performance rapportée au coût)"
        cloze={cloze}
        tex="\text{Rentabilité} = \frac{\text{Perf}}{\text{Coût}} = \frac{1}{T_{\text{exec}} \times \text{Coût}}"
        note="Pour comparer deux machines à prix différents, il suffit de comparer le produit Temps d’exécution × Coût : plus ce produit est petit, meilleure est la rentabilité."
      />
      <FormulaCard
        title="6. MIPS (Millions d’Instructions Par Seconde)"
        cloze={cloze}
        tex="\text{MIPS} = \frac{N_{\text{inst}}}{T_{\text{exec}} \times 10^6} = \frac{f}{\text{CPI} \times 10^6}"
        note="Lorsque la fréquence f est déjà exprimée en mégahertz (MHz), le facteur 10⁶ se simplifie directement : on obtient alors tout simplement MIPS = f(MHz) / CPI."
      />
    </div>

    <Callout type="trap" title="Piège classique : ne confondez pas facteur multiplicatif et pourcentage">
      <p>
        En partiel, beaucoup d’étudiants perdent des points sur la phrase de conclusion. Si une
        machine A met <MathFormula tex="4\text{ s}" /> et une machine B met{' '}
        <MathFormula tex="5\text{ s}" />, le facteur d’accélération vaut{' '}
        <MathFormula tex="T_B / T_A = 5 / 4 = 1{,}25" />. On écrit donc que la machine A est{' '}
        <strong>1,25 fois plus rapide</strong>, c’est-à-dire <strong>25 % plus rapide</strong> que
        la machine B (car <MathFormula tex="(1{,}25 - 1) \times 100 = 25\%" />).
      </p>
    </Callout>

    {/* 02 - Unités */}
    <SectionHeading
      id="m1-unites"
      num="02"
      title="Conversions d’unités entre fréquence et période d’horloge"
      subtitle="Les erreurs de puissances de 10 (nanosecondes, microsecondes, mégahertz, gigahertz) sont la première cause de perte de points au TD 1."
    />

    <CourseBlock title="Lien physique entre hertz et secondes">
      <p>
        Un processeur synchrone est cadencé par un oscillateur qui génère un signal électrique
        périodique appelé <strong>horloge</strong>. La <strong>fréquence</strong>{' '}
        <MathFormula tex="f" />, mesurée en hertz (Hz), indique combien de cycles complets se
        produisent en une seconde. La <strong>période</strong>{' '}
        <MathFormula tex="T_{\text{horloge}}" />, mesurée en secondes (s), représente l’inverse :
        c’est le temps exact qui sépare deux fronts montants consécutifs.
      </p>
      <p>
        Parce que ces grandeurs sont inverses l’une de l’autre, chaque préfixe multiplicateur en
        fréquence correspond exactement au préfixe diviseur symétrique en temps : les kilohertz
        (<MathFormula tex="10^3" />) répondent aux millisecondes (<MathFormula tex="10^{-3}" />),
        les mégahertz (<MathFormula tex="10^6" />) aux microsecondes (<MathFormula tex="10^{-6}" />
        ), et les gigahertz (<MathFormula tex="10^9" />) aux nanosecondes (
        <MathFormula tex="10^{-9}" />).
      </p>
    </CourseBlock>

    <SheetTable
      headers={['Fréquence f', 'Valeur en Hz', 'Période T = 1 / f', 'Exemple de conversion']}
      monoCols={[0, 1, 2]}
      rows={[
        ['1 kHz', '10³ Hz', '1 ms (10⁻³ s)', 'Une horloge à 500 kHz possède une période de 2 µs.'],
        [
          '1 MHz',
          '10⁶ Hz',
          '1 µs (10⁻⁶ s) = 1000 ns',
          'Une horloge à 250 MHz possède une période de 1000 / 250 = 4 ns.',
        ],
        [
          '1 GHz',
          '10⁹ Hz',
          '1 ns (10⁻⁹ s)',
          'À 2 GHz, la période vaut 0,5 ns ; à 4 GHz, elle vaut 0,25 ns.',
        ],
        [
          '100 MHz',
          '10⁸ Hz',
          '10 ns (10⁻⁸ s)',
          'Un bus cadencé à 133 MHz a une période d’environ 7,52 ns.',
        ],
      ]}
    />

    <Callout type="tip" title="Raccourci mental fiable pour les calculs sans calculatrice">
      <p>
        Retenez ce double repère qui évite presque toutes les erreurs d’exposants :{' '}
        <Cloze active={cloze}>
          <strong>1 GHz correspond exactement à 1 ns</strong>
        </Cloze>{' '}
        et{' '}
        <Cloze active={cloze}>
          <strong>1000 MHz correspondent à 1 ns</strong>
        </Cloze>
        . Dès qu’une fréquence est donnée en mégahertz, vous obtenez immédiatement la période en
        nanosecondes par la formule{' '}
        <MathFormula tex="T(\text{ns}) = \frac{1000}{f(\text{MHz})}" />. Par exemple, un processeur
        à 200 MHz a une période de <MathFormula tex="1000 / 200 = 5\text{ ns}" />.
      </p>
    </Callout>

    {/* 03 - Exemples résolus */}
    <SectionHeading
      id="m1-exemples"
      num="03"
      title="Études de cas résolues pas à pas (tous les cas d’examen)"
      subtitle="Chaque exemple ci-dessous correspond à un grand classique des TD et des partiels."
    />

    <CourseBlock title="Méthode générale devant un exercice de performance">
      <p>
        Avant de saisir le moindre chiffre sur votre brouillon, prenez toujours trente secondes pour
        recenser les grandeurs fournies par l’énoncé (<MathFormula tex="N_{\text{inst}}" />,{' '}
        <MathFormula tex="\text{CPI}" />, <MathFormula tex="f" /> ou{' '}
        <MathFormula tex="T_{\text{horloge}}" />), puis écrivez d’abord la formule littérale. Enfin,
        convertissez toutes les valeurs dans des unités cohérentes (en secondes et hertz, ou en
        nanosecondes et gigahertz) et vérifiez que l’ordre de grandeur obtenu est physiquement
        raisonnable.
      </p>
    </CourseBlock>

    <div className="space-y-4">
      <WorkedExample
        tag="Exemple 1 · Temps CPU"
        title="Calculer le nombre de cycles puis le temps d’exécution depuis la fréquence et le CPI"
        prompt={
          <p>
            Un processeur cadencé à <strong>2 GHz</strong> exécute un programme de{' '}
            <MathFormula tex="4 \times 10^8" /> instructions avec un <strong>CPI = 2,5</strong>.
            Calculer le nombre total de cycles puis le temps d’exécution CPU.
          </p>
        }
      >
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            On commence par déterminer le nombre total de cycles d’horloge nécessaires à l’exécution
            du programme en multipliant le nombre d’instructions par le CPI moyen :{' '}
            <MathFormula tex="N_{\text{cycles}} = (4 \times 10^8) \times 2{,}5 = 10 \times 10^8 = 10^9 \text{ cycles}" />
            .
          </li>
          <li>
            On convertit ensuite la fréquence d’horloge en hertz afin de travailler en unités du
            Système International : <MathFormula tex="f = 2\text{ GHz} = 2 \times 10^9\text{ Hz}" />
            .
          </li>
          <li>
            On divise enfin le nombre total de cycles par la fréquence pour obtenir la durée en
            secondes :{' '}
            <MathFormula tex="T_{\text{exec}} = \frac{10^9}{2 \times 10^9} = \mathbf{0{,}5\text{ s}}" />
            , soit exactement <strong>500 millisecondes</strong>.
          </li>
        </ol>
      </WorkedExample>

      <WorkedExample
        tag="Exemple 2 · CPI pondéré"
        title="Calculer le CPI moyen d’un programme composé de trois classes d’instructions"
        prompt={
          <p>
            Un programme comporte <strong>50 %</strong> d’instructions arithmétiques et logiques
            (ALU, CPI = 1), <strong>30 %</strong> d’accès mémoire (CPI = 4) et <strong>20 %</strong>{' '}
            de branchements (CPI = 2). Calculer le <MathFormula tex="\text{CPI}_{\text{moy}}" />.
          </p>
        }
      >
        <p>
          Chaque instruction ne coûte pas le même nombre de cycles ; il faut donc pondérer le CPI de
          chaque famille par sa fréquence d’apparition dans le programme (vérifiez toujours que la
          somme des pourcentages vaut bien 100 %) :
        </p>
        <MathFormula
          block
          tex="\text{CPI}_{\text{moy}} = (0{,}50 \times 1) + (0{,}30 \times 4) + (0{,}20 \times 2) = 0{,}5 + 1{,}2 + 0{,}4 = \mathbf{2{,}1}"
        />
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          <em>Piège évité :</em> calculer la moyenne arithmétique simple{' '}
          <MathFormula tex="(1 + 4 + 2) / 3 = 2{,}33" /> est totalement <strong>faux</strong>, car
          cela supposerait que les trois catégories apparaissent en proportions égales.
        </p>
      </WorkedExample>

      <WorkedExample
        tag="Exemple 3 · TD 1 Ex 1.3"
        title="Comparer deux machines exécutant le même programme sans connaître N"
        prompt={
          <p>
            Pour un même programme de <MathFormula tex="N" /> instructions, la machine A possède une
            période <MathFormula tex="T_{\text{clk}} = 10\text{ ns}" /> et un CPI de 2, tandis que
            la machine B possède une période <MathFormula tex="T_{\text{clk}} = 20\text{ ns}" /> et
            un CPI de 1,2. Quelle machine est la plus rapide et dans quelle proportion ?
          </p>
        }
      >
        <p>
          Même si le nombre d’instructions <MathFormula tex="N" /> est inconnu, les deux machines
          exécutent exactement le même programme : on exprime donc chaque temps en fonction de{' '}
          <MathFormula tex="N" /> puis on fait le rapport pour le voir se simplifier.
        </p>
        <MathFormula
          block
          tex="T_A = N \times 2 \times 10 = 20\,N\text{ ns} \qquad ; \qquad T_B = N \times 1{,}2 \times 20 = 24\,N\text{ ns}"
        />
        <MathFormula
          block
          tex="\text{Accélération}(A/B) = \frac{T_B}{T_A} = \frac{24\,N}{20\,N} = 1{,}2"
        />
        <p className="font-semibold text-emerald-700 dark:text-emerald-400">
          Conclusion : la machine A est 1,2 fois plus rapide que la machine B, autrement dit elle
          est 20 % plus rapide. Le facteur inconnu N s’élimine toujours lorsque le jeu
          d’instructions et le programme sont identiques.
        </p>
      </WorkedExample>

      <WorkedExample
        tag="Exemple 4 · Rentabilité"
        title="Distinguer la machine la plus rapide de la machine la plus rentable"
        prompt={
          <p>
            La machine A exécute un programme de référence en <MathFormula tex="5\text{ s}" /> et
            coûte <strong>1000 €</strong>. La machine B termine le même travail en{' '}
            <MathFormula tex="2{,}5\text{ s}" /> mais coûte <strong>2500 €</strong>. Laquelle offre
            la meilleure rentabilité (Performance divisée par le Coût) ?
          </p>
        }
      >
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            En vitesse pure, la machine B est clairement <strong>2 fois plus rapide</strong> que la
            machine A (<MathFormula tex="5 / 2{,}5 = 2" />), mais son prix est multiplié par{' '}
            <strong>2,5</strong>.
          </li>
          <li>
            On évalue la rentabilité de chaque machine grâce à la relation{' '}
            <MathFormula tex="1 / (T_{\text{exec}} \times \text{Coût})" /> :{' '}
            <MathFormula tex="\text{Rentabilité}_A = \frac{1}{5 \times 1000} = \frac{1}{5000}" /> et{' '}
            <MathFormula tex="\text{Rentabilité}_B = \frac{1}{2{,}5 \times 2500} = \frac{1}{6250}" />
            .
          </li>
          <li>
            En formant le rapport des deux rentabilités, on obtient{' '}
            <MathFormula tex="\frac{\text{Rentabilité}_A}{\text{Rentabilité}_B} = \frac{6250}{5000} = 1{,}25" />
            . La <strong>machine A est donc 25 % plus rentable que la machine B</strong>, même si
            elle est deux fois plus lente.
          </li>
        </ul>
      </WorkedExample>

      <WorkedExample
        tag="Exemple 5 · Piège classique"
        title="Contre-exemple chiffré du paradoxe des MIPS"
        prompt={
          <p>
            Sur un même processeur cadencé à <strong>1 GHz</strong> (1000 MHz), le compilateur A
            produit <strong>100 millions</strong> d’instructions (CPI = 2,0) et le compilateur B
            produit <strong>180 millions</strong> d’instructions plus simples (CPI = 1,5). Comparer
            leur temps d’exécution réel et leur score en MIPS.
          </p>
        }
      >
        <p>
          Cet exemple démontre pourquoi l’indicateur MIPS est trompeur dès que le nombre
          d’instructions <MathFormula tex="N_{\text{inst}}" /> varie d’un compilateur (ou d’une
          architecture) à l’autre :
        </p>
        <SheetTable
          headers={[
            'Compilateur',
            'Instructions (N)',
            'CPI moyen',
            'Temps d’exécution (N × CPI / f)',
            'Score MIPS (f en MHz / CPI)',
          ]}
          monoCols={[1, 2, 3, 4]}
          rows={[
            ['Compilateur A', '100 millions', '2,0', '0,20 s (le plus rapide)', '500 MIPS'],
            [
              'Compilateur B',
              '180 millions',
              '1,5',
              '0,27 s (35 % plus lent)',
              '666,7 MIPS (score supérieur !)',
            ],
          ]}
        />
        <p>
          <strong>Moralité à retenir pour l’examen :</strong> le compilateur B découpe le programme
          en un grand nombre d’instructions très simples, ce qui fait baisser son CPI et grimper
          artificiellement ses MIPS à 666,7. Pourtant, l’utilisateur attend finalement{' '}
          <strong>0,27 seconde au lieu de 0,20 seconde</strong>.{' '}
          <Cloze active={cloze}>
            <strong>
              Les MIPS ne mesurent jamais la véritable vitesse d’exécution d’un programme
            </strong>
          </Cloze>{' '}
          dès que le nombre d’instructions <MathFormula tex="N_{\text{inst}}" /> diffère.
        </p>
      </WorkedExample>
    </div>

    {/* 04 - Mini-Exos */}
    <SectionHeading
      id="m1-exos"
      num="04"
      title="Exercices d’entraînement guidés (type partiel)"
      subtitle="Posez toujours la formule littérale avant de passer à l’application numérique."
    />

    <CourseBlock>
      <p>
        Les deux exercices suivants reprennent les variantes les plus fréquentes en contrôle continu :
        déterminer une nouvelle fréquence cible lorsque le nombre de cycles change, puis quantifier
        l’accélération globale produite par l’optimisation d’une seule catégorie d’instructions.
      </p>
    </CourseBlock>

    <div className="space-y-4">
      <MiniExercise
        title="Objectif de fréquence après modification de l’architecture"
        onOpenCalc={onOpenCalc}
        prompt={
          <p>
            Un programme s’exécute en <strong>10 s</strong> sur un processeur A cadencé à{' '}
            <strong>2 GHz</strong>. On conçoit un processeur B qui doit exécuter ce même programme
            en <strong>6 s</strong>, mais sa nouvelle microarchitecture augmente le nombre total de
            cycles de <strong>20 %</strong> (
            <MathFormula tex="N_{\text{cycles},B} = 1{,}2 \times N_{\text{cycles},A}" />
            ).{' '}
            <strong>
              Quelle fréquence minimale <MathFormula tex="f_B" /> faut-il atteindre ?
            </strong>
          </p>
        }
        solution={
          <ol className="list-decimal pl-5 space-y-1.5">
            <li>
              On calcule d’abord le nombre total de cycles consommés sur le processeur A :{' '}
              <MathFormula tex="N_{\text{cycles},A} = T_A \times f_A = 10 \times 2 \times 10^9 = 20 \times 10^9\text{ cycles}" />
              .
            </li>
            <li>
              On applique l’augmentation de 20 % annoncée pour le processeur B :{' '}
              <MathFormula tex="N_{\text{cycles},B} = 1{,}2 \times 20 \times 10^9 = 24 \times 10^9\text{ cycles}" />
              .
            </li>
            <li>
              On divise enfin ce nombre de cycles par le temps cible de 6 secondes :{' '}
              <MathFormula tex="f_B = \frac{N_{\text{cycles},B}}{T_B} = \frac{24 \times 10^9}{6} = 4 \times 10^9\text{ Hz} = \mathbf{4\text{ GHz}}" />
              . Il faut donc doubler la fréquence d’horloge pour tenir l’objectif malgré la hausse
              du nombre de cycles.
            </li>
          </ol>
        }
      />

      <MiniExercise
        title="Amélioration ciblée d’une seule classe d’instructions"
        onOpenCalc={onOpenCalc}
        prompt={
          <p>
            Un programme de <MathFormula tex="10^6" /> instructions tournant à 1 GHz contient 60 %
            d’instructions ALU (CPI = 1) et 40 % d’instructions mémoire (CPI = 5). On améliore la
            mémoire cache afin de réduire le CPI des instructions mémoire de <strong>5 à 2</strong>.
            Quelle est l’accélération globale obtenue ?
          </p>
        }
        solution={
          <ol className="list-decimal pl-5 space-y-1.5">
            <li>
              Avant amélioration, le CPI moyen vaut :{' '}
              <MathFormula tex="\text{CPI}_{\text{avant}} = 0{,}6 \times 1 + 0{,}4 \times 5 = 0{,}6 + 2{,}0 = 2{,}6" />
              .
            </li>
            <li>
              Après amélioration du cache, le nouveau CPI moyen descend à :{' '}
              <MathFormula tex="\text{CPI}_{\text{après}} = 0{,}6 \times 1 + 0{,}4 \times 2 = 0{,}6 + 0{,}8 = 1{,}4" />
              .
            </li>
            <li>
              Puisque le nombre d’instructions <MathFormula tex="N_{\text{inst}}" /> et la fréquence{' '}
              <MathFormula tex="f" /> restent inchangés, ils se simplifient dans le rapport des
              temps :{' '}
              <MathFormula tex="\text{Accélération} = \frac{T_{\text{avant}}}{T_{\text{après}}} = \frac{2{,}6}{1{,}4} \approx \mathbf{1{,}86\times}" />
              . Le programme devient donc environ <strong>86 % plus rapide</strong>.
            </li>
          </ol>
        }
      />
    </div>
  </div>
);
