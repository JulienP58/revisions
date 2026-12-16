import React from 'react';
import {
  Callout,
  ChapterTldr,
  CodeBlock,
  CourseBlock,
  FormulaCard,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { Cloze } from '../../Cloze';
import { MathFormula } from '../../MathText';
import { AvlDrotdSvg, AvlFibonacciSvg, AvlSimpleRotationsSvg } from '../Asd3SheetVisuals';

export const Asd3Sheet3: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    <ChapterTldr
      subject="asd3"
      what="Un ABR auto-équilibré où chaque nœud garde une différence de hauteurs bal = h(D) − h(G) dans {−1, 0, +1}, corrigée en O(1) par 4 rotations (ROTG, ROTD, DROTG, DROTD)."
      why="Empêcher un ABR de dégénérer en peigne O(n) et garantir recherche, insertion et suppression en O(log n) au pire cas."
      example="Insérer 10, 20, 30 crée un déséquilibre (+2, +1) à droite : une simple ROTG(10) fait monter 20 à la racine (10 à gauche, 30 à droite) en 2 réaffectations de pointeurs."
    />

    {/* 01 - Définition, Tableau décisionnel & Schémas des 4 rotations */}
    <SectionHeading
      id="a3-rotations"
      num="01"
      title="Arbres AVL : facteur d’équilibre et schémas des 4 rotations"
      subtitle="Feuille 4 et Feuille 10, exercices 5 et 7 — Convention bal(X) = h(D) − h(G), feuille de hauteur 0 et VIDE de hauteur −1."
    />

    <CourseBlock title="Pourquoi équilibrer un ABR et comment détecter la bonne rotation ?">
      <p>
        Un ABR classique peut dégénérer en peigne (hauteur <code>n − 1</code>) si les clés arrivent triées, faisant
        chuter la recherche de <MathFormula tex="O(\log n)" /> à <MathFormula tex="O(n)" />. Un{' '}
        <strong>arbre AVL</strong> impose en chaque nœud <code>X</code> un <strong>facteur d’équilibre</strong>{' '}
        (balance) défini dans le cours par :{' '}
        <code>bal(X) = hauteur(X.droit) − hauteur(X.gauche) ∈ {'{-1, 0, +1}'}</code> (toujours avec{' '}
        <code>hauteur(VIDE) = −1</code> et <code>hauteur(feuille) = 0</code>).
      </p>
      <p>
        Dès qu’une insertion ou une suppression fait passer <code>bal(A)</code> à <code>+2</code> (trop lourd à droite)
        ou <code>−2</code> (trop lourd à gauche), on choisit la rotation en regardant la balance du{' '}
        <strong>fils critique</strong> (le plus haut) :
      </p>
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Mêmes signes</strong> (ou balance du fils égale à <code>0</code> lors d’une suppression) ⇒{' '}
          <strong>rotation simple</strong> (<code>ROTG</code> ou <code>ROTD</code>).
        </li>
        <li>
          <strong>Signes opposés</strong> (forme en coude) ⇒ <strong>double rotation</strong> (<code>DROTG</code> ou{' '}
          <code>DROTD</code>), qui redresse d’abord le fils puis fait tourner la racine.
        </li>
      </ul>
    </CourseBlock>

    <Callout type="method" title="Tableau infaillible des 4 rotations AVL (avec bal = h(D) − h(G))">
      <SheetTable
        headers={['Déséquilibre à la racine A', 'Balance du fils critique', 'Rotation à effectuer', 'Mémo visuel']}
        monoCols={[0, 1, 2]}
        rows={[
          [
            'bal(A) = +2 (penche à droite)',
            'bal(A.droit) ∈ {0, +1}',
            <Cloze key="r1" active={cloze}>ROTG(A)</Cloze>,
            'Ligne droite vers la droite → on bascule à gauche (B monte).',
          ],
          [
            'bal(A) = +2 (penche à droite)',
            'bal(A.droit) = −1',
            <Cloze key="r2" active={cloze}>DROTG(A) = ROTD(A.droit) puis ROTG(A)</Cloze>,
            'Coude droite-gauche → le petit-fils C = B.gauche monte à la racine.',
          ],
          [
            'bal(A) = −2 (penche à gauche)',
            'bal(A.gauche) ∈ {0, −1}',
            <Cloze key="r3" active={cloze}>ROTD(A)</Cloze>,
            'Ligne droite vers la gauche → on bascule à droite (B monte).',
          ],
          [
            'bal(A) = −2 (penche à gauche)',
            'bal(A.gauche) = +1',
            <Cloze key="r4" active={cloze}>DROTD(A) = ROTG(A.gauche) puis ROTD(A)</Cloze>,
            'Coude gauche-droite → le petit-fils C = B.droit monte à la racine.',
          ],
        ]}
      />
    </Callout>

    {/* SVGs 1 & 2: ROTG + ROTD */}
    <AvlSimpleRotationsSvg />

    {/* SVG 3: DROTG(A) */}
    <div className="rounded-2xl border border-blue-200/80 dark:border-zinc-800 bg-blue-50/40 dark:bg-zinc-950/50 p-4 space-y-2 overflow-x-auto">
      <p className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
        Schéma 3 — Double Rotation Gauche DROTG(A) = ROTD(B) puis ROTG(A) (+2 / −1)
      </p>
      <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
        Ordre symétrique strictement préservé : T1 &lt; A &lt; T2 &lt; C &lt; T3 &lt; B &lt; T4. C (= B.gauche) devient racine !
      </p>
      <svg viewBox="0 0 640 190" className="w-full max-w-2xl mx-auto">
        <text x="125" y="16" textAnchor="middle" className="fill-zinc-500 text-[11px] font-bold">
          Avant DROTG(A) : bal(A)=+2, bal(B)=−1
        </text>
        <g stroke="currentColor" strokeWidth="1.6" className="text-zinc-400">
          <line x1="95" y1="42" x2="55" y2="82" />
          <line x1="95" y1="42" x2="175" y2="82" />
          <line x1="175" y1="82" x2="135" y2="122" />
          <line x1="175" y1="82" x2="215" y2="122" />
          <line x1="135" y1="122" x2="112" y2="162" />
          <line x1="135" y1="122" x2="158" y2="162" />
        </g>
        {[
          [95, 42, 'A', 'fill-rose-600'],
          [175, 82, 'B', 'fill-blue-600'],
          [135, 122, 'C', 'fill-emerald-600'],
        ].map(([x, y, t, fill]) => (
          <g key={t as string}>
            <circle cx={x as number} cy={y as number} r="14" className={fill as string} />
            <text x={x as number} y={(y as number) + 4} textAnchor="middle" className="fill-white font-mono text-xs font-bold">
              {t as string}
            </text>
          </g>
        ))}
        {[
          [55, 88, 'T1'],
          [112, 168, 'T2'],
          [158, 168, 'T3'],
          [215, 128, 'T4'],
        ].map(([x, y, t]) => (
          <text key={t as string} x={x as number} y={y as number} textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 font-mono text-xs font-bold">
            {t as string}
          </text>
        ))}

        {/* Arrow */}
        <path d="M 265 95 L 345 95" stroke="#2563eb" strokeWidth="2.5" />
        <polygon points="345,89 358,95 345,101" fill="#2563eb" />
        <text x="310" y="84" textAnchor="middle" className="fill-blue-600 dark:fill-blue-400 font-mono text-[11px] font-bold">
          DROTG(A)
        </text>
        <text x="310" y="112" textAnchor="middle" className="fill-zinc-400 font-mono text-[10px]">
          O(1)
        </text>

        {/* After */}
        <text x="500" y="16" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold">
          Après : C racine (A à gauche, B à droite)
        </text>
        <g stroke="currentColor" strokeWidth="1.6" className="text-zinc-400">
          <line x1="500" y1="46" x2="435" y2="96" />
          <line x1="500" y1="46" x2="565" y2="96" />
          <line x1="435" y1="96" x2="405" y2="146" />
          <line x1="435" y1="96" x2="465" y2="146" />
          <line x1="565" y1="96" x2="535" y2="146" />
          <line x1="565" y1="96" x2="595" y2="146" />
        </g>
        {[
          [500, 46, 'C', 'fill-emerald-600'],
          [435, 96, 'A', 'fill-rose-600'],
          [565, 96, 'B', 'fill-blue-600'],
        ].map(([x, y, t, fill]) => (
          <g key={t as string}>
            <circle cx={x as number} cy={y as number} r="14" className={fill as string} />
            <text x={x as number} y={(y as number) + 4} textAnchor="middle" className="fill-white font-mono text-xs font-bold">
              {t as string}
            </text>
          </g>
        ))}
        {[
          [405, 156, 'T1'],
          [465, 156, 'T2'],
          [535, 156, 'T3'],
          [595, 156, 'T4'],
        ].map(([x, y, t]) => (
          <text key={t as string} x={x as number} y={y as number} textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 font-mono text-xs font-bold">
            {t as string}
          </text>
        ))}
      </svg>
    </div>

    {/* SVG 4: DROTD(A) */}
    <AvlDrotdSvg />

    {/* 02 - Code complet en O(1) des 4 rotations + Equilibrer + Inserer/Supprimer/EstAVL */}
    <SectionHeading
      id="a3-code4"
      num="02"
      title="Code complet en O(1) des 4 rotations, Equilibrer, Insertion, Suppression & EstAVL"
      subtitle="Feuilles 4 et 10 — Toutes les fonctions à savoir écrire proprement sans jamais recalculer Hauteur() en O(n)."
    />

    <CourseBlock title="Règle d’or du code AVL : mettre à jour les hauteurs de BAS en HAUT !">
      <p>
        Chaque nœud stocke son champ <code>X.hauteur</code> (et éventuellement <code>X.bal</code>). On définit deux
        helpers en <strong>O(1)</strong> : <code>H(X)</code> qui renvoie <code>−1</code> si <code>X = VIDE</code> sinon{' '}
        <code>X.hauteur</code>, et <code>Maj(X)</code> qui met à jour <code>X.hauteur</code> puis <code>X.bal</code> en
        deux lignes. Après toute réaffectation de pointeurs, on appelle <strong>toujours <code>Maj</code> sur les
        nouveaux fils AVANT la nouvelle racine</strong> !
      </p>
    </CourseBlock>

    <CodeBlock
      label="Helpers O(1) — Indispensables avant les 4 rotations"
      langColor="text-cyan-200"
      code={`Fonction H(X) -> entier
  Si X = VIDE alors retourner -1 sinon retourner X.hauteur

Procédure Maj(X)
  X.hauteur ← 1 + max(H(X.gauche), H(X.droit))
  X.bal     ← H(X.droit) - H(X.gauche)`}
    />

    <div className="grid gap-3 md:grid-cols-2">
      <CodeBlock
        label="1. ROTG(A) — Rotation Gauche simple en O(1)"
        langColor="text-blue-200"
        code={`Fonction ROTG(A) -> Noeud
  B ← A.droit
  // 1. Pointeurs (T2 = B.gauche passe sous A)
  A.droit  ← B.gauche
  B.gauche ← A
  // 2. Hauteurs & balances (A D'ABORD, puis B !)
  Maj(A)
  Maj(B)
  retourner B`}
      />
      <CodeBlock
        label="2. ROTD(A) — Rotation Droite simple en O(1)"
        langColor="text-emerald-200"
        code={`Fonction ROTD(A) -> Noeud
  B ← A.gauche
  // 1. Pointeurs (T2 = B.droit passe sous A)
  A.gauche ← B.droit
  B.droit  ← A
  // 2. Hauteurs & balances (A D'ABORD, puis B !)
  Maj(A)
  Maj(B)
  retourner B`}
      />
      <CodeBlock
        label="3. DROTG(A) — Double Rotation Gauche en O(1)"
        langColor="text-sky-200"
        code={`// Version directe (4 pointeurs) — Feuille 10 Ex 7
Fonction DROTG(A) -> Noeud
  B ← A.droit
  C ← B.gauche
  A.droit  ← C.gauche
  B.gauche ← C.droit
  C.gauche ← A
  C.droit  ← B
  Maj(A) ; Maj(B) ; Maj(C)   // A et B AVANT C !
  retourner C

// Version composée (strictement équivalente en O(1)) :
// A.droit ← ROTD(A.droit) ; retourner ROTG(A)`}
      />
      <CodeBlock
        label="4. DROTD(A) — Double Rotation Droite en O(1)"
        langColor="text-indigo-200"
        code={`// Version directe (4 pointeurs) — Symétrique exact
Fonction DROTD(A) -> Noeud
  B ← A.gauche
  C ← B.droit
  A.gauche ← C.droit
  B.droit  ← C.gauche
  C.droit  ← A
  C.gauche ← B
  Maj(A) ; Maj(B) ; Maj(C)   // A et B AVANT C !
  retourner C

// Version composée (strictement équivalente en O(1)) :
// A.gauche ← ROTG(A.gauche) ; retourner ROTD(A)`}
      />
    </div>

    <WorkedExample
      tag="Algorithme complet AVL · O(log n) & Θ(n)"
      title="Equilibrer(A), InsererAVL(A, x), SupprimerAVL(A, x) et EstAVL(A) en 1 passe"
      prompt={
        <p>
          Assembler les 4 rotations dans une procédure unique <code>Equilibrer(A)</code> réutilisée à la remontée de
          l’insertion et de la suppression, puis écrire le test <code>EstAVL(A)</code> en un unique parcours linéaire{' '}
          <MathFormula tex="\Theta(n)" />.
        </p>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <CodeBlock
          label="Equilibrer(A) + InsererAVL & SupprimerAVL — O(log n)"
          langColor="text-emerald-200"
          code={`Fonction Equilibrer(A) -> Noeud
  Maj(A)
  Si A.bal = +2 alors
    Si A.droit.bal >= 0 alors retourner ROTG(A)
    Sinon                     retourner DROTG(A)
  Si A.bal = -2 alors
    Si A.gauche.bal <= 0 alors retourner ROTD(A)
    Sinon                      retourner DROTD(A)
  retourner A

Fonction InsererAVL(A, x) -> Noeud
  Si A = VIDE alors retourner NouveauNoeud(x, h=0, bal=0)
  Si x <= A.val alors A.gauche ← InsererAVL(A.gauche, x)
  Sinon               A.droit  ← InsererAVL(A.droit,  x)
  retourner Equilibrer(A)   // Rééquilibre en remontant !

Fonction SupprimerAVL(A, x) -> Noeud
  Si A = VIDE alors retourner VIDE
  Si x < A.val alors       A.gauche ← SupprimerAVL(A.gauche, x)
  Sinon si x > A.val alors A.droit  ← SupprimerAVL(A.droit,  x)
  Sinon
    Si A.gauche = VIDE alors retourner A.droit
    Si A.droit  = VIDE alors retourner A.gauche
    m ← MaxABR(A.gauche)
    A.val ← m
    A.gauche ← SupprimerAVL(A.gauche, m)
  retourner Equilibrer(A)   // Peut déclencher O(log n) rotations !`}
        />
        <CodeBlock
          label="EstAVL(A) en 1 passe Θ(n) — ABR global + |bal| ≤ 1"
          langColor="text-amber-200"
          code={`// Retourne (estAVL, hauteur) en propageant ]minA, maxA]
Fonction EstAVL_Rec(A, minA, maxA) -> (booléen, entier)
  Si A = VIDE alors
    retourner (Vrai, -1)
  Si A.val <= minA OU A.val > maxA alors
    retourner (Faux, -1)          // Viole l'ordre ABR global !
  (okG, hG) ← EstAVL_Rec(A.gauche, minA, A.val)
  (okD, hD) ← EstAVL_Rec(A.droit,  A.val, maxA)
  h ← 1 + max(hG, hD)
  ok ← okG ET okD ET (|hD - hG| <= 1)
  retourner (ok, h)

Fonction EstAVL(A) -> booléen
  (ok, _) ← EstAVL_Rec(A, -∞, +∞)
  retourner ok`}
        />
      </div>
      <p className="text-xs sm:text-sm">
        <strong>Exemple pas à pas d’insertions :</strong> insérons <code>10</code>, <code>20</code>, <code>30</code>,
        puis <code>15</code>, <code>18</code> :
      </p>
      <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm">
        <li>
          <code>+10, +20, +30</code> : chaîne à droite <code>10[+2] → 20[+1] → 30[0]</code> ⇒ mêmes signes{' '}
          <code>(+2, +1)</code> ⇒ <strong><code>ROTG(10)</code></strong> donne <code>20[0](10[0], 30[0])</code>.
        </li>
        <li>
          <code>+15</code> (fils droit de 10) : <code>20[-1](10[+1](_, 15[0]), 30[0])</code> ⇒ toujours AVL !
        </li>
        <li>
          <code>+18</code> (fils droit de 15) : <code>10</code> passe à <code>bal = +2</code> et son fils droit{' '}
          <code>15</code> a <code>bal = +1</code> ⇒ <strong><code>ROTG(10)</code></strong> donne{' '}
          <code>15[0](10[0], 18[0])</code>, et la hauteur du SAG de <code>20</code> redevient 1 ⇒ <strong>stop !</strong>
        </li>
      </ol>
    </WorkedExample>

    {/* 03 - Preuve de hauteur h < 2 log2 n & Construction O(n) */}
    <SectionHeading
      id="a3-preuves"
      num="03"
      title="Preuve de hauteur h < 2 log₂ n, arbres de Fibonacci et construction en Θ(n)"
      subtitle="Feuille 4, exercices 2, 3, 4 et 5 — Les grands résultats théoriques à savoir démontrer en examen."
    />

    <CourseBlock title="Démonstration de la hauteur logarithmique par les arbres de Fibonacci">
      <p>
        Pour prouver que la hauteur <code>h</code> d’un AVL à <code>n</code> sommets est toujours en{' '}
        <MathFormula tex="O(\log n)" />, on cherche le <strong>nombre minimal de sommets <code>S(h)</code></strong> d’un
        AVL de hauteur <code>h</code> :
      </p>
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Cas de base :</strong> <code>S(0) = 1</code> (une feuille), <code>S(1) = 2</code> (racine + 1 enfant).
        </li>
        <li>
          <strong>Récurrence (<code>h ≥ 2</code>) :</strong> pour minimiser les sommets à hauteur <code>h</code>, la
          racine (<code>1</code>) doit avoir un sous-arbre minimal de hauteur <code>h − 1</code> et l’autre de hauteur{' '}
          <code>h − 2</code> (le minimum autorisé par <code>|bal| ≤ 1</code>) ⇒{' '}
          <MathFormula tex="S(h) = S(h - 1) + S(h - 2) + 1" />.
        </li>
        <li>
          <strong>Minoration exponentielle :</strong> comme <code>S</code> est strictement croissante,{' '}
          <code>S(h − 1) &gt; S(h − 2)</code> ⇒ <code>S(h) &gt; 2 · S(h − 2)</code>. En itérant de 2 en 2,{' '}
          <MathFormula tex="n \ge S(h) > 2^{h/2} \implies \log_2 n > \frac{h}{2} \implies h < 2 \log_2 n" /> !
        </li>
      </ul>
    </CourseBlock>

    <AvlFibonacciSvg />

    <div className="grid gap-3 md:grid-cols-2">
      <FormulaCard
        title="Nombre minimal de sommets S(h) (Feuille 4, exercice 5)"
        tex="S(0)=1,\; S(1)=2,\; S(h) = S(h-1) + S(h-2) + 1"
        cloze={cloze}
        accent="text-blue-700 dark:text-blue-400"
        note="Premières valeurs : S(2) = 4, S(3) = 7, S(4) = 12, S(5) = 20… soit exactement F(h + 3) − 1 !"
      />
      <FormulaCard
        title="Borne logarithmique sur la hauteur"
        tex="S(h) > 2 S(h-2) > 2^{h/2} \;\implies\; h < 2\log_2 n"
        cloze={cloze}
        accent="text-emerald-700 dark:text-emerald-400"
        note="Avec le nombre d’or φ = (1 + √5)/2, la borne serrée vaut h < 1,44 log₂(n + 2) − 0,328."
      />
    </div>

    <Callout type="trap" title="Trois pièges classiques sur les arbres AVL en examen">
      <ul className="list-disc pl-4 space-y-1.5">
        <li>
          <strong>Tester si un arbre est AVL (Feuille 4 Ex. 2) :</strong> vérifier <code>|hD − hG| ≤ 1</code> seul est{' '}
          <strong>faux</strong> ! Il faut vérifier à la fois l’<strong>ordre ABR global</strong> ET l’équilibre en un
          seul parcours <strong>Θ(n)</strong>.
        </li>
        <li>
          <strong>L’erreur de <code>ROTGbruteforce</code> (Feuille 4 Ex. 3) :</strong> recalculer les hauteurs en appelant{' '}
          <code>Hauteur()</code> dans une rotation coûte <strong>O(n)</strong> au lieu de <strong>O(1)</strong> et dégrade
          toute l’insertion AVL de <MathFormula tex="O(\log n)" /> à <strong>O(n)</strong>.
        </li>
        <li>
          <strong>Insertion vs Suppression (Feuille 10 Ex. 5) :</strong> une insertion provoque au plus{' '}
          <strong>1 rotation</strong> (la hauteur initiale est rétablie), alors qu’une suppression peut déclencher jusqu’à{' '}
          <strong>O(log n) rotations</strong> en remontant jusqu’à la racine (sans oublier les cas{' '}
          <code>+2/0 → ROTG</code> et <code>−2/0 → ROTD</code> !).
        </li>
      </ul>
    </Callout>

    <MiniExercise
      title="Construire un arbre AVL en Θ(n) depuis un tableau trié (Feuille 4, exercice 4)"
      prompt={
        <p>
          Écrire l’algorithme construisant un AVL depuis un tableau trié <code>S[1..n]</code> sans aucune rotation, puis
          justifier sa validité et sa complexité <MathFormula tex="\Theta(n)" />.
        </p>
      }
      solution={
        <div className="space-y-2">
          <CodeBlock
            langColor="text-emerald-200"
            code={`Fonction ConstruireAVL(S, g, d) -> Noeud
  Si g > d alors retourner VIDE
  m ← (g + d) div 2
  G ← ConstruireAVL(S, g, m - 1)
  D ← ConstruireAVL(S, m + 1, d)
  A ← NouveauNoeud(S[m], G, D)
  Maj(A)
  retourner A
// Appel initial : ConstruireAVL(S, 1, n)`}
          />
          <p>
            Chaque case crée exactement 1 nœud en <code>O(1)</code> ⇒ complexité optimale <strong>Θ(n)</strong> (contre{' '}
            <code>Θ(n log n)</code> par insertions successives). Comme les deux moitiés ont des tailles différant d’au
            plus 1, leurs hauteurs diffèrent d’au plus 1 ⇒ arbre AVL garanti !
          </p>
        </div>
      }
    />

    <Callout type="exam" title="Checklist réflexe d’examen — Chapitre 3 (Arbres AVL)">
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>4 rotations (<code>bal = h(D) − h(G)</code>) :</strong> mêmes signes = simple (<code>+2/+1 ou 0 → ROTG</code>,{' '}
          <code>−2/−1 ou 0 → ROTD</code>) ; signes opposés = double (<code>+2/−1 → DROTG</code>,{' '}
          <code>−2/+1 → DROTD</code>).
        </li>
        <li>
          <strong>Ordre de mise à jour des hauteurs :</strong> toujours mettre à jour les <strong>nouveaux fils AVANT la
          nouvelle racine</strong> (<code>A</code> puis <code>B</code> pour simple ; <code>A</code> et <code>B</code> puis{' '}
          <code>C</code> pour double), le tout en <strong>O(1)</strong>.
        </li>
        <li>
          <strong>Preuve <code>h &lt; 2 log₂ n</code> :</strong> <code>S(h) = S(h−1) + S(h−2) + 1 &gt; 2·S(h−2) &gt; 2^(h/2)</code>.
        </li>
      </ul>
    </Callout>
  </div>
);
