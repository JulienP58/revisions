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

const StateAndDispatchSvg: React.FC = () => (
  <div className="rounded-2xl border border-indigo-200/80 dark:border-slate-800 bg-white dark:bg-slate-950/70 p-4 overflow-x-auto">
    <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 mb-2">
      Schéma UML — Patron État (`TCP/IP` · Slide 9) &amp; Double Dispatch (`MoneyBag.add(SingleMoney)`)
    </p>
    <svg viewBox="0 0 680 190" className="w-full max-w-2xl mx-auto h-auto">
      {/* LEFT: STATE */}
      <text x="165" y="16" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-400 font-mono text-[11px] font-bold">PATRON ÉTAT (TCP/IP)</text>
      <rect x="18" y="34" width="90" height="44" rx="5" className="fill-indigo-50 dark:fill-indigo-950/50 stroke-indigo-600" strokeWidth="1.5" />
      <text x="63" y="53" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-xs font-bold">TCP/IP</text>
      <text x="63" y="69" textAnchor="middle" className="fill-slate-500 font-mono text-[10px]">open()</text>

      <polygon points="108,56 119,50 130,56 119,62" className="fill-slate-700 dark:fill-slate-300" />
      <line x1="130" y1="56" x2="180" y2="56" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.4" />
      <text x="155" y="48" textAnchor="middle" className="fill-slate-500 font-mono text-[9px]">[1] state</text>

      <rect x="180" y="34" width="120" height="44" rx="5" className="fill-rose-50 dark:fill-rose-950/50 stroke-rose-600" strokeWidth="1.5" />
      <text x="240" y="53" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-xs font-bold italic">TCP/IP State</text>
      <text x="240" y="69" textAnchor="middle" className="fill-slate-500 font-mono text-[10px]">open()</text>

      <line x1="240" y1="90" x2="240" y2="112" className="stroke-rose-500" strokeWidth="1.4" />
      <polygon points="240,78 234,90 246,90" className="fill-white dark:fill-slate-900 stroke-rose-500" strokeWidth="1.4" />
      <line x1="168" y1="112" x2="312" y2="112" className="stroke-rose-500" strokeWidth="1.4" />
      <line x1="168" y1="112" x2="168" y2="132" className="stroke-rose-500" strokeWidth="1.4" />
      <line x1="240" y1="112" x2="240" y2="132" className="stroke-rose-500" strokeWidth="1.4" />
      <line x1="312" y1="112" x2="312" y2="132" className="stroke-rose-500" strokeWidth="1.4" />

      {[
        { x: 138, label: 'Open' },
        { x: 210, label: 'Close' },
        { x: 282, label: 'Idle' },
      ].map((st) => (
        <g key={st.label}>
          <rect x={st.x} y="132" width="60" height="34" rx="5" className="fill-slate-50 dark:fill-slate-900 stroke-slate-500" strokeWidth="1.3" />
          <text x={st.x + 30} y="153" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-[11px] font-bold">{st.label}</text>
        </g>
      ))}

      {/* Divider */}
      <line x1="365" y1="16" x2="365" y2="176" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1.5" strokeDasharray="4 4" />

      {/* RIGHT: DOUBLE DISPATCH */}
      <text x="525" y="16" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 font-mono text-[11px] font-bold">DOUBLE DISPATCH (2 APPELS)</text>
      <rect x="385" y="34" width="115" height="34" rx="5" className="fill-emerald-50 dark:fill-emerald-950/50 stroke-emerald-600" strokeWidth="1.5" />
      <text x="442" y="55" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-[11px] font-bold">a : MoneyBag</text>

      <rect x="545" y="34" width="120" height="34" rx="5" className="fill-amber-50 dark:fill-amber-950/50 stroke-amber-600" strokeWidth="1.5" />
      <text x="605" y="55" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-[11px] font-bold">b : SingleMoney</text>

      <line x1="442" y1="68" x2="442" y2="172" className="stroke-slate-400" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="605" y1="68" x2="605" y2="172" className="stroke-slate-400" strokeWidth="1.2" strokeDasharray="3 3" />

      {/* Call 1 */}
      <line x1="378" y1="96" x2="438" y2="96" className="stroke-emerald-600" strokeWidth="1.8" />
      <polygon points="442,96 433,91 433,101" className="fill-emerald-600" />
      <text x="408" y="88" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[10px] font-bold">1. add(b)</text>

      {/* Call 2 */}
      <line x1="442" y1="132" x2="600" y2="132" className="stroke-amber-600" strokeWidth="1.8" />
      <polygon points="605,132 596,127 596,137" className="fill-amber-600" />
      <text x="524" y="124" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-mono text-[10px] font-bold">2. b.addMoneyBag(this)</text>

      <text x="524" y="162" textAnchor="middle" className="fill-slate-500 font-mono text-[10px]">→ SingleMoney.addMoneyBag(MoneyBag)</text>
    </svg>
  </div>
);

