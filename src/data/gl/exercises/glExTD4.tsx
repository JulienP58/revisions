import { ExCode, ResultBanner } from '../../exercises/exPrimitives';
import { GlWorkedExercise } from './glExTypes';

export const GL_EX_TD4: GlWorkedExercise[] = [
  {
    id: 'gl-ex-361',
    group: 'td36',
    moduleId: 'g6',
    ref: 'TD 3.6.1',
    title: 'Double Dispatch : trace Display.main() & Money / SingleMoney / MoneyBag',
    prompt: (
      <div className="space-y-2.5">
        <p>
          On considère la classe <code className="font-mono">Shape extends Graphic</code> ainsi qu’une classe{' '}
          <code className="font-mono">Display</code> surchargeant <code className="font-mono">display(Graphic)</code>{' '}
          et <code className="font-mono">display(Shape)</code> :
        </p>
        <ExCode
          label="Display.main() — Test de liaison statique vs dynamique"
          color="text-rose-200"
          code={`Graphic ga = new Graphic();
Graphic gb = new Shape();
Shape   s  = new Shape();

Display d = new Display();
d.display(ga);
d.display(gb);
d.display(s);`}
        />
        <ol className="list-decimal pl-5 space-y-1">
          <li>
            Prédire la sortie exacte de <code className="font-mono">Display.main()</code> et expliquer pourquoi en
            termes de liaison statique et dynamique en Java (<em>Simple Dispatch</em>).
          </li>
          <li>
            Implémenter l’interface <code className="font-mono">Money</code> (<code className="font-mono">add</code>,{' '}
            <code className="font-mono">addSingleMoney</code>, <code className="font-mono">addMoneyBag</code>) ainsi
            que les deux classes <strong>immuables</strong> <code className="font-mono">SingleMoney</code> (2
            constructeurs) et <code className="font-mono">MoneyBag</code> (3 constructeurs) en appliquant le patron{' '}
            <strong>Double Dispatch</strong> afin d’additionner des montants sans aucun{' '}
            <code className="font-mono">instanceof</code>.
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Réponse à Display.main() (Simple Dispatch Java)',
        body: (
          <div className="space-y-2">
            <ExCode
              label="Sortie exacte de Display.main()"
              color="text-amber-300"
              code={`Displaying a Graphic   // d.display(ga) -> type statique Graphic
Displaying a Graphic   // d.display(gb) -> PIÈGE ! type statique Graphic (même si instance Shape)
Displaying a Shape     // d.display(s)  -> type statique Shape`}
            />
            <p>
              <strong>Pourquoi ?</strong> En Java (comme en C++), le choix d’une méthode surchargée dépend du{' '}
              <strong>type dynamique du receveur</strong> (<code className="font-mono">d</code>), mais uniquement du{' '}
              <strong>type statique (déclaré) des arguments</strong>. Comme <code className="font-mono">gb</code> est
              déclaré <code className="font-mono">Graphic</code>, le compilateur lie <code className="font-mono">d.display(gb)</code>{' '}
              à <code className="font-mono">display(Graphic)</code> !
            </p>
          </div>
        ),
      },
      {
        title: '2. Interface Money & Classe immuable SingleMoney',
        body: (
          <ExCode
            label="Money.java & SingleMoney.java"
            code={`public interface Money {
    Money add(Money amount);
    Money addSingleMoney(SingleMoney m);
    Money addMoneyBag(MoneyBag bag);
}

public final class SingleMoney implements Money {
    private final int amount;
    private final String currency;

    // Constructeur 1 : montant + devise
    public SingleMoney(int amount, String currency) {
        this.amount = amount;
        this.currency = Objects.requireNonNull(currency, "Currency must not be null");
    }

    // Constructeur 2 : somme de deux SingleMoney de MÊME devise
    public SingleMoney(SingleMoney m1, SingleMoney m2) {
        Objects.requireNonNull(m1); Objects.requireNonNull(m2);
        if (!m1.currency.equals(m2.currency)) {
            throw new IllegalArgumentException("Currencies must match");
        }
        this.amount = Math.addExact(m1.amount, m2.amount);
        this.currency = m1.currency;
    }

    public int amount() { return amount; }
    public String currency() { return currency; }

    @Override
    public Money add(Money other) {
        return Objects.requireNonNull(other).addSingleMoney(this); // 2e dispatch !
    }

    @Override
    public Money addSingleMoney(SingleMoney other) {
        if (this.currency.equals(other.currency)) {
            return new SingleMoney(this, other); // ex. 15€ + 5€ = 20€
        }
        return new MoneyBag(this, other);        // ex. 15€ + 5£ = {15€, 5£}
    }

    @Override
    public Money addMoneyBag(MoneyBag bag) {
        return new MoneyBag(bag, this);          // ex. 15€ + {15€, 5£} = {30€, 5£}
    }
}`}
          />
        ),
      },
      {
        title: '3. Classe immuable MoneyBag (3 constructeurs + Double Dispatch)',
        body: (
          <div className="space-y-2.5">
            <ExCode
              label="MoneyBag.java — Immuable (Map non modifiable devise → SingleMoney)"
              code={`public final class MoneyBag implements Money {
    private final Map<String, SingleMoney> monies; // Map immuable (Map.copyOf)

    // Constructeur a : deux monnaies simples
    public MoneyBag(SingleMoney m1, SingleMoney m2) {
        Map<String, SingleMoney> tmp = new LinkedHashMap<>();
        appendTo(tmp, m1);
        appendTo(tmp, m2);
        this.monies = Map.copyOf(tmp);
    }

    // Constructeur b : un porte-monnaie et une monnaie simple
    public MoneyBag(MoneyBag bag, SingleMoney m) {
        Map<String, SingleMoney> tmp = new LinkedHashMap<>(bag.monies);
        appendTo(tmp, m);
        this.monies = Map.copyOf(tmp);
    }

    // Constructeur c : deux porte-monnaies
    public MoneyBag(MoneyBag b1, MoneyBag b2) {
        Map<String, SingleMoney> tmp = new LinkedHashMap<>(b1.monies);
        for (SingleMoney m : b2.monies.values()) appendTo(tmp, m);
        this.monies = Map.copyOf(tmp);
    }

    private static void appendTo(Map<String, SingleMoney> map, SingleMoney m) {
        Objects.requireNonNull(m);
        map.merge(m.currency(), m, SingleMoney::new); // fusionne si même devise !
    }

    @Override
    public Money add(Money amount) {
        return Objects.requireNonNull(amount).addMoneyBag(this); // 2e dispatch !
    }

    @Override
    public Money addSingleMoney(SingleMoney m) {
        return new MoneyBag(this, m);
    }

    @Override
    public Money addMoneyBag(MoneyBag bag) {
        return new MoneyBag(this, bag);
    }

    public Collection<SingleMoney> monies() { return monies.values(); }
}`}
            />
            <ResultBanner>
              Vérification : <code className="font-mono">15€ + 5€ = SingleMoney(20€)</code> ·{' '}
              <code className="font-mono">15€ + 5£ = MoneyBag({'{15€, 5£}'})</code> ·{' '}
              <code className="font-mono">15€ + {'{15€, 5£}'} = MoneyBag({'{30€, 5£}'})</code> ·{' '}
              <code className="font-mono">{'{5€, 5£}'} + {'{10€, 10£}'} = MoneyBag({'{15€, 15£}'})</code> — zéro{' '}
              <code className="font-mono">instanceof</code> !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'gl-ex-362',
    group: 'td36',
    moduleId: 'g6',
    ref: 'TD 3.6.2',
    title: 'Patron État : machine à états Connection (Offline / Online)',
    prompt: (
      <div className="space-y-2">
        <p>
          On modélise une classe <code className="font-mono">Connection</code> dotée de cinq opérations :{' '}
          <code className="font-mono">connect()</code>, <code className="font-mono">disconnect()</code>,{' '}
          <code className="font-mono">setAvailable()</code>, <code className="font-mono">setFreeForChat()</code> et{' '}
          <code className="font-mono">setNotAvailable()</code>. Son état initial est{' '}
          <code className="font-mono">Offline</code> ; lors d’un appel à <code className="font-mono">connect()</code>,
          elle entre dans le super-état <code className="font-mono">Online</code> composé de trois sous-états :{' '}
          <code className="font-mono">Available</code> (sous-état initial dans <code className="font-mono">Online</code>),{' '}
          <code className="font-mono">FreeForChat</code> et <code className="font-mono">NotAvailable</code>.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Dessiner le diagramme de classes UML mettant en œuvre le patron <strong>État (State)</strong> avec factorisation du super-état <code className="font-mono">Online</code>.</li>
          <li>
            Implémenter en Java <code className="font-mono">Connection</code>, l’interface{' '}
            <code className="font-mono">ConnectionState</code> et l’ensemble des classes d’état (en partageant les
            états sans attribut comme Singletons).
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Diagramme de classes UML restauré (Hiérarchie OnlineState)',
        body: (
          <div className="rounded-xl border border-indigo-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 overflow-x-auto">
            <svg viewBox="0 0 650 205" className="w-full max-w-2xl mx-auto h-auto">
              {/* Connection */}
              <rect x="15" y="25" width="145" height="62" rx="5" className="fill-indigo-50 dark:fill-indigo-950/50 stroke-indigo-600" strokeWidth="1.5" />
              <text x="87" y="42" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-xs font-bold">Connection</text>
              <line x1="15" y1="48" x2="160" y2="48" className="stroke-indigo-300 dark:stroke-indigo-800" strokeWidth="1" />
              <text x="23" y="62" className="fill-slate-600 dark:fill-slate-300 font-mono text-[9px]">- state : ConnectionState</text>
              <text x="23" y="76" className="fill-slate-600 dark:fill-slate-300 font-mono text-[9px]">+ connect(), disconnect()...</text>

              {/* Association */}
              <line x1="160" y1="56" x2="255" y2="56" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.5" />
              <text x="208" y="48" textAnchor="middle" className="fill-slate-500 font-mono text-[9px]">1 state</text>

              {/* ConnectionState */}
              <rect x="255" y="20" width="180" height="70" rx="5" className="fill-rose-50 dark:fill-rose-950/50 stroke-rose-600" strokeWidth="1.5" />
              <text x="345" y="36" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 font-mono text-[9px]">&laquo;interface&raquo;</text>
              <text x="345" y="50" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-xs font-bold italic">ConnectionState</text>
              <line x1="255" y1="56" x2="435" y2="56" className="stroke-rose-300 dark:stroke-rose-800" strokeWidth="1" />
              <text x="263" y="70" className="fill-slate-600 dark:fill-slate-300 font-mono text-[9px]">connect(c), disconnect(c)</text>
              <text x="263" y="83" className="fill-slate-600 dark:fill-slate-300 font-mono text-[9px]">setAvailable/Free/NotAvail(c)</text>

              {/* Inheritance lines from ConnectionState */}
              <line x1="345" y1="102" x2="345" y2="118" className="stroke-rose-500" strokeWidth="1.4" />
              <polygon points="345,90 339,102 351,102" className="fill-white dark:fill-slate-900 stroke-rose-500" strokeWidth="1.4" />
              <line x1="175" y1="118" x2="495" y2="118" className="stroke-rose-500" strokeWidth="1.4" />
              <line x1="175" y1="118" x2="175" y2="136" className="stroke-rose-500" strokeWidth="1.4" />
              <line x1="495" y1="118" x2="495" y2="136" className="stroke-rose-500" strokeWidth="1.4" />

              {/* OfflineState */}
              <rect x="115" y="136" width="120" height="36" rx="5" className="fill-slate-100 dark:fill-slate-800 stroke-slate-500" strokeWidth="1.4" />
              <text x="175" y="158" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-xs font-bold">OfflineState</text>

              {/* abstract OnlineState */}
              <rect x="425" y="136" width="140" height="36" rx="5" className="fill-emerald-50 dark:fill-emerald-950/50 stroke-emerald-600" strokeWidth="1.4" />
              <text x="495" y="158" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 font-mono text-xs font-bold italic">OnlineState</text>

              {/* Subclasses note */}
              <text x="495" y="194" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 font-mono text-[10px] font-bold">
                ▲ AvailableState · FreeForChatState · NotAvailableState
              </text>
            </svg>
          </div>
        ),
      },
      {
        title: '2. Implémentation complète : Connection, ConnectionState & États (partageables)',
        body: (
          <div className="space-y-2.5">
            <ExCode
              label="Connection.java & hiérarchie ConnectionState"
              code={`public class Connection {
    private ConnectionState state = OfflineState.INSTANCE; // État initial [*] -> Offline

    void setState(ConnectionState next) { this.state = Objects.requireNonNull(next); }
    public ConnectionState getState() { return state; }

    public void connect()         { state.connect(this); }
    public void disconnect()      { state.disconnect(this); }
    public void setAvailable()    { state.setAvailable(this); }
    public void setFreeForChat()  { state.setFreeForChat(this); }
    public void setNotAvailable() { state.setNotAvailable(this); }
}

public interface ConnectionState {
    default void connect(Connection c)         { throw new IllegalStateException("Already online"); }
    default void disconnect(Connection c)      { throw new IllegalStateException("Already offline"); }
    default void setAvailable(Connection c)    { throw new IllegalStateException("Must be online"); }
    default void setFreeForChat(Connection c)  { throw new IllegalStateException("Must be online"); }
    default void setNotAvailable(Connection c) { throw new IllegalStateException("Must be online"); }
}

// États sans propriétés -> instances partageables (Singletons) !
public final class OfflineState implements ConnectionState {
    public static final OfflineState INSTANCE = new OfflineState();
    private OfflineState() {}
    @Override public void connect(Connection c) {
        c.setState(AvailableState.INSTANCE); // [*] -> Available à l'entrée dans Online !
    }
}

public abstract class OnlineState implements ConnectionState {
    @Override public void disconnect(Connection c)      { c.setState(OfflineState.INSTANCE); }
    @Override public void setAvailable(Connection c)    { c.setState(AvailableState.INSTANCE); }
    @Override public void setFreeForChat(Connection c)  { c.setState(FreeForChatState.INSTANCE); }
    @Override public void setNotAvailable(Connection c) { c.setState(NotAvailableState.INSTANCE); }
}

public final class AvailableState extends OnlineState {
    public static final AvailableState INSTANCE = new AvailableState();
    private AvailableState() {}
}
public final class FreeForChatState extends OnlineState {
    public static final FreeForChatState INSTANCE = new FreeForChatState();
    private FreeForChatState() {}
}
public final class NotAvailableState extends OnlineState {
    public static final NotAvailableState INSTANCE = new NotAvailableState();
    private NotAvailableState() {}
}`}
            />
            <ResultBanner>
              Les transitions communes de <code className="font-mono">Online</code> sont factorisées dans{' '}
              <code className="font-mono">OnlineState</code>, et chaque état sans champ est partagé en Singleton entre
              toutes les connexions !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'gl-ex-363',
    group: 'td36',
    moduleId: 'g6',
    ref: 'TD 3.6.3',
    title: 'Itérateurs internes sur Collection : select, forAll, forEach & collect',
    prompt: (
      <div className="space-y-2">
        <p>
          On souhaite enrichir <code className="font-mono">Collection&lt;T&gt;</code> avec quatre{' '}
          <strong>itérateurs internes</strong> :
        </p>
        <ul className="list-disc pl-5 space-y-0.5">
          <li><code className="font-mono">select</code> : renvoie les éléments vérifiant un prédicat donné ;</li>
          <li><code className="font-mono">forAll</code> : teste si tous les éléments vérifient un prédicat ;</li>
          <li><code className="font-mono">forEach</code> : exécute une action sur chaque élément ;</li>
          <li><code className="font-mono">collect</code> : applique une transformation à chaque élément et renvoie une nouvelle collection de même taille (potentiellement d’un autre type).</li>
        </ul>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Proposer les quatre signatures Java en utilisant les interfaces fonctionnelles du JDK.</li>
          <li>Proposer une architecture propre pour étendre toutes les classes qui implémentent <code className="font-mono">Collection</code> sans modifier le JDK.</li>
          <li>Implémenter les quatre méthodes et illustrer leur usage par des exemples concrets.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Signatures avec java.util.function & stratégie d’extension',
        body: (
          <div className="space-y-2">
            <ul className="list-disc pl-5 space-y-1">
              <li><code className="font-mono">Collection&lt;T&gt; select(Predicate&lt;? super T&gt; predicate)</code></li>
              <li><code className="font-mono">boolean forAll(Predicate&lt;? super T&gt; predicate)</code></li>
              <li><code className="font-mono">void forEach(Consumer&lt;? super T&gt; action)</code> (déjà présent via <code className="font-mono">Iterable</code> !)</li>
              <li><code className="font-mono">&lt;R&gt; Collection&lt;R&gt; collect(Function&lt;? super T, ? extends R&gt; mapper)</code></li>
            </ul>
            <p>
              <strong>Comment étendre toutes les implémentations de <code className="font-mono">Collection</code> ?</strong>{' '}
              Comme on ne peut pas modifier <code className="font-mono">java.util.Collection</code> dans le JDK, la
              solution la plus souple combine une <strong>sous-interface avec méthodes <code className="font-mono">default</code></strong>{' '}
              (<code className="font-mono">RichCollection&lt;T&gt; extends Collection&lt;T&gt;</code>) ET le patron{' '}
              <strong>Décorateur</strong> (<code className="font-mono">RichCollectionDecorator&lt;T&gt;</code>) qui peut
              envelopper n’importe quelle <code className="font-mono">ArrayList</code>, <code className="font-mono">HashSet</code>, etc. !
            </p>
          </div>
        ),
      },
      {
        title: '2. Implémentation des 4 méthodes & exemples avec lambdas Java 8+',
        body: (
          <div className="space-y-2.5">
            <ExCode
              label="RichCollection.java (sous-interface default) + Décorateur + Exemples"
              code={`import java.util.*;
import java.util.function.*;

public interface RichCollection<T> extends Collection<T> {

    default Collection<T> select(Predicate<? super T> predicate) {
        Objects.requireNonNull(predicate);
        Collection<T> result = new ArrayList<>();
        for (T element : this) {
            if (predicate.test(element)) result.add(element);
        }
        return result;
    }

    default boolean forAll(Predicate<? super T> predicate) {
        Objects.requireNonNull(predicate);
        for (T element : this) {
            if (!predicate.test(element)) return false; // court-circuit !
        }
        return true;
    }

    @Override
    default void forEach(Consumer<? super T> action) {
        Objects.requireNonNull(action);
        for (T element : this) {
            action.accept(element);
        }
    }

    default <R> Collection<R> collect(Function<? super T, ? extends R> mapper) {
        Objects.requireNonNull(mapper);
        Collection<R> result = new ArrayList<>(this.size());
        for (T element : this) {
            result.add(mapper.apply(element));
        }
        return result;
    }
}

// Exemples d'utilisation (en enveloppant n'importe quelle Collection avec un Décorateur) :
RichCollection<String> words = new RichCollectionDecorator<>(List.of("java", "go", "ocaml", "rust"));
Collection<String> longWords = words.select(w -> w.length() >= 4); // ["java", "ocaml", "rust"]
boolean allNonEmpty          = words.forAll(w -> !w.isEmpty());    // true
Collection<Integer> lengths  = words.collect(String::length);      // [4, 2, 5, 4]
words.forEach(System.out::println);`}
            />
            <ResultBanner>
              En Java standard, ces 4 itérateurs internes existent aujourd’hui dans l’API Stream :{' '}
              <code className="font-mono">filter</code> (= <code className="font-mono">select</code>),{' '}
              <code className="font-mono">allMatch</code> (= <code className="font-mono">forAll</code>),{' '}
              <code className="font-mono">forEach</code> et <code className="font-mono">map</code> (= <code className="font-mono">collect</code>) !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
];
