import React from 'react';
import { MathFormula } from '../../components/MathText';
import { ExTable, KmapMini, ResultBanner, WorkedExercise } from './exPrimitives';

export const EXERCISES_TD3_TD4: WorkedExercise[] = [
  // ======================= TD 3 =======================
  {
    id: 'td3-2',
    group: 'td3',
    moduleId: 'm3',
    ref: 'TD 3 · Ex 3.2',
    title: 'Formes canoniques (FND / FNC) et Tableaux de Karnaugh de G₁ et G₂',
    prompt: (
      <p>
        Pour les deux fonctions <MathFormula tex="G_1(A,B,C)" /> (vaut 1 uniquement en <code className="font-mono">100, 101, 110</code>) et{' '}
        <MathFormula tex="G_2(A,B,C)" /> (vaut 1 en <code className="font-mono">100, 101, 011, 111</code> — attention à l’ordre des lignes dans le TD !),
        donner : 1) la 1re forme canonique (<strong>FND</strong>, somme de produits) et la 2e forme canonique (<strong>FNC</strong>, produit de sommes) ; 2) la forme minimale par <strong>Karnaugh</strong>.
      </p>
    ),
    steps: [
      {
        title: 'Étape 1 — Formes canoniques FND (lignes à 1) et FNC (lignes à 0 inversées) de G₁',
        body: (
          <div className="space-y-2">
            <p className="text-xs">
              • <strong>Lignes où G₁ = 1 :</strong> `100`, `101`, `110` (3 mintermes) :
            </p>
            <MathFormula block tex="G_1^{\text{FND}} = A\overline{B}\,\overline{C} + A\overline{B}C + AB\overline{C}" />
            <p className="text-xs">
              • <strong>Lignes où G₁ = 0 :</strong> `000, 001, 010, 011, 111` (5 maxtermes, variables inversées : 0 → variable directe, 1 → variable barrée) :
            </p>
            <MathFormula block tex="G_1^{\text{FNC}} = (A+B+C)(A+B+\overline{C})(A+\overline{B}+C)(A+\overline{B}+\overline{C})(\overline{A}+\overline{B}+\overline{C})" />
          </div>
        ),
      },
      {
        title: 'Étape 2 — Formes canoniques FND et FNC de G₂',
        body: (
          <div className="space-y-2">
            <p className="text-xs">
              • <strong>Lignes où G₂ = 1 :</strong> `100`, `101`, `011`, `111` :
            </p>
            <MathFormula block tex="G_2^{\text{FND}} = A\overline{B}\,\overline{C} + A\overline{B}C + \overline{A}BC + ABC" />
            <p className="text-xs">
              • <strong>Lignes où G₂ = 0 :</strong> `000`, `010`, `110`, `001` :
            </p>
            <MathFormula block tex="G_2^{\text{FNC}} = (A+B+C)(A+\overline{B}+C)(\overline{A}+\overline{B}+C)(A+B+\overline{C})" />
          </div>
        ),
      },
      {
        title: 'Étape 3 — Tableaux de Karnaugh (ordre de Gray 00, 01, 11, 10) et simplification',
        body: (
          <div className="space-y-3">
            <div className="grid gap-3 md:grid-cols-2">
              <KmapMini
                title="Karnaugh de G₁(A, B, C)"
                corner="A \ BC"
                cols={['00', '01', '11', '10']}
                rows={[
                  { label: '0', cells: [{ val: '0' }, { val: '0' }, { val: '0' }, { val: '0' }] },
                  {
                    label: '1',
                    cells: [
                      { val: '1', cls: 'bg-indigo-500/25 text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-500' },
                      { val: '1', cls: 'bg-indigo-500/20 text-indigo-700 dark:text-indigo-300' },
                      { val: '0' },
                      { val: '1', cls: 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' },
                    ],
                  },
                ]}
                formula={<MathFormula tex="G_1 = A\overline{B} + A\overline{C}" />}
              />
              <KmapMini
                title="Karnaugh de G₂(A, B, C)"
                corner="A \ BC"
                cols={['00', '01', '11', '10']}
                rows={[
                  {
                    label: '0',
                    cells: [
                      { val: '0' },
                      { val: '0' },
                      { val: '1', cls: 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' },
                      { val: '0' },
                    ],
                  },
                  {
                    label: '1',
                    cells: [
                      { val: '1', cls: 'bg-indigo-500/20 text-indigo-700 dark:text-indigo-300' },
                      { val: '1', cls: 'bg-indigo-500/20 text-indigo-700 dark:text-indigo-300' },
                      { val: '1', cls: 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' },
                      { val: '0' },
                    ],
                  },
                ]}
                formula={<MathFormula tex="G_2 = A\overline{B} + BC" />}
              />
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              • Pour <strong>G₁</strong> : la case `100` se regroupe à droite avec `101` (<MathFormula tex="A\overline{B}" />) ET par le bord torique à gauche avec `110` (<MathFormula tex="A\overline{C}" />).<br />
              • Pour <strong>G₂</strong> : paire horizontale `100+101` (<MathFormula tex="A\overline{B}" />) + paire verticale `011+111` (<MathFormula tex="BC" />).
            </p>
          </div>
        ),
      },
    ],
  },
  {
    id: 'td3-4',
    group: 'td3',
    moduleId: 'm3',
    ref: 'TD 3 · Ex 3.4',
    title: 'Simplifications algébriques ligne par ligne de H₁, H₂ et H₃',
    prompt: (
      <div className="space-y-1">
        <p>Simplifier uniquement par manipulations d’algèbre de Boole :</p>
        <MathFormula block tex="H_1 = A + \overline{A}B + \overline{A+\overline{B}C} + \overline{A+B} + \overline{C}D" />
        <MathFormula block tex="H_2 = \overline{A} + \overline{A}B + B\overline{C}\,\overline{D} + B\overline{D} \qquad ; \qquad H_3 = A\overline{B}C + (\overline{B}+\overline{C})(\overline{B}+\overline{D}) + \overline{A+C+D}" />
      </div>
    ),
    steps: [
      {
        title: 'Résolution de H₁ (le piège classique du « = 1 » !)',
        body: (
          <div className="space-y-1.5">
            <p>1. Appliquons la 2e loi d’absorption sur les deux premiers termes : <MathFormula tex="A + \overline{A}B = A + B" />.</p>
            <p>2. Regroupons <MathFormula tex="(A + B)" /> avec le 4e terme <MathFormula tex="\overline{A + B}" /> (loi du complément <MathFormula tex="X + \overline{X} = 1" />) :</p>
            <MathFormula block tex="H_1 = \underbrace{(A + B) + \overline{A + B}}_{=\,1} + \overline{A+\overline{B}C} + \overline{C}D = 1 + \dots = \mathbf{1}" />
            <ResultBanner>H₁ = 1 (tautologie : vaut toujours 1 quelles que soient A, B, C, D !).</ResultBanner>
          </div>
        ),
      },
      {
        title: 'Résolution de H₂ (double absorption)',
        body: (
          <div className="space-y-1.5">
            <p>1. Factorisons <MathFormula tex="\overline{A}" /> dans les 2 premiers termes : <MathFormula tex="\overline{A} + \overline{A}B = \overline{A}(1 + B) = \overline{A}" />.</p>
            <p>2. Factorisons <MathFormula tex="B\overline{D}" /> dans les 2 derniers termes : <MathFormula tex="B\overline{D} + B\overline{D}\overline{C} = B\overline{D}(1 + \overline{C}) = B\overline{D}" />.</p>
            <ResultBanner><MathFormula tex="H_2 = \overline{A} + B\overline{D}" /></ResultBanner>
          </div>
        ),
      },
      {
        title: 'Résolution de H₃ (distributivité de + sur · puis De Morgan)',
        body: (
          <div className="space-y-1.5">
            <p>1. Développons (ou distributivité <MathFormula tex="(X+Y)(X+Z) = X + YZ" />) : <MathFormula tex="(\overline{B}+\overline{C})(\overline{B}+\overline{D}) = \overline{B} + \overline{C}\,\overline{D}" />.</p>
            <p>2. Appliquons De Morgan au dernier terme : <MathFormula tex="\overline{A+C+D} = \overline{A}\,\overline{C}\,\overline{D}" />.</p>
            <p>3. Assemblons et appliquons l’absorption (<MathFormula tex="\overline{B}" /> absorbe <MathFormula tex="A\overline{B}C" />, et <MathFormula tex="\overline{C}\,\overline{D}" /> absorbe <MathFormula tex="\overline{A}\,\overline{C}\,\overline{D}" />) :</p>
            <MathFormula block tex="H_3 = \underbrace{\overline{B} + A\overline{B}C}_{\overline{B}} + \underbrace{\overline{C}\,\overline{D} + \overline{A}\,\overline{C}\,\overline{D}}_{\overline{C}\,\overline{D}} = \mathbf{\overline{B} + \overline{C}\,\overline{D}}" />
            <ResultBanner><MathFormula tex="H_3 = \overline{B} + \overline{C}\,\overline{D}" /></ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'td3-5',
    group: 'td3',
    moduleId: 'm3',
    ref: 'TD 3 · Ex 3.5',
    title: 'Table de vérité & Expressions logiques exactes de Carry (C) et Overflow (V)',
    prompt: (
      <p>
        Dans une addition de deux entiers 8 bits, exprimer les bits d’état <strong>C (Carry)</strong> et <strong>V (oVerflow)</strong> uniquement en fonction des bits de poids fort <MathFormula tex="b_x, b_y" /> des opérandes et <MathFormula tex="b_r" /> du résultat.
      </p>
    ),
    steps: [
      {
        title: 'Étape 1 — Table de vérité complète des 8 combinaisons (b_x, b_y, b_r)',
        body: (
          <div className="space-y-2">
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Rappel : au bit de poids fort (bit 7), on additionne <MathFormula tex="b_x + b_y + r_{\text{in}}" /> pour produire <MathFormula tex="b_r" /> et la retenue sortante <MathFormula tex="C" />. Connaître <MathFormula tex="(b_x, b_y, b_r)" /> détermine donc de manière unique la retenue entrante <MathFormula tex="r_{\text{in}} = b_x \oplus b_y \oplus b_r" /> et donc <MathFormula tex="C" /> !
            </p>
            <ExTable
              compact
              centerCols={[0, 1, 2, 3, 4, 5]}
              monoCols={[0, 1, 2, 3, 4, 5]}
              headers={['b_x', 'b_y', 'b_r', 'r_in déduit', 'Carry (C)', 'Overflow (V)', 'Justification']}
              rows={[
                ['0', '0', '0', '0', '0', '0', '0+0+0 = 0 (C=0, + et + → +)'],
                ['0', '0', '1', '1', '0', '1 ★', '0+0+1 = 1 (C=0, mais + et + → − ⇒ V=1 !)'],
                ['0', '1', '0', '1', '1 ★', '0', '0+1+1 = 10₂ ⇒ C=1 ; signes opposés ⇒ V=0'],
                ['0', '1', '1', '0', '0', '0', '0+1+0 = 1 ⇒ C=0 ; V=0'],
                ['1', '0', '0', '1', '1 ★', '0', '1+0+1 = 10₂ ⇒ C=1 ; signes opposés ⇒ V=0'],
                ['1', '0', '1', '0', '0', '0', '1+0+0 = 1 ⇒ C=0 ; V=0'],
                ['1', '1', '0', '0', '1 ★', '1 ★', '1+1+0 = 10₂ ⇒ C=1 ET − et − → + ⇒ V=1 !'],
                ['1', '1', '1', '1', '1 ★', '0', '1+1+1 = 11₂ ⇒ C=1 ; − et − → − ⇒ V=0'],
              ]}
            />
          </div>
        ),
      },
      {
        title: 'Étape 2 — Expressions logiques simplifiées de V et C',
        body: (
          <div className="space-y-2">
            <p>• Pour <strong>V</strong> (lignes `001` et `110`, non adjacentes) :</p>
            <MathFormula block tex="V = \overline{b_x}\,\overline{b_y}\,b_r + b_x\,b_y\,\overline{b_r}" />
            <p>• Pour <strong>C</strong> (lignes `010`, `100`, `110`, `111` — 3 paires autour de `110`) :</p>
            <MathFormula block tex="C = b_x\,b_y + b_x\,\overline{b_r} + b_y\,\overline{b_r} = b_x\,b_y + (b_x + b_y)\,\overline{b_r}" />
            <ResultBanner>
              Formules à connaître par cœur pour l’examen (note : on a aussi <MathFormula tex="V = C \oplus r_{\text{in}}" /> !).
            </ResultBanner>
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
        1) Calculer la table de vérité et les équations du demi-soustracteur <MathFormula tex="(D, R) = \text{demi-sub}(A, B)" /> calculant <MathFormula tex="A - B" />.<br />
        2) Construire un soustracteur complet <MathFormula tex="(D, R_s) = \text{sub}_1(A, B, R_e)" /> calculant <MathFormula tex="A - B - R_e" /> à l’aide de deux demi-soustracteurs.
      </p>
    ),
    steps: [
      {
        title: 'Étape 1 — Table de vérité et équations du demi-soustracteur (A − B)',
        body: (
          <div className="space-y-2.5">
            <ExTable
              compact
              centerCols={[0, 1, 2, 3]}
              monoCols={[0, 1, 2, 3]}
              headers={['A', 'B', 'Différence D', 'Emprunt R', 'Calcul']}
              rows={[
                ['0', '0', '0', '0', '0 − 0 = 0, emprunt 0'],
                ['0', '1', '1', '1 ★', '0 − 1 = −1 ⇒ on emprunte 2 : (2+0)−1 = 1, emprunt 1'],
                ['1', '0', '1', '0', '1 − 0 = 1, emprunt 0'],
                ['1', '1', '0', '0', '1 − 1 = 0, emprunt 0'],
              ]}
            />
            <MathFormula block tex="D = A \oplus B \qquad ; \qquad R = \overline{A} \cdot B" />
          </div>
        ),
      },
      {
        title: 'Étape 2 — Soustracteur complet 1 bit avec 2 demi-soustracteurs',
        body: (
          <div className="space-y-2.5">
            <p className="text-xs">
              On calcule d’abord <MathFormula tex="(D_1, R_{s1}) = \text{demi-sub}(A, B)" />, puis <MathFormula tex="(D, R_{s2}) = \text{demi-sub}(D_1, R_e)" />, et la retenue finale vaut <MathFormula tex="R_s = R_{s1} + R_{s2}" /> :
            </p>
            <ExTable
              compact
              centerCols={[0, 1, 2, 3, 4, 5, 6, 7]}
              monoCols={[0, 1, 2, 3, 4, 5, 6, 7]}
              headers={['A', 'B', 'R_e', 'D₁ = A⊕B', 'R_s1 = ĀB', 'D = D₁⊕R_e', 'R_s2 = D̄₁R_e', 'R_s = R_s1+R_s2']}
              rows={[
                ['0', '0', '0', '0', '0', '0', '0', '0'],
                ['0', '0', '1', '0', '0', '1', '1', '1'],
                ['0', '1', '0', '1', '1', '1', '0', '1'],
                ['0', '1', '1', '1', '1', '0', '0', '1'],
                ['1', '0', '0', '1', '0', '1', '0', '0'],
                ['1', '0', '1', '1', '0', '0', '0', '0'],
                ['1', '1', '0', '0', '0', '0', '0', '0'],
                ['1', '1', '1', '0', '0', '1', '1', '1'],
              ]}
            />
            <ResultBanner>
              <MathFormula tex="D = A \oplus B \oplus R_e \qquad ; \qquad R_s = \overline{A}\cdot B + R_e\cdot\overline{(A \oplus B)}" />
            </ResultBanner>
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
    title: 'Compteur Cyclique de Johnson 3 bits — Table complète, Bascules D et Bascules T',
    prompt: (
      <p>
        Réaliser un circuit séquentiel autonome dont les 3 sorties <MathFormula tex="(x, y, z)" /> prennent successivement les valeurs{' '}
        <code className="font-mono font-bold">000 → 100 → 110 → 111 → 011 → 001 → 000</code> : 1) Diagramme d’états ; 2) Réalisation avec 3 bascules <strong>D</strong> ; 3) Réalisation avec 3 bascules <strong>T</strong>.
      </p>
    ),
    steps: [
      {
        title: 'Étape 1 — Table complète de transitions et d’excitations D et T',
        body: (
          <div className="space-y-2">
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Les 3 sorties sont directement les 3 bits d’état <MathFormula tex="(x, y, z)" />. Les états <code className="font-mono">010</code> et <code className="font-mono">101</code> ne font pas partie du cycle ⇒ leurs lignes donnent des <code className="font-mono">X</code> (don’t-care) dans Karnaugh.
            </p>
            <ExTable
              compact
              centerCols={[0, 1, 2, 3]}
              monoCols={[0, 1, 2, 3]}
              headers={['État actuel (x y z)', 'État suivant (x\' y\' z\')', 'Bascules D (D = q\')', 'Bascules T (T = q ⊕ q\')']}
              rows={[
                ['0 0 0', '1 0 0', '1 0 0', '1 0 0'],
                ['1 0 0', '1 1 0', '1 1 0', '0 1 0'],
                ['1 1 0', '1 1 1', '1 1 1', '0 0 1'],
                ['1 1 1', '0 1 1', '0 1 1', '1 0 0'],
                ['0 1 1', '0 0 1', '0 0 1', '0 1 0'],
                ['0 0 1', '0 0 0', '0 0 0', '0 0 1'],
                ['0 1 0  (inutilisé)', 'X X X', 'X X X', 'X X X'],
                ['1 0 1  (inutilisé)', 'X X X', 'X X X', 'X X X'],
              ]}
            />
          </div>
        ),
      },
      {
        title: 'Étape 2 — Réalisation avec 3 bascules D (Compteur de Johnson)',
        body: (
          <div className="space-y-2">
            <p>En comparant directement chaque colonne d’état suivant aux colonnes d’état actuel :</p>
            <ul className="space-y-1 text-xs sm:text-sm">
              <li>• <MathFormula tex="x'" /> vaut `1` exactement quand `z = 0`, et `0` quand `z = 1` ⇒ <MathFormula tex="\mathbf{D_x = \overline{z}}" />.</li>
              <li>• <MathFormula tex="y'" /> est strictement identique à `x` sur les 6 lignes ⇒ <MathFormula tex="\mathbf{D_y = x}" />.</li>
              <li>• <MathFormula tex="z'" /> est strictement identique à `y` sur les 6 lignes ⇒ <MathFormula tex="\mathbf{D_z = y}" />.</li>
            </ul>
            <ResultBanner>
              Circuit ultra-simple : 3 bascules D en cascade (x → D_y, y → D_z) et UNE seule porte NOT rebouclant z̄ sur D_x !
            </ResultBanner>
          </div>
        ),
      },
      {
        title: 'Étape 3 — Réalisation avec 3 bascules T',
        body: (
          <div className="space-y-1.5">
            <p>On applique <MathFormula tex="T = q \oplus q'" /> en remplaçant <MathFormula tex="q'" /> par les expressions trouvées à l’étape 2 :</p>
            <MathFormula block tex="T_x = x \oplus \overline{z} = \overline{x \oplus z} \qquad ; \qquad T_y = y \oplus x \qquad ; \qquad T_z = z \oplus y" />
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
    title: 'Détecteur de transitions positives (Front montant 0 → 1) — D & JK',
    prompt: (
      <p>
        Réaliser un automate de Moore d’entrée <MathFormula tex="e" /> dont la sortie <MathFormula tex="s" /> vaut <strong>1 uniquement pendant le cycle suivant un passage de 0 à 1</strong> de <MathFormula tex="e" /> (si <MathFormula tex="e" /> reste à 1 plusieurs cycles, <MathFormula tex="s" /> repasse à 0 dès le 2e cycle). Donner le diagramme d’états, la table d’excitation, puis les réalisations en bascules <strong>D</strong> et <strong>JK</strong>.
      </p>
    ),
    steps: [
      {
        title: 'Étape 1 — Choix des 3 états de Moore et Table complète d’excitation',
        body: (
          <div className="space-y-2.5">
            <ul className="space-y-1 text-xs">
              <li>• <strong>E₀ (`00`, s = 0) :</strong> l’entrée vaut 0 (attente d’un front montant).</li>
              <li>• <strong>E₁ (`01`, s = 1) :</strong> on vient de passer de 0 à 1 ⇒ impulsion `s = 1` pendant 1 cycle !</li>
              <li>• <strong>E₂ (`10`, s = 0) :</strong> l’entrée reste à 1 (on attend qu’elle redescende à 0 pour réarmer).</li>
              <li>• État `11` inutilisé ⇒ toutes ses transitions valent `X`. <strong>Sortie :</strong> <MathFormula tex="s = q_0" />.</li>
            </ul>
            <ExTable
              compact
              centerCols={[0, 1, 2, 3, 4, 5]}
              monoCols={[0, 1, 2, 3, 4, 5]}
              headers={['État (q₁q₀)', 'Entrée e', 'Suivant (q₁\'q₀\')', 'D₁ D₀', 'J₁ K₁', 'J₀ K₀']}
              rows={[
                ['E₀ (00)', '0', 'E₀ (00)', '0 0', '0 X', '0 X'],
                ['E₀ (00)', '1', 'E₁ (01)', '0 1', '0 X', '1 X'],
                ['E₁ (01)', '0', 'E₀ (00)', '0 0', '0 X', 'X 1'],
                ['E₁ (01)', '1', 'E₂ (10)', '1 0', '1 X', 'X 1'],
                ['E₂ (10)', '0', 'E₀ (00)', '0 0', 'X 1', '0 X'],
                ['E₂ (10)', '1', 'E₂ (10)', '1 0', 'X 0', '0 X'],
                ['—  (11)', '0 / 1', 'X X', 'X X', 'X X', 'X X'],
              ]}
            />
          </div>
        ),
      },
      {
        title: 'Étape 2 — Tableaux de Karnaugh (D₁, D₀) et équations en bascules D',
        body: (
          <div className="space-y-3">
            <div className="grid gap-3 md:grid-cols-2">
              <KmapMini
                title="Karnaugh de D₁"
                corner="q₁q₀ \ e"
                cols={['0', '1']}
                rows={[
                  { label: '00', cells: [{ val: '0' }, { val: '0' }] },
                  { label: '01', cells: [{ val: '0' }, { val: '1' }] },
                  { label: '11', cells: [{ val: 'X' }, { val: 'X' }] },
                  { label: '10', cells: [{ val: '0' }, { val: '1' }] },
                ]}
                formula={<MathFormula tex="D_1 = e\cdot q_1 + e\cdot q_0 = e\,(q_1 + q_0)" />}
              />
              <KmapMini
                title="Karnaugh de D₀"
                corner="q₁q₀ \ e"
                cols={['0', '1']}
                rows={[
                  { label: '00', cells: [{ val: '0' }, { val: '1' }] },
                  { label: '01', cells: [{ val: '0' }, { val: '0' }] },
                  { label: '11', cells: [{ val: 'X' }, { val: 'X' }] },
                  { label: '10', cells: [{ val: '0' }, { val: '0' }] },
                ]}
                formula={<MathFormula tex="D_0 = e\cdot\overline{q_1}\cdot\overline{q_0}" />}
              />
            </div>
          </div>
        ),
      },
      {
        title: 'Étape 3 — Équations ultra-compactes en bascules JK (grâce aux X !)',
        body: (
          <div className="space-y-2">
            <ul className="space-y-1 text-xs sm:text-sm">
              <li>• Colonne <strong>J₁</strong> : un seul `1` en `(01, e=1)`, et lignes `10, 11` en `X` ⇒ <MathFormula tex="J_1 = q_0 \cdot e" />.</li>
              <li>• Colonne <strong>K₁</strong> : `1` quand `e=0`, `0` quand `e=1` (lignes `00, 01, 11` en `X`) ⇒ <MathFormula tex="K_1 = \overline{e}" />.</li>
              <li>• Colonne <strong>J₀</strong> : `1` en `(00, e=1)`, `0` en `(10, e=1)` et `(e=0)`, lignes `01, 11` en `X` ⇒ <MathFormula tex="J_0 = \overline{q_1} \cdot e" />.</li>
              <li>• Colonne <strong>K₀</strong> : uniquement des `1` et des `X` ! ⇒ <MathFormula tex="K_0 = 1" /> (la bascule q₀ retombe toujours à 0 au cycle suivant).</li>
            </ul>
            <ResultBanner>
              <MathFormula tex="s = q_0 \quad | \quad J_1 = q_0 e,\; K_1 = \overline{e},\; J_0 = \overline{q_1} e,\; K_0 = 1" />
            </ResultBanner>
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
    title: 'Commande de Passage à niveau (Capteurs I & O, max 2 trains, Bascules D)',
    prompt: (
      <p>
        Deux capteurs <MathFormula tex="I" /> (entrée) et <MathFormula tex="O" /> (sortie) signalent le passage d’un train pendant 1 cycle. Il y a au maximum <strong>2 trains</strong> entre <MathFormula tex="I" /> et <MathFormula tex="O" />, et un train peut entrer pendant qu’un autre sort. La barrière est fermée (<MathFormula tex="B = 1" />) dès qu’il y a au moins 1 train. Concevoir l’automate et sa réalisation avec des bascules <strong>D</strong>.
      </p>
    ),
    steps: [
      {
        title: 'Étape 1 — Automate de Moore à 3 états (0, 1 ou 2 trains) & Table complète',
        body: (
          <div className="space-y-2.5">
            <p className="text-xs">
              Codage : <strong>E₀ (`00`, B=0)</strong> = 0 train · <strong>E₁ (`01`, B=1)</strong> = 1 train · <strong>E₂ (`10`, B=1)</strong> = 2 trains · `11` inutilisé (`X`).<br />
              Cas physiquement impossibles (`X`) : un train sort alors qu’il y a 0 train (`E₀` avec `I=0, O=1`), ou un 3e train entre alors qu’il y en a déjà 2 (`E₂` avec `I=1, O=0`).
            </p>
            <ExTable
              compact
              centerCols={[0, 1, 2, 3, 4, 5]}
              monoCols={[0, 1, 2, 3, 4, 5]}
              headers={['État (q₁q₀)', 'Sortie B', 'IO = 00 (rien)', 'IO = 01 (sortie)', 'IO = 11 (1E+1S)', 'IO = 10 (entrée)']}
              rows={[
                ['E₀ (00)', '0', '00 (E₀)', 'XX (impossible)', '00 (E₀)', '01 (E₁)'],
                ['E₁ (01)', '1', '01 (E₁)', '00 (E₀)', '01 (E₁)', '10 (E₂)'],
                ['E₂ (10)', '1', '10 (E₂)', '01 (E₁)', '10 (E₂)', 'XX (impossible)'],
                ['—  (11)', 'X', 'XX', 'XX', 'XX', 'XX'],
              ]}
            />
          </div>
        ),
      },
      {
        title: 'Étape 2 — Tableaux de Karnaugh 4×4 de D₁ et D₀',
        body: (
          <div className="space-y-3">
            <div className="grid gap-3 md:grid-cols-2">
              <KmapMini
                title="Karnaugh de D₁(q₁, q₀, I, O)"
                corner="q₁q₀ \ IO"
                cols={['00', '01', '11', '10']}
                rows={[
                  { label: '00', cells: [{ val: '0' }, { val: 'X' }, { val: '0' }, { val: '0' }] },
                  { label: '01', cells: [{ val: '0' }, { val: '0' }, { val: '0' }, { val: '1', cls: 'bg-indigo-500/20 text-indigo-700 dark:text-indigo-300' }] },
                  { label: '11', cells: [{ val: 'X' }, { val: 'X' }, { val: 'X' }, { val: 'X' }] },
                  { label: '10', cells: [{ val: '1', cls: 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' }, { val: '0' }, { val: '1', cls: 'bg-amber-500/20 text-amber-700 dark:text-amber-300' }, { val: 'X' }] },
                ]}
                formula={<MathFormula tex="D_1 = q_1\overline{O} + q_1 I + q_0 I\overline{O}" />}
              />
              <KmapMini
                title="Karnaugh de D₀(q₁, q₀, I, O)"
                corner="q₁q₀ \ IO"
                cols={['00', '01', '11', '10']}
                rows={[
                  { label: '00', cells: [{ val: '0' }, { val: 'X' }, { val: '0' }, { val: '1' }] },
                  { label: '01', cells: [{ val: '1' }, { val: '0' }, { val: '1' }, { val: '0' }] },
                  { label: '11', cells: [{ val: 'X' }, { val: 'X' }, { val: 'X' }, { val: 'X' }] },
                  { label: '10', cells: [{ val: '0' }, { val: '1' }, { val: '0' }, { val: 'X' }] },
                ]}
                formula={<MathFormula tex="D_0 = q_0 \oplus I \oplus O" />}
              />
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              <em>Astuce visuelle sur D₀ :</em> c’est un damier parfait ! À chaque fois que exactement 1 capteur s’active (<MathFormula tex="I \oplus O = 1" />), la parité du nombre de trains <MathFormula tex="q_0" /> s’inverse ⇒ <MathFormula tex="D_0 = q_0 \oplus I \oplus O" /> !
            </p>
            <ResultBanner>
              <MathFormula tex="B = q_1 + q_0 \qquad ; \qquad D_1 = q_1(I + \overline{O}) + q_0\,I\,\overline{O} \qquad ; \qquad D_0 = q_0 \oplus I \oplus O" />
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
];
