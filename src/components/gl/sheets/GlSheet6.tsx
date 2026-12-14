import React from 'react';
import {
  Callout,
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
    <StateAndDispatchSvg />

    {/* 01 : État & Template Method */}
    <SectionHeading
      id="g6-state-template"
      num="01"
      title="Patron État (State) et Patron Méthode Patron (Template Method)"
      subtitle="Remplacer les machines à états remplies de switch et factoriser un squelette d’algorithme."
    />

    <CourseBlock title="Isoler les comportements dépendants d’un état interne">
      <p>
        Lorsqu’un objet comme une connexion <code>TCP/IP</code> ou la classe <code>Connection</code> du TD 3.6.2 change
        complètement de comportement selon son état courant (<code>Open</code>, <code>Close</code>, <code>Idle</code>,{' '}
        ou <code>Offline</code> / <code>Online</code>), une implémentation naïve finit par dupliquer les mêmes blocs{' '}
        <code>if</code> ou <code>switch</code> dans chacune de ses méthodes.
      </p>
      <p>
        Le <strong>patron État</strong> (aussi appelé <em>Objects for States</em> ou <em>Envelope-Letter</em>) supprime
        ces conditionnelles en représentant chaque état possible par une classe dédiée. L’objet contexte conserve une
        référence vers son état courant et lui délègue systématiquement ses opérations.
      </p>
    </CourseBlock>

    <KeyPointsList
      title="Points clés des patrons État et Template Method"
      items={[
        {
          lead: 'Qui déclenche les transitions dans le patron État ?',
          text: 'Elles peuvent être gérées soit par le contexte (ce qui reste moins robuste lorsque les états se multiplient), soit directement par les classes d’état elles-mêmes qui connaissent alors le contexte pour le faire changer d’état.',
        },
        {
          lead: 'Partage et création des états',
          text: (
            <>
              Les états peuvent être créés à l’initialisation du contexte ou à la demande (paresseusement). De plus,{' '}
              <Cloze active={cloze}>
                les instances d’état peuvent être partagées entre plusieurs contextes si elles ne possèdent pas de
                propriétés propres
              </Cloze>{' '}
              (combinaison État + Singleton ou Flyweight).
            </>
          ),
        },
        {
          lead: 'Template Method et crochets (hooks)',
          text: (
            <>
              Brique fondamentale des frameworks orientés objet, la méthode patron fixe le <strong>squelette</strong>{' '}
              d’un algorithme dans une super-classe (comme <code>Application.openDocument()</code>) et délègue certaines
              étapes variables, appelées <strong>crochets</strong> (<code>canOpenDocument()</code>,{' '}
              <code>doCreateDocument()</code>, <code>doRead()</code>), aux sous-classes. Par convention (issue de
              MacApp), on préfixe souvent ces crochets par <code>Do-</code> et l’on veille à{' '}
              <Cloze active={cloze}>minimiser le nombre d’opérations primitives à redéfinir</Cloze>.
            </>
          ),
        },
      ]}
    />

    {/* 02 : Stratégie & Objet nul (Cours 4.2 & 4.3) */}
    <SectionHeading
      id="g6-strategy-null"
      num="02"
      title="Patron Stratégie (Strategy) et Patron Objet nul (Null Object)"
      subtitle="Rendre des algorithmes interchangeables à l’exécution et éliminer définitivement les tests null."
    />

    <CourseBlock title="Stratégie : encapsuler une famille d’algorithmes interchangeables">
      <p>
        Imaginez une classe <code>SortedList</code> qui doit pouvoir trier ses éléments tantôt par tri à bulles, tantôt
        par tri rapide ou tri fusion, et pouvoir <strong>changer d’algorithme pendant l’exécution</strong>. Plutôt que
        de sous-classer <code>SortedList</code> ou d’empiler des conditions, le <strong>patron Stratégie</strong>{' '}
        encapsule chaque algorithme dans une classe implémentant une interface commune (<code>SortAlgorithm</code>) et
        relie le contexte à la stratégie par composition (<code>setAlgorithm()</code>).
      </p>
      <p>
        Le patron Stratégie supprime les longues conditionnelles et constitue une alternative souple à l’héritage. En
        contrepartie,{' '}
        <Cloze active={cloze}>
          le client doit connaître les différences entre les stratégies disponibles pour choisir la bonne
        </Cloze>
        , il existe un léger surcoût de communication entre le contexte et la stratégie, et le nombre total d’objets
        augmente. En C++, des <strong>templates de classes</strong> permettent parfois de configurer une stratégie dès
        la compilation. Dans l’écosystème Java, les deux exemples phares du cours sont{' '}
        <Cloze active={cloze}>
          <strong><code>java.util.Comparator</code></strong> (utilisé par <code>Collections.sort/min/max</code>) et{' '}
          <strong><code>javax.servlet.http.HttpServlet</code></strong> (avec <code>HttpServletRequest</code> et{' '}
          <code>HttpServletResponse</code>)
        </Cloze>
        .
      </p>
    </CourseBlock>

    <CourseBlock title="Objet nul : fournir un substitut typé qui ne fait rien">
      <p>
        Lorsqu’un service possède un collaborateur facultatif — par exemple une association{' '}
        <code>Service → [0,1] log : Log</code> — chaque appel oblige le client à tester <code>if (log != null)</code>{' '}
        avant d’utiliser l’objet. Le <strong>patron Objet nul</strong> (décrit par Bobby Woolf en 1996, puis Panu
        Viljamaa en 1997, Jeffery Walker en 2002 et Kevlin Henney en 2003) résout ce problème en introduisant une
        implémentation concrète <code>NullCollaborator</code> qui partage exactement la même interface mais fournit un
        comportement neutre (« ne fait rien » ou valeur par défaut).
      </p>
    </CourseBlock>

    <KeyPointsList
      title="Avantages, limites et combinaisons du patron Objet nul (Cours 4.3)"
      items={[
        {
          lead: 'Avantages majeurs',
          text: (
            <>
              Le code client est débarrassé des vérifications de nullité répétitives, le comportement neutre est
              encapsulé et réutilisable, et l’on dispose de{' '}
              <Cloze active={cloze}>
                <strong>valeurs nulles typées</strong>
              </Cloze>
              . Si plusieurs façons de « ne rien faire » existent, plusieurs classes nulles peuvent même coexister.
            </>
          ),
        },
        {
          lead: 'Trois limites à connaître',
          text: (
            <>
              Ce patron peut obliger à créer une classe nulle pour chaque classe abstraite ; il devient difficile à
              appliquer si les clients ne s’accordent pas sur le sens de « ne rien faire » ; enfin,{' '}
              <Cloze active={cloze}>
                un objet nul reste définitivement un collaborateur nul et ne peut pas se transformer ultérieurement en
                collaborateur réel
              </Cloze>
              .
            </>
          ),
        },
        {
          lead: 'Combinaisons et alternative Java 8+',
          text: 'Comme il ne possède pas d’état propre, un Objet nul est très souvent implémenté en Singleton ; il peut aussi jouer le rôle d’une Stratégie ou d’un État particulier. En Java moderne, la classe Optional<T> offre une alternative qui rend l’absence explicite dans le type.',
        },
      ]}
    />

    <WorkedExample
      title="Objet nul en pratique : CustomerFactory, OpenJDK Collections.EMPTY_LIST et Optional"
      prompt={
        <p>
          Montrer comment <code>NullCustomer</code> et la classe interne <code>EmptyList</code> d’OpenJDK éliminent les
          tests <code>null</code>, puis comparer cette approche avec l’alternative <code>Optional&lt;Customer&gt;</code>{' '}
          (Cours 4.3).
        </p>
      }
    >
      <CodeBlock
        label="NullCustomer, OpenJDK EmptyList (Singleton + Objet nul) et Optional"
        langColor="text-amber-200"
        code={`// 1) Exemple du cours : AbstractCustomer / RealCustomer / NullCustomer
public class NullCustomer extends AbstractCustomer {
    @Override public String getName() { return "Not Available in Customer Database"; }
    @Override public boolean isNil()  { return true; }
}
// CustomerFactory.getCustomer(name) renvoie RealCustomer si le nom est connu, sinon new NullCustomer()

// 2) OpenJDK java.util.Collections : EmptyList (Singleton + Objet nul)
public static final List EMPTY_LIST = new EmptyList<>();
private static class EmptyList<E> extends AbstractList<E> implements RandomAccess, Serializable {
    public int size() { return 0; }
    public boolean isEmpty() { return true; }
    public void clear() {}                       // comportement neutre
    public boolean contains(Object obj) { return false; }
    public boolean containsAll(Collection<?> c) { return c.isEmpty(); }
}

// 3) Alternative Java 8+ : Optional<Customer>
Optional<Customer> customer = CustomerFactory.find("Bob");
customer.ifPresent(each -> System.out.println(each));`}
      />
    </WorkedExample>

    {/* 03 : Commande & Itérateur */}
    <SectionHeading
      id="g6-command-iterator"
      num="03"
      title="Patron Commande (Lambdas et Macros) et Patron Itérateur"
      subtitle="Encapsuler des actions sous forme d’objets et parcourir des collections sans exposer leur structure."
    />

    <CourseBlock title="Réifier une requête avec le patron Commande">
      <p>
        Le <strong>patron Commande</strong> transforme une requête ou une action en un objet autonome disposant d’une
        méthode <code>execute()</code>. L’objet appelant (l’<code>Invoker</code>, comme <code>Executor</code> dans le
        JDK) peut ainsi déclencher des actions (<code>Runnable</code>) sans connaître ni le récepteur réel ni la nature
        précise du traitement. Cette encapsulation permet de mettre des commandes en file d’attente, de les journaliser,
        d’implémenter l’annulation (Undo/Redo) ou de composer plusieurs commandes en une <code>Macro</code> (combinaison
        avec Composite).
      </p>
    </CourseBlock>

    <WorkedExample
      title="Commande en Java 7 contre Java 8+ : Macro, lambdas et références de méthode"
      prompt={
        <p>
          Montrer comment la classe <code>Macro</code> exécute une séquence de commandes et comparer les trois syntaxes
          Java permettant d’y enregistrer l’action <code>editor.open()</code>.
        </p>
      }
    >
      <CodeBlock
        label="Macro.java et les trois syntaxes d’enregistrement (Cours 5.3)"
        langColor="text-indigo-200"
        code={`public class Macro {
    private final List<Command> cmds = new ArrayList<>();
    public void addCommand(Command cmd) { cmds.add(cmd); }
    public void run() { cmds.forEach(Command::execute); }
}

// 1) Java 7 : classe interne anonyme verbeuse
macro.addCommand(new Command() { @Override public void execute() { editor.open(); } });
// 2) Java 8 : expression lambda
macro.addCommand(() -> editor.open());
// 3) Java 8 : référence de méthode
macro.addCommand(editor::open);
// Dans le JDK : Executor (Invoker) → Runnable (Command) ← Thread / TimerTask`}
      />
    </WorkedExample>

    <CourseBlock title="Parcourir uniformément un agrégat avec le patron Itérateur">
      <p>
        Le <strong>patron Itérateur</strong> sépare l’algorithme de parcours de la structure interne d’une collection
        (liste chaînée, tableau, arbre). Il garantit qu’un client peut parcourir n’importe quel agrégat de la même
        manière, voire mener plusieurs parcours simultanés sur la même collection.
      </p>
    </CourseBlock>

    <SheetTable
      headers={['Aspect du patron Itérateur', 'Explication détaillée du cours (Cours 5.1)']}
      rows={[
        [
          <strong>Itérateur externe contre interne</strong>,
          <Cloze active={cloze}>
            Dans un itérateur externe (boucle <code>while (it.hasNext())</code>), c’est le client qui contrôle
            l’avancement, ce qui facilite la comparaison parallèle de deux collections. Dans un itérateur interne (
            <code>forEach</code>, ou <code>select/forAll/collect</code> du TD), la collection contrôle le parcours :
            c’est plus simple à utiliser et particulièrement adapté aux Composites récursifs grâce à la pile d’appels.
          </Cloze>,
        ],
        [
          <strong>Curseur et accès privilégié</strong>,
          'Lorsque l’agrégat porte lui-même l’algorithme de parcours, l’itérateur ne conserve que la position courante et devient un simple curseur. Pour accéder aux champs privés de la collection, on déclare l’itérateur comme classe interne en Java (équivalent de friend en C++).',
        ],
        [
          <strong>Robustesse face aux modifications (modCount)</strong>,
          <Cloze active={cloze}>
            Les collections Java incrémentent un compteur interne <code>modCount</code> à chaque ajout ou suppression.
            L’itérateur copie cette valeur à sa création et vérifie avant chaque pas qu’elle n’a pas changé : en cas
            d’écart, il échoue immédiatement (mécanisme fail-fast).
          </Cloze>,
        ],
        [
          <strong>NullIterator</strong>,
          <Cloze active={cloze}>
            Un <code>NullIterator</code> renvoie toujours <code>isDone() == true</code> (soit{' '}
            <code>hasNext() == false</code>). Il supprime tous les cas particuliers sur les feuilles lors du parcours
            d’un arbre Composite.
          </Cloze>,
        ],
      ]}
    />

    {/* 04 : Double Dispatch */}
    <SectionHeading
      id="g6-dispatch"
      num="04"
      title="Simple Dispatch en Java contre Patron Double Dispatch (TD 3.6.1)"
      subtitle="Pourquoi Java choisit les surcharges statiquement et comment l’addition polymorphe MoneyBag le contourne."
    />

    <CourseBlock title="Comprendre la limite du simple dispatch en Java">
      <p>
        Contrairement à des langages à dispatch multiple comme Julia, Groovy ou C# avec <code>dynamic</code>, Java et
        C++ n’utilisent le polymorphisme dynamique que sur un seul objet : le <strong>receveur</strong> de l’appel.
        Pour choisir entre plusieurs méthodes surchargées portant le même nom (comme <code>display(Graphic)</code> et{' '}
        <code>display(Shape)</code>), le compilateur Java se fonde uniquement sur le <strong>type statique</strong> des
        arguments.
      </p>
      <p>
        Ainsi, avec la déclaration <code>Graphic gb = new Shape();</code>, l’appel <code>d.display(gb)</code> invoque{' '}
        <code>display(Graphic)</code> et non <code>display(Shape)</code>, bien que l’objet en mémoire soit réellement
        une <code>Shape</code>.
      </p>
    </CourseBlock>

    <Callout type="trap" title="Mécanisme et contrepartie du patron Double Dispatch (TD 3.6.1)">
      <p>
        Pour faire dépendre le comportement du type dynamique de <strong>deux</strong> objets (par exemple additionner
        deux <code>Money</code> pouvant être chacune un <code>SingleMoney</code> ou un <code>MoneyBag</code>), on
        effectue <strong>deux appels polymorphes successifs</strong> en inversant les rôles : dans{' '}
        <code>MoneyBag.add(Money amount)</code>, comme on connaît déjà le type réel de <code>this</code> (
        <code>MoneyBag</code>), on appelle <code>return amount.addMoneyBag(this);</code>. Au second appel,{' '}
        <code>amount</code> devient receveur et la JVM résout dynamiquement son type réel !
      </p>
      <p>
        <strong>Inconvénient architectural majeur :</strong>{' '}
        <Cloze active={cloze}>
          l’interface <code>Money</code> doit déclarer des méthodes spécifiques à chaque implémentation (
          <code>addSingleMoney</code> et <code>addMoneyBag</code>), ce qui la rend dépendante de ses propres classes
          concrètes
        </Cloze>
        .
      </p>
    </Callout>

    <MiniExercise
      title="Tracer un Double Dispatch et choisir les interfaces fonctionnelles Java"
      prompt={
        <p>
          1) Avec <code>Money m1 = new SingleMoney(15, "EUR");</code> et{' '}
          <code>Money m2 = new SingleMoney(5, "GBP");</code>, quelles méthodes exactes sont invoquées lors du premier
          puis du second dispatch de <code>m1.add(m2)</code> ?
          <br />
          2) À quelles interfaces fonctionnelles de <code>java.util.function</code> (<code>Predicate</code>,{' '}
          <code>Consumer</code> ou <code>Function</code>) correspondent les itérateurs internes <code>select</code>,{' '}
          <code>forAll</code>, <code>forEach</code> et <code>collect</code> du TD 3.6.3 ?
        </p>
      }
      solution={
        <div className="space-y-1.5">
          <p>
            1) Au premier dispatch (sur le receveur <code>m1</code>), la JVM exécute{' '}
            <code>SingleMoney.add(Money)</code>, qui déclenche <code>m2.addSingleMoney(this)</code>. Au second dispatch
            (sur le receveur <code>m2</code>), elle invoque <code>SingleMoney.addSingleMoney(SingleMoney)</code> : les
            devises étant différentes, un nouveau <code>MoneyBag</code> contenant les deux sommes est retourné.
          </p>
          <p>
            2) <code>select</code> et <code>forAll</code> prennent un <code>Predicate&lt;T&gt;</code>,{' '}
            <code>forEach</code> prend un <code>Consumer&lt;T&gt;</code>, et <code>collect</code> prend une{' '}
            <code>Function&lt;T, R&gt;</code>.
          </p>
        </div>
      }
    />
  </div>
);
