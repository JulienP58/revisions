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

export const SheetM1: React.FC<{ cloze: boolean; onOpenCalc?: () => void }> = ({
  cloze,
  onOpenCalc,
}) => (
  <div className="space-y-8 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
    {/* 01 - Formules */}
    <SectionHeading
      id="m1-formules"
      num="01"
      title="Les 6 formules fondamentales à connaître par cœur"
      subtitle="Toutes les questions du TD 1 découlent de ces 6 relations et d'une bonne gestion des unités."
    />

    <div className="grid gap-3.5 md:grid-cols-2">
      <FormulaCard
        title="1. Temps d’exécution CPU"
        cloze={cloze}
        tex="T_{\text{exec}} = N_{\text{inst}} \times \text{CPI} \times T_{\text{horloge}} = \frac{N_{\text{inst}} \times \text{CPI}}{f}"
        note={
          <>
            • <MathFormula tex="N_{\text{inst}}" /> : nombre total d’instructions exécutées.<br />
            • <MathFormula tex="\text{CPI}" /> : nombre moyen de cycles par instruction.<br />
            • <MathFormula tex="T_{\text{horloge}} = 1 / f" /> : période d’horloge (en secondes).
          </>
        }
      />
      <FormulaCard
        title="2. Nombre total de cycles d’horloge"
        cloze={cloze}
        tex="N_{\text{cycles}} = N_{\text{inst}} \times \text{CPI} = T_{\text{exec}} \times f"
        note="Utile quand l'énoncé donne directement le nombre de cycles ou te demande de retrouver une nouvelle fréquence."
      />
      <FormulaCard
        title="3. CPI moyen (plusieurs classes d’instructions)"
        cloze={cloze}
        tex="\text{CPI}_{\text{moy}} = \sum_{i} \left( \text{CPI}_i \times \text{Fréquence}_i \right) = \frac{\sum_{i} (N_i \times \text{CPI}_i)}{N_{\text{total}}}"
        note="Ne JAMAIS faire une moyenne arithmétique simple des CPI : il faut pondérer par la proportion de chaque classe !"
      />
      <FormulaCard
        title="4. Performance & Accélération (Speedup)"
        cloze={cloze}
        tex="\text{Perf}_A = \frac{1}{T_A} \qquad ; \qquad \text{Accélération}(A/B) = \frac{\text{Perf}_A}{\text{Perf}_B} = \frac{T_B}{T_A}"
        note={
          <>
            Si <MathFormula tex="T_B / T_A = 1{,}5" />, alors A est <strong>1,5× plus rapide</strong> (soit{' '}
            <strong>+50 %</strong>). Attention : <MathFormula tex="2\times = +100\%" /> !
          </>
        }
      />
      <FormulaCard
        title="5. Rentabilité (Performance / Coût)"
        cloze={cloze}
        tex="\text{Rentabilité} = \frac{\text{Perf}}{\text{Coût}} = \frac{1}{T_{\text{exec}} \times \text{Coût}}"
        note="Plus T_exec × Coût est PETIT, meilleure est la rentabilité."
      />
      <FormulaCard
        title="6. MIPS (Millions d’Instructions Par Seconde)"
        cloze={cloze}
        tex="\text{MIPS} = \frac{N_{\text{inst}}}{T_{\text{exec}} \times 10^6} = \frac{f}{\text{CPI} \times 10^6}"
        note="Si f est déjà exprimée en MHz, le 10⁶ se simplifie directement : MIPS = f(MHz) / CPI !"
      />
    </div>

    {/* 02 - Unités */}
    <SectionHeading
      id="m1-unites"
      num="02"
      title="Antisèche des unités (Fréquence ↔ Période)"
      subtitle="L'erreur d'unité (ns vs µs vs MHz vs GHz) est la cause n°1 de perte de points au TD 1."
    />

    <SheetTable
      headers={['Fréquence f', 'En Hz', 'Période T = 1/f', 'Exemple concret']}
      monoCols={[0, 1, 2]}
      rows={[
        ['1 kHz', '10³ Hz', '1 ms (10⁻³ s)', '500 kHz → T = 2 µs'],
        ['1 MHz', '10⁶ Hz', '1 µs (10⁻⁶ s) = 1000 ns', '250 MHz → T = 1000 / 250 = 4 ns'],
        ['1 GHz', '10⁹ Hz', '1 ns (10⁻⁹ s)', '2 GHz → T = 0,5 ns · 4 GHz → T = 0,25 ns'],
        ['100 MHz', '10⁸ Hz', '10 ns (10⁻⁸ s)', '133 MHz → T ≈ 7,52 ns'],
      ]}
    />

    <Callout type="tip" title="Raccourci mental ultra-rapide en examen (sans calculatrice)">
      <p>
        Retiens ce couple magique : <Cloze active={cloze}><strong>1 GHz ⇔ 1 ns</strong></Cloze> et{' '}
        <Cloze active={cloze}><strong>1000 MHz ⇔ 1 ns</strong></Cloze>. Donc pour trouver{' '}
        <MathFormula tex="T_{\text{horloge}}" /> en nanosecondes depuis une fréquence en MHz :{' '}
        <MathFormula tex="T(\text{ns}) = \frac{1000}{f(\text{MHz})}" /> ! (Ex : 200 MHz ⇒ 1000/200 = 5 ns).
      </p>
    </Callout>

    {/* 03 - Exemples résolus */}
    <SectionHeading
      id="m1-exemples"
      num="03"
      title="Exemples chiffrés pas à pas (tous les cas d’examen)"
    />

    <div className="space-y-4">
      <WorkedExample
        tag="Exemple 1 · Temps CPU"
        title="Calculer T_exec et N_cycles depuis f et CPI"
        prompt={
          <p>
            Un processeur cadencé à <strong>2 GHz</strong> exécute un programme de{' '}
            <MathFormula tex="4 \times 10^8" /> instructions avec un <strong>CPI = 2,5</strong>. Calculer le nombre total de cycles puis le temps d’exécution CPU.
          </p>
        }
      >
        <ol className="list-decimal list-inside space-y-1">
          <li>
            Nombre total de cycles :{' '}
            <MathFormula tex="N_{\text{cycles}} = (4 \times 10^8) \times 2{,}5 = 10 \times 10^8 = 10^9 \text{ cycles}" />.
          </li>
          <li>
            Fréquence en Hz : <MathFormula tex="f = 2\text{ GHz} = 2 \times 10^9\text{ Hz}" />.
          </li>
          <li>
            Temps d’exécution :{' '}
            <MathFormula tex="T_{\text{exec}} = \frac{10^9}{2 \times 10^9} = \mathbf{0{,}5\text{ s}}" /> (soit 500 ms).
          </li>
        </ol>
      </WorkedExample>

      <WorkedExample
        tag="Exemple 2 · CPI pondéré"
        title="Programme à 3 classes d’instructions"
        prompt={
          <p>
            Un programme comporte <strong>50 %</strong> d’instructions ALU (CPI = 1),{' '}
            <strong>30 %</strong> d’accès mémoire (CPI = 4) et <strong>20 %</strong> de branchements (CPI = 2). Calculer le <MathFormula tex="\text{CPI}_{\text{moy}}" />.
          </p>
        }
      >
        <MathFormula block tex="\text{CPI}_{\text{moy}} = (0{,}50 \times 1) + (0{,}30 \times 4) + (0{,}20 \times 2) = 0{,}5 + 1{,}2 + 0{,}4 = \mathbf{2{,}1}" />
        <p className="text-xs text-slate-500">
          <em>Piège évité :</em> la moyenne simple <MathFormula tex="(1+4+2)/3 = 2{,}33" /> est <strong>FAUSSE</strong> car les classes n’ont pas le même poids.
        </p>
      </WorkedExample>

      <WorkedExample
        tag="Exemple 3 · TD 1 Ex 1.3"
        title="Comparer 2 machines (même programme N)"
        prompt={
          <p>
            Pour un même programme de <MathFormula tex="N" /> instructions, la machine A a{' '}
            <MathFormula tex="T_{\text{clk}} = 10\text{ ns}" /> et CPI = 2, tandis que la machine B a{' '}
            <MathFormula tex="T_{\text{clk}} = 20\text{ ns}" /> et CPI = 1,2. Quelle machine est la plus rapide et de combien ?
          </p>
        }
      >
        <MathFormula block tex="T_A = N \times 2 \times 10 = 20\,N\text{ ns} \qquad ; \qquad T_B = N \times 1{,}2 \times 20 = 24\,N\text{ ns}" />
        <MathFormula block tex="\text{Accélération}(A/B) = \frac{T_B}{T_A} = \frac{24\,N}{20\,N} = 1{,}2" />
        <p className="font-semibold text-emerald-700 dark:text-emerald-400">
          → La machine A est 1,2 fois plus rapide (soit 20 % plus rapide) que la machine B. Le facteur N se simplifie toujours !
        </p>
      </WorkedExample>

      <WorkedExample
        tag="Exemple 4 · Rentabilité"
        title="Machine la plus rapide ≠ la plus rentable"
        prompt={
          <p>
            La machine A exécute un benchmark en <MathFormula tex="5\text{ s}" /> et coûte <strong>1000 €</strong>. La machine B met <MathFormula tex="2{,}5\text{ s}" /> mais coûte <strong>2500 €</strong>. Laquelle offre la meilleure rentabilité (Perf / Coût) ?
          </p>
        }
      >
        <ul className="space-y-1">
          <li>• B est <strong>2× plus rapide</strong> que A (<MathFormula tex="5 / 2{,}5 = 2" />), mais coûte <strong>2,5× plus cher</strong> !</li>
          <li>• <MathFormula tex="\text{Rentabilité}_A = \frac{1}{5 \times 1000} = \frac{1}{5000}" /> et <MathFormula tex="\text{Rentabilité}_B = \frac{1}{2{,}5 \times 2500} = \frac{1}{6250}" />.</li>
          <li>• Rapport : <MathFormula tex="6250 / 5000 = 1{,}25" /> → <strong>Machine A est 25 % plus rentable que B</strong>.</li>
        </ul>
      </WorkedExample>

      <WorkedExample
        tag="Exemple 5 · Piège classique"
        title="Contre-exemple chiffré du paradoxe des MIPS"
        prompt={
          <p>
            Sur un même CPU à <strong>1 GHz</strong> (1000 MHz), le compilateur A produit <strong>100 M</strong> d’instructions (CPI = 2,0) et le compilateur B produit <strong>180 M</strong> d’instructions plus simples (CPI = 1,5). Comparer leur temps d’exécution et leur score MIPS.
          </p>
        }
      >
        <SheetTable
          headers={['Compilateur', 'N_inst', 'CPI moyen', 'T_exec = N·CPI / f', 'MIPS = f(MHz) / CPI']}
          monoCols={[1, 2, 3, 4]}
          rows={[
            ['Compilateur A', '100 M', '2,0', '0,20 s (PLUS RAPIDE !)', '500 MIPS'],
            ['Compilateur B', '180 M', '1,5', '0,27 s (35 % PLUS LENT)', '666,7 MIPS (PLUS HAUT !)'],
          ]}
        />
        <p>
          <strong>Moralité d’examen :</strong> Le compilateur B génère plus d’instructions simples (son CPI baisse → ses MIPS explosent à 666,7), mais au total le programme met <strong>0,27 s au lieu de 0,20 s</strong> !{' '}
          <Cloze active={cloze}><strong>Les MIPS ne mesurent jamais la vraie vitesse d’exécution</strong></Cloze> si <MathFormula tex="N_{\text{inst}}" /> varie.
        </p>
      </WorkedExample>
    </div>

    {/* 04 - Mini-Exos */}
    <SectionHeading
      id="m1-exos"
      num="04"
      title="Mini-Exos d’entraînement (type partiel)"
    />

    <div className="space-y-4">
      <MiniExercise
        title="Objectif de fréquence après optimisation"
        onOpenCalc={onOpenCalc}
        prompt={
          <p>
            Un programme tourne en <strong>10 s</strong> sur un processeur A à <strong>2 GHz</strong>.
            On conçoit un processeur B qui doit exécuter le même programme en <strong>6 s</strong>, mais sa nouvelle architecture augmente le nombre total de cycles de <strong>20 %</strong> (<MathFormula tex="N_{\text{cycles},B} = 1{,}2 \times N_{\text{cycles},A}" />).
            <strong> Quelle fréquence minimale <MathFormula tex="f_B" /> faut-il ?</strong>
          </p>
        }
        solution={
          <>
            <p>1. Cycles sur A : <MathFormula tex="N_{\text{cycles},A} = T_A \times f_A = 10 \times 2\times 10^9 = 20 \times 10^9" /> cycles.</p>
            <p>2. Cycles sur B : <MathFormula tex="N_{\text{cycles},B} = 1{,}2 \times 20 \times 10^9 = 24 \times 10^9" /> cycles.</p>
            <p>3. Fréquence requise : <MathFormula tex="f_B = \frac{N_{\text{cycles},B}}{T_B} = \frac{24 \times 10^9}{6} = 4 \times 10^9\text{ Hz} = \mathbf{4\text{ GHz}}" />.</p>
          </>
        }
      />

      <MiniExercise
        title="Amélioration ciblée d’une classe d’instructions"
        onOpenCalc={onOpenCalc}
        prompt={
          <p>
            Un programme (10⁶ instructions, 1 GHz) a 60 % d’instructions ALU (CPI=1) et 40 % d’instructions mémoire (CPI=5).
            On améliore le cache pour passer le CPI mémoire de <strong>5 à 2</strong>. Quelle est l’accélération obtenue ?
          </p>
        }
        solution={
          <>
            <p>1. Avant : <MathFormula tex="\text{CPI}_{\text{avant}} = 0{,}6\times 1 + 0{,}4\times 5 = 0{,}6 + 2{,}0 = 2{,}6" />.</p>
            <p>2. Après : <MathFormula tex="\text{CPI}_{\text{après}} = 0{,}6\times 1 + 0{,}4\times 2 = 0{,}6 + 0{,}8 = 1{,}4" />.</p>
            <p>3. Comme <MathFormula tex="N_{\text{inst}}" /> et <MathFormula tex="f" /> ne changent pas : <MathFormula tex="\text{Speedup} = \frac{T_{\text{avant}}}{T_{\text{après}}} = \frac{2{,}6}{1{,}4} \approx \mathbf{1{,}86\times}" /> (86 % plus rapide).</p>
          </>
        }
      />
    </div>
  </div>
);
