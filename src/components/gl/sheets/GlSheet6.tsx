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

const StateAndDispatchSvg: React.FC = () => (
  <div className="rounded-xl border border-zinc-200/85 dark:border-zinc-800 bg-white dark:bg-zinc-950/70 p-4 overflow-x-auto">
    <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 mb-2">
      Schéma UML — Patron État (TCP/IP) et mécanisme du Double Dispatch (MoneyBag.add(SingleMoney))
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
    <ChapterTldr
      subject="gl"
      what="Organiser les responsabilités et les échanges entre objets : changer de comportement selon un état (État) ou un algo choisi (Stratégie), fixer un squelette (Template Method), encapsuler des actions (Commande), parcourir (Itérateur) et supprimer null (Objet nul)."
      why="Éliminer les gros blocs if/switch impossibles à étendre, découpler l’appelant de l’action exécutée et résoudre le simple dispatch de Java grâce au Double Dispatch."
      example="Une machine d’état Thread délègue run()/sleep()/interrupt() à des classes Ready, Running, Blocked, Terminated au lieu d’empiler des if (state == ...) dans chaque méthode."
    />

    <StateAndDispatchSvg />

    {/* 01 : État & Template Method */}
    <SectionHeading
      id="g6-state-template"
      num="01"
      title="Patron État (State) et Patron Méthode Patron (Template Method)"
      subtitle="Remplacer les machines à états remplies de switch et factoriser un squelette d’algorithme par héritage."
    />

    <CourseBlock title="État vs Template Method : deux mécanismes bien distincts">
      <p>
        Le <strong>patron État</strong> (aussi appelé <em>Objects for States</em> ou <em>Envelope-Letter</em>) supprime
        les blocs <code>switch</code> dupliqués dans chaque méthode d’un objet automate (<code>TCP/IP</code>,{' '}
        <code>Connection</code> du TD 3.6.2) en représentant chaque état par une classe dédiée. Le contexte conserve une
        référence vers son état courant et lui délègue ses opérations.
      </p>
      <p>
        Le <strong>patron Méthode Patron (Template Method)</strong> repose au contraire sur l’<strong>héritage</strong> :
        une super-classe fixe le <strong>squelette</strong> immuable d’un algorithme (ex.{' '}
        <code>Application.openDocument()</code>) et laisse des étapes variables — les <strong>crochets (hooks)</strong>,
        souvent préfixés <code>do-</code> (MacApp) — redéfinissables par les sous-classes.
      </p>
    </CourseBlock>

    <div className="grid gap-3 md:grid-cols-2">
      <CodeBlock
        label="Patron État : délégation + transition (Connection)"
        langColor="text-indigo-200"
        code={`public class Connection {
    private ConnectionState state = OfflineState.INSTANCE;
    void setState(ConnectionState next) { this.state = next; }
    public void connect()    { state.connect(this); }
    public void disconnect() { state.disconnect(this); }
}
// Dans OfflineState (Singleton sans état propre) :
public void connect(Connection c) {
    c.setState(AvailableState.INSTANCE); // transition interne !
}`}
      />
      <CodeBlock
        label="Template Method : squelette fixe + crochets do..."
        langColor="text-rose-200"
        code={`public abstract class Application {
    // Squelette fixe (Template Method)
    public final void openDocument(String name) {
        if (!canOpenDocument(name)) return;
        Document doc = doCreateDocument(); // crochet (Factory Method)
        aboutToOpenDocument(doc);          // crochet optionnel
        doc.doRead(name);
    }
    protected abstract boolean canOpenDocument(String name);
    protected abstract Document doCreateDocument();
    protected void aboutToOpenDocument(Document doc) {}
}`}
      />
    </div>

    <KeyPointsList
      title="Points clés d’examen sur État et Template Method"
      items={[
        {
          lead: 'Partage d’instances dans le patron État',
          text: (
            <>
              <Cloze active={cloze}>
                Plusieurs contextes peuvent partager la même instance d’une classe d’état SI celle-ci ne contient pas
                d’attribut propre par contexte
              </Cloze>{' '}
              (combinaison État + Singleton / Flyweight).
            </>
          ),
        },
        {
          lead: 'Règle d’or du Template Method',
          text: (
            <>
              <Cloze active={cloze}>Minimiser le nombre d’opérations primitives abstraites</Cloze> à redéfinir, afin
              que les sous-classes restent simples à écrire.
            </>
          ),
        },
      ]}
    />

    {/* 02 : Stratégie & Objet nul */}
    <SectionHeading
      id="g6-strategy-null"
      num="02"
      title="Patron Stratégie (Strategy) et Patron Objet nul (Null Object)"
      subtitle="Rendre des algorithmes interchangeables par composition et supprimer les if (x != null)."
    />

    <CourseBlock title="Stratégie : encapsuler une famille d’algorithmes interchangeables">
      <p>
        Le <strong>patron Stratégie</strong> encapsule chaque algorithme (<code>BubbleSort</code>,{' '}
        <code>QuickSort</code>, <code>MergeSort</code>) derrière une interface commune (<code>SortAlgorithm</code>) et
        permet au contexte (<code>SortedList</code>) de changer de stratégie à l’exécution par <strong>composition</strong>.
        Contreparties :{' '}
        <Cloze active={cloze}>
          le client doit connaître les différences entre stratégies pour choisir la bonne
        </Cloze>
        , surcoût de communication Contexte ↔ Stratégie, et multiplication des objets. Exemples JDK/JEE du cours :{' '}
        <Cloze active={cloze}>
          <strong><code>Collections + java.util.Comparator</code></strong> et{' '}
          <strong><code>HttpServlet + HttpServletRequest/Response</code></strong>
        </Cloze>
        .
      </p>
    </CourseBlock>

    <CodeBlock
      label="Patron Stratégie : injection d’algorithme à l’exécution"
      langColor="text-sky-200"
      code={`public interface SortAlgorithm { void sort(List<Integer> data); }

public class SortedList {
    private SortAlgorithm algorithm;
    public void setAlgorithm(SortAlgorithm a) { this.algorithm = a; }
    public void sort(List<Integer> data)      { algorithm.sort(data); }
}
// Exemple JDK : Collections.sort(players, Comparator.comparing(Player::getScore));`}
    />

    <CourseBlock title="Objet nul : fournir un substitut typé qui « ne fait rien »">
      <p>
        Lorsqu’un collaborateur est facultatif (<code>Service → [0,1] log : Log</code>), le{' '}
        <strong>patron Objet nul</strong> fournit une implémentation neutre (<code>NullLog</code>,{' '}
        <code>NullCustomer</code>, <code>Collections.EMPTY_LIST</code>) qui élimine tous les{' '}
        <code>if (log != null)</code>. <strong>Limite piège :</strong>{' '}
        <Cloze active={cloze}>
          un objet nul reste toujours nul et ne peut jamais se transformer plus tard en collaborateur réel
        </Cloze>
        . Souvent combiné avec <strong>Singleton</strong> ; alternative moderne Java 8+ : <code>Optional&lt;T&gt;</code>.
      </p>
    </CourseBlock>

    <WorkedExample
      title="Objet nul en pratique : CustomerFactory, OpenJDK Collections.EMPTY_LIST et Optional"
      prompt="Comparer `NullCustomer`, `OpenJDK EmptyList` (Singleton + Objet nul) et `Optional<Customer>` (Cours 4.3)."
    >
      <CodeBlock
        label="NullCustomer, OpenJDK EmptyList et alternative Optional"
        langColor="text-amber-200"
        code={`// 1) NullCustomer (comportement par défaut neutre)
public class NullCustomer extends AbstractCustomer {
    @Override public String getName() { return "Not Available in Customer Database"; }
    @Override public boolean isNil()  { return true; }
}

// 2) OpenJDK java.util.Collections : EmptyList (Singleton + Objet nul)
public static final List EMPTY_LIST = new EmptyList<>();
private static class EmptyList<E> extends AbstractList<E> {
    public int size() { return 0; }
    public boolean isEmpty() { return true; }
    public void clear() {}
    public boolean contains(Object obj) { return false; }
    public boolean containsAll(Collection<?> c) { return c.isEmpty(); } // subtilité !
}

// 3) Alternative Java 8+ : Optional<Customer>
CustomerFactory.find("Bob").ifPresent(System.out::println);`}
      />
    </WorkedExample>

    {/* 03 : Commande & Itérateur */}
    <SectionHeading
      id="g6-command-iterator"
      num="03"
      title="Patron Commande (Lambdas et Macros) et Patron Itérateur"
      subtitle="Réifier une action en objet (Undo, file, Macro) et parcourir un agrégat sans exposer sa structure."
    />

    <WorkedExample
      title="Commande en Java 7 contre Java 8+ : Macro, lambdas et références de méthode"
      prompt="Comparer les 3 syntaxes Java permettant d’enregistrer `editor.open()` dans une `Macro` (Commande + Composite)."
    >
      <CodeBlock
        label="Macro.java et les 3 syntaxes (Cours 5.3)"
        langColor="text-indigo-200"
        code={`public class Macro {
    private final List<Command> cmds = new ArrayList<>();
    public void addCommand(Command cmd) { cmds.add(cmd); }
    public void run() { cmds.forEach(Command::execute); }
}

macro.addCommand(new Command() { public void execute() { editor.open(); } }); // Java 7
macro.addCommand(() -> editor.open());                                        // Lambda
macro.addCommand(editor::open);                                               // Réf. méthode
// Dans le JDK : Executor (Invoker) → Runnable (Command) ← Thread / TimerTask`}
      />
    </WorkedExample>

    <SheetTable
      headers={['Aspect du patron Itérateur', 'Explication détaillée (Cours 5.1)']}
      rows={[
        [
          <strong>Itérateur externe vs interne</strong>,
          <Cloze key="it1" active={cloze}>
            Externe (<code>while (it.hasNext())</code>) : le client pilote le pas (facile de comparer 2 collections).
            Interne (<code>forEach</code>, <code>select/forAll/collect</code>) : la collection contrôle le parcours
            (plus simple à utiliser et idéal sur un Composite récursif).
          </Cloze>,
        ],
        [
          <strong>Fail-fast (<code>modCount</code>)</strong>,
          <Cloze key="it2" active={cloze}>
            La collection incrémente <code>modCount</code> à chaque modification ; l’itérateur copie cette valeur à sa
            création et lève <code>ConcurrentModificationException</code> au moindre écart.
          </Cloze>,
        ],
        [
          <strong>Accès privilégié &amp; NullIterator</strong>,
          'En Java, l’itérateur est souvent une classe interne (équivalent de friend en C++). Un NullIterator renvoie toujours isDone() == true pour éviter les cas limites sur les feuilles d’un Composite.',
        ],
      ]}
    />

    {/* 04 : Double Dispatch */}
    <SectionHeading
      id="g6-dispatch"
      num="04"
      title="Simple Dispatch en Java contre Patron Double Dispatch (TD 3.6.1)"
      subtitle="Pourquoi Java choisit les surcharges au type statique et comment MoneyBag le contourne en 2 appels."
    />

    <CourseBlock title="Comprendre la limite du simple dispatch en Java">
      <p>
        En Java, la liaison dynamique ne s’effectue que sur le <strong>receveur</strong> de l’appel. La surcharge des
        paramètres est résolue à la compilation selon leur <strong>type statique</strong> : avec{' '}
        <code>Graphic gb = new Shape();</code>, <code>d.display(gb)</code> appelle <code>display(Graphic)</code> et
        non <code>display(Shape)</code>.
      </p>
    </CourseBlock>

    <CodeBlock
      label="Double Dispatch en Java : Money / SingleMoney / MoneyBag (TD 3.6.1)"
      langColor="text-emerald-200"
      code={`public interface Money {
    Money add(Money other);
    Money addSingleMoney(SingleMoney m);   // couplage montant vers les implémentations !
    Money addMoneyBag(MoneyBag bag);
}

public class MoneyBag implements Money {
    @Override public Money add(Money other) {
        return other.addMoneyBag(this);    // 2e liaison dynamique : other devient receveur !
    }
    // ...
}`}
    />

    <Callout type="trap" title="Défaut architectural majeur du Double Dispatch (TD 3.6.1)">
      <p>
        <Cloze active={cloze}>
          L’interface <code>Money</code> doit déclarer une méthode spécifique par classe concrète (
          <code>addSingleMoney</code>, <code>addMoneyBag</code>) : l’interface dépend alors de ses propres
          implémentations
        </Cloze>
        , ce qui rend pénible l’ajout d’un troisième type de monnaie.
      </p>
    </Callout>

    {/* 05 : Tableau Faux-Amis Comportementaux */}
    <SectionHeading
      id="g6-comparatif"
      num="05"
      title="Synthèse examen : distinguer les faux-amis comportementaux en 5 secondes"
      subtitle="Le tableau réflexe pour trancher entre État, Stratégie, Template Method, Commande et Objet nul."
    />

    <SheetTable
      headers={['Patron', 'Mécanisme clé', 'Qui décide du changement ?', 'Indice décisif en énoncé']}
      rows={[
        [
          <strong>Stratégie</strong>,
          'Composition (algorithme entier)',
          'Le client injecte la stratégie (setAlgorithm / Comparator).',
          '« Changer d’algorithme à l’exécution (tri, export, calcul) »',
        ],
        [
          <strong>État</strong>,
          'Composition (objet état courant)',
          'L’objet lui-même / ses états déclenchent des transitions d’automate.',
          '« Comportement change selon cycle de vie (TCP, Offline/Online) »',
        ],
        [
          <strong>Template Method</strong>,
          'HÉRITAGE (squelette + hooks)',
          'Figé par la sous-classe choisie à la compilation.',
          '« Ordre d’étapes fixe en super-classe + crochets do... redéfinis »',
        ],
        [
          <strong>Commande</strong>,
          'Réification d’une action (execute)',
          'L’Invoker exécute / met en file / annule sans connaître le Receiver.',
          '« File d’actions, Macro, Undo/Redo, Runnable, lambdas »',
        ],
        [
          <strong>Objet nul</strong>,
          'Substitut neutre de même interface',
          'Fourni à la place de null (souvent Singleton).',
          '« Supprimer les if (x != null) grâce à une valeur nulle typée »',
        ],
      ]}
    />

    <MiniExercise
      title="Tracer un Double Dispatch et choisir les interfaces fonctionnelles Java"
      prompt={
        <p>
          1) Avec <code>Money m1 = new SingleMoney(15, "EUR");</code> et{' '}
          <code>Money m2 = new SingleMoney(5, "GBP");</code>, quelles méthodes sont invoquées au 1er puis au 2e
          dispatch de <code>m1.add(m2)</code> ?
          <br />
          2) Quelles interfaces de <code>java.util.function</code> correspondent à <code>select</code>,{' '}
          <code>forAll</code>, <code>forEach</code> et <code>collect</code> (TD 3.6.3) ?
        </p>
      }
      solution={
        <div className="space-y-1.5">
          <p>
            1) 1er dispatch (receveur <code>m1</code>) : <code>SingleMoney.add(Money)</code> appelle{' '}
            <code>m2.addSingleMoney(this)</code>. 2e dispatch (receveur <code>m2</code>) :{' '}
            <code>SingleMoney.addSingleMoney(SingleMoney)</code> crée un <code>MoneyBag</code> (devises distinctes).
          </p>
          <p>
            2) <code>select</code> &amp; <code>forAll</code> → <code>Predicate&lt;T&gt;</code> · <code>forEach</code>{' '}
            → <code>Consumer&lt;T&gt;</code> · <code>collect</code> → <code>Function&lt;T, R&gt;</code>.
          </p>
        </div>
      }
    />
  </div>
);
