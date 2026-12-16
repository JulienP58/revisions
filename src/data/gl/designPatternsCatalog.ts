import { PatternFamily } from './designPatternsQuiz';

export interface DesignPatternCodeEntry {
  id: string;
  name: string;
  englishName: string;
  family: PatternFamily;
  inCourse: boolean;
  definition: string;
  whenToUse: string;
  examTip: string;
  codeLabel: string;
  exampleCode: string;
}

export const PATTERN_FAMILY_META: Record<
  PatternFamily,
  { label: string; badge: string }
> = {
  creation: {
    label: 'Création',
    badge: 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/25',
  },
  structural: {
    label: 'Structure',
    badge: 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/25',
  },
  behavioral: {
    label: 'Comportement',
    badge: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
  },
};

export const DESIGN_PATTERNS_CATALOG: DesignPatternCodeEntry[] = [
  /* ===================== LES 15 PATRONS DU COURS CEL ===================== */
  {
    id: 'singleton',
    name: 'Singleton',
    englishName: 'Singleton',
    family: 'creation',
    inCourse: true,
    definition:
      'Garantit qu’une classe ne possède qu’une seule instance dans toute l’application, fournit un point d’accès global et permet une instanciation paresseuse (lazy).',
    whenToUse:
      'Ressource unique partagée : fabrique d’identifiants (Factory.INSTANCE), gestionnaire de configuration, journal de logs unique ou classe System.',
    examTip:
      'En Java, utiliser l’idiome de la classe porteuse (Holder) : paresseux ET thread-safe sans synchronized. Constructeur obligatoirement private !',
    codeLabel: 'Java — Idiome Holder (annale CC 2024-25)',
    exampleCode: `public final class SystemManager {
    private SystemManager() {} // Empêche tout new externe

    public static SystemManager getInstance() {
        return Holder.INSTANCE; // Chargé uniquement au 1er appel
    }

    private static final class Holder {
        private static final SystemManager INSTANCE = new SystemManager();
    }
}`,
  },
  {
    id: 'factory-method',
    name: 'Méthode de fabrication',
    englishName: 'Factory Method',
    family: 'creation',
    inCourse: true,
    definition:
      'Définit une méthode abstraite (ou surchargée) pour créer UN objet tout en laissant les sous-classes décider quelle classe concrète instancier.',
    whenToUse:
      'Un framework ou une classe parente manipule un produit générique (Document, Format) sans connaître à l’avance la sous-classe concrète à créer.',
    examTip:
      'Crée UN SEUL produit par héritage (souvent appelée depuis un Template Method), contrairement à Abstract Factory qui crée une FAMILLE de produits.',
    codeLabel: 'Java — Editor.createFormat() (exemple du cours)',
    exampleCode: `public abstract class Editor {
    protected abstract SupportFormat createFormat(); // Méthode de fabrication

    public void export(String content) {
        SupportFormat fmt = createFormat(); // Découplé du type concret
        fmt.write(content);
    }
}

public class JsonEditor extends Editor {
    @Override
    protected SupportFormat createFormat() {
        return new JsonFormat();
    }
}`,
  },
  {
    id: 'abstract-factory',
    name: 'Fabrique abstraite',
    englishName: 'Abstract Factory',
    family: 'creation',
    inCourse: true,
    definition:
      'Fournit une interface pour créer des FAMILLES d’objets liés ou dépendants sans jamais exposer leurs classes concrètes au client.',
    whenToUse:
      'Garantir la cohérence d’une famille complète (ex. thème UI Motif vs PM : Window + ScrollBar compatibles entre eux).',
    examTip:
      'Changer de famille = trivial (1 nouvelle fabrique). Ajouter un nouveau TYPE de produit = coûteux (modifie l’interface et toutes les fabriques).',
    codeLabel: 'Java — WidgetFactory (Motif vs PM, cours CEL)',
    exampleCode: `public interface WidgetFactory {
    Window createWindow();
    ScrollBar createScrollBar();
}

public class MotifWidgetFactory implements WidgetFactory {
    @Override public Window createWindow()       { return new MotifWindow(); }
    @Override public ScrollBar createScrollBar() { return new MotifScrollBar(); }
}

// Le client ne dépend que de WidgetFactory (jamais de new MotifWindow()) :
public void buildUI(WidgetFactory factory) {
    Window w = factory.createWindow();
    ScrollBar sb = factory.createScrollBar();
}`,
  },
  {
    id: 'flyweight',
    name: 'Poids-mouche',
    englishName: 'Flyweight',
    family: 'structural',
    inCourse: true,
    definition:
      'Réduit fortement l’empreinte mémoire en partageant un grand nombre de petits objets IMMUABLES (état intrinsèque) et en passant le contexte variable (état extrinsèque) en paramètre.',
    whenToUse:
      'Millions de caractères dans un éditeur, bases ADN (A, C, G, T), cache Integer.valueOf(-128..127) ou ImmutableInt [0..255] du TD 3.2.4.',
    examTip:
      'Règle d’or : les objets partagés doivent être IMMUABLES et ne jamais stocker d’état extrinsèque (ex. position x, y).',
    codeLabel: 'Java — Cache 0..255 + valueOf() (TD 3.2.4)',
    exampleCode: `public final class ImmutableInt {
    private static final ImmutableInt[] CACHE = new ImmutableInt[256];
    static {
        for (int i = 0; i < CACHE.length; i++) CACHE[i] = new ImmutableInt(i);
    }

    private final int value; // État intrinsèque immuable
    private ImmutableInt(int value) { this.value = value; }

    public static ImmutableInt valueOf(int v) {
        if (v >= 0 && v < CACHE.length) return CACHE[v]; // Instance partagée !
        return new ImmutableInt(v);
    }
}`,
  },
  {
    id: 'composite',
    name: 'Composite',
    englishName: 'Composite',
    family: 'structural',
    inCourse: true,
    definition:
      'Compose des objets en structures arborescentes (partie-tout) afin que les clients traitent uniformément les feuilles simples et les groupes composites.',
    whenToUse:
      'Arborescences récursives : fichiers et dossiers (File / SingleFile / Folder), graphiques (Line / Picture), suites de tests JUnit.',
    examTip:
      'Retenir le dilemme : déclarer add/remove dans Component (transparence, risque sur Leaf) vs dans Composite uniquement (sûreté de typage).',
    codeLabel: 'Java — FileNode : SingleFile (Leaf) & Folder (Composite)',
    exampleCode: `public interface FileNode {
    int size(); // Même opération sur un fichier ou tout un dossier !
}

public class SingleFile implements FileNode {
    private final int bytes;
    public SingleFile(int bytes) { this.bytes = bytes; }
    @Override public int size() { return bytes; }
}

public class Folder implements FileNode {
    private final List<FileNode> children = new ArrayList<>();
    public void add(FileNode child) { children.add(child); }

    @Override public int size() {
        int total = 0;
        for (FileNode c : children) total += c.size(); // Délégation récursive
        return total;
    }
}`,
  },
  {
    id: 'decorator',
    name: 'Décorateur',
    englishName: 'Decorator',
    family: 'structural',
    inCourse: true,
    definition:
      'Ajoute dynamiquement des responsabilités à un objet en l’enveloppant dans des couches qui implémentent EXACTEMENT la même interface que lui.',
    whenToUse:
      'Combiner librement des options à l’exécution sans explosion de sous-classes : java.io (BufferedInputStream), Character + Bouclier + Épée, SizeLimitedList.',
    examTip:
      'Ne JAMAIS hériter de la classe concrète ! Extraire une interface Component, envelopper 1 Component, et déléguer les méthodes non modifiées.',
    codeLabel: 'Java — Character + ShieldDecorator / SwordDecorator (annale CC)',
    exampleCode: `public interface Character {
    int attack();
    int defend();
}

public class ShieldDecorator implements Character {
    private final Character wrapped;
    public ShieldDecorator(Character c) { this.wrapped = c; }

    @Override public int attack() { return wrapped.attack(); }
    @Override public int defend() { return wrapped.defend() * 3; } // Enrichit !
}

// Empilement dynamique sans sous-classe ShieldAndSwordCharacter :
Character hero = new SwordDecorator(new ShieldDecorator(new RealCharacter()));`,
  },
  {
    id: 'facade',
    name: 'Façade',
    englishName: 'Facade',
    family: 'structural',
    inCourse: true,
    definition:
      'Fournit une interface unifiée et simplifiée devant un ensemble complexe de classes d’un sous-système afin de réduire le couplage côté client.',
    whenToUse:
      'Offrir un point d’entrée simple pour les cas d’usage courants (ex. Compiler.compile() masquant Scanner, Parser, AST et CodeGenerator).',
    examTip:
      'La Façade N’EMPÊCHE PAS les clients avancés d’accéder directement au sous-système. C’est une exception légitime au smell Middle Man.',
    codeLabel: 'Java — Compiler masquant tout le pipeline (cours CEL)',
    exampleCode: `public class Compiler {
    // Point d'entrée unique et simple pour 95 % des appelants
    public Bytecode compile(String sourceCode) {
        TokenStream tokens = new Scanner().scan(sourceCode);
        ProgramNode ast    = new Parser().parse(tokens);
        return new CodeGenerator().generate(ast);
    }
}

// Côté client : 1 seule dépendance au lieu de 4 classes internes !
Bytecode out = new Compiler().compile("int x = 42;");`,
  },
  {
    id: 'proxy',
    name: 'Proxy (Mandataire)',
    englishName: 'Proxy',
    family: 'structural',
    inCourse: true,
    definition:
      'Fournit un substitut de MÊME interface devant un objet réel afin de contrôler son accès (chargement paresseux, appel réseau, droits, comptage).',
    whenToUse:
      '4 variantes du cours : Proxy virtuel (ImageProxy lazy-loading), Proxy distant (Java RMI Stub), Proxy de protection (droits), Référence intelligente.',
    examTip:
      'Différence clé avec Décorateur : même structure UML, mais le Proxy CONTRÔLE / DIFFÈRE l’accès (crée souvent le RealSubject lui-même) au lieu d’empiler des options métier.',
    codeLabel: 'Java — Proxy virtuel ImageProxy (chargement paresseux)',
    exampleCode: `public interface Graphic {
    void draw();
}

public class ImageProxy implements Graphic {
    private final String fileName;
    private HighResImage realImage; // Reste null tant qu'on n'affiche pas !

    public ImageProxy(String fileName) { this.fileName = fileName; }

    @Override
    public void draw() {
        if (realImage == null) {
            realImage = new HighResImage(fileName); // Chargement différé (lazy)
        }
        realImage.draw();
    }
}`,
  },
  {
    id: 'state',
    name: 'État',
    englishName: 'State',
    family: 'behavioral',
    inCourse: true,
    definition:
      'Permet à un objet de changer de comportement lorsque son état interne évolue, en isolant chaque état dans sa propre classe au lieu de gros switch/if.',
    whenToUse:
      'Machines à états (Thread : READY/RUNNING/BLOCKED/TERMINATED, Connection : Offline/Online, protocole TCP).',
    examTip:
      'Les méthodes default dans l’interface State lèvent IllegalStateException par défaut ; les états sans champ propre peuvent être partagés en Singletons.',
    codeLabel: 'Java — Machine à états Thread (annale Examen 2025-26)',
    exampleCode: `public interface ThreadState {
    default void run(MyThread t)   { throw new IllegalStateException(); }
    default void sleep(MyThread t) { throw new IllegalStateException(); }
}

public class ReadyState implements ThreadState {
    @Override public void run(MyThread t) { t.setState(new RunningState()); }
}

public class MyThread {
    private ThreadState state = new ReadyState();
    public void run()   { state.run(this); }   // Délègue à l'état courant
    public void sleep() { state.sleep(this); }
    void setState(ThreadState next) { this.state = next; }
}`,
  },
  {
    id: 'strategy',
    name: 'Stratégie',
    englishName: 'Strategy',
    family: 'behavioral',
    inCourse: true,
    definition:
      'Définit une famille d’algorithmes, encapsule chacun dans une classe derrière une interface commune et les rend interchangeables à l’exécution.',
    whenToUse:
      'Changer librement d’algorithme par composition : tri (QuickSort / MergeSort), java.util.Comparator, stratégie de tarification ou de paiement.',
    examTip:
      'Stratégie = choix externe d’un algorithme (composition) ≠ État (transitions internes automatiques) ≠ Template Method (héritage).',
    codeLabel: 'Java — SortedList + SortStrategy interchangeable',
    exampleCode: `public interface SortStrategy<T extends Comparable<T>> {
    void sort(List<T> data);
}

public class QuickSort<T extends Comparable<T>> implements SortStrategy<T> {
    @Override public void sort(List<T> data) { /* tri rapide */ }
}

public class SortedList<T extends Comparable<T>> {
    private SortStrategy<T> strategy;
    public SortedList(SortStrategy<T> strategy) { this.strategy = strategy; }
    public void setStrategy(SortStrategy<T> s)  { this.strategy = s; }
    public void sort(List<T> items)             { strategy.sort(items); }
}`,
  },
  {
    id: 'null-object',
    name: 'Objet nul',
    englishName: 'Null Object',
    family: 'behavioral',
    inCourse: true,
    definition:
      'Fournit un substitut implémentant la même interface avec un comportement neutre (« ne fait rien » ou valeur par défaut) pour éliminer les tests if (x != null).',
    whenToUse:
      'Logger désactivé (NullLog), collection vide (Collections.emptyList()), client inconnu (NullCustomer), itérateur vide (NullIterator).',
    examTip:
      'Un Null Object est souvent implémenté en Singleton et reste TOUJOURS nul (il ne se transforme jamais en objet réel). Alternative moderne : Optional<T>.',
    codeLabel: 'Java — NullLog supprime les tests if (log != null)',
    exampleCode: `public interface Logger {
    void info(String message);
}

public final class NullLogger implements Logger {
    public static final NullLogger INSTANCE = new NullLogger();
    private NullLogger() {}
    @Override public void info(String message) { /* ne fait rien */ }
}

public class PaymentService {
    private final Logger log;
    public PaymentService(Logger log) {
        this.log = (log != null) ? log : NullLogger.INSTANCE;
    }
    public void pay() { log.info("Paiement OK"); } // Zéro if (log != null) !
}`,
  },
  {
    id: 'template-method',
    name: 'Méthode patron',
    englishName: 'Template Method',
    family: 'behavioral',
    inCourse: true,
    definition:
      'Définit le squelette fixe d’un algorithme dans une super-classe et délègue certaines étapes variables (crochets / opérations primitives) aux sous-classes.',
    whenToUse:
      'Frameworks et pipelines à étapes ordonnées : Application.openDocument() appelant canOpen(), doCreateDocument(), doRead() ; AbstractList du JDK.',
    examTip:
      'Repose sur l’HÉRITAGE (principe d’Hollywood : « ne nous appelez pas, nous vous appellerons »). Minimiser le nombre de méthodes abstraites à redéfinir.',
    codeLabel: 'Java — Squelette final + crochets abstraits (MacApp)',
    exampleCode: `public abstract class Application {
    // Squelette fixe : ordre des étapes verrouillé par final
    public final void openDocument(String path) {
        if (!canOpen(path)) return;
        Document doc = doCreateDocument(); // Crochet (Factory Method)
        doRead(doc, path);                 // Crochet primitif
    }

    protected boolean canOpen(String path) { return true; } // Hook optionnel
    protected abstract Document doCreateDocument();
    protected abstract void doRead(Document doc, String path);
}`,
  },
  {
    id: 'command',
    name: 'Commande',
    englishName: 'Command',
    family: 'behavioral',
    inCourse: true,
    definition:
      'Encapsule une requête ou une action sous forme d’objet autonome afin de la paramétrer, la mettre en file, la journaliser ou l’annuler (Undo / Redo).',
    whenToUse:
      'Boutons de menu, historique Undo/Redo, macros (Commande + Composite), tâches asynchrones (java.lang.Runnable + Executor).',
    examTip:
      'En Java 8+, une simple lambda (() -> editor.save()) ou référence de méthode (editor::save) remplace une classe ConcreteCommand sans état.',
    codeLabel: 'Java — Command avec execute() / undo() + Invoker',
    exampleCode: `public interface Command {
    void execute();
    void undo();
}

public class WriteCommand implements Command {
    private final Editor editor;
    private final String text;
    public WriteCommand(Editor e, String t) { this.editor = e; this.text = t; }

    @Override public void execute() { editor.append(text); }
    @Override public void undo()    { editor.deleteLast(text.length()); }
}

// Invoker (ex. barre d'outils ou file d'historique) :
Deque<Command> history = new ArrayDeque<>();
Command cmd = new WriteCommand(editor, "Hello");
cmd.execute();
history.push(cmd);`,
  },
  {
    id: 'iterator',
    name: 'Itérateur',
    englishName: 'Iterator',
    family: 'behavioral',
    inCourse: true,
    definition:
      'Fournit un moyen uniforme de parcourir séquentiellement les éléments d’une collection sans jamais exposer sa structure interne (tableau, liste, arbre).',
    whenToUse:
      'Parcourir plusieurs types de collections avec le même code (for-each / java.util.Iterator) ou fournir plusieurs parcours (préfixe, infixe).',
    examTip:
      'Externe (le client appelle hasNext/next : pratique pour comparer 2 collections) vs Interne (la collection appelle un Consumer/Predicate : forEach, select, collect).',
    codeLabel: 'Java — Itérateur externe (Iterator<T>) & interne (forEach)',
    exampleCode: `public class SimpleRange implements Iterable<Integer> {
    private final int start, end;
    public SimpleRange(int start, int end) { this.start = start; this.end = end; }

    @Override
    public Iterator<Integer> iterator() {
        return new Iterator<>() {
            private int current = start;
            @Override public boolean hasNext() { return current <= end; }
            @Override public Integer next()    { return current++; }
        };
    }
}
// Utilisation transparente sans connaître le stockage interne :
for (int n : new SimpleRange(1, 5)) System.out.println(n);`,
  },
  {
    id: 'double-dispatch',
    name: 'Double Dispatch',
    englishName: 'Double Dispatch',
    family: 'behavioral',
    inCourse: true,
    definition:
      'Simule le dispatch multiple en Java (qui ne fait que du simple dispatch sur le receveur) grâce à deux appels polymorphes successifs inversant receveur et argument.',
    whenToUse:
      'Quand le comportement dépend du type DYNAMIQUE de DEUX objets (TD 3.6.1 : additionner SingleMoney et MoneyBag sans aucun instanceof ; base du patron Visiteur).',
    examTip:
      'Attention : en Java, le choix d’une surcharge (display(Graphic) vs display(Shape)) dépend du type STATIQUE de l’argument ! Le 2e appel résout le type dynamique.',
    codeLabel: 'Java — Money : SingleMoney & MoneyBag sans instanceof (TD 3.6.1)',
    exampleCode: `public interface Money {
    Money add(Money other);
    Money addSingleMoney(SingleMoney m);
    Money addMoneyBag(MoneyBag bag);
}

public final class SingleMoney implements Money {
    @Override
    public Money add(Money other) {
        // 1er dispatch : on sait que this est SingleMoney
        // 2e dispatch  : on inverse receveur et argument !
        return other.addSingleMoney(this);
    }
    @Override public Money addSingleMoney(SingleMoney m) { /* même devise ? */ return this; }
    @Override public Money addMoneyBag(MoneyBag bag)     { return new MoneyBag(bag, this); }
}`,
  },

  /* ===================== LES 10 AUTRES PATRONS GoF ===================== */
  {
    id: 'builder',
    name: 'Monteur',
    englishName: 'Builder',
    family: 'creation',
    inCourse: false,
    definition:
      'Sépare la construction étape par étape d’un objet complexe de sa représentation finale, permettant d’obtenir plusieurs représentations avec le même processus.',
    whenToUse:
      'Objets complexes avec de nombreux paramètres optionnels ou convertisseurs multi-formats (StringBuilder, HttpRequest.Builder, export RTF → HTML/PDF).',
    examTip:
      'Contrairement à Abstract Factory (famille de produits immédiate), Builder assemble UN seul objet complexe progressivement avant build().',
    codeLabel: 'Java — Builder fluide évitant un constructeur à 8 paramètres',
    exampleCode: `public final class HttpRequest {
    private final String url, method;
    private final int timeoutMs;

    private HttpRequest(Builder b) {
        this.url = b.url; this.method = b.method; this.timeoutMs = b.timeoutMs;
    }

    public static class Builder {
        private final String url;
        private String method = "GET";
        private int timeoutMs = 5000;

        public Builder(String url)          { this.url = url; }
        public Builder method(String m)     { this.method = m; return this; }
        public Builder timeout(int ms)      { this.timeoutMs = ms; return this; }
        public HttpRequest build()          { return new HttpRequest(this); }
    }
}
// HttpRequest req = new HttpRequest.Builder("https://api.ex").method("POST").build();`,
  },
  {
    id: 'prototype',
    name: 'Prototype',
    englishName: 'Prototype',
    family: 'creation',
    inCourse: false,
    definition:
      'Crée de nouveaux objets en clonant une instance modèle existante (le prototype) plutôt qu’en invoquant directement le constructeur d’une classe concrète.',
    whenToUse:
      'Dupliquer un objet déjà coûteusement configuré (formes graphiques dans un éditeur, documents pré-remplis) sans coupler le client aux sous-classes.',
    examTip:
      'Toujours distinguer copie superficielle (shallow copy : références partagées) et copie profonde (deep copy : objets internes dupliqués).',
    codeLabel: 'Java — Clonage polymorphe via interface Prototype',
    exampleCode: `public interface Shape {
    Shape copy();
}

public class Circle implements Shape {
    private final int radius;
    private final String color;

    public Circle(int radius, String color) { this.radius = radius; this.color = color; }

    @Override
    public Shape copy() {
        return new Circle(this.radius, this.color); // Clone sans que le client connaisse Circle
    }
}`,
  },
  {
    id: 'adapter',
    name: 'Adaptateur',
    englishName: 'Adapter',
    family: 'structural',
    inCourse: false,
    definition:
      'Convertit l’interface d’une classe existante en une autre interface attendue par le client pour faire collaborer deux classes aux interfaces incompatibles.',
    whenToUse:
      'Intégrer une bibliothèque externe ou legacy sans la modifier (ex. InputStreamReader adapte un InputStream en Reader ; Arrays.asList).',
    examTip:
      'L’Adaptateur CHANGE l’interface d’un objet existant ; le Décorateur et le Proxy CONSERVENT exactement la même interface.',
    codeLabel: 'Java — Adaptateur par objet traduisant une API legacy',
    exampleCode: `public interface PaymentGateway {
    void payEuros(double euros);
}

public class LegacyBankApi {
    public void sendCents(int cents) { /* API incompatible */ }
}

public class BankAdapter implements PaymentGateway {
    private final LegacyBankApi legacy;
    public BankAdapter(LegacyBankApi legacy) { this.legacy = legacy; }

    @Override
    public void payEuros(double euros) {
        legacy.sendCents((int) Math.round(euros * 100)); // Adapte l'interface !
    }
}`,
  },
  {
    id: 'bridge',
    name: 'Pont',
    englishName: 'Bridge',
    family: 'structural',
    inCourse: false,
    definition:
      'Découple une abstraction de son implémentation par composition afin que les deux hiérarchies puissent évoluer indépendamment sans explosion combinatoire.',
    whenToUse:
      'Deux dimensions orthogonales (ex. Formes × Moteurs de rendu OpenGL/SVG, ou JDBC Connection × Driver).',
    examTip:
      'Conçu A PRIORI pour éviter N × M sous-classes (ex. CircleOpenGL, CircleSVG, SquareOpenGL…) ; Adaptateur rattrape A POSTERIORI une incompatibilité.',
    codeLabel: 'Java — Découplage Shape (Abstraction) ↔ Renderer (Implémentation)',
    exampleCode: `public interface Renderer {
    void renderCircle(int r);
}

public abstract class Shape {
    protected final Renderer renderer; // Le "Pont" par composition !
    protected Shape(Renderer renderer) { this.renderer = renderer; }
    public abstract void draw();
}

public class Circle extends Shape {
    private final int radius;
    public Circle(Renderer r, int radius) { super(r); this.radius = radius; }
    @Override public void draw() { renderer.renderCircle(radius); }
}`,
  },
  {
    id: 'chain-of-responsibility',
    name: 'Chaîne de responsabilités',
    englishName: 'Chain of Responsibility',
    family: 'behavioral',
    inCourse: false,
    definition:
      'Évite de coupler l’émetteur d’une requête à son destinataire en faisant circuler la requête le long d’une chaîne de gestionnaires jusqu’à ce que l’un d’eux la traite.',
    whenToUse:
      'Pipelines de filtres HTTP (Servlet FilterChain), niveaux de logs, chaînes de validation ou d’approbation.',
    examTip:
      'Rien ne garantit que la requête sera traitée si elle arrive en bout de chaîne : prévoir un maillon final par défaut.',
    codeLabel: 'Java — Chaîne de gestionnaires avec successeur',
    exampleCode: `public abstract class SupportHandler {
    private SupportHandler next;
    public SupportHandler linkWith(SupportHandler next) { this.next = next; return next; }

    public void handle(int severity) {
        if (canHandle(severity)) {
            process(severity);
        } else if (next != null) {
            next.handle(severity); // Passe le relais au maillon suivant
        }
    }
    protected abstract boolean canHandle(int severity);
    protected abstract void process(int severity);
}`,
  },
  {
    id: 'interpreter',
    name: 'Interpréteur',
    englishName: 'Interpreter',
    family: 'behavioral',
    inCourse: false,
    definition:
      'Définit une représentation en arbre syntaxique (AST) pour un petit langage formel ainsi qu’une méthode interpret() qui évalue ses expressions.',
    whenToUse:
      'Petites grammaires simples : expressions booléennes, formules arithmétiques, règles de filtrage ou expressions régulières.',
    examTip:
      'S’appuie sur un Composite (expressions terminales = feuilles, non-terminales = nœuds internes). Devient lourd dès que la grammaire grandit.',
    codeLabel: 'Java — Évaluation d’expressions arithmétiques (AST)',
    exampleCode: `public interface Expr {
    int interpret();
}

public record NumberExpr(int value) implements Expr {
    @Override public int interpret() { return value; }
}

public record AddExpr(Expr left, Expr right) implements Expr {
    @Override public int interpret() { return left.interpret() + right.interpret(); }
}

// (3 + 4) + 5 = 12
Expr ast = new AddExpr(new AddExpr(new NumberExpr(3), new NumberExpr(4)), new NumberExpr(5));`,
  },
  {
    id: 'mediator',
    name: 'Médiateur',
    englishName: 'Mediator',
    family: 'behavioral',
    inCourse: false,
    definition:
      'Encapsule les interactions complexes entre plusieurs objets collègues dans un coordinateur central afin d’éviter un maillage de dépendances tous-vers-tous.',
    whenToUse:
      'Boîte de dialogue où boutons, cases à cocher et champs s’influencent mutuellement, salon de chat ou tour de contrôle.',
    examTip:
      'Transforme un couplage N×N en étoile (1 médiateur). Attention à ne pas le laisser grossir en God Class ! Exception légitime au smell Middle Man.',
    codeLabel: 'Java — ChatRoom coordonnant des User qui ne se connaissent pas',
    exampleCode: `public interface ChatMediator {
    void broadcast(String message, User sender);
}

public class ChatRoom implements ChatMediator {
    private final List<User> users = new ArrayList<>();
    public void join(User u) { users.add(u); }

    @Override
    public void broadcast(String msg, User sender) {
        for (User u : users) {
            if (u != sender) u.receive(msg); // Les Users ne parlent qu'au Médiateur
        }
    }
}`,
  },
  {
    id: 'memento',
    name: 'Mémento',
    englishName: 'Memento',
    family: 'behavioral',
    inCourse: false,
    definition:
      'Capture et externalise un instantané (snapshot) de l’état interne d’un objet afin de pouvoir le restaurer plus tard sans violer son encapsulation.',
    whenToUse:
      'Sauvegarde de checkpoints dans un éditeur, rollback de transaction, annulation d’état sans exposer les champs privés.',
    examTip:
      '3 rôles : Originator (crée/restaure), Memento (instantané opaque), Caretaker (stocke l’historique sans jamais lire le contenu du Memento).',
    codeLabel: 'Java — Originator + Snapshot opaque + Caretaker',
    exampleCode: `public class TextEditor {
    private String content = "";
    public void type(String words) { content += words; }

    public Snapshot save()           { return new Snapshot(content); }
    public void restore(Snapshot s)  { this.content = s.state; }

    // Memento opaque : le Caretaker ne peut pas lire/modifier state !
    public static final class Snapshot {
        private final String state;
        private Snapshot(String state) { this.state = state; }
    }
}`,
  },
  {
    id: 'observer',
    name: 'Observateur',
    englishName: 'Observer',
    family: 'behavioral',
    inCourse: false,
    definition:
      'Définit une dépendance 1-à-N entre un Sujet et ses Observateurs : dès que l’état du Sujet change, tous les abonnés sont notifiés automatiquement.',
    whenToUse:
      'Architecture Modèle-Vue (MVC), événements GUI (Swing/DOM listeners), flux de prix boursiers ou notifications réactives.',
    examTip:
      'Couplage lâche : le Sujet ignore la classe concrète de ses observateurs. Pense à detach() pour éviter les fuites mémoire !',
    codeLabel: 'Java — Subject (subscribe / notify) & Observer',
    exampleCode: `public interface PriceListener {
    void onPriceChanged(double newPrice);
}

public class StockTicker {
    private final List<PriceListener> listeners = new ArrayList<>();
    public void subscribe(PriceListener l)   { listeners.add(l); }
    public void unsubscribe(PriceListener l) { listeners.remove(l); }

    public void setPrice(double price) {
        for (PriceListener l : listeners) l.onPriceChanged(price);
    }
}`,
  },
  {
    id: 'visitor',
    name: 'Visiteur',
    englishName: 'Visitor',
    family: 'behavioral',
    inCourse: false,
    definition:
      'Sépare une opération de la structure d’objets hétérogène sur laquelle elle opère, permettant d’ajouter de nouvelles opérations sans modifier les classes d’éléments.',
    whenToUse:
      'Compilateurs (vérification de types, optimisation, export sur un AST stable), export multi-formats (XML/JSON) ou java.nio.file.FileVisitor.',
    examTip:
      'Repose sur le Double Dispatch (element.accept(v) → v.visitConcrete(this)). Facile d’ajouter une opération ; très coûteux d’ajouter un nouveau type d’élément.',
    codeLabel: 'Java — accept(Visitor) + visit(Element) via Double Dispatch',
    exampleCode: `public interface ShapeVisitor {
    void visit(Circle c);
    void visit(Rectangle r);
}

public interface Shape {
    void accept(ShapeVisitor visitor);
}

public class Circle implements Shape {
    @Override public void accept(ShapeVisitor v) { v.visit(this); } // 2e dispatch !
}

public class AreaVisitor implements ShapeVisitor {
    @Override public void visit(Circle c)    { /* calcule aire cercle */ }
    @Override public void visit(Rectangle r) { /* calcule aire rectangle */ }
}`,
  },
];
