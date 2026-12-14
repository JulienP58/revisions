import { GlFlashcard } from '../../types';

export const GL_FLASHCARDS: GlFlashcard[] = [
  /* ===================== G1 : CODING TECHNIQUES ===================== */
  {
    id: 'gl-f01',
    moduleId: 'g1',
    tag: 'Assertive',
    question: 'Quel est le principe fondamental de l’Assertive Programming et comment activer/désactiver les assertions en Java ?',
    answer:
      'Principe « fail fast and fail visibly » : stopper immédiatement l’exécution si une condition qui ne devrait JAMAIS arriver se produit. En Java, les assertions sont désactivées par défaut : activer avec `java -ea` (ou `-enableassertions`), désactiver avec `java -da` (ou `-disableassertions`).',
  },
  {
    id: 'gl-f02',
    moduleId: 'g1',
    tag: 'Comparaison',
    question: 'Quelle est la différence clé entre Assertions et Guards (Defensive Programming) ?',
    answer:
      '• Assertions : pour les situations qui ne devraient JAMAIS arriver ; lèvent `AssertionError` (non capturée par `catch (Exception)`) ; pas de contrainte compilateur ; plutôt méthodes PRIVÉES.\n• Guards : pour les erreurs attendues (entrées invalides) ; lèvent des exceptions (`NullPointerException`, `IllegalArgumentException`) ; plutôt méthodes PUBLIQUES.',
  },
  {
    id: 'gl-f03',
    moduleId: 'g1',
    tag: 'Librairies',
    question: 'Quelles librairies de Guard Checking sont vues en cours (en plus du JDK `Objects.requireNonNull`) ?',
    answer:
      '1) Atlanmod Commons : `Guards.checkNotNull(...)`, `Guards.checkArgument(...)` (et `Preconditions.ensureThat(x).isNotZero()` pour les assertions).\n2) Apache Commons Lang 3 : `Validate.notNull`, `isTrue`, `notBlank`, `notEmpty`, `inclusiveBetween`, `matchesPattern`.\n3) Google Guava : `Preconditions.checkNotNull`, `checkArgument`.',
  },
  {
    id: 'gl-f04',
    moduleId: 'g1',
    tag: 'Null-safety',
    question: 'Que se passe-t-il si `str == null` dans `str.equals("end")`, `"end".equals(str)` et `Objects.equals(str, "end")` ?',
    questionCode: `boolean isEnd1(String str) { return str.equals("end"); }
boolean isEnd2(String str) { return "end".equals(str); }
boolean isEnd3(String str) { return Objects.equals(str, "end"); }`,
    answer:
      '• `isEnd1(null)` lève une `NullPointerException` (appel sur une référence nulle).\n• `isEnd2(null)` renvoie `false` (appel sûr sur la constante non nulle `"end"`).\n• `isEnd3(null)` renvoie `false` (`Objects.equals` ou Apache `StringUtils.equals` gèrent `null` proprement).',
  },
  {
    id: 'gl-f05',
    moduleId: 'g1',
    tag: 'JSpecify',
    question: 'À quoi servent les annotations JSpecify (`@Nullable`, `@NotNull`) et quels outils les exploitent ?',
    answer:
      'Elles documentent si un type Java peut contenir `null` (ex. `List<@Nullable String>` vs `List<@NotNull String>`) pour les développeurs, l’analyse statique (détection précoce de NPE), la vérification/génération de tests et la doc. Outils : Eclipse, IntelliJ IDEA, Checker Framework, NullAway, SpotBugs, Apache Sling, EISOP Checker Framework.',
  },
  {
    id: 'gl-f06',
    moduleId: 'g1',
    tag: 'Optional',
    question: 'Compare `Optional.empty()`, `Optional.of(t)` et `Optional.ofNullable(t)` en Java.',
    answer:
      '• `Optional.empty()` : renvoie un `Optional` vide.\n• `Optional.of(t)` : renvoie un `Optional` contenant `t`, MAIS LÈVE UNE `NullPointerException` si `t == null` !\n• `Optional.ofNullable(t)` : renvoie un `Optional` contenant `t` s’il est non nul, sinon `Optional.empty()`.',
  },
  {
    id: 'gl-f07',
    moduleId: 'g1',
    tag: 'Option autres langages',
    question: 'Comment sont représentés les types Option/Nullable en C# et en TypeScript dans le cours ?',
    answer:
      '• En C# : `int? num = null;` avec `num.HasValue`, `num.Value` (lève `InvalidOperationException` si null) et `num.GetValueOrDefault()`.\n• En TypeScript : type union `bar(): string | undefined`.',
  },
  {
    id: 'gl-f08',
    moduleId: 'g1',
    tag: 'Logging',
    question: 'Donne la hiérarchie des niveaux de log du plus sévère au plus détaillé pour le JDK et pour Log4j.',
    answer:
      '• JDK (`java.util.logging`) : `SEVERE` > `WARNING` > `INFO` > `CONFIG` > `FINE` > `FINER` > `FINEST`.\n• Log4j : `FATAL` > `ERROR` > `WARN` > `INFO` > `DEBUG` > `TRACE`.\nSi `LOG.setLevel(Level.INFO)`, seuls `INFO`, `WARNING` et `SEVERE` sont enregistrés (`FINEST` est filtré). Attention : le logging impacte les performances.',
  },
  {
    id: 'gl-f09',
    moduleId: 'g1',
    tag: 'Génération',
    question: 'Cite 5 cas d’usage de la génération automatique de code présentés en cours.',
    answer:
      '1) Assistance dans l’IDE (constructeurs, getters/setters, signatures).\n2) Communication inter-services (ex. Protobuf chez Google).\n3) Code répétitif prévisible (DTO : Data Transfer Object).\n4) Base de données (génération de classes, schéma ou migrations).\n5) Analyse lexicale (JFlex), génération de documentation et de tests.',
  },

  /* ===================== G2 : TESTS LOGICIELS ===================== */
  {
    id: 'gl-f10',
    moduleId: 'g2',
    tag: 'Modèle de test',
    question: 'De quels 3 éléments se compose un Cas de Test (`TestCase`) dynamique, et qu’est-ce qu’une `TestSuite` ?',
    answer:
      'Un `TestCase` est composé (composition UML ◆) de 3 éléments : 1 `Script` (place le logiciel dans un état donné), 1 jeu de `Data` (données d’entrée) et 1 `Oracle` (indique si le test a réussi ou échoué). Une `TestSuite` est une agrégation (◇) de plusieurs `TestCase`.',
  },
  {
    id: 'gl-f11',
    moduleId: 'g2',
    tag: 'Règle d’or',
    question: 'Doit-on écrire un test par méthode ou un test par comportement ? Quelle est la règle sur le nombre de tests ?',
    answer:
      'Tester les COMPORTEMENTS, pas les méthodes (responsabilité unique : 1 test = 1 scénario). Une méthode comme `add()` a plusieurs comportements (liste vide, doublon, `null` → plusieurs tests) ; un comportement peut impliquer plusieurs méthodes (`add` + `contains` → 1 test). Et « Moins, c’est mieux » : les tests sont du code à maintenir.',
  },
  {
    id: 'gl-f12',
    moduleId: 'g2',
    tag: 'Given-When-Then',
    question: 'Comment structurer un script de test (style Given–When–Then) et comment nommer ses variables ?',
    answer:
      'Trois blocs séparés par une ligne vide ou un commentaire :\n• `// Given` : préparation des objets / mocks et de `expected`.\n• `// When` : appel de la méthode testée produisant `actual`.\n• `// Then` : oracle (au plus 1 assertion avec message métier informatif comparant `actual` et `expected`).',
  },
  {
    id: 'gl-f13',
    moduleId: 'g2',
    tag: 'Flux unique',
    question: 'Pourquoi un script de test doit-il avoir un flux d’exécution unique (aucun `if`, `switch`, `for`, `while`, `do`) ?',
    answer:
      'Un test contenant des branches ou des boucles introduit sa propre logique potentiellement boguée et masque quel cas précis échoue. On crée deux tests séparés au lieu d’un `if`/`switch`, et on répète les appels (ou on utilise `@ParameterizedTest`) plutôt que d’écrire une boucle.',
  },
  {
    id: 'gl-f14',
    moduleId: 'g2',
    tag: '3 Garanties',
    question: 'Quelles sont les 3 propriétés garanties par de bons cas de test ?',
    answer:
      '1) Isolation : aucun test ne dépend d’un autre test ni de l’ordre d’exécution.\n2) Reproductibilité : si le code ne change pas, relancer le test donne toujours le même résultat.\n3) Atomicité : un test réussit ou échoue complètement (pas de réussite partielle).',
  },
  {
    id: 'gl-f15',
    moduleId: 'g2',
    tag: 'Intégration',
    question: 'Quelles sont les 3 approches des tests d’intégration et les 3 bonnes pratiques associées ?',
    answer:
      'Approches : 1) Big Bang (tout en même temps), 2) Ascendante / Bottom-Up (des feuilles de l’arbre de dépendances vers la racine), 3) Descendante / Top-Down (de la racine vers les feuilles).\nBonnes pratiques : ne pas attendre la fin des TU pour commencer, séparer TU et TI (exécuter TU en premier), tenir des logs pour le diagnostic.',
  },
  {
    id: 'gl-f16',
    moduleId: 'g2',
    tag: 'Truth',
    question: 'Qu’apporte la bibliothèque Truth (`truth.dev`, Google/Guava) par rapport à un `assert` Java classique ?',
    questionCode: `assertThat("one").isEqualTo("two");
assertThat(aList).containsExactlyElementsIn(anotherList).inOrder();`,
    answer:
      '1) Évite d’écrire une logique d’assertion complexe (collections, maps, intervalles `Range.closed(1, 10)`).\n2) Produit des messages d’échec automatiquement descriptifs (`expected: two / but was: one`).',
  },
  {
    id: 'gl-f17',
    moduleId: 'g2',
    tag: 'JUnit 5',
    question: 'Dans une classe JUnit 5 ayant 1 méthode `@BeforeEach` et 3 méthodes `@Test`, combien de fois `@BeforeEach` s’exécute-t-elle ?',
    answer:
      '3 fois ! JUnit exécute le cycle `@BeforeEach` → `@Test` → `@AfterEach` pour CHAQUE méthode `@Test` afin de garantir l’isolation entre les tests (ex. `setup()` dans `IntervalTest`).',
  },
  {
    id: 'gl-f18',
    moduleId: 'g2',
    tag: 'JUnit 5',
    question: 'À quoi servent `@DisplayName`, `@ParameterizedTest` et `@ValueSource` dans JUnit 5 ?',
    answer:
      '• `@DisplayName("...")` donne un nom lisible métier au test dans le rapport.\n• `@ParameterizedTest` + `@ValueSource(ints = {1, 5, 10})` exécute le même test une fois pour chaque valeur fournie (sans boucle dans le test !).',
  },
  {
    id: 'gl-f19',
    moduleId: 'g2',
    tag: 'Maven',
    question: 'Quels sont les 2 plugins Maven de test, leurs phases du cycle de vie et leurs conventions de nommage ?',
    answer:
      'Cycle : Validate → Compile → Test → Package → Integration Test → Verify → Deploy.\n• Surefire (phase `test`) : TU dans `src/test/java` — inclut `**/Test*.java` et `**/*Test.java` (ignore `*Abstract.java` / `Abstract*.java`).\n• Failsafe (phase `integration-test`) : TI — inclut `**/IT*.java`, `**/*IT.java`, `**/*ITCase.java`.',
  },
  {
    id: 'gl-f20',
    moduleId: 'g2',
    tag: 'Limites',
    question: 'Les tests peuvent-ils prouver l’absence de bugs dans un programme ?',
    answer:
      'NON ! Il est impossible de tester complètement un programme, les tests ne prouvent jamais l’absence de bugs (seulement leur présence), et les spécifications évoluent sans cesse. Les tests sont aussi du logiciel : il faut les factoriser et les maintenir à jour.',
  },

  /* ===================== G3 : REFACTORINGS ===================== */
  {
    id: 'gl-f21',
    moduleId: 'g3',
    tag: 'Évolution',
    question: 'Que dit Fred Brooks sur l’évolution logicielle et quelles sont les 3 phases du cycle évolutif ?',
    answer:
      '« Faites croître le logiciel, ne le construisez pas. »\nCycle : 1) Prototype (consolide les besoins, conception initiale) → 2) Expand / Extension (ajoute fonctionnalités, identifie les « hot spots ») → 3) Consolidate / Consolider (corrige défauts, introduit de nouvelles abstractions).',
  },
  {
    id: 'gl-f22',
    moduleId: 'g3',
    tag: 'Définition',
    question: 'Quelle est la définition précise du refactoring et quelle conséquence a-t-elle sur les bugs existants ?',
    answer:
      'Une transformation source-à-source qui améliore la conception interne tout en PRÉSERVANT le comportement visible. Conséquence : elle préserve aussi les bugs existants (d’où la stratégie « Refactoriser pour déboguer ») et les opérations sont composables.',
  },
  {
    id: 'gl-f23',
    moduleId: 'g3',
    tag: 'Opérations',
    question: 'Distingue `Push up`, `Pull down` et `Move` en refactoring orienté objet.',
    answer:
      '• `Push up` (généralisation) : remonter un champ ou une méthode vers la super-classe.\n• `Pull down` (spécialisation) : descendre un champ ou une méthode vers les sous-classes qui l’utilisent.\n• `Move` : déplacer un attribut ou une méthode vers une autre classe (souvent en laissant une méthode de délégation `d.check()` dans la classe d’origine).',
  },
  {
    id: 'gl-f24',
    moduleId: 'g3',
    tag: '5 Stratégies',
    question: 'Quelles sont les 5 stratégies de « Quand faire du refactoring » ?',
    answer:
      '1) Étendre, puis refactoriser (copier, faire fonctionner, éliminer redondance).\n2) Refactoriser pour étendre (préparer la conception avant le changement).\n3) Déboguer, puis refactoriser.\n4) Refactoriser pour déboguer (simplifier le code complexe avant de chasser le bug).\n5) Refactoriser pour comprendre (scinder méthodes, nommer nombres magiques, sans se soucier des perfs).',
  },
  {
    id: 'gl-f25',
    moduleId: 'g3',
    tag: 'Variabilité',
    question: 'Dans le tableau Variabilité → Patron, quels patrons encapsulent : Algorithmes, Actions, Comportement d’objet, Objet créé, Structure créée ?',
    answer:
      '• Algorithmes → Strategy, Visitor\n• Actions → Command\n• Comportement d’objet → Decorator, State\n• Objet créé → Factory Method, Abstract Factory, Prototype\n• Structure créée → Builder\n(Et aussi : Implémentation → Bridge, Réaction → Observer, Interactions → Mediator, Parcours → Iterator, Interface → Adapter).',
  },
  {
    id: 'gl-f26',
    moduleId: 'g3',
    tag: 'Code Smells',
    question: 'Comment traiter le Code Smell « Conditions imbriquées » selon ce qu’elles testent ?',
    answer:
      '• Si la condition teste un type (`instanceof`, `getClass()`, `type()`, `isKindOf()`), déplacer le comportement dans la classe correspondante via le polymorphisme.\n• Si elle teste des objets nuls (`null`, `isNull()`, `isEmpty()`), envisager le patron Objet nul (Null Object).',
  },
  {
    id: 'gl-f27',
    moduleId: 'g3',
    tag: 'Code Smells',
    question: 'Qu’est-ce que le Code Smell « Généralité spéculative » et comment le corriger ?',
    answer:
      'Du code rendu plus général ou extensible que nécessaire pour anticiper des besoins jamais concrétisés. Remèdes : Inline Class pour supprimer les délégations inutiles, supprimer les classes abstraites (presque) vides, supprimer les paramètres inutilisés et renommer concrètement les méthodes trop abstraites.',
  },
  {
    id: 'gl-f28',
    moduleId: 'g3',
    tag: 'Préconditions',
    question: 'Quelles préconditions faut-il vérifier avant `delete(c, f)` et `pullUp(c, f)` sur un champ `f` de `Class B` (mère `A`, filles `C, D`, sœurs `E, F`) ?',
    answer:
      '• `delete(B, f)` : le champ `f` appartient à `B` et n’est référencé nulle part (ni dans `B`, ni dans `C, D`, ni hors de la hiérarchie, ni par réflexion).\n• `pullUp(B, f)` : `B` a une super-classe `A` ; `A` ne définit ni n’hérite déjà d’un champ de même nom ; aucune classe sœur (`E`, `F`) ne masque/entre en conflit avec `f` ; la visibilité de `f` dans `A` (au moins `protected` si accédé depuis `B`) permet tous les accès existants.',
  },
  {
    id: 'gl-f29',
    moduleId: 'g3',
    tag: 'Kerievsky 3.5.1',
    question: 'Qu’est-ce que le patron « Méthode Composée » (Kent Beck / Kerievsky) appliqué à `ArrayList.add(Object)` ?',
    answer:
      'Découper une méthode longue en petits appels bien nommés situés au MÊME niveau d’abstraction : 1) clause de garde `if (readOnly) return;`, 2) test `if (atCapacity()) grow();` (avec `GROWTH_INCREMENT = 10` et `newSize` inlinée), 3) `addElement(child);`.',
  },
  {
    id: 'gl-f30',
    moduleId: 'g3',
    tag: 'Kerievsky 3.5.3',
    question: 'Quels sont les 2 avantages majeurs des Méthodes Fabrique statiques par rapport aux constructeurs (TD `Loan`) ?',
    answer:
      '1) Elles peuvent porter des noms explicites qui communiquent l’intention (`createTermLoan`, `createRevolver`, `createRCTL`).\n2) Elles peuvent avoir exactement le MÊME nombre et les mêmes types de paramètres (impossible avec des constructeurs surchargés !).\nEn dernière étape, les constructeurs passent `private`.',
  },

  /* ===================== G4 : CRÉATION, FLYWEIGHT & DOMAINE ===================== */
  {
    id: 'gl-f31',
    moduleId: 'g4',
    tag: 'Fondamentaux',
    question: 'Quels sont les 6 éléments essentiels de la description d’un patron de conception et d’où vient le concept ?',
    answer:
      'Origine : l’architecte Christopher Alexander (1964–1979 : *A Pattern Language*), puis Cunningham & Beck (OOPSLA’87), Coplien (1991), GoF (Gamma, Helm, Johnson, Vlissides, 1994/1995).\n6 éléments essentiels : Nom, Contexte, Problème, Forces, Solution, Auteur et date. (Les patrons sont de la documentation / micro-architectures, pas du code tout fait.)',
  },
  {
    id: 'gl-f32',
    moduleId: 'g4',
    tag: 'Factory Method',
    question: 'Quel est le but de Factory Method (ex. `Editor.createSupportFormat()`) et quelles sont ses 2 variantes d’implémentation ?',
    answer:
      'Déléguer l’instanciation d’un `Product` aux sous-classes `ConcreteCreator` pour que le code client/super-classe ne dépende que de l’interface `Product` (sert aussi de crochet dans Template Method et relie des hiérarchies parallèles).\n2 variantes : 1) `Creator` abstrait sans implémentation par défaut ; 2) `Creator` concret fournissant un `ConcreteProduct` par défaut.',
  },
  {
    id: 'gl-f33',
    moduleId: 'g4',
    tag: 'Abstract Factory',
    question: 'Quelle différence entre Factory Method et Abstract Factory, et quel est le principal inconvénient d’Abstract Factory ?',
    answer:
      'Factory Method crée UN produit via l’héritage (une méthode). Abstract Factory (`WidgetFactory` → `MotifWidgetFactory`, `PMWidgetFactory`) crée toute une FAMILLE d’objets cohérents (`Window` + `ScrollBar`) via une interface de fabrique (souvent Singleton).\nInconvénient : facile de changer de famille, mais difficile d’ajouter un nouveau type de produit (il faut modifier `AbstractFactory` et toutes les fabriques concrètes).',
  },
  {
    id: 'gl-f34',
    moduleId: 'g4',
    tag: 'Flyweight',
    question: 'Comment fonctionne le patron Poids-mouche (Flyweight) ? Donne les 3 exemples du cours/TD.',
    answer:
      'Partager un grand nombre de petits objets en gardant en interne l’état INTRINSÈQUE (partagé, immuable) et en passant en paramètre l’état EXTRINSÈQUE (position, police…). Une `FabriquePoidsMouche` (Singleton) retourne l’instance existante du cache ou la crée.\nExemples : 1) ADN (4 bases G/A/T/C, position externe), 2) `FabriqueCaractere` (`IdentityHashMap`), 3) `Integer.valueOf(int)` (`IntegerCache`) & TD `ImmutableInt.valueOf` (cache 0..255).',
  },
  {
    id: 'gl-f35',
    moduleId: 'g4',
    tag: 'Immuabilité',
    question: 'Quelles sont les 2 règles pour écrire une classe immuable en Java et pourquoi ne jamais utiliser un objet mutable comme clé de `Map` ?',
    answer:
      'Règles : 1) Déclarer la classe `final` (non héritable). 2) Déclarer tous les champs intrinsèques `private final` sans aucune méthode de modification.\nUn objet mutable utilisé comme clé de `Map` peut voir son `hashCode()`/`equals()` changer après insertion, rendant l’entrée introuvable ! Les immuables sont aussi sûrs pour les threads.',
  },
  {
    id: 'gl-f36',
    moduleId: 'g4',
    tag: 'TD 3.2.3',
    question: 'Comment éviter le dépassement de capacité (overflow) des opérations arithmétiques sur `ImmutableInt` ?',
    answer:
      'Utiliser les méthodes exactes de `java.lang.Math` : `Math.addExact(a, b)`, `Math.subtractExact(a, b)`, `Math.multiplyExact(a, b)` qui lèvent `ArithmeticException` au lieu de boucler silencieusement (et tester `other == 0` ainsi que `value == Integer.MIN_VALUE && other == -1` pour la division).',
  },
  {
    id: 'gl-f37',
    moduleId: 'g4',
    tag: 'UML ↔ Java',
    question: 'Quelle correspondance UML → Java JCF pour les 4 types d’attributs multivalués (`Tableau 27`) ?',
    answer:
      '• `{unique, ordered}` → `LinkedHashSet<T>` / `SortedSet<T>` / `SequencedSet<T>` (interface `Set<T>`)\n• `{unique, unordered}` → `Set<T>` (`HashSet<T>`)\n• `{nonunique, ordered}` → `List<T>` (`ArrayList<T>`, `LinkedList<T>`)\n• `{nonunique, unordered}` → `Collection<T>` (ou Multiset/Bag, impl. `ArrayList<T>` sans contrat d’ordre).',
  },
  {
    id: 'gl-f38',
    moduleId: 'g4',
    tag: 'UML Primitifs',
    question: 'Quelle correspondance entre les 5 types primitifs UML (`Tableau 26`) et Java ?',
    answer:
      '• `String` → `String`\n• `Integer` → `int` / `long` (ou `Integer` / `BigInteger`)\n• `Real` → `double` / `float` (ou `BigDecimal`)\n• `Boolean` → `boolean` (ou `Boolean`)\n• `UnlimitedNatural` → `int`/`long` avec garde `>= 0` (ou `BigInteger`, et `-1` / constante pour `*` infini).',
  },
  {
    id: 'gl-f39',
    moduleId: 'g4',
    tag: 'Domaine Risk',
    question: 'Pourquoi les objets du domaine (`Any`) ont-ils besoin d’un champ `id` explicite au lieu de leur adresse mémoire Java ?',
    answer:
      'L’adresse mémoire n’identifie un objet que dans une seule exécution et un seul espace mémoire. Un objet du domaine persiste en base de données ou transite sur le réseau : il lui faut un identifiant métier explicite (`long id` ou UUID), attribué de façon unique par une `Factory` en Singleton.',
  },
  {
    id: 'gl-f40',
    moduleId: 'g4',
    tag: 'TD 3.3.3',
    question: 'Compare les approches Getter/Setter et Classe-Enveloppe (`StringWrapper`) pour implémenter les attributs de `Continent`.',
    answer:
      '• `StringWrapper` : plus de lignes de code au départ (créer les classes Wrapper), plus de mémoire (un objet Wrapper alloué par attribut), mais offre gratuitement `defaultValue`, `isSet()` et `reset()`, et rend la classe métier `Continent` plus concise (`c.name().set("Europe")`).\n• Getter/Setter : plus simple à utiliser pour des clients Java standard et plus léger en mémoire.',
  },
  {
    id: 'gl-f41',
    moduleId: 'g4',
    tag: 'Bidirectionnel',
    question: 'Qu’est-ce que l’intégrité référentielle dans une association bidirectionnelle (`Game ↔ Player`) et comment éviter la récursion infinie ?',
    answer:
      'Si `g` est lié à `p`, alors `p` doit être lié à `g` (et si `p` était déjà lié à `alpha`, il faut d’abord rompre le lien `alpha ↔ p` !).\nPour éviter une boucle infinie `addPlayer → setGame → addPlayer…`, on sépare l’API publique de méthodes internes bas niveau (`basicAdd`, `basicRemove`, `basicSetGame`) qui modifient uniquement un côté sans rappeler l’autre.',
  },

  /* ===================== G5 : PATRONS STRUCTURAUX ===================== */
  {
    id: 'gl-f42',
    moduleId: 'g5',
    tag: 'Composite',
    question: 'Quelle est l’intention du patron Composite et donne 3 exemples vus en cours ?',
    answer:
      'Composer des objets en structures arborescentes (hiérarchies partie-tout) afin que les clients traitent UNIFORMÉMENT les objets individuels (`Leaf`) et les compositions (`Composite`).\nExemples : 1) `Graphics` (`Line`, `Rectangle`, `Text`, `Picture`), 2) `java.awt.Component` / `Container` (`doLayout()`), 3) `File` (`SingleFile`, `Folder` avec `move()` et cache `size`).',
  },
  {
    id: 'gl-f43',
    moduleId: 'g5',
    tag: 'Composite compromis',
    question: 'Dans Composite, quel est le dilemme pour placer `add(Component)` et `remove(Component)` dans `Component` vs dans `Composite` ?',
    answer:
      '• Dans `Component` : transparence maximale (le client n’a jamais à caster), MAIS risque d’erreur à l’exécution si appelé sur une `Leaf`.\n• Dans `Composite` : sécurité de typage à la compilation, MAIS perte de transparence (le client doit vérifier le type avant d’ajouter un enfant).',
  },
  {
    id: 'gl-f44',
    moduleId: 'g5',
    tag: 'Composite cache',
    question: 'Comment un Composite (ex. `Folder`) peut-il optimiser le calcul récursif de `size` ?',
    answer:
      'En stockant un cache dans le Composite (ex. `doc:Folder` mémorise `size = 140` = 10 + 90 + 40). Si un enfant est ajouté/supprimé/modifié, il faut invalider ou mettre à jour le cache en remontant vers le parent (d’où l’utilité d’une référence vers le parent).',
  },
  {
    id: 'gl-f45',
    moduleId: 'g5',
    tag: 'Décorateur',
    question: 'Quelle est l’intention du patron Décorateur et quels sont ses 2 inconvénients majeurs ?',
    answer:
      'Ajouter dynamiquement et de manière transparente des responsabilités à un objet précis (alternative souple à l’explosion combinatoire de l’héritage, ex. Starbuzz Coffee).\nInconvénients : 1) Prolifération de petits objets ; 2) Un décorateur et son composant n’ont PAS la même identité objet (`decorator != component`), ce qui peut casser les comparaisons.',
  },
  {
    id: 'gl-f46',
    moduleId: 'g5',
    tag: 'Décorateur JDK',
    question: 'Donne 2 grands exemples du patron Décorateur dans la bibliothèque standard Java (+ celui du TD).',
    answer:
      '1) `java.io` : `InputStream` (Component), `FileInputStream` (ConcreteComponent), `FilterInputStream` (Decorator), `BufferedInputStream` / `DataInputStream` (ConcreteDecorators).\n2) JCF (`java.util`) : `Collections.synchronizedCollection(c)` et `Collections.unmodifiableCollection(c)`.\n3) TD 3.3.4 : `SizeLimitedList<E>` décorant une `List<E>` pour `Player.nicknames`.',
  },
  {
    id: 'gl-f47',
    moduleId: 'g5',
    tag: 'Façade',
    question: 'Quel est le rôle d’une Façade (ex. `Compiler.Compile()`) et quelle limite importante le cours souligne-t-il ?',
    answer:
      'Fournir une interface unique et simplifiée vers un sous-système complexe (`Scanner`, `Parser`, `ProgramNodeBuilder`, `CodeGenerator`) afin de réduire le couplage.\nLimite : la Façade SEULE n’empêche PAS les clients d’accéder directement aux classes internes du sous-système. (Compromis : Façade abstraite avec sous-classes concrètes par implémentation.)',
  },
  {
    id: 'gl-f48',
    moduleId: 'g5',
    tag: 'Proxy',
    question: 'Quelles sont les 4 variantes du patron Proxy présentées en cours ?',
    answer:
      '1) Proxy distant : représente localement un objet d’un autre espace d’adressage (ex. Java RMI).\n2) Proxy virtuel : diffère la création d’un objet coûteux jusqu’au besoin réel (ex. `ImageProxy` charge `Image` lors de `draw()`, renvoie `extent` en cache sinon).\n3) Proxy de protection : contrôle les droits d’accès.\n4) Références intelligentes (smart pointers) : tâches additionnelles lors de l’accès.',
  },
  {
    id: 'gl-f49',
    moduleId: 'g5',
    tag: 'Java RMI',
    question: 'Dans Java RMI (exemple de Proxy distant), quels sont les rôles de `Remote`, `Stub`, `Skeleton` et `UnicastRemoteObject` ?',
    answer:
      '• `Remote` : interface marqueur indiquant un objet distant.\n• `RemoteObject_Stub` (côté client) : implémente l’interface distante (`IRemoteObject`) et joue le rôle de Proxy local.\n• `RemoteObject_Skeleton` (côté serveur) : reçoit les appels du Stub et les transmet à `RemoteObject`.\n• `UnicastRemoteObject` : super-classe serveur contenant le code de gestion des stubs/skeletons.',
  },
  {
    id: 'gl-f50',
    moduleId: 'g5',
    tag: 'Distinction',
    question: 'Comment distinguer rapidement Composite, Décorateur, Proxy et Façade ?',
    answer:
      '• Composite : 1 composant contient `*` composants (arbre partie-tout).\n• Décorateur : 1 décorateur enveloppe `1` composant (même interface) pour AJOUTER du comportement empilable.\n• Proxy : 1 substitut enveloppe `0..1` sujet réel (même interface) pour CONTRÔLER l’accès (lazy, réseau, droits).\n• Façade : NOUVELLE interface simplifiée devant un sous-système de plusieurs classes.',
  },

  /* ===================== G6 : PATRONS COMPORTEMENTAUX ===================== */
  {
    id: 'gl-f51',
    moduleId: 'g6',
    tag: 'État (State)',
    question: 'Quel problème résout le patron État (autres noms : *Objects for States*, *Envelope-Letter*) et qui peut gérer les transitions ?',
    answer:
      'Éviter de répéter des `if/switch` sur l’état interne dans toutes les méthodes d’un objet (`TCP/IP`, `DrawingContext`, `Connection`) en isolant chaque état dans sa propre classe.\nTransitions : par le Contexte (moins robuste) OU par les États eux-mêmes (plus modulaire, mais les états doivent connaître le contexte). Si les états n’ont pas d’attributs, leurs instances peuvent être partagées (Flyweight/Singleton).',
  },
  {
    id: 'gl-f52',
    moduleId: 'g6',
    tag: 'Template Method',
    question: 'Qu’est-ce qu’une Template Method et qu’est-ce qu’un Crochet (Hook) ?',
    answer:
      '• Template Method (`Application.openDocument`) : définit dans une super-classe le SQUELETTE fixe d’un algorithme et appelle des étapes déléguées aux sous-classes.\n• Crochet (Hook : `doCreateDocument()`, `canOpenDocument()`, `doRead()`) : point de variation redéfini par les sous-classes.\nCompromis : minimiser le nombre d’opérations primitives à redéfinir ; convention de préfixe `Do-` (MacApp).',
  },
  {
    id: 'gl-f53',
    moduleId: 'g6',
    tag: 'Commande',
    question: 'Quels sont les participants du patron Commande et son lien avec `java.lang.Runnable` et les lambdas Java 8 ?',
    answer:
      'Participants : `Invoker` (`MenuItem`, `Executor`), `Command` (`execute()`, `Runnable.run()`), `ConcreteCommand` (`PasteCommand`, `Thread`, `TimerTask`), `Receiver` (`Document`, `Editor`).\nSupporte Undo/Redo (mémorisation d’état) et les `Macro` (= Composite de Commandes). En Java 8+, une interface fonctionnelle `Command` s’écrit `() -> editor.open()` ou par référence de méthode `editor::open` !',
  },
  {
    id: 'gl-f54',
    moduleId: 'g6',
    tag: 'Itérateur',
    question: 'Compare Itérateur externe et Itérateur interne (qui contrôle, avantages et inconvénients).',
    answer:
      '• Externe (`Iterator it = list.iterator(); while (it.hasNext()) ...`) : contrôlé par le CLIENT. Plus souple (ex. comparer deux collections en parallèle), mais difficile sur des structures récursives (Composite).\n• Interne (`list.forEach(...)`, TD `select/forAll/collect`) : contrôlé par la COLLECTION/ITÉRATEUR. Plus simple à utiliser et naturel pour la récursion (pile d’appels), nécessite lambdas/fermetures.',
  },
  {
    id: 'gl-f55',
    moduleId: 'g6',
    tag: 'Itérateur Java',
    question: 'Comment Java gère-t-il la modification d’une collection pendant son parcours (`modCount`) et l’accès privilégié de l’itérateur ?',
    answer:
      '• `modCount` : chaque collection incrémente `modCount` à chaque ajout/suppression. L’itérateur copie `modCount` à sa création et compare les deux compteurs avant chaque pas → fail-fast (`ConcurrentModificationException`).\n• Accès privilégié : en Java, l’itérateur est une CLASSE INTERNE de son agrégat (en C++, il est `friend`).',
  },
  {
    id: 'gl-f56',
    moduleId: 'g6',
    tag: 'NullIterator & Curseur',
    question: 'Qu’est-ce qu’un Curseur et qu’est-ce qu’un `NullIterator` ?',
    answer:
      '• Curseur : quand l’Agrégat (et non l’Itérateur) définit l’algorithme de parcours, l’itérateur stocke uniquement la position courante et est passé à `agregat.next(curseur)`.\n• `NullIterator` : itérateur dont `isDone()` renvoie toujours `true` (`hasNext() == false`). Utile pour les feuilles (`Leaf`) d’un Composite afin d’éviter les tests `if (it != null)`.',
  },
  {
    id: 'gl-f57',
    moduleId: 'g6',
    tag: 'Double Dispatch',
    question: 'Que affiche `Display.main()` ci-dessous en Java, et pourquoi ?',
    questionCode: `Graphic ga = new Graphic();
Graphic gb = new Shape(); // Shape extends Graphic
Shape s = new Shape();
d.display(ga); d.display(gb); d.display(s);`,
    answer:
      'Affiche :\n1) `Displaying a Graphic`\n2) `Displaying a Graphic` (PIÈGE !)\n3) `Displaying a Shape`\nPourquoi ? Java est à SIMPLE dispatch : il choisit la méthode selon le type DYNAMIQUE du receveur (`d`) et le type STATIQUE des arguments (`gb` est déclaré `Graphic`, même si son instance est `Shape`).',
  },
  {
    id: 'gl-f58',
    moduleId: 'g6',
    tag: 'Double Dispatch',
    question: 'Comment fonctionne le patron Double Dispatch (`MoneyBag.add(Money amount)`) et quel est son inconvénient ?',
    questionCode: `public Money add(Money amount) {
    return amount.addMoneyBag(this);
}`,
    answer:
      'Comme on connaît le type dynamique de `this` (`MoneyBag`), on effectue un 2e appel en inversant les rôles : `amount` devient le RECEVEUR, donc le polymorphisme Java choisit dynamiquement `SingleMoney.addMoneyBag` ou `MoneyBag.addMoneyBag` !\nInconvénient : l’interface `Money` doit déclarer `addSingleMoney(SingleMoney)` et `addMoneyBag(MoneyBag)` → elle dépend de ses implémentations (mauvaise pratique).',
  },
  {
    id: 'gl-f59',
    moduleId: 'g6',
    tag: 'TD 3.6.2',
    question: 'Dans le TD 3.6.2 (`Connection`), quels sont les états et quel est l’état initial lorsqu’on entre dans le super-état `Online` ?',
    answer:
      'États : `Offline` (état initial global) et super-état `Online` contenant 3 sous-états : `Available` (état initial de `Online` !), `FreeForChat` et `NotAvailable`.\nDepuis `Offline`, seul `connect()` fait transiter vers `Online` (`Available`). Depuis tout sous-état de `Online`, `disconnect()` ramène à `Offline`, et `setAvailable()`, `setFreeForChat()`, `setNotAvailable()` basculent entre sous-états.',
  },
  {
    id: 'gl-f60',
    moduleId: 'g6',
    tag: 'TD 3.6.3',
    question: 'Quelles interfaces fonctionnelles Java (`java.util.function`) utiliser pour les 4 itérateurs internes `select`, `forAll`, `forEach` et `collect` ?',
    answer:
      '• `select(Predicate<T> p)` → renvoie une `Collection<T>` des éléments vérifiant `p`.\n• `forAll(Predicate<T> p)` → renvoie `boolean` (`true` si tous vérifient `p`).\n• `forEach(Consumer<T> action)` → exécute `action.accept(e)` sur chaque élément.\n• `<R> Collection<R> collect(Function<T, R> f)` → applique `f` et renvoie la nouvelle `Collection<R>` de même taille.',
  },

  /* ===================== SINGLETON COMPLET (G4) ===================== */
  {
    id: 'gl-f61',
    moduleId: 'g4',
    tag: 'Singleton · Motivation',
    question: 'Pourquoi une simple variable globale ne suffit-elle pas à remplacer le patron Singleton ?',
    answer:
      'Une variable globale rend bien un objet accessible partout, mais elle N’EMPÊCHE PAS la création de plusieurs instances de la classe.\nLe Singleton encapsule l’instance unique (constructeur privé `-make()`), offre un point d’accès global (`+instance()` statique) et supporte l’instanciation paresseuse.',
  },
  {
    id: 'gl-f62',
    moduleId: 'g4',
    tag: 'Singleton · Conséquences',
    question: 'Quels sont les 4 inconvénients majeurs du patron Singleton listés en cours (4.1, slide 6) ?',
    answer:
      '1) Enfreint le principe de responsabilité unique (SRP).\n2) Peut masquer une mauvaise conception (fort couplage caché).\n3) En contexte multithread, l’instance peut être créée plusieurs fois si l’implémentation est naïve.\n4) Réduit la contrôlabilité des classes clientes, qui deviennent plus difficiles à tester.',
  },
  {
    id: 'gl-f63',
    moduleId: 'g4',
    tag: 'Singleton · Holder Java',
    question: 'Comment écrire en Java un Singleton à la fois paresseux (lazy) ET sûr en contexte multithread sans `synchronized` ?',
    answer:
      'Utiliser une classe interne statique porteuse (`Holder`) : la JVM ne charge `Holder` qu’au premier appel de `getInstance()`, de manière atomique et thread-safe.',
    answerCode: `public class Singleton {
    private Singleton() {}
    private static class Holder {
        public static final Singleton instance = new Singleton();
    }
    public static Singleton getInstance() { return Holder.instance; }
}`,
  },
  {
    id: 'gl-f64',
    moduleId: 'g4',
    tag: 'Singleton · Multi-langages',
    question: 'Comment déclare-t-on nativement un Singleton en Ruby, Scala et Groovy (Cours 4.1, slide 7) ?',
    answer:
      '• Ruby : `require \'singleton\'` puis `include Singleton` dans la classe → accès par `Config.instance`.\n• Scala : mot-clé `object Logger:` (objet compagnon/singleton natif).\n• Groovy : annotation `@Singleton` (ou `@Singleton(lazy=true)`) sur la classe → accès par `Util.instance`.',
  },

  /* ===================== STRATÉGIE & OBJET NUL (G6) ===================== */
  {
    id: 'gl-f65',
    moduleId: 'g6',
    tag: 'Stratégie · Intention',
    question: 'Quelle est l’intention du patron Stratégie (`SortedList` / `SortAlgorithm`) et quels sont ses 3 inconvénients ?',
    answer:
      'Intention : définir une famille d’algorithmes, encapsuler chacun d’eux et les rendre interchangeables à l’exécution indépendamment des clients.\nInconvénients :\n1) Le client doit connaître les différences entre stratégies pour choisir la bonne.\n2) Surcoût de communication entre le Contexte et la Stratégie.\n3) Multiplie le nombre d’objets dans l’application.',
  },
  {
    id: 'gl-f66',
    moduleId: 'g6',
    tag: 'Stratégie · Exemples Java',
    question: 'Citer les 2 exemples de la bibliothèque Java donnés dans le cours Stratégie (4.2) ainsi que l’astuce en C++.',
    answer:
      '1) `java.util.Comparator` : `Collections` (`sort`, `min`, `max`) = Contexte, `Comparator` (`compare()`) = Stratégie.\n2) `javax.servlet.http.HttpServlet` : `HttpServlet` (`doGet`, `doPost`, `service`) = Contexte, `HttpServletRequest` et `HttpServletResponse` = Stratégie.\n• En C++ : les templates de classes peuvent configurer une classe avec une stratégie à la compilation.',
  },
  {
    id: 'gl-f67',
    moduleId: 'g6',
    tag: 'Objet nul · Structure',
    question: 'Quel problème résout le patron Objet nul (`Service` → `[0,1] Log`) et quels sont ses 3 inconvénients ?',
    answer:
      'Problème : éviter de tester `if (log != null)` avant chaque usage d’un collaborateur facultatif, grâce à un `NullCollaborator` partageant la même interface mais qui « ne fait rien » (valeurs nulles typées).\nInconvénients :\n1) Peut obliger à créer une classe nulle par classe abstraite.\n2) Difficile si les clients ne s’accordent pas sur « ne rien faire ».\n3) Un objet nul reste toujours nul : il ne peut pas se transformer en objet réel.',
  },
  {
    id: 'gl-f68',
    moduleId: 'g6',
    tag: 'Objet nul · Combos & JDK',
    question: 'Avec quels patrons l’Objet nul se combine-t-il souvent, et quel exemple concret existe dans OpenJDK `java.util.Collections` ?',
    answer:
      '• Combinaisons : l’Objet nul est souvent un Singleton ; il peut aussi jouer le rôle d’une Stratégie ou d’un État particulier.\n• OpenJDK : `Collections.EMPTY_LIST` / `Collections.emptyList()` retourne une instance unique de `EmptyList<E>` (`size() -> 0`, `isEmpty() -> true`, `clear() {}`, `containsAll(c) -> c.isEmpty()`).\n• Alternative Java 8+ : `Optional<T>` (`Optional.empty()`, `ifPresent(...)`).',
  },
  {
    id: 'gl-f69',
    moduleId: 'g6',
    tag: 'Objet nul · Code & Auteurs',
    question: 'Dans l’exemple `AbstractCustomer` / `NullCustomer` (`CustomerFactory`), que renvoie `NullCustomer`, et qui sont les auteurs cités pour Null Object ?',
    answer:
      '• `NullCustomer` implémente `isNil() -> true` et `getName() -> "Not Available in Customer Database"`. `CustomerFactory.getCustomer(name)` renvoie un `RealCustomer` si trouvé dans `{"Rob", "Joe", "Julie"}`, sinon `new NullCustomer()`.\n• Auteurs : Bobby Woolf (1996), Panu Viljamaa (1997, Smart Nil), Jeffery Walker (2002), Kevlin Henney (2003).',
  },

  /* ===================== 6 FAMILLES DE CODE SMELLS (G3) ===================== */
  {
    id: 'gl-f70',
    moduleId: 'g3',
    tag: 'Code Smells · Définition',
    question: 'Comment Kent Beck définit-il un « Code Smell », et quelles sont les 6 grandes familles du Cours 6 ?',
    answer:
      'Kent Beck : « Un Code smell est un indice que quelque chose a mal tourné quelque part dans votre code. » (Heuristique : pas forcément un bug, mais toujours laid).\nLes 6 familles :\n1) Comprehensive · 2) Overweighted · 3) Lack of abstraction · 4) OO Gluttons · 5) OO Timidness · 6) Naming.',
  },
  {
    id: 'gl-f71',
    moduleId: 'g3',
    tag: 'Smells · Comprehensive',
    question: 'Quels sont les 3 Code Smells de la famille « Comprehensive » et que dit Ron Jeffries sur les commentaires ?',
    answer:
      '1) Code dupliqué (viole « Une fois et une seule »).\n2) Commentaires — Ron Jeffries : « Le code ne ment jamais, mais parfois les commentaires le font. » Un commentaire doit décrire une INTENTION, pas expliquer une action triviale ou masquer un mauvais nommage.\n3) Code mort (variables/méthodes jamais exécutées, ex. `priceAfterTaxes`) : fausse la couverture de tests.',
  },
  {
    id: 'gl-f72',
    moduleId: 'g3',
    tag: 'Smells · Overweighted',
    question: 'Quelle différence entre Classe volumineuse, God Class (classe omnipotente) et Méthode longue ?',
    answer:
      '• Classe volumineuse : trop de lignes/méthodes (ex. `org.eclipse.emf.common.util.URI` : 6 193 lignes, 115 méthodes), masque plusieurs concepts et viole SRP.\n• God Class : contrôle plusieurs autres classes (souvent des Data Classes), faible cohésion.\n• Méthode longue (`parseIntoURI` ~300 lignes) : forte complexité cyclomatique (dure à tester) et mauvaise granularité pour la redéfinition en héritage.',
  },
  {
    id: 'gl-f73',
    moduleId: 'g3',
    tag: 'Smells · Lack of abstraction',
    question: 'Expliquer « Obsession des types primitifs », « Groupes de données (Data Clumps) » et « Shotgun Surgery ».',
    answer:
      '• Obsession des primitifs : `String email, String address`, `float weight` → pas d’unités, risque de permuter les arguments.\n• Groupes de données (Data Clumps) : champs/paramètres toujours ensemble (`x1, y1, x2, y2` → `Point` ; `year..seconds` → `DateTime`).\n• Shotgun Surgery (modifications dispersées) : changer une règle simple (`balance <= 100`) impose des micro-modifs dans plusieurs méthodes/classes → oublis partiels et conflits de fusion.',
  },
  {
    id: 'gl-f74',
    moduleId: 'g3',
    tag: 'Smells · Loi de Déméter',
    question: 'À quel Code Smell correspond `window.getBoundingbox().getOrigin().getX()` et quel principe viole-t-il ?',
    answer:
      'Code Smell : Chaîne de messages (famille OO Gluttons).\nPrincipe violé : la Loi de Déméter (« Ne parlez qu’à vos amis immédiats »), car le client navigue dans la structure interne d’objets indirects et se couple à toute la chaîne.',
  },
  {
    id: 'gl-f75',
    moduleId: 'g3',
    tag: 'Smells · OO Gluttons',
    question: 'Expliquer « Généralité spéculative » (YAGNI), « Intermédiaire (Middle Man) » et « Trop de méthodes privées ».',
    answer:
      '• Généralité spéculative (`Currency ← EuropeanCurrency ← Euro`) : école « Et si… », contraire au principe YAGNI (You Ain’t Gonna Need It).\n• Intermédiaire (Middle Man) : classe ne faisant que déléguer (`Professor.getManager()` → `department.getManager()`), sauf patrons légitimes Médiateur et Façade.\n• Trop de méthodes privées : ni testables ni réutilisables (publiques sauf si elles violent un invariant).',
  },
  {
    id: 'gl-f76',
    moduleId: 'g3',
    tag: 'Smells · OO Timidness',
    question: 'Expliquer « Data Class », « Feature Envy », « Héritage refusé (Refused Bequest) » et « Méthodes utilitaires ».',
    answer:
      '• Data Class : uniquement champs + getters/setters (`Company`) → viole encapsulation, faible cohésion.\n• Feature Envy : méthode utilisant surtout les membres d’une autre classe (`EnterpriseGroup.toString()`).\n• Héritage refusé (`Company extends Government`) : sous-classe n’utilisant qu’une partie de sa mère → viole LSP (Liskov).\n• Méthodes utilitaires (`static boolean isLeapYear(int)`) : sans `this`, viole SRP et testabilité.',
  },
  {
    id: 'gl-f77',
    moduleId: 'g3',
    tag: 'Smells · Naming',
    question: 'Quels sont les 3 Code Smells de la famille « Naming » (Cours 6) et la blague de Leon Bambrick ?',
    answer:
      'Leon Bambrick : « There are 2 hard problems in CS: cache invalidation, naming things, and off-by-1 errors. »\n1) Type inclus dans le nom (`int priceInt = 5`, `addCourse(Course c)`) : oblige à renommer si le type change.\n2) Nom peu explicite (`process(data, data2, data3)`, `modp` dans Scalaz Lens).\n3) Noms incohérents (`ClientService`/`DocumentProcessor`/`ProductManager` ; `Factory`/`Provider`/`Creator`/`Builder`).',
  },

  /* ===================== G7 : ÉVOLUTION LOGICIELLE ===================== */
  {
    id: 'gl-f78',
    moduleId: 'g7',
    tag: 'Évolution vs Maintenance',
    question: 'Quelles sont les définitions officielles d’Évolution logicielle (Lehman & Ramil, 2000) et de Maintenance logicielle (IEEE 610-12-1990) ?',
    answer:
      '• Évolution logicielle : toute activité de programmation visant à produire une nouvelle version d’un logiciel à partir d’une version antérieure opérationnelle.\n• Maintenance logicielle (IEEE) : modifier un produit logiciel APRÈS sa livraison pour corriger des défauts, améliorer performances/caractéristiques, ou l’adapter à un environnement modifié.',
  },
  {
    id: 'gl-f79',
    moduleId: 'g7',
    tag: 'Vieillissement & Dette',
    question: 'Pourquoi les logiciels « vieillissent-ils » (Parnas, 1994), qu’est-ce que la dette technique et que dit Bjarne Stroustrup sur le code Legacy ?',
    answer:
      '• Vieillissement (Parnas) : le code ne s’use pas physiquement, mais l’architecture s’érode (duplication, perte de modularité, doc obsolète, pression délais, évolution du matériel/lois).\n• Dette technique : travail futur causé par un raccourci à court terme au lieu de la meilleure solution (accumule des « intérêts composés »).\n• Legacy (Stroustrup) : résiste aux modifs mais forte valeur métier — « le code hérité fonctionne réellement et supporte le passage à l’échelle ».',
  },
  {
    id: 'gl-f80',
    moduleId: 'g7',
    tag: 'Statique vs Dynamique',
    question: 'Quelle différence entre évolution logicielle STATIQUE et évolution logicielle DYNAMIQUE ?',
    answer:
      '• Évolution statique : réalisée manuellement par un programmeur, avec interruption du logiciel pour déployer la nouvelle version.\n• Évolution dynamique : appliquée automatiquement PENDANT l’exécution (sans interruption) — ex. systèmes auto-adaptatifs, programmation orientée contexte.',
  },
  {
    id: 'gl-f81',
    moduleId: 'g7',
    tag: 'Lois de Lehman · Type E',
    question: 'Sur quels systèmes portent les 8 lois de Lehman (projet FEAST), et qu’a montré l’étude Open Source de 2009 ?',
    answer:
      '• Systèmes de type E : grands systèmes monolithiques en entreprise résolvant un problème réel avec des utilisateurs humains (non applicables aux COTS, petites orgas ou systèmes moyens).\n• Étude Open Source (2009) : confirme les 4 PREMIÈRES lois de Lehman, mais PAS les 4 suivantes !',
  },
  {
    id: 'gl-f82',
    moduleId: 'g7',
    tag: 'Lois de Lehman 1 à 4',
    question: 'Énoncer les 4 premières lois de Lehman (celles confirmées même en Open Source).',
    answer:
      '1) Changement continu : doit évoluer en continu sinon devient moins utile.\n2) Complexité croissante : la structure se complexifie sauf si on investit des ressources pour la simplifier.\n3) Autorégulation : taille, délai entre versions et erreurs suivent un rythme quasi invariant.\n4) Conservation de la stabilité organisationnelle : le rythme reste quasi constant même en ajoutant des ressources (effet communication/réunions/formation).',
  },
  {
    id: 'gl-f83',
    moduleId: 'g7',
    tag: 'Lois de Lehman 5 à 8',
    question: 'Énoncer les lois 5 à 8 de Lehman.',
    answer:
      '5) Conservation de la familiarité : les changements incrémentaux par version restent constants ou diminuent pour garder l’équipe familière.\n6) Croissance continue : le nombre de fonctionnalités doit croître pour satisfaire les clients.\n7) Dégradation de la qualité : perçu comme perdant en qualité (sécurité, perfs, apparence) s’il n’est pas entretenu.\n8) Système à rétroaction : processus multi-boucles, multi-agents, multi-niveaux.',
  },
  {
    id: 'gl-f84',
    moduleId: 'g7',
    tag: '4 Types de Maintenance',
    question: 'Quels sont les 4 types de maintenance, leurs 2 branches et leur répartition approximative (Cours 3, slide 21) ?',
    answer:
      '• Branche Correction : Corrective (~20 %, corriger défauts) + Préventive (~5 %, prévenir problèmes futurs / modularité / testabilité).\n• Branche Amélioration : Adaptative (~20–25 %, environnement modifié : taxes/TVA, rachat de banque) + Perfective (~50–55 %, LA PLUS GROSSE PART : perfs, ergonomie, fonctions mineures).',
  },
  {
    id: 'gl-f85',
    moduleId: 'g7',
    tag: 'Lecture & Connaissances',
    question: 'Quelle part du temps de maintenance est consacrée à lire/comprendre le code, et quels sont les 5 types de connaissances requis ?',
    answer:
      '• 40 % à 60 % du temps de maintenance sert à lire et comprendre le code !\n• Citations : R. C. Martin (« La vérité ne se trouve qu’à un seul endroit : le code ») vs G. Booch (« Le code est la vérité, mais pas toute la vérité »).\n• 5 connaissances : Domaine d’application, Structure organisationnelle, Processus, Système logiciel, Techniques & outils.',
  },
  {
    id: 'gl-f86',
    moduleId: 'g7',
    tag: 'Réingénierie & MoDisco',
    question: 'Quelles sont les deux étapes de la Réingénierie et quel outil est cité en exemple dans le cours ?',
    answer:
      'Réingénierie = Rétro-ingénierie + Ingénierie directe.\n1) Rétro-ingénierie (ex. Eclipse MoDisco) : remonter du système existant vers un modèle abstrait (comprendre architecture/règles métier).\n2) Ingénierie directe : redescendre du modèle cible vers un nouveau système implémenté.',
  },
  {
    id: 'gl-f87',
    moduleId: 'g7',
    tag: 'Métriques & Code City',
    question: 'Quelles sont les 4 familles de métriques (DeMarco 1982), qu’est-ce que Code City et quel danger dénonce Jerry Z. Muller ?',
    answer:
      '• 4 familles : Taille (LOC), Effort (heures-personnes), Calendrier, Qualité (nb d’erreurs).\n• DeMarco (1982) : « On ne peut pas gérer ce que l’on ne maîtrise pas, ni maîtriser ce que l’on ne mesure pas. »\n• Code City : visualisation 3D de la base de code (ex. Google Guava).\n• Prudence (The Tyranny of Metrics, J. Z. Muller) : une métrique est un MOYEN/OUTIL, jamais une fin ni un objectif.',
  },
  {
    id: 'gl-f88',
    moduleId: 'g7',
    tag: 'Norme ISO/IEC 14764',
    question: 'Quelles sont les 6 activités du processus de maintenance selon la norme ISO/IEC 14764:2006 ?',
    answer:
      '1) Mise en place du processus.\n2) Analyse du problème et de la modification (reproduire via test TDD, classer, estimer, autoriser).\n3) Mise en œuvre de la modification (+ tests de non-régression).\n4) Revue et acceptation de la maintenance (QA).\n5) Migration (planifier, parallèle, conversion données, sauvegarde, informer).\n6) Retrait du service (fin de vie, archiver).',
  },
  {
    id: 'gl-f89',
    moduleId: 'g4',
    tag: 'Muable vs Immuable',
    question: 'Qu’est-ce qu’une classe-enveloppe (Wrapper), quels objets du JDK sont immuables, et que se passe-t-il en mémoire entre `String` et `StringBuilder` ?',
    answer:
      '• Classe-enveloppe (Wrapper) : classe qui encapsule une donnée de type primitif (`int`, `char`…) pour la manipuler comme un objet ordinaire (`Integer`, `Byte`, `Float`, `Character`…).\n• Exceptions immuables du JDK : `String`, `URL`, `File` et les Wrappers primitifs.\n• `String` vs `StringBuilder` : `message = message + "immutable"` crée un 2e objet `String` (l’ancien attend le Garbage Collector), tandis que `builder.append(...)` modifie le même objet `StringBuilder` sur place.',
  },
  {
    id: 'gl-f90',
    moduleId: 'g4',
    tag: '5 Différences (TD 3.2)',
    question: 'Quelles sont les 5 différences clés entre objets muables et objets immuables (Tableau TD p. 165) ?',
    answer:
      '1) État : modifiable sur place vs figé après création.\n2) Méthodes : exposent des mutateurs (`set`, `append`, `add`) vs aucune méthode modificatrice.\n3) Threads : pas forcément thread-safe vs intrinsèquement thread-safe.\n4) Clés de `Map` : à proscrire (hashCode peut changer) vs excellentes clés de `Map`.\n5) Mémoire : consomment en général moins de mémoire vs plus d’allocations temporaires (compensables par Flyweight).',
  },
  {
    id: 'gl-f91',
    moduleId: 'g4',
    tag: 'Copie défensive & ++',
    question: 'Pourquoi `private final List<String> tags` ne garantit-il pas l’immuabilité, et quelle différence entre `incrementAndGet()` et `getAndIncrement()` ?',
    answer:
      '• Copie défensive : `final` interdit uniquement de réassigner la référence `tags`, pas de modifier le contenu de la liste (`tags.add(...)`) ! Il faut copier défensivement dans le constructeur et l’accesseur (ex. `List.copyOf(tags)`).\n• `MutableIntWrapper` : `incrementAndGet()` fait `return ++value;` (incrémente PUIS renvoie), tandis que `getAndIncrement()` fait `return value++;` (renvoie PUIS incrémente).',
  },
];
