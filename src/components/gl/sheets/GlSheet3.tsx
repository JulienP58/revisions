import React from 'react';
import {
  Callout,
  ChapterTldr,
  CodeBlock,
  CourseBlock,
  KeyPointsList,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { Cloze } from '../../Cloze';

const MatrixRefactorSvg: React.FC = () => (
  <div className="rounded-xl border border-zinc-200/85 dark:border-zinc-800 bg-white dark:bg-zinc-950/70 p-4 overflow-x-auto">
    <p className="text-[11px] font-bold uppercase tracking-wider text-fuchsia-700 dark:text-fuchsia-400 mb-2">
      Refactoring structurel (Slide 6) — De l’héritage rigide Matrix extends Array à la composition MatrixRep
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
    <ChapterTldr
      subject="gl"
      what="Le refactoring consiste à nettoyer et restructurer la conception interne d’un code existant SANS changer son comportement visible (même les bugs sont conservés !), pour éliminer les « Code Smells » (mauvaises odeurs)."
      why="Rendre un logiciel lisible, modulaire et facile à faire évoluer en enchaînant de petites transformations sûres (Rename, Extract Method, Move, Push Down…) vérifiées par les tests unitaires."
      example="Extraire un bloc complexe d’une longue méthode dans atCapacity() et grow() (Extract Method), ou remplacer 5 constructeurs ambigus de Loan par Loan.createTermLoan(...) sans changer ce que fait le programme."
    />

    {/* 01 : Évolution, Définition & Opérations */}
    <SectionHeading
      id="g3-ops"
      num="01"
      title="Définition du refactoring, filet de sécurité et catalogue d’opérations"
      subtitle="Fred Brooks : « Faites croître le logiciel, ne le construisez pas » — cycle Prototype, Expand et Consolidate."
    />

    <CourseBlock title="Pourquoi et comment refactoriser un logiciel en toute sécurité ?">
      <p>
        Un logiciel vivant évolue en permanence en alternant trois phases : on prototype une nouvelle fonctionnalité
        (<em>Prototype</em>), on l’étend aux cas réels (<em>Expand</em>), puis on nettoie la structure interne
        (<em>Consolidate</em>). C’est durant cette phase de consolidation qu’intervient le <strong>refactoring</strong>{' '}
        (réusinage de code).
      </p>
      <p>
        Un refactoring distingue deux niveaux (question CC 2024-25) : une <strong>opération de refactoring</strong> est
        une transformation source-à-source élémentaire qui{' '}
        <Cloze active={cloze}>
          <strong>préserve strictement le comportement visible</strong>
        </Cloze>
        , tandis que l’<strong>activité de refactoring</strong> est le processus d’amélioration continue de la conception
        interne par enchaînement de ces opérations. Ses <strong>3 origines historiques</strong> (Examen 2025-26) sont :
        la maintenance/évolution logicielle, le développement d’applications et le développement de <em>frameworks</em>.
        Attention : un refactoring <strong>préserve aussi les bugs existants</strong> ! Chaque opération est donc protégée
        par des <strong>préconditions</strong> formelles et une suite de <strong>tests automatisés</strong> verts avant et
        après transformation.
      </p>
    </CourseBlock>

    <MatrixRefactorSvg />

    <SheetTable
      headers={['Famille d’opérations', 'Exemples vus en cours', 'Préconditions et règles à vérifier']}
      rows={[
        [
          <strong>Ajouter ou supprimer</strong>,
          'Ajouter ou supprimer une classe, un attribut ou une méthode (d’instance ou statique).',
          <Cloze active={cloze}>
            Pour supprimer, l’entité ne doit être référencée nulle part ; pour ajouter, son nom ne doit provoquer ni
            collision ni masquage d’un membre hérité.
          </Cloze>,
        ],
        [
          <strong>Renommer ou modifier la signature</strong>,
          'Renommer une variable, un champ, une classe ou une méthode ; permuter, ajouter ou retirer des paramètres.',
          'Il faut mettre à jour tous les sites d’appel et vérifier qu’aucune ambiguïté de surcharge ou capture de variable n’apparaît.',
        ],
        [
          <strong>Hiérarchie (Pull Up / Push Down)</strong>,
          'Remonter un membre vers une super-classe (Pull Up) ou le spécialiser vers toutes ses sous-classes (Push Down).',
          <Cloze active={cloze}>
            Préconditions exactes de Push Down Field (CC 2024-25) : (1) le champ n’est pas private ; (2) non référencé
            par les méthodes de la super-classe C ; (3) non référencé sur des instances de C.
          </Cloze>,
        ],
        [
          <strong>Déplacer (Move)</strong>,
          'Déplacer un attribut ou une méthode d’une classe C vers une classe D.',
          'On conserve souvent une méthode de délégation dans C (public void check() { d.check(); }) afin de ne pas casser les clients existants.',
        ],
        [
          <strong>Transformations intra-méthode</strong>,
          'Extract Method, Extract Variable, Inline Method et Inline Variable.',
          'Ce sont les briques élémentaires qui permettent de construire une Méthode Composée (TD 3.5.1).',
        ],
        [
          <strong>Refactorings composites</strong>,
          'Encapsuler un attribut, extraire une interface, créer un Template Method ou introduire une Factory Method.',
          'Ils s’obtiennent en composant plusieurs opérations élémentaires préservant chacune le comportement.',
        ],
      ]}
    />

    {/* 02 : 5 Stratégies & Variabilité -> Patrons */}
    <SectionHeading
      id="g3-variabilite"
      num="02"
      title="Les 5 stratégies de refactoring et le tableau Variabilité → Patrons"
      subtitle="Savoir à quel moment refactoriser et quel patron introduire pour isoler ce qui varie."
    />

    <CourseBlock title="Isoler ce qui varie de ce qui reste stable">
      <p>
        Refactoriser ne se fait pas seulement une fois le projet terminé : c’est une discipline intégrée au travail
        quotidien. Le cours identifie cinq stratégies complémentaires selon que l’on cherche à ajouter une
        fonctionnalité, corriger une anomalie ou simplement comprendre un code ancien.
      </p>
    </CourseBlock>

    <KeyPointsList
      title="Les 5 stratégies de refactoring pendant l’évolution (Slides 21–24)"
      ordered
      items={[
        {
          lead: 'Étendre, puis refactoriser',
          text: 'On copie d’abord une classe ou une méthode proche, on la fait fonctionner avec ses tests, puis on factorise immédiatement la duplication introduite.',
        },
        {
          lead: 'Refactoriser pour étendre',
          text: 'Lorsque le code existant est trop rigide pour accueillir la nouvelle fonctionnalité, on réorganise d’abord l’architecture, puis on implémente l’extension proprement.',
        },
        {
          lead: 'Déboguer, puis refactoriser',
          text: 'On corrige d’abord le défaut identifié, puis on clarifie la zone touchée en ajoutant des assertions, en nommant les nombres magiques et en extrayant des méthodes.',
        },
        {
          lead: 'Refactoriser pour déboguer',
          text: 'Face à un code très confus, on commence par le simplifier (tout en sachant que le bug demeure présent) afin de rendre la cause de l’erreur évidente.',
        },
        {
          lead: 'Refactoriser pour comprendre',
          text: 'On découpe les longues méthodes et l’on renomme les variables obscures dans le seul but de saisir la logique métier, sans se préoccuper des performances dans un premier temps.',
        },
      ]}
    />

    <SheetTable
      headers={['Point de variabilité dans le système', 'Patron(s) de conception à introduire (Slide 26)']}
      rows={[
        ['Algorithmes interchangeables', <Cloze active={cloze}><strong>Strategy, Visitor</strong></Cloze>],
        ['Actions ou requêtes à déclencher', <Cloze active={cloze}><strong>Command</strong></Cloze>],
        ['Implémentation indépendante de l’abstraction', <Cloze active={cloze}><strong>Bridge</strong></Cloze>],
        ['Réaction automatique au changement d’état', <Cloze active={cloze}><strong>Observer</strong></Cloze>],
        ['Interactions complexes entre plusieurs objets', <Cloze active={cloze}><strong>Mediator</strong></Cloze>],
        ['Type concret de l’objet créé', <Cloze active={cloze}><strong>Factory Method, Abstract Factory, Prototype</strong></Cloze>],
        ['Structure complexe construite étape par étape', <Cloze active={cloze}><strong>Builder</strong></Cloze>],
        ['Algorithme de parcours d’une collection', <Cloze active={cloze}><strong>Iterator</strong></Cloze>],
        ['Interfaces incompatibles entre objets', <Cloze active={cloze}><strong>Adapter</strong></Cloze>],
        ['Comportement dynamique d’un objet', <Cloze active={cloze}><strong>Decorator, State</strong></Cloze>],
      ]}
    />

    <WorkedExample
      title="Introduire une stratégie : transformer Client.writeAsciiOn en WriteStrategy"
      prompt={
        <p>
          La classe <code>Client</code> possède une méthode <code>writeAsciiOn(OutputStream o)</code>. On souhaite
          désormais supporter HTML, XML et JSON sans alourdir la classe <code>Client</code>.
        </p>
      }
    >
      <p>
        La démarche s’effectue en trois étapes sûres : on crée d’abord une interface <code>WriteStrategy</code> et une
        implémentation <code>AsciiStrategy</code> ; on ajoute ensuite un champ{' '}
        <code>private WriteStrategy writeStrategy = new AsciiStrategy();</code> dans <code>Client</code> ; enfin, on
        déplace le corps de <code>writeAsciiOn</code> vers <code>AsciiStrategy.writeOn(Client c, OutputStream o)</code>{' '}
        et <code>Client.writeOn(o)</code> se contente de déléguer.
      </p>
      <CodeBlock
        label="Classe Client après introduction du patron Stratégie (Slide 28)"
        langColor="text-fuchsia-200"
        code={`public class Client {
    private WriteStrategy writeStrategy = new AsciiStrategy();
    public void writeOn(OutputStream o) {
        writeStrategy.writeOn(this, o);
    }
}`}
      />
    </WorkedExample>

    {/* 03 : 6 Familles & 18 Code Smells (Cours 6 + Refactorings) */}
    <SectionHeading
      id="g3-smells"
      num="03"
      title="Les 6 familles de Code Smells (18 odeurs) et les refactorings de Kerievsky"
      subtitle="Kent Beck : « Un Code smell est un indice que quelque chose a mal tourné quelque part dans votre code. »"
    />

    <CourseBlock title="Comment reconnaître un Code Smell ?">
      <p>
        Un <strong>Code Smell</strong> (odeur de code) n’est pas un bug ni une erreur de compilation : c’est une{' '}
        <strong>heuristique</strong> qui signale un problème probable de conception. Comme le souligne le cours, un code
        smell n’est pas toujours fautif, mais il est <em>toujours laid</em> et rend le code plus difficile à comprendre,
        tester et faire évoluer.
      </p>
      <p>
        Le Cours 6 regroupe les 18 principales odeurs de code en <strong>six grandes familles</strong>, depuis les
        problèmes transversaux (duplication, code mort) jusqu’au nommage, illustré par la célèbre boutade de Leon
        Bambrick : <em>« There are 2 hard problems in computer science: cache invalidation, naming things, and
        off-by-1 errors. »</em>
      </p>
    </CourseBlock>

    <SheetTable
      headers={['Famille (Cours 6)', 'Odeurs de code et exemples vus en cours', 'Principe violé et remède recommandé']}
      rows={[
        [
          <strong>1. Comprehensive</strong>,
          <span>
            • <strong>Code dupliqué</strong> (copier-coller ou développements parallèles)<br />
            • <strong>Commentaires</strong> (Ron Jeffries : <em>« Le code ne ment jamais, mais parfois les commentaires le font »</em> ; exemple : <code>// convert to meters; a = x * 1000</code>)<br />
            • <strong>Code mort</strong> (par exemple une variable <code>priceAfterTaxes</code> calculée mais jamais retournée)
          </span>,
          <Cloze active={cloze}>
            La duplication viole « Une fois et une seule » (factoriser via Push Up ou Extract Method). Un commentaire
            doit expliquer une intention et non masquer un mauvais nommage. Le code mort fausse la couverture de tests
            et doit être supprimé.
          </Cloze>,
        ],
        [
          <strong>2. Overweighted</strong>,
          <span>
            • <strong>Classes volumineuses</strong> (<code>org.eclipse.emf.common.util.URI</code> : 6 193 lignes, 2 034 instructions, 115 méthodes et 5 classes internes)<br />
            • <strong>Classes omnipotentes (God Class)</strong> qui pilotent plusieurs classes de données<br />
            • <strong>Méthodes longues</strong> (<code>parseIntoURI</code> d’environ 300 lignes)
          </span>,
          <Cloze active={cloze}>
            Ces éléments violent le principe de responsabilité unique (SRP), présentent une faible cohésion et une
            complexité cyclomatique élevée (difficile à tester et à redéfinir par héritage). On applique Extract Class
            et Extract Method (Méthode Composée).
          </Cloze>,
        ],
        [
          <strong>3. Lack of abstraction</strong>,
          <span>
            • <strong>Obsession des types primitifs</strong> (<code>String email, String address</code>, <code>float weight</code>, <code>int socialSecurityNumber</code>)<br />
            • <strong>Longue liste de paramètres</strong> (plus de 3 ou 4 paramètres, comme <code>createHierarchicalURI</code>)<br />
            • <strong>Groupes de données (Data Clumps)</strong> (<code>x1, y1, x2, y2</code> ou <code>year..seconds</code>)<br />
            • <strong>Shotgun Surgery</strong> (modifier la règle <code>balance &lt;= 100</code> oblige à éditer <code>debit</code>, <code>transfer</code> et <code>sendWarningMessage</code>)
          </span>,
          <Cloze active={cloze}>
            L’absence d’objets métier fait disparaître les unités, favorise les permutations d’arguments et disperse les
            règles métier (risque d’oublis partiels et de conflits de fusion). On regroupe les données liées dans des
            classes dédiées (Point, DateTime, Parameter Object) et l’on centralise chaque règle.
          </Cloze>,
        ],
        [
          <strong>4. OO Gluttons</strong>,
          <span>
            • <strong>Trop de méthodes privées</strong> (ni testables ni réutilisables)<br />
            • <strong>Hiérarchies d’héritage parallèles</strong> (<code>Account</code> et <code>Withdraw</code>)<br />
            • <strong>Chaînes de messages</strong> (<code>customer.getAddress().getState()</code>, <code>window.getBoundingbox().getOrigin().getX()</code>)<br />
            • <strong>Généralité spéculative</strong> (<code>Currency ← EuropeanCurrency ← Euro</code>)<br />
            • <strong>Intermédiaire (Middle Man)</strong> (<code>Professor.getManager()</code> qui ne fait que déléguer à <code>department.getManager()</code>)
          </span>,
          <Cloze active={cloze}>
            Les chaînes de messages violent la <strong>Loi de Déméter</strong> (« Ne parlez qu’à vos amis immédiats »).
            La généralité spéculative contredit le principe <strong>YAGNI</strong> (<em>You Ain’t Gonna Need It</em>).
            Le Middle Man doit être allégé, sauf lorsqu’il s’agit des patrons légitimes <strong>Médiateur</strong> et{' '}
            <strong>Façade</strong>. Une méthode devrait rester publique tant qu’elle ne compromet pas un invariant.
          </Cloze>,
        ],
        [
          <strong>5. OO Timidness</strong>,
          <span>
            • <strong>Classes de données (Data Class)</strong> (<code>Company</code> réduite à des champs et accesseurs)<br />
            • <strong>Feature Envy</strong> (<code>EnterpriseGroup.toString()</code> qui interroge surtout les méthodes de <code>Enterprise</code>)<br />
            • <strong>Code profondément imbriqué</strong> (<code>getMappedField</code> avec boucles et conditions imbriquées)<br />
            • <strong>Attributs temporaires</strong> (à <code>null</code> la plupart du temps)<br />
            • <strong>Héritage refusé (Refused Bequest)</strong> (<code>Company extends Government</code>)<br />
            • <strong>Classes similaires aux interfaces différentes</strong> (<code>Converter.convert</code> contre <code>Translator.translate</code>)<br />
            • <strong>Méthodes utilitaires</strong> (<code>static boolean isLeapYear(int)</code> sans référence à <code>this</code>)
          </span>,
          <Cloze active={cloze}>
            Les Data Classes et méthodes utilitaires traduisent un style procédural qui nuit à l’encapsulation, à la
            cohésion et à la testabilité. Le Feature Envy se corrige par Move Method vers la classe enviée. L’héritage
            refusé viole le <strong>principe de substitution de Liskov (LSP)</strong> et doit être remplacé par la
            composition.
          </Cloze>,
        ],
        [
          <strong>6. Naming</strong>,
          <span>
            • <strong>Type inclus dans le nom</strong> (<code>int priceInt = 5</code>, <code>addCourse(Course c)</code>)<br />
            • <strong>Nom peu explicite</strong> (<code>process(data, data2, data3)</code> ou <code>modp</code> dans Scalaz)<br />
            • <strong>Noms incohérents</strong> (<code>ClientService</code>, <code>DocumentProcessor</code> et <code>ProductManager</code> ; ou <code>Factory</code>, <code>Provider</code>, <code>Creator</code> et <code>Builder</code> pour le même rôle)
          </span>,
          <Cloze active={cloze}>
            Inclure le type dans le nom impose un renommage global dès que le type évolue. Il faut unifier le
            vocabulaire métier et adopter des suffixes cohérents sur l’ensemble du projet.
          </Cloze>,
        ],
      ]}
    />

    <Callout type="trap" title="Rappel examen : éliminer les conditions imbriquées">
      <ul className="list-disc pl-5 space-y-1">
        <li>
          Lorsque des conditions testent le type d’un objet (<code>getClass()</code> ou <code>instanceof</code>), on
          remplace ces branchements par le <Cloze active={cloze}><strong>polymorphisme</strong></Cloze> en déplaçant la
          méthode dans chaque classe concernée.
        </li>
        <li>
          Lorsque des conditions testent de façon répétée l’absence d’objet (<code>null</code> ou <code>isEmpty()</code>
          ), on envisage le <Cloze active={cloze}><strong>patron Objet nul (Null Object)</strong></Cloze>.
        </li>
      </ul>
    </Callout>

    <WorkedExample
      title="Diagnostiquer trois Code Smells classiques du Cours 6"
      prompt="Pour chaque extrait, identifier le Code Smell exact, sa famille et le principe orienté objet violé : (1) `window.getBoundingbox().getOrigin().getX()`, (2) `if (balance <= 100)` répété dans `debit()`, `transfer()` et `sendWarningMessage()`, (3) `class Company extends Government` qui n’utilise que 20 % des méthodes héritées."
    >
      <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
        <li>
          <strong>(1) Chaîne de messages</strong> (famille <em>OO Gluttons</em>) : cet appel en cascade viole la{' '}
          <strong>Loi de Déméter</strong> en couplant le client à toute la structure interne de <code>Window</code>. On
          le corrige en exposant directement une méthode métier comme <code>window.getOriginX()</code>.
        </li>
        <li>
          <strong>(2) Shotgun Surgery</strong> (famille <em>Lack of abstraction</em>) : si le seuil minimal évolue de
          100 à 500, il faut modifier plusieurs méthodes dispersées, au risque d’en oublier une ou de créer des conflits
          de fusion. Il convient de centraliser cette règle dans une unique méthode métier (par exemple{' '}
          <code>isUnderMinimumBalance()</code>).
        </li>
        <li>
          <strong>(3) Héritage refusé / Refused Bequest</strong> (famille <em>OO Timidness</em>) : une entreprise n’est
          pas substituable à un gouvernement, ce qui viole le <strong>principe de substitution de Liskov (LSP)</strong>.
          Il faut remplacer cet héritage abusif par de la composition ou de la délégation.
        </li>
      </ul>
    </WorkedExample>

    <MiniExercise
      title="Kerievsky : remplacer les constructeurs surchargés de Loan par des méthodes fabrique"
      prompt={
        <p>
          Dans le TD 3.5.3, la classe <code>Loan</code> propose cinq constructeurs surchargés nécessitant souvent de
          passer <code>null</code> ou <code>0.00</code>. Citez les <strong>deux avantages</strong> des méthodes fabrique
          statiques par rapport aux constructeurs, puis précisez la visibilité finale des constructeurs.
        </p>
      }
      solution={
        <p>
          Les méthodes fabrique statiques offrent deux avantages décisifs : elles portent des <strong>noms explicites
          différents</strong> (<code>createTermLoan</code>, <code>createRevolver</code>, <code>createRCTL</code>) qui
          clarifient l’intention, et elles peuvent partager <strong>exactement le même nombre et les mêmes types de
          paramètres</strong> sans conflit de surcharge. À la dernière étape du refactoring, les constructeurs de{' '}
          <code>Loan</code> deviennent <code>private</code> pour imposer le passage par ces méthodes nommées.
        </p>
      }
    />

    <Callout type="exam" title="Checklist réflexe d’examen — Chapitre 3 (Refactorings & 6 Familles de Smells)">
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Refactoring (CC 2024-25 &amp; Examen 2025-26) :</strong> opération (transformation élémentaire) vs activité (processus) ; 3 cibles de base : <strong>Classes</strong> (<code>Add, Remove, Rename</code>), <strong>Attributs</strong> (<code>+ Move, PushDown, PullUp</code>), <strong>Méthodes</strong> (<code>+ Changement de signature</code>).
        </li>
        <li>
          <strong>4 grands couples Smell → Principe violé :</strong> Chaîne de messages → <strong>Loi de Déméter</strong> · Généralité spéculative → <strong>YAGNI</strong> · Refused Bequest → <strong>LSP</strong> · Méthodes utilitaires (`static` sans `this`) → <strong>SRP</strong>.
        </li>
        <li>
          <strong>Middle Man :</strong> classe qui ne fait que déléguer = smell, sauf 2 exceptions légitimes :{' '}
          <strong>Façade</strong> et <strong>Médiateur</strong>.
        </li>
      </ul>
    </Callout>
  </div>
);
