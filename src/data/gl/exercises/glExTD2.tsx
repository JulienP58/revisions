import { ExCode, ExTable, ResultBanner } from '../../exercises/exPrimitives';
import { GlWorkedExercise } from './glExTypes';

export const GL_EX_TD2: GlWorkedExercise[] = [
  {
    id: 'gl-ex-331',
    group: 'td33',
    moduleId: 'g4',
    ref: 'TD 3.3.1',
    title: 'Domaine Risk : correspondance types UML ↔ Java (Tableaux 26 & 27)',
    prompt: (
      <div className="space-y-2">
        <p>
          Dans le cadre de l’implémentation du domaine du jeu <em>Risk</em>, on établit les règles de correspondance
          entre les types UML et les types Java :
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>
            Compléter le <strong>Tableau 26</strong> : correspondance des cinq types primitifs UML (
            <code className="font-mono">String</code>, <code className="font-mono">Integer</code>,{' '}
            <code className="font-mono">Real</code>, <code className="font-mono">Boolean</code>,{' '}
            <code className="font-mono">UnlimitedNatural</code>) vers Java pour les attributs monovalués.
          </li>
          <li>
            Compléter le <strong>Tableau 27</strong> : correspondance des quatre combinaisons de contraintes UML{' '}
            <code className="font-mono">{'{unique / nonunique, ordered / unordered}'}</code> vers les interfaces et
            implémentations du <em>Java Collections Framework</em> (JCF).
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Tableau 26 — Types d’attributs monovalués (UML → Java)',
        body: (
          <ExTable
            headers={['Type primitif UML', 'Type Java recommandé', 'Précision / garde']}
            monoCols={[0, 1]}
            rows={[
              ['String', 'String', 'Chaîne immuable (java.lang.String).'],
              ['Integer', 'int / long (ou Integer / BigInteger)', 'Utiliser BigInteger si précision arbitraire requise.'],
              ['Real', 'double / float (ou BigDecimal)', 'BigDecimal pour calculs monétaires exacts.'],
              ['Boolean', 'boolean (ou Boolean)', 'Primitif par défaut, Boolean si nullable.'],
              ['UnlimitedNatural', 'int / long (>= 0) ou BigInteger', 'UML inclut 0, 1, 2, … et * (infini). Ajouter un guard `>= 0` (et convention ex. -1 ou Optional pour *).'],
            ]}
          />
        ),
      },
      {
        title: '2. Tableau 27 — Types d’attributs multivalués (UML → Java JCF)',
        body: (
          <div className="space-y-2.5">
            <ExTable
              headers={['Type multivalué UML', 'Interface / Implémentation JCF', 'Propriétés garanties']}
              monoCols={[0, 1]}
              rows={[
                ['AnyType [*] {unique, ordered}', 'SequencedSet<T> / SortedSet<T> (LinkedHashSet / TreeSet)', 'Aucun doublon + ordre d’insertion ou trié préservé.'],
                ['AnyType [*] {unique, unordered}', 'Set<T> (HashSet<T>)', 'Aucun doublon, pas d’ordre garanti (O(1) moyen).'],
                ['AnyType [*] {nonunique, ordered}', 'List<T> (ArrayList<T>, LinkedList<T>)', 'Doublons autorisés + ordre indexé conservé.'],
                ['AnyType [*] {nonunique, unordered}', 'Collection<T> (ou Bag / Multiset)', 'Doublons autorisés, aucun ordre imposé (souvent implémenté par ArrayList exposé comme Collection).'],
              ]}
            />
            <ResultBanner>
              Astuce examen : <strong>unique → Set</strong>, <strong>nonunique + ordered → List</strong>,{' '}
              <strong>unique + ordered → LinkedHashSet / SortedSet</strong>, <strong>nonunique + unordered → Collection</strong>.
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'gl-ex-332',
    group: 'td33',
    moduleId: 'g4',
    ref: 'TD 3.3.2',
    title: 'Identifiants uniques : classe Any, Factory & Singleton',
    prompt: (
      <div className="space-y-2">
        <p>
          Toutes les entités du domaine métier doivent posséder un identifiant unique généré automatiquement lors de
          leur création.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>
            Implémenter la super-classe <code className="font-mono">Any</code> portant un identifiant unique immuable
            de type <code className="font-mono">long</code> ainsi que son accesseur.
          </li>
          <li>
            Ajouter à <code className="font-mono">Any</code> un constructeur prenant cet identifiant en paramètre, puis
            implémenter une classe <code className="font-mono">Factory</code> dotée d’un compteur{' '}
            <code className="font-mono">nextId</code> et d’une méthode <code className="font-mono">createAny()</code>.
          </li>
          <li>
            Transformer <code className="font-mono">Factory</code> en <strong>Singleton</strong> (champ{' '}
            <code className="font-mono">+ INSTANCE : Factory {'{readOnly}'}</code> et constructeur privé) afin de
            garantir l’unicité globale de <code className="font-mono">nextId</code>.
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Classe Any (super-classe des entités du domaine)',
        body: (
          <ExCode
            label="Any.java — Identifiant immuable + égalité métier sur l'id"
            code={`package fr.unantes.sce.domain;

public class Any {
    private final long id;

    // Visibilité package-private (ou protected) pour contrôler la création via Factory
    Any(long id) {
        this.id = id;
    }

    public long getId() {
        return id;
    }

    @Override public int hashCode() { return Long.hashCode(id); }
    @Override public boolean equals(Object o) {
        return (this == o) || (o != null && getClass() == o.getClass() && this.id == ((Any) o).id);
    }
}`}
          />
        ),
      },
      {
        title: '2. Classe Factory transformée en Singleton',
        body: (
          <div className="space-y-2.5">
            <ExCode
              label="Factory.java — Singleton (INSTANCE final + constructeur private)"
              code={`package fr.unantes.sce.domain;

public final class Factory {
    public static final Factory INSTANCE = new Factory(); // + INSTANCE {readOnly}
    private long nextId = 1L;

    private Factory() {} // - <<create>> Factory()

    public Any createAny() {
        return new Any(nextId++);
    }

    // Utile pour restaurer un objet depuis un fichier/BDD avec un id existant (ex. 42)
    public Any restoreAny(long existingId) {
        if (existingId >= nextId) nextId = existingId + 1;
        return new Any(existingId);
    }
}`}
            />
            <ResultBanner>
              En mettant <code className="font-mono">Factory</code> en Singleton (<code className="font-mono">private Factory()</code> +{' '}
              <code className="font-mono">public static final Factory INSTANCE</code>), il n’existe qu’un seul compteur{' '}
              <code className="font-mono">nextId</code> dans toute l’application !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'gl-ex-333',
    group: 'td33',
    moduleId: 'g4',
    ref: 'TD 3.3.3',
    title: 'Attributs monovalués sur Continent : Getters/Setters vs StringWrapper',
    prompt: (
      <div className="space-y-2">
        <p>
          On considère la classe métier <code className="font-mono">Continent</code>, sous-classe de{' '}
          <code className="font-mono">Any</code>, possédant deux attributs monovalués non nuls :{' '}
          <code className="font-mono">name : String</code> et <code className="font-mono">color : ContinentColor</code>.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>
            Implémenter <code className="font-mono">Continent</code> avec l’approche{' '}
            <strong>Accesseurs / Modifieurs</strong> classiques, en protégeant les setters contre les valeurs{' '}
            <code className="font-mono">null</code>.
          </li>
          <li>
            Implémenter <code className="font-mono">Continent</code> avec l’approche{' '}
            <strong>Classes-enveloppes mutables</strong> (<code className="font-mono">StringWrapper</code> dotée de{' '}
            <code className="font-mono">defaultValue</code>, <code className="font-mono">isSet()</code> et{' '}
            <code className="font-mono">reset()</code>).
          </li>
          <li>
            Comparer les deux approches selon trois critères : nombre de lignes de code, consommation mémoire et
            simplicité d’utilisation.
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Approche 1 : Accesseurs / Modifieurs (Getter / Setter)',
        body: (
          <ExCode
            label="Continent.java — Approche Getter / Setter + Guards"
            code={`public class Continent extends Any {
    private String name;
    private ContinentColor color;

    Continent(long id) { super(id); }

    public String getName() { return name; }
    public void setName(String name) {
        this.name = Objects.requireNonNull(name, "Continent name must not be null");
    }

    public ContinentColor getColor() { return color; }
    public void setColor(ContinentColor color) {
        this.color = Objects.requireNonNull(color, "Continent color must not be null");
    }
}`}
          />
        ),
      },
      {
        title: '2. Approche 2 : Classe-enveloppe StringWrapper (+ Continent)',
        body: (
          <ExCode
            label="StringWrapper.java & Continent.java — Approche Wrappers"
            code={`public class StringWrapper {
    private final String defaultValue;
    private String value;
    private boolean set = false;

    public StringWrapper(String defaultValue) {
        this.defaultValue = defaultValue;
        this.value = defaultValue;
    }
    public String get() { return value; }
    public void set(String newValue) {
        this.value = Objects.requireNonNull(newValue, "Value must not be null");
        this.set = true;
    }
    public boolean isSet() { return set; }
    public void reset() { this.value = defaultValue; this.set = false; }
}

public class Continent extends Any {
    private final StringWrapper name = new StringWrapper("");
    private final ContinentColorWrapper color = new ContinentColorWrapper(ContinentColor.Orange);

    Continent(long id) { super(id); }
    public StringWrapper name() { return name; }
    public ContinentColorWrapper color() { return color; }
}`}
          />
        ),
      },
      {
        title: '3. Comparaison des deux approches (Questions 1–3 du TD)',
        body: (
          <ExTable
            headers={['Critère (TD p.173)', 'Getters / Setters', 'Classes-Enveloppes (Wrappers)']}
            rows={[
              [<strong>1. Plus de lignes de code ?</strong>, 'Moins de code au total (pas de classes Wrapper à créer).', 'Plus de lignes au départ (il faut écrire StringWrapper, ColorWrapper… ou un Attribute<T> générique), mais Continent reste très courte.'],
              [<strong>2. Plus de mémoire ?</strong>, 'Plus légère : 2 simples références dans Continent.', 'Plus gourmande : alloue un objet Wrapper (avec value + defaultValue + boolean) par attribut et par instance !'],
              [<strong>3. Plus simple à utiliser ?</strong>, 'Plus familière et directe (`c.getName()`, `c.setName("Asie")`).', 'Plus expressive pour les fonctionnalités avancées (`c.name().isSet()`, `c.name().reset()`), mais indirection supplémentaire (`c.name().get()`).'],
            ]}
          />
        ),
      },
    ],
  },
  {
    id: 'gl-ex-334',
    group: 'td33',
    moduleId: 'g5',
    ref: 'TD 3.3.4',
    title: 'Attributs multivalués : Décorateur SizeLimitedList<E> & Player',
    prompt: (
      <div className="space-y-2">
        <p>
          Dans le domaine <em>Risk</em>, la classe <code className="font-mono">Player</code> possède un attribut
          multivalué borné <code className="font-mono">nicknames : String [1..3]</code>.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>
            Appliquer le patron <strong>Décorateur</strong> pour concevoir et implémenter une classe générique{' '}
            <code className="font-mono">SizeLimitedList&lt;E&gt;</code> implémentant{' '}
            <code className="font-mono">java.util.List&lt;E&gt;</code> et empêchant tout dépassement de la capacité
            maximale <code className="font-mono">maxSize</code>.
          </li>
          <li>
            Utiliser ce décorateur dans la classe <code className="font-mono">Player</code> pour implémenter l’attribut{' '}
            <code className="font-mono">nicknames</code> (taille maximale 3).
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Conception du Décorateur SizeLimitedList<E>',
        body: (
          <p>
            <code className="font-mono">SizeLimitedList&lt;E&gt;</code> implémente <code className="font-mono">List&lt;E&gt;</code>{' '}
            et encapsule une <code className="font-mono">private final List&lt;E&gt; wrapped;</code> ainsi qu’un{' '}
            <code className="font-mono">private final int maxSize;</code>. Toutes les opérations de lecture/suppression
            délèguent directement à <code className="font-mono">wrapped</code> ; les opérations d’<strong>ajout</strong>{' '}
            (<code className="font-mono">add(E)</code>, <code className="font-mono">add(int, E)</code>,{' '}
            <code className="font-mono">addAll</code>) vérifient la capacité maximale avant de déléguer (on peut étendre{' '}
            <code className="font-mono">AbstractList&lt;E&gt;</code> ou déléguer toutes les méthodes de <code className="font-mono">List&lt;E&gt;</code>).
          </p>
        ),
      },
      {
        title: '2. Implémentation de SizeLimitedList<E> et Player',
        body: (
          <ExCode
            label="SizeLimitedList.java (Décorateur de List<E>) & Player.java"
            code={`public class SizeLimitedList<E> extends AbstractList<E> {
    private final List<E> delegate;
    private final int maxSize;

    public SizeLimitedList(List<E> delegate, int maxSize) {
        this.delegate = Objects.requireNonNull(delegate, "delegate list must not be null");
        if (maxSize < 0) throw new IllegalArgumentException("maxSize must be >= 0");
        if (delegate.size() > maxSize) throw new IllegalArgumentException("Initial list exceeds maxSize");
        this.maxSize = maxSize;
    }

    @Override public E get(int index) { return delegate.get(index); }
    @Override public int size() { return delegate.size(); }
    @Override public E set(int index, E element) { return delegate.set(index, element); }
    @Override public E remove(int index) { return delegate.remove(index); }

    @Override
    public void add(int index, E element) {
        if (delegate.size() >= maxSize) {
            throw new IllegalStateException("List reached maximum size (" + maxSize + ")");
        }
        delegate.add(index, element);
    }

    @Override
    public boolean addAll(int index, Collection<? extends E> c) {
        Objects.requireNonNull(c);
        if (delegate.size() + c.size() > maxSize) {
            throw new IllegalStateException("Adding " + c.size() + " elements exceeds maxSize " + maxSize);
        }
        return delegate.addAll(index, c);
    }
}

// Utilisation dans Player (Listing 65 du TD) :
public class Player extends Any {
    private String name;
    private final List<String> nicknames = new SizeLimitedList<>(new ArrayList<>(), 3);
    Player(long id) { super(id); }
    public String getName() { return name; }
    public void setName(String name) { this.name = Objects.requireNonNull(name); }
    public List<String> nicknames() { return nicknames; }
}`}
          />
        ),
      },
    ],
  },
  {
    id: 'gl-ex-335',
    group: 'td33',
    moduleId: 'g4',
    ref: 'TD 3.3.5',
    title: 'Associations bidirectionnelles : Game ↔ Player (1–N) & Player ↔ SecretMission (1–1)',
    prompt: (
      <div className="space-y-2">
        <p>
          On souhaite implémenter deux associations bidirectionnelles en préservant systématiquement l’
          <strong>intégrité référentielle</strong> (cohérence des deux côtés) et sans jamais provoquer de récursion
          infinie :
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>
            <strong>Association 1-à-N (<code className="font-mono">Game [0..1] — [*] Player</code>) :</strong> la
            joueuse <code className="font-mono">alice</code> appartient initialement à la partie{' '}
            <code className="font-mono">alpha</code> aux côtés de <code className="font-mono">bob</code>. Tracer la
            séquence de messages et écrire le code Java lors de <code className="font-mono">beta.addPlayer(alice)</code>,
            puis lors de <code className="font-mono">alice.setGame(beta)</code>.
          </li>
          <li>
            <strong>Association 1-à-1 (<code className="font-mono">Player [0..1] — [0..1] SecretMission</code>) :</strong>{' '}
            avec <code className="font-mono">alice</code> initialement liée à <code className="font-mono">missionA</code>,
            traiter de même les appels <code className="font-mono">missionB.setPlayer(alice)</code> et{' '}
            <code className="font-mono">alice.setMission(missionB)</code>.
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Diagramme de communication : beta.addPlayer(alice) & alice.setGame(beta)',
        body: (
          <div className="space-y-2 text-xs sm:text-sm">
            <p className="font-bold text-rose-700 dark:text-rose-300">Cas A — client → beta : 1. addPlayer(alice)</p>
            <ol className="list-decimal pl-5 space-y-1">
              <li><code className="font-mono">beta</code> vérifie <code className="font-mono">alice != null</code> et <code className="font-mono">alice.getGame() != this</code>.</li>
              <li><code className="font-mono">beta → alice : 2. old = getGame()</code> (renvoie <code className="font-mono">alpha</code>).</li>
              <li><code className="font-mono">beta → alpha : 3. basicRemovePlayer(alice)</code> → <code className="font-mono">alpha → listAlpha : 4. remove(alice)</code> (✖ détruit le lien <code className="font-mono">listAlpha → alice</code>).</li>
              <li><code className="font-mono">beta → alice : 5. basicSetGame(beta)</code> (✖ détruit <code className="font-mono">alice → alpha</code>, ✔ crée <code className="font-mono">alice → beta</code>).</li>
              <li><code className="font-mono">beta → listBeta : 6. add(alice)</code> (✔ crée <code className="font-mono">listBeta → alice</code>).</li>
            </ol>
            <p className="font-bold text-rose-700 dark:text-rose-300 pt-2">Cas B — client → alice : 1. setGame(beta)</p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>Si <code className="font-mono">this.game == beta</code>, ne rien faire (garde).</li>
              <li>Si <code className="font-mono">this.game != null</code> (<code className="font-mono">alpha</code>) : <code className="font-mono">alice → alpha : 2. basicRemovePlayer(alice)</code>.</li>
              <li><code className="font-mono">alice</code> met à jour son champ : <code className="font-mono">this.game = beta</code>.</li>
              <li>Si <code className="font-mono">beta != null</code> : <code className="font-mono">alice → beta : 3. basicAddPlayer(alice)</code> → <code className="font-mono">listBeta.add(alice)</code>.</li>
            </ol>
          </div>
        ),
      },
      {
        title: '2. Implémentation Java sans récursion infinie (Game ↔ Player)',
        body: (
          <ExCode
            label="Game.java & Player.java — Méthodes publiques + helpers package-private basic*"
            code={`// Dans Game :
public void addPlayer(Player p) {
    Objects.requireNonNull(p);
    if (p.getGame() == this) return;
    if (p.getGame() != null) p.getGame().basicRemovePlayer(p);
    p.basicSetGame(this);
    this.basicAddPlayer(p);
}
void basicAddPlayer(Player p) { players.add(p); }
void basicRemovePlayer(Player p) { players.remove(p); }

// Dans Player :
public void setGame(Game newGame) {
    if (this.game == newGame) return;
    if (this.game != null) this.game.basicRemovePlayer(this);
    this.game = newGame;
    if (newGame != null) newGame.basicAddPlayer(this);
}
void basicSetGame(Game g) { this.game = g; }`}
          />
        ),
      },
      {
        title: '3. Association 1-à-1 [0..1] — [0..1] : Player ↔ SecretMission',
        body: (
          <div className="space-y-2.5">
            <p>
              Ici les <strong>deux</strong> références sont monovaluées et peuvent valoir <code className="font-mono">null</code>.
              Lors de <code className="font-mono">missionB.setPlayer(alice)</code> (alors que <code className="font-mono">alice ↔ missionA</code>) :
              il faut nettoyer l’éventuel ancien joueur de <code className="font-mono">missionB</code> ET l’ancienne mission{' '}
              <code className="font-mono">missionA</code> d’<code className="font-mono">alice</code> avant de lier{' '}
              <code className="font-mono">missionB ↔ alice</code> !
            </p>
            <ExCode
              label="SecretMission.java & Player.java — Intégrité 1-à-1 complète"
              code={`// Dans SecretMission :
public void setPlayer(Player newPlayer) {
    if (this.player == newPlayer) return;
    // 1) Rompre le lien avec l'ancien joueur de cette mission
    if (this.player != null) {
        this.player.basicSetMission(null);
    }
    this.player = newPlayer;
    if (newPlayer != null) {
        // 2) Rompre le lien entre newPlayer et son ancienne mission (missionA)
        if (newPlayer.getMission() != null) {
            newPlayer.getMission().basicSetPlayer(null);
        }
        // 3) Créer le lien inverse
        newPlayer.basicSetMission(this);
    }
}
void basicSetPlayer(Player p) { this.player = p; }

// Dans Player (exactement symétrique pour alice.setMission(missionB)) :
public void setMission(SecretMission newMission) {
    if (this.mission == newMission) return;
    if (this.mission != null) this.mission.basicSetPlayer(null);
    this.mission = newMission;
    if (newMission != null) {
        if (newMission.getPlayer() != null) newMission.getPlayer().basicSetMission(null);
        newMission.basicSetPlayer(this);
    }
}
void basicSetMission(SecretMission m) { this.mission = m; }`}
            />
            <ResultBanner>
              Invariant garanti après chaque appel : <code className="font-mono">p.getMission() == m ⇔ m.getPlayer() == p</code>,
              y compris lors d’un détachement (<code className="font-mono">setMission(null)</code>) !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
];
