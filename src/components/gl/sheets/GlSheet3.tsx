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

const MatrixRefactorSvg: React.FC = () => (
  <div className="rounded-2xl border border-fuchsia-200/80 dark:border-slate-800 bg-white dark:bg-slate-950/70 p-4 overflow-x-auto">
    <p className="text-[11px] font-bold uppercase tracking-wider text-fuchsia-700 dark:text-fuchsia-400 mb-2">
      Refactoring structurel (Slide 6) — De l’héritage rigide `Matrix extends Array` à la composition `MatrixRep`
    </p>
    <svg viewBox="0 0 640 190" className="w-full max-w-2xl mx-auto h-auto">
      {/* BEFORE */}
      <text x="80" y="18" textAnchor="middle" className="fill-slate-400 font-mono text-[10px] font-bold uppercase">Avant</text>
      <rect x="30" y="28" width="100" height="36" rx="5" className="fill-slate-100 dark:fill-slate-900 stroke-slate-500" strokeWidth="1.5" />
      <text x="80" y="51" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-xs font-bold">Array</text>
      <line x1="80" y1="120" x2="80" y2="76" className="stroke-slate-500" strokeWidth="1.5" />
      <polygon points="80,64 73,76 87,76" className="fill-white dark:fill-slate-900 stroke-slate-500" strokeWidth="1.5" />
      <rect x="30" y="120" width="100" height="36" rx="5" className="fill-rose-50 dark:fill-rose-950/50 stroke-rose-500" strokeWidth="1.5" />
      <text x="80" y="143" textAnchor="middle" className="fill-rose-900 dark:fill-rose-200 font-mono text-xs font-bold">Matrix</text>

      {/* Arrow */}
      <line x1="155" y1="95" x2="210" y2="95" className="stroke-fuchsia-600" strokeWidth="2.2" />
      <polygon points="218,95 206,89 206,101" className="fill-fuchsia-600" />

      {/* AFTER */}
      <text x="430" y="18" textAnchor="middle" className="fill-fuchsia-600 dark:fill-fuchsia-400 font-mono text-[10px] font-bold uppercase">Après refactoring</text>
      <rect x="235" y="34" width="100" height="36" rx="5" className="fill-fuchsia-50 dark:fill-fuchsia-950/50 stroke-fuchsia-600" strokeWidth="1.6" />
      <text x="285" y="57" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-xs font-bold">Matrix</text>

      {/* Composition */}
      <polygon points="335,52 346,46 357,52 346,58" className="fill-slate-700 dark:fill-slate-300" />
      <line x1="357" y1="52" x2="430" y2="52" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.5" />
      <text x="392" y="44" textAnchor="middle" className="fill-slate-500 font-mono text-[10px]">[1] rep</text>

      <rect x="430" y="34" width="120" height="36" rx="5" className="fill-indigo-50 dark:fill-indigo-950/50 stroke-indigo-600" strokeWidth="1.6" />
      <text x="490" y="57" textAnchor="middle" className="fill-indigo-950 dark:fill-indigo-200 font-mono text-xs font-bold italic">MatrixRep</text>

      {/* Subclasses */}
      <line x1="490" y1="82" x2="490" y2="104" className="stroke-indigo-500" strokeWidth="1.5" />
      <polygon points="490,70 483,82 497,82" className="fill-white dark:fill-slate-900 stroke-indigo-500" strokeWidth="1.5" />
      <line x1="395" y1="104" x2="585" y2="104" className="stroke-indigo-500" strokeWidth="1.5" />
      <line x1="395" y1="104" x2="395" y2="128" className="stroke-indigo-500" strokeWidth="1.5" />
      <line x1="490" y1="104" x2="490" y2="128" className="stroke-indigo-500" strokeWidth="1.5" />
      <line x1="585" y1="104" x2="585" y2="128" className="stroke-indigo-500" strokeWidth="1.5" />

      {[
        { x: 355, label: 'Sparse' },
        { x: 450, label: 'Identity' },
        { x: 545, label: 'Array' },
      ].map((b) => (
        <g key={b.label}>
          <rect x={b.x} y="128" width="80" height="34" rx="5" className="fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-600" strokeWidth="1.4" />
          <text x={b.x + 40} y="149" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 font-mono text-xs font-bold">{b.label}</text>
        </g>
      ))}
    </svg>
  </div>
);

