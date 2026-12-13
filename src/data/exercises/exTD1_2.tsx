import React from 'react';
import { MathFormula } from '../../components/MathText';
import { ExTable, ResultBanner, WorkedExercise } from './exPrimitives';

export const EXERCISES_TD1_TD2: WorkedExercise[] = [
  // ======================= TD 1 =======================
  {
    id: 'td1-1',
    group: 'td1',
    moduleId: 'm1',
    ref: 'TD 1 · Ex 1.1',
    title: 'Systèmes S₁ vs S₂ — Rentabilité, Débit, MIPS, CPI et Programme 2',
    needsCalc: true,
    prompt: (
      <div className="space-y-2">
        <p>
          On compare deux systèmes : <strong>S₁</strong> (coût <strong>10 000 €</strong>, horloge <strong>20 MHz</strong>) et{' '}
          <strong>S₂</strong> (coût <strong>15 000 €</strong>, horloge <strong>30 MHz</strong>).
        </p>
        <ExTable
          compact
          centerCols={[1, 2, 3, 4]}
          monoCols={[1, 2, 3, 4]}
          headers={['Programme', 'Temps sur S₁', 'Temps sur S₂', 'Instructions S₁', 'Instructions S₂']}
          rows={[
            ['Programme 1', '10 s', '5 s', '20 × 10⁶', '16 × 10⁶'],
            ['Programme 2', '3 s', '4 s', '? (Q5)', '? (Q5)'],
          ]}
        />
        <p className="text-xs text-slate-600 dark:text-slate-400">
          1) Plus rentable pour P1 seul (et de combien) ? · 2) Meilleure perf & rentabilité pour une charge utilisant autant P1 que P2 ? · 3) Fréquence d’exécution d’instructions sur P1 ? · 4) CPI de P1 sur S₁ et S₂ ? · 5) Nb d’instructions de P2 (à CPI identique à P1) ?
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Question 1 — Rentabilité pour le Programme 1 uniquement',
        body: (
          <div className="space-y-2">
            <p>
              Par définition : <MathFormula tex="\text{Rentabilité} = \frac{\text{Perf}}{\text{Coût}} = \frac{1}{T_{\text{exec}} \times \text{Coût}}" />.
            </p>
            <MathFormula block tex="R_{S_1} = \frac{1}{10 \times 10\,000} = \frac{1}{100\,000} = 10^{-5} \qquad ; \qquad R_{S_2} = \frac{1}{5 \times 15\,000} = \frac{1}{75\,000}" />
            <p>
              Comme <MathFormula tex="75\,000 < 100\,000" />, on a <MathFormula tex="R_{S_2} > R_{S_1}" />. Rapport exact :
            </p>
            <MathFormula block tex="\frac{R_{S_2}}{R_{S_1}} = \frac{100\,000}{75\,000} = \frac{4}{3} \approx 1{,}333" />
            <ResultBanner>
              S₂ est la plus rentable pour le programme 1 seul : elle est 1,33 fois (soit 33,3 %) plus rentable que S₁.
            </ResultBanner>
          </div>
        ),
      },
      {
        title: 'Question 2 — Charge de travail mixte (1 exécution de P1 + 1 exécution de P2)',
        body: (
          <div className="space-y-2.5">
            <p>
              On additionne les temps pour une charge comportant autant de P1 que de P2 :
            </p>
            <MathFormula block tex="T_{S_1} = 10 + 3 = 13\text{ s} \qquad ; \qquad T_{S_2} = 5 + 4 = 9\text{ s}" />
            <p>
              <strong>a) Meilleures performances :</strong> <MathFormula tex="T_{S_2} < T_{S_1}" /> donc S₂ est plus rapide :
            </p>
            <MathFormula block tex="\frac{\text{Perf}_{S_2}}{\text{Perf}_{S_1}} = \frac{T_{S_1}}{T_{S_2}} = \frac{13}{9} \approx 1{,}444 \quad (+44{,}4\%)" />
            <p>
              <strong>b) Rentabilité sur cette charge :</strong>
            </p>
            <MathFormula block tex="R_{S_1} = \frac{1}{13 \times 10\,000} = \frac{1}{130\,000} \qquad ; \qquad R_{S_2} = \frac{1}{9 \times 15\,000} = \frac{1}{135\,000}" />
            <MathFormula block tex="\frac{R_{S_1}}{R_{S_2}} = \frac{135\,000}{130\,000} = \frac{27}{26} \approx 1{,}0385 \quad (+3{,}85\%)" />
            <ResultBanner>
              S₂ est 1,44× plus performante (+44,4 %), mais S₁ redevient la plus rentable de 1,038× (+3,85 %) grâce à son prix inférieur !
            </ResultBanner>
          </div>
        ),
      },
      {
        title: 'Question 3 — Fréquence d’exécution d’instructions (inst/s) sur P1',
        body: (
          <div className="space-y-2">
            <p>C’est le quotient du nombre d’instructions exécutées par le temps d’exécution :</p>
            <MathFormula block tex="\text{Débit}_{S_1} = \frac{20 \times 10^6}{10\text{ s}} = 2 \times 10^6\text{ inst/s (2 MIPS)}" />
            <MathFormula block tex="\text{Débit}_{S_2} = \frac{16 \times 10^6}{5\text{ s}} = 3{,}2 \times 10^6\text{ inst/s (3,2 MIPS)}" />
          </div>
        ),
      },
      {
        title: 'Question 4 — Calcul du CPI pour P1 (avec f₁ = 20 MHz et f₂ = 30 MHz)',
        body: (
          <div className="space-y-2">
            <p>
              À partir de <MathFormula tex="T_{\text{exec}} = \frac{N_{\text{inst}} \times \text{CPI}}{f}" />, on isole{' '}
              <MathFormula tex="\text{CPI} = \frac{T_{\text{exec}} \times f}{N_{\text{inst}}}" /> :
            </p>
            <MathFormula block tex="\text{CPI}_{S_1} = \frac{10 \times (20 \times 10^6)}{20 \times 10^6} = \mathbf{10\text{ cycles/inst}}" />
            <MathFormula block tex="\text{CPI}_{S_2} = \frac{5 \times (30 \times 10^6)}{16 \times 10^6} = \frac{150}{16} = \mathbf{9{,}375\text{ cycles/inst}}" />
          </div>
        ),
      },
      {
        title: 'Question 5 — Nombre d’instructions du Programme 2 sur S₁ et S₂',
        body: (
          <div className="space-y-2">
            <p>
              En conservant les CPI de la question 4, on isole <MathFormula tex="N_{\text{inst}} = \frac{T_{\text{exec}} \times f}{\text{CPI}}" /> :
            </p>
            <MathFormula block tex="N_{2, S_1} = \frac{3 \times (20 \times 10^6)}{10} = \mathbf{6 \times 10^6\text{ instructions}}" />
            <MathFormula block tex="N_{2, S_2} = \frac{4 \times (30 \times 10^6)}{9{,}375} = \frac{120 \times 10^6}{9{,}375} = \mathbf{12{,}8 \times 10^6\text{ instructions}}" />
            <ResultBanner>
              P2 exécute 6 millions d’instructions sur S₁ et 12,8 millions sur S₂ (les deux machines ont probablement des jeux d’instructions différents !).
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'td1-2',
    group: 'td1',
    moduleId: 'm1',
    ref: 'TD 1 · Ex 1.2',
    title: 'Calcul de la fréquence cible d’un nouveau processeur B',
    needsCalc: true,
    prompt: (
      <p>
        Un programme s’exécute en <strong>10 s</strong> sur un ordinateur <strong>A</strong> cadencé à <strong>100 MHz</strong>.
        On veut concevoir une machine <strong>B</strong> qui l’exécute en <strong>6 s</strong>, mais la hausse de fréquence impose à B d’utiliser{' '}
        <strong>1,2 fois plus de cycles d’horloge</strong> que A. Quelle fréquence <MathFormula tex="f_B" /> doit-on viser ?
      </p>
    ),
    steps: [
      {
        title: 'Étape 1 — Calculer le nombre total de cycles sur A',
        body: (
          <MathFormula block tex="N_{\text{cycles}, A} = T_A \times f_A = 10\text{ s} \times (100 \times 10^6\text{ Hz}) = 10^9\text{ cycles}" />
        ),
      },
      {
        title: 'Étape 2 — En déduire le nombre de cycles sur B',
        body: (
          <MathFormula block tex="N_{\text{cycles}, B} = 1{,}2 \times N_{\text{cycles}, A} = 1{,}2 \times 10^9\text{ cycles}" />
        ),
      },
      {
        title: 'Étape 3 — Calculer la fréquence minimale f_B pour tenir 6 secondes',
        body: (
          <div className="space-y-2">
            <MathFormula block tex="f_B = \frac{N_{\text{cycles}, B}}{T_B} = \frac{1{,}2 \times 10^9}{6\text{ s}} = 0{,}2 \times 10^9\text{ Hz} = 200 \times 10^6\text{ Hz}" />
            <ResultBanner>
              Il faut donner un objectif de fréquence de 200 MHz (soit doubler la fréquence de A pour réduire le temps de 40 % malgré +20 % de cycles).
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'td1-3',
    group: 'td1',
    moduleId: 'm1',
    ref: 'TD 1 · Ex 1.3',
    title: 'Deux implémentations de la même ISA : Machine A vs Machine B',
    needsCalc: true,
    prompt: (
      <p>
        Pour un même programme (même jeu d’instructions ⇒ même nombre <MathFormula tex="N" /> d’instructions) :
        Machine <strong>A</strong> a <MathFormula tex="T_{\text{clk}, A} = 10\text{ ns}" /> et <MathFormula tex="\text{CPI}_A = 2" /> ;
        Machine <strong>B</strong> a <MathFormula tex="T_{\text{clk}, B} = 20\text{ ns}" /> et <MathFormula tex="\text{CPI}_B = 1{,}2" />.
        Quelle machine est la plus rapide et de combien ?
      </p>
    ),
    steps: [
      {
        title: 'Étape 1 — Exprimer T_A et T_B en fonction de N',
        body: (
          <MathFormula block tex="T_A = N \times \text{CPI}_A \times T_{\text{clk}, A} = N \times 2 \times 10\text{ ns} = 20\,N\text{ ns}" />
        ),
      },
      {
        title: 'Étape 2 — Faire de même pour B',
        body: (
          <MathFormula block tex="T_B = N \times \text{CPI}_B \times T_{\text{clk}, B} = N \times 1{,}2 \times 20\text{ ns} = 24\,N\text{ ns}" />
        ),
      },
      {
        title: 'Étape 3 — Rapport d’accélération (N se simplifie)',
        body: (
          <div className="space-y-2">
            <MathFormula block tex="\text{Accélération}(A/B) = \frac{T_B}{T_A} = \frac{24\,N}{20\,N} = \frac{6}{5} = 1{,}2" />
            <ResultBanner>
              La machine A est 1,2 fois plus rapide (soit 20 % plus rapide) que la machine B.
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'td1-4',
    group: 'td1',
    moduleId: 'm1',
    ref: 'TD 1 · Ex 1.4',
    title: 'Séquences de code & Paradoxe officiel des MIPS (100 MHz)',
    needsCalc: true,
    prompt: (
      <div className="space-y-2">
        <p>
          Sur une machine donnée, les 3 classes d’instructions ont pour CPI : <strong>A = 1</strong>, <strong>B = 2</strong>, <strong>C = 3</strong>.
        </p>
        <p className="text-xs">
          <strong>1)</strong> Comparer la Séquence 1 <code className="font-mono">(2A, 1B, 2C)</code> et la Séquence 2 <code className="font-mono">(4A, 1B, 1C)</code> : laquelle exécute le plus d’instructions ? Laquelle est la plus rapide ? Quel est le CPI de chacune ?<br />
          <strong>2)</strong> À <strong>100 MHz</strong>, comparer Compilateur 1 <code className="font-mono">(5M A, 1M B, 1M C)</code> et Compilateur 2 <code className="font-mono">(10M A, 1M B, 1M C)</code> en termes de <strong>MIPS</strong> puis de <strong>temps d’exécution</strong>.
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Question 1 — Comparaison des Séquences 1 et 2',
        body: (
          <div className="space-y-2.5">
            <ExTable
              centerCols={[1, 2, 3]}
              monoCols={[1, 2, 3]}
              headers={['Séquence', 'Nb total d’instructions', 'Cycles totaux = Σ(Nᵢ × CPIᵢ)', 'CPI moyen = Cycles / N']}
              rows={[
                ['Séquence 1 (2, 1, 2)', '2 + 1 + 2 = 5', '2×1 + 1×2 + 2×3 = 10 cycles', '10 / 5 = 2,0'],
                ['Séquence 2 (4, 1, 1)', '4 + 1 + 1 = 6 (plus !)', '4×1 + 1×2 + 1×3 = 9 cycles (plus rapide !)', '9 / 6 = 1,5'],
              ]}
            />
            <ResultBanner>
              La Séquence 2 exécute plus d’instructions (6 vs 5), MAIS elle est plus rapide (9 cycles vs 10) grâce à son CPI plus bas (1,5 vs 2,0) !
            </ResultBanner>
          </div>
        ),
      },
      {
        title: 'Question 2 — Compilateur 1 vs Compilateur 2 à 100 MHz (Paradoxe MIPS)',
        body: (
          <div className="space-y-2.5">
            <ExTable
              centerCols={[1, 2, 3, 4]}
              monoCols={[1, 2, 3, 4]}
              headers={['Compilateur', 'N_inst', 'Cycles totaux', 'T_exec = Cycles / 100M', 'MIPS = N / (T·10⁶)']}
              rows={[
                ['Compilateur 1 (5M,1M,1M)', '7 × 10⁶', '5 + 2 + 3 = 10 × 10⁶', '10 / 100 = 0,10 s ★', '7 / 0,10 = 70 MIPS'],
                ['Compilateur 2 (10M,1M,1M)', '12 × 10⁶', '10 + 2 + 3 = 15 × 10⁶', '15 / 100 = 0,15 s', '12 / 0,15 = 80 MIPS ★'],
              ]}
            />
            <p className="text-xs">
              <strong>Explication :</strong> Compilateur 2 remplace des instructions lentes par beaucoup d’instructions rapides de classe A → son CPI tombe à <MathFormula tex="15/12 = 1{,}25" /> (contre <MathFormula tex="10/7 \approx 1{,}43" />), donc ses MIPS montent à 80… mais il met <strong>50 % de temps en plus</strong> (0,15 s vs 0,10 s) !
            </p>
            <ResultBanner>
              En MIPS, Compilateur 2 semble meilleur (80 vs 70). En temps réel, Compilateur 1 est 1,5× plus rapide ! Les MIPS sont trompeurs.
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'td1-5',
    group: 'td1',
    moduleId: 'm1',
    ref: 'TD 1 · Ex 1.5',
    title: 'Optimisation Mbase / Mopt / Mcomp / Mtout & Stratégie Marché (+3,4 %/mois)',
    needsCalc: true,
    prompt: (
      <div className="space-y-2">
        <ExTable
          compact
          centerCols={[1, 2, 3, 4]}
          monoCols={[1, 2, 3, 4]}
          headers={['Classe', 'Fréquence base', 'CPI Mbase (50 MHz)', 'CPI Mopt (60 MHz)', '% inst gardées (Mcomp)']}
          rows={[
            ['A', '40 %', '2', '2', '90 %'],
            ['B', '25 %', '2', '3', '90 %'],
            ['C', '25 %', '3', '3', '85 %'],
            ['D', '10 %', '4', '5', '95 %'],
          ]}
        />
        <p className="text-xs">
          1) CPI moyen de Mbase et Mopt ? · 2) Accélération Mopt / Mbase ? · 3) Accélération Mcomp / Mbase ? · 4) Accélération Mtout (Mopt + Mcomp) / Mbase ? · 5) Délais : Mopt = 4 mois, Mcomp = 3 mois, Mtout = 5 mois. Le marché progresse de <strong>3,4 % / mois</strong>. Quelle option choisir ?
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Question 1 — CPI moyen de Mbase et Mopt',
        body: (
          <div className="space-y-1.5">
            <MathFormula block tex="\text{CPI}_{\text{base}} = 0{,}40(2) + 0{,}25(2) + 0{,}25(3) + 0{,}10(4) = 0{,}80 + 0{,}50 + 0{,}75 + 0{,}40 = \mathbf{2{,}45}" />
            <MathFormula block tex="\text{CPI}_{\text{opt}} = 0{,}40(2) + 0{,}25(3) + 0{,}25(3) + 0{,}10(5) = 0{,}80 + 0{,}75 + 0{,}75 + 0{,}50 = \mathbf{2{,}80}" />
          </div>
        ),
      },
      {
        title: 'Question 2 — Accélération de Mopt (60 MHz) par rapport à Mbase (50 MHz)',
        body: (
          <div className="space-y-1.5">
            <p>Le nombre d’instructions <MathFormula tex="N" /> est inchangé (seul le matériel change) :</p>
            <MathFormula block tex="\frac{T_{\text{base}}}{T_{\text{opt}}} = \frac{N \times 2{,}45 / 50}{N \times 2{,}80 / 60} = \frac{2{,}45 \times 60}{2{,}80 \times 50} = \frac{147}{140} = \mathbf{1{,}05} \quad (+5\%)" />
          </div>
        ),
      },
      {
        title: 'Question 3 — Accélération de Mcomp (compilateur amélioré sur matériel de base 50 MHz)',
        body: (
          <div className="space-y-1.5">
            <p>
              Pour <MathFormula tex="N" /> instructions exécutées sur Mbase, le nombre de cycles sur Mcomp vaut :
            </p>
            <MathFormula block tex="N_{\text{cycles, comp}} = N \times \big[0{,}40(0{,}90)(2) + 0{,}25(0{,}90)(2) + 0{,}25(0{,}85)(3) + 0{,}10(0{,}95)(4)\big]" />
            <MathFormula block tex="= N \times (0{,}72 + 0{,}45 + 0{,}6375 + 0{,}38) = \mathbf{2{,}1875\,N}" />
            <p>Comme la fréquence reste 50 MHz :</p>
            <MathFormula block tex="\frac{T_{\text{base}}}{T_{\text{comp}}} = \frac{2{,}45\,N}{2{,}1875\,N} = \mathbf{1{,}12} \quad (+12\%)" />
          </div>
        ),
      },
      {
        title: 'Question 4 — Accélération de Mtout (60 MHz + CPI_opt + réductions compilateur)',
        body: (
          <div className="space-y-1.5">
            <MathFormula block tex="N_{\text{cycles, tout}} = N \times \big[0{,}40(0{,}90)(2) + 0{,}25(0{,}90)(3) + 0{,}25(0{,}85)(3) + 0{,}10(0{,}95)(5)\big]" />
            <MathFormula block tex="= N \times (0{,}72 + 0{,}675 + 0{,}6375 + 0{,}475) = \mathbf{2{,}5075\,N}" />
            <MathFormula block tex="\frac{T_{\text{base}}}{T_{\text{tout}}} = \frac{2{,}45 / 50}{2{,}5075 / 60} = \frac{147}{125{,}375} \approx \mathbf{1{,}1725} \quad (+17{,}25\%)" />
          </div>
        ),
      },
      {
        title: 'Question 5 — Comparaison avec l’évolution du marché (+3,4 % / mois)',
        body: (
          <div className="space-y-2.5">
            <p>Au bout de <MathFormula tex="m" /> mois, les concurrents atteignent une performance relative de <MathFormula tex="(1{,}034)^m" /> :</p>
            <ExTable
              centerCols={[1, 2, 3, 4]}
              monoCols={[1, 2, 3]}
              headers={['Option', 'Délai m', 'Notre gain', 'Gain concurrence (1,034^m)', 'Verdict']}
              rows={[
                ['Mopt (matériel seul)', '4 mois', '+5,00 % (1,05)', '1,034⁴ ≈ 1,143 (+14,3 %)', 'Dépassée à la sortie'],
                ['Mcomp (compilateur seul)', '3 mois', '+12,00 % (1,12)', '1,034³ ≈ 1,1055 (+10,55 %)', '★ BAT LE MARCHÉ !'],
                ['Mtout (les deux)', '5 mois', '+17,25 % (1,1725)', '1,034⁵ ≈ 1,182 (+18,2 %)', 'Légèrement dépassée'],
              ]}
            />
            <ResultBanner>
              Choix optimal : Mcomp (3 mois), seule option qui sera plus performante que la concurrence au moment de sa commercialisation !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  // ======================= TD 2 =======================
  {
    id: 'td2-2',
    group: 'td2',
    moduleId: 'm2',
    ref: 'TD 2 · Ex 2.2',
    title: 'Changements de base complets (Base 2 ↔ Base 8 ↔ Base 10 ↔ Base 16)',
    needsCalc: true,
    prompt: (
      <p>
        Compléter intégralement le tableau de conversion entre les bases 2, 8, 10 et 16 pour les 8 nombres donnés :{' '}
        <code className="font-mono">1100101₂</code>, <code className="font-mono">1010111₂</code>,{' '}
        <code className="font-mono">23₈</code>, <code className="font-mono">41₈</code>,{' '}
        <code className="font-mono">43₁₀</code>, <code className="font-mono">102₁₀</code>,{' '}
        <code className="font-mono">AA₁₆</code>, <code className="font-mono">2F₁₆</code>.
      </p>
    ),
    steps: [
      {
        title: 'Méthode systématique (toujours passer par le binaire !)',
        body: (
          <ul className="space-y-1 text-xs sm:text-sm">
            <li>• <strong>Bin → Octal :</strong> grouper par <strong>3 bits</strong> depuis la droite (<code className="font-mono">1100101₂ = 001|100|101 = 145₈</code>).</li>
            <li>• <strong>Bin → Hexa :</strong> grouper par <strong>4 bits</strong> depuis la droite (<code className="font-mono">1100101₂ = 0110|0101 = 65₁₆</code>).</li>
            <li>• <strong>Décimal → Bin :</strong> décomposition en puissances de 2 (<code className="font-mono">43 = 32 + 8 + 2 + 1 = 101011₂</code> ; <code className="font-mono">102 = 64 + 32 + 4 + 2 = 1100110₂</code>).</li>
          </ul>
        ),
      },
      {
        title: 'Tableau complet vérifié des 8 lignes',
        body: (
          <ExTable
            centerCols={[0, 1, 2, 3]}
            monoCols={[0, 1, 2, 3]}
            headers={['Base 2', 'Base 8 (paquets de 3)', 'Base 10', 'Base 16 (paquets de 4)']}
            rows={[
              ['1100101₂', '145₈  (001 100 101)', '101₁₀', '65₁₆  (0110 0101)'],
              ['1010111₂', '127₈  (001 010 111)', '87₁₀', '57₁₆  (0101 0111)'],
              ['10011₂', '23₈  (010 011)', '19₁₀', '13₁₆  (0001 0011)'],
              ['100001₂', '41₈  (100 001)', '33₁₀', '21₁₆  (0010 0001)'],
              ['101011₂', '53₈  (101 011)', '43₁₀', '2B₁₆  (0010 1011)'],
              ['1100110₂', '146₈  (001 100 110)', '102₁₀', '66₁₆  (0110 0110)'],
              ['10101010₂', '252₈  (010 101 010)', '170₁₀', 'AA₁₆  (1010 1010)'],
              ['101111₂', '57₈  (101 111)', '47₁₀', '2F₁₆  (0010 1111)'],
            ]}
          />
        ),
      },
    ],
  },
  {
    id: 'td2-3-7',
    group: 'td2',
    moduleId: 'm2',
    ref: 'TD 2 · Ex 2.3 & 2.7',
    title: 'Complément à 2 sur 8 bits (Ex 2.3) & Tableau Signe+VA vs C2 (Ex 2.7)',
    needsCalc: true,
    prompt: (
      <p>
        <strong>Ex 2.3 :</strong> Effectuer l’opération de complément à 2 sur 8 bits de <code className="font-mono">10001₂, 1₂, 0₂, 1111111₂, 1101101₂, 10000000₂, 11111111₂</code>.<br />
        <strong>Ex 2.7 :</strong> Compléter le tableau de correspondance entre Octet, Signe + Valeur absolue et Complément à 2.
      </p>
    ),
    steps: [
      {
        title: 'Ex 2.3 — Opposé en Complément à 2 sur 8 bits (ne pas oublier les 0 à gauche !)',
        body: (
          <div className="space-y-2">
            <p className="text-xs text-slate-500">
              <em>Rappel :</em> on commence par étendre le nombre sur 8 bits avec des 0 à gauche, puis on recopie depuis la droite jusqu’au 1er `1` inclus et on inverse tout à gauche !
            </p>
            <ExTable
              monoCols={[0, 1, 2]}
              headers={['Écriture 8 bits (x)', 'Complément à 2 (−x)', 'Vérification décimale']}
              rows={[
                ['0001 0001', '1110 1111', '+17 → −17'],
                ['0000 0001', '1111 1111', '+1 → −1'],
                ['0000 0000', '0000 0000', '0 → 0 (retenue sortante ignorée)'],
                ['0111 1111', '1000 0001', '+127 → −127'],
                ['0110 1101', '1001 0011', '+109 → −109'],
                ['1000 0000', '1000 0000  (PIÈGE !)', '−128 → OVERFLOW (+128 impossible sur 8b)'],
                ['1111 1111', '0000 0001', '−1 → +1'],
              ]}
            />
          </div>
        ),
      },
      {
        title: 'Ex 2.7 — Tableau complet Signe + Valeur absolue vs Complément à 2',
        body: (
          <ExTable
            centerCols={[0, 1, 2]}
            monoCols={[0, 1, 2]}
            headers={['Octet (8 bits)', 'Valeur en Signe + VA', 'Valeur en Complément à 2']}
            rows={[
              ['1000 1001₂', '−9₁₀  (signe -, val 9)', '−119₁₀  (−128 + 8 + 1)'],
              ['1011 0010₂', '−50₁₀  (signe -, val 32+16+2)', '−78₁₀  (−128 + 50)'],
              ['1000 1010₂ (SVA) / 1111 0110₂ (C2)', '−10₁₀', '−10₁₀'],
              ['1111 1111₂ (SVA) / 1000 0001₂ (C2)', '−127₁₀', '−127₁₀'],
              ['1011 0010₂ (SVA) / 1100 1110₂ (C2)', '−50₁₀', '−50₁₀'],
              ['1000 0000₂ (C2)', 'IMPOSSIBLE (min = −127)', '−128₁₀'],
            ]}
          />
        ),
      },
    ],
  },
  {
    id: 'td2-10',
    group: 'td2',
    moduleId: 'm2',
    ref: 'TD 2 · Ex 2.10',
    title: '6 Additions binaires 8 bits — Analyse détaillée des drapeaux SF, CF, ZF, OF',
    needsCalc: true,
    prompt: (
      <p>
        Pour chacune des 6 additions 8 bits de l’Ex 2.10, calculer le résultat sur 8 bits, déterminer les 4 drapeaux{' '}
        <strong>SF, CF, ZF, OF</strong>, puis interpréter les résultats (1) en <strong>entiers non-signés</strong> et (2) en <strong>entiers signés (complément à 2)</strong>.
      </p>
    ),
    steps: [
      {
        title: 'Rappel des 4 règles de calcul instantané des drapeaux',
        body: (
          <ul className="space-y-1 text-xs">
            <li>• <strong>SF (Sign Flag) =</strong> bit de poids fort (bit 7) du résultat 8 bits.</li>
            <li>• <strong>ZF (Zero Flag) =</strong> 1 ssi les 8 bits du résultat valent `0000 0000`.</li>
            <li>• <strong>CF (Carry Flag) =</strong> 1 ssi la somme non-signée dépasse 255 (retenue sortante du bit 7).</li>
            <li>• <strong>OF (Overflow Flag) =</strong> 1 ssi deux opérandes de <strong>même signe</strong> (bit 7 identique) donnent un résultat de <strong>signe opposé</strong>.</li>
          </ul>
        ),
      },
      {
        title: 'Résolution détaillée des 6 opérations',
        body: (
          <ExTable
            compact
            monoCols={[0, 1, 2]}
            centerCols={[2]}
            headers={['Addition 8 bits', 'Résultat 8b', 'SF CF ZF OF', 'Interprétation Non-Signé (CF)', 'Interprétation Signé C2 (OF)']}
            rows={[
              ['10001010 + 01101001', '11110011', '1 0 0 0', '138 + 105 = 243 (CF=0 : Valide)', '−118 + 105 = −13 (OF=0 : Valide)'],
              ['01110100 + 01011101', '11010001', '1 0 0 1', '116 + 93 = 209 (CF=0 : Valide)', '+116 + 93 = +209 → lu −47 (OF=1 : DÉBORDEMENT !)'],
              ['10001000 + 11100101', '01101101', '0 1 0 1', '136 + 229 = 365 → lu 109 (CF=1 : DÉBORDEMENT !)', '−120 − 27 = −147 → lu +109 (OF=1 : DÉBORDEMENT !)'],
              ['11101000 + 00111010', '00100010', '0 1 0 0', '232 + 58 = 290 → lu 34 (CF=1 : DÉBORDEMENT !)', '−24 + 58 = +34 (OF=0 : Valide)'],
              ['01001001 + 00100010', '01101011', '0 0 0 0', '73 + 34 = 107 (CF=0 : Valide)', '+73 + 34 = +107 (OF=0 : Valide)'],
              ['11111111 + 00100101', '00100100', '0 1 0 0', '255 + 37 = 292 → lu 36 (CF=1 : DÉBORDEMENT !)', '−1 + 37 = +36 (OF=0 : Valide)'],
            ]}
          />
        ),
      },
      {
        title: 'Indicateurs pertinents à retenir (Q1 & Q2)',
        body: (
          <ResultBanner>
            1) En non-signé : lire uniquement CF (débordement) et ZF (nullité). · 2) En signé C2 : lire OF (débordement), SF (signe) et ZF (nullité).
          </ResultBanner>
        ),
      },
    ],
  },
  {
    id: 'td2-12-13',
    group: 'td2',
    moduleId: 'm2',
    ref: 'TD 2 · Ex 2.12 & 2.13',
    title: 'UTF-8 aller-retour (U+1F600 & F0 9F 91 B7 49) + Alignement struct C (24 octets)',
    needsCalc: true,
    prompt: (
      <div className="space-y-1">
        <p>• <strong>Ex 2.12 :</strong> 1) Encoder <code className="font-mono font-bold">U+1F600</code> en UTF-8. 2) Trouver les code points correspondant à la suite d’octets <code className="font-mono font-bold">F0, 9F, 91, B7, 49</code>.</p>
        <p>• <strong>Ex 2.13 :</strong> Donner la disposition mémoire (avec alignement naturel) et la frontière d’alignement de <code className="font-mono">{'struct { char s[3]; double v; int x; };'}</code>.</p>
      </div>
    ),
    steps: [
      {
        title: 'Ex 2.12 Q1 — Encodage de U+1F600 en UTF-8',
        body: (
          <div className="space-y-2 text-xs sm:text-sm">
            <p>1. <code className="font-mono">0x1F600</code> est compris entre `U+10000` et `U+10FFFF` ⇒ codage sur <strong>4 octets</strong> (21 bits utiles) : <code className="font-mono">11110xxx 10xxxxxx 10xxxxxx 10xxxxxx</code>.</p>
            <p>2. Conversion binaire : <code className="font-mono">1 F 6 0 0</code> = <code className="font-mono">0001 1111 0110 0000 0000</code> → sur 21 bits découpés en <strong>3 | 6 | 6 | 6</strong> : <code className="font-mono font-bold">000 | 011111 | 011000 | 000000</code>.</p>
            <p>3. Injection dans le gabarit :</p>
            <div className="rounded-xl bg-slate-950 p-3 font-mono text-xs text-emerald-300">
              11110<strong>000</strong> &nbsp; 10<strong>011111</strong> &nbsp; 10<strong>011000</strong> &nbsp; 10<strong>000000</strong>
              <br />= <span className="text-amber-300 font-bold">F0 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 9F &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 98 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 80</span>
            </div>
          </div>
        ),
      },
      {
        title: 'Ex 2.12 Q2 — Décodage pas à pas de F0, 9F, 91, B7, 49',
        body: (
          <div className="space-y-2">
            <ExTable
              monoCols={[0, 1, 2, 3]}
              headers={['Octet', 'Binaire', 'Préfixe UTF-8', 'Bits utiles extraits']}
              rows={[
                ['F0', '11110 000', '11110 → Début 4 octets', '000'],
                ['9F', '10 011111', '10 → Continuation #1', '011111'],
                ['91', '10 010001', '10 → Continuation #2', '010001'],
                ['B7', '10 110111', '10 → Continuation #3', '110111'],
                ['49', '0 1001001', '0 → Caractère ASCII 1 octet', '1001001 (= 0x49 = \'I\')'],
              ]}
            />
            <p className="font-mono text-xs">
              Concaténation des 21 bits du 1er caractère : `000 011111 010001 110111` → regroupés par 4 depuis la droite : `0001 | 1111 | 0100 | 0111 | 0111` = <strong>1 F 4 7 7</strong>.
            </p>
            <ResultBanner>
              Les deux code points sont U+1F477 (👷) et U+0049 (lettre majuscule 'I').
            </ResultBanner>
          </div>
        ),
      },
      {
        title: 'Ex 2.13 — Carte mémoire complète (24 octets) de struct { char s[3]; double v; int x; }',
        body: (
          <div className="space-y-2.5">
            <div className="grid grid-cols-8 gap-1 font-mono text-[10px] text-center">
              {[
                '0:s[0]', '1:s[1]', '2:s[2]', '3:PAD', '4:PAD', '5:PAD', '6:PAD', '7:PAD',
                '8:v', '9:v', '10:v', '11:v', '12:v', '13:v', '14:v', '15:v',
                '16:x', '17:x', '18:x', '19:x', '20:END', '21:END', '22:END', '23:END',
              ].map((c) => (
                <div
                  key={c}
                  className={`rounded py-1.5 font-bold ${
                    c.includes('PAD') || c.includes('END')
                      ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-dashed border-rose-400/50'
                      : c.includes(':v')
                      ? 'bg-violet-500/20 text-violet-700 dark:text-violet-300'
                      : c.includes(':x')
                      ? 'bg-indigo-500/20 text-indigo-700 dark:text-indigo-300'
                      : 'bg-sky-500/20 text-sky-700 dark:text-sky-300'
                  }`}
                >
                  {c}
                </div>
              ))}
            </div>
            <ul className="space-y-1 text-xs">
              <li>• <code className="font-mono">s[3]</code> : 3 octets (@0..2), suivis de <strong>5 octets de padding</strong> (@3..7) pour que <code className="font-mono">double v</code> démarre à un multiple de 8 (@8).</li>
              <li>• <code className="font-mono">double v</code> : 8 octets (@8..15).</li>
              <li>• <code className="font-mono">int x</code> : 4 octets (@16..19, multiple de 4), suivis de <strong>4 octets de padding final</strong> (@20..23) pour que la taille totale soit multiple de 8.</li>
            </ul>
            <ResultBanner>
              Taille totale = 24 octets (dont 9 octets de padding). La structure est alignée sur une frontière de 8 octets (alignement du plus grand champ : double).
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
];
