import React from 'react';
import { MathFormula } from '../../components/MathText';
import {
  ExCode,
  ExTable,
  KmapMini,
  PipelineGrid,
  ResultBanner,
  TagBadge,
  WorkedExercise,
} from './exPrimitives';

export const EXERCISES_TD7_ANNALE: WorkedExercise[] = [
  // ======================= TD 7 =======================
  {
    id: 'td7-1',
    group: 'td7',
    moduleId: 'm7',
    ref: 'TD 7 · Ex 7.1',
    title: 'Pipeline 5 étages — Tableau d’évolution & Aléas RAW + Load-Use',
    needsRiscv: true,
    prompt: (
      <div className="space-y-2">
        <p>On exécute la séquence suivante sur un pipeline à 5 étages (IF, ID, EX, MEM, WB) :</p>
        <ExCode
          code={`I1: add x16, x18, x15
I2: lw  x24, 0(x16)
I3: lw  x25, 4(x16)
I4: slt x8,  x25, x24
I5: beq x8,  x0,  exit2`}
        />
        <p className="text-xs">1) Construire le tableau d’évolution du pipeline (avec forwarding). · 2) Recenser tous les aléas de données (dépendances RAW).</p>
      </div>
    ),
    steps: [
      {
        title: 'Question 1 — Liste complète des 5 dépendances RAW',
        body: (
          <ExTable
            compact
            monoCols={[0, 1, 2]}
            headers={['Producteur → Consommateur', 'Registre', 'Distance', 'Résolution avec Forwarding']}
            rows={[
              ['I1 (add) → I2 (lw)', 'x16', '1', 'Forwarding EX → EX (0 bulle)'],
              ['I1 (add) → I3 (lw)', 'x16', '2', 'Forwarding MEM → EX (0 bulle)'],
              ['I2 (lw) → I4 (slt)', 'x24', '2', 'Forwarding WB → EX (0 bulle)'],
              ['I3 (lw) → I4 (slt)', 'x25', '1 (LOAD-USE !)', '★ 1 bulle (nop) OBLIGATOIRE puis MEM → EX !'],
              ['I4 (slt) → I5 (beq)', 'x8', '1', 'Forwarding EX → EX (ou 1 bulle si beq testé en ID)'],
            ]}
          />
        ),
      },
      {
        title: 'Question 2 — Chronogramme cycle par cycle (avec Forwarding, comparaison beq en EX)',
        body: (
          <div className="space-y-2.5">
            <PipelineGrid
              title="Évolution du pipeline (Forwarding activé — 1 bulle Load-Use entre I3 et I4)"
              cycles={10}
              rows={[
                { inst: 'I1: add x16,x18,x15', stages: { 1: 'IF', 2: 'ID', 3: 'EX', 4: 'MEM', 5: 'WB' } },
                { inst: 'I2: lw x24, 0(x16)', stages: { 2: 'IF', 3: 'ID', 4: 'EX', 5: 'MEM', 6: 'WB' } },
                { inst: 'I3: lw x25, 4(x16)', stages: { 3: 'IF', 4: 'ID', 5: 'EX', 6: 'MEM', 7: 'WB' } },
                { inst: 'I4: slt x8,x25,x24', stages: { 4: 'IF', 5: 'ID', 6: 'nop', 7: 'EX', 8: 'MEM', 9: 'WB' } },
                { inst: 'I5: beq x8,x0,exit2', stages: { 5: 'IF', 6: 'nop', 7: 'ID', 8: 'EX', 9: 'MEM', 10: 'WB' } },
              ]}
            />
            <ResultBanner>
              I3 charge x25 à la fin de MEM (cycle 6), donc I4 ne peut entrer en EX qu’au cycle 7 (1 bulle obligatoire au cycle 6). Total : 10 cycles.
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'td7-2',
    group: 'td7',
    moduleId: 'm7',
    ref: 'TD 7 · Ex 7.2',
    title: 'Pipeline 5 étages — Aléas RAW et Comparaison Sans vs Avec Forwarding',
    needsRiscv: true,
    prompt: (
      <div className="space-y-2">
        <p>Trouver tous les aléas et indiquer les suspensions résultantes (sans puis avec forwarding) pour :</p>
        <ExCode
          code={`I1: sub x2, x1, x3
I2: and x4, x2, x5
I3: or  x8, x2, x6
I4: add x9, x4, x2
I5: slt x1, x6, x7`}
        />
      </div>
    ),
    steps: [
      {
        title: 'Question 1 — Recensement exact des aléas RAW (et le piège I1 → I4 !)',
        body: (
          <ul className="space-y-1.5 text-xs sm:text-sm">
            <li>• <strong>Aléa 1 :</strong> `I1` écrit <code className="font-mono font-bold">x2</code> → `I2` lit <code className="font-mono">x2</code> (distance 1).</li>
            <li>• <strong>Aléa 2 :</strong> `I1` écrit <code className="font-mono font-bold">x2</code> → `I3` lit <code className="font-mono">x2</code> (distance 2).</li>
            <li>• <strong>Aléa 3 :</strong> `I2` écrit <code className="font-mono font-bold">x4</code> → `I4` lit <code className="font-mono">x4</code> (distance 2).</li>
            <li>• <strong>Faux piège (`I1 → I4` sur `x2`, distance 3) :</strong> `I1` écrit en WB au <strong>cycle 5 (1re demi-période)</strong> et `I4` lit en ID au <strong>cycle 5 (2e demi-période)</strong> ⇒ <strong>PAS d’aléa !</strong></li>
          </ul>
        ),
      },
      {
        title: 'Question 2a — Chronogramme SANS Forwarding (3 nop nécessaires → 12 cycles)',
        body: (
          <div className="space-y-2">
            <p className="text-xs">
              Sans court-circuit, `I2` doit attendre le cycle 5 (WB de `I1`) pour lire `x2` en ID ⇒ <strong>2 `nop`</strong> entre `I1` et `I2` (ce qui décale `I3` en C6 et résout gratuitement `I1 → I3` !). Puis `I4` lit `x4` écrit par `I2` en WB au cycle 8 ⇒ <strong>1 `nop`</strong> entre `I3` et `I4`.
            </p>
            <PipelineGrid
              title="SANS Forwarding : 2 nop (I1→I2) + 1 nop (I2→I4) = 3 nop → 12 cycles"
              cycles={12}
              rows={[
                { inst: 'I1: sub x2, x1, x3', stages: { 1: 'IF', 2: 'ID', 3: 'EX', 4: 'MEM', 5: 'WB' } },
                { inst: 'I2: and x4, x2, x5', stages: { 2: 'IF', 3: 'nop', 4: 'nop', 5: 'ID', 6: 'EX', 7: 'MEM', 8: 'WB' } },
                { inst: 'I3: or  x8, x2, x6', stages: { 5: 'IF', 6: 'ID', 7: 'EX', 8: 'MEM', 9: 'WB' } },
                { inst: 'I4: add x9, x4, x2', stages: { 6: 'IF', 7: 'nop', 8: 'ID', 9: 'EX', 10: 'MEM', 11: 'WB' } },
                { inst: 'I5: slt x1, x6, x7', stages: { 8: 'IF', 9: 'ID', 10: 'EX', 11: 'MEM', 12: 'WB' } },
              ]}
            />
          </div>
        ),
      },
      {
        title: 'Question 2b — Chronogramme AVEC Forwarding (0 nop → 9 cycles)',
        body: (
          <div className="space-y-2">
            <PipelineGrid
              title="AVEC Forwarding : toutes ALU ⇒ EX→EX et MEM→EX suppriment toutes les bulles (9 cycles)"
              cycles={9}
              rows={[
                { inst: 'I1: sub x2, x1, x3', stages: { 1: 'IF', 2: 'ID', 3: 'EX', 4: 'MEM', 5: 'WB' } },
                { inst: 'I2: and x4, x2, x5', stages: { 2: 'IF', 3: 'ID', 4: 'EX', 5: 'MEM', 6: 'WB' } },
                { inst: 'I3: or  x8, x2, x6', stages: { 3: 'IF', 4: 'ID', 5: 'EX', 6: 'MEM', 7: 'WB' } },
                { inst: 'I4: add x9, x4, x2', stages: { 4: 'IF', 5: 'ID', 6: 'EX', 7: 'MEM', 8: 'WB' } },
                { inst: 'I5: slt x1, x6, x7', stages: { 5: 'IF', 6: 'ID', 7: 'EX', 8: 'MEM', 9: 'WB' } },
              ]}
            />
            <ResultBanner>
              Sans forwarding : 3 nop (12 cycles). Avec forwarding : 0 nop (9 cycles, gain de 3 cycles) !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'td7-3',
    group: 'td7',
    moduleId: 'm7',
    ref: 'TD 7 · Ex 7.3',
    title: 'Aléa de contrôle (beq x1, x3, 16) — Branchement Pris vs Non Pris',
    needsRiscv: true,
    prompt: (
      <div className="space-y-2">
        <p>Montrer ce qui se passe dans le pipeline lorsque le branchement à l’adresse <strong>40</strong> (cible <strong>72</strong>) est <strong>non pris</strong> puis lorsqu’il est <strong>pris</strong> :</p>
        <ExCode
          code={`36) sub x10, x4, x8
40) beq x1,  x3, 16    # Saut conditionnel vers 72 (si x1 == x3)
44) and x12, x2, x5
48) or  x13, x2, x6
52) add x14, x4, x2
...
72) lw  x4,  50(x7)`}
        />
      </div>
    ),
    steps: [
      {
        title: 'Cas 1 — Branchement NON pris (x1 ≠ x3) : 0 cycle perdu',
        body: (
          <div className="space-y-2">
            <p className="text-xs">
              Le pipeline prédit par défaut « non pris » et continue de charger `44, 48, 52…`. Comme le saut n’est pas pris, les instructions déjà engagées dans le pipeline sont les bonnes → exécution parfaitement fluide !
            </p>
            <PipelineGrid
              title="Branchement NON pris — aucune annulation"
              cycles={8}
              rows={[
                { inst: '36) sub x10, x4, x8', stages: { 1: 'IF', 2: 'ID', 3: 'EX', 4: 'MEM', 5: 'WB' } },
                { inst: '40) beq x1, x3, 16', stages: { 2: 'IF', 3: 'ID', 4: 'EX', 5: 'MEM', 6: 'WB' } },
                { inst: '44) and x12, x2, x5', stages: { 3: 'IF', 4: 'ID', 5: 'EX', 6: 'MEM', 7: 'WB' } },
                { inst: '48) or  x13, x2, x6', stages: { 4: 'IF', 5: 'ID', 6: 'EX', 7: 'MEM', 8: 'WB' } },
              ]}
            />
          </div>
        ),
      },
      {
        title: 'Cas 2 — Branchement PRIS (x1 == x3) : Flush (annulation) + Saut à 72',
        body: (
          <div className="space-y-2">
            <p className="text-xs">
              Dans le pipeline classique (décision prise à la fin de l’étage <strong>MEM</strong> ou <strong>EX</strong>) : supposons décision connue à la fin d’<strong>EX</strong> (cycle 4) ⇒ les <strong>2 instructions</strong> déjà chargées (`44: and` et `48: or`) sont <strong>annulées (flush / transformées en nop)</strong> pour qu’elles ne modifient ni les registres ni la mémoire, et `72: lw` entre en IF au cycle 5 ! <em>(Note : si le comparateur est placé en MEM, on annule 3 instructions `44, 48, 52` ; s’il est avancé en ID, on n’en annule qu’une seule `44`).</em>
            </p>
            <PipelineGrid
              title="Branchement PRIS (résolu en fin d’EX au C4) — 44 et 48 annulées (flush), 72 chargée au C5"
              cycles={9}
              rows={[
                { inst: '36) sub x10, x4, x8', stages: { 1: 'IF', 2: 'ID', 3: 'EX', 4: 'MEM', 5: 'WB' } },
                { inst: '40) beq x1, x3, 16', stages: { 2: 'IF', 3: 'ID', 4: 'EX', 5: 'MEM', 6: 'WB' } },
                { inst: '44) and (annulée)', stages: { 3: 'IF', 4: 'ID', 5: 'flush' } },
                { inst: '48) or  (annulée)', stages: { 4: 'IF', 5: 'flush' } },
                { inst: '72) lw x4, 50(x7)', stages: { 5: 'IF', 6: 'ID', 7: 'EX', 8: 'MEM', 9: 'WB' } },
              ]}
            />
          </div>
        ),
      },
    ],
  },
  {
    id: 'td7-4',
    group: 'td7',
    moduleId: 'm7',
    ref: 'TD 7 · Ex 7.4',
    title: 'États d’attente (Wait States) & Caches L1/L2 (Bus 133 MHz, RAM 70 ns)',
    needsCalc: true,
    prompt: (
      <p>
        Un PC possède un bus système à <strong>133 MHz</strong>.<br />
        1) Temps d’accès maximal de la RAM pour <strong>0 état d’attente</strong> ? · 2) Temps max pour au plus <strong>5 états d’attente</strong> ? · 3) Combien d’états d’attente avec une RAM à <strong>70 ns</strong> ? · 4) Programme de <strong>100 000 accès mémoire</strong> avec RAM à 70 ns, cache L1 (taux de succès <strong>68 %</strong>) et L2 (<strong>89 %</strong>), sans état d’attente sur L1/L2 : nombre total d’états d’attente ?
      </p>
    ),
    steps: [
      {
        title: 'Questions 1 & 2 — Période du bus et temps d’accès maximaux',
        body: (
          <div className="space-y-2">
            <p>Calculons d’abord la période d’horloge du bus :</p>
            <MathFormula block tex="T_{\text{bus}} = \frac{1}{133 \times 10^6\text{ Hz}} = \frac{1000}{133}\text{ ns} \approx \mathbf{7{,}519\text{ ns}}" />
            <ul className="space-y-1 text-xs sm:text-sm">
              <li>• <strong>Q1 (0 état d’attente = 1 cycle de bus) :</strong> la RAM doit répondre avant la fin du 1er cycle ⇒ <MathFormula tex="T_{\text{RAM}} \le 1 \times T_{\text{bus}} \approx \mathbf{7{,}52\text{ ns}}" />.</li>
              <li>• <strong>Q2 (au plus 5 états d’attente = au plus 1 + 5 = 6 cycles de bus) :</strong> <MathFormula tex="T_{\text{RAM}} \le 6 \times 7{,}5188 \approx \mathbf{45{,}11\text{ ns}}" />.</li>
            </ul>
          </div>
        ),
      },
      {
        title: 'Question 3 — États d’attente pour une RAM à 70 ns',
        body: (
          <div className="space-y-1.5">
            <MathFormula block tex="\text{Cycles totaux} = \left\lceil \frac{70}{7{,}5188} \right\rceil = \lceil 9{,}31 \rceil = 10\text{ cycles}" />
            <MathFormula block tex="\text{Wait States} = 10 - 1 = \mathbf{9\text{ états d'attente par accès RAM}}" />
          </div>
        ),
      },
      {
        title: 'Question 4 — Total d’états d’attente sur 100 000 accès avec L1 (68 %) et L2 (89 %)',
        body: (
          <div className="space-y-2">
            <p className="text-xs sm:text-sm">
              1. Taux de défaut L1 : <MathFormula tex="1 - 0{,}68 = 0{,}32" /> (32 % des accès vont consulter L2, soit 32 000 accès).<br />
              2. Parmi ces 32 000 accès, taux de défaut L2 : <MathFormula tex="1 - 0{,}89 = 0{,}11" /> ⇒ partent en RAM :
            </p>
            <MathFormula block tex="N_{\text{RAM}} = 100\,000 \times 0{,}32 \times 0{,}11 = \mathbf{3\,520\text{ accès RAM}}" />
            <p className="text-xs sm:text-sm">
              3. Comme L1 et L2 n’ont aucun état d’attente et chaque accès RAM coûte 9 WS :
            </p>
            <MathFormula block tex="\text{Total WS} = 3\,520 \times 9 = \mathbf{31\,680\text{ états d'attente}}" />
            <ResultBanner>
              Grâce aux caches L1 et L2, on tombe de 900 000 états d’attente (sans cache) à seulement 31 680 (réduction de 96,5 % !).
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'td7-5',
    group: 'td7',
    moduleId: 'm7',
    ref: 'TD 7 · Ex 7.5',
    title: 'Cache Direct-Mapped 8 blocs × 1 mot — Trace complète pas à pas',
    needsCalc: true,
    prompt: (
      <p>
        Cache à correspondance directe de <strong>8 blocs de 1 mot</strong> (mémoire de 32 mots), initialement vide.
        Tracer l’évolution complète du cache pour la séquence : <code className="font-mono font-bold">22, 26, 22, 26, 16, 4, 16, 18</code> et calculer le taux de succès.
      </p>
    ),
    steps: [
      {
        title: 'Étape 1 — Formules pour K = 1 mot et N = 8 blocs',
        body: (
          <MathFormula block tex="\text{Bloc} = \text{Adr} \qquad ; \qquad \text{Index} = \text{Adr} \bmod 8 \qquad ; \qquad \text{Tag} = \lfloor \text{Adr} / 8 \rfloor" />
        ),
      },
      {
        title: 'Étape 2 — Trace ligne par ligne des 8 accès',
        body: (
          <div className="space-y-2.5">
            <ExTable
              compact
              centerCols={[0, 1, 2, 3]}
              monoCols={[0, 1, 2]}
              headers={['Adresse', 'Index (mod 8)', 'Tag (÷ 8)', 'Résultat', 'Action sur la ligne du cache']}
              rows={[
                ['22', '6', '2', <TagBadge key="1" kind="miss" />, 'Ligne 6 vide → Valid=1, Tag=2, mot [22]'],
                ['26', '2', '3', <TagBadge key="2" kind="miss" />, 'Ligne 2 vide → Valid=1, Tag=3, mot [26]'],
                ['22', '6', '2', <TagBadge key="3" kind="hit" />, 'Ligne 6 : Valid=1 et Tag 2 == 2 → Succès !'],
                ['26', '2', '3', <TagBadge key="4" kind="hit" />, 'Ligne 2 : Valid=1 et Tag 3 == 3 → Succès !'],
                ['16', '0', '2', <TagBadge key="5" kind="miss" />, 'Ligne 0 vide → Valid=1, Tag=2, mot [16]'],
                ['4', '4', '0', <TagBadge key="6" kind="miss" />, 'Ligne 4 vide → Valid=1, Tag=0, mot [4]'],
                ['16', '0', '2', <TagBadge key="7" kind="hit" />, 'Ligne 0 : Valid=1 et Tag 2 == 2 → Succès !'],
                ['18', '2', '2', <TagBadge key="8" kind="conflict" />, 'Ligne 2 occupée par Tag=3 ≠ 2 → Éviction de [26], remplacé par Tag=2 [18] !'],
              ]}
            />
            <ResultBanner>
              Bilan : 3 Hits et 5 Misses (dont 1 conflit en ligne 2) ⇒ Taux de succès = 3 / 8 = 37,5 %.
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'td7-6',
    group: 'td7',
    moduleId: 'm7',
    ref: 'TD 7 · Ex 7.6',
    title: 'Cache Direct-Mapped : Comparaison complète 16 blocs × 1 mot vs 4 blocs × 4 mots',
    needsCalc: true,
    prompt: (
      <p>
        Série de 16 références mots : <code className="font-mono font-bold">1, 4, 8, 5, 20, 17, 19, 56, 9, 11, 4, 43, 5, 6, 9, 17</code>.<br />
        1) Tracer les 16 accès et donner l’état final pour un cache direct de <strong>16 blocs de 1 mot</strong>.<br />
        2) Reprendre intégralement avec un cache direct de <strong>4 blocs de 4 mots</strong> (même capacité totale de 16 mots !).
      </p>
    ),
    steps: [
      {
        title: 'Question 1 — Trace complète des 16 accès : Cache 16 blocs × 1 mot (Index = Adr mod 16, Tag = ⌊Adr/16⌋)',
        body: (
          <div className="space-y-2.5">
            <ExTable
              compact
              centerCols={[0, 1, 2, 3, 4]}
              monoCols={[0, 1, 2, 3]}
              headers={['#', 'Adr', 'Index (mod 16)', 'Tag (÷ 16)', 'Résultat', 'Action dans le cache']}
              rows={[
                ['1', '1', '1', '0', <TagBadge key="a1" kind="miss" />, 'L1 ← Tag 0 [1]'],
                ['2', '4', '4', '0', <TagBadge key="a2" kind="miss" />, 'L4 ← Tag 0 [4]'],
                ['3', '8', '8', '0', <TagBadge key="a3" kind="miss" />, 'L8 ← Tag 0 [8]'],
                ['4', '5', '5', '0', <TagBadge key="a4" kind="miss" />, 'L5 ← Tag 0 [5]'],
                ['5', '20', '4', '1', <TagBadge key="a5" kind="conflict" />, 'L4 : Tag 1 [20] évince Tag 0 [4]'],
                ['6', '17', '1', '1', <TagBadge key="a6" kind="conflict" />, 'L1 : Tag 1 [17] évince Tag 0 [1]'],
                ['7', '19', '3', '1', <TagBadge key="a7" kind="miss" />, 'L3 ← Tag 1 [19]'],
                ['8', '56', '8', '3', <TagBadge key="a8" kind="conflict" />, 'L8 : Tag 3 [56] évince Tag 0 [8]'],
                ['9', '9', '9', '0', <TagBadge key="a9" kind="miss" />, 'L9 ← Tag 0 [9]'],
                ['10', '11', '11', '0', <TagBadge key="a10" kind="miss" />, 'L11 ← Tag 0 [11]'],
                ['11', '4', '4', '0', <TagBadge key="a11" kind="conflict" />, 'L4 : Tag 0 [4] évince Tag 1 [20]'],
                ['12', '43', '11', '2', <TagBadge key="a12" kind="conflict" />, 'L11 : Tag 2 [43] évince Tag 0 [11]'],
                ['13', '5', '5', '0', <TagBadge key="a13" kind="hit" />, 'L5 contient déjà Tag 0 [5] !'],
                ['14', '6', '6', '0', <TagBadge key="a14" kind="miss" />, 'L6 ← Tag 0 [6]'],
                ['15', '9', '9', '0', <TagBadge key="a15" kind="hit" />, 'L9 contient déjà Tag 0 [9] !'],
                ['16', '17', '1', '1', <TagBadge key="a16" kind="hit" />, 'L1 contient déjà Tag 1 [17] !'],
              ]}
            />
            <p className="text-xs font-mono">
              <strong>Bilan Q1 :</strong> <strong>3 Hits / 16 (18,75 %)</strong>. Lignes finales occupées : L1=[17], L3=[19], L4=[4], L5=[5], L6=[6], L8=[56], L9=[9], L11=[43] (les autres sont vides).
            </p>
          </div>
        ),
      },
      {
        title: 'Question 2 — Trace complète des 16 accès : Cache 4 blocs × 4 mots (Bloc = ⌊Adr/4⌋, Index = Bloc mod 4, Tag = ⌊Bloc/4⌋)',
        body: (
          <div className="space-y-2.5">
            <ExTable
              compact
              centerCols={[0, 1, 2, 3, 4, 5]}
              monoCols={[0, 1, 2, 3, 4]}
              headers={['#', 'Adr', 'Bloc (÷4)', 'Idx (mod 4)', 'Tag (÷4)', 'Résultat', 'Contenu de la ligne (4 mots)']}
              rows={[
                ['1', '1', '0', '0', '0', <TagBadge key="b1" kind="miss" />, 'L0 ← B0 [0, 1, 2, 3]'],
                ['2', '4', '1', '1', '0', <TagBadge key="b2" kind="miss" />, 'L1 ← B1 [4, 5, 6, 7]'],
                ['3', '8', '2', '2', '0', <TagBadge key="b3" kind="miss" />, 'L2 ← B2 [8, 9, 10, 11]'],
                ['4', '5', '1', '1', '0', <TagBadge key="b4" kind="hit" />, 'L1 a déjà B1 [4, 5, 6, 7] (localité spatiale !)'],
                ['5', '20', '5', '1', '1', <TagBadge key="b5" kind="conflict" />, 'L1 ← B5 [20, 21, 22, 23] (évince B1)'],
                ['6', '17', '4', '0', '1', <TagBadge key="b6" kind="conflict" />, 'L0 ← B4 [16, 17, 18, 19] (évince B0)'],
                ['7', '19', '4', '0', '1', <TagBadge key="b7" kind="hit" />, 'L0 a déjà B4 [16, 17, 18, 19] !'],
                ['8', '56', '14', '2', '3', <TagBadge key="b8" kind="conflict" />, 'L2 ← B14 [56, 57, 58, 59] (évince B2)'],
                ['9', '9', '2', '2', '0', <TagBadge key="b9" kind="conflict" />, 'L2 ← B2 [8, 9, 10, 11] (évince B14)'],
                ['10', '11', '2', '2', '0', <TagBadge key="b10" kind="hit" />, 'L2 a déjà B2 [8, 9, 10, 11] !'],
                ['11', '4', '1', '1', '0', <TagBadge key="b11" kind="conflict" />, 'L1 ← B1 [4, 5, 6, 7] (évince B5)'],
                ['12', '43', '10', '2', '2', <TagBadge key="b12" kind="conflict" />, 'L2 ← B10 [40, 41, 42, 43] (évince B2)'],
                ['13', '5', '1', '1', '0', <TagBadge key="b13" kind="hit" />, 'L1 a déjà B1 [4, 5, 6, 7] !'],
                ['14', '6', '1', '1', '0', <TagBadge key="b14" kind="hit" />, 'L1 a déjà B1 [4, 5, 6, 7] !'],
                ['15', '9', '2', '2', '0', <TagBadge key="b15" kind="conflict" />, 'L2 ← B2 [8, 9, 10, 11] (évince B10)'],
                ['16', '17', '4', '0', '1', <TagBadge key="b16" kind="hit" />, 'L0 a toujours B4 [16, 17, 18, 19] !'],
              ]}
            />
            <ResultBanner>
              Bilan Q2 : 6 Hits / 16 (37,5 %) — le taux de succès DOUBLE grâce à la localité spatiale ! Contenu final : L0 = Tag 1 [16..19], L1 = Tag 0 [4..7], L2 = Tag 0 [8..11], L3 = vide.
            </ResultBanner>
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
    title: 'Bases (b=2, b=3, b=42, Douglas Adams b=13) & Bugs critiques de recode() UTF-8',
    prompt: (
      <div className="space-y-1 text-xs sm:text-sm">
        <p><strong>1)</strong> Condition de parité d’un entier <MathFormula tex="x = (d_{n-1}\dots d_0)_b" /> pour <MathFormula tex="b=2" /> puis <MathFormula tex="b=3" />.</p>
        <p><strong>2)</strong> Peut-on convertir <code className="font-mono">meaningoflife₄₂</code> (base 42) en base 10 par divisions itérées ?</p>
        <p><strong>3)</strong> Dans quelle base a-t-on « six fois neuf égale quarante-deux », soit <MathFormula tex="6 \times 9 = (42)_b" /> ?</p>
        <p><strong>5)</strong> Critiquer la représentation stockant la longueur d’une chaîne UTF-8 dans <code className="font-mono">str[0]</code> et la fonction C : <code className="font-mono">{'size_t l = strlen(str); for (size_t i = l-1; i >= 0; --i) str[i+1] = str[i]; str[0] = char(l);'}</code>.</p>
      </div>
    ),
    steps: [
      {
        title: 'Question 1 — Parité en base 2 vs base 3 (justification rigoureuse)',
        body: (
          <ul className="space-y-1.5 text-xs sm:text-sm">
            <li>• <strong>Base 2 :</strong> <MathFormula tex="x = \sum_{k=1}^{n-1} d_k 2^k + d_0" />. Tous les termes <MathFormula tex="2^k" /> (<MathFormula tex="k \ge 1" />) sont pairs ⇒ <MathFormula tex="x" /> est pair ⇔ <MathFormula tex="\mathbf{d_0 = 0}" />.</li>
            <li>• <strong>Base 3 :</strong> <MathFormula tex="3 \equiv 1 \pmod 2 \implies 3^k \equiv 1 \pmod 2" /> pour tout <MathFormula tex="k \ge 0" />. Donc <MathFormula tex="x = \sum d_k 3^k \equiv \sum d_k \pmod 2" /> ⇒ <MathFormula tex="x" /> est pair ⇔ <strong>la somme de ses chiffres <MathFormula tex="\sum d_i" /> est paire</strong>.</li>
          </ul>
        ),
      },
      {
        title: 'Questions 2 & 3 — Base 42 (divisions itérées ?) et Douglas Adams (Base 13)',
        body: (
          <div className="space-y-2">
            <p>
              • <strong>Q2 (`meaningoflife₄₂` → base 10) :</strong> <strong>Oui mathématiquement</strong>, en divisant successivement par <MathFormula tex="10_{10} = (\text{A})_{42}" />, MAIS il faudrait poser toutes les divisions euclidiennes <strong>en arithmétique base 42</strong> (peu pratique pour un humain !). Pour aller vers la base 10, on préfère l’évaluation polynomiale (schéma de Horner) directement en base 10.
            </p>
            <p>
              • <strong>Q3 (Douglas Adams) :</strong> <MathFormula tex="6 \times 9 = 54_{10}" />. En base <MathFormula tex="b" />, <MathFormula tex="(42)_b = 4b + 2" />. On résout :
            </p>
            <MathFormula block tex="4b + 2 = 54 \iff 4b = 52 \iff \mathbf{b = 13}" />
          </div>
        ),
      },
      {
        title: 'Question 5 — Les 4 défauts majeurs de la représentation et du code recode()',
        body: (
          <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm">
            <li><strong>BUG CRITIQUE — Boucle infinie (`size_t` non-signé) :</strong> le type <code className="font-mono font-bold">size_t</code> est <strong>non-signé</strong> (`≥ 0` toujours vrai !). À l’itération `i = 0`, `--i` provoque un <em>underflow</em> vers `SIZE_MAX` (`2⁶⁴ − 1`), donc la boucle ne s’arrête jamais et provoque une erreur de segmentation (<em>segfault</em>). Même bug immédiat si la chaîne est vide (`l = 0` ⇒ `l - 1 = SIZE_MAX`).</li>
            <li><strong>Confusion octets / caractères en UTF-8 :</strong> `strlen(str)` compte le nombre d’<strong>octets</strong>, alors qu’un caractère UTF-8 occupe de 1 à 4 octets ! `str[0]` ne contient donc pas le nombre de caractères dès qu’il y a un accent ou un emoji.</li>
            <li><strong>Limitation de longueur sur 1 octet :</strong> `char(l)` tronque la longueur à <strong>255 octets max</strong> (ou même <strong>127</strong> si `char` est signé sur la plateforme — au-delà `str[0]` devient négatif !).</li>
            <li><strong>Perte du délimiteur `'\0'` :</strong> la chaîne n’est plus compatible avec aucune fonction standard C (`printf`, `strcmp`, etc.) et `str[l]` est écrasé par le dernier caractère.</li>
          </ol>
        ),
      },
    ],
  },
  {
    id: 'annale-3',
    group: 'annale',
    moduleId: 'm4',
    ref: 'Annale 24/25 · Ex 3',
    title: 'Automate de Moore 5 états (A–E) — Trace, Tables de Karnaugh F & G et Équations',
    prompt: (
      <p>
        Automate à 5 états : <strong>A(`000`, S=00)</strong> [Début], <strong>B(`001`, S=01)</strong>, <strong>C(`010`, S=00)</strong>, <strong>D(`011`, S=11)</strong>, <strong>E(`100`, S=10)</strong>.
        Transitions : A(0→B, 1→D), B(0→E, 1→B), C(0→B, 1→C), D(0→D, 1→C), E(0→E, 1→C).<br />
        1) Type d’automate ? · 2) Trace de `011011` et sortie produite ? · 3) Tableaux de Karnaugh de <MathFormula tex="F(q_2,q_1,q_0)" /> et <MathFormula tex="G(q_2,q_1,q_0,e)" /> · 4 & 5) Formes simplifiées de <MathFormula tex="s_1, s_0, q_2', q_1', q_0'" />.
      </p>
    ),
    steps: [
      {
        title: 'Questions 1 & 2 — Type d’automate et trace de la chaîne « 011011 »',
        body: (
          <div className="space-y-2">
            <p>• <strong>Q1 :</strong> C’est un <strong>automate de Moore</strong>, car la sortie <MathFormula tex="(s_1, s_0)" /> dépend uniquement de l’état courant (elle est inscrite à l’intérieur des cercles d’état et pas sur les flèches).</p>
            <p>• <strong>Q2 :</strong> L’automate est complet (toute entrée `0` ou `1` est définie sur chaque état), la chaîne est donc bien reconnue :</p>
            <ExTable
              compact
              centerCols={[0, 1, 2, 3, 4, 5, 6]}
              monoCols={[0, 1, 2, 3, 4, 5, 6]}
              headers={['Étape', 'Départ', 'Lit 0', 'Lit 1', 'Lit 1', 'Lit 0', 'Lit 1', 'Lit 1']}
              rows={[
                ['État', 'A (000)', 'B (001)', 'B (001)', 'B (001)', 'E (100)', 'C (010)', 'C (010)'],
                ['Sortie s₁s₀', '00', '01', '01', '01', '10', '00', '00 ★'],
              ]}
            />
          </div>
        ),
      },
      {
        title: 'Question 3a & 4 — Tableau de Karnaugh de la sortie F(q₂, q₁, q₀) = (s₁, s₀)',
        body: (
          <div className="space-y-3">
            <p className="text-xs text-slate-500">
              Les codes d’état `101`, `110` et `111` ne correspondent à aucun état ⇒ cases <code className="font-mono font-bold">X</code> dans tous les tableaux !
            </p>
            <div className="grid gap-3 md:grid-cols-2">
              <KmapMini
                title="Karnaugh de s₁"
                corner="q₂q₁ \ q₀"
                cols={['0', '1']}
                rows={[
                  { label: '00', cells: [{ val: '0' }, { val: '0' }] },
                  { label: '01', cells: [{ val: '0' }, { val: '1', cls: 'bg-indigo-500/20 text-indigo-700 dark:text-indigo-300' }] },
                  { label: '11', cells: [{ val: 'X' }, { val: 'X' }] },
                  { label: '10', cells: [{ val: '1', cls: 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' }, { val: 'X' }] },
                ]}
                formula={<MathFormula tex="s_1 = q_2 + q_1\,q_0" />}
              />
              <KmapMini
                title="Karnaugh de s₀"
                corner="q₂q₁ \ q₀"
                cols={['0', '1']}
                rows={[
                  { label: '00', cells: [{ val: '0' }, { val: '1' }] },
                  { label: '01', cells: [{ val: '0' }, { val: '1' }] },
                  { label: '11', cells: [{ val: 'X' }, { val: 'X' }] },
                  { label: '10', cells: [{ val: '0' }, { val: 'X' }] },
                ]}
                formula={<MathFormula tex="s_0 = q_0 \text{ (toute la colonne } q_0 = 1\text{ !)}" />}
              />
            </div>
          </div>
        ),
      },
      {
        title: 'Question 3b & 5 — Tableaux de Karnaugh 4×4 de G : q₂\', q₁\' et q₀\'',
        body: (
          <div className="space-y-3">
            <div className="grid gap-3 lg:grid-cols-3">
              <KmapMini
                title="Karnaugh de q₂'"
                corner="q₂q₁ \ q₀e"
                cols={['00', '01', '11', '10']}
                rows={[
                  { label: '00', cells: [{ val: '0' }, { val: '0' }, { val: '0' }, { val: '1' }] },
                  { label: '01', cells: [{ val: '0' }, { val: '0' }, { val: '0' }, { val: '0' }] },
                  { label: '11', cells: [{ val: 'X' }, { val: 'X' }, { val: 'X' }, { val: 'X' }] },
                  { label: '10', cells: [{ val: '1' }, { val: '0' }, { val: 'X' }, { val: 'X' }] },
                ]}
                formula={<MathFormula tex="q_2' = \overline{e}\,(q_2 + \overline{q_1}\,q_0)" />}
              />
              <KmapMini
                title="Karnaugh de q₁'"
                corner="q₂q₁ \ q₀e"
                cols={['00', '01', '11', '10']}
                rows={[
                  { label: '00', cells: [{ val: '0' }, { val: '1' }, { val: '0' }, { val: '0' }] },
                  { label: '01', cells: [{ val: '0' }, { val: '1' }, { val: '1' }, { val: '1' }] },
                  { label: '11', cells: [{ val: 'X' }, { val: 'X' }, { val: 'X' }, { val: 'X' }] },
                  { label: '10', cells: [{ val: '0' }, { val: '1' }, { val: 'X' }, { val: 'X' }] },
                ]}
                formula={<MathFormula tex="q_1' = e\,\overline{q_0} + q_1\,q_0" />}
              />
              <KmapMini
                title="Karnaugh de q₀'"
                corner="q₂q₁ \ q₀e"
                cols={['00', '01', '11', '10']}
                rows={[
                  { label: '00', cells: [{ val: '1' }, { val: '1' }, { val: '1' }, { val: '0' }] },
                  { label: '01', cells: [{ val: '1' }, { val: '0' }, { val: '0' }, { val: '1' }] },
                  { label: '11', cells: [{ val: 'X' }, { val: 'X' }, { val: 'X' }, { val: 'X' }] },
                  { label: '10', cells: [{ val: '0' }, { val: '0' }, { val: 'X' }, { val: 'X' }] },
                ]}
                formula={<MathFormula tex="q_0' = \overline{q_2}\,\overline{e}\,(q_1 + \overline{q_0}) + \overline{q_2}\,\overline{q_1}\,e" />}
              />
            </div>
            <ResultBanner>
              Vérifié sur les 10 transitions des 5 états : les X de la ligne 11 et des colonnes 11/10 de la ligne 10 simplifient énormément les regroupements !
            </ResultBanner>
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
        <p><strong>1) (Bonus)</strong> À quoi correspond historiquement la phrase <strong>« What hath God wrought »</strong> ?</p>
        <p><strong>2)</strong> Traduire en <strong>RISC-V</strong> (adapté du sujet 24/25) :</p>
        <ExCode
          color="text-sky-300"
          code={`unsigned int suiv = 3;
unsigned int T[10];

unsigned int hasard(void) {
    suiv = suiv * 1103515245 + 12345;
    return (suiv / 65536) % 32768;
}

int main(void) {
    for (int i = 0; i < 10; ++i) T[i] = hasard();
}`}
        />
      </div>
    ),
    steps: [
      {
        title: 'Question 1 (Bonus) & Les 3 subtilités techniques de la traduction RISC-V',
        body: (
          <ul className="space-y-1.5 text-xs sm:text-sm">
            <li>• <strong>Bonus historique :</strong> « What hath God wrought » est le <strong>premier message télégraphique officiel en code Morse</strong>, envoyé par Samuel Morse le 24 mai 1844 (entre Washington et Baltimore).</li>
            <li>• <strong>Subtilité 1 (`unsigned int / 65536`) :</strong> <MathFormula tex="65536 = 2^{16}" /> et l’entier est <strong>non-signé</strong> ⇒ utiliser <code className="font-mono font-bold">srli a0, t1, 16</code> (décalage <em>logique</em> qui insère des zéros à gauche, surtout PAS `srai` !).</li>
            <li>• <strong>Subtilité 2 (`% 32768`) :</strong> <MathFormula tex="32768 = 2^{15}" /> ⇒ le reste vaut `a0 & 32767` (`0x7FFF`). Attention : 32767 dépasse l’immédiat 12 bits (+2047) de `andi` ! Il faut charger `32767` dans un registre (`li t2, 32767`) puis faire <code className="font-mono font-bold">and a0, a0, t2</code>.</li>
            <li>• <strong>Subtilité 3 (Pile dans `main`) :</strong> `main` appelle `hasard` dans une boucle `for` ⇒ sauvegarder `ra` et utiliser des registres `s0` (`i`) et `s1` (`&T[i]`) préservés sur la pile (`sp - 16`) pour qu’ils survivent à chaque appel `jal ra, hasard` !</li>
          </ul>
        ),
      },
      {
        title: 'Question 2 — Programme RISC-V complet, structuré et commenté',
        body: (
          <ExCode
            label="RISC-V — Annale Ex 4 complet"
            code={`.data
suiv:   .word 3                 # unsigned int suiv = 3;
T:      .space 40               # unsigned int T[10]; (10 × 4 = 40 octets)

.text
.global main

# --- Fonction feuille hasard(void) -> a0 ---
hasard:
    la   t0, suiv               # t0 = &suiv
    lw   t1, 0(t0)              # t1 = suiv
    li   t2, 1103515245
    mul  t1, t1, t2             # t1 = suiv * 1103515245
    li   t2, 12345
    add  t1, t1, t2             # t1 = suiv * 1103515245 + 12345
    sw   t1, 0(t0)              # met à jour la variable globale suiv

    srli a0, t1, 16             # a0 = suiv / 65536 (LOGIQUE car unsigned !)
    li   t2, 32767              # 0x7FFF (trop grand pour andi 12 bits !)
    and  a0, a0, t2             # a0 = (suiv / 65536) % 32768
    ret                         # retour (fonction feuille -> ra intact)

# --- Fonction non-feuille main(void) ---
main:
    addi sp, sp, -16            # Prologue (sp % 16 == 0)
    sw   ra, 12(sp)             # sauve adresse de retour
    sw   s0, 8(sp)              # sauve s0 (compteur i)
    sw   s1, 4(sp)              # sauve s1 (pointeur &T[i])

    li   s0, 0                  # i = 0
    la   s1, T                  # s1 = &T[0]
for_main:
    li   t0, 10
    bge  s0, t0, endfor_main    # si i >= 10, sortie de boucle
    jal  ra, hasard             # appel -> a0 = hasard()
    sw   a0, 0(s1)              # T[i] = a0
    addi s1, s1, 4              # avance au mot suivant (+4 octets)
    addi s0, s0, 1              # ++i
    j    for_main
endfor_main:
    lw   s1, 4(sp)              # Épilogue
    lw   s0, 8(sp)
    lw   ra, 12(sp)
    addi sp, sp, 16
    li   a0, 0                  # return 0
    ret`}
          />
        ),
      },
    ],
  },
];
