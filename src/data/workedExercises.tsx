import React from 'react';
import { ModuleId } from '../types';
import { MathFormula } from '../components/MathText';

export type ExerciseGroup =
  | 'td1'
  | 'td2'
  | 'td3'
  | 'td4'
  | 'td5'
  | 'td6'
  | 'td7'
  | 'annale';

export interface WorkedStep {
  title: string;
  body: React.ReactNode;
}

export interface WorkedExercise {
  id: string;
  group: ExerciseGroup;
  moduleId: ModuleId;
  ref: string;
  title: string;
  needsCalc?: boolean;
  needsRiscv?: boolean;
  prompt: React.ReactNode;
  steps: WorkedStep[];
}

export const EXERCISE_GROUP_LABELS: { id: ExerciseGroup | 'all'; label: string }[] = [
  { id: 'all', label: 'Tous (23)' },
  { id: 'td1', label: 'TD 1 · Perf' },
  { id: 'td2', label: 'TD 2 · Info' },
  { id: 'td3', label: 'TD 3 · Logique' },
  { id: 'td4', label: 'TD 4 · Automates' },
  { id: 'td5', label: 'TD 5 · RISC-V' },
  { id: 'td6', label: 'TD 6 · Codage & CPU' },
  { id: 'td7', label: 'TD 7 · Pipeline & Cache' },
  { id: 'annale', label: 'Annale 24/25' },
];

