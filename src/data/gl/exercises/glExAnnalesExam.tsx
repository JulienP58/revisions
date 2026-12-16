import { ExCode, ExTable, ResultBanner } from '../../exercises/exPrimitives';
import { GlWorkedExercise } from './glExTypes';

export const GL_EX_ANNALES_EXAM: GlWorkedExercise[] = [
  /* ===================== EXAMEN 2024-25 ===================== */
  {
    id: 'gl-exam2024-ex1',
    group: 'annales-exam',
    moduleId: 'g3',
    ref: 'Annale · Examen 2024-25',
    title: 'Person : Défensif vs Assertif & Suite de 12 Refactorings vers NameWrapper',
    prompt: (
      <div className="space-y-2">
        <p>
          Alice implémente la classe UML <code>Person</code> avec l’approche <strong>Accesseur/Mutateur</strong> (
          <code>name</code>, <code>NAME_INITIAL_VALUE = "John Doe"</code>, <code>getName</code>, <code>setName</code>{' '}
          avec garde <code>if (null == name) throw new NullPointerException(...)</code>, <code>resetName</code>,{' '}
          <code>isNameSet</code>). 1) Réfuter Bob qui propose une assertion dans <code>setName()</code>. 2) Compléter la
          suite d’opérations de <strong>refactoring</strong> pour migrer vers une approche{' '}
          <strong>Classes-Enveloppes (<code>NameWrapper</code>)</strong> tout en préservant le comportement. 3) Donner le
          code final des deux classes.
        </p>
      </div>
    ),
    steps: [
      {
        title: 'Q1 — Pourquoi la programmation défensive s’impose dans public setName()',
        body: (
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>
              <strong>Méthode publique :</strong> Alice ne contrôle pas les classes clientes présentes et futures ; elle ne
              peut pas leur imposer de préconditions non vérifiées.
            </li>
            <li>
              <strong>Traitement par le client :</strong> contrairement à une <code>AssertionError</code> (qui stoppe le
              programme et peut être désactivée sans <code>-ea</code>), une exception explicite levée par une garde peut
              être interceptée et traitée par le client.
            </li>
            <li>
              <strong>Cas plausible vs « impossible » :</strong> les assertions servent à vérifier ce qui ne doit{' '}
              <em>jamais</em> se produire ; recevoir <code>null</code> sur un setter public <em>peut</em> arriver.
            </li>
          </ul>
        ),
      },
      {
        title: 'Q2 — Suite complète des 12 opérations de refactoring (comportement préservé)',
        body: (
          <ol className="list-decimal pl-5 space-y-1 text-sm">
            <li>Ajouter la classe <code>NameWrapper</code> (<em>AddEntity</em>).</li>
            <li>Renommer le champ <code>name</code> en <code>value</code> (<em>RenameEntity</em>).</li>
            <li>Ajouter un champ privé <code>name</code> de type <code>NameWrapper</code> dans <code>Person</code> initialisé à <code>new NameWrapper()</code> (<em>AddEntity</em>).</li>
            <li>Modifier la visibilité de <code>NAME_INITIAL_VALUE</code> en <em>package</em> (<em>ChangeVisibility</em>).</li>
            <li>Déplacer le champ statique <code>NAME_INITIAL_VALUE</code> vers <code>NameWrapper</code> (<em>MoveStaticField</em>).</li>
            <li>Modifier la visibilité du champ <code>value</code> en <em>package</em> (<em>ChangeVisibility</em>).</li>
            <li>Déplacer le champ d’instance <code>value</code> vers <code>NameWrapper</code> (<em>MoveInstanceField</em>).</li>
            <li>Déplacer <code>getName()</code> vers <code>NameWrapper</code> (<em>MoveInstanceMethod</em> — laisse un délégué dans <code>Person</code>).</li>
            <li>Déplacer <code>setName()</code> vers <code>NameWrapper</code> (<em>MoveInstanceMethod</em>).</li>
            <li>Déplacer <code>resetName()</code> vers <code>NameWrapper</code> (<em>MoveInstanceMethod</em>).</li>
            <li>Déplacer <code>isNameSet()</code> vers <code>NameWrapper</code> (<em>MoveInstanceMethod</em>).</li>
            <li>Rétablir la visibilité du champ <code>value</code> à <code>private</code> dans <code>NameWrapper</code> (<em>ChangeVisibility</em>).</li>
          </ol>
        ),
      },
      {
        title: 'Q3 — Code final de Person (délégation) et NameWrapper',
        body: (
          <div className="grid gap-2 md:grid-cols-2">
            <ExCode
              label="Person.java (après refactoring)"
              color="text-sky-200"
              code={`public class Person {
    private NameWrapper name = new NameWrapper();

    public String getName() { return name.getName(); }
    public void setName(String name) { this.name.setName(name); }
    public void resetName() { this.name.resetName(); }
    public boolean isNameSet() { return this.name.isNameSet(); }
}`}
            />
            <ExCode
              label="NameWrapper.java"
              color="text-emerald-200"
              code={`public class NameWrapper {
    static final String NAME_INITIAL_VALUE = "John Doe";
    private String value;

    public String getName() { return value; }
    public void setName(String name) {
        if (null == name) throw new NullPointerException("Name must not be null");
        value = name;
    }
    public void resetName() { value = NAME_INITIAL_VALUE; }
    public boolean isNameSet() { return !NAME_INITIAL_VALUE.equals(value); }
}`}
            />
          </div>
        ),
      },
    ],
  },

  /* ===================== EXAMEN 2025-26 ===================== */
  {
    id: 'gl-exam2025-ex1-2',
    group: 'annales-exam',
    moduleId: 'g1',
    ref: 'Annale · Examen 2025-26 · Ex 1 & 2',
    title: 'Software Construction (SWEBOK) & Mapping UML → Code (3 stratégies)',
    prompt: (
      <p>
        <strong>Ex 1 :</strong> Différence entre <em>Construction</em> et <em>Mise en œuvre (Implémentation)</em>, puis
        entre <em>Construction</em> et <em>Évolution</em>. <strong>Ex 2 :</strong> 1) Inconvénients d’UML. 2) Avantages
        de l’approche <strong>méthodes d’accès (Getter/Setter)</strong> par rapport aux approches{' '}
        <strong>naïve</strong> et <strong>classes-enveloppes (Wrappers)</strong>. 3) Définition et nécessité d’une{' '}
        <strong>stratégie d’implémentation</strong>.
      </p>
    ),
    steps: [
      {
        title: 'Ex 1 — Construction vs Mise en œuvre vs Évolution (SWEBOK)',
        body: (
          <ExTable
            headers={['Concept', 'Définition officielle attendue à l’examen']}
            rows={[
              [
                <strong>Mise en œuvre (Implémentation)</strong>,
                'Concept plus ancien désignant une PHASE isolée du cycle de développement limitée à traduire la conception en code source (avant Test & Intégration).',
              ],
              [
                <strong>Construction logicielle</strong>,
                'Concept plus récent (SWEBOK) désignant une ACTIVITÉ transversale : créer un logiciel fonctionnel et robuste en combinant conception détaillée, codage, vérification, tests unitaires, tests d’intégration et débogage.',
              ],
              [
                <strong>Évolution logicielle</strong>,
                'Terme de maintenance logicielle désignant toutes les activités visant à produire une NOUVELLE version à partir d’une version opérationnelle antérieure. Partage avec la Construction : conception, tests, codage et refactoring.',
              ],
            ]}
          />
        ),
      },
      {
        title: 'Ex 2.1 & 2.3 — Inconvénients d’UML & Stratégie d’implémentation',
        body: (
          <div className="space-y-2 text-sm">
            <p>
              <strong>Inconvénients d’UML :</strong> (1) une <strong>syntaxe unique</strong> utilisée dans des contextes
              très variés (domaine, conception, BDD, implémentation) qui augmente le risque de confusion ; (2) UML{' '}
              <strong>ne définit pas de sémantique unique</strong>, donc deux développeurs peuvent interpréter un même
              diagramme différemment.
            </p>
            <p>
              <strong>Stratégie d’implémentation :</strong> ensemble explicite de règles spécifiant comment traduire
              chaque concept UML (types, classes, attributs, associations, états…) en code source cible. Elle est
              indispensable car la correspondance UML ↔ langage objet n’est pas triviale et UML manque de sémantique.
            </p>
          </div>
        ),
      },
      {
        title: 'Ex 2.2 — Pourquoi Getter/Setter bat Naïve et Classes-Enveloppes (Wrappers)',
        body: (
          <ExTable
            headers={['Comparaison', 'Avantages de l’approche Accesseur/Mutateur (Getter/Setter)']}
            rows={[
              [<strong>vs Approche Naïve</strong>, 'Respecte l’encapsulation (champ private) ; permet les attributs lecture seule (sans setter) et les attributs dérivés/calculés.'],
              [<strong>vs Classes-Enveloppes</strong>, 'Moins gourmande en mémoire ; évite la prolifération de petits objets enveloppes pour chaque attribut.'],
            ]}
          />
        ),
      },
    ],
  },
  {
    id: 'gl-exam2025-ex3-4',
    group: 'annales-exam',
    moduleId: 'g2',
    ref: 'Annale · Examen 2025-26 · Ex 3 & 4',
    title: 'Refactorings (origines & opérations) & Bases des Tests Unitaires',
    prompt: (
      <p>
        <strong>Ex 3 :</strong> 1) Les 3 origines historiques des refactorings. 2) Opérations de base sur les{' '}
        <strong>classes</strong>, les <strong>attributs</strong> et les <strong>méthodes</strong> (hors intra-méthode).{' '}
        <strong>Ex 4 :</strong> 1) Définir « unité ». 2) Définir les 3 propriétés d’un bon test unitaire :{' '}
        <strong>Isolation, Reproductibilité, Atomicité</strong>. 3) Un test unitaire doit-il exécuter le plus ou le moins
        de code possible ? Justifier.
      </p>
    ),
    steps: [
      {
        title: 'Ex 3 — 3 origines & catalogue officiel des opérations de refactoring',
        body: (
          <div className="space-y-2 text-sm">
            <p>
              <strong>Les 3 origines des opérations de refactoring :</strong> (1) Maintenance et évolution des logiciels,
              (2) Développement d’applications logicielles, (3) Développement de cadres logiciels (<em>frameworks</em>).
            </p>
            <ExTable
              headers={['Cible', 'Opérations de base (à connaître par cœur)']}
              monoCols={[1]}
              rows={[
                [<strong>Classes</strong>, 'Add, Remove, Rename'],
                [<strong>Attributs (classe ou instance)</strong>, 'Add, Remove, Rename, Move, PushDown, PullUp'],
                [<strong>Méthodes (hors intra-méthode)</strong>, 'Add, Remove, Rename, Move, PushDown, PullUp, Changement de signature'],
              ]}
            />
          </div>
        ),
      },
      {
        title: 'Ex 4 — Unité, 3 propriétés (IRA) et principe « le moins de code possible »',
        body: (
          <div className="space-y-2 text-sm">
            <p>
              <strong>Définition d’une unité :</strong> la <strong>plus petite partie testable</strong> d’un logiciel
              (typiquement une méthode ou une classe isolée).
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Isolation :</strong> un test ne dépend jamais d’autres tests ni de l’ordre d’exécution.</li>
              <li><strong>Reproductibilité :</strong> plusieurs exécutions donnent toujours le même résultat tant que le logiciel testé ne change pas.</li>
              <li><strong>Atomicité :</strong> un test réussit ou échoue entièrement — jamais de réussite partielle.</li>
            </ul>
            <ResultBanner>
              <strong>Plus ou moins de code ?</strong> Un test unitaire doit exécuter <strong>le MOINS de code
              possible</strong> : en cas d’échec, le domaine de recherche est minuscule et la localisation du bug est
              immédiate !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'gl-exam2025-ex5',
    group: 'annales-exam',
    moduleId: 'g6',
    ref: 'Annale · Examen 2025-26 · Ex 5',
    title: 'Machine d’état Thread : Enum vs Patron État + Réutilisation des Patterns',
    prompt: (
      <p>
        Soit la machine d’état d’un <code>Thread</code> (<code>READY</code> → <code>run()</code> → <code>RUNNING</code> ;
        <code>RUNNING</code> → <code>sleep()</code> → <code>BLOCKED</code> → <code>timeout()</code> →{' '}
        <code>RUNNING</code> ; <code>RUNNING</code> → <code>interrupt()</code> → <code>TERMINATED</code>). 1) Quelles
        sont les 2 alternatives d’implémentation et leurs avantages/inconvénients ? 2) Implémenter <code>Thread</code> en
        Java (exception <code>IllegalStateException</code> si état invalide). 3) Qu’est-ce qui est réellement{' '}
        <strong>réutilisable</strong> dans un patron de conception ?
      </p>
    ),
    steps: [
      {
        title: 'Q5.1 & Q5.2 — Alternative 1 (Enum + conditionnels) vs Alternative 2 (Patron État)',
        body: (
          <ExTable
            headers={['Critère', 'Attribut Enum / entier + if/switch', 'Patron de conception État (State)']}
            rows={[
              [<strong>Performance</strong>, 'Plus rapide (simple comparaison d’énumération).', 'Légèrement plus lent (délégation polymorphique + objets d’état).'],
              [<strong>Extensibilité</strong>, 'Difficile à étendre (il faut modifier tous les switch/if).', 'Très extensible : ajouter un état = ajouter une nouvelle classe.'],
              [<strong>Maintenabilité</strong>, 'Logique d’un état dispersée dans toutes les méthodes de Thread.', 'Haute cohésion : tout le code d’un état est regroupé dans sa classe.'],
            ]}
          />
        ),
      },
      {
        title: 'Q5.3 (Option A) — Implémentation par énumération',
        body: (
          <ExCode
            label="Thread.java — Version Enum + gardes IllegalStateException"
            color="text-amber-200"
            code={`public class Thread {
    enum State { READY, RUNNING, BLOCKED, TERMINATED }
    private State state = State.READY;

    public void run() {
        if (state != State.READY) throw new IllegalStateException();
        state = State.RUNNING;
    }
    public void sleep() {
        if (state != State.RUNNING) throw new IllegalStateException();
        state = State.BLOCKED;
    }
    public void timeout() {
        if (state != State.BLOCKED) throw new IllegalStateException();
        state = State.RUNNING;
    }
    public void interrupt() {
        if (state != State.RUNNING) throw new IllegalStateException();
        state = State.TERMINATED;
    }
}`}
          />
        ),
      },
      {
        title: 'Q5.3 (Option B) — Implémentation propre avec le Patron État (default throws)',
        body: (
          <ExCode
            label="Thread + ThreadState (méthodes default) + Ready / Running / Blocked / Terminated"
            color="text-emerald-200"
            code={`public interface ThreadState {
    default void run() { throw new IllegalStateException(); }
    default void sleep() { throw new IllegalStateException(); }
    default void timeout() { throw new IllegalStateException(); }
    default void interrupt() { throw new IllegalStateException(); }
}

public abstract class CommonState implements ThreadState {
    private final Thread thread;
    protected CommonState(Thread thread) { this.thread = thread; }
    protected Thread thread() { return thread; }
}

public class Ready extends CommonState {
    public Ready(Thread t) { super(t); }
    @Override public void run() { thread().setStateRunning(); }
}
public class Running extends CommonState {
    public Running(Thread t) { super(t); }
    @Override public void sleep() { thread().setStateBlocked(); }
    @Override public void interrupt() { thread().setStateTerminated(); }
}
public class Blocked extends CommonState {
    public Blocked(Thread t) { super(t); }
    @Override public void timeout() { thread().setStateRunning(); }
}
public class Terminated extends CommonState {
    public Terminated(Thread t) { super(t); }
}

public class Thread {
    private ThreadState state = new Ready(this);
    public void run()       { state.run(); }
    public void sleep()     { state.sleep(); }
    public void timeout()   { state.timeout(); }
    public void interrupt() { state.interrupt(); }
    void setStateRunning()    { state = new Running(this); }
    void setStateBlocked()    { state = new Blocked(this); }
    void setStateTerminated() { state = new Terminated(this); }
}`}
          />
        ),
      },
      {
        title: 'Q5.4 — Qu’est-ce qui est réutilisable dans un patron de conception ?',
        body: (
          <ResultBanner>
            <strong>Ce n’est PAS du code copier-coller !</strong> Ce qui est réutilisable dans un design pattern, c’est
            essentiellement <strong>la connaissance et l’expérience de développeurs expérimentés</strong> : la{' '}
            <strong>logique / stratégie de conception</strong> éprouvée pour résoudre un problème récurrent.
          </ResultBanner>
        ),
      },
    ],
  },
];
