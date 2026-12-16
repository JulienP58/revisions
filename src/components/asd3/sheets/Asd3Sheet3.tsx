import React from 'react';
import {
  Callout,
  CodeBlock,
  CourseBlock,
  FormulaCard,
  KeyPointsList,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { Cloze } from '../../Cloze';
import { MathFormula } from '../../MathText';

export const Asd3Sheet3: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 01 - Définition & Tableau des 4 rotations */}
    <SectionHeading
      id="a3-rotations"
      num="01"
      title="Arbres AVL : facteur d’équilibre et tableau des quatre rotations"
      subtitle="Feuille 4 et Feuille 10, exercices 5 et 7 — Convention bal(X) = h(D) − h(G), feuille de hauteur 0 et arbre vide de hauteur −1"
    />

    <CourseBlock title="Pourquoi équilibrer un ABR et comment détecter un déséquilibre ?">
      <p>
        Nous avons vu qu’un arbre binaire de recherche ordinaire peut dégénérer en une simple liste chaînée lorsque les
        clés sont insérées dans un ordre défavorable, faisant chuter la complexité des recherches de{' '}
        <MathFormula tex="O(\log n)" /> à <MathFormula tex="O(n)" />. Les <strong>arbres AVL</strong> (du nom de leurs
        inventeurs Adelson-Velsky et Landis) empêchent cette dégénérescence en maintenant automatiquement une contrainte
        locale d’équilibre sur chaque nœud après toute insertion ou suppression.
      </p>
      <p>
        Dans le cours d’ASD 3, on définit le <strong>facteur d’équilibre</strong> (ou balance) d’un nœud <code>X</code>{' '}
        par la formule <code>bal(X) = hauteur(X.droit) − hauteur(X.gauche)</code>, toujours avec la convention{' '}
        <code>hauteur(VIDE) = −1</code> et <code>hauteur(feuille) = 0</code>. Un ABR est un <strong>arbre AVL</strong>{' '}
        si et seulement si la balance de chacun de ses nœuds appartient à l’ensemble <code>{'{-1, 0, +1}'}</code>.
      </p>
      <p>
        Lorsqu’une insertion ou une suppression fait basculer la balance d’un nœud <code>A</code> à <code>+2</code>{' '}
        (l’arbre penche trop à droite) ou à <code>−2</code> (l’arbre penche trop à gauche), on rétablit l’équilibre à
        l’aide d’une <strong>rotation</strong> qui réorganise localement les pointeurs en temps constant{' '}
        <strong>O(1)</strong> sans jamais casser l’ordre croissant de l’ABR. Pour choisir la bonne rotation parmi les
        quatre possibles, il suffit d’observer le signe de la balance du <strong>fils critique</strong> (le fils le plus
        haut) : si les deux balances sont de <strong>même signe</strong> (ou si celle du fils vaut <code>0</code> lors
        d’une suppression), une <strong>rotation simple</strong> suffit ; si elles sont de{' '}
        <strong>signes opposés</strong>, le déséquilibre forme un coude et exige une <strong>double rotation</strong>.
      </p>
    </CourseBlock>

    <Callout type="method" title="Mémo infaillible des quatre rotations AVL (avec bal = h(D) − h(G))">
      <SheetTable
        headers={['Déséquilibre à la racine A', 'Balance du fils critique', 'Rotation à effectuer', 'Interprétation']}
        monoCols={[0, 1, 2]}
        rows={[
          [
            'bal(A) = +2 (penche à droite)',
            'bal(A.droit) ∈ {0, +1}',
            <Cloze key="r1" active={cloze}>ROTG(A)</Cloze>,
            'Les signes concordent (ou le fils vaut 0 en suppression) : une rotation simple à gauche suffit.',
          ],
          [
            'bal(A) = +2 (penche à droite)',
            'bal(A.droit) = −1',
            <Cloze key="r2" active={cloze}>DROTG(A) = ROTD(A.droit) puis ROTG(A)</Cloze>,
            'Les signes sont opposés (coude droite-gauche) : il faut effectuer une double rotation gauche.',
          ],
          [
            'bal(A) = −2 (penche à gauche)',
            'bal(A.gauche) ∈ {0, −1}',
            <Cloze key="r3" active={cloze}>ROTD(A)</Cloze>,
            'Les signes concordent (ou le fils vaut 0 en suppression) : une rotation simple à droite suffit.',
          ],
          [
            'bal(A) = −2 (penche à gauche)',
            'bal(A.gauche) = +1',
            <Cloze key="r4" active={cloze}>DROTD(A) = ROTG(A.gauche) puis ROTD(A)</Cloze>,
            'Les signes sont opposés (coude gauche-droite) : il faut effectuer une double rotation droite.',
          ],
        ]}
      />
    </Callout>

    <CourseBlock title="Anatomie de la double rotation gauche DROTG(A) en temps constant O(1)">
      <p>
        Lorsque <code>bal(A) = +2</code> et que son fils droit <code>B</code> vérifie <code>bal(B) = −1</code>, le
        sous-arbre gauche <code>C</code> de <code>B</code> est nécessairement non vide et plus profond que{' '}
        <code>T4</code>. Avant la rotation, l’ordre symétrique de l’ABR range les clés et les quatre sous-arbres dans la
        séquence <code>T1, A, T2, C, T3, B, T4</code>.
      </p>
      <p>
        La double rotation gauche <code>DROTG(A)</code> promeut directement <code>C</code> à la racine, place{' '}
        <code>A</code> comme fils gauche de <code>C</code> (en lui rattachant <code>T1</code> et <code>T2</code>) et{' '}
        <code>B</code> comme fils droit de <code>C</code> (en lui rattachant <code>T3</code> et <code>T4</code>). On
        constate immédiatement que l’ordre symétrique <code>T1, A, T2, C, T3, B, T4</code> est intégralement préservé.
        Comme les quatre sous-arbres <code>T1, T2, T3, T4</code> ne sont pas modifiés, leurs hauteurs restent valides :
        il suffit donc de mettre à jour d’abord les hauteurs des nouveaux enfants <code>A</code> et <code>B</code>, puis
        la hauteur de la nouvelle racine <code>C</code>, et d’en déduire les trois balances.
      </p>
    </CourseBlock>

    {/* SVG Diagram of DROTG(A) */}
    <div className="rounded-2xl border border-blue-200/80 dark:border-zinc-800 bg-blue-50/40 dark:bg-zinc-950/50 p-4 space-y-2">
      <p className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
        Schéma de la Double Rotation Gauche DROTG(A) en O(1) (Feuille 10, exercice 7)
      </p>
      <svg viewBox="0 0 640 190" className="w-full max-w-2xl mx-auto">
        {/* Before: A -> (T1, B -> (C -> (T2, T3), T4)) */}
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
        <path d="M 265 95 L 345 95" stroke="#2563eb" strokeWidth="2.5" markerEnd="none" />
        <polygon points="345,89 358,95 345,101" fill="#2563eb" />
        <text x="310" y="84" textAnchor="middle" className="fill-blue-600 dark:fill-blue-400 font-mono text-[11px] font-bold">
          DROTG(A)
        </text>
        <text x="310" y="112" textAnchor="middle" className="fill-zinc-400 font-mono text-[10px]">
          O(1)
        </text>

        {/* After: C -> (A -> (T1, T2), B -> (T3, T4)) */}
        <text x="500" y="16" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold">
          Après : C racine, hauteurs A &amp; B puis C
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

    <WorkedExample
      tag="Feuille 10 · Exercice 7"
      title="Implémentation exacte de DROTG(A) en O(1) avec les champs hauteur et bal"
      prompt={
        <p>
          Écrire la fonction <code>DROTG(A)</code> effectuant la double rotation gauche, qui met à jour les hauteurs
          puis déduit les nouvelles balances <em>à partir des hauteurs stockées</em>, le tout en temps strictement
          constant <MathFormula tex="O(1)" />.
        </p>
      }
    >
      <CodeBlock
        label="DROTG(A) — Temps strictement O(1)"
        langColor="text-sky-200"
        code={`Fonction H(X) -> entier
  Si X = VIDE alors retourner -1 sinon retourner X.hauteur

Fonction DROTG(A) -> Noeud
  B ← A.droit
  C ← B.gauche
  // 1. Rotation (4 réaffectations de pointeurs)
  A.droit  ← C.gauche
  B.gauche ← C.droit
  C.gauche ← A
  C.droit  ← B
  // 2. Mise à jour des hauteurs (A et B D'ABORD, puis C !)
  A.hauteur ← 1 + max(H(A.gauche), H(A.droit))
  B.hauteur ← 1 + max(H(B.gauche), H(B.droit))
  C.hauteur ← 1 + max(A.hauteur,   B.hauteur)
  // 3. Mise à jour des balances à partir des hauteurs
  A.bal ← H(A.droit) - H(A.gauche)
  B.bal ← H(B.droit) - H(B.gauche)
  C.bal ← B.hauteur  - A.hauteur
  retourner C`}
      />
      <p>
        L’algorithme ne comporte ni boucle ni appel récursif : il exécute un nombre fixe d’accès aux pointeurs et
        d’opérations arithmétiques élémentaires. Sa complexité est donc rigoureusement en <strong>O(1)</strong>. Veillez
        bien à toujours recalculer <code>A.hauteur</code> et <code>B.hauteur</code> <em>avant</em>{' '}
        <code>C.hauteur</code>, car la nouvelle hauteur de <code>C</code> dépend directement de celles de ses nouveaux
        enfants <code>A</code> et <code>B</code>.
      </p>
    </WorkedExample>

    {/* 02 - Complexités & Construction O(n) & Preuve h < 2 log2 n */}
    <SectionHeading
      id="a3-preuves"
      num="02"
      title="Preuve de hauteur h < 2 log₂ n, test AVL et construction en Θ(n)"
      subtitle="Feuille 4, exercices 2, 3, 4 et 5 — Les grands résultats théoriques à savoir démontrer en examen"
    />

    <CourseBlock title="Démonstration de la hauteur logarithmique par les arbres de Fibonacci">
      <p>
        Pour prouver que la hauteur <code>h</code> d’un arbre AVL à <code>n</code> sommets reste toujours logarithmique,
        on renverse la question (Feuille 4, exercice 5) : au lieu de chercher la hauteur maximale pour un nombre donné
        de nœuds, on cherche le <strong>nombre minimal de sommets <code>S(h)</code></strong> nécessaire pour construire
        un AVL de hauteur <code>h</code> (on parle d’<em>arbre de Fibonacci</em>).
      </p>
      <p>
        Un AVL de hauteur <code>0</code> contient au moins une racine (<code>S(0) = 1</code>), et un AVL de hauteur{' '}
        <code>1</code> contient au moins une racine et un enfant (<code>S(1) = 2</code>). Pour bâtir un AVL de hauteur{' '}
        <code>h ≥ 2</code> avec le moins de sommets possible, il faut une racine (1 sommet), un sous-arbre de hauteur
        exactement <code>h − 1</code> (pour atteindre la hauteur <code>h</code>), et un second sous-arbre le plus petit
        possible tout en respectant la contrainte d’équilibre <code>|hD − hG| ≤ 1</code>, c’est-à-dire de hauteur{' '}
        <code>h − 2</code>. On obtient ainsi la récurrence{' '}
        <MathFormula tex="S(h) = S(h - 1) + S(h - 2) + 1" />.
      </p>
      <p>
        Comme la suite <code>S</code> est strictement croissante, on a <code>S(h − 1) &gt; S(h − 2)</code>, ce qui donne
        immédiatement <code>S(h) &gt; 2 S(h − 2)</code>. En itérant cette inégalité de deux en deux jusqu’aux cas de
        base, on obtient <MathFormula tex="S(h) > 2^{h/2}" />. Or tout AVL de hauteur <code>h</code> à <code>n</code>{' '}
        sommets vérifie par définition <MathFormula tex="n \ge S(h)" />, donc <MathFormula tex="n > 2^{h/2}" />. En
        prenant le logarithme en base 2 de chaque membre, on conclut que{' '}
        <MathFormula tex="h < 2 \log_2 n" />, ce qui démontre que la hauteur d’un AVL est toujours en{' '}
        <strong>O(log n)</strong>.
      </p>
    </CourseBlock>

    <div className="grid gap-3 md:grid-cols-2">
      <FormulaCard
        title="Nombre minimal de sommets S(h) (Feuille 4, exercice 5)"
        tex="S(0)=1,\; S(1)=2,\; S(h) = S(h-1) + S(h-2) + 1"
        cloze={cloze}
        accent="text-blue-700 dark:text-blue-400"
        note="Les premières valeurs sont S(2) = 4, S(3) = 7, S(4) = 12, S(5) = 20... On reconnaît exactement F(h + 3) − 1 !"
      />
      <FormulaCard
        title="Borne logarithmique immédiate sur la hauteur"
        tex="S(h) > 2 S(h-2) > 2^{h/2} \;\implies\; n \ge S(h) > 2^{h/2} \;\implies\; h < 2\log_2 n"
        cloze={cloze}
        accent="text-emerald-700 dark:text-emerald-400"
        note="Une analyse plus fine avec le nombre d’or φ = (1 + √5) / 2 donne la borne serrée h < 1,44 log₂(n + 2)."
      />
    </div>

    <KeyPointsList
      title="Bilan des complexités garanties dans un arbre AVL"
      items={[
        {
          lead: 'Recherche d’une clé, minimum et maximum',
          text: 'Une simple descente le long d’une branche, donc toujours en O(log n) au pire cas.',
        },
        {
          lead: 'Insertion d’une clé',
          text: 'Descente en O(log n) suivie d’une remontée pour mettre à jour les balances. Une seule rotation (simple ou double) suffit toujours à restaurer la hauteur initiale du sous-arbre : le coût total reste en O(log n).',
        },
        {
          lead: 'Suppression d’une clé',
          text: 'Descente en O(log n), mais une rotation effectuée après une suppression peut réduire la hauteur du sous-arbre et propager le déséquilibre vers la racine : il peut y avoir jusqu’à O(log n) rotations en cascade, ce qui conserve néanmoins une complexité globale en O(log n).',
        },
      ]}
    />

    <Callout type="trap" title="Trois pièges classiques sur les arbres AVL en examen">
      <ul className="list-disc pl-4 space-y-1.5">
        <li>
          <strong>Tester si un arbre est AVL (Feuille 4, exercice 2) :</strong> il ne suffit pas de vérifier que{' '}
          <code>|hD − hG| ≤ 1</code> partout ! Il faut vérifier <strong>conjointement</strong> que l’arbre est bien un{' '}
          <strong>ABR global</strong> (par bornes transmises ou par min/max remontés) ET que les hauteurs respectent
          la condition d’équilibre, le tout en un seul parcours linéaire <strong>Θ(n)</strong>.
        </li>
        <li>
          <strong>L’erreur de <code>ROTGbruteforce</code> (Feuille 4, exercice 3) :</strong> si une rotation recalcule
          les hauteurs en appelant une fonction récursive <code>Hauteur()</code> sur les sous-arbres au lieu d’utiliser
          les champs stockés, une seule rotation coûte <strong>O(n)</strong> au lieu de <strong>O(1)</strong> et dégrade
          toute l’insertion AVL de <MathFormula tex="O(\log n)" /> à <strong>O(n)</strong>.
        </li>
        <li>
          <strong>Nombre de rotations à l’insertion par rapport à la suppression (Feuille 10, exercice 5) :</strong> une
          insertion provoque au maximum <strong>une seule rotation</strong> (simple ou double), alors qu’une suppression
          peut déclencher jusqu’à <strong>O(log n) rotations</strong> en remontant jusqu’à la racine.
        </li>
      </ul>
    </Callout>

    <MiniExercise
      title="Construire un arbre AVL en Θ(n) depuis un tableau trié (Feuille 4, exercice 4)"
      prompt={
        <p>
          Écrire un algorithme qui construit un arbre AVL contenant toutes les valeurs d’un tableau trié{' '}
          <code>S[1..n]</code> sans utiliser la procédure d’insertion ni aucune rotation, puis justifier sa validité et
          sa complexité temporelle.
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
  retourner NouveauNoeud(S[m], G, D)
// Appel initial : ConstruireAVL(S, 1, n)`}
          />
          <p>
            À chaque appel récursif, l’élément médian <code>S[m]</code> devient la racine : puisque le tableau est trié,
            toutes les valeurs de <code>S[g..m − 1]</code> sont inférieures ou égales à <code>S[m]</code> et toutes
            celles de <code>S[m + 1..d]</code> sont supérieures à <code>S[m]</code> (dans l’hypothèse de clés
            distinctes, la propriété d’ABR est garantie). De plus, les deux sous-tableaux ont des tailles différant d’au
            plus 1 élément, ce qui garantit que les hauteurs de <code>G</code> et <code>D</code> diffèrent d’au plus 1 :
            l’arbre produit est donc bien un AVL. Enfin, chaque case du tableau est visitée exactement une fois pour
            créer un nœud en temps constant <code>O(1)</code>, ce qui donne une complexité totale en{' '}
            <strong>Θ(n)</strong> (bien meilleure que <code>n</code> insertions successives qui coûteraient{' '}
            <MathFormula tex="\Theta(n \log n)" />).
          </p>
        </div>
      }
    />

    <Callout type="exam" title="Checklist réflexe d’examen — Chapitre 3 (Arbres AVL)">
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Règle infaillible des 4 rotations (deseq = h(D) − h(G)) :</strong> mêmes signes = rotation simple (
          <code>+2/+1 → ROTG</code>, <code>−2/−1 → ROTD</code>) ; signes opposés = double rotation (
          <code>+2/−1 → DROTG</code>, <code>−2/+1 → DROTD</code>).
        </li>
        <li>
          <strong>Insertion vs Suppression :</strong> au plus <strong>1</strong> rotation (simple ou double) après une
          insertion (la hauteur initiale est rétablie) ; jusqu’à <strong>O(log n)</strong> rotations en remontant jusqu’à
          la racine après une suppression (ne pas oublier les cas <code>+2/0 → ROTG</code> et <code>−2/0 → ROTD</code> !).
        </li>
        <li>
          <strong>Preuve de hauteur h &lt; 2 log₂ n :</strong> poser <code>S(h) = S(h−1) + S(h−2) + 1</code>, minorer par{' '}
          <code>S(h) ≥ 2 · S(h−2)</code>, puis dérouler jusqu’à la base pour obtenir <code>S(h) ≥ 2^(h/2)</code>.
        </li>
      </ul>
    </Callout>
  </div>
);