export const WORKED_EXERCISES: WorkedExercise[] = [
  // ======================= TD 1 =======================
  {
    id: 'td1-1',
    group: 'td1',
    moduleId: 'm1',
    ref: 'TD 1 · Ex 1.1',
    title: 'Comparaison complète S₁ vs S₂ (Rentabilité, Débit, MIPS, CPI, P2)',
    needsCalc: true,
    prompt: (
      <div className="space-y-1.5">
        <p>
          <strong>S₁</strong> coûte <strong>10 000 €</strong> (<MathFormula tex="f_1 = 20\text{ MHz}" />, P1 = 10 s, P2 = 3 s, P1 exécute <MathFormula tex="20\times 10^6" /> inst).
          <strong> S₂</strong> coûte <strong>15 000 €</strong> (<MathFormula tex="f_2 = 30\text{ MHz}" />, P1 = 5 s, P2 = 4 s, P1 exécute <MathFormula tex="16\times 10^6" /> inst).
        </p>
        <p className="text-xs text-slate-500">
          1) Plus rentable pour P1 seul ? 2) Meilleure perf & rentabilité pour charge égale (P1+P2) ? 3) Débit d’instructions (MIPS) sur P1 ? 4) CPI de P1 sur S₁ et S₂ ? 5) Nb d’instructions de P2 à CPI identique ?
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Question 1 — Rentabilité sur le Programme 1 seul',
        body: (
          <div className="space-y-1">
            <MathFormula block tex="R_1 = \frac{1}{10 \times 10\,000} = \frac{1}{100\,000} \quad ; \quad R_2 = \frac{1}{5 \times 15\,000} = \frac{1}{75\,000}" />
            <p>
              Rapport : <MathFormula tex="R_2 / R_1 = 100\,000 / 75\,000 = 4/3 \approx \mathbf{1{,}333}" /> ⇒ <strong>S₂ est 1,33× (33,3 %) plus rentable que S₁</strong> pour P1.
            </p>
          </div>
        ),
      },
      {
        title: 'Question 2 — Charge de travail mixte (P1 + P2 à parts égales)',
        body: (
          <div className="space-y-1">
            <p>• Temps totaux : <MathFormula tex="T_{S1} = 10 + 3 = 13\text{ s}" /> et <MathFormula tex="T_{S2} = 5 + 4 = 9\text{ s}" />.</p>
            <p>• <strong>Performance :</strong> S₂ est plus rapide de <MathFormula tex="13 / 9 \approx \mathbf{1{,}444\times}" /> (+44,4 %).</p>
            <p>• <strong>Rentabilité :</strong> <MathFormula tex="R_1 = 1/(13\times 10\,000) = 1/130\,000" /> vs <MathFormula tex="R_2 = 1/(9\times 15\,000) = 1/135\,000" /> ⇒ <strong>S₁ redevient plus rentable</strong> de <MathFormula tex="135/130 \approx \mathbf{1{,}038\times}" /> (+3,85 %) !</p>
          </div>
        ),
      },
      {
        title: 'Question 3 & 4 — Débit d’instructions et CPI sur P1',
        body: (
          <div className="space-y-1">
            <p>• <strong>Q3 (inst/s sur P1) :</strong> S₁ = <MathFormula tex="20\times 10^6 / 10 = \mathbf{2\text{ MIPS}}" /> ; S₂ = <MathFormula tex="16\times 10^6 / 5 = \mathbf{3{,}2\text{ MIPS}}" />.</p>
            <p>• <strong>Q4 (CPI = T·f / N) :</strong></p>
            <MathFormula block tex="\text{CPI}_1 = \frac{10 \times 20\times 10^6}{20\times 10^6} = \mathbf{10} \qquad ; \qquad \text{CPI}_2 = \frac{5 \times 30\times 10^6}{16\times 10^6} = \frac{150}{16} = \mathbf{9{,}375}" />
          </div>
        ),
      },
      {
        title: 'Question 5 — Nombre d’instructions du Programme 2 (à CPI identique)',
        body: (
          <MathFormula block tex="N_{2, S1} = \frac{3 \times 20\times 10^6}{10} = \mathbf{6\times 10^6} \qquad ; \qquad N_{2, S2} = \frac{4 \times 30\times 10^6}{9{,}375} = \mathbf{12{,}8\times 10^6}" />
        ),
      },
    ],
  },
  {
    id: 'td1-3',
    group: 'td1',
    moduleId: 'm1',
    ref: 'TD 1 · Ex 1.2 & 1.3',
    title: 'Objectif de fréquence (Ex 1.2) & Comparaison A vs B (Ex 1.3)',
    needsCalc: true,
    prompt: (
      <div className="space-y-1">
        <p>• <strong>Ex 1.2 :</strong> Un programme met 10 s sur A (100 MHz). On veut 6 s sur B, mais B nécessite 1,2× plus de cycles que A. Quelle fréquence <MathFormula tex="f_B" /> viser ?</p>
        <p>• <strong>Ex 1.3 :</strong> Machine A (<MathFormula tex="T_{\text{clk}} = 10\text{ ns}" />, CPI = 2) vs Machine B (<MathFormula tex="T_{\text{clk}} = 20\text{ ns}" />, CPI = 1,2) sur le même programme. Laquelle est la plus rapide et de combien ?</p>
      </div>
    ),
    steps: [
      {
        title: 'Ex 1.2 — Fréquence cible de la machine B',
        body: (
          <div className="space-y-1">
            <p>Cycles sur A : <MathFormula tex="10\text{ s} \times 100\text{ MHz} = 10^9" /> cycles ⇒ Cycles sur B = <MathFormula tex="1{,}2 \times 10^9" />.</p>
            <MathFormula block tex="f_B = \frac{1{,}2 \times 10^9}{6\text{ s}} = \mathbf{200\text{ MHz}}" />
          </div>
        ),
      },
      {
        title: 'Ex 1.3 — Comparaison Machine A vs Machine B',
        body: (
          <div className="space-y-1">
            <MathFormula block tex="T_A = 20\,N\text{ ns} \quad ; \quad T_B = 24\,N\text{ ns} \quad \Rightarrow \quad \frac{T_B}{T_A} = \mathbf{1{,}2}" />
            <p className="font-semibold text-emerald-700 dark:text-emerald-400">
              Machine A est 1,2× plus rapide (soit 20 % plus rapide) que Machine B.
            </p>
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
    title: 'Choix de compilateur & Paradoxe officiel des MIPS (100 MHz)',
    needsCalc: true,
    prompt: (
      <p>
        Classes d’instructions : <strong>A (CPI=1), B (CPI=2), C (CPI=3)</strong>.
        1) Séquence 1 = (2, 1, 2) vs Séquence 2 = (4, 1, 1) : plus d’instructions ? plus rapide ? CPI ?
        2) À <strong>100 MHz</strong>, Compilateur 1 = (5M, 1M, 1M) vs Compilateur 2 = (10M, 1M, 1M) : qui gagne en MIPS vs en temps d’exécution ?
      </p>
    ),
    steps: [
      {
        title: 'Question 1 — Séquence 1 vs Séquence 2',
        body: (
          <ul className="space-y-1">
            <li>• <strong>Seq 1 :</strong> 2+1+2 = <strong>5 inst</strong> · Cycles = <MathFormula tex="2(1)+1(2)+2(3) = 10" /> · <MathFormula tex="\text{CPI}_1 = 10/5 = \mathbf{2}" />.</li>
            <li>• <strong>Seq 2 :</strong> 4+1+1 = <strong>6 inst</strong> (exécute plus d’instructions !) · Cycles = <MathFormula tex="4(1)+1(2)+1(3) = \mathbf{9}" /> (<strong>plus rapide !</strong>) · <MathFormula tex="\text{CPI}_2 = 9/6 = \mathbf{1{,}5}" />.</li>
          </ul>
        ),
      },
      {
        title: 'Question 2 — Compilateur 1 vs Compilateur 2 à 100 MHz',
        body: (
          <div className="space-y-1.5">
            <p>• <strong>Compilateur 1 :</strong> 7M inst, <MathFormula tex="5(1)+1(2)+1(3) = 10\text{M}" /> cycles ⇒ <MathFormula tex="T_1 = 10/100 = \mathbf{0{,}10\text{ s}}" /> · <MathFormula tex="\text{MIPS}_1 = 7/0{,}10 = \mathbf{70\text{ MIPS}}" />.</p>
            <p>• <strong>Compilateur 2 :</strong> 12M inst, <MathFormula tex="10(1)+1(2)+1(3) = 15\text{M}" /> cycles ⇒ <MathFormula tex="T_2 = 15/100 = \mathbf{0{,}15\text{ s}}" /> · <MathFormula tex="\text{MIPS}_2 = 12/0{,}15 = \mathbf{80\text{ MIPS}}" />.</p>
            <p className="font-semibold text-rose-600 dark:text-rose-400">
              Conclusion piège : Compilateur 2 affiche plus de MIPS (80 vs 70), mais Compilateur 1 est 1,5× plus rapide en temps réel (0,10 s vs 0,15 s) !
            </p>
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
    title: 'Stratégie Mbase / Mopt / Mcomp / Mtout + Évolution du marché (+3,4 %/mois)',
    needsCalc: true,
    prompt: (
      <p>
        <strong>Mbase (50 MHz) :</strong> A(CPI=2, 40%), B(2, 25%), C(3, 25%), D(4, 10%).{' '}
        <strong>Mopt (60 MHz, 4 mois) :</strong> CPI=(2, 3, 3, 5).{' '}
        <strong>Mcomp (50 MHz, 3 mois) :</strong> conserve (90%, 90%, 85%, 95%) des inst.{' '}
        <strong>Mtout (60 MHz, 5 mois) :</strong> combine matériel + compilateur.
        Calculer les accélérations par rapport à Mbase et décider quelle option choisir si le marché progresse de <strong>3,4 % / mois</strong>.
      </p>
    ),
    steps: [
      {
        title: 'Q1 & Q2 — CPI moyen et Accélération de Mopt',
        body: (
          <div className="space-y-1">
            <p>• <MathFormula tex="\text{CPI}_{\text{base}} = 0{,}4(2)+0{,}25(2)+0{,}25(3)+0{,}1(4) = \mathbf{2{,}45}" />.</p>
            <p>• <MathFormula tex="\text{CPI}_{\text{opt}} = 0{,}4(2)+0{,}25(3)+0{,}25(3)+0{,}1(5) = \mathbf{2{,}80}" />.</p>
            <p>• <MathFormula tex="\text{Speedup}(\text{Mopt}/\text{Mbase}) = \frac{2{,}45 / 50}{2{,}80 / 60} = \frac{147}{140} = \mathbf{1{,}05}" /> (+5 %).</p>
          </div>
        ),
      },
      {
        title: 'Q3 & Q4 — Accélérations de Mcomp et Mtout',
        body: (
          <div className="space-y-1">
            <p>• <strong>Mcomp (50 MHz) :</strong> cycles relatifs = <MathFormula tex="0{,}4(0{,}9)(2)+0{,}25(0{,}9)(2)+0{,}25(0{,}85)(3)+0{,}1(0{,}95)(4) = 2{,}1875" /> ⇒ Speedup = <MathFormula tex="2{,}45 / 2{,}1875 = \mathbf{1{,}12}" /> (<strong>+12 %</strong>).</p>
            <p>• <strong>Mtout (60 MHz) :</strong> cycles relatifs = <MathFormula tex="0{,}4(0{,}9)(2)+0{,}25(0{,}9)(3)+0{,}25(0{,}85)(3)+0{,}1(0{,}95)(5) = 2{,}5075" /> ⇒ Speedup = <MathFormula tex="\frac{2{,}45/50}{2{,}5075/60} = \frac{147}{125{,}375} \approx \mathbf{1{,}1725}" /> (<strong>+17,25 %</strong>).</p>
          </div>
        ),
      },
      {
        title: 'Q5 — Comparaison avec la concurrence (+3,4 % par mois)',
        body: (
          <div className="space-y-1">
            <p>• Après 4 mois (<strong>Mopt</strong>) : concurrence = <MathFormula tex="1{,}034^4 \approx 1{,}143" /> (+14,3 %) &gt; +5 % → <strong>dépassée !</strong></p>
            <p>• Après 3 mois (<strong>Mcomp</strong>) : concurrence = <MathFormula tex="1{,}034^3 \approx 1{,}1055" /> (+10,55 %) &lt; <strong>+12 %</strong> → <strong>GAGNANTE !</strong></p>
            <p>• Après 5 mois (<strong>Mtout</strong>) : concurrence = <MathFormula tex="1{,}034^5 \approx 1{,}182" /> (+18,2 %) &gt; +17,25 % → <strong>légèrement dépassée !</strong></p>
            <p className="font-semibold text-emerald-700 dark:text-emerald-400">
              Décision : lancer uniquement l’optimisation compilateur (Mcomp, 3 mois), seule option qui bat le marché à sa sortie !
            </p>
          </div>
        ),
      },
    ],
  },

  // ======================= TD 2 =======================
  {
    id: 'td2-2-7',
    group: 'td2',
    moduleId: 'm2',
    ref: 'TD 2 · Ex 2.2, 2.3 & 2.7',
    title: 'Conversions multi-bases, Piège -128 en C2 & Signe+VA vs C2',
    needsCalc: true,
    prompt: (
      <p>
        1) Convertir <code className="font-mono">1100101₂</code>, <code className="font-mono">23₈</code>, <code className="font-mono">43₁₀</code> et <code className="font-mono">2F₁₆</code> dans les 4 bases (Ex 2.2).
        2) Calculer l’opposé en C2 sur 8 bits de <code className="font-mono">10000000₂</code> et <code className="font-mono">11111111₂</code> (Ex 2.3).
        3) Compléter le tableau Signe+VA vs C2 pour <code className="font-mono">10001001₂</code>, <code className="font-mono">-10</code> et <code className="font-mono">-128</code> (Ex 2.7).
      </p>
    ),
    steps: [
      {
        title: 'Ex 2.2 — Table de conversions complète',
        body: (
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700 font-mono text-xs">
            <table className="w-full text-center">
              <thead className="bg-slate-100 dark:bg-slate-800">
                <tr><th className="p-2">Base 2</th><th className="p-2">Base 8</th><th className="p-2">Base 10</th><th className="p-2">Base 16</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr><td className="p-2">1100101</td><td className="p-2">145</td><td className="p-2">101</td><td className="p-2">65</td></tr>
                <tr><td className="p-2">1010111</td><td className="p-2">127</td><td className="p-2">87</td><td className="p-2">57</td></tr>
                <tr><td className="p-2">10011</td><td className="p-2">23</td><td className="p-2">19</td><td className="p-2">13</td></tr>
                <tr><td className="p-2">101011</td><td className="p-2">53</td><td className="p-2">43</td><td className="p-2">2B</td></tr>
                <tr><td className="p-2">10101010</td><td className="p-2">252</td><td className="p-2">170</td><td className="p-2">AA</td></tr>
                <tr><td className="p-2">101111</td><td className="p-2">57</td><td className="p-2">47</td><td className="p-2">2F</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        title: 'Ex 2.3 & 2.7 — Pièges classiques du Complément à 2 sur 8 bits',
        body: (
          <ul className="space-y-1 text-xs sm:text-sm">
            <li>• <strong>Piège `10000000₂` (-128) :</strong> inverser (`01111111`) + 1 = <code className="font-mono font-bold">10000000₂</code> ! Son opposé (+128) déborde de <MathFormula tex="[-128,+127]" />.</li>
            <li>• <code className="font-mono">11111111₂</code> (−1) → opposé = <code className="font-mono">00000001₂</code> (+1).</li>
            <li>• <code className="font-mono">10001001₂</code> : vaut <strong>−9</strong> en Signe+VA, mais <strong>−119</strong> en C2 (−128 + 8 + 1).</li>
            <li>• <strong>−10 :</strong> Signe+VA = <code className="font-mono">10001010₂</code> · C2 = <code className="font-mono">11110110₂</code>.</li>
            <li>• <strong>−128 :</strong> <strong>IMPOSSIBLE</strong> en Signe+VA sur 8 bits (min = −127) ; en C2 = <code className="font-mono">10000000₂</code>.</li>
          </ul>
        ),
      },
    ],
  },
  {
    id: 'td2-10',
    group: 'td2',
    moduleId: 'm2',
    ref: 'TD 2 · Ex 2.10',
    title: '6 Additions 8 bits : calcul exact des drapeaux SF, CF, ZF, OF',
    needsCalc: true,
    prompt: (
      <p>
        Calculer le résultat 8 bits et les 4 indicateurs (<strong>SF, CF, ZF, OF</strong>) des 6 additions de l’Ex 2.10, puis indiquer si le résultat est valide en <strong>non-signé</strong> (vérifier CF) et en <strong>signé C2</strong> (vérifier OF).
      </p>
    ),
    steps: [
      {
        title: 'Tableau complet vérifié des 6 additions (Ex 2.10)',
        body: (
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700 font-mono text-[11px]">
            <table className="w-full text-left">
              <thead className="bg-slate-100 dark:bg-slate-800">
                <tr>
                  <th className="p-2">Opération</th>
                  <th className="p-2">Résultat 8b</th>
                  <th className="p-2">SF CF ZF OF</th>
                  <th className="p-2 font-sans">Non-signé (CF)</th>
                  <th className="p-2 font-sans">Signé C2 (OF)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr><td className="p-2">10001010 + 01101001</td><td className="p-2 font-bold">11110011</td><td className="p-2">1 0 0 0</td><td className="p-2 font-sans">138+105=243 (OK)</td><td className="p-2 font-sans">−118+105=−13 (OK)</td></tr>
                <tr><td className="p-2">01110100 + 01011101</td><td className="p-2 font-bold">11010001</td><td className="p-2 text-rose-500 font-bold">1 0 0 1</td><td className="p-2 font-sans">116+93=209 (OK)</td><td className="p-2 font-sans text-rose-500">116+93→−47 (OF=1 !)</td></tr>
                <tr><td className="p-2">10001000 + 11100101</td><td className="p-2 font-bold">01101101</td><td className="p-2 text-rose-500 font-bold">0 1 0 1</td><td className="p-2 font-sans text-rose-500">136+229=365 (CF=1 !)</td><td className="p-2 font-sans text-rose-500">−120−27→+109 (OF=1 !)</td></tr>
                <tr><td className="p-2">11101000 + 00111010</td><td className="p-2 font-bold">00100010</td><td className="p-2">0 1 0 0</td><td className="p-2 font-sans text-rose-500">232+58=290 (CF=1 !)</td><td className="p-2 font-sans">−24+58=+34 (OK)</td></tr>
                <tr><td className="p-2">01001001 + 00100010</td><td className="p-2 font-bold">01101011</td><td className="p-2">0 0 0 0</td><td className="p-2 font-sans">73+34=107 (OK)</td><td className="p-2 font-sans">+73+34=+107 (OK)</td></tr>
                <tr><td className="p-2">11111111 + 00100101</td><td className="p-2 font-bold">00100100</td><td className="p-2">0 1 0 0</td><td className="p-2 font-sans text-rose-500">255+37=292 (CF=1 !)</td><td className="p-2 font-sans">−1+37=+36 (OK)</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        title: 'Interprétation examen (Q1 & Q2)',
        body: (
          <p>
            • En <strong>non-signé</strong> : seuls <strong>CF</strong> (débordement) et <strong>ZF</strong> sont pertinents (SF et OF n’ont aucun sens).<br />
            • En <strong>signé (C2)</strong> : <strong>OF</strong> (débordement), <strong>SF</strong> (signe) et <strong>ZF</strong> sont pertinents (CF est ignoré).
          </p>
        ),
      },
    ],
  },
  {
    id: 'td2-12-13',
    group: 'td2',
    moduleId: 'm2',
    ref: 'TD 2 · Ex 2.12 & 2.13',
    title: 'Décodage UTF-8 (F0 9F 91 B7 49) & Alignement struct { char s[3]; double v; int x; }',
    needsCalc: true,
    prompt: (
      <div className="space-y-1">
        <p>• <strong>Ex 2.12 Q2 :</strong> Décoder les code points Unicode de la suite d’octets UTF-8 <code className="font-mono font-bold">F0, 9F, 91, B7, 49</code>.</p>
        <p>• <strong>Ex 2.13 :</strong> Donner la disposition mémoire et l’alignement de <code className="font-mono">{'struct { char s[3]; double v; int x; };'}</code>.</p>
      </div>
    ),
    steps: [
      {
        title: 'Ex 2.12 Q2 — Découpage des préfixes UTF-8',
        body: (
          <div className="space-y-1.5 font-mono text-xs">
            <p>• <code className="font-bold">F0 = 11110000</code> commence par <code className="font-bold">11110</code> ⇒ caractère sur <strong>4 octets</strong> (<code className="font-bold">F0 9F 91 B7</code>) :</p>
            <p className="pl-3">F0 (`11110`<strong>000</strong>) · 9F (`10`<strong>011111</strong>) · 91 (`10`<strong>010001</strong>) · B7 (`10`<strong>110111</strong>)</p>
            <p className="pl-3">Bits concaténés : `000 011111 010001 110111` = `0001 1111 0100 0111 0111` = <strong className="text-emerald-600 dark:text-emerald-400">U+1F477</strong> (👷).</p>
            <p>• <code className="font-bold">49 = 01001001</code> commence par <code className="font-bold">0</code> ⇒ caractère ASCII 1 octet = <strong className="text-emerald-600 dark:text-emerald-400">U+0049</strong> (73 = <code className="font-bold">'I'</code>).</p>
          </div>
        ),
      },
      {
        title: 'Ex 2.13 — Représentation mémoire de struct { char s[3]; double v; int x; }',
        body: (
          <div className="space-y-1">
            <p>• <code className="font-mono">s[0..2]</code> : octets <strong>0, 1, 2</strong> (3 octets) + <strong>5 octets de padding</strong> (3..7) pour aligner <code className="font-mono">double v</code> sur un multiple de 8.</p>
            <p>• <code className="font-mono">double v</code> : octets <strong>8..15</strong> (8 octets).</p>
            <p>• <code className="font-mono">int x</code> : octets <strong>16..19</strong> (4 octets) + <strong>4 octets de padding final</strong> (20..23) pour être multiple de 8.</p>
            <p className="font-semibold text-emerald-700 dark:text-emerald-400">
              → Taille totale = 24 octets. Oui, la structure est alignée sur une frontière de 8 octets (alignement du plus grand champ, double).
            </p>
          </div>
        ),
      },
    ],
  },

  // ======================= TD 3 =======================
  {
    id: 'td3-2-4',
    group: 'td3',
    moduleId: 'm3',
    ref: 'TD 3 · Ex 3.2 & 3.4',
    title: 'Karnaugh de G₁, G₂ (Ex 3.2) & Simplifications H₁, H₂, H₃ (Ex 3.4)',
    prompt: (
      <div className="space-y-1">
        <p>• <strong>Ex 3.2 :</strong> Simplifier par Karnaugh <MathFormula tex="G_1" /> (vaut 1 en 100, 101, 110) et <MathFormula tex="G_2" /> (vaut 1 en 100, 101, 011, 111).</p>
        <p>• <strong>Ex 3.4 :</strong> Simplifier algébriquement : <MathFormula tex="H_1 = A + \overline{A}B + \overline{A+\overline{B}C} + \overline{A+B} + \overline{C}D" />, <MathFormula tex="H_2 = \overline{A}+\overline{A}B+B\overline{C}\overline{D}+B\overline{D}" />, <MathFormula tex="H_3 = A\overline{B}C + (\overline{B}+\overline{C})(\overline{B}+\overline{D}) + \overline{A+C+D}" />.</p>
      </div>
    ),
    steps: [
      {
        title: 'Ex 3.2 — Simplifications Karnaugh de G₁ et G₂',
        body: (
          <div className="space-y-1">
            <p>• <strong>G₁ :</strong> deux paires se chevauchant en `100` (`100+101` et `100+110`) ⇒ <MathFormula tex="G_1 = \mathbf{A\overline{B} + A\overline{C}}" />.</p>
            <p>• <strong>G₂ :</strong> attention à l’ordre non standard des lignes du TD ! Paires `100+101` (<MathFormula tex="A\overline{B}" />) et `011+111` (<MathFormula tex="BC" />) ⇒ <MathFormula tex="G_2 = \mathbf{A\overline{B} + BC}" />.</p>
          </div>
        ),
      },
      {
        title: 'Ex 3.4 — Simplifications algébriques (piège H₁ = 1 !)',
        body: (
          <ul className="space-y-1.5">
            <li>• <strong>H₁ :</strong> <MathFormula tex="A + \overline{A}B = A + B" />, or <MathFormula tex="(A + B) + \overline{A + B} = \mathbf{1}" /> ⇒ <MathFormula tex="H_1 = 1 + \dots = \mathbf{1}" /> !</li>
            <li>• <strong>H₂ :</strong> par absorption 1, <MathFormula tex="\overline{A} + \overline{A}B = \overline{A}" /> et <MathFormula tex="B\overline{D} + B\overline{D}\overline{C} = B\overline{D}" /> ⇒ <MathFormula tex="H_2 = \mathbf{\overline{A} + B\overline{D}}" />.</li>
            <li>• <strong>H₃ :</strong> <MathFormula tex="(\overline{B}+\overline{C})(\overline{B}+\overline{D}) = \overline{B} + \overline{C}\overline{D}" />. Par absorption, <MathFormula tex="\overline{B}" /> absorbe <MathFormula tex="A\overline{B}C" /> et <MathFormula tex="\overline{C}\overline{D}" /> absorbe <MathFormula tex="\overline{A+C+D} = \overline{A}\overline{C}\overline{D}" /> ⇒ <MathFormula tex="H_3 = \mathbf{\overline{B} + \overline{C}\overline{D}}" />.</li>
          </ul>
        ),
      },
    ],
  },
  {
    id: 'td3-5',
    group: 'td3',
    moduleId: 'm3',
    ref: 'TD 3 · Ex 3.5',
    title: 'Expressions logiques de Carry (C) et Overflow (V) en fonction de b_x, b_y, b_r',
    prompt: (
      <p>
        Exprimer les bits de retenue <strong>C (Carry)</strong> et de débordement signé <strong>V (oVerflow)</strong> d’une addition 8 bits uniquement en fonction des bits de poids fort <MathFormula tex="b_x, b_y" /> des opérandes et <MathFormula tex="b_r" /> du résultat.
      </p>
    ),
    steps: [
      {
        title: 'Formule logique du bit Overflow (V)',
        body: (
          <div className="space-y-1">
            <p>Un débordement signé survient ssi 2 positifs (`0,0`) donnent un négatif (`1`), OU 2 négatifs (`1,1`) donnent un positif (`0`) :</p>
            <MathFormula block tex="V = \overline{b_x}\,\overline{b_y}\,b_r + b_x\,b_y\,\overline{b_r}" />
          </div>
        ),
      },
      {
        title: 'Formule logique du bit Carry (C)',
        body: (
          <div className="space-y-1">
            <p>Une retenue sortante du bit de poids fort existe ssi les deux MSB valent 1 (<MathFormula tex="b_x b_y" />), OU l’un des deux vaut 1 et le MSB résultat vaut 0 (ce qui prouve qu’une retenue entrante a fait déborder le MSB !) :</p>
            <MathFormula block tex="C = b_x\,b_y + b_x\,\overline{b_r} + b_y\,\overline{b_r} = b_x\,b_y + (b_x + b_y)\,\overline{b_r}" />
          </div>
        ),
      },
    ],
  },
  {
    id: 'td3-7',
    group: 'td3',
    moduleId: 'm3',
    ref: 'TD 3 · Ex 3.7',
    title: 'Demi-soustracteur & Soustracteur complet 1 bit (sub1)',
    prompt: (
      <p>
        1) Établir la table de vérité et les équations d’un demi-soustracteur <MathFormula tex="(D, R) = \text{demi-sub}(A, B)" /> calculant <MathFormula tex="A - B" />.{' '}
        2) En déduire les équations du soustracteur complet <MathFormula tex="(D, R_s) = \text{sub}_1(A, B, R_e)" /> bâti avec 2 demi-soustracteurs.
      </p>
    ),
    steps: [
      {
        title: 'Étape 1 — Demi-soustracteur (A − B)',
        body: (
          <div className="space-y-1">
            <p>• <code className="font-mono">0−0 = (0,0)</code> · <code className="font-mono">0−1 = (1, emprunt 1)</code> · <code className="font-mono">1−0 = (1,0)</code> · <code className="font-mono">1−1 = (0,0)</code>.</p>
            <MathFormula block tex="D = A \oplus B \qquad ; \qquad R = \overline{A} \cdot B" />
          </div>
        ),
      },
      {
        title: 'Étape 2 — Soustracteur complet 1 bit (2 demi-soustracteurs + 1 porte OR)',
        body: (
          <div className="space-y-1">
            <p>• 1er demi-sub sur <MathFormula tex="(A, B)" /> → <MathFormula tex="D_1 = A \oplus B,\; R_{s1} = \overline{A}B" />. 2e demi-sub sur <MathFormula tex="(D_1, R_e)" /> → <MathFormula tex="D = D_1 \oplus R_e,\; R_{s2} = \overline{D_1}R_e" />.</p>
            <MathFormula block tex="D = A \oplus B \oplus R_e \qquad ; \qquad R_s = R_{s1} + R_{s2} = \overline{A}\cdot B + R_e\cdot\overline{(A \oplus B)}" />
          </div>
        ),
      },
    ],
  },

  // ======================= TD 4 =======================
  {
    id: 'td4-2',
    group: 'td4',
    moduleId: 'm4',
    ref: 'TD 4 · Ex 4.2',
    title: 'Compteur Cyclique de Johnson 3 bits (Bascules D et T)',
    prompt: (
      <p>
        Réaliser le circuit cyclique sans entrée dont les 3 sorties <MathFormula tex="(x, y, z)" /> parcourent{' '}
        <code className="font-mono font-bold">000 → 100 → 110 → 111 → 011 → 001 → 000</code> avec des bascules <strong>D</strong> puis <strong>T</strong>.
      </p>
    ),
    steps: [
      {
        title: 'Étape 1 — Table de transitions (010 et 101 inutilisés = X)',
        body: (
          <p className="font-mono text-xs">
            000→100 | 100→110 | 110→111 | 111→011 | 011→001 | 001→000.
          </p>
        ),
      },
      {
        title: 'Étape 2 — Bascules D (Registre à décalage + 1 porte NOT) & Bascules T',
        body: (
          <div className="space-y-2">
            <MathFormula block tex="\text{Bascules D : } D_x = \overline{z}, \quad D_y = x, \quad D_z = y" />
            <MathFormula block tex="\text{Bascules T : } T_x = \overline{x \oplus z}, \quad T_y = y \oplus x, \quad T_z = z \oplus y" />
          </div>
        ),
      },
    ],
  },
  {
    id: 'td4-3',
    group: 'td4',
    moduleId: 'm4',
    ref: 'TD 4 · Ex 4.3',
    title: 'Détecteur de transitions positives (front montant 0 → 1, D & JK)',
    prompt: (
      <p>
        Concevoir un circuit de Moore d’entrée <MathFormula tex="e" /> dont la sortie <MathFormula tex="s" /> vaut <strong>1 uniquement pendant le cycle qui suit un passage de 0 à 1</strong> de <MathFormula tex="e" /> (puis retombe à 0 même si <MathFormula tex="e" /> reste à 1). Réaliser avec des bascules <strong>D</strong> puis <strong>JK</strong>.
      </p>
    ),
    steps: [
      {
        title: 'Étape 1 — 3 états de Moore (codés sur 2 bascules, 11 = X)',
        body: (
          <ul className="space-y-1 text-xs sm:text-sm">
            <li>• <MathFormula tex="E_0(00, s=0)" /> : entrée vaut 0. Si <MathFormula tex="e=0 \to E_0" /> ; si <MathFormula tex="e=1 \to E_1" />.</li>
            <li>• <MathFormula tex="E_1(01, s=1)" /> : front montant détecté ! Si <MathFormula tex="e=0 \to E_0" /> ; si <MathFormula tex="e=1 \to E_2" />.</li>
            <li>• <MathFormula tex="E_2(10, s=0)" /> : entrée reste à 1. Si <MathFormula tex="e=0 \to E_0" /> ; si <MathFormula tex="e=1 \to E_2" />.</li>
            <li>• <strong>Sortie :</strong> <MathFormula tex="s = q_0" /> (puisque `11` est inutilisé).</li>
          </ul>
        ),
      },
      {
        title: 'Étape 2 — Équations simplifiées (Bascules D vs Bascules JK)',
        body: (
          <div className="space-y-2">
            <MathFormula block tex="\text{Bascules D : } D_1 = e\cdot(q_1 + q_0) \qquad ; \qquad D_0 = e\cdot\overline{q_1}\cdot\overline{q_0}" />
            <MathFormula block tex="\text{Bascules JK : } J_1 = q_0\cdot e,\; K_1 = \overline{e} \qquad ; \qquad J_0 = \overline{q_1}\cdot e,\; K_0 = 1" />
          </div>
        ),
      },
    ],
  },
  {
    id: 'td4-4',
    group: 'td4',
    moduleId: 'm4',
    ref: 'TD 4 · Ex 4.4',
    title: 'Commande d’un Passage à niveau (Capteurs I & O, max 2 trains)',
    prompt: (
      <p>
        Deux capteurs <MathFormula tex="I" /> (entrée) et <MathFormula tex="O" /> (sortie) signalent un train (1 cycle). Max <strong>2 trains</strong> simultanés entre <MathFormula tex="I" /> et <MathFormula tex="O" /> ; un train peut entrer en même temps qu’un autre sort. La barrière <MathFormula tex="B = 1" /> (fermée) s’il y a au moins 1 train. Donner l’automate et les équations en bascules <strong>D</strong>.
      </p>
    ),
    steps: [
      {
        title: 'Étape 1 — 3 états = nombre de trains dans la zone (11 = X)',
        body: (
          <ul className="space-y-1 text-xs sm:text-sm">
            <li>• <MathFormula tex="E_0(00, B=0)" /> : 0 train · <MathFormula tex="E_1(01, B=1)" /> : 1 train · <MathFormula tex="E_2(10, B=1)" /> : 2 trains.</li>
            <li>• <strong>Règle d’or :</strong> si <MathFormula tex="I = O" /> (`00` ou `11` : rien OU 1 entre + 1 sort) ⇒ on <strong>reste</strong> dans le même état !</li>
            <li>• Si <MathFormula tex="I=1, O=0" /> : <MathFormula tex="E_0 \to E_1,\; E_1 \to E_2" /> (en <MathFormula tex="E_2" /> impossible ⇒ `X`).</li>
            <li>• Si <MathFormula tex="I=0, O=1" /> : <MathFormula tex="E_2 \to E_1,\; E_1 \to E_0" /> (en <MathFormula tex="E_0" /> impossible ⇒ `X`).</li>
          </ul>
        ),
      },
      {
        title: 'Étape 2 — Sortie B et Équations D (après Karnaugh avec les X !)',
        body: (
          <div className="space-y-1">
            <MathFormula block tex="B = q_1 + q_0" />
            <MathFormula block tex="D_1 = q_1(I + \overline{O}) + q_0\,I\,\overline{O} \qquad ; \qquad D_0 = q_0 \oplus I \oplus O" />
          </div>
        ),
      },
    ],
  },

  // ======================= TD 5 =======================
  {
    id: 'td5-basics',
    group: 'td5',
    moduleId: 'm6',
    ref: 'TD 5 · Ex 5.1, 5.2, 5.6 & 5.9',
    title: 'Arithmétique, n-ième bit (Ex 5.2), impair (Ex 5.6) & multrusse (Ex 5.9)',
    needsRiscv: true,
    prompt: (
      <p>
        Traduire en RISC-V : (1) <code className="font-mono">a0 = 3*t0</code> et <code className="font-mono">(t0+t1)/8 + t2%2</code> ; (2) placer dans <code className="font-mono">a2</code> le <code className="font-mono">a1</code>-ième bit de <code className="font-mono">a0</code> (Ex 5.2) ; (3) <code className="font-mono">int impair(int x)</code> ; (4) <code className="font-mono">int multrusse(int a, int b)</code>.
      </p>
    ),
    steps: [
      {
        title: 'Ex 5.1 & 5.2 — Expressions et extraction du n-ième bit',
        body: (
          <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3.5 font-mono text-xs text-emerald-300 leading-relaxed">{`# Ex 5.1 : a0 = 3 * t0  et  a0 = (t0 + t1)/8 + t2 % 2
slli t1, t0, 1      # 2 * t0
add  a0, t1, t0     # 3 * t0

add  t3, t0, t1
srai t3, t3, 3      # / 8 (arithmétique signé)
andi t4, t2, 1      # % 2
add  a0, t3, t4

# Ex 5.2 : a2 = n-ième bit à droite de a0 (n dans a1)
srl  a2, a0, a1     # amène le bit n en position 0
andi a2, a2, 1      # isole uniquement le bit 0`}</pre>
        ),
      },
      {
        title: 'Ex 5.6 & 5.9 — impair(x) et multrusse(a, b)',
        body: (
          <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3.5 font-mono text-xs text-emerald-300 leading-relaxed">{`impair:                 # Ex 5.6 (fonction feuille)
    andi a0, a0, 1
    ret

multrusse:              # Ex 5.9 (a dans a0, b dans a1)
    li t0, 0            # p = 0
debut_while:
    blez a1, fin_while  # si b <= 0 -> sortie
    andi t1, a1, 1      # b % 2
    beqz t1, fin_if
    add t0, t0, a0      # p += a
fin_if:
    slli a0, a0, 1      # a *= 2
    srai a1, a1, 1      # b /= 2
    j debut_while
fin_while:
    mv a0, t0
    ret`}</pre>
        ),
      },
    ],
  },
  {
    id: 'td5-mem',
    group: 'td5',
    moduleId: 'm6',
    ref: 'TD 5 · Ex 5.7, 5.8 & 5.10',
    title: 'Déterminant 2×2 (Ex 5.7), Somme tableau avec taille (Ex 5.8) & Produit scalaire (Ex 5.10)',
    needsRiscv: true,
    prompt: (
      <p>
        1) <strong>Ex 5.7 :</strong> Calculer <MathFormula tex="ad - bc" /> d’une matrice 2×2 stockée par ligne à <code className="font-mono">Am</code> et écrire le résultat à <code className="font-mono">Ad</code>.{' '}
        2) <strong>Ex 5.8 :</strong> Somme d’un tableau à <code className="font-mono">tab</code> dont le 1er mot est la taille <code className="font-mono">n</code>.{' '}
        3) <strong>Ex 5.10 :</strong> Fonction <code className="font-mono">dot(int* u, int* v, int n)</code>.
      </p>
    ),
    steps: [
      {
        title: 'Ex 5.7 — Déterminant ad − bc (offsets 0, 4, 8, 12)',
        body: (
          <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3.5 font-mono text-xs text-emerald-300 leading-relaxed">{`    la t0, Am           # [a, b, c, d] rangés par ligne
    lw t1, 0(t0)        # a
    lw t2, 4(t0)        # b
    lw t3, 8(t0)        # c
    lw t4, 12(t0)       # d
    mul t1, t1, t4      # a * d
    mul t2, t2, t3      # b * c
    sub t1, t1, t2      # ad - bc
    la t5, Ad
    sw t1, 0(t5)        # MEM[Ad] = ad - bc`}</pre>
        ),
      },
      {
        title: 'Ex 5.8 & Ex 5.10 — Somme avec taille en tête & Produit scalaire',
        body: (
          <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3.5 font-mono text-xs text-emerald-300 leading-relaxed">{`# Ex 5.8 : tab[0] = n, éléments à tab[1..n]
    la t0, tab
    lw t1, 0(t0)        # t1 = n (taille)
    addi t0, t0, 4      # pointe sur le 1er élément
    li t2, 0            # sum = 0
boucle_sum:
    blez t1, fin_sum
    lw t3, 0(t0)
    add t2, t2, t3
    addi t0, t0, 4
    addi t1, t1, -1
    j boucle_sum
fin_sum:

# Ex 5.10 : int dot(int* u (a0), int* v (a1), int n (a2))
dot:
    li t0, 0            # acc = 0
dot_loop:
    blez a2, dot_end
    lw t1, 0(a0)
    lw t2, 0(a1)
    mul t1, t1, t2
    add t0, t0, t1
    addi a0, a0, 4
    addi a1, a1, 4
    addi a2, a2, -1
    j dot_loop
dot_end:
    mv a0, t0
    ret`}</pre>
        ),
      },
    ],
  },
  {
    id: 'td5-11',
    group: 'td5',
    moduleId: 'm6',
    ref: 'TD 5 · Ex 5.11',
    title: 'Double récursion combi(n, p) — Gestion experte de la pile sp',
    needsRiscv: true,
    prompt: (
      <p>
        Traduire la fonction récursive double <code className="font-mono">int combi(int n, int p)</code> : si <code className="font-mono">p==0 || p==n || n==0</code> retourne <code className="font-mono">1</code>, sinon retourne <code className="font-mono">combi(n-1, p) + combi(n-1, p-1)</code>.
      </p>
    ),
    steps: [
      {
        title: 'Pourquoi sauvegarder ra, a0, a1 ET un registre s0 (16 octets, sp%16==0) ?',
        body: (
          <p>
            Il y a <strong>deux appels récursifs successifs</strong> : après le 1er appel <code className="font-mono">combi(n-1, p)</code>, il faut encore connaître les valeurs d’origine de <code className="font-mono">n</code> et <code className="font-mono">p</code> ET conserver le résultat du 1er appel dans un registre sauvegardé (<code className="font-mono">s0</code>) pendant le 2e appel !
          </p>
        ),
      },
      {
        title: 'Code RISC-V complet (respectant sp % 16 == 0)',
        body: (
          <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3.5 font-mono text-xs text-emerald-300 leading-relaxed">{`combi:                      # n dans a0, p dans a1
    beqz a1, cas_base       # p == 0
    beq  a1, a0, cas_base   # p == n
    beqz a0, cas_base       # n == 0

    addi sp, sp, -16        # 4 mots (16 octets, multiple de 16)
    sw   ra, 12(sp)
    sw   s0, 8(sp)          # sauve s0 (callee-saved)
    sw   a0, 4(sp)          # sauve n
    sw   a1, 0(sp)          # sauve p

    addi a0, a0, -1         # combi(n - 1, p)
    jal  ra, combi
    mv   s0, a0             # s0 = résultat du 1er appel

    lw   a0, 4(sp)          # recharge n
    lw   a1, 0(sp)          # recharge p
    addi a0, a0, -1         # n - 1
    addi a1, a1, -1         # p - 1
    jal  ra, combi          # a0 = combi(n - 1, p - 1)

    add  a0, s0, a0         # somme des deux appels

    lw   s0, 8(sp)          # épilogue : restaure s0 et ra
    lw   ra, 12(sp)
    addi sp, sp, 16
    ret

cas_base:
    li   a0, 1
    ret`}</pre>
        ),
      },
    ],
  },

  // ======================= TD 6 =======================
  {
    id: 'td6-1-2',
    group: 'td6',
    moduleId: 'm5',
    ref: 'TD 6 · Ex 6.1 & 6.2',
    title: 'Encodage / Décodage binaire RISC-V (Ex 6.1) & Machines M₀/M₁/M₂ (Ex 6.2)',
    needsCalc: true,
    needsRiscv: true,
    prompt: (
      <div className="space-y-1">
        <p>• <strong>Ex 6.1 :</strong> 1) Intervalle de l’immédiat de <code className="font-mono">addi</code> ? 2) Pas de décalage de <code className="font-mono">srli</code> ? 3) Décoder <code className="font-mono">0xfe010113</code>, <code className="font-mono">0x00112623</code>, <code className="font-mono">0xff5ff0ef</code>. 4) Encoder <code className="font-mono">sw ra, 20(sp)</code>, <code className="font-mono">addi sp, sp, 32</code>, <code className="font-mono">srl a0, a0, a1</code>, <code className="font-mono">bne t1, t2, debut</code> (2 inst avant).</p>
        <p>• <strong>Ex 6.2 :</strong> Comparer Pile (M₀), Accumulateur (M₁) et Registres (M₂) sur <code className="font-mono">A=B+C; B=A+C; D=A-B</code>.</p>
      </div>
    ),
    steps: [
      {
        title: 'Ex 6.1 Q1 & Q2 — Intervalles immédiats',
        body: (
          <ul className="space-y-1">
            <li>• <strong>`addi` (Format I, imm[11:0] signé en C2) :</strong> de <MathFormula tex="-2^{11}" /> à <MathFormula tex="2^{11}-1" />, soit <strong><MathFormula tex="[-2048,\; +2047]" /></strong>.</li>
            <li>• <strong>`srli` (IMM5 sur 5 bits non-signés) :</strong> de <strong>0 à 31</strong> (<MathFormula tex="2^5 - 1" />), car un registre RV32 fait 32 bits (un décalage ≥ 32 annulerait toujours tout !).</li>
          </ul>
        ),
      },
      {
        title: 'Ex 6.1 Q3 — Décodage des 3 mots 32 bits (avec le Formulaire !)',
        body: (
          <ul className="space-y-1.5 font-mono text-xs">
            <li>• <strong>0xfe010113</strong> : op=`0x13` (I), f3=`0` (`addi`), rd=`2` (`sp`), rs1=`2` (`sp`), imm=`0xfe0` = −32 ⇒ <strong className="text-emerald-600 dark:text-emerald-400">addi sp, sp, -32</strong></li>
            <li>• <strong>0x00112623</strong> : op=`0x23` (S), f3=`2` (`sw`), rs1=`2` (`sp`), rs2=`1` (`ra`), imm=`(0000000|01100)` = +12 ⇒ <strong className="text-emerald-600 dark:text-emerald-400">sw ra, 12(sp)</strong></li>
            <li>• <strong>0xff5ff0ef</strong> : op=`0x6f` (J, `jal`), rd=`1` (`ra`), imm[20|10:1|11|19:12] = −12 ⇒ <strong className="text-emerald-600 dark:text-emerald-400">jal ra, -12</strong> (saut 3 instructions avant)</li>
          </ul>
        ),
      },
      {
        title: 'Ex 6.1 Q4 — Encodage en hexadécimal',
        body: (
          <ul className="space-y-1 font-mono text-xs">
            <li>• <code className="font-bold">sw ra, 20(sp)</code> (S : op=23, f3=2, rs1=2, rs2=1, imm=20) ⇒ <strong className="text-indigo-600 dark:text-indigo-400">0x00112a23</strong></li>
            <li>• <code className="font-bold">addi sp, sp, 32</code> (I : op=13, f3=0, rs1=2, rd=2, imm=32) ⇒ <strong className="text-indigo-600 dark:text-indigo-400">0x02010113</strong></li>
            <li>• <code className="font-bold">srl a0, a0, a1</code> (R : op=33, f3=5, f7=00, rs1=10, rs2=11, rd=10) ⇒ <strong className="text-indigo-600 dark:text-indigo-400">0x00b55533</strong></li>
            <li>• <code className="font-bold">bne t1, t2, debut</code> (B : op=63, f3=1, rs1=6, rs2=7, offset = −8 octets) ⇒ <strong className="text-indigo-600 dark:text-indigo-400">0xfe731ce3</strong></li>
          </ul>
        ),
      },
      {
        title: 'Ex 6.2 — Comparaison M₀ (Pile) vs M₁ (Acc) vs M₂ (Registres)',
        body: (
          <p className="text-xs sm:text-sm">
            Pour <code className="font-mono">A=B+C; B=A+C; D=A-B</code> : <strong>M₀ (Pile)</strong> = 12 inst, 9 accès données mémoire · <strong>M₁ (Accumulateur)</strong> = 9 inst, 9 accès données · <strong>M₂ (Registres)</strong> = 8 inst (2 `load`, 3 ALU, 3 `store`), seulement <strong>5 accès mémoire</strong> car `A, B, C` restent en registres ! C’est pourquoi RISC-V est une architecture load/store à registres.
          </p>
        ),
      },
    ],
  },

  // ======================= TD 7 =======================
  {
    id: 'td7-1-2-3',
    group: 'td7',
    moduleId: 'm7',
    ref: 'TD 7 · Ex 7.1, 7.2 & 7.3',
    title: 'Aléas RAW (Ex 7.1 & 7.2) et Aléa de contrôle sur beq (Ex 7.3)',
    needsRiscv: true,
    prompt: (
      <div className="space-y-1">
        <p>• <strong>Ex 7.1 :</strong> Repérer les dépendances RAW et le Load-Use dans <code className="font-mono">add x16,x18,x15 / lw x24,0(x16) / lw x25,4(x16) / slt x8,x25,x24 / beq x8,x0,exit2</code>.</p>
        <p>• <strong>Ex 7.2 :</strong> Suspensions sans/avec forwarding pour <code className="font-mono">sub x2 / and x4,x2 / or x8,x2 / add x9,x4,x2 / slt x1</code>.</p>
        <p>• <strong>Ex 7.3 :</strong> Que se passe-t-il sur <code className="font-mono">40) beq x1,x3,16</code> (cible 72) si le saut est pris vs non pris ?</p>
      </div>
    ),
    steps: [
      {
        title: 'Ex 7.1 — Dépendances RAW & Piège Load-Use',
        body: (
          <ul className="space-y-1 text-xs sm:text-sm">
            <li>• <code className="font-mono">I1 (add x16)</code> → lu par <code className="font-mono">I2 (lw 0(x16))</code> et <code className="font-mono">I3 (lw 4(x16))</code> (résolu par forwarding EX→EX et MEM→EX).</li>
            <li>• <code className="font-mono">I2 (lw x24)</code> → lu par <code className="font-mono">I4 (slt)</code> (distance 2 → résolu par forwarding sans bulle).</li>
            <li>• <strong>Load-Use critique :</strong> <code className="font-mono">I3 (lw x25)</code> → lu immédiatement par <code className="font-mono">I4 (slt x8, x25, x24)</code> ⇒ <strong>1 bulle obligatoire même avec forwarding !</strong></li>
            <li>• <code className="font-mono">I4 (slt x8)</code> → lu par <code className="font-mono">I5 (beq x8, x0)</code> (aléa RAW + aléa de contrôle).</li>
          </ul>
        ),
      },
      {
        title: 'Ex 7.2 — Suspensions sans vs avec forwarding',
        body: (
          <p>
            • <strong>Sans forwarding :</strong> <strong>2 nop</strong> entre I1 et I2 (qui résolvent aussi I1→I3), puis <strong>1 nop</strong> entre I3 et I4 (I2→I4) = <strong>3 nop</strong>.<br />
            • <strong>Avec forwarding :</strong> <strong>0 nop</strong> (toutes les instructions sont ALU).
          </p>
        ),
      },
      {
        title: 'Ex 7.3 — Branchement pris vs non pris à l’adresse 40 (cible 72)',
        body: (
          <p>
            • <strong>Non pris :</strong> les instructions <code className="font-mono">44 (and), 48 (or), 52 (add)…</code> déjà chargées dans le pipeline s’exécutent normalement → <strong>0 cycle perdu</strong>.<br />
            • <strong>Pris :</strong> la décision n’étant connue qu’à la fin d’EX (ou MEM selon le chemin), les instructions chargées par anticipation (<code className="font-mono">44, 48, 52</code>) sont <strong>annulées (flush / transformées en nop)</strong> et le PC est rechargé à l’adresse <code className="font-mono font-bold">72 (lw x4, 50(x7))</code> !
          </p>
        ),
      },
    ],
  },
  {
    id: 'td7-4',
    group: 'td7',
    moduleId: 'm7',
    ref: 'TD 7 · Ex 7.4',
    title: 'Bus 133 MHz, RAM 70 ns & 100 000 accès avec L1=68 % et L2=89 %',
    needsCalc: true,
    prompt: (
      <p>
        Bus système à <strong>133 MHz</strong>. 1) Temps max RAM pour 0 Wait State ? 2) Temps max RAM pour au plus 5 WS ? 3) Nb de WS pour une RAM à <strong>70 ns</strong> ? 4) Pour <strong>100 000 accès mémoire</strong> avec L1 = <strong>68 %</strong> et L2 = <strong>89 %</strong> (sans WS dans L1/L2), combien d’états d’attente au total ?
      </p>
    ),
    steps: [
      {
        title: 'Q1, Q2 & Q3 — Période du bus et Wait States',
        body: (
          <ul className="space-y-1">
            <li>• Période du bus : <MathFormula tex="T_{\text{bus}} = \frac{1000}{133} \approx \mathbf{7{,}52\text{ ns}}" />.</li>
            <li>• <strong>Q1 (0 WS = 1 cycle) :</strong> <MathFormula tex="T_{\text{RAM}} \le \mathbf{7{,}52\text{ ns}}" />.</li>
            <li>• <strong>Q2 (≤ 5 WS = ≤ 6 cycles) :</strong> <MathFormula tex="T_{\text{RAM}} \le 6 \times 7{,}5188 \approx \mathbf{45{,}11\text{ ns}}" />.</li>
            <li>• <strong>Q3 (RAM 70 ns) :</strong> <MathFormula tex="\lceil 70 / 7{,}5188 \rceil = \lceil 9{,}31 \rceil = 10\text{ cycles} \Rightarrow \mathbf{9\text{ états d'attente}}" />.</li>
          </ul>
        ),
      },
      {
        title: 'Q4 — Nombre total d’états d’attente sur 100 000 accès',
        body: (
          <div className="space-y-1">
            <MathFormula block tex="N_{\text{RAM}} = 100\,000 \times (1 - 0{,}68) \times (1 - 0{,}89) = 100\,000 \times 0{,}32 \times 0{,}11 = \mathbf{3\,520\text{ accès RAM}}" />
            <MathFormula block tex="\text{Total Wait States} = 3\,520 \times 9 = \mathbf{31\,680\text{ états d'attente}}" />
          </div>
        ),
      },
    ],
  },
  {
    id: 'td7-5-6',
    group: 'td7',
    moduleId: 'm7',
    ref: 'TD 7 · Ex 7.5 & 7.6',
    title: 'Cache Direct-Mapped : Ex 7.5 (8×1) & Ex 7.6 (16×1 vs 4×4)',
    needsCalc: true,
    prompt: (
      <div className="space-y-1">
        <p>• <strong>Ex 7.5 :</strong> Cache 8×1, séquence <code className="font-mono">22, 26, 22, 26, 16, 4, 16, 18</code>.</p>
        <p>• <strong>Ex 7.6 :</strong> Séquence <code className="font-mono font-bold">1, 4, 8, 5, 20, 17, 19, 56, 9, 11, 4, 43, 5, 6, 9, 17</code>. Comparer (1) <strong>16 blocs de 1 mot</strong> vs (2) <strong>4 blocs de 4 mots</strong>.</p>
      </div>
    ),
    steps: [
      {
        title: 'Ex 7.5 — 8 blocs de 1 mot',
        body: (
          <p className="font-mono text-xs">
            22(M,i6) · 26(M,i2) · 22(H) · 26(H) · 16(M,i0) · 4(M,i4) · 16(H) · 18(Conflit,i2 écrase 26) ⇒ <strong>3 Hits / 8 (37,5 %)</strong>.
          </p>
        ),
      },
      {
        title: 'Ex 7.6 Q1 — 16 blocs de 1 mot (Index = Adr mod 16)',
        body: (
          <div className="space-y-1 font-mono text-xs">
            <p>MISS : 1, 4, 8, 5, 20(conflit i4), 17(conflit i1), 19, 56(conflit i8), 9, 11, 4(conflit i4), 43(conflit i11), 6.</p>
            <p><strong>HIT (seulement 3 !) :</strong> 5 (2e fois), 9 (2e fois), 17 (2e fois) ⇒ <strong>3 Hits / 16 (18,75 %)</strong>.</p>
            <p className="text-slate-500">Contenu final (Index:mot) : 1:17, 3:19, 4:4, 5:5, 6:6, 8:56, 9:9, 11:43.</p>
          </div>
        ),
      },
      {
        title: 'Ex 7.6 Q2 — 4 blocs de 4 mots (Bloc = ⌊Adr/4⌋, Index = Bloc mod 4)',
        body: (
          <div className="space-y-1 font-mono text-xs">
            <p>1(B0,i0,M) · 4(B1,i1,M) · 8(B2,i2,M) · <strong>5(B1,HIT!)</strong> · 20(B5,i1,M) · 17(B4,i0,M) · <strong>19(B4,HIT!)</strong> · 56(B14,i2,M) · 9(B2,i2,M) · <strong>11(B2,HIT!)</strong> · 4(B1,i1,M) · 43(B10,i2,M) · <strong>5(B1,HIT!)</strong> · <strong>6(B1,HIT!)</strong> · 9(B2,i2,M) · <strong>17(B4,HIT!)</strong>.</p>
            <p className="font-sans font-semibold text-emerald-700 dark:text-emerald-400">
              → 6 Hits / 16 (37,5 %) : le taux de succès DOUBLE grâce à la localité spatiale ! Contenu final : L0=[16..19] (Tag 1), L1=[4..7] (Tag 0), L2=[8..11] (Tag 0), L3=vide.
            </p>
          </div>
        ),
      },
    ],
  },

  // ======================= ANNALE 2024/2025 =======================
  {
    id: 'annale-1',
    group: 'annale',
    moduleId: 'm2',
    ref: 'Annale 24/25 · Ex 1',
    title: 'Bases (b=2, b=3, b=42, Douglas Adams b=13) & Bugs de recode() UTF-8',
    prompt: (
      <div className="space-y-1">
        <p>1) Parité en base 2 et base 3. 2) Peut-on convertir <code className="font-mono">meaningoflife₄₂</code> en base 10 par divisions itérées ? 3) Dans quelle base <MathFormula tex="6 \times 9 = (42)_b" /> ? 4) Critiquer le stockage de longueur UTF-8 sur <code className="font-mono">str[0]</code> et la boucle <code className="font-mono">{'for (size_t i = l-1; i >= 0; --i)'}</code>.</p>
      </div>
    ),
    steps: [
      {
        title: 'Q1, Q2 & Q3 — Bases 2, 3, 42 et énigme de Douglas Adams',
        body: (
          <ul className="space-y-1.5">
            <li>• <strong>Q1 :</strong> base 2 ⇔ <MathFormula tex="d_0 = 0" /> ; base 3 ⇔ <MathFormula tex="\sum d_i" /> paire.</li>
            <li>• <strong>Q2 (`meaningoflife₄₂` par divisions itérées par 10) :</strong> <strong>Oui en théorie</strong>, MAIS il faudrait effectuer les divisions euclidiennes par <code className="font-mono">10₁₀</code> <em>en arithmétique base 42</em> (pénible !). En pratique pour aller vers la base 10, on utilise la définition polynomiale (schéma de Horner) en base 10 !</li>
            <li>• <strong>Q3 (Douglas Adams : 6 × 9 = 42) :</strong> <MathFormula tex="6 \times 9 = 54_{10} = (42)_b \iff 4b + 2 = 54 \iff 4b = 52 \iff \mathbf{b = 13}" /> !</li>
          </ul>
        ),
      },
      {
        title: 'Q4 — Les 4 défauts majeurs de la représentation et de recode()',
        body: (
          <ul className="space-y-1 text-xs sm:text-sm">
            <li>1. <strong>BUG CRITIQUE (boucle infinie !) :</strong> <code className="font-mono font-bold">size_t</code> est <strong>NON-SIGNÉ</strong> ! La condition <code className="font-mono">i &gt;= 0</code> est <strong>TOUJOURS VRAIE</strong> : quand <code className="font-mono">i == 0</code>, <code className="font-mono">--i</code> passe à <code className="font-mono">SIZE_MAX</code> (underflow) ⇒ crash mémoire ! (Et si `l == 0`, `l-1` déborde dès le départ).</li>
            <li>2. <strong>UTF-8 ≠ 1 octet/caractère :</strong> <code className="font-mono">strlen(str)</code> compte les <strong>octets</strong>, pas les caractères Unicode (1 à 4 octets en UTF-8).</li>
            <li>3. <strong>Limite de taille sur `char` :</strong> un <code className="font-mono">char</code> (8 bits) limite la longueur à <strong>255 octets</strong> (ou même 127 si `char` est signé !).</li>
            <li>4. <strong>Perte de compatibilité C :</strong> on écrase le <code className="font-mono">'\0'</code> final (les fonctions `printf`, `strcmp`… ne fonctionnent plus).</li>
          </ul>
        ),
      },
    ],
  },
  {
    id: 'annale-3',
    group: 'annale',
    moduleId: 'm4',
    ref: 'Annale 24/25 · Ex 3',
    title: 'Automate de Moore 5 états (A–E) : Trace 011011 & Équations Karnaugh',
    prompt: (
      <p>
        Automate à 5 états : <strong>A(000, S=00)</strong>, <strong>B(001, S=01)</strong>, <strong>C(010, S=00)</strong>, <strong>D(011, S=11)</strong>, <strong>E(100, S=10)</strong> (états 101, 110, 111 inutilisés = X).
        Transitions : A(0→B,1→D), B(0→E,1→B), C(0→B,1→C), D(0→D,1→C), E(0→E,1→C).
        1) Type d’automate ? 2) Trace de <code className="font-mono">011011</code> ? 3) Formes simplifiées de <MathFormula tex="s_1, s_0" /> et <MathFormula tex="q_2', q_1', q_0'" />.
      </p>
    ),
    steps: [
      {
        title: 'Q1 & Q2 — Type d’automate et trace de « 011011 »',
        body: (
          <div className="space-y-1">
            <p>• <strong>Q1 :</strong> <strong>Automate de Moore</strong>, car les sorties (2 bits) sont portées uniquement par les états (à l’intérieur des bulles), indépendamment de l’entrée <MathFormula tex="e" />.</p>
            <p>• <strong>Q2 :</strong> <code className="font-mono font-bold">A(00) —0→ B(01) —1→ B(01) —1→ B(01) —0→ E(10) —1→ C(00) —1→ C(00)</code>. Oui (automate complet), sortie finale = <code className="font-mono font-bold">00</code> (séquence : `00, 01, 01, 01, 10, 00, 00`).</p>
          </div>
        ),
      },
      {
        title: 'Q3, Q4 & Q5 — Équations simplifiées (en exploitant les X de 101, 110, 111)',
        body: (
          <div className="space-y-1.5">
            <MathFormula block tex="s_1 = q_2 + q_1\,q_0 \qquad ; \qquad s_0 = q_0" />
            <MathFormula block tex="q_2' = \overline{e}\,(q_2 + \overline{q_1}\,q_0) \qquad ; \qquad q_1' = e\,\overline{q_0} + q_1\,q_0" />
            <MathFormula block tex="q_0' = \overline{q_2}\,\overline{e}\,(q_1 + \overline{q_0}) + \overline{q_2}\,\overline{q_1}\,e" />
          </div>
        ),
      },
    ],
  },
  {
    id: 'annale-4',
    group: 'annale',
    moduleId: 'm6',
    ref: 'Annale 24/25 · Ex 4 (Adapté RISC-V)',
    title: 'Générateur aléatoire hasard() + main() en RISC-V & Bonus Morse',
    needsRiscv: true,
    prompt: (
      <div className="space-y-1">
        <p>1) <em>(Bonus)</em> À quoi correspond historiquement la phrase <strong>« What hath God wrought »</strong> ?</p>
        <p>2) Traduire en <strong>RISC-V</strong> (adapté du sujet 24/25) : <code className="font-mono">unsigned int suiv = 3; unsigned int T[10];</code>, <code className="font-mono">{'hasard(): suiv = suiv * 1103515245 + 12345; return (suiv / 65536) % 32768;'}</code> et <code className="font-mono">main()</code> qui remplit <code className="font-mono">T[0..9]</code>.</p>
      </div>
    ),
    steps: [
      {
        title: 'Question 1 (Bonus) & Astuces mathématiques de hasard()',
        body: (
          <ul className="space-y-1 text-xs sm:text-sm">
            <li>• <strong>« What hath God wrought » :</strong> premier message télégraphique officiel transmis en <strong>code Morse</strong> par Samuel Morse (24 mai 1844, Washington → Baltimore).</li>
            <li>• <strong>Astuces puissances de 2 (non-signé) :</strong> <MathFormula tex="65536 = 2^{16}" /> ⇒ <code className="font-mono font-bold">srli a0, t1, 16</code> (décalage <strong>logique</strong> car `unsigned` !) ; <MathFormula tex="32768 = 2^{15}" /> ⇒ modulo 32768 = garder les 15 bits faibles (`& 0x7FFF` ou `slli 17` puis `srli 17`, car 32767 dépasse l’immédiat 12 bits de `andi` !).</li>
          </ul>
        ),
      },
      {
        title: 'Question 2 — Programme RISC-V complet et propre',
        body: (
          <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3.5 font-mono text-xs text-emerald-300 leading-relaxed">{`.data
suiv:   .word 3
T:      .space 40               # 10 unsigned int = 40 octets

.text
hasard:                         # Fonction feuille (pas de pile)
    la   t0, suiv
    lw   t1, 0(t0)              # t1 = suiv
    li   t2, 1103515245
    mul  t1, t1, t2             # suiv * 1103515245
    li   t2, 12345
    add  t1, t1, t2             # + 12345
    sw   t1, 0(t0)              # maj globale suiv
    srli a0, t1, 16             # / 65536 (logique non-signé !)
    li   t2, 32767              # masque 0x7FFF = 2^15 - 1
    and  a0, a0, t2             # % 32768
    ret

main:
    addi sp, sp, -16            # Sauve ra, s0 (i), s1 (&T[i])
    sw   ra, 12(sp)
    sw   s0, 8(sp)
    sw   s1, 4(sp)

    li   s0, 0                  # i = 0
    la   s1, T                  # s1 = &T[0]
for_main:
    li   t0, 10
    bge  s0, t0, end_main       # i >= 10 -> fin
    jal  ra, hasard             # a0 = hasard()
    sw   a0, 0(s1)              # T[i] = a0
    addi s1, s1, 4              # &T[i+1]
    addi s0, s0, 1              # ++i
    j    for_main
end_main:
    lw   s1, 4(sp)
    lw   s0, 8(sp)
    lw   ra, 12(sp)
    addi sp, sp, 16
    li   a0, 0
    ret`}</pre>
        ),
      },
    ],
  },
];
