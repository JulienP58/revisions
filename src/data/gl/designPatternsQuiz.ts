export type PatternFamily = 'creation' | 'structural' | 'behavioral';
export type PatternQuizAngle = 'annale-qcm' | 'scenario' | 'code' | 'faux-amis' | 'uml-cons';

export interface DesignPatternCard {
  id: string;
  name: string;
  englishName: string;
  family: PatternFamily;
  intent: string;
  variability: string;
  examples: string;
  umlCue: string;
  trap: string;
}

export interface DesignPatternQuestion {
  id: string;
  angle: PatternQuizAngle;
  patternTag: string;
  question: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DesignPatternDuel {
  id: string;
  pairLabel: string;
  left: string;
  right: string;
  clue: string;
  winner: 'left' | 'right';
  explanation: string;
}

export const DESIGN_PATTERN_CARDS: DesignPatternCard[] = [
  {
    id: 'singleton',
    name: 'Singleton',
    englishName: 'Singleton',
    family: 'creation',
    intent: 'Garantir une unique instance d’une classe, fournir un point d’accès global et encapsuler son instanciation paresseuse.',
    variability: 'Instance unique / pool contrôlé',
    examples: 'Java classe porteuse Holder · Factory.INSTANCE · FabriqueCaractere · Collections.EMPTY_LIST · Ruby include Singleton · Scala object · Groovy @Singleton',
    umlCue: 'Constructeur -make() privé + méthode statique +instance() + auto-association [1] uniqueInstance',
    trap: 'Enfreint SRP, multithread naïf crée plusieurs instances, réduit la testabilité des clients. Une variable globale n’empêche PAS new !',
  },
  {
    id: 'factory-method',
    name: 'Méthode de fabrication',
    englishName: 'Factory Method',
    family: 'creation',
    intent: 'Définir une interface pour créer UN objet tout en laissant les sous-classes décider quelle classe concrète instancier.',
    variability: 'Objet créé (1 produit)',
    examples: 'Editor.createSupportFormat() → JSONEditor / XMLEditor · Application.doCreateDocument() (crochet Template Method) · Loan.createTermLoan()',
    umlCue: 'Creator (factoryMethod()) ← ConcreteCreator ; Product ← ConcreteProduct',
    trap: '2 variantes : Créateur abstrait sans défaut ou concret avec produit par défaut. Ne gère qu’un produit, contrairement à Abstract Factory.',
  },
  {
    id: 'abstract-factory',
    name: 'Fabrique abstraite',
    englishName: 'Abstract Factory',
    family: 'creation',
    intent: 'Fournir une interface pour créer des FAMILLES d’objets liés ou dépendants sans exposer leurs classes concrètes.',
    variability: 'Famille cohérente d’objets créés',
    examples: 'WidgetFactory → MotifWidgetFactory / PMWidgetFactory créant (Window + ScrollBar)',
    umlCue: 'AbstractFactory (createA(), createB()) ← ConcreteFactory1/2 → familles cohérentes',
    trap: 'Changer de famille = très facile ; ajouter un NOUVEAU TYPE de produit = très difficile (modifie l’interface et toutes les fabriques). Souvent Singletons.',
  },
  {
    id: 'flyweight',
    name: 'Poids-mouche',
    englishName: 'Flyweight',
    family: 'structural',
    intent: 'Économiser la mémoire en partageant un grand nombre de petits objets immuables dont l’état extrinsèque est passé en paramètre.',
    variability: 'Partage d’état intrinsèque vs extrinsèque',
    examples: 'Bases ADN (G, A, T, C) · FabriqueCaractere (IdentityHashMap) · Integer.valueOf [-128..127] · TD ImmutableInt [0..255]',
    umlCue: 'FlyweightFactory (cache) → Flyweight (operation(extrinsicState))',
    trap: 'Les objets partagés doivent être IMMUABLES ; l’état extrinsèque (position, police) ne doit JAMAIS être stocké dedans.',
  },
  {
    id: 'composite',
    name: 'Composite',
    englishName: 'Composite',
    family: 'structural',
    intent: 'Composer des objets en structures arborescentes partie-tout et traiter feuilles et composites de manière UNIFORME.',
    variability: 'Hiérarchie récursive partie-tout',
    examples: 'Graphics ← Line/Text/Picture · File/SingleFile/Folder (avec cache size) · java.awt.Component & Container · Suite de tests JUnit',
    umlCue: 'Component ← Leaf & Composite (agrège 0..* Component)',
    trap: 'Dilemme de conception : déclarer add/remove dans Component (transparence, risque sur Leaf) vs dans Composite (sûreté de typage).',
  },
  {
    id: 'decorator',
    name: 'Décorateur',
    englishName: 'Decorator',
    family: 'structural',
    intent: 'Ajouter DYNAMIQUEMENT des responsabilités à un objet en l’enveloppant dans des couches partageant la même interface.',
    variability: 'Comportement d’objet ajouté dynamiquement',
    examples: 'Starbuzz Coffee · java.io.FilterInputStream (Buffered/Data) · Collections.synchronizedCollection · TD SizeLimitedList',
    umlCue: 'Component ← ConcreteComponent & Decorator (enveloppe 1 Component)',
    trap: 'Identité objet cassée (dec != comp) + prolifération de petits objets + garder Component léger (peu d’attributs).',
  },
  {
    id: 'facade',
    name: 'Façade',
    englishName: 'Facade',
    family: 'structural',
    intent: 'Fournir une interface unifiée et SIMPLIFIÉE devant un ensemble complexe de classes d’un sous-système.',
    variability: 'Point d’entrée simplifié (couplage réduit)',
    examples: 'Compiler.compile() masquant Scanner, Parser, ProgramNodeBuilder, CodeGenerator, BytecodeStream',
    umlCue: 'Client → Facade → Sous-système (plusieurs classes internes)',
    trap: 'La Façade seule N’EMPÊCHE PAS les clients d’accéder directement aux classes du sous-système !',
  },
  {
    id: 'proxy',
    name: 'Proxy (Mandataire)',
    englishName: 'Proxy',
    family: 'structural',
    intent: 'Fournir un substitut de MÊME INTERFACE pour contrôler l’accès à un objet (chargement paresseux, réseau, droits, comptage).',
    variability: 'Contrôle d’accès / indirection transparente',
    examples: 'Virtuel : ImageProxy (draw/getExtent) · Distant : Java RMI (Remote, Stub, Skeleton, UnicastRemoteObject) · Protection · Smart Pointer',
    umlCue: 'Subject ← RealSubject & Proxy (référence [0..1] RealSubject)',
    trap: 'À la différence du Décorateur, le Proxy ne vise pas à empiler des comportements métiers mais à contrôler/différer/déporter l’accès.',
  },
  {
    id: 'state',
    name: 'État',
    englishName: 'State',
    family: 'behavioral',
    intent: 'Permettre à un objet de modifier son comportement lorsque son ÉTAT INTERNE change, en isolant chaque état dans une classe.',
    variability: 'Comportement selon l’état interne',
    examples: 'TCP/IP (Open, Close, Idle) · DrawingContext · TD 3.6.2 Connection (Offline / Online : Available, FreeForChat, NotAvailable)',
    umlCue: 'Context ◆→ [1] State ← ConcreteStateA / ConcreteStateB (transitions)',
    trap: 'Les instances d’état sont partageables entre plusieurs contextes SI elles n’ont pas de propriétés propres (State + Flyweight/Singleton).',
  },
  {
    id: 'strategy',
    name: 'Stratégie',
    englishName: 'Strategy',
    family: 'behavioral',
    intent: 'Définir une famille d’ALGORITHMES, encapsuler chacun d’eux et les rendre interchangeables à l’exécution.',
    variability: 'Algorithmes interchangeables',
    examples: 'SortedList (BubbleSort, QuickSort, MergeSort) · Collections + java.util.Comparator · HttpServlet + HttpServletRequest/Response · WriteStrategy',
    umlCue: 'Context ◇— [1] algorithm — Strategy ← ConcreteStrategyA/B',
    trap: 'Le client doit connaître les différences entre stratégies pour choisir ; surcoût de communication Contexte ↔ Stratégie ; templates en C++.',
  },
  {
    id: 'null-object',
    name: 'Objet nul',
    englishName: 'Null Object',
    family: 'behavioral',
    intent: 'Fournir un substitut partageant la même interface qui « ne fait rien » (ou valeur par défaut) pour supprimer les tests `null`.',
    variability: 'Comportement neutre / valeur nulle typée',
    examples: 'Service → Log (NullLog) · NullCustomer (isNil() == true) · OpenJDK Collections.EMPTY_LIST (EmptyList) · NullIterator · Alt. Optional<T>',
    umlCue: 'Client → AbstractCollaborator ← ActualCollaborator & NullCollaborator',
    trap: 'Souvent Singleton (ou Stratégie/État particulier). Un objet nul reste toujours nul : il NE PEUT PAS se transformer en objet réel !',
  },
  {
    id: 'template-method',
    name: 'Méthode patron',
    englishName: 'Template Method',
    family: 'behavioral',
    intent: 'Définir le SQUELETTE fixe d’un algorithme dans une super-classe et déléguer certaines étapes (crochets) aux sous-classes.',
    variability: 'Étapes variables dans un squelette fixe (héritage)',
    examples: 'Application.openDocument() + crochets canOpenDocument(), doCreateDocument(), aboutToOpenDocument(), doRead() (préfixe Do- MacApp)',
    umlCue: 'AbstractClass (templateMethod() appelle doStep1(), doStep2()) ← ConcreteClass',
    trap: 'Minimiser le nombre d’opérations primitives à redéfinir sinon le framework devient pénible à utiliser. Basé sur l’héritage (vs Stratégie par composition).',
  },
  {
    id: 'command',
    name: 'Commande',
    englishName: 'Command',
    family: 'behavioral',
    intent: 'Encapsuler une REQUÊTE / ACTION sous forme d’objet pour la paramétrer, la mettre en file, la journaliser ou l’annuler (Undo/Redo).',
    variability: 'Actions / Requêtes',
    examples: 'Executor (Invoker) + java.lang.Runnable (Command) ← Thread / TimerTask · Macro (Commande + Composite) · Lambdas () -> editor.open() & editor::open',
    umlCue: 'Invoker → Command (execute()) ← ConcreteCommand → Receiver',
    trap: 'Se combine naturellement avec Composite pour les Macros ; en Java 8+, une lambda ou référence de méthode remplace la classe anonyme.',
  },
  {
    id: 'iterator',
    name: 'Itérateur',
    englishName: 'Iterator',
    family: 'behavioral',
    intent: 'Parcourir séquentiellement les éléments d’un agrégat sans exposer sa représentation interne.',
    variability: 'Algorithme de parcours',
    examples: 'java.util.Iterator (externe, fail-fast modCount) · Iterable.forEach & TD select/forAll/collect (interne) · NullIterator (isDone() == true)',
    umlCue: 'Aggregate (createIterator()) ↔ Iterator (first, next, isDone, currentItem)',
    trap: 'Externe = souple (comparer 2 collections) ; Interne = idéal pour Composite récursif. En Java : classe interne pour accès privilégié (friend en C++).',
  },
  {
    id: 'double-dispatch',
    name: 'Double Dispatch',
    englishName: 'Double Dispatch',
    family: 'behavioral',
    intent: 'Simuler le multiple dispatch en Java (simple dispatch) en effectuant 2 appels polymorphes qui inversent receveur et argument.',
    variability: 'Comportement dépendant du type dynamique de DEUX objets',
    examples: 'TD 3.6.1 Money (SingleMoney + MoneyBag : amount.addMoneyBag(this)) · Piège Display.main() : d.display(gb) appelle display(Graphic) !',
    umlCue: 'a.op(b) → b.opA(this) (2e liaison dynamique sur b)',
    trap: 'Inconvénient majeur : l’interface Money doit déclarer addSingleMoney et addMoneyBag → elle dépend de ses propres implémentations.',
  },
  {
    id: 'builder',
    name: 'Monteur',
    englishName: 'Builder',
    family: 'creation',
    intent: 'Séparer la construction pas à pas d’un objet complexe de sa représentation finale pour que le même processus crée différentes représentations.',
    variability: 'Processus de construction et représentation construite',
    examples: 'StringBuilder · Stream.Builder · Convertisseur RTF vers HTML / PDF / Texte',
    umlCue: 'Director → Builder (buildPartA/B) ← ConcreteBuilder → Product',
    trap: 'Contrairement à Abstract Factory (famille de produits immédiate), Monteur construit UN objet complexe étape par étape.',
  },
  {
    id: 'prototype',
    name: 'Prototype',
    englishName: 'Prototype',
    family: 'creation',
    intent: 'Créer de nouveaux objets en clonant une instance existante (prototype) au lieu d’instancier explicitement par classe concrète.',
    variability: 'Classes à instancier spécifiées à l’exécution',
    examples: 'Object.clone() / Cloneable · Éditeur graphique dupliquant des outils configurés dynamiquement',
    umlCue: 'Client → Prototype (clone()) ← ConcretePrototype',
    trap: 'Attention à la différence copie superficielle (shallow copy) vs copie profonde (deep copy) lors du clonage.',
  },
  {
    id: 'adapter',
    name: 'Adaptateur',
    englishName: 'Adapter',
    family: 'structural',
    intent: 'Convertir l’interface d’une classe existante en une autre interface attendue par le client afin de réutiliser des classes incompatibles.',
    variability: 'Interfaces d’objets incompatibles',
    examples: 'Arrays.asList() · InputStreamReader (pont InputStream → Reader)',
    umlCue: 'Client → Target ← Adapter → Adaptee (adaptation par objet ou classe)',
    trap: 'Adaptateur CHANGE l’interface d’une classe existante ; Décorateur et Proxy CONSERVENT la même interface.',
  },
  {
    id: 'bridge',
    name: 'Pont',
    englishName: 'Bridge',
    family: 'structural',
    intent: 'Découpler une abstraction de son implémentation afin que les deux puissent varier et être changées indépendamment à l’exécution.',
    variability: 'Abstraction et implémentation indépendantes',
    examples: 'JDBC (Connection / Driver) · Window → WindowImpl (XWindow / PMWindow)',
    umlCue: 'Abstraction → Implementor ← ConcreteImplementorA / B (composition au lieu de produit cartésien d’héritages)',
    trap: 'Ne pas confondre avec Adaptateur : Pont est conçu A PRIORI pour séparer 2 dimensions orthogonales ; Adaptateur corrige A POSTERIORI une incompatibilité.',
  },
  {
    id: 'chain-of-responsibility',
    name: 'Chaîne de responsabilités',
    englishName: 'Chain of Responsibility',
    family: 'behavioral',
    intent: 'Permettre à plusieurs objets de traiter une requête sans connaître a priori le gestionnaire, en passant la requête le long d’une chaîne.',
    variability: 'Objet destinataire traitant une requête',
    examples: 'Filtres Servlet (`FilterChain`) · Hiérarchie de gestionnaires de logs (`Logger` parent)',
    umlCue: 'Handler (successor : Handler, handleRequest()) ← ConcreteHandler1 / 2',
    trap: 'Rien ne garantit que la requête sera traitée si elle atteint la fin de la chaîne (prévoir un maillon par défaut).',
  },
  {
    id: 'interpreter',
    name: 'Interpréteur',
    englishName: 'Interpreter',
    family: 'behavioral',
    intent: 'Définir une représentation grammaticale (AST) pour un langage simple ainsi qu’un interpréteur qui évalue les expressions de ce langage.',
    variability: 'Grammaire et évaluation d’un petit langage',
    examples: 'Expressions régulières (`java.util.regex.Pattern`) · Évaluation d’expressions booléennes / arithmétiques',
    umlCue: 'AbstractExpression (interpret(Context)) ← TerminalExpression / NonTerminalExpression (Composite)',
    trap: 'Devient vite lourd à maintenir pour des grammaires complexes (une classe par règle).',
  },
  {
    id: 'mediator',
    name: 'Médiateur',
    englishName: 'Mediator',
    family: 'behavioral',
    intent: 'Encapsuler les interactions complexes entre un ensemble d’objets collègues afin d’éviter un couplage tous-vers-tous en étoile.',
    variability: 'Modalités de communication entre objets',
    examples: 'DialogDirector coordonnant boutons/champs/listes · Tour de contrôle aérien',
    umlCue: 'Mediator ↔ Colleague (chaque collègue ne connaît que le médiateur, pas les autres collègues)',
    trap: 'Attention à ne pas transformer le Médiateur lui-même en God Class obèse ; c’est l’une des 2 exceptions légitimes au smell Middle Man (avec Façade).',
  },
  {
    id: 'memento',
    name: 'Memento',
    englishName: 'Memento',
    family: 'behavioral',
    intent: 'Capturer et externaliser un instantané de l’état interne d’un objet afin de pouvoir le restaurer ultérieurement sans violer son encapsulation.',
    variability: 'Sauvegarde / restauration d’état (snapshots, Undo)',
    examples: 'Points de sauvegarde d’un éditeur · Transactions / Rollback d’état',
    umlCue: 'Originator (createMemento, setMemento) · Memento (opaque) · Caretaker (stocke sans inspecter)',
    trap: 'Seul l’Originator lit l’intérieur du Memento ; le Caretaker (gardien) le conserve sans rompre l’encapsulation.',
  },
  {
    id: 'observer',
    name: 'Observateur',
    englishName: 'Observer',
    family: 'behavioral',
    intent: 'Définir une dépendance 1-à-N entre objets de sorte que lorsque le sujet change d’état, tous ses dépendants soient notifiés automatiquement.',
    variability: 'Objets notifiés d’un changement (couplage lâche)',
    examples: 'Modèle-Vue (MVC) · `PropertyChangeListener` · Écouteurs d’événements Swing / DOM',
    umlCue: 'Subject (attach, detach, notify) → * Observer (update())',
    trap: 'Attention aux cascades de notifications inattendues et aux fuites mémoire si un observateur n’est jamais désabonné (`detach`).',
  },
  {
    id: 'visitor',
    name: 'Visiteur',
    englishName: 'Visitor',
    family: 'behavioral',
    intent: 'Séparer une opération de la structure d’objets hétérogène sur laquelle elle s’applique afin d’ajouter de nouvelles opérations sans modifier les classes d’éléments.',
    variability: 'Opérations sur une structure d’objets stable',
    examples: 'Parcours d’AST de compilateur (type-checking, génération de code) · `FileVisitor` (Java NIO)',
    umlCue: 'Element (accept(Visitor)) ↔ Visitor (visitConcreteA, visitConcreteB) — repose sur le Double Dispatch',
    trap: 'Ajouter une NOUVELLE OPÉRATION = facile ; ajouter une NOUVELLE CLASSE d’élément = très coûteux (modifie tous les visiteurs).',
  },
];

export const DESIGN_PATTERN_QUESTIONS: DesignPatternQuestion[] = [
  /* ===================== ANGLE 1 : SCENARIO -> PATRON (12) ===================== */
  {
    id: 'dp-s1',
    angle: 'scenario',
    patternTag: 'Proxy virtuel',
    question: 'Un document contient 400 images haute résolution. Tu veux afficher le texte immédiatement et ne charger une image du disque que lorsqu’elle entre à l’écran, tout en exposant la même interface `Graphic`. Quel patron ?',
    options: ['Proxy virtuel', 'Façade', 'Flyweight (Poids-mouche)', 'Décorateur'],
    correctIndex: 0,
    explanation: 'Le Proxy virtuel (`ImageProxy`) diffère l’instanciation d’un objet coûteux jusqu’à son premier usage (`draw()`), tout en pouvant répondre à `getExtent()` immédiatement.',
  },
  {
    id: 'dp-s2',
    angle: 'scenario',
    patternTag: 'Flyweight',
    question: 'Un séquenceur stocke 3 milliards de nucléotides ADN : il n’existe que 4 types de bases (G, A, T, C) et seule leur position change. Quel patron évite d’exploser la RAM ?',
    options: ['Flyweight (Poids-mouche)', 'Singleton', 'Décorateur', 'Composite'],
    correctIndex: 0,
    explanation: 'Flyweight partage 4 instances immuables (état intrinsèque) via une fabrique et externalise la position (état extrinsèque).',
  },
  {
    id: 'dp-s3',
    angle: 'scenario',
    patternTag: 'Décorateur',
    question: 'Chez Starbuzz Coffee, un client peut combiner librement n’importe quelle boisson avec du soja, du moka (même en double !) et de la chantilly, sans explosion combinatoire de sous-classes. Quel patron ?',
    options: ['Décorateur', 'Composite', 'Abstract Factory', 'Template Method'],
    correctIndex: 0,
    explanation: 'Le Décorateur enveloppe dynamiquement un `Beverage` dans autant de `CondimentDecorator` que voulu, en cumulant coût et description.',
  },
  {
    id: 'dp-s4',
    angle: 'scenario',
    patternTag: 'Abstract Factory',
    question: 'Une bibliothèque GUI doit créer des ensembles cohérents (`Window` + `ScrollBar` + `Button`) pour Motif ou Presentation Manager sans que le client ne connaisse les classes concrètes. Quel patron ?',
    options: ['Abstract Factory', 'Factory Method', 'Façade', 'Prototype'],
    correctIndex: 0,
    explanation: 'Abstract Factory (`WidgetFactory`) garantit la cohérence d’une FAMILLE entière de produits liés (`MotifWidgetFactory` vs `PMWidgetFactory`).',
  },
  {
    id: 'dp-s5',
    angle: 'scenario',
    patternTag: 'Factory Method',
    question: 'La classe `Editor` gère l’ouverture et la sauvegarde, mais laisse ses sous-classes `JSONEditor` et `XMLEditor` instancier le bon `SupportFormat` via `createSupportFormat()`. Quel patron ?',
    options: ['Factory Method', 'Abstract Factory', 'Builder', 'Singleton'],
    correctIndex: 0,
    explanation: 'Factory Method délègue aux sous-classes (`ConcreteCreator`) la décision de quelle classe concrète (`ConcreteProduct`) instancier pour UN produit.',
  },
  {
    id: 'dp-s6',
    angle: 'scenario',
    patternTag: 'Composite',
    question: 'Tu modélises un système de fichiers (`SingleFile` et `Folder` pouvant contenir d’autres dossiers) où `size()` et `move()` s’appliquent identiquement à un fichier ou un dossier entier. Quel patron ?',
    options: ['Composite', 'Décorateur', 'Itérateur', 'Proxy'],
    correctIndex: 0,
    explanation: 'Une hiérarchie récursive partie-tout manipulée uniformément par les clients est la définition exacte du patron Composite.',
  },
  {
    id: 'dp-s7',
    angle: 'scenario',
    patternTag: 'Façade',
    question: 'Un sous-système de compilation expose `Scanner`, `Parser`, `ProgramNodeBuilder` et `CodeGenerator`, mais 95 % des utilisateurs veulent juste un appel simple `Compiler.compile()`. Quel patron ?',
    options: ['Façade', 'Proxy de protection', 'Composite', 'Abstract Factory'],
    correctIndex: 0,
    explanation: 'La Façade offre un point d’entrée unifié et simplifié réduisant le couplage avec le sous-système (sans interdire l’accès direct aux utilisateurs avancés).',
  },
  {
    id: 'dp-s8',
    angle: 'scenario',
    patternTag: 'Stratégie',
    question: 'Ta classe `SortedList` doit pouvoir changer dynamiquement d’algorithme de tri (`BubbleSort`, `QuickSort`, `MergeSort`) pendant l’exécution selon la taille des données. Quel patron ?',
    options: ['Stratégie (Strategy)', 'Template Method', 'État (State)', 'Commande'],
    correctIndex: 0,
    explanation: 'Stratégie encapsule une famille d’algorithmes interchangeables à l’exécution via composition (`setAlgorithm(SortAlgorithm)`).',
  },
  {
    id: 'dp-s9',
    angle: 'scenario',
    patternTag: 'État',
    question: 'Une classe `Connection` réagit différemment à `connect()`, `disconnect()` et `setAvailable()` selon qu’elle est `Offline`, `Available`, `FreeForChat` ou `NotAvailable`, et bascule automatiquement entre ces modes. Quel patron ?',
    options: ['État (State)', 'Stratégie (Strategy)', 'Objet nul', 'Proxy'],
    correctIndex: 0,
    explanation: 'Quand un objet change radicalement de comportement en fonction de son état interne et gère des transitions d’automate (TCP/IP, Connection), on applique le patron État.',
  },
  {
    id: 'dp-s10',
    angle: 'scenario',
    patternTag: 'Objet nul',
    question: 'Un `Service` possède un collaborateur facultatif `[0,1] log : Log`. Tout le code est pollué de `if (log != null) log.write(...)`. Tu veux supprimer ces vérifications grâce à une valeur nulle typée. Quel patron ?',
    options: ['Objet nul (Null Object)', 'Singleton pur', 'Proxy virtuel', 'Façade'],
    correctIndex: 0,
    explanation: 'Le patron Objet nul fournit un `NullLog` implémentant `Log` avec une méthode vide (« Does nothing »), supprimant tous les tests `if (log != null)`.',
  },
  {
    id: 'dp-s11',
    angle: 'scenario',
    patternTag: 'Commande',
    question: 'Tu veux enregistrer des actions d’un éditeur (`open`, `save`, `close`) dans une file d’attente, les regrouper en `Macro` rejouable et supporter l’annulation (Undo/Redo). Quel patron ?',
    options: ['Commande (Command)', 'Itérateur', 'Template Method', 'Proxy'],
    correctIndex: 0,
    explanation: 'Le patron Commande réifie une requête en objet exécutable, combinable (avec Composite pour une `Macro`), journalisable et annulable.',
  },
  {
    id: 'dp-s12',
    angle: 'scenario',
    patternTag: 'Template Method',
    question: 'Dans un framework d’applications, `Application.openDocument()` impose l’enchaînement fixe des étapes, mais délègue `canOpenDocument()`, `doCreateDocument()` et `doRead()` aux sous-classes. Quel patron ?',
    options: ['Template Method', 'Stratégie (Strategy)', 'Commande (Command)', 'Façade'],
    correctIndex: 0,
    explanation: 'Un squelette d’algorithme fixe dans une super-classe avec des points de variation (crochets / hooks) redéfinis par héritage est le patron Template Method.',
  },

  /* ===================== ANGLE 2 : CODE & JDK -> PATRON (12) ===================== */
  {
    id: 'dp-c1',
    angle: 'code',
    patternTag: 'Singleton (Holder)',
    question: 'Quel patron et quelle propriété exacte illustre cet idiome Java ?',
    code: `public class Config {
    private Config() {}
    private static class Holder {
        public static final Config instance = new Config();
    }
    public static Config getInstance() { return Holder.instance; }
}`,
    options: [
      'Singleton avec classe porteuse (paresseux ET thread-safe)',
      'Flyweight avec cache IdentityHashMap',
      'Factory Method abstraite',
      'Proxy virtuel distant',
    ],
    correctIndex: 0,
    explanation: 'Cours 4.1 (slide 10) : la classe porteuse interne `Holder` n’est chargée par la JVM qu’au premier appel de `getInstance()`, garantissant lazy init ET thread-safety.',
  },
  {
    id: 'dp-c2',
    angle: 'code',
    patternTag: 'Flyweight (JDK)',
    question: 'Quel patron est mis en œuvre par `Integer.valueOf(int)` dans le JDK ?',
    code: `public static Integer valueOf(int i) {
    if (i >= IntegerCache.low && i <= IntegerCache.high)
        return IntegerCache.cache[i + (-IntegerCache.low)];
    return new Integer(i);
}`,
    options: ['Flyweight (Poids-mouche)', 'Décorateur', 'Abstract Factory', 'Objet nul'],
    correctIndex: 0,
    explanation: 'Les entiers immuables de `[-128..127]` sont pré-instanciés et partagés dans un cache pour économiser la mémoire : c’est un Flyweight classique.',
  },
  {
    id: 'dp-c3',
    angle: 'code',
    patternTag: 'Décorateur (JDK)',
    question: 'Quel patron implémente cet extrait de `java.io` et `java.util.Collections` ?',
    code: `InputStream in = new BufferedInputStream(
    new DataInputStream(new FileInputStream("data.bin"))
);
Collection<String> sync = Collections.synchronizedCollection(tags);`,
    options: ['Décorateur', 'Composite', 'Proxy distant', 'Stratégie'],
    correctIndex: 0,
    explanation: '`FilterInputStream` (parent de `BufferedInputStream`/`DataInputStream`) et `SynchronizedCollection` enveloppent un objet de même interface pour lui ajouter un comportement dynamiquement.',
  },
  {
    id: 'dp-c4',
    angle: 'code',
    patternTag: 'Objet nul (OpenJDK)',
    question: 'Quels deux patrons sont combinés dans cette classe interne d’OpenJDK `java.util.Collections` ?',
    code: `public static final List EMPTY_LIST = new EmptyList<>();
private static class EmptyList<E> extends AbstractList<E> {
    public int size() { return 0; }
    public boolean isEmpty() { return true; }
    public void clear() {}
    public boolean containsAll(Collection<?> c) { return c.isEmpty(); }
}`,
    options: [
      'Objet nul (Null Object) + Singleton',
      'Composite + Itérateur externe',
      'Proxy virtuel + Façade',
      'Template Method + Stratégie',
    ],
    correctIndex: 0,
    explanation: 'Cours 4.3 (slides 7 & 11) : `EmptyList` est un Objet nul (opérations neutres sans `null`) instancié en un unique Singleton (`EMPTY_LIST`).',
  },
  {
    id: 'dp-c5',
    angle: 'code',
    patternTag: 'Stratégie (JDK)',
    question: 'Dans le Cours 4.2, quel patron illustre cet usage de `Collections` et `HttpServlet` ?',
    code: `Collections.sort(users, new UserByAgeComparator());
Collections.sort(users, new UserByNameComparator());
// Et aussi : HttpServlet (service/doGet/doPost) + HttpServletRequest/Response`,
    options: ['Stratégie (Strategy)', 'Commande (Command)', 'État (State)', 'Façade'],
    correctIndex: 0,
    explanation: '`Collections` / `HttpServlet` jouent le rôle du Contexte et `Comparator` / `HttpServletRequest`–`Response` celui de la Stratégie interchangeable.',
  },
  {
    id: 'dp-c6',
    angle: 'code',
    patternTag: 'Commande + Composite',
    question: 'Quels patrons reconnais-tu dans cette classe `Macro` en Java 8+ (Cours 5.3) ?',
    code: `public class Macro {
    private final List<Command> cmds = new ArrayList<>();
    public void addCommand(Command cmd) { cmds.add(cmd); }
    public void run() { cmds.forEach(Command::execute); }
}
macro.addCommand(editor::open);
macro.addCommand(() -> editor.save());`,
    options: [
      'Commande (+ Composite pour la Macro, simplifié par lambdas / références de méthode)',
      'Proxy + Singleton',
      'Flyweight + Abstract Factory',
      'État + Double Dispatch',
    ],
    correctIndex: 0,
    explanation: 'Cours 5.3 (slides 8–9) : `Command` réifie les actions, `Macro` compose une suite de commandes (Composite), et Java 8 remplace les classes anonymes par `editor::open`.',
  },
  {
    id: 'dp-c7',
    angle: 'code',
    patternTag: 'Double Dispatch',
    question: 'Quel patron met en œuvre cette méthode issue du TD 3.6.1 (`MoneyBag`) ?',
    code: `public class MoneyBag implements Money {
    @Override
    public Money add(Money amount) {
        return amount.addMoneyBag(this);
    }
}`,
    options: ['Double Dispatch', 'Objet nul', 'Template Method', 'Décorateur'],
    correctIndex: 0,
    explanation: 'En inversant receveur (`amount`) et argument (`this` déjà typé `MoneyBag`), Java effectue un 2e dispatch dynamique sur `amount` sans aucun `instanceof` !',
  },
  {
    id: 'dp-c8',
    angle: 'code',
    patternTag: 'Proxy distant (RMI)',
    question: 'Dans Java RMI, quelle architecture correspond au patron Proxy distant (Cours 5.4) ?',
    code: `Client -> IRemoteObject (RemoteObject_Stub)
      --- réseau ---> RemoteObject_Skeleton -> RemoteObject extends UnicastRemoteObject`,
    options: [
      'Proxy distant (Stub côté client + Skeleton côté serveur)',
      'Façade distribuée',
      'Décorateur réseau',
      'Abstract Factory distante',
    ],
    correctIndex: 0,
    explanation: 'Slide 5 Proxy : Java RMI est l’exemple canonique du Proxy distant ; le `Stub` masque entièrement la sérialisation et la communication réseau.',
  },
  {
    id: 'dp-c9',
    angle: 'code',
    patternTag: 'Décorateur (TD 3.3.4)',
    question: 'Dans le TD Risk, quel patron implémente `SizeLimitedList` ?',
    code: `private final List<String> nicknames = new SizeLimitedList<>(new ArrayList<>(), 3);`,
    options: ['Décorateur', 'Singleton', 'Flyweight', 'Composite'],
    correctIndex: 0,
    explanation: '`SizeLimitedList<E>` implémente `List<E>`, encapsule une `List<E>` réelle (`ArrayList`) et ajoute la contrainte de taille max 3 avant de déléguer.',
  },
  {
    id: 'dp-c10',
    angle: 'code',
    patternTag: 'Composite (AWT)',
    question: 'Dans la bibliothèque standard `java.awt`, quel couple illustre le patron Composite ?',
    code: `abstract class Component { void paint(Graphics g); }
class Container extends Component {
    private List<Component> component;
    public Component add(Component comp) { ... }
}`,
    options: ['Composite', 'Proxy virtuel', 'Stratégie', 'Itérateur'],
    correctIndex: 0,
    explanation: '`java.awt.Container` hérite de `Component` tout en contenant une liste de `Component` (boutons ou sous-conteneurs) : structure arborescente Composite !',
  },
  {
    id: 'dp-c11',
    angle: 'code',
    patternTag: 'NullIterator',
    question: 'À quoi sert cette implémentation d’itérateur renvoyée par une feuille (`Leaf`) d’un arbre Composite ?',
    code: `public class NullIterator<E> implements Iterator<E> {
    @Override public boolean isDone() { return true; } // hasNext() == false
}`,
    options: [
      'Combiner Itérateur + Objet nul pour parcourir uniformément feuilles et nœuds sans tester if (it != null)',
      'Empêcher la modification concurrente via modCount',
      'Accélérer le tri d’une SortedList',
      'Créer un Proxy distant vers les feuilles',
    ],
    correctIndex: 0,
    explanation: 'Slide 14 Itérateur : `NullIterator` renvoie toujours `isDone() == true`, éliminant tous les cas limites sur les feuilles lors d’un parcours de Composite.',
  },
  {
    id: 'dp-c12',
    angle: 'code',
    patternTag: 'Singleton multi-langages',
    question: 'Quel patron est déclaré par ces 3 syntaxes natives du Cours 4.1 ?',
    code: `// Ruby   : class Config ; include Singleton ; end
// Scala  : object Logger: def info(msg: String): Unit = ...
// Groovy : @Singleton(lazy = true) class Util { ... }`,
    options: ['Singleton', 'Factory Method', 'Objet nul', 'Template Method'],
    correctIndex: 0,
    explanation: 'Slide 7 Singleton : Ruby (`include Singleton`), Scala (`object`) et Groovy (`@Singleton`) intègrent nativement le patron Singleton.',
  },

  /* ===================== ANGLE 3 : FAUX-AMIS & PIEGES (10) ===================== */
  {
    id: 'dp-f1',
    angle: 'faux-amis',
    patternTag: 'Décorateur vs Proxy',
    question: 'Décorateur et Proxy ont presque le même schéma UML (une classe qui enveloppe un objet de même interface). Quelle différence d’intention les sépare ?',
    options: [
      'Décorateur empile dynamiquement des comportements métiers ; Proxy contrôle, diffère ou déporte l’accès à l’objet réel',
      'Décorateur utilise l’héritage multiple alors que Proxy utilise un switch',
      'Proxy change toujours l’interface de l’objet alors que Décorateur la conserve',
      'Décorateur ne peut jamais être chaîné en plusieurs couches',
    ],
    correctIndex: 0,
    explanation: 'Piège classique : structure quasi identique, mais intention différente ! Décorateur = ajouter des responsabilités empilables (I/O, Starbuzz) ; Proxy = contrôler/différer l’accès (`ImageProxy`, RMI).',
  },
  {
    id: 'dp-f2',
    angle: 'faux-amis',
    patternTag: 'Stratégie vs État',
    question: 'Stratégie et État reposent tous deux sur la composition (un Contexte qui délègue à une interface). Quelle est leur différence clé ?',
    options: [
      'Stratégie : le client choisit explicitement un algorithme interchangeable ; État : les transitions entre états sont gérées en interne selon le cycle de vie de l’objet',
      'Stratégie utilise uniquement l’héritage alors qu’État utilise la composition',
      'État ne peut jamais partager d’instances entre plusieurs contextes',
      'Stratégie sert uniquement à gérer les valeurs null',
    ],
    correctIndex: 0,
    explanation: 'Avec Stratégie, le client connaît les algorithmes (`QuickSort`, `Comparator`) et choisit lequel injecter. Avec État (`TCP/IP`, `Connection`), les états enchaînent des transitions sans que le client ne manipule leurs classes.',
  },
  {
    id: 'dp-f3',
    angle: 'faux-amis',
    patternTag: 'Stratégie vs Template Method',
    question: 'Comment choisir entre Stratégie et Template Method pour faire varier un algorithme ?',
    options: [
      'Template Method utilise l’héritage (squelette fixe + crochets redéfinis à la compilation) ; Stratégie utilise la composition (algorithme entier interchangeable à l’exécution)',
      'Template Method est un patron de création alors que Stratégie est structural',
      'Stratégie interdit de changer d’algorithme à l’exécution',
      'Template Method supprime totalement le besoin de sous-classes',
    ],
    correctIndex: 0,
    explanation: 'Template Method repose sur l’héritage (statique, on varie des étapes d’un squelette) ; Stratégie repose sur la composition (dynamique, on remplace tout l’algorithme pendant l’exécution).',
  },
  {
    id: 'dp-f4',
    angle: 'faux-amis',
    patternTag: 'Factory Method vs Abstract Factory',
    question: 'Quelle différence fondamentale distingue Factory Method d’Abstract Factory ?',
    options: [
      'Factory Method délègue la création d’UN produit par héritage (1 méthode) ; Abstract Factory crée une FAMILLE cohérente de plusieurs produits liés par composition',
      'Abstract Factory est réservée aux Singletons et ne crée qu’un seul type d’objet',
      'Factory Method permet d’ajouter facilement une famille complète de widgets Motif/PM',
      'Abstract Factory interdit d’utiliser des interfaces Java',
    ],
    correctIndex: 0,
    explanation: 'Factory Method = 1 méthode de création redéfinie par sous-classe (`Editor.createSupportFormat`). Abstract Factory = 1 objet fabrique créant plusieurs produits cohérents ensemble (`WidgetFactory`).',
  },
  {
    id: 'dp-f5',
    angle: 'faux-amis',
    patternTag: 'Composite vs Décorateur',
    question: 'Comment différencier immédiatement Composite et Décorateur ?',
    options: [
      'Composite agrège 0..* enfants (arbre partie-tout) ; Décorateur enveloppe exactement 1 composant pour enrichir son comportement',
      'Composite change l’interface de ses feuilles alors que Décorateur la garde',
      'Décorateur forme forcément un arbre à 2 enfants minimum par nœud',
      'Composite n’est utilisable qu’avec des flux java.io',
    ],
    correctIndex: 0,
    explanation: 'Composite = multiplicité `0..*` (hiérarchie arborescente : dossier/fichiers, `Container`/`Component`). Décorateur = multiplicité `1` (chaîne de couches autour d’un composant unique).',
  },
  {
    id: 'dp-f6',
    angle: 'faux-amis',
    patternTag: 'Façade vs Proxy',
    question: 'Quelle est la différence essentielle entre une Façade et un Proxy ?',
    options: [
      'Un Proxy expose la MÊME interface que l’objet unique qu’il contrôle ; une Façade crée une NOUVELLE interface simplifiée devant tout un sous-système de plusieurs classes',
      'Une Façade empêche techniquement tout accès direct au sous-système, contrairement au Proxy',
      'Un Proxy simplifie toujours 15 classes en une seule méthode',
      'Une Façade doit hériter de toutes les classes du sous-système',
    ],
    correctIndex: 0,
    explanation: 'Proxy = même interface `Subject` que `RealSubject` (substituable). Façade = nouvelle interface haut niveau simplifiant plusieurs classes (`Compiler` devant `Scanner`, `Parser`, `CodeGenerator`).',
  },
  {
    id: 'dp-f7',
    angle: 'faux-amis',
    patternTag: 'Singleton vs Flyweight',
    question: 'Un Singleton et un Flyweight partagent tous deux des instances. Quelle différence clé les distingue ?',
    options: [
      'Singleton garantit 1 seule instance globale (souvent mutable) ; Flyweight gère un ensemble de petites instances IMMUABLES partagées par valeur intrinsèque via une fabrique',
      'Flyweight garantit qu’il n’y a qu’une seule instance de la classe dans toute la JVM',
      'Singleton interdit de stocker des attributs dans la classe',
      'Flyweight est un patron comportemental qui remplace if/else',
    ],
    correctIndex: 0,
    explanation: 'Une classe Flyweight possède plusieurs instances partagées (ex. 4 bases ADN, 256 entiers `0..255`), toutes immuables ; la `FlyweightFactory`, elle, est souvent un Singleton !',
  },
  {
    id: 'dp-f8',
    angle: 'faux-amis',
    patternTag: 'Objet nul vs Optional',
    question: 'Quelle différence entre le patron Objet nul (`NullCustomer`) et `Optional<Customer>` en Java 8+ (Cours 4.3) ?',
    options: [
      'Objet nul masque totalement l’absence au client (appel polymorphe transparent) ; Optional force explicitement le client à gérer la présence/absence (`ifPresent`, `orElse`)',
      'Optional ne peut jamais être vide',
      'Objet nul lève une NullPointerException dès qu’on appelle une méthode',
      'Optional se transforme en RealCustomer automatiquement',
    ],
    correctIndex: 0,
    explanation: 'Avec Objet nul, le client appelle `customer.getName()` sans même savoir qu’il est nul. Avec `Optional<T>`, le type signale explicitement l’absence potentielle et oblige le client à la traiter proprement.',
  },
  {
    id: 'dp-f9',
    angle: 'faux-amis',
    patternTag: 'Itérateur Externe vs Interne',
    question: 'Tu dois comparer deux listes élément par élément en parallèle, puis parcourir récursivement un arbre Composite. Quel itérateur choisir pour chaque cas ?',
    options: [
      'Externe pour comparer les 2 listes en parallèle ; Interne pour le parcours récursif du Composite',
      'Interne pour comparer 2 listes ; Externe pour le Composite récursif',
      'Un NullIterator dans les deux cas',
      'Un Proxy distant pour les listes et une Façade pour le Composite',
    ],
    correctIndex: 0,
    explanation: 'Slide 9 & 13 Itérateur : l’itérateur EXTERNE donne le contrôle au client (facile de faire avancer 2 itérateurs côte à côte) ; l’itérateur INTERNE profite de la pile d’appels pour la récursion sur Composite.',
  },
  {
    id: 'dp-f10',
    angle: 'faux-amis',
    patternTag: 'Variabilité : Builder vs Abstract Factory',
    question: 'Selon le tableau Variabilité → Patron (slide 26 Refactorings), quelle est la nuance entre « Objet créé » et « Structure créée » ?',
    options: [
      'Objet créé → Factory Method, Abstract Factory, Prototype ; Structure créée → Builder',
      'Objet créé → Builder ; Structure créée → Singleton',
      'Objet créé → Adapter ; Structure créée → Bridge',
      'Objet créé → Decorator ; Structure créée → State',
    ],
    correctIndex: 0,
    explanation: 'Slide 26 à savoir par cœur : « Objet créé » = Factory Method, Abstract Factory, Prototype ; « Structure créée » = Builder.',
  },

  /* ===================== ANGLE 4 : STRUCTURE, UML & CONSEQUENCES (10) ===================== */
  {
    id: 'dp-u1',
    angle: 'uml-cons',
    patternTag: '6 éléments d’un patron',
    question: 'Quels sont les 6 éléments essentiels composant la description officielle d’un patron de conception (Cours 2.2) ?',
    options: [
      'Nom, Contexte, Problème, Forces, Solution, Auteur et date',
      'Nom, Code Java, Complexité, Tests JUnit, Diagramme de séquence, Licence',
      'Interface, Classe abstraite, Constructeur privé, Getter, Setter, Main',
      'Création, Structural, Comportemental, Héritage, Composition, Polymorphisme',
    ],
    correctIndex: 0,
    explanation: 'Slides 13–15 Patrons de conception : Nom, Contexte, Problème, Forces, Solution, Auteur et date (un patron est de la documentation, pas du code tout fait !).',
  },
  {
    id: 'dp-u2',
    angle: 'uml-cons',
    patternTag: 'Abstract Factory · Limite',
    question: 'Quelle évolution est particulièrement DIFFICILE avec une Abstract Factory (`WidgetFactory`) ?',
    options: [
      'Ajouter un nouveau type de produit (ex. MenuBar), car il faut modifier AbstractFactory et TOUTES ses sous-classes concrètes',
      'Ajouter une nouvelle famille complète (ex. DarkWidgetFactory) pour les produits existants',
      'Garantir que Window et ScrollBar proviennent du même thème',
      'Implémenter chaque fabrique concrète comme un Singleton',
    ],
    correctIndex: 0,
    explanation: 'Compromis classique Abstract Factory : ajouter une famille = facile (1 nouvelle classe), mais ajouter un nouveau type de produit casse l’interface et oblige à modifier toutes les fabriques.',
  },
  {
    id: 'dp-u3',
    angle: 'uml-cons',
    patternTag: 'Décorateur · Conséquences',
    question: 'Quelles sont les deux limites majeures du patron Décorateur signalées en cours ?',
    options: [
      'Décorateur et composant n’ont pas la même identité objet (`dec != comp`) + prolifération de nombreux petits objets',
      'Impossible d’empiler plus de 2 décorateurs + oblige à modifier ConcreteComponent',
      'Viole la Loi de Déméter + interdit les interfaces fonctionnelles',
      'Empêche l’utilisation de java.io + impose un constructeur privé',
    ],
    correctIndex: 0,
    explanation: 'Slide 5 Décorateur : identité cassée (ne pas se fier à `==` sur un objet décoré) et multiplication de petits objets semblables ; de plus, `Component` doit rester léger.',
  },
  {
    id: 'dp-u4',
    angle: 'uml-cons',
    patternTag: 'Composite · Dilemme UML',
    question: 'Dans le patron Composite, quel dilemme pose le placement des opérations de gestion d’enfants (`add`, `remove`, `getChild`) ?',
    options: [
      'Dans Component = transparence uniforme (mais risque d’appel invalide sur Leaf) vs dans Composite = sûreté de typage (mais perte d’uniformité)',
      'Dans Leaf = plus rapide vs dans Client = plus sûr',
      'Dans static = thread-safe vs dans final = immuable',
      'Aucun dilemme : Java impose toujours de les mettre dans Leaf',
    ],
    correctIndex: 0,
    explanation: 'Slide 7 Composite : le choix entre transparence (`Component`) et sûreté (`Composite`) est le compromis architectural central du Composite.',
  },
  {
    id: 'dp-u5',
    angle: 'uml-cons',
    patternTag: 'Objet nul · Limite',
    question: 'Parmi ces affirmations sur les conséquences du patron Objet nul (Cours 4.3), laquelle est EXACTE ?',
    options: [
      'Il fournit des valeurs nulles typées sans tests `null`, mais un objet nul ne peut jamais se transformer en collaborateur réel',
      'Un objet nul peut devenir un objet réel dès qu’une donnée est chargée',
      'Il suffit toujours d’une seule classe NullObject globale pour toutes les interfaces du programme',
      'Il ne peut jamais être combiné avec Singleton ou Stratégie',
    ],
    correctIndex: 0,
    explanation: 'Slide 6 Objet nul : (+) valeurs nulles typées, code simplifié ; (−) une classe nulle par classe abstraite, désaccord possible sur « ne rien faire », et transformation en objet réel impossible.',
  },
  {
    id: 'dp-u6',
    angle: 'uml-cons',
    patternTag: 'Singleton · 4 Avantages vs 4 Inconvénients',
    question: 'Lequel de ces points est présenté comme un AVANTAGE du Singleton dans le Cours 4.1 (slide 5) ?',
    options: [
      'Possibilité de faire varier ultérieurement le nombre d’instances et plus de flexibilité que des méthodes statiques de classe',
      'Respect strict du principe de responsabilité unique (SRP)',
      'Augmentation de la contrôlabilité et facilité de test unitaire des clients',
      'Sûreté automatique en multithread même avec `if (instance == null)` naïf',
    ],
    correctIndex: 0,
    explanation: 'Slide 5 Singleton : les 4 avantages sont accès contrôlé, réduction de l’espace de noms, variation possible du nombre d’instances et meilleure flexibilité que des méthodes de classe (polymorphisme).',
  },
  {
    id: 'dp-u7',
    angle: 'uml-cons',
    patternTag: 'Template Method · Compromis',
    question: 'Quelle règle de bonne conception le cours rappelle-t-il pour les crochets d’un Template Method ?',
    options: [
      'Minimiser le nombre d’opérations primitives à redéfinir (et les préfixer par `Do-`, convention MacApp)',
      'Rendre toutes les méthodes de la super-classe abstraites pour laisser une liberté totale',
      'Éviter toute méthode de fabrication (Factory Method) à l’intérieur d’un Template Method',
      'Utiliser un switch dans la sous-classe pour choisir le squelette',
    ],
    correctIndex: 0,
    explanation: 'Slide 5 Template Method : plus il y a d’opérations primitives à redéfinir, plus l’utilisation du framework est fastidieuse. Préfixe `Do-` recommandé.',
  },
  {
    id: 'dp-u8',
    angle: 'uml-cons',
    patternTag: 'Stratégie · Conséquences',
    question: 'Quel est un inconvénient officiel du patron Stratégie (Cours 4.2, slide 5) ?',
    options: [
      'Le client doit connaître les différences entre les stratégies pour faire son choix, et il existe un surcoût de communication Contexte ↔ Stratégie',
      'Il impose d’ajouter de longues conditionnelles dans le Contexte',
      'Il empêche toute réutilisation d’une famille d’algorithmes',
      'Il ne fonctionne pas avec `java.util.Comparator`',
    ],
    correctIndex: 0,
    explanation: 'Slide 5 Stratégie : 3 inconvénients = le client doit connaître les stratégies, coût de communication Contexte ↔ Stratégie, et multiplication du nombre d’objets.',
  },
  {
    id: 'dp-u9',
    angle: 'uml-cons',
    patternTag: 'État · Partage',
    question: 'À quelle condition exacte plusieurs objets `TCP/IP` peuvent-ils partager la même instance de l’état `Open` ?',
    options: [
      'Si les sous-classes d’état ne contiennent pas de propriétés (d’attributs propres au contexte)',
      'Uniquement si le contexte gère les transitions avec un switch',
      'Uniquement si l’état hérite de `UnicastRemoteObject`',
      'Jamais : chaque contexte doit allouer ses propres états',
    ],
    correctIndex: 0,
    explanation: 'Slide 19 Patrons de conception : des états sans propriétés (stateless) peuvent être partagés entre plusieurs contextes (combinaison État + Singleton/Flyweight).',
  },
  {
    id: 'dp-u10',
    angle: 'uml-cons',
    patternTag: 'Tableau Variabilité (Slide 26)',
    question: 'Selon le tableau Variabilité → Patrons (Refactorings slide 26), quel couple correspond respectivement à « Implémentation » et « Interfaces d’objet » ?',
    options: [
      'Bridge (Implémentation) et Adapter (Interfaces d’objet)',
      'Adapter (Implémentation) et Bridge (Interfaces d’objet)',
      'Mediator (Implémentation) et Observer (Interfaces d’objet)',
      'Facade (Implémentation) et Proxy (Interfaces d’objet)',
    ],
    correctIndex: 0,
    explanation: 'Slide 26 : Implémentation → `Bridge` · Interfaces d’objet → `Adapter` · Réaction au changement → `Observer` · Interactions → `Mediator`.',
  },

  /* ===================== ANGLE 5 : QCM OFFICIEL ANNALES — 23 PATRONS GoF ===================== */
  {
    id: 'dp-ann-1',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Fabrique abstraite',
    question: 'Quel patron utiliser lorsqu’un système doit être configuré avec une famille de produits parmi plusieurs ?',
    options: ['Fabrique abstraite', 'Monteur', 'Méthode fabrique', 'Composite'],
    correctIndex: 0,
    explanation: 'Fabrique abstraite fournit une interface pour créer des familles d’objets apparentés ou dépendants sans spécifier leurs classes concrètes, en garantissant leur compatibilité.',
  },
  {
    id: 'dp-ann-2',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Adaptateur',
    question: 'Quel patron utiliser lorsque vous souhaitez utiliser une classe existante dont l’interface ne correspond pas à celle dont vous avez besoin ?',
    options: ['Adaptateur', 'Décorateur', 'Médiateur', 'Proxy'],
    correctIndex: 0,
    explanation: 'Adaptateur sert de pont entre une classe existante et l’interface attendue par le client, permettant de la réutiliser sans modifier son code.',
  },
  {
    id: 'dp-ann-3',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Pont',
    question: 'Quel patron utiliser pour éviter un lien permanent entre une abstraction et son implémentation (par ex. implémentation choisie ou changée à l’exécution) ?',
    options: ['Pont', 'Fabrique abstraite', 'Stratégie', 'Méthode Template'],
    correctIndex: 0,
    explanation: 'Pont sépare l’abstraction de son implémentation pour qu’elles puissent varier indépendamment et être sélectionnées à l’exécution.',
  },
  {
    id: 'dp-ann-4',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Monteur',
    question: 'Quel patron utiliser lorsque le processus de construction doit permettre différentes représentations de l’objet construit ?',
    options: ['Monteur', 'Singleton', 'Composite', 'Décorateur'],
    correctIndex: 0,
    explanation: 'Monteur (Builder) sépare le processus de construction d’un objet complexe de sa représentation finale.',
  },
  {
    id: 'dp-ann-5',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Chaîne de responsabilités',
    question: 'Quel patron utiliser lorsque plusieurs objets peuvent traiter une demande et que le gestionnaire n’est pas connu a priori (déterminé automatiquement) ?',
    options: ['Chaîne de responsabilités', 'Observateur', 'Décorateur', 'Prototype'],
    correctIndex: 0,
    explanation: 'Chaîne de responsabilités laisse chaque maillon traiter la demande ou la transmettre au maillon suivant jusqu’à prise en charge.',
  },
  {
    id: 'dp-ann-6',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Commande',
    question: 'Quel patron utiliser lorsque vous souhaitez paramétrer les objets par une action à effectuer ?',
    options: ['Commande', 'Prototype', 'Stratégie', 'Monteur'],
    correctIndex: 0,
    explanation: 'Commande encapsule une requête/action sous forme d’objet pouvant être passé en paramètre, stocké, mis en file ou exécuté plus tard.',
  },
  {
    id: 'dp-ann-7',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Composite',
    question: 'Quel patron utiliser lorsque vous souhaitez représenter des hiérarchies d’objets en partie ou en totalité (traitement uniforme) ?',
    options: ['Composite', 'Itérateur', 'Fabrique abstraite', 'Poids mouche'],
    correctIndex: 0,
    explanation: 'Composite crée une structure arborescente permettant de traiter uniformément les objets individuels (feuilles) et les groupes d’objets (composites).',
  },
  {
    id: 'dp-ann-8',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Décorateur',
    question: 'Quel patron utiliser pour ajouter des responsabilités à des objets individuels de manière dynamique et transparente, sans affecter d’autres objets ?',
    options: ['Décorateur', 'Visiteur', 'Proxy', 'Memento'],
    correctIndex: 0,
    explanation: 'Décorateur enveloppe dynamiquement un objet individuel pour enrichir son comportement sans modifier sa classe ni impacter les autres instances.',
  },
  {
    id: 'dp-ann-9',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Façade',
    question: 'Quel patron utiliser lorsque vous souhaitez fournir une interface simple et unifiée à un sous-système complexe ?',
    options: ['Façade', 'Adaptateur', 'Fabrique abstraite', 'Composite'],
    correctIndex: 0,
    explanation: 'Façade masque la complexité d’un sous-système derrière une interface unique et simplifiée.',
  },
  {
    id: 'dp-ann-10',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Méthode Fabrique',
    question: 'Quel patron utiliser lorsqu’une classe souhaite que ses sous-classes spécifient les objets qu’elle crée ?',
    options: ['Méthode Fabrique', 'Pont', 'Stratégie', 'Monteur'],
    correctIndex: 0,
    explanation: 'Méthode Fabrique (Factory Method) diffère l’instanciation d’un objet aux sous-classes, réduisant le couplage avec les classes concrètes.',
  },
  {
    id: 'dp-ann-11',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Poids mouche',
    question: 'Quel patron utiliser lorsqu’une application utilise un grand nombre d’objets et que les coûts de stockage sont élevés en raison de leur quantité ?',
    options: ['Poids mouche', 'Interpréteur', 'Prototype', 'Décorateur'],
    correctIndex: 0,
    explanation: 'Poids mouche (Flyweight) partage l’état intrinsèque commun entre de nombreux petits objets et externalise l’état extrinsèque pour réduire la mémoire.',
  },
  {
    id: 'dp-ann-12',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Interpréteur',
    question: 'Quel patron utiliser lorsqu’il existe un langage à interpréter dont les énoncés se représentent sous forme d’arbres syntaxiques abstraits (AST) ?',
    options: ['Interpréteur', 'Singleton', 'Façade', 'Composite'],
    correctIndex: 0,
    explanation: 'Interpréteur définit la grammaire d’un langage sous forme d’AST et fournit le mécanisme d’évaluation de ses expressions.',
  },
  {
    id: 'dp-ann-13',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Itérateur',
    question: 'Quel patron utiliser pour accéder séquentiellement au contenu d’un objet agrégé sans exposer sa représentation interne ?',
    options: ['Itérateur', 'Composite', 'Proxy', 'Pont'],
    correctIndex: 0,
    explanation: 'Itérateur découple le parcours d’une collection de sa structure interne.',
  },
  {
    id: 'dp-ann-14',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Médiateur',
    question: 'Quel patron utiliser lorsqu’un ensemble d’objets communiquent selon des modalités complexes et que leurs interdépendances deviennent difficiles à comprendre ?',
    options: ['Médiateur', 'Façade', 'Méthode Fabrique', 'Template Method'],
    correctIndex: 0,
    explanation: 'Médiateur centralise la logique de communication entre objets collègues pour supprimer leurs dépendances directes croisées.',
  },
  {
    id: 'dp-ann-15',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Memento',
    question: 'Quel patron utiliser pour sauvegarder un instantané de l’état d’un objet afin de le restaurer plus tard, sans exposer ses détails internes ni rompre son encapsulation ?',
    options: ['Memento', 'État', 'Commande', 'Observateur'],
    correctIndex: 0,
    explanation: 'Memento capture et externalise l’état interne d’un objet dans un jeton opaque pour restauration ultérieure tout en préservant l’encapsulation.',
  },
  {
    id: 'dp-ann-16',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Observateur',
    question: 'Quel patron utiliser lorsqu’un objet doit notifier d’autres objets sans faire d’hypothèses sur leur identité (couplage lâche) ?',
    options: ['Observateur', 'Visiteur', 'Adaptateur', 'Chaîne de responsabilités'],
    correctIndex: 0,
    explanation: 'Observateur maintient une liste d’abonnés notifiés automatiquement lors d’un changement d’état sans couplage fort avec leurs classes concrètes.',
  },
  {
    id: 'dp-ann-17',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Prototype',
    question: 'Quel patron utiliser lorsqu’un système doit être indépendant de la création de ses produits et que les classes à instancier sont spécifiées à l’exécution (ex. chargement dynamique) ?',
    options: ['Prototype', 'Façade', 'Fabrique abstraite', 'Poids mouche'],
    correctIndex: 0,
    explanation: 'Prototype instancie de nouveaux objets en clonant des prototypes existants plutôt que par appel direct au constructeur.',
  },
  {
    id: 'dp-ann-18',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Proxy',
    question: 'Quel patron utiliser lorsqu’il faut une référence à un objet plus sophistiquée qu’un simple pointeur afin d’envelopper cet objet pour en contrôler l’accès ?',
    options: ['Proxy', 'Itérateur', 'Singleton', 'Stratégie'],
    correctIndex: 0,
    explanation: 'Proxy agit comme intermédiaire contrôlant l’accès à l’objet réel (chargement paresseux, sécurité, cache, appel distant).',
  },
  {
    id: 'dp-ann-19',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Singleton',
    question: 'Quel patron utiliser lorsqu’il doit y avoir exactement une instance d’une classe, accessible aux clients depuis un point d’accès bien connu ?',
    options: ['Singleton', 'Pont', 'Prototype', 'Méthode Fabrique'],
    correctIndex: 0,
    explanation: 'Singleton garantit l’unicité d’instance d’une classe et fournit un point d’accès global bien connu.',
  },
  {
    id: 'dp-ann-20',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · État',
    question: 'Quel patron utiliser lorsque le comportement d’un objet dépend de son état et doit changer à l’exécution en fonction de cet état ?',
    options: ['État', 'Médiateur', 'Décorateur', 'Observateur'],
    correctIndex: 0,
    explanation: 'État encapsule chaque état dans une classe distincte et délègue le comportement à l’état courant pour changer dynamiquement de comportement.',
  },
  {
    id: 'dp-ann-21',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Stratégie',
    question: 'Quel patron utiliser lorsque de nombreuses classes ne diffèrent que par leur comportement ou que vous avez besoin de variantes interchangeables d’un algorithme ?',
    options: ['Stratégie', 'Composite', 'Méthode Fabrique', 'Proxy'],
    correctIndex: 0,
    explanation: 'Stratégie encapsule chaque variante d’algorithme dans une classe séparée afin que le client puisse la sélectionner dynamiquement.',
  },
  {
    id: 'dp-ann-22',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Template Method',
    question: 'Quel patron utiliser pour contrôler les extensions des sous-classes en définissant une méthode modèle qui appelle des opérations « crochet » à des points précis ?',
    options: ['Template Method', 'État', 'Stratégie', 'Méthode Fabrique'],
    correctIndex: 0,
    explanation: 'Template Method fixe le squelette d’un algorithme dans la classe mère et n’autorise les sous-classes à étendre le comportement qu’aux crochets prévus.',
  },
  {
    id: 'dp-ann-23',
    angle: 'annale-qcm',
    patternTag: 'Annale QCM · Visiteur',
    question: 'Quel patron utiliser lorsqu’une structure contient de nombreuses classes d’objets aux interfaces différentes et que vous voulez effectuer des opérations dépendant de leurs classes concrètes ?',
    options: ['Visiteur', 'Façade', 'Adaptateur', 'Décorateur'],
    correctIndex: 0,
    explanation: 'Visiteur permet de définir de nouvelles opérations sur une hiérarchie d’objets hétérogènes sans modifier leurs classes.',
  },
];

export const DESIGN_PATTERN_DUELS: DesignPatternDuel[] = [
  {
    id: 'duel-1',
    pairLabel: 'Décorateur vs Proxy',
    left: 'Décorateur',
    right: 'Proxy',
    clue: 'Empiler dynamiquement des couches de comportements métiers (ex. Starbuzz, `FilterInputStream`, `SizeLimitedList`).',
    winner: 'left',
    explanation: 'Décorateur ajoute des responsabilités empilables ; Proxy contrôle/diffère/déporte l’accès.',
  },
  {
    id: 'duel-2',
    pairLabel: 'Décorateur vs Proxy',
    left: 'Décorateur',
    right: 'Proxy',
    clue: 'Différer le chargement d’une image lourde (`ImageProxy`) ou masquer un appel réseau Java RMI (`Stub`/`Skeleton`).',
    winner: 'right',
    explanation: 'Chargement paresseux (virtuel) et appel distant (RMI) sont des cas d’école du Proxy.',
  },
  {
    id: 'duel-3',
    pairLabel: 'Stratégie vs État',
    left: 'Stratégie',
    right: 'État',
    clue: 'Le client choisit explicitement un algorithme (`QuickSort`, `Comparator`) à injecter dans le contexte.',
    winner: 'left',
    explanation: 'Stratégie : le client choisit l’algorithme ; État : les transitions internes pilotent le cycle de vie.',
  },
  {
    id: 'duel-4',
    pairLabel: 'Stratégie vs État',
    left: 'Stratégie',
    right: 'État',
    clue: 'Un objet `TCP/IP` ou `Connection` passe automatiquement d’`Offline` à `Available` puis `NotAvailable`.',
    winner: 'right',
    explanation: 'Machine à états avec transitions entre états concrets = patron État.',
  },
  {
    id: 'duel-5',
    pairLabel: 'Stratégie vs Template Method',
    left: 'Stratégie',
    right: 'Template Method',
    clue: 'Repose sur l’HÉRITAGE : fixe un squelette d’algorithme et délègue des crochets (`doCreateDocument()`) aux sous-classes.',
    winner: 'right',
    explanation: 'Template Method = héritage (squelette + hooks) ; Stratégie = composition (algorithme interchangeable à l’exécution).',
  },
  {
    id: 'duel-6',
    pairLabel: 'Stratégie vs Template Method',
    left: 'Stratégie',
    right: 'Template Method',
    clue: 'Repose sur la COMPOSITION : permet de changer d’algorithme à chaud pendant l’exécution (`setAlgorithm()`).',
    winner: 'left',
    explanation: 'La délégation par composition permet à `SortedList` de changer de tri pendant l’exécution.',
  },
  {
    id: 'duel-7',
    pairLabel: 'Factory Method vs Abstract Factory',
    left: 'Factory Method',
    right: 'Abstract Factory',
    clue: 'Créer des FAMILLES cohérentes de plusieurs objets liés (`MotifWindow` + `MotifScrollBar`) sans coupler aux classes concrètes.',
    winner: 'right',
    explanation: 'Familles de produits cohérents = Abstract Factory (`WidgetFactory`).',
  },
  {
    id: 'duel-8',
    pairLabel: 'Factory Method vs Abstract Factory',
    left: 'Factory Method',
    right: 'Abstract Factory',
    clue: 'Une sous-classe `JSONEditor` redéfinit `createSupportFormat()` pour instancier le bon produit unique.',
    winner: 'left',
    explanation: 'Déléguer la création d’UN produit aux sous-classes = Factory Method.',
  },
  {
    id: 'duel-9',
    pairLabel: 'Composite vs Décorateur',
    left: 'Composite',
    right: 'Décorateur',
    clue: 'Représenter un arbre partie-tout (`Folder` contenant `0..*` fichiers/sous-dossiers, `java.awt.Container`).',
    winner: 'left',
    explanation: 'Multiplicité `0..*` en arbre = Composite ; multiplicité `1` en chaîne d’enveloppes = Décorateur.',
  },
  {
    id: 'duel-10',
    pairLabel: 'Façade vs Proxy',
    left: 'Façade',
    right: 'Proxy',
    clue: 'Exposer une NOUVELLE interface simplifiée (`Compiler.compile()`) devant 15 classes complexes d’un sous-système.',
    winner: 'left',
    explanation: 'La Façade simplifie un sous-système entier via une nouvelle interface ; le Proxy garde la même interface qu’un objet unique.',
  },
  {
    id: 'duel-11',
    pairLabel: 'Singleton vs Flyweight',
    left: 'Singleton',
    right: 'Flyweight',
    clue: 'Partager 4 bases ADN ou 256 entiers `0..255` immuables en externalisant leur position pour économiser la RAM.',
    winner: 'right',
    explanation: 'Plusieurs instances immuables partagées par état intrinsèque = Flyweight (sa fabrique étant souvent un Singleton).',
  },
  {
    id: 'duel-12',
    pairLabel: 'Singleton vs Flyweight',
    left: 'Singleton',
    right: 'Flyweight',
    clue: 'Garantir une unique instance globale de `Config` ou de gestionnaire d’impression via classe porteuse `Holder`.',
    winner: 'left',
    explanation: 'Exactement 1 instance + accès global = Singleton.',
  },
  {
    id: 'duel-13',
    pairLabel: 'Objet nul vs Optional',
    left: 'Objet nul',
    right: 'Optional<T>',
    clue: 'Fournir un `EmptyList` ou `NullCustomer` polymorphe pour que le client appelle ses méthodes sans jamais savoir qu’il est absent.',
    winner: 'left',
    explanation: 'L’Objet nul masque l’absence de façon transparente ; `Optional<T>` force le client à la gérer explicitement (`ifPresent`).',
  },
  {
    id: 'duel-14',
    pairLabel: 'Itérateur Externe vs Interne',
    left: 'Itérateur Externe',
    right: 'Itérateur Interne',
    clue: 'Parcourir et comparer deux collections en parallèle au rythme choisi par le client.',
    winner: 'left',
    explanation: 'Le client contrôle les pas `hasNext()/next()` de deux itérateurs externes simultanément.',
  },
  {
    id: 'duel-15',
    pairLabel: 'Itérateur Externe vs Interne',
    left: 'Itérateur Externe',
    right: 'Itérateur Interne',
    clue: 'Parcourir récursivement un arbre Composite sans gérer de pile explicite (`forEach`, `select`, `collect`).',
    winner: 'right',
    explanation: 'La récursion de l’itérateur interne s’appuie directement sur la pile d’appels.',
  },
  {
    id: 'duel-16',
    pairLabel: 'Bridge vs Adapter',
    left: 'Bridge',
    right: 'Adapter',
    clue: 'Selon le tableau Variabilité (slide 26), encapsule la variabilité de l’« Implémentation ».',
    winner: 'left',
    explanation: 'Slide 26 : Implémentation → `Bridge` ; Interfaces d’objet → `Adapter`.',
  },
  {
    id: 'duel-17',
    pairLabel: 'Observer vs Mediator',
    left: 'Observer',
    right: 'Mediator',
    clue: 'Selon le tableau Variabilité (slide 26), encapsule les « Interactions entre objets ».',
    winner: 'right',
    explanation: 'Slide 26 : Interactions entre objets → `Mediator` ; Réaction au changement → `Observer`.',
  },
  {
    id: 'duel-18',
    pairLabel: 'Commande vs Stratégie',
    left: 'Commande',
    right: 'Stratégie',
    clue: 'Encapsuler des actions (`Runnable`, `editor::open`) dans une `Macro` pour les mettre en file ou supporter Undo/Redo.',
    winner: 'left',
    explanation: 'Variabilité « Actions » (file d’attente, macros, Undo/Redo) = Commande ; « Algorithmes » = Stratégie.',
  },
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateDesignPatternInfinite(): DesignPatternQuestion {
  const target = pick(DESIGN_PATTERN_CARDS);
  const others = shuffle(DESIGN_PATTERN_CARDS.filter((c) => c.id !== target.id)).slice(0, 3);
  const mode = Math.floor(Math.random() * 4);

  if (mode === 0) {
    const opts = shuffle([target.name, ...others.map((o) => o.name)]);
    return {
      id: `dp-inf-${Date.now()}-${Math.random()}`,
      angle: 'scenario',
      patternTag: 'Intention → Patron',
      question: `Quel patron de conception a pour intention : « ${target.intent} » ?`,
      options: opts,
      correctIndex: opts.indexOf(target.name),
      explanation: `${target.name} (${target.englishName}) — Exemples : ${target.examples}. Piège : ${target.trap}`,
    };
  }
  if (mode === 1) {
    const opts = shuffle([target.name, ...others.map((o) => o.name)]);
    return {
      id: `dp-inf-${Date.now()}-${Math.random()}`,
      angle: 'code',
      patternTag: 'Exemples JDK / Cours → Patron',
      question: `À quel patron correspondent ces exemples emblématiques du cours : ${target.examples} ?`,
      options: opts,
      correctIndex: opts.indexOf(target.name),
      explanation: `${target.name} (${target.englishName}) : ${target.intent}`,
    };
  }
  if (mode === 2) {
    const opts = shuffle([target.name, ...others.map((o) => o.name)]);
    return {
      id: `dp-inf-${Date.now()}-${Math.random()}`,
      angle: 'uml-cons',
      patternTag: 'Structure UML → Patron',
      question: `Quelle structure UML / signature identifie le patron décrit par : « ${target.umlCue} » ?`,
      options: opts,
      correctIndex: opts.indexOf(target.name),
      explanation: `C’est ${target.name} (${target.englishName}). À retenir : ${target.trap}`,
    };
  }
  const opts = shuffle([target.trap, ...others.map((o) => o.trap)]);
  return {
    id: `dp-inf-${Date.now()}-${Math.random()}`,
    angle: 'faux-amis',
    patternTag: 'Piège / Limite clé',
    question: `Quel piège ou compromis d’examen correspond précisément au patron « ${target.name} (${target.englishName}) » ?`,
    options: opts,
    correctIndex: opts.indexOf(target.trap),
    explanation: `${target.name} : ${target.trap}`,
  };
}