export const GlSheet6: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    <StateAndDispatchSvg />

    {/* 01 : État & Template Method */}
    <SectionHeading
      id="g6-state-template"
      num="01"
      title="Patron État (State) & Template Method"
      subtitle="Isoler les comportements par état · Squelette d’algorithme & crochets (hooks)."
    />

    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-indigo-200/80 dark:border-slate-800 bg-indigo-50/40 dark:bg-slate-950/50 p-4 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
        <p className="font-bold text-indigo-800 dark:text-indigo-300">
          État (State · Objects for States · Envelope-Letter)
        </p>
        <p>
          Élimine les longs <code className="font-mono text-xs">if/switch</code> sur l’état interne (<code className="font-mono text-xs">TCP/IP</code>,{' '}
          <code className="font-mono text-xs">DrawingContext</code>, TD <code className="font-mono text-xs">Connection</code>).
        </p>
        <ul className="list-disc pl-5 space-y-1 text-xs">
          <li><strong>Transitions</strong> : par le contexte (moins robuste) ou par les états (connaissent le contexte).</li>
          <li><strong>Création</strong> : à l’init du contexte ou paresseuse.</li>
          <li>
            <strong>Partage</strong> :{' '}
            <Cloze active={cloze}>possible entre plusieurs contextes si les états n’ont pas de propriétés</Cloze>.
          </li>
        </ul>
      </div>

      <div className="rounded-2xl border border-rose-200/80 dark:border-slate-800 bg-rose-50/40 dark:bg-slate-950/50 p-4 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
        <p className="font-bold text-rose-800 dark:text-rose-300">
          Template Method &amp; Crochets (Hooks)
        </p>
        <p>
          Brique de base des frameworks : définit le <strong>squelette fixe</strong> d’un algorithme (
          <code className="font-mono text-xs">Application.openDocument()</code>) et délègue des points de variation (
          <strong>crochets</strong> : <code className="font-mono text-xs">canOpenDocument()</code>,{' '}
          <code className="font-mono text-xs">doCreateDocument()</code>, <code className="font-mono text-xs">doRead()</code>).
        </p>
        <p className="text-xs">
          <strong>Compromis</strong> :{' '}
          <Cloze active={cloze}>minimiser le nombre d’opérations primitives à redéfinir</Cloze> ; préfixe{' '}
          <code className="font-mono">Do-</code> (convention MacApp).
        </p>
      </div>
    </div>

    {/* 02 : Commande & Itérateur */}
    <SectionHeading
      id="g6-command-iterator"
      num="02"
      title="Patron Commande (Lambdas & Macro) & Patron Itérateur"
      subtitle="Requêtes en objets (`Runnable`, `editor::open`) · Externe vs Interne, `modCount` & `NullIterator`."
    />

    <WorkedExample
      title="Commande en Java 7 vs Java 8+ (Macro, Lambdas & Références de méthode)"
      prompt="Montrer comment la classe `Macro` exécute une suite de `Command` (combinaison Commande + Composite) et les 3 syntaxes pour y ajouter `editor.open()`."
    >
      <CodeBlock
        label="Macro.java & Syntaxes Java 7 / 8 (Slides 8–9 Commande)"
        langColor="text-indigo-200"
        code={`public class Macro {
    private final List<Command> cmds = new ArrayList<>();
    public void addCommand(Command cmd) { cmds.add(cmd); }
    public void run() { cmds.forEach(Command::execute); }
}

// 1) Java 7 : classe anonyme
macro.addCommand(new Command() { @Override public void execute() { editor.open(); } });
// 2) Java 8 : expression lambda
macro.addCommand(() -> editor.open());
// 3) Référence de méthode
macro.addCommand(editor::open);
// Dans le JDK : Executor (Invoker) → Runnable (Command) ← Thread / TimerTask`}
      />
    </WorkedExample>

    <SheetTable
      headers={['Aspect Itérateur', 'Détail clé du cours (Slides 2–14 Itérateur)']}
      rows={[
        [
          <strong>Externe vs Interne</strong>,
          <Cloze active={cloze}>
            Externe (client contrôle, ex. `while (it.hasNext())`) : souple pour comparer 2 collections. Interne (collection contrôle, ex. `forEach`, TD `select`/`forAll`/`collect`) : simple à utiliser &amp; idéal pour Composites récursifs.
          </Cloze>,
        ],
        [
          <strong>Curseur &amp; Accès privilégié</strong>,
          'Curseur = l’Agrégat porte l’algo de parcours, l’Itérateur garde juste la position. Accès privilégié : `friend` en C++, classe interne en Java.',
        ],
        [
          <strong>Robustesse (`modCount`)</strong>,
          <Cloze active={cloze}>
            Les collections Java incrémentent `modCount` à chaque ajout/suppression ; l’itérateur le copie à sa création et vérifie l’égalité avant chaque pas (fail-fast).
          </Cloze>,
        ],
        [
          <strong>NullIterator</strong>,
          <Cloze active={cloze}>`isDone()` renvoie toujours `true` (`hasNext() == false`) — élimine les cas limites sur les feuilles d’un Composite.</Cloze>,
        ],
      ]}
    />

    {/* 03 : Double Dispatch */}
    <SectionHeading
      id="g6-dispatch"
      num="03"
      title="Simple Dispatch Java vs Patron Double Dispatch (TD 3.6.1)"
      subtitle="Pourquoi `d.display(gb)` affiche `Displaying a Graphic` et comment `MoneyBag.add(Money)` le résout."
    />

    <Callout type="trap" title="Piège d’examen : Dispatch statique des arguments en Java !">
      <p>
        Contrairement à C# (<code className="font-mono">dynamic</code>), Groovy ou Julia (multiple dispatch),{' '}
        <strong>Java et C++</strong> choisissent la méthode selon le{' '}
        <Cloze active={cloze}>
          <strong>type DYNAMIQUE du receveur</strong> et le <strong>type STATIQUE des arguments</strong>
        </Cloze>
        . Ainsi, avec <code className="font-mono">Graphic gb = new Shape();</code>, l’appel{' '}
        <code className="font-mono">d.display(gb)</code> appelle <code className="font-mono">display(Graphic)</code> !
      </p>
      <p>
        <strong>Solution Double Dispatch</strong> : dans <code className="font-mono">MoneyBag.add(Money amount)</code>, on
        fait <code className="font-mono">return amount.addMoneyBag(this);</code> — le 2e appel utilise le type dynamique de{' '}
        <code className="font-mono">amount</code> !<br />
        <strong>Inconvénient majeur</strong> : <Cloze active={cloze}>l’interface `Money` dépend de ses implémentations (`addSingleMoney`, `addMoneyBag`)</Cloze>.
      </p>
    </Callout>

    <MiniExercise
      title="Double Dispatch & Itérateurs internes (TD 3.6)"
      prompt={
        <p>
          1) Avec <code className="font-mono">Money m1 = new SingleMoney(15, "EUR"); Money m2 = new SingleMoney(5, "GBP");</code>,
          quelle méthode est invoquée au 1er puis au 2e dispatch de <code className="font-mono">m1.add(m2)</code> ?<br />
          2) Quelle interface fonctionnelle Java (<code className="font-mono">Predicate</code>, <code className="font-mono">Consumer</code> ou{' '}
          <code className="font-mono">Function</code>) correspond à <code className="font-mono">select</code>,{' '}
          <code className="font-mono">forAll</code>, <code className="font-mono">forEach</code> et <code className="font-mono">collect</code> ?
        </p>
      }
      solution={
        <div className="space-y-1">
          <p>
            1) 1er dispatch : <code className="font-mono">SingleMoney.add(Money)</code> sur <code className="font-mono">m1</code>,
            qui appelle <code className="font-mono">m2.addSingleMoney(this)</code>.<br />
            2e dispatch : <code className="font-mono">SingleMoney.addSingleMoney(SingleMoney)</code> sur <code className="font-mono">m2</code> → devises différentes → renvoie un <code className="font-mono">new MoneyBag(this, other)</code> !
          </p>
          <p>
            2) <code className="font-mono">select</code> &amp; <code className="font-mono">forAll</code> →{' '}
            <code className="font-mono">Predicate&lt;T&gt;</code> ; <code className="font-mono">forEach</code> →{' '}
            <code className="font-mono">Consumer&lt;T&gt;</code> ; <code className="font-mono">collect</code> →{' '}
            <code className="font-mono">Function&lt;T, R&gt;</code>.
          </p>
        </div>
      }
    />
  </div>
);
