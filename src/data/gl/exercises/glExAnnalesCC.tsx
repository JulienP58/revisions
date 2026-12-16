import { ExCode, ExTable, ResultBanner } from '../../exercises/exPrimitives';
import { GlWorkedExercise } from './glExTypes';

export const GL_EX_ANNALES_CC: GlWorkedExercise[] = [
  /* ===================== CC 2023-24 ===================== */
  {
    id: 'gl-cc2023-ex1',
    group: 'annales-cc',
    moduleId: 'g1',
    ref: 'Annale · CC 2023-24 · Ex 1',
    title: 'ArrayList<E> : Programmation défensive, assertive et @Nonnull',
    prompt: (
      <div className="space-y-2.5">
        <p>
          On considère la classe générique <code>ArrayList&lt;E&gt;</code> ci-dessous, qui combine{' '}
          <strong>programmation défensive</strong>, <strong>programmation assertive</strong> et{' '}
          <strong>annotations</strong> :
        </p>
        <ExCode
          label="ArrayList<E> (sujet CC 2023-24)"
          color="text-rose-200"
          code={`public class ArrayList<E> {
    private E[] data;
    private int size = 0;
    public ArrayList(int initialSize) { data = (E[]) (new Object[initialSize]); }

    public E get(int index) {
        if (index < 0 || index >= size) throw new IndexOutOfBoundsException();
        return resolve(index);
    }
    private E resolve(int index) {
        assert index < size && index >= 0;
        assert data != null;
        return data[index];
    }
    public void add(@Nonnull E element) {
        ensureCapacity();
        data[size++] = element;
    }
}`}
        />
        <ol className="list-decimal pl-5 space-y-1">
          <li>Rappeler les principes de la <strong>programmation défensive</strong>.</li>
          <li>Quel est l’objectif de la garde dans la méthode publique <code>get(int index)</code> ?</li>
          <li>Rappeler les principes de la <strong>programmation assertive</strong>.</li>
          <li>Pourquoi placer deux assertions dans la méthode privée <code>resolve(int index)</code> ?</li>
          <li>Quelle est l’utilité de l’annotation <code>@Nonnull</code> sur <code>add()</code>, et quel est son impact à l’exécution ?</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q1.1 & Q1.2 — Programmation défensive et garde dans get()',
        body: (
          <div className="space-y-2">
            <p>
              <strong>Principes de la programmation défensive :</strong> technique de développement de code maintenable
              qui garantit qu’un code se comporte correctement <strong>même face à une entrée incorrecte</strong>, et
              qu’une méthode ne s’exécute que si ses conditions d’entrée sont remplies.
            </p>
            <p>
              <strong>Objectif de la garde dans <code>get(int index)</code> :</strong> <code>get()</code> étant{' '}
              <strong>publique</strong>, le développeur ne contrôle pas les appelants. La garde{' '}
              <code>if (index &lt; 0 || index &gt;= size)</code> empêche tout accès au tableau avec un indice invalide
              (négatif ou ≥ taille courante) en levant immédiatement une <code>IndexOutOfBoundsException</code>.
            </p>
          </div>
        ),
      },
      {
        title: 'Q1.3 & Q1.4 — Programmation assertive et assertions dans resolve()',
        body: (
          <div className="space-y-2">
            <p>
              <strong>Principes de la programmation assertive :</strong> suit le principe de l’<strong>échec rapide et
              visible</strong> (<em>fail fast and fail visibly</em>). Elle empêche la propagation silencieuse d’erreurs
              (l’exécution s’arrête à la source exacte du défaut) et empêche le système d’entrer dans un état incohérent
              suite à des évolutions futures du code.
            </p>
            <p>
              <strong>Pourquoi 2 assertions dans <code>private resolve(int index)</code> ?</strong>
            </p>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              <li>
                <strong>Protection contre les évolutions futures :</strong> comme <code>resolve()</code> est privée et
                actuellement appelée après la garde de <code>get()</code>, ses préconditions sont déjà vraies — les
                assertions <em>empêchent l’impossible</em> si un futur développeur appelle <code>resolve()</code> ailleurs.
              </li>
              <li>
                <strong>Lisibilité / documentation exécutable :</strong> elles expriment explicitement ce que{' '}
                <code>resolve()</code> suppose garanti avant son appel (<code>0 ≤ index &lt; size</code> et{' '}
                <code>data != null</code>).
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: 'Q1.5 — Utilité et impact à l’exécution de @Nonnull sur add()',
        body: (
          <ResultBanner>
            <strong>Utilité :</strong> permet aux outils d’<strong>analyse statique</strong> (SpotBugs, ErrorProne…) et
            aux <strong>IDE</strong> de vérifier avant exécution que <code>add()</code> n’est pas appelée avec{' '}
            <code>null</code>. <strong>Impact à l’exécution : AUCUN !</strong> Sans garde explicite dans le corps de{' '}
            <code>add()</code>, un appelant peut toujours passer <code>null</code> à l’exécution.
          </ResultBanner>
        ),
      },
    ],
  },
  {
    id: 'gl-cc2023-ex2',
    group: 'annales-cc',
    moduleId: 'g5',
    ref: 'Annale · CC 2023-24 · Ex 2',
    title: 'Poids mouche (Flyweight), Singleton & Décorateur sur Character',
    prompt: (
      <div className="space-y-2">
        <p>
          Cet exercice porte sur trois patrons de conception du cours : <strong>Poids mouche (Flyweight)</strong>,{' '}
          <strong>Singleton</strong> et <strong>Décorateur</strong>.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>
            Indiquer le contexte d’utilisation du patron <strong>Poids mouche (Flyweight)</strong> et donner un exemple
            concret (notamment dans le JDK).
          </li>
          <li>
            Donner l’objectif principal et les cas d’usage du patron <strong>Singleton</strong>.
          </li>
          <li>
            On dispose d’une classe de jeu de rôle <code>Character</code> offrant les méthodes{' '}
            <code>attack()</code>, <code>defend()</code>, <code>receiveHit(int)</code>, <code>isAlive()</code>,{' '}
            <code>getLife()</code> et <code>getName()</code>. Appliquer le patron <strong>Décorateur</strong> afin de
            pouvoir équiper dynamiquement un personnage d’un <strong>Bouclier</strong> (multiplie <code>defend()</code>{' '}
            par 3) et/ou d’une <strong>Épée</strong> (multiplie <code>attack()</code> par 5).
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q2.1 & Q2.2 — Poids mouche (Flyweight) & Singleton (réponses attendues)',
        body: (
          <div className="space-y-2 text-sm">
            <p>
              <strong>Poids mouche (Flyweight) :</strong> conseillé lorsqu’une application doit instancier un très grand
              nombre de petits objets et que l’on souhaite <strong>réduire l’empreinte mémoire</strong> en partageant
              l’état intrinsèque immuable. <em>Exemple JDK officiel :</em> <code>java.lang.Integer</code> (cache{' '}
              <code>Integer.valueOf()</code> entre −128 et 127).
            </p>
            <p>
              <strong>Singleton :</strong> garantit qu’une classe n’a <strong>qu’une seule instance</strong>, fournit un{' '}
              <strong>point d’accès global</strong> bien connu et permet l’<strong>instanciation paresseuse</strong>{' '}
              (<em>lazy</em>). Utile aussi lorsque l’unique instance doit être extensible par sous-classe de manière
              transparente pour les clients.
            </p>
          </div>
        ),
      },
      {
        title: 'Q2.3 — Architecture Décorateur : Interface + AbstractDecorator + Shield / Sword',
        body: (
          <div className="space-y-2">
            <p className="text-sm">
              <strong>Point clé :</strong> les décorateurs ne doivent <strong>pas</strong> hériter de la classe concrète{' '}
              <code>Character</code> ! On extrait d’abord une interface <code>Character</code> (ou <code>ICharacter</code>),
              puis un décorateur abstrait factorisant la délégation (facultatif mais recommandé), et enfin les deux
              décorateurs concrets.
            </p>
            <ExCode
              label="Interface Character + AbstractDecorator + ShieldDecorator & SwordDecorator"
              color="text-emerald-200"
              code={`public interface Character {
    int attack();
    int defend();
    void receiveHit(int intensity);
    boolean isAlive();
    int getLife();
    String getName();
}

public abstract class AbstractDecorator implements Character {
    protected final Character character;
    protected AbstractDecorator(Character character) { this.character = character; }

    @Override public int attack() { return character.attack(); }
    @Override public int defend() { return character.defend(); }
    @Override public void receiveHit(int intensity) { character.receiveHit(intensity); }
    @Override public boolean isAlive() { return character.isAlive(); }
    @Override public int getLife() { return character.getLife(); }
    @Override public String getName() { return character.getName(); }
}

public class ShieldDecorator extends AbstractDecorator {
    public ShieldDecorator(Character character) { super(character); }
    @Override public int defend() { return character.defend() * 3; }
}

public class SwordDecorator extends AbstractDecorator {
    public SwordDecorator(Character character) { super(character); }
    @Override public int attack() { return character.attack() * 5; }
}`}
            />
          </div>
        ),
      },
    ],
  },
  {
    id: 'gl-cc2023-ex3',
    group: 'annales-cc',
    moduleId: 'g1',
    ref: 'Annale · CC 2023-24 · Ex 3–4',
    title: 'Lecture UML (Personnage ↔ Kart) & Diagramme d’objets',
    prompt: (
      <div className="space-y-2">
        <p>
          On considère un diagramme de classes UML composé de deux classes : <code>Personnage</code> (attribut{' '}
          <code>nom : String</code>) et <code>Kart</code> (attribut <code>modèle : String</code>). Elles sont reliées
          par un trait plein sans flèche portant le rôle <code>pilote [0..1]</code> côté <code>Personnage</code> et le
          rôle <code>karts [*]</code> côté <code>Kart</code>.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Décrire précisément tous les éléments présents sur ce diagramme de classes UML.</li>
          <li>
            Dessiner le <strong>diagramme d’objets UML</strong> obtenu après la séquence d’opérations suivante :
            création des personnages <em>Yoshi</em> et <em>Mario</em>, création des karts <em>Carrera Quad</em> et{' '}
            <em>City Tripper</em>, ajout de <em>City Tripper</em> aux karts de <em>Yoshi</em>, puis affectation de{' '}
            <em>Mario</em> comme pilote de <em>Carrera Quad</em>.
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q3 — Lecture exhaustive du diagramme de classes UML',
        body: (
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>Deux classes : <code>Personnage</code> (1 attribut <code>nom : String</code>) et <code>Kart</code> (1 attribut <code>modèle : String</code>).</li>
            <li>Elles sont reliées par une <strong>association bidirectionnelle sans nom</strong> (aucune flèche de navigabilité restreinte).</li>
            <li>Rôle <code>pilote</code> côté <code>Personnage</code> avec multiplicité <strong><code>[0..1]</code></strong> : un kart est piloté par au plus un personnage.</li>
            <li>Rôle <code>karts</code> côté <code>Kart</code> avec multiplicité <strong><code>[*]</code></strong> (soit <code>0..*</code>) : un personnage peut posséder zéro, un ou plusieurs karts.</li>
          </ul>
        ),
      },
      {
        title: 'Q4 — Diagramme d’objets UML final (noms soulignés nom:Classe)',
        body: (
          <div className="space-y-2">
            <ExCode
              label="Représentation du diagramme d’objets (syntaxe UML officielle)"
              color="text-sky-200"
              code={`[ yoshi : Personnage ]  ————————  [ city tripper : Kart ]
   (lien bidirectionnel, ou deux liens unidirectionnels -> et <-)

[ mario : Personnage ]  ————————  [ carrera quad : Kart ]`}
            />
            <ResultBanner>
              <strong>Convention UML à ne pas oublier :</strong> dans un diagramme d’objets, chaque boîte représente une{' '}
              <strong>instance</strong> dont l’en-tête <code>nomInstance : Classe</code> est <strong>souligné</strong>,
              et les traits sont des <strong>liens</strong> (instances d’associations), sans multiplicité.
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== CC 2024-25 ===================== */
  {
    id: 'gl-cc2024-ex1',
    group: 'annales-cc',
    moduleId: 'g3',
    ref: 'Annale · CC 2024-25 · Ex 1 & 4',
    title: 'Refactorings (Push Down Field + préconditions) & Singleton System',
    prompt: (
      <div className="space-y-2.5">
        <div className="space-y-1">
          <p className="font-semibold text-slate-900 dark:text-white">Exercice 1 — Refactorings</p>
          <ol className="list-decimal pl-5 space-y-1">
            <li>
              Quelle est la différence entre une <em>opération de refactoring</em> et l’<em>activité de refactoring</em> ?
            </li>
            <li>
              Expliquer le fonctionnement de l’opération <strong>Spécialisation d’un champ</strong> (<em>Push Down Field</em>).
            </li>
            <li>
              Quelles sont les <strong>préconditions</strong> en Java pour appliquer <em>Push Down Field</em> en
              préservant le comportement ?
            </li>
          </ol>
        </div>
        <div className="space-y-1">
          <p className="font-semibold text-slate-900 dark:text-white">Exercice 4 — Patron Singleton</p>
          <p>
            Définir le patron <strong>Singleton</strong>, puis écrire en Java une implémentation paresseuse (<em>lazy</em>)
            et <em>thread-safe</em> d’une classe <code>System</code>.
          </p>
        </div>
      </div>
    ),
    steps: [
      {
        title: 'Ex 1.1 — Opération de refactoring vs Activité de refactoring',
        body: (
          <div className="space-y-1.5 text-sm">
            <p>
              <strong>Opération de refactoring :</strong> une <em>transformation élémentaire</em> de code source qui{' '}
              <strong>préserve son comportement visible</strong> (ex. <code>RenameField</code>, <code>PushDownField</code>).
            </p>
            <p>
              <strong>Activité de refactoring :</strong> le <em>processus d’ingénierie</em> consistant à améliorer la
              conception interne d’un logiciel sans altérer son comportement observable, en enchaînant des opérations de
              refactoring.
            </p>
          </div>
        ),
      },
      {
        title: 'Ex 1.2 & 1.3 — Push Down Field & ses 3 préconditions Java exactes',
        body: (
          <div className="space-y-2 text-sm">
            <p>
              <strong>Principe :</strong> déplace un champ d’une super-classe <code>C</code> vers toutes ses sous-classes
              directes.
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Précondition 1 :</strong> le champ n’est <strong>pas <code>private</code></strong> (sinon les sous-classes ne peuvent pas déjà l’utiliser).</li>
              <li><strong>Précondition 2 :</strong> le champ n’est <strong>pas référencé par les méthodes de <code>C</code></strong>.</li>
              <li><strong>Précondition 3 :</strong> le champ n’est <strong>pas référencé sur des instances de <code>C</code></strong> (depuis l’extérieur).</li>
            </ul>
          </div>
        ),
      },
      {
        title: 'Ex 4 — Singleton System (idiome de la classe porteuse Holder)',
        body: (
          <ExCode
            label="Singleton paresseux & thread-safe (solution officielle CC 2024-25)"
            color="text-amber-200"
            code={`public class System {
    private System() {}

    public static System getInstance() {
        return Holder.instance;
    }

    private static class Holder {
        public static final System instance = new System();
    }
}`}
          />
        ),
      },
    ],
  },
  {
    id: 'gl-cc2024-ex2',
    group: 'annales-cc',
    moduleId: 'g4',
    ref: 'Annale · CC 2024-25 · Ex 2',
    title: 'Classe immuable générique ImmutableCollection<T>',
    prompt: (
      <div className="space-y-2">
        <p>
          On souhaite implémenter en Java une collection générique <code>ImmutableCollection&lt;T&gt;</code> disposant
          d’exactement trois méthodes publiques : <code>add</code>, <code>remove</code> et <code>size</code>. La classe
          doit être <strong>strictement immuable</strong> et <strong>refuser toute valeur <code>null</code></strong>.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Spécifier les signatures exactes de la classe et de ses trois méthodes.</li>
          <li>Écrire le squelette de la classe (champs, constructeurs et éventuelle méthode utilitaire privée).</li>
          <li>Implémenter les méthodes <code>add</code>, <code>remove</code> et <code>size</code>.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q2.1 & Q2.2 — Signatures (pas de void !) & structure de la classe final',
        body: (
          <div className="space-y-2">
            <p className="text-sm">
              <strong>Piège classique :</strong> dans une classe immuable, <code>add</code> et <code>remove</code> ne
              retournent <strong>jamais <code>void</code></strong> — elles retournent une{' '}
              <strong>nouvelle instance</strong> de <code>ImmutableCollection&lt;T&gt;</code> ! De plus, la classe et son
              champ interne doivent être déclarés <code>final</code>.
            </p>
            <ExCode
              label="Signatures & squelette de ImmutableCollection<T>"
              color="text-emerald-200"
              code={`public final class ImmutableCollection<T> {
    private final T[] elements;

    @SuppressWarnings("unchecked")
    public ImmutableCollection() {
        this.elements = (T[]) new Object[0];
    }

    private ImmutableCollection(T[] elements) {
        this.elements = elements; // constructeur privé sur tableau fraîchement copié
    }

    private boolean contains(T element) {
        for (T e : elements) {
            if (e.equals(element)) return true;
        }
        return false;
    }
}`}
            />
          </div>
        ),
      },
      {
        title: 'Q2.3, Q2.4 & Q2.5 — Implémentation de add(), remove() et size()',
        body: (
          <ExCode
            label="add, remove (avec garde anti-null + copie) et size"
            color="text-sky-200"
            code={`public ImmutableCollection<T> add(@Nonnull T element) {
    Objects.requireNonNull(element); // ou Preconditions.checkNotNull(element)
    if (this.contains(element)) return this;

    Object[] next = new Object[elements.length + 1];
    System.arraycopy(elements, 0, next, 0, elements.length);
    next[elements.length] = element;
    return new ImmutableCollection<>((T[]) next);
}

public ImmutableCollection<T> remove(@Nonnull T element) {
    Objects.requireNonNull(element);
    if (!this.contains(element)) return this;

    Object[] next = new Object[elements.length - 1];
    int j = 0;
    for (int i = 0; i < elements.length; i++) {
        if (!elements[i].equals(element)) {
            next[j++] = elements[i];
        }
    }
    return new ImmutableCollection<>((T[]) next);
}

public int size() {
    return elements.length;
}`}
          />
        ),
      },
    ],
  },
  {
    id: 'gl-cc2024-ex3',
    group: 'annales-cc',
    moduleId: 'g1',
    ref: 'Annale · CC 2024-25 · Ex 3',
    title: 'Association bidirectionnelle 0..1 — 0..1 (Task ↔ Event)',
    prompt: (
      <div className="space-y-2">
        <p>
          On implémente une association bidirectionnelle de multiplicité <code>[0..1] — [0..1]</code> entre deux classes{' '}
          <code>Task</code> et <code>Event</code> à l’aide de <code>Optional</code>. La classe <code>Task</code> dispose
          déjà des méthodes <code>setEvent</code>, <code>unsetEvent</code>, <code>basicSetEvent</code> et{' '}
          <code>basicUnsetEvent</code> (et <code>Event</code> dispose de leurs symétriques <code>unsetTask</code>,{' '}
          <code>basicSetTask</code> et <code>basicUnsetTask</code>).
        </p>
        <p>
          Écrire la méthode <code>Event::setTask(Task task)</code> de sorte à garantir l’<strong>intégrité référentielle</strong>{' '}
          des deux côtés, sans jamais provoquer de récursion infinie.
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Principe des 4 méthodes (set / unset / basicSet / basicUnset)',
        body: (
          <p className="text-sm">
            Si <code>setTask</code> appelait <code>task.setEvent(this)</code>, on tomberait en{' '}
            <strong>récursion infinie</strong> ! On sépare donc les opérations de <strong>haut niveau</strong> (
            <code>set</code>/<code>unset</code>, qui maintiennent les 2 côtés) des opérations <strong>primitives</strong>{' '}
            (<code>basicSet</code>/<code>basicUnset</code>, qui ne modifient qu’un seul côté).
          </p>
        ),
      },
      {
        title: 'Implémentation exacte de Event::setTask(Task task)',
        body: (
          <div className="space-y-2">
            <ExCode
              label="Event::setTask — Intégrité référentielle en 4 lignes"
              color="text-emerald-200"
              code={`public void setTask(Task task) {
    Objects.requireNonNull(task);   // garde défensive recommandée
    this.unsetTask();               // 1. Détacher l'ancienne Task liée à cet Event
    task.unsetEvent();              // 2. Détacher l'ancien Event lié à cette Task
    task.basicSetEvent(this);       // 3. Relier côté Task (sans récursion)
    this.basicSetTask(task);        // 4. Relier côté Event
}`}
            />
            <ResultBanner>
              <strong>Ordre crucial :</strong> toujours <strong>détacher les 2 anciens liens</strong> avant d’établir le
              nouveau couple ! Sinon un ancien <code>Event</code> ou une ancienne <code>Task</code> conserverait un
              pointeur fantôme (violation d’intégrité référentielle).
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== CC 2025-26 ===================== */
  {
    id: 'gl-cc2025-ex1',
    group: 'annales-cc',
    moduleId: 'g4',
    ref: 'Annale · CC 2025-26 · Ex 1',
    title: 'Classe immuable ImmutableRGB, equals(), non-nullité et test JUnit',
    prompt: (
      <div className="space-y-2">
        <p>
          On souhaite implémenter en Java une classe <strong>immuable</strong> <code>ImmutableRGB</code> représentant
          une couleur définie par trois composantes entières <code>red</code>, <code>green</code> et <code>blue</code>{' '}
          de type <code>short</code> comprises entre <code>0</code> et <code>255</code>, ainsi qu’un nom{' '}
          <code>name : String</code> non nul.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Écrire la signature de la classe <code>ImmutableRGB</code>.</li>
          <li>Déclarer ses champs d’instance.</li>
          <li>Implémenter son constructeur avec validation des bornes et de la non-nullité.</li>
          <li>Implémenter la méthode <code>invert()</code> retournant la couleur inversée (complément à 255 et nom préfixé par <code>"Inverse of "</code>).</li>
          <li>Redéfinir la méthode <code>equals(Object o)</code>.</li>
          <li>Écrire l’accesseur <code>getName()</code>.</li>
          <li>Justifier pourquoi la classe ainsi écrite est bien immuable.</li>
          <li>Expliquer la stratégie anti-<code>null</code> retenue et la comparer aux autres techniques vues en cours.</li>
          <li>Écrire un test unitaire JUnit 5 vérifiant le comportement de <code>invert()</code>.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q1.1 à Q1.6 — Implémentation complète de ImmutableRGB',
        body: (
          <ExCode
            label="ImmutableRGB.java (solution officielle CC 2025-26)"
            color="text-emerald-200"
            code={`public final class ImmutableRGB {             // final obligatoire !
    private final short red;
    private final short green;
    private final short blue;
    private final String name;

    public ImmutableRGB(short red, short green, short blue, @NotNull String name) {
        if (name == null || red < 0 || red > 255 || green < 0 || green > 255 || blue < 0 || blue > 255) {
            throw new IllegalArgumentException("Composantes 0..255 et nom non nul requis");
        }
        this.red = red;
        this.green = green;
        this.blue = blue;
        this.name = name;
    }

    public ImmutableRGB invert() {
        return new ImmutableRGB(
            (short) (255 - red),
            (short) (255 - green),
            (short) (255 - blue),
            "Inverse of " + name
        );
    }

    @Override
    public boolean equals(Object o) {
        if (!(o instanceof ImmutableRGB that)) return false;
        return red == that.red && green == that.green && blue == that.blue && name.equals(that.name);
    }

    public String getName() { return name; }
}`}
          />
        ),
      },
      {
        title: 'Q1.7 & Q1.8 — Justifications : Immuabilité & Anti-null (comparaison des alternatives)',
        body: (
          <div className="space-y-2 text-sm">
            <p>
              <strong>Immuabilité assurée par :</strong> classe déclarée <code>final</code> (pas de sous-classe mutable),
              tous les champs non transitoires déclarés <code>private final</code>, aucun mutateur (<code>invert()</code>{' '}
              crée une <strong>nouvelle instance</strong>), et <code>String</code> est lui-même immuable.
            </p>
            <ExTable
              headers={['Mécanisme anti-null', 'Rôle / Comportement', 'Verdict pour ImmutableRGB']}
              rows={[
                [<strong>Types primitifs (<code>short</code>)</strong>, 'Ne peuvent jamais être null en Java.', 'Suffisant pour red, green, blue.'],
                [<strong>Garde dans le constructeur</strong>, 'Vérifie name == null à l’exécution et lève IllegalArgumentException.', 'OBLIGATOIRE : constructeur public.'],
                [<strong>Annotations (<code>@NotNull</code>)</strong>, 'Analyse statique / IDE uniquement ; aucun effet runtime.', 'Complément utile, insuffisant seul.'],
                [<strong>Assertions (<code>assert</code>)</strong>, 'Désactivées par défaut en production (-ea) ; réservées aux bugs internes.', 'Déconseillé dans un constructeur public.'],
              ]}
            />
          </div>
        ),
      },
      {
        title: 'Q1.9 — Test unitaire JUnit 5 de ImmutableRGB::invert()',
        body: (
          <ExCode
            label="ImmutableRGBTest.java (Given / When / Then)"
            color="text-sky-200"
            code={`@Test
void invert() {
    ImmutableRGB actual = new ImmutableRGB((short) 0, (short) 255, (short) 100, "actual");
    ImmutableRGB expected = new ImmutableRGB((short) 255, (short) 0, (short) 155, "Inverse of actual");

    assertEquals(expected, actual.invert());
}`}
          />
        ),
      },
    ],
  },
  {
    id: 'gl-cc2025-ex2',
    group: 'annales-cc',
    moduleId: 'g5',
    ref: 'Annale · CC 2025-26 · Ex 2',
    title: 'Patron Décorateur sur Character (Composant, RealCharacter, Bouclier & Épée)',
    prompt: (
      <div className="space-y-2">
        <p>
          On souhaite faire évoluer une classe <code>Character</code> d’un jeu de rôle grâce au patron{' '}
          <strong>Décorateur</strong> afin de pouvoir cumuler dynamiquement un <strong>Bouclier</strong> (qui multiplie{' '}
          <code>defend()</code> par 3) et une <strong>Épée</strong> (qui multiplie <code>attack()</code> par 5), sans
          multiplier les sous-classes.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Définir l’interface <strong>Composant</strong> <code>Character</code>.</li>
          <li>Indiquer la modification minimale à apporter à la classe concrète existante (<code>RealCharacter</code>).</li>
          <li>Implémenter le décorateur concret <code>ShieldDecorator</code>.</li>
          <li>Implémenter le décorateur concret <code>SwordDecorator</code>.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: 'Q2.1 — Composant (interface Character) & Composant Concret (RealCharacter)',
        body: (
          <ExCode
            label="Extraction de l’interface et renommage de la classe concrète"
            color="text-emerald-200"
            code={`public interface Character {
    int attack();
    int defend();
    void receiveHit(int intensity);
    boolean isAlive();
    int getLife();
    String getName();
}

public class RealCharacter implements Character {
    // Le corps de la classe Character initiale reste strictement inchangé !
}`}
          />
        ),
      },
      {
        title: 'Q2.2 & Q2.3 — Décorateurs directs ShieldDecorator & SwordDecorator',
        body: (
          <div className="space-y-2">
            <ExCode
              label="ShieldDecorator (defend × 3) & SwordDecorator (attack × 5)"
              color="text-sky-200"
              code={`public class ShieldDecorator implements Character {
    private final Character character;
    public ShieldDecorator(Character character) { this.character = character; }

    @Override public int defend() { return character.defend() * 3; }
    @Override public int attack() { return character.attack(); }
    @Override public void receiveHit(int i) { character.receiveHit(i); }
    @Override public boolean isAlive() { return character.isAlive(); }
    @Override public int getLife() { return character.getLife(); }
    @Override public String getName() { return character.getName(); }
}

public class SwordDecorator implements Character {
    private final Character character;
    public SwordDecorator(Character character) { this.character = character; }

    @Override public int attack() { return character.attack() * 5; }
    @Override public int defend() { return character.defend(); }
    @Override public void receiveHit(int i) { character.receiveHit(i); }
    @Override public boolean isAlive() { return character.isAlive(); }
    @Override public int getLife() { return character.getLife(); }
    @Override public String getName() { return character.getName(); }
}`}
            />
            <ResultBanner>
              <strong>Empilement dynamique :</strong>{' '}
              <code>Character hero = new SwordDecorator(new ShieldDecorator(new RealCharacter(...)));</code> obtient à
              la fois <code>defend() × 3</code> et <code>attack() × 5</code> sans explosion combinatoire de sous-classes !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
];