export const GlSheet3: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 01 : Évolution, Définition & Opérations */}
    <SectionHeading
      id="g3-ops"
      num="01"
      title="Évolution logicielle, Définition & Catalogue d’Opérations"
      subtitle="Fred Brooks : « Faites croître le logiciel, ne le construisez pas » · Prototype → Expand → Consolidate."
    />

    <Callout type="exam" title="Définition fondamentale & Filet de sécurité (Slides 4, 10, 40)">
      <p>
        Un <strong>refactoring</strong> est une transformation source-à-source qui améliore la conception interne tout
        en{' '}
        <Cloze active={cloze}>
          <strong>préservant le comportement visible</strong>
        </Cloze>{' '}
        (et donc <strong>préserve aussi les bugs existants</strong> !).
      </p>
      <p>
        • Les opérations sont <strong>composables</strong> et protégées par des <strong>préconditions</strong>.<br />
        • Les <strong>tests automatisés</strong> (JUnit, TestNG) doivent réussir <strong>AVANT et APRÈS</strong> chaque
        refactoring.
      </p>
    </Callout>

    <MatrixRefactorSvg />

    <SheetTable
      headers={['Famille d’opérations', 'Exemples exacts du cours', 'Précondition / Détail clé']}
      rows={[
        [
          <strong>Ajouter / Supprimer</strong>,
          'Add/Delete classe, attribut, méthode (instance ou statique)',
          <Cloze active={cloze}>Supprimer : entité non utilisée ; Ajouter : pas de collision ni de masquage</Cloze>,
        ],
        [
          <strong>Renommer / Signature</strong>,
          'Renommer variable/champ/classe/méthode ; permuter/ajouter/retirer paramètres',
          'Mettre à jour tous les sites d’appel et vérifier l’absence d’ambiguïté.',
        ],
        [
          <strong>Hiérarchie (Push up / Pull down)</strong>,
          'Push up (généraliser vers super-classe) · Pull down (spécialiser vers sous-classes)',
          <Cloze active={cloze}>Push up : accès/visibilité + classes sœurs ; Pull down : plus utilisé dans la mère</Cloze>,
        ],
        [
          <strong>Déplacer (Move)</strong>,
          'Déplacer attribut/méthode de C vers D',
          'Souvent via une méthode de délégation `public void check() { d.check(); }` dans C.',
        ],
        [
          <strong>Intra-méthode</strong>,
          'Extract Method · Extract Variable · Inline Method · Inline Variable',
          'Briques de base de la Méthode Composée (TD 3.5.1).',
        ],
        [
          <strong>Composites &amp; Création</strong>,
          'Encapsuler un attribut · Extraire interface/classe interne · Créer Template Method · Introduire Factory Method',
          'Composition de refactorings élémentaires.',
        ],
      ]}
    />

    {/* 02 : 5 Stratégies & Variabilité -> Patrons */}
    <SectionHeading
      id="g3-variabilite"
      num="02"
      title="Quand refactoriser (5 stratégies) & Tableau Variabilité → Patrons"
      subtitle="Séparer ce qui change de ce qui ne change pas (Slide 26 à connaître par cœur !)."
    />

    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-1.5">
      <p className="font-bold text-slate-900 dark:text-white">Les 5 stratégies pendant l’évolution (Slides 21–24)</p>
      <ol className="list-decimal pl-5 space-y-1">
        <li><strong>Étendre, puis refactoriser</strong> : copier une classe/méthode similaire, la faire fonctionner, puis éliminer la redondance.</li>
        <li><strong>Refactoriser pour étendre</strong> : préparer la conception quand le changement semble trop complexe, puis implémenter.</li>
        <li><strong>Déboguer, puis refactoriser</strong> : corriger le bug puis clarifier (assertions, Extract Method, constantes pour nombres magiques).</li>
        <li><strong>Refactoriser pour déboguer</strong> : simplifier d’abord un code complexe (le bug reste présent !) puis le localiser.</li>
        <li><strong>Refactoriser pour comprendre</strong> : scinder longues méthodes, nommer constantes/variables, <em>sans se soucier des performances</em>.</li>
      </ol>
    </div>

    <SheetTable
      headers={['Point de variabilité', 'Patron(s) de conception associé(s) (Slide 26)']}
      rows={[
        ['Algorithmes', <Cloze active={cloze}><strong>Strategy, Visitor</strong></Cloze>],
        ['Actions', <Cloze active={cloze}><strong>Command</strong></Cloze>],
        ['Implémentation', <Cloze active={cloze}><strong>Bridge</strong></Cloze>],
        ['Réaction au changement', <Cloze active={cloze}><strong>Observer</strong></Cloze>],
        ['Interactions entre objets', <Cloze active={cloze}><strong>Mediator</strong></Cloze>],
        ['Objet créé', <Cloze active={cloze}><strong>Factory Method, Abstract Factory, Prototype</strong></Cloze>],
        ['Structure créée', <Cloze active={cloze}><strong>Builder</strong></Cloze>],
        ['Algorithme de parcours', <Cloze active={cloze}><strong>Iterator</strong></Cloze>],
        ['Interfaces d’objet', <Cloze active={cloze}><strong>Adapter</strong></Cloze>],
        ['Comportement d’objet', <Cloze active={cloze}><strong>Decorator, State</strong></Cloze>],
      ]}
    />

    <WorkedExample
      title="Introduire la variabilité d’un algorithme : Client.writeAsciiOn → WriteStrategy"
      prompt="La classe `Client` possède `writeAsciiOn(OutputStream o)`. On veut désormais supporter HTML, XML, JSON sans polluer `Client`."
    >
      <p>
        1) Créer <code className="font-mono">AsciiStrategy</code> (sous-classe / implémentation de{' '}
        <code className="font-mono">WriteStrategy</code>). 2) Ajouter un champ{' '}
        <code className="font-mono">private WriteStrategy writeStrategy = new AsciiStrategy();</code> dans{' '}
        <code className="font-mono">Client</code>. 3) Déplacer <code className="font-mono">writeAsciiOn</code> vers{' '}
        <code className="font-mono">AsciiStrategy</code> et la renommer <code className="font-mono">writeOn(Client c, OutputStream o)</code>.
      </p>
      <CodeBlock
        label="Résultat (Slide 28)"
        langColor="text-fuchsia-200"
        code={`public class Client {
    private WriteStrategy writeStrategy = new AsciiStrategy();
    public void writeOn(OutputStream o) {
        writeStrategy.writeOn(this, o);
    }
}`}
      />
    </WorkedExample>

    {/* 03 : 7 Code Smells & Kerievsky */}
    <SectionHeading
      id="g3-smells"
      num="03"
      title="Les 7 Code Smells & Refactorings de Kerievsky (TD 3.5)"
      subtitle="Repérer où améliorer la maintenabilité et appliquer Méthode Composée / Factory Methods."
    />

    <SheetTable
      headers={['Code Smell (Slides 30–37)', 'Signe révélateur', 'Remède recommandé']}
      rows={[
        [
          <strong>1. Méthode trop longue</strong>,
          'Nombreuses étapes bas niveau, commentaires au milieu',
          <Cloze active={cloze}>Extract Method (Méthode Composée) aux repères de commentaires</Cloze>,
        ],
        [
          <strong>2. Classe trop grande</strong>,
          'Trop de responsabilités/champs distincts',
          <Cloze active={cloze}>Extract Class / Extract Subclass (composition)</Cloze>,
        ],
        [
          <strong>3. Liste de paramètres trop longue</strong>,
          'Mêmes groupes de paramètres répétés',
          <Cloze active={cloze}>Créer une classe (Parameter Object) + y placer ses méthodes</Cloze>,
        ],
        [
          <strong>4. Conditions imbriquées</strong>,
          'Tests `getClass()`/`instanceof` ou `null`/`isEmpty()`',
          <Cloze active={cloze}>Type → Polymorphisme ; null → Patron Objet nul (Null Object)</Cloze>,
        ],
        [
          <strong>5. Hiérarchies parallèles</strong>,
          'Ajouter une sous-classe dans H1 oblige à en ajouter une dans H2',
          <Cloze active={cloze}>Move Method + Move Field pour fusionner les hiérarchies</Cloze>,
        ],
        [
          <strong>6. Code dupliqué</strong>,
          'Blocs identiques dans plusieurs sous-classes',
          <Cloze active={cloze}>Push Up, Extract Method, Template Method ou Strategy</Cloze>,
        ],
        [
          <strong>7. Généralité spéculative</strong>,
          'Classes abstraites vides, délégations et paramètres inutilisés',
          <Cloze active={cloze}>Inline Class, supprimer classes vides/paramètres, renommer concrètement</Cloze>,
        ],
      ]}
    />

    <MiniExercise
      title="Kerievsky : pourquoi remplacer les constructeurs de Loan par des méthodes fabrique ?"
      prompt={
        <p>
          La classe <code className="font-mono">Loan</code> a 5 constructeurs surchargés avec des paramètres{' '}
          <code className="font-mono">null</code> et <code className="font-mono">0.00</code>. Cite les{' '}
          <strong>2 avantages</strong> des méthodes fabrique statiques et précise la visibilité finale des constructeurs.
        </p>
      }
      solution={
        <p>
          1) Elles portent des <strong>noms différents explicites</strong> (<code className="font-mono">createTermLoan</code>,{' '}
          <code className="font-mono">createRevolver</code>, <code className="font-mono">createRCTL</code>).<br />
          2) Elles peuvent avoir exactement le <strong>même nombre et les mêmes types de paramètres</strong>.<br />
          En dernière étape, les constructeurs passent <code className="font-mono">private</code>.
        </p>
      }
    />
  </div>
);
