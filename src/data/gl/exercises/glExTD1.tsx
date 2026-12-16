import { ExCode, ResultBanner } from '../../exercises/exPrimitives';
import { GlWorkedExercise } from './glExTypes';

export const GL_EX_TD1: GlWorkedExercise[] = [
  {
    id: 'gl-ex-322',
    group: 'td32',
    moduleId: 'g4',
    ref: 'TD 3.2.2',
    title: 'Écrire une classe mutable : MutableIntWrapper',
    prompt: (
      <div className="space-y-2">
        <p>
          Écrire en Java une classe <strong>mutable</strong>{' '}
          <code className="font-mono">MutableIntWrapper</code> implémentant l’interface{' '}
          <code className="font-mono">MutableInt</code>, qui encapsule un entier modifiable en place et fournit :
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            Accès et modification : <code className="font-mono">get()</code> et{' '}
            <code className="font-mono">set(int)</code>.
          </li>
          <li>
            Opérations arithmétiques en place (retournant <code className="font-mono">this</code>) :{' '}
            <code className="font-mono">add</code>, <code className="font-mono">subtract</code>,{' '}
            <code className="font-mono">multiply</code> et <code className="font-mono">divide</code>.
          </li>
          <li>
            Incrémentation et décrémentation : <code className="font-mono">increment()</code>,{' '}
            <code className="font-mono">incrementAndGet()</code>,{' '}
            <code className="font-mono">getAndIncrement()</code>, ainsi que leurs trois équivalents{' '}
            <code className="font-mono">decrement*</code>.
          </li>
        </ul>
        <p>
          <strong>Exemple attendu :</strong> après <code className="font-mono">eight.add(fifteen);</code>, l’objet{' '}
          <code className="font-mono">eight</code> a été modifié et vérifie{' '}
          <code className="font-mono">eight.get() == 23</code>.
        </p>
      </div>
    ),
    steps: [
      {
        title: '1. Contrat de mutabilité & préconditions',
        body: (
          <p>
            Contrairement à un objet immuable, les opérations arithmétiques modifient le champ privé{' '}
            <code className="font-mono">value</code> <strong>en place</strong> et retournent{' '}
            <code className="font-mono">this</code> pour permettre le chaînage fluide (ex.{' '}
            <code className="font-mono">eight.add(fifteen).multiply(two)</code>). On ajoute des guards défensifs{' '}
            <code className="font-mono">Objects.requireNonNull(other)</code> et une vérification de division par zéro.
          </p>
        ),
      },
      {
        title: '2. Implémentation complète de MutableIntWrapper.java',
        body: (
          <div className="space-y-2.5">
            <ExCode
              label="fr.unantes.sce.mutable.MutableIntWrapper"
              code={`package fr.unantes.sce.mutable;

import java.util.Objects;

public class MutableIntWrapper implements MutableInt {
    private int value;

    public MutableIntWrapper(int initialValue) {
        this.value = initialValue;
    }

    @Override public int get() { return value; }
    @Override public void set(int newValue) { this.value = newValue; }

    @Override
    public MutableInt add(MutableInt other) {
        Objects.requireNonNull(other, "other must not be null");
        this.value += other.get();
        return this;
    }

    @Override
    public MutableInt subtract(MutableInt other) {
        Objects.requireNonNull(other, "other must not be null");
        this.value -= other.get();
        return this;
    }

    @Override
    public MutableInt multiply(MutableInt other) {
        Objects.requireNonNull(other, "other must not be null");
        this.value *= other.get();
        return this;
    }

    @Override
    public MutableInt divide(MutableInt other) {
        Objects.requireNonNull(other, "other must not be null");
        if (other.get() == 0) throw new ArithmeticException("Division by zero");
        this.value /= other.get();
        return this;
    }

    @Override public void increment() { ++value; }
    @Override public int incrementAndGet() { return ++value; } // incrémente PUIS renvoie
    @Override public int getAndIncrement() { return value++; } // renvoie PUIS incrémente

    @Override public void decrement() { --value; }
    @Override public int decrementAndGet() { return --value; }
    @Override public int getAndDecrement() { return value--; }
}`}
            />
            <ResultBanner>
              Distinction clé : <code className="font-mono">++value</code> (pré-incrémentation) pour{' '}
              <code className="font-mono">incrementAndGet()</code> vs <code className="font-mono">value++</code>{' '}
              (post-incrémentation) pour <code className="font-mono">getAndIncrement()</code>.
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'gl-ex-323',
    group: 'td32',
    moduleId: 'g4',
    ref: 'TD 3.2.3',
    title: 'Écrire une classe immuable : ImmutableInt + Guards null & overflow',
    prompt: (
      <div className="space-y-2">
        <p>
          On souhaite concevoir une classe <strong>immuable</strong>{' '}
          <code className="font-mono">ImmutableInt</code> implémentant l’interface générique{' '}
          <code className="font-mono">Immutable&lt;Integer&gt;</code> (méthodes{' '}
          <code className="font-mono">add</code>, <code className="font-mono">subtract</code>,{' '}
          <code className="font-mono">multiply</code>, <code className="font-mono">divide</code> et{' '}
          <code className="font-mono">value()</code>).
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>
            Implémenter la classe <code className="font-mono">ImmutableInt</code> de sorte que{' '}
            <code className="font-mono">one.add(twenty)</code> renvoie une nouvelle instance contenant{' '}
            <code className="font-mono">21</code> tout en laissant{' '}
            <code className="font-mono">one.value() == 1</code> inchangé.
          </li>
          <li>
            Proposer des solutions robustes en Java pour se prémunir contre : (a) un argument{' '}
            <code className="font-mono">null</code> ; (b) un dépassement de capacité (<em>overflow</em>) sur le type{' '}
            <code className="font-mono">int</code>.
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Règles strictes d’immuabilité & réponses à la question 3',
        body: (
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Classe immuable</strong> : déclarer <code className="font-mono">public final class ImmutableInt</code>{' '}
              (non héritable) avec champ <code className="font-mono">private final int value;</code> et aucune méthode
              modifiant <code className="font-mono">value</code> — chaque opération retourne une <strong>nouvelle instance</strong>.
            </li>
            <li>
              <strong>3a. Éviter les arguments null</strong> : guards défensifs{' '}
              <code className="font-mono">Objects.requireNonNull(other)</code> + vérifier aussi{' '}
              <code className="font-mono">Objects.requireNonNull(other.value())</code> (car{' '}
              <code className="font-mono">Immutable&lt;Integer&gt;.value()</code> renvoie un <code className="font-mono">Integer</code>{' '}
              qui peut valoir <code className="font-mono">null</code> !), complétés par des annotations JSpecify{' '}
              <code className="font-mono">@NotNull</code>.
            </li>
            <li>
              <strong>3b. Éviter l’overflow</strong> : utiliser{' '}
              <code className="font-mono">Math.addExact</code>, <code className="font-mono">Math.subtractExact</code> et{' '}
              <code className="font-mono">Math.multiplyExact</code> (lèvent <code className="font-mono">ArithmeticException</code>{' '}
              au lieu de boucler silencieusement !). Pour <code className="font-mono">divide</code>, tester{' '}
              <code className="font-mono">b == 0</code> ET le cas piège <code className="font-mono">value == Integer.MIN_VALUE &amp;&amp; b == -1</code>{' '}
              (car <code className="font-mono">-(-2³¹) = 2³¹ &gt; Integer.MAX_VALUE</code>). Alternative : migrer vers{' '}
              <code className="font-mono">BigInteger</code>.
            </li>
          </ul>
        ),
      },
      {
        title: '2. Code complet de ImmutableInt.java (avec equals/hashCode)',
        body: (
          <ExCode
            label="fr.unantes.sce.immutable.ImmutableInt"
            code={`package fr.unantes.sce.immutable;

import java.util.Objects;

public final class ImmutableInt implements Immutable<Integer> {
    private final int value;

    public ImmutableInt(int value) {
        this.value = value;
    }

    private int extractInt(Immutable<Integer> other) {
        Objects.requireNonNull(other, "Argument Immutable<Integer> must not be null");
        return Objects.requireNonNull(other.value(), "Wrapped Integer value must not be null");
    }

    @Override
    public Immutable<Integer> add(Immutable<Integer> other) {
        return new ImmutableInt(Math.addExact(this.value, extractInt(other)));
    }

    @Override
    public Immutable<Integer> subtract(Immutable<Integer> other) {
        return new ImmutableInt(Math.subtractExact(this.value, extractInt(other)));
    }

    @Override
    public Immutable<Integer> multiply(Immutable<Integer> other) {
        return new ImmutableInt(Math.multiplyExact(this.value, extractInt(other)));
    }

    @Override
    public Immutable<Integer> divide(Immutable<Integer> other) {
        int divisor = extractInt(other);
        if (divisor == 0) throw new ArithmeticException("Division by zero");
        if (this.value == Integer.MIN_VALUE && divisor == -1) {
            throw new ArithmeticException("Integer overflow on MIN_VALUE / -1");
        }
        return new ImmutableInt(this.value / divisor);
    }

    @Override public Integer value() { return value; }
    @Override public int hashCode() { return Integer.hashCode(value); }
    @Override public boolean equals(Object o) {
        return (this == o) || (o instanceof ImmutableInt other && this.value == other.value);
    }
}`}
          />
        ),
      },
    ],
  },
  {
    id: 'gl-ex-324',
    group: 'td32',
    moduleId: 'g4',
    ref: 'TD 3.2.4',
    title: 'Optimisation Flyweight de ImmutableInt (cache 0..255 + valueOf)',
    prompt: (
      <div className="space-y-2">
        <p>
          On souhaite optimiser l’empreinte mémoire de la classe immuable{' '}
          <code className="font-mono">ImmutableInt</code> à l’aide du patron{' '}
          <strong>Poids mouche (Flyweight)</strong>, en suivant les quatre étapes ci-dessous :
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Ajouter un champ statique tableau de taille <code className="font-mono">256</code> destiné à mettre en cache les instances.</li>
          <li>Initialiser ce tableau avec les instances correspondant aux entiers de <code className="font-mono">0</code> à <code className="font-mono">255</code>.</li>
          <li>
            Créer une méthode fabrique statique <code className="font-mono">valueOf(int)</code> retournant l’instance
            du cache lorsque la valeur appartient à <code className="font-mono">[0, 255]</code>, et créant une
            nouvelle instance sinon.
          </li>
          <li>
            Rendre le constructeur inaccessible de l’extérieur (<code className="font-mono">private</code>) et adapter
            les opérations arithmétiques pour utiliser <code className="font-mono">valueOf</code>.
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Pourquoi le Flyweight fonctionne-t-il ici ?',
        body: (
          <p>
            Parce que <code className="font-mono">ImmutableInt</code> est <strong>immuable</strong> ! Partager la même
            instance pour la valeur <code className="font-mono">42</code> entre tous les clients ne risque jamais qu’un
            client modifie la valeur vue par un autre. De plus, dans <code className="font-mono">add / subtract / multiply / divide</code>,
            on appelle désormais <code className="font-mono">ImmutableInt.valueOf(...)</code> au lieu de{' '}
            <code className="font-mono">new ImmutableInt(...)</code> pour profiter du cache même sur les résultats de calculs !
          </p>
        ),
      },
      {
        title: '2. Code complet avec cache statique 0..255 et constructeur privé',
        body: (
          <div className="space-y-2.5">
            <ExCode
              label="ImmutableInt.java — Patron Flyweight + Méthode Fabrique"
              code={`public final class ImmutableInt implements Immutable<Integer> {
    private static final int CACHE_SIZE = 256;
    private static final ImmutableInt[] CACHE = new ImmutableInt[CACHE_SIZE];

    static {
        for (int i = 0; i < CACHE_SIZE; i++) {
            CACHE[i] = new ImmutableInt(i);
        }
    }

    private final int value;

    private ImmutableInt(int value) { // Constructeur privé !
        this.value = value;
    }

    public static ImmutableInt valueOf(int val) {
        if (val >= 0 && val < CACHE_SIZE) {
            return CACHE[val]; // Retourne l'instance partagée (Flyweight)
        }
        return new ImmutableInt(val);
    }

    @Override
    public Immutable<Integer> add(Immutable<Integer> other) {
        return ImmutableInt.valueOf(Math.addExact(this.value, extractInt(other)));
    }
    // Idem pour subtract, multiply, divide via ImmutableInt.valueOf(...)
}`}
            />
            <ResultBanner>
              Vérification : <code className="font-mono">ImmutableInt.valueOf(42) == ImmutableInt.valueOf(42)</code>{' '}
              vaut <strong>true</strong> (même objet en RAM), tandis que{' '}
              <code className="font-mono">valueOf(300) == valueOf(300)</code> vaut <strong>false</strong> (mais{' '}
              <code className="font-mono">.equals()</code> vaut <code className="font-mono">true</code>).
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
];
