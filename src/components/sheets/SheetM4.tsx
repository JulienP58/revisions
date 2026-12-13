import React from 'react';
import { MathFormula } from '../MathText';
import { Cloze } from '../Cloze';
import {
  Callout,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from './SheetPrimitives';

export const SheetM4: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
    {/* 01 - Fondamentaux */}
    <SectionHeading
      id="m4-bases"
      num="01"
      title="Bascules, Dimensionnement & Moore vs Mealy"
      subtitle="Sans bascules, un circuit combinatoire n'a aucune mémoire du passé."
    />

    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4 space-y-2 text-xs sm:text-sm">
        <p className="font-bold text-slate-900 dark:text-white">Nombre minimal de bascules</p>
        <p>
          Chaque bascule stocke <strong>1 bit</strong> mis à jour au front d’horloge (<code className="font-mono">CLOCK</code>).
          Pour coder <MathFormula tex="N" /> états distincts, il faut <MathFormula tex="k" /> bascules telles que{' '}
          <Cloze active={cloze}><MathFormula tex="2^k \ge N" /></Cloze>.
        </p>
        <p className="font-mono text-xs text-slate-500">
          Ex : 4 états → 2 bascules · 5 à 8 états → 3 bascules · 9 à 16 états → 4 bascules.
        </p>
      </div>

      <div className="rounded-2xl border border-amber-500/30 bg-amber-50/40 dark:bg-amber-950/15 p-4 space-y-2 text-xs sm:text-sm">
        <p className="font-bold text-slate-900 dark:text-white">Automate de Moore vs Mealy</p>
        <p>• <strong>Moore (le plus fréquent en TD) :</strong> la sortie dépend <Cloze active={cloze}><strong>uniquement de l’état actuel</strong></Cloze> (notée <em>dans les bulles</em>, ex <MathFormula tex="S = q_1 q_0" />).</p>
        <p>• <strong>Mealy :</strong> la sortie dépend de l’état actuel <strong>ET des entrées</strong> (notée <em>sur les flèches</em>). Souvent 1 état de moins mais réagit immédiatement aux entrées.</p>
      </div>
    </div>

    <Callout type="method" title="Méthode universelle de synthèse en 5 étapes (à dérouler dans cet ordre à l’examen)">
      <ol className="list-decimal list-inside space-y-1">
        <li><strong>Diagramme d’états :</strong> dessiner les bulles (avec sorties si Moore) et toutes les flèches de transition.</li>
        <li><strong>Codage binaire :</strong> affecter un code sur <em>k</em> bits (<MathFormula tex="q_{k-1}\dots q_0" />) à chaque état et à chaque entrée.</li>
        <li><strong>Tables de transitions & sortie :</strong> pour chaque couple (état actuel, entrée), écrire l’état suivant <MathFormula tex="q'" /> et la sortie <MathFormula tex="S" />.</li>
        <li><strong>Excitation + Karnaugh :</strong> convertir <MathFormula tex="q \to q'" /> en entrées de bascules (<code className="font-mono">D</code>, <code className="font-mono">T</code> ou <code className="font-mono">J, K</code>), puis simplifier chaque entrée via Karnaugh (en exploitant les <code className="font-mono">X</code> !).</li>
        <li><strong>Dessin du circuit :</strong> portes combinatoires → entrées des bascules → <strong>boucle de retour</strong> des sorties <MathFormula tex="q" /> vers les portes, toutes synchronisées sur la même <code className="font-mono">CLOCK</code>.</li>
      </ol>
    </Callout>

    {/* 02 - Tables d'excitation */}
    <SectionHeading
      id="m4-bascules"
      num="02"
      title="Les 3 Bascules (D, T, JK) — Tables complètes & Astuce JK"
    />

    <SheetTable
      headers={['Transition q → q\'', 'Bascule D (D = q\')', 'Bascule T (T = q ⊕ q\')', 'Bascule JK (J, K)', 'Sens physique (JK)']}
      monoCols={[0, 1, 2, 3]}
      rows={[
        ['0 → 0', <Cloze key="d00" active={cloze}>0</Cloze>, <Cloze key="t00" active={cloze}>0</Cloze>, <Cloze key="jk00" active={cloze}>J = 0, K = X</Cloze>, 'Mémoire (00) ou Reset (01)'],
        ['0 → 1', <Cloze key="d01" active={cloze}>1</Cloze>, <Cloze key="t01" active={cloze}>1</Cloze>, <Cloze key="jk01" active={cloze}>J = 1, K = X</Cloze>, 'Set (10) ou Toggle (11)'],
        ['1 → 0', <Cloze key="d10" active={cloze}>0</Cloze>, <Cloze key="t10" active={cloze}>1</Cloze>, <Cloze key="jk10" active={cloze}>J = X, K = 1</Cloze>, 'Reset (01) ou Toggle (11)'],
        ['1 → 1', <Cloze key="d11" active={cloze}>1</Cloze>, <Cloze key="t11" active={cloze}>0</Cloze>, <Cloze key="jk11" active={cloze}>J = X, K = 0</Cloze>, 'Mémoire (00) ou Set (10)'],
      ]}
    />

    <Callout type="tip" title="Astuce mécanique infaillible pour JK (sans réfléchir) + Arbitrage D vs JK">
      <p>• Quand <MathFormula tex="q = 0" /> : tu copies <Cloze active={cloze}><strong>q' dans J</strong></Cloze> et tu mets <Cloze active={cloze}><strong>X dans K</strong></Cloze>.</p>
      <p>• Quand <MathFormula tex="q = 1" /> : tu mets <Cloze active={cloze}><strong>X dans J</strong></Cloze> et tu copies <Cloze active={cloze}><strong>q̄' (l’inverse de q') dans K</strong></Cloze>.</p>
      <p>• <strong>Pourquoi D ou JK ?</strong> La bascule <strong>D</strong> est 2× plus rapide à calculer (1 Karnaugh par bascule, aucun X), tandis que <strong>JK</strong> demande 2 Karnaugh par bascule mais produit souvent un circuit avec <strong>beaucoup moins de portes</strong> grâce à la moitié de cases en <code className="font-mono">X</code> !</p>
    </Callout>

    {/* 03 - Exemples complets */}
    <SectionHeading
      id="m4-exemples"
      num="03"
      title="Les 2 grands exemples complets du TD 4"
    />

    <div className="space-y-5">
      <WorkedExample
        tag="Exemple complet 1 · TD 4 Ex 4.1"
        title="Le Digicode ABD (Moore, 4 états, D vs JK)"
        prompt={
          <p>
            On conçoit un digicode à 4 touches (<code className="font-mono">A=00, B=01, C=10, D=11</code>) qui ouvre une porte (<MathFormula tex="S=1" />) uniquement lorsque la séquence <code className="font-mono font-bold">A → B → D</code> vient d’être saisie. Donner la table de transitions de l’automate de Moore à 4 états, l’équation de sortie <MathFormula tex="S" />, puis les équations d’entrée en bascules <strong>D</strong> et en bascules <strong>JK</strong>.
          </p>
        }
      >
        <p className="text-xs text-slate-600 dark:text-slate-400">
          <strong>Codage des 4 états :</strong> <MathFormula tex="E_0(00, S=0)" /> rien · <MathFormula tex="E_1(01, S=0)" /> reçu A · <MathFormula tex="E_2(10, S=0)" /> reçu AB · <MathFormula tex="E_3(11, S=1)" /> porte ouverte.
        </p>

        <SheetTable
          headers={['État actuel (q₁q₀)', 'Sortie S', 'Si A (00)', 'Si B (01)', 'Si C (10)', 'Si D (11)']}
          monoCols={[0, 1, 2, 3, 4, 5]}
          rows={[
            ['E₀ (00) — Rien', '0', 'E₁ (01)', 'E₀ (00)', 'E₀ (00)', 'E₀ (00)'],
            ['E₁ (01) — Reçu A', '0', 'E₁ (01)', 'E₂ (10)', 'E₀ (00)', 'E₀ (00)'],
            ['E₂ (10) — Reçu AB', '0', 'E₁ (01)', 'E₀ (00)', 'E₀ (00)', 'E₃ (11) ★'],
            ['E₃ (11) — ABD !', '1', 'E₁ (01)', 'E₀ (00)', 'E₀ (00)', 'E₀ (00)'],
          ]}
        />

        <p className="text-xs text-slate-500">
          <em>Attention piège classique :</em> depuis n’importe quel état, appuyer sur <strong>A</strong> ne renvoie PAS à E₀ mais à <strong>E₁</strong> (car A est le début d’un nouveau code !).
        </p>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 space-y-1">
            <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">Sortie & Équations Bascules D</p>
            <Cloze active={cloze} block>
              <MathFormula block tex="S = q_1 \cdot q_0" />
              <MathFormula block tex="D_1 = \overline{q_1}\,q_0\,\overline{e_1}\,e_0 + q_1\,\overline{q_0}\,e_1\,e_0" />
              <MathFormula block tex="D_0 = \overline{e_1}\,\overline{e_0} + q_1\,\overline{q_0}\,e_1\,e_0" />
            </Cloze>
          </div>
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 space-y-1">
            <p className="text-xs font-bold text-amber-600 dark:text-amber-400">Équations Bascules JK (plus simples grâce aux X !)</p>
            <Cloze active={cloze} block>
              <MathFormula block tex="J_1 = q_0\,\overline{e_1}\,e_0 \qquad ; \qquad K_1 = q_0 + \overline{e_1} + \overline{e_0}" />
              <MathFormula block tex="J_0 = \overline{e_1}\,\overline{e_0} + q_1\,e_1\,e_0 \qquad ; \qquad K_0 = e_1 + e_0" />
            </Cloze>
          </div>
        </div>
      </WorkedExample>

      <WorkedExample
        tag="Exemple complet 2 · TD 4 Ex 4.2"
        title="Compteur de Johnson 3 bits (Bascules D et T)"
        prompt={
          <p>
            Synthétiser un circuit séquentiel autonome (sans entrée) dont les 3 sorties <MathFormula tex="(x, y, z)" /> parcourent en boucle les 6 états :{' '}
            <code className="font-mono font-bold">000 → 100 → 110 → 111 → 011 → 001 → 000</code>. Déterminer les équations des bascules en version <strong>D</strong> puis en version <strong>T</strong>.
          </p>
        }
      >
        <p className="text-xs text-slate-500">
          Les états <code className="font-mono">010</code> et <code className="font-mono">101</code> ne sont jamais atteints ⇒ ils deviennent des <code className="font-mono">X</code> dans Karnaugh.
        </p>
        <SheetTable
          headers={['Actuel (x y z)', 'Suivant (x\' y\' z\')', 'Bascules D (D_x D_y D_z)', 'Bascules T (q ⊕ q\')']}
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
          <MathFormula block tex="\text{Bascules D : } D_x = \overline{z}, \quad D_y = x, \quad D_z = y \qquad | \qquad \text{Bascules T : } T_x = \overline{x \oplus z}, \quad T_y = y \oplus x, \quad T_z = z \oplus y" />
        </Cloze>
        <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          → En bascules D, un simple registre à décalage avec UNE seule porte NOT rebouclée suffit !
        </p>
      </WorkedExample>
    </div>

    {/* 04 - Mini-Exo */}
    <SectionHeading id="m4-exos" num="04" title="Mini-Exo d’entraînement" />

    <MiniExercise
      title="Compteur binaire modulo 4 (00 → 01 → 10 → 11 → 00) en bascules JK"
      prompt={
        <p>
          Déterminer les équations <MathFormula tex="(J_1, K_1)" /> et <MathFormula tex="(J_0, K_0)" /> d’un compteur synchrone 2 bits qui incrémente de 1 à chaque top <code className="font-mono">CLOCK</code> (sans entrée).
        </p>
      }
      solution={
        <>
          <p>• Table <MathFormula tex="q_1 q_0 \to q_1' q_0'" /> : <code className="font-mono">00→01</code>, <code className="font-mono">01→10</code>, <code className="font-mono">10→11</code>, <code className="font-mono">11→00</code>.</p>
          <p>• Bit de poids faible <MathFormula tex="q_0" /> : il s’inverse à chaque coup d’horloge (0→1, 1→0, 0→1, 1→0) ⇒ <MathFormula tex="\mathbf{J_0 = 1, \; K_0 = 1}" /> (toujours en mode Toggle !).</p>
          <p>• Bit de poids fort <MathFormula tex="q_1" /> : 0→0 (0,X), 0→1 (1,X), 1→1 (X,0), 1→0 (X,1) ⇒ <MathFormula tex="\mathbf{J_1 = q_0, \; K_1 = q_0}" /> (il bascule uniquement quand <MathFormula tex="q_0 = 1" /> !).</p>
        </>
      }
    />
  </div>
);
