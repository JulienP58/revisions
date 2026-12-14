import React from 'react';
import {
  Callout,
  CodeBlock,
  FormulaCard,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { Cloze } from '../../Cloze';
import { MathFormula } from '../../MathText';

export const Asd3Sheet2: React.FC<{ cloze: boolean; onOpenCalc?: () => void }> = ({
  cloze,
  onOpenCalc,
}) => (
  <div className="space-y-8">
    {/* 01 - ABR & Pièges */}
    <SectionHeading
      id="a2-abr"
      num="01"
      title="Arbres Binaires de Recherche (ABR) : Définition, Suppression & Pièges"
      subtitle="Feuille 3 Ex 1 & Ex 2 — Dissymétrie ≤ / < et piège du parcours symétrique croissant"
    />

    <Callout type="trap" title="Piège classique Feuille 3 Ex 1 Q3 : Symétrique croissant ≠ toujours ABR !">
      <p>
        Dans le cours ASD 3 (Feuille 3 Ex 2), un ABR vérifie en tout nœud <code>B</code> :{' '}
        <Cloze active={cloze}>
          <strong><code>max(SAG) ≤ B.val &lt; min(SAD)</code></strong>
        </Cloze>{' '}
        (doublons autorisés à GAUCHE uniquement, <strong>strictement supérieur</strong> à DROITE).
      </p>
      <p>
        <strong>Contre-exemple :</strong> l’arbre de racine <code>5</code> avec un <strong>fils droit <code>5</code></strong>{' '}
        a un parcours symétrique <code>5, 5</code> (croissant au sens large), mais ce <strong>n’est PAS un ABR</strong>{' '}
        car <code>5 &lt; 5</code> est faux !
      </p>
    </Callout>

    <WorkedExample
      tag="Feuille 3 Ex 2"
      title="Tester si un arbre binaire est un ABR en Θ(n) (un seul parcours)"
      prompt={
        <p>
          Écrire un algorithme testant si un arbre binaire <code>A</code> vérifie{' '}
          <code>max(SAG) ≤ r &lt; min(SAD)</code> en tout nœud, en temps linéaire Θ(n) sans recalculer min/max à chaque
          nœud.
        </p>
      }
    >
      <CodeBlock
        label="Version optimale par intervalle autorisé — Θ(n)"
        langColor="text-sky-200"
        code={`(* On passe les bornes autorisées : minAutorise < A.val <= maxAutorise *)
Fonction EstABR_Rec(A, minA, maxA) -> booléen
  Si A = VIDE alors retourner Vrai
  Si A.val <= minA OU A.val > maxA alors
    retourner Faux
  (* À gauche : <= A.val ; à droite : STRICTEMENT > A.val *)
  retourner EstABR_Rec(A.gauche, minA, A.val)
         ET EstABR_Rec(A.droit,  A.val, maxA)

Fonction EstABR(A) -> booléen
  retourner EstABR_Rec(A, -∞, +∞)`}
      />
      <p>
        Remarque : une version équivalente en post-ordre remonte <code>(estABR, minSousArbre, maxSousArbre)</code> en{' '}
        <strong>Θ(n)</strong>. Attention : ne JAMAIS tester seulement <code>A.gauche.val ≤ A.val &lt; A.droit.val</code>{' '}
        (local, donc faux !).
      </p>
    </WorkedExample>

    {/* 02 - Coupure, AjoutRacine & Successeur */}
    <SectionHeading
      id="a2-ops"
      num="02"
      title="Opérations avancées ABR : Coupure O(h), AjoutRacine & Successeur"
      subtitle="Feuille 4+ Ex 1 & Feuille 10 Ex 4 — Travailler le long d'une seule branche sans tableau"
    />

    <div className="grid gap-3 md:grid-cols-2">
      <CodeBlock
        label="Coupure(A, X) & AjoutRacine(A, X) — O(h)"
        langColor="text-cyan-200"
        code={`Fonction Coupure(A, X) -> (ABR, ABR)
  Si A = VIDE alors retourner (VIDE, VIDE)
  Si A.val <= X alors
    (G1, D1) ← Coupure(A.droit, X)
    A.droit ← G1
    retourner (A, D1)
  Sinon   // A.val > X
    (G1, D1) ← Coupure(A.gauche, X)
    A.gauche ← D1
    retourner (G1, A)

Fonction AjoutRacine(A, X) -> ABR
  (G, D) ← Coupure(A, X)
  retourner NouveauNoeud(X, G, D)`}
      />
      <CodeBlock
        label="Successeur(A, x) sans tableau — O(h)"
        langColor="text-sky-200"
        code={`Procédure Successeur(A, x)
  cur ← A ; cand ← VIDE
  Tant que cur ≠ VIDE ET cur.val ≠ x faire
    Si x < cur.val alors
      cand ← cur          // Dernier virage à GAUCHE !
      cur ← cur.gauche
    Sinon
      cur ← cur.droit
  Si cur.droit ≠ VIDE alors
    s ← cur.droit
    Tant que s.gauche ≠ VIDE faire s ← s.gauche
    afficher s.val
  Sinon si cand ≠ VIDE alors afficher cand.val
  Sinon afficher "x est le plus grand élément"`}
      />
    </div>

    {/* 03 - Propriétés en 1 parcours & Reconstruction & R-quadtree */}
    <SectionHeading
      id="a2-proprietes"
      num="03"
      title="Arbre plein, Reconstruction, Non-discriminatoire & R-quadtree"
      subtitle="Feuille 4+ Ex 3–4 & Feuille 10 Ex 3 & Ex 6 — Les grands patrons de parcours d'arbres"
    />

    <SheetTable
      headers={['Problème', 'Information remontée / passée', 'Condition clé', 'Complexité']}
      monoCols={[1, 3]}
      rows={[
        [
          'Arbre plein (F4+ Ex 3)',
          '(estPlein, h)',
          <Cloze key="p1" active={cloze}>pG ET pD ET (hG = hD)</Cloze>,
          'Θ(n)',
        ],
        [
          'Arbre non-discriminatoire (F10 Ex 6)',
          '(ok, diff = r(B) − v(B))',
          <Cloze key="p2" active={cloze}>okG ET okD ET (|diff| ≤ 1)</Cloze>,
          'Θ(n)',
        ],
        [
          'Niveau & hauteur de x (F3 Ex 3)',
          'Descend niv ; remonte h',
          'Si A.val = x : mémorise niv et h(A)',
          'Θ(n)',
        ],
        [
          'Reconstruction Préfixe + Symétrique (F4+ Ex 4)',
          'Pref[p1..p2], Sym[s1..s2]',
          <Cloze key="p3" active={cloze}>Racine = Pref[p1] ; coupure unique dans Sym</Cloze>,
          'O(n²) (O(n) avec index)',
        ],
        [
          'R-quadtree image 2^k × 2^k (F10 Ex 3)',
          'Descend niv (racine = 0)',
          <Cloze key="p4" active={cloze}>Feuille blanche niv h ⇒ 4^(k−h) pixels</Cloze>,
          'Θ(|T|)',
        ],
      ]}
    />

    <FormulaCard
      title="R-quadtree (Feuille 10 Ex 3) : Surface & Pourcentage de pixels blancs"
      tex="\text{hauteur}_{\max}(T) = k, \qquad \text{pixels}(w_{\text{niv } h}) = 2^{k-h} \times 2^{k-h} = 4^{k-h}, \qquad \%_{\text{blanc}} = 100 \times \frac{\sum_{w \text{ blanc}} 4^{k - h(w)}}{4^k}"
      cloze={cloze}
      accent="text-cyan-700 dark:text-cyan-400"
      note="Sur une image 8×8 (k=3), un seul pixel noir isolé force la subdivision jusqu'à la hauteur maximale 3 !"
    />

    <MiniExercise
      title="Reconstruction Préfixe + Symétrique & R-quadtree"
      onOpenCalc={onOpenCalc}
      prompt={
        <p>
          1) On donne <code>Préfixe = [4, 2, 1, 3, 6, 5]</code> et <code>Symétrique = [1, 2, 3, 4, 5, 6]</code>. Quelle
          est la racine, son SAG et son SAD ?<br />
          2) Pour une image <code>16 × 16</code> (<code>k = 4</code>), combien de pixels couvre une feuille blanche au
          niveau <code>h = 2</code> ?
        </p>
      }
      solution={
        <div className="space-y-1.5">
          <p>
            1) Racine = <code>4</code> (1er du préfixe). Dans le symétrique : <code>[1, 2, 3 | 4 | 5, 6]</code> ⇒ SAG ={' '}
            <code>2(1, 3)</code>, SAD = <code>6(5, _)</code>.
          </p>
          <p>
            2) <MathFormula tex="4^{4-2} = 4^2 = 16" /> pixels (un carré de côté <MathFormula tex="2^2 = 4" />).
          </p>
        </div>
      }
    />
  </div>
);
