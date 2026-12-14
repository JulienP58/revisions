import React from 'react';
import {
  Callout,
  CodeBlock,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { Cloze } from '../../Cloze';
import { MathFormula } from '../../MathText';

export const Asd3Sheet4: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 01 - Représentations & BFS/DFS */}
    <SectionHeading
      id="a4-rep"
      num="01"
      title="Représentations de graphes, Degré entrant & Parcours BFS / DFS"
      subtitle="Feuille 6 Ex 1 & Ex 2 — Matrice d'adjacence vs Listes d'adjacence"
    />

    <SheetTable
      headers={['Opération sur G = (S, A) (n sommets, m arcs)', 'Matrice d’adjacence', 'Listes d’adjacence']}
      monoCols={[1, 2]}
      rows={[
        ['Espace mémoire', 'Θ(n²)', 'Θ(n + m)'],
        ['Tester l’existence de l’arc (u, v)', 'O(1)', 'O(d⁺(u))'],
        ['Degré sortant d⁺(v)', 'Θ(n)', 'O(d⁺(v)) (ou O(1) si stocké)'],
        [
          'Degré entrant d⁻(v) (F6 Ex 1 !)',
          <Cloze key="dm" active={cloze}>Θ(n) (colonne v)</Cloze>,
          <Cloze key="dl" active={cloze}>Θ(n + m) (TOUTES les listes !)</Cloze>,
        ],
        [
          'Parcours BFS ou DFS complet (F6 Ex 2)',
          <Cloze key="bm" active={cloze}>Θ(n²)</Cloze>,
          <Cloze key="bl" active={cloze}>Θ(n + m)</Cloze>,
        ],
      ]}
    />

    <Callout type="method" title="BFS vs DFS : quand choisir lequel ?">
      <ul className="list-disc pl-4 space-y-1">
        <li>
          <strong>BFS (Parcours en largeur · File FIFO) :</strong> trouve le{' '}
          <strong>plus court chemin en nombre d’arcs</strong> entre <code>x</code> et <code>y</code> dans tout graphe
          non pondéré (F6 Ex 2 Q1).
        </li>
        <li>
          <strong>DFS (Parcours en profondeur · Pile / Récursion) :</strong> propage une propriété{' '}
          <strong>des successeurs vers les prédécesseurs</strong> en post-ordre sur un DAG (F6 Ex 2 Q3{' '}
          <code>s.noir</code> et F10 Ex 1 <code>s.VoitRouge</code>) en <strong>Θ(n + m)</strong> !
        </li>
      </ul>
    </Callout>

    {/* 02 - DAG : s.noir vs s.VoitRouge */}
    <SectionHeading
      id="a4-dag"
      num="02"
      title="Programmation sur DAG en un unique DFS : s.noir vs s.VoitRouge"
      subtitle="Feuille 6 Ex 2 Q3 & Feuille 10 Ex 1 — La nuance capitale « autre que s lui-même »"
    />

    <WorkedExample
      tag="Feuille 10 Ex 1 vs Feuille 6 Ex 2"
      title="Comparer s.noir (inclut s) et s.VoitRouge (exclut s)"
      prompt={
        <p>
          Dans un DAG dont les sommets sont colorés rouge/vert, calculer en un unique DFS le booléen{' '}
          <code>s.VoitRouge</code> indiquant si un sommet rouge <strong>autre que s lui-même</strong> est atteignable
          depuis <code>s</code>.
        </p>
      }
    >
      <CodeBlock
        label="Unique DFS post-ordre sur DAG — Θ(n + m)"
        langColor="text-teal-200"
        code={`Procédure DFS_VoitRouge(s)
  visite[s] ← Vrai
  s.VoitRouge ← Faux
  Pour tout v ∈ succ(s) faire
    Si NON visite[v] alors
      DFS_VoitRouge(v)
    // v est déjà entièrement résolu (DAG = pas de circuits !)
    Si (v.couleur = rouge) OU v.VoitRouge alors
      s.VoitRouge ← Vrai

Procédure CalculerVoitRouge(G)
  Pour tout s ∈ S faire visite[s] ← Faux
  Pour tout s ∈ S faire
    Si NON visite[s] alors DFS_VoitRouge(s)`}
      />
      <p>
        <strong>Pourquoi le DAG est indispensable :</strong> l’absence de circuits garantit que si{' '}
        <code>visite[v] = Vrai</code>, alors l’appel <code>DFS_VoitRouge(v)</code> est déjà terminé et{' '}
        <code>v.VoitRouge</code> contient sa valeur définitive ! Et le marquage <code>visite</code> empêche d’explorer
        plusieurs fois le même sommet ⇒ <strong>Θ(n + m)</strong>.
      </p>
    </WorkedExample>

    {/* 03 - Suites graphiques & Havel-Hakimi */}
    <SectionHeading
      id="a4-hh"
      num="03"
      title="Suites graphiques & Algorithme glouton de Havel-Hakimi"
      subtitle="Feuille 6 Ex 3 — Décider s'il existe un graphe simple aux degrés donnés"
    />

    <Callout type="method" title="Algorithme glouton de Havel-Hakimi (à savoir dérouler par cœur)">
      <ol className="list-decimal pl-5 space-y-1">
        <li>
          <strong>Filtre rapide :</strong> si <MathFormula tex="\sum d_i" /> est <strong>impaire</strong> (lemme des
          poignées de main <MathFormula tex="\sum d(v) = 2m" />) ⇒ <strong>FAUX</strong> !
        </li>
        <li>
          Trier la suite en ordre décroissant. Retirer le premier élément <code>d</code> :
          <ul className="list-disc pl-5 mt-1 space-y-0.5">
            <li>
              Si <code>d = 0</code> ⇒ <strong>VRAI</strong> (tous les degrés restants sont 0).
            </li>
            <li>
              Si <code>d &gt; taille restante</code> ⇒ <strong>FAUX</strong>.
            </li>
            <li>
              Soustraire <code>1</code> aux <code>d</code> éléments suivants. Si l’un devient <code>&lt; 0</code> ⇒{' '}
              <strong>FAUX</strong> ; sinon recommencer à l’étape 2 !
            </li>
          </ul>
        </li>
      </ol>
    </Callout>

    <MiniExercise
      title="Tester deux suites de la Feuille 6 Ex 3"
      prompt={
        <p>
          Les suites <code>b) 3, 3, 1, 1</code> et <code>d) 4, 2, 1, 1, 1, 1</code> sont-elles graphiques ? Justifier
          par Havel-Hakimi.
        </p>
      }
      solution={
        <div className="space-y-1.5">
          <p>
            • <code>3, 3, 1, 1</code> → retire 3 → <code>2, 0, 0</code> → retire 2 → <code>−1, −1</code> ⇒{' '}
            <strong>NON graphique !</strong>
          </p>
          <p>
            • <code>4, 2, 1, 1, 1, 1</code> → retire 4 → <code>1, 0, 0, 0, 1</code> → trie <code>1, 1, 0, 0, 0</code> →
            retire 1 → <code>0, 0, 0, 0</code> ⇒ <strong>OUI, graphique !</strong>
          </p>
        </div>
      }
    />
  </div>
);
