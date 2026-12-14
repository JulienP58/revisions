import { GlMatchDeck, GlTrueFalseItem, GlWorkshopChallenge } from '../../types';

export const GL_TRUE_FALSE_ITEMS: GlTrueFalseItem[] = [
  /* G1 */
  {
    id: 'gl-tf01',
    moduleId: 'g1',
    trapLabel: 'JVM -ea',
    statement: 'En Java, les instructions `assert` sont activées par défaut quand on lance `java Main`.',
    isTrue: false,
    explanation: 'FAUX ! Elles sont désactivées par défaut (`-da`). Il faut passer `java -ea Main` (ou `-enableassertions`) pour les activer.',
  },
  {
    id: 'gl-tf02',
    moduleId: 'g1',
    trapLabel: 'AssertionError',
    statement: 'Un bloc `catch (Exception e)` capture une `AssertionError` levée par une instruction `assert`.',
    isTrue: false,
    explanation: 'FAUX ! `AssertionError` hérite de `java.lang.Error` (et non `Exception`), donc elle n’est PAS attrapée par `catch (Exception)`.',
  },
  {
    id: 'gl-tf03',
    moduleId: 'g1',
    trapLabel: 'Optional.of',
    statement: '`Optional.of(null)` renvoie `Optional.empty()` sans lever d’exception.',
    isTrue: false,
    explanation: 'FAUX ! `Optional.of(t)` lève une `NullPointerException` si `t == null`. Il faut utiliser `Optional.ofNullable(t)` quand `t` peut être nul.',
  },
  {
    id: 'gl-tf04',
    moduleId: 'g1',
    trapLabel: 'Null-safe equals',
    statement: 'Appeler `"end".equals(str)` renvoie `false` sans lever de `NullPointerException`, même si `str == null`.',
    isTrue: true,
    explanation: 'VRAI ! La méthode `equals` est invoquée sur la constante non nulle `"end"` ; `String.equals(null)` renvoie proprement `false`.',
  },
  {
    id: 'gl-tf05',
    moduleId: 'g1',
    trapLabel: 'Guards vs Assertions',
    statement: 'Selon le cours, les Assertions s’utilisent plutôt dans les méthodes privées et les Guards plutôt dans les méthodes publiques.',
    isTrue: true,
    explanation: 'VRAI ! Les Guards valident les entrées attendues/erronées d’une API publique ; les Assertions vérifient des invariants internes qui ne devraient jamais échouer.',
  },
  {
    id: 'gl-tf06',
    moduleId: 'g1',
    trapLabel: 'Logging perfs',
    statement: 'Filtrer les logs par classe et par niveau (`LOG.setLevel(Level.INFO)`) n’a aucun impact sur les performances.',
    isTrue: false,
    explanation: 'FAUX ! Slide 19 Coding Techniques rappelle explicitement : « Les logs peuvent être filtrés par Class et par Level. Tout ça impacte les performances. »',
  },
  {
    id: 'gl-tf07',
    moduleId: 'g1',
    trapLabel: 'JSpecify',
    statement: 'En Java avec JSpecify, on peut écrire `List<@Nullable String>` pour indiquer qu’une liste peut contenir des éléments nuls.',
    isTrue: true,
    explanation: 'VRAI ! Les annotations de type JSpecify (`@Nullable`, `@NotNull`) peuvent être placées sur les paramètres génériques (`List<@Nullable String>` vs `List<@NotNull String>`).',
  },
  {
    id: 'gl-tf08',
    moduleId: 'g1',
    trapLabel: 'C# Nullable',
    statement: 'En C#, lire `num.Value` sur `int? num = null;` renvoie automatiquement `0`.',
    isTrue: false,
    explanation: 'FAUX ! `num.Value` lève `System.InvalidOperationException`. C’est `num.GetValueOrDefault()` qui renvoie `0`.',
  },

  /* G2 */
  {
    id: 'gl-tf09',
    moduleId: 'g2',
    trapLabel: 'Couverture',
    statement: 'Si tous les tests unitaires et d’intégration passent au vert, cela prouve l’absence totale de bugs dans le programme.',
    isTrue: false,
    explanation: 'FAUX ! Il est impossible de tester complètement un programme : les tests ne peuvent jamais prouver l’absence de bugs.',
  },
  {
    id: 'gl-tf10',
    moduleId: 'g2',
    trapLabel: 'Flux unique',
    statement: 'Pour éviter la duplication, il est recommandé d’écrire une boucle `for` ou un `if` à l’intérieur d’une méthode de test unitaire.',
    isTrue: false,
    explanation: 'FAUX ! Un test doit avoir un FLUX D’EXÉCUTION UNIQUE (pas de `if`, `switch`, `for`, `while`, `do`). Utiliser des tests séparés ou `@ParameterizedTest`.',
  },
  {
    id: 'gl-tf11',
    moduleId: 'g2',
    trapLabel: '@BeforeEach',
    statement: 'Dans JUnit 5, une méthode annotée `@BeforeEach` n’est exécutée qu’une seule fois pour toute la classe de test.',
    isTrue: false,
    explanation: 'FAUX ! Elle est exécutée avant CHAQUE méthode `@Test` (3 méthodes `@Test` = `setup()` exécutée 3 fois) afin de garantir l’isolation.',
  },
  {
    id: 'gl-tf12',
    moduleId: 'g2',
    trapLabel: 'Comportements',
    statement: 'Il vaut mieux tester les comportements (1 scénario par test) plutôt que d’écrire mécaniquement un seul test par méthode.',
    isTrue: true,
    explanation: 'VRAI ! Une même méthode (ex. `add()`) possède plusieurs comportements (liste vide, doublon, `null`) et mérite donc plusieurs tests ciblés.',
  },
  {
    id: 'gl-tf13',
    moduleId: 'g2',
    trapLabel: 'Maven Surefire',
    statement: 'Maven Surefire exécute automatiquement une classe nommée `AbstractIntervalTest.java` durant la phase `test`.',
    isTrue: false,
    explanation: 'FAUX ! Surefire inclut `**/Test*.java` et `**/*Test.java`, mais IGNORE explicitement `**/*Abstract.java` et `**/Abstract*.java`.',
  },
  {
    id: 'gl-tf14',
    moduleId: 'g2',
    trapLabel: 'Maven Failsafe',
    statement: 'Maven Failsafe (phase `integration-test`) inclut automatiquement les classes correspondant aux motifs `**/IT*.java`, `**/*IT.java` et `**/*ITCase.java`.',
    isTrue: true,
    explanation: 'VRAI ! Et il s’exécute après `package`, lors de la phase `integration-test` (avant `verify`).',
  },
  {
    id: 'gl-tf15',
    moduleId: 'g2',
    trapLabel: 'Intégration',
    statement: 'Selon les bonnes pratiques du cours, il faut attendre que 100 % des tests unitaires du projet soient terminés avant de commencer les tests d’intégration.',
    isTrue: false,
    explanation: 'FAUX ! Slide 27 Tests Logiciels : « Ne pas attendre la fin complète des tests unitaires pour commencer les tests d’intégration », mais séparer TU et TI et lancer les TU en premier.',
  },
  {
    id: 'gl-tf16',
    moduleId: 'g2',
    trapLabel: 'JUnit portée',
    statement: 'JUnit sert exclusivement aux tests unitaires et ne peut pas être utilisé pour des tests d’intégration ou système.',
    isTrue: false,
    explanation: 'FAUX ! Slide 35 : « JUnit ne sert pas uniquement aux tests unitaires. C’est un framework d’exécution automatique de méthodes : il peut servir aux tests système, d’intégration, unitaires, etc. »',
  },

  /* G3 */
  {
    id: 'gl-tf17',
    moduleId: 'g3',
    trapLabel: 'Bugs & Refactoring',
    statement: 'Une opération de refactoring bien réalisée préserve le comportement visible du programme, y compris ses éventuels bugs.',
    isTrue: true,
    explanation: 'VRAI ! Slide 23 : « Le refactoring préserve le comportement, et donc aussi les mauvais comportements. » On peut donc refactoriser pour clarifier avant de déboguer.',
  },
  {
    id: 'gl-tf18',
    moduleId: 'g3',
    trapLabel: 'Composition',
    statement: 'La composition de deux opérations de refactoring valides préserve toujours le comportement visible.',
    isTrue: true,
    explanation: 'VRAI ! Puisque chaque opération élémentaire préserve le comportement (sous ses préconditions), leur composition le préserve aussi.',
  },
  {
    id: 'gl-tf19',
    moduleId: 'g3',
    trapLabel: 'Tests & Refactoring',
    statement: 'Les tests automatisés doivent réussir AVANT et APRÈS chaque opération de refactoring.',
    isTrue: true,
    explanation: 'VRAI ! Un refactoring sûr s’appuie sur un filet de sécurité de tests verts avant et après la transformation.',
  },
  {
    id: 'gl-tf20',
    moduleId: 'g3',
    trapLabel: 'Généralité spéculative',
    statement: 'Créer par avance des classes abstraites vides et des paramètres inutilisés « au cas où on en aurait besoin un jour » est une bonne pratique recommandée.',
    isTrue: false,
    explanation: 'FAUX ! C’est le Code Smell « Généralité spéculative » (slide 37) : il faut supprimer ces abstractions inutiles et les paramètres non utilisés.',
  },
  {
    id: 'gl-tf21',
    moduleId: 'g3',
    trapLabel: 'Refactoriser pour comprendre',
    statement: 'Lorsqu’on applique la stratégie « Refactoriser pour comprendre », on doit prioritairement optimiser les performances d’exécution.',
    isTrue: false,
    explanation: 'FAUX ! Slide 24 : scinder les longues méthodes, nommer les nombres magiques, clarifier les noms et « Ne pas se soucier des performances ».',
  },
  {
    id: 'gl-tf22',
    moduleId: 'g3',
    trapLabel: 'Move Method',
    statement: 'Lorsqu’on déplace une méthode `check()` d’une classe `C` vers une classe `D` (référencée par `d`), on peut laisser `public void check() { d.check(); }` dans `C` pour préserver les appelants.',
    isTrue: true,
    explanation: 'VRAI ! C’est exactement le schéma de la slide 16 Refactorings : `C.check()` délègue à `d.check()`.',
  },
  {
    id: 'gl-tf23',
    moduleId: 'g3',
    trapLabel: 'Méthode fabrique',
    statement: 'En Java, deux méthodes fabrique statiques peuvent avoir exactement la même liste de types de paramètres, contrairement à deux constructeurs.',
    isTrue: true,
    explanation: 'VRAI ! Car elles portent des noms différents (ex. `createTermLoan(double, int, Date)` vs `createRevolver(double, int, Date)`), ce qui clarifie l’intention.',
  },

  /* G4 */
  {
    id: 'gl-tf24',
    moduleId: 'g4',
    trapLabel: 'Patrons = code ?',
    statement: 'Un patron de conception est une bibliothèque de code toute prête à copier-coller telle quelle dans n’importe quel projet.',
    isTrue: false,
    explanation: 'FAUX ! Slide 13 & 21 : les patrons ne sont pas du code mais de la documentation / micro-architectures à adapter au contexte, et ne doivent pas être utilisés à tout prix.',
  },
  {
    id: 'gl-tf25',
    moduleId: 'g4',
    trapLabel: 'Auteur d’un patron',
    statement: 'L’auteur qui documente un patron de conception est généralement celui qui l’a inventé le premier.',
    isTrue: false,
    explanation: 'FAUX ! Slide 14 : « L’auteur d’un patron est rarement son inventeur » — un patron recense des solutions déjà éprouvées dans des systèmes réels.',
  },
  {
    id: 'gl-tf26',
    moduleId: 'g4',
    trapLabel: 'Abstract Factory',
    statement: 'Avec le patron Abstract Factory, passer d’une famille de produits à une autre est simple, mais ajouter un nouveau type de produit à l’interface est difficile.',
    isTrue: true,
    explanation: 'VRAI ! Changer de fabrique concrète change toute la famille d’un coup, mais ajouter une nouvelle méthode `createButton()` impacte `AbstractFactory` et toutes ses sous-classes.',
  },
  {
    id: 'gl-tf27',
    moduleId: 'g4',
    trapLabel: 'Immuable',
    statement: 'En Java, `String` est une classe mutable et `StringBuilder` est une classe immuable.',
    isTrue: false,
    explanation: 'FAUX ! C’est l’exact inverse : `String` est IMMUABLE (`message = message + ...` crée un nouvel objet), tandis que `StringBuilder` est MUTABLE (`append` modifie l’instance en place).',
  },
  {
    id: 'gl-tf28',
    moduleId: 'g4',
    trapLabel: 'Clé de Map',
    statement: 'Les objets immuables sont sûrs pour les threads (thread-safe) et constituent de bonnes clés pour une `Map`.',
    isTrue: true,
    explanation: 'VRAI ! Leur état (et donc leur `hashCode()`/`equals()`) ne change jamais après construction.',
  },
  {
    id: 'gl-tf29',
    moduleId: 'g4',
    trapLabel: 'Flyweight',
    statement: 'Dans le patron Flyweight (`FabriqueCaractere`), la position `(x, y)` de chaque caractère dans le texte est stockée comme champ intrinsèque dans `Caractere`.',
    isTrue: false,
    explanation: 'FAUX ! Si la position était stockée dans `Caractere`, on ne pourrait pas partager l’unique instance de `a` ! La position est un état EXTRINSÈQUE passé à `afficher(g, position)`.',
  },
  {
    id: 'gl-tf30',
    moduleId: 'g4',
    trapLabel: 'UML {nonunique, ordered}',
    statement: 'Un attribut UML `nicknames: String [*] {nonunique, ordered}` se traduit naturellement en Java par `List<String>`.',
    isTrue: true,
    explanation: 'VRAI ! `List<T>` autorise les doublons (`nonunique`) et conserve l’ordre d’insertion/indexation (`ordered`).',
  },
  {
    id: 'gl-tf31',
    moduleId: 'g4',
    trapLabel: 'Factory Method',
    statement: 'Dans le patron Factory Method, la classe `Creator` doit OBLIGATOIREMENT être une classe abstraite sans implémentation par défaut.',
    isTrue: false,
    explanation: 'FAUX ! Slide 4 Factory Method présente 2 variantes : 1) `Creator` abstrait sans implémentation ; 2) `Creator` concret fournissant une implémentation par défaut de la méthode fabrique.',
  },

  /* G5 */
  {
    id: 'gl-tf32',
    moduleId: 'g5',
    trapLabel: 'Façade',
    statement: 'Introduire une Façade (`Compiler`) empêche techniquement les clients d’instancier directement `Scanner` ou `Parser`.',
    isTrue: false,
    explanation: 'FAUX ! Slide 5 Façade : « La Façade seule ne peut pas empêcher les clients d’accéder directement aux classes d’implémentation du sous-système. »',
  },
  {
    id: 'gl-tf33',
    moduleId: 'g5',
    trapLabel: 'Décorateur identité',
    statement: 'Avec le patron Décorateur, le composant décoré et son décorateur possèdent exactement la même identité objet (`decorator == component`).',
    isTrue: false,
    explanation: 'FAUX ! Ce sont deux objets distincts en mémoire : les comparaisons d’identité (`==`) peuvent ne pas fonctionner comme prévu.',
  },
  {
    id: 'gl-tf34',
    moduleId: 'g5',
    trapLabel: 'Composite',
    statement: 'Dans `java.awt`, la relation entre `Component`, `Button`/`Canvas` et `Container` est un exemple du patron Composite.',
    isTrue: true,
    explanation: 'VRAI ! Slide 9 Composite : `Component` = component, `Button`/`Canvas`/`Checkbox` = leaves, `Container` = composite.',
  },
  {
    id: 'gl-tf35',
    moduleId: 'g5',
    trapLabel: 'Décorateur abstrait',
    statement: 'Dans le patron Décorateur, la classe abstraite `Decorator` peut parfois être omise (quand il n’y a qu’un décorateur ou des décorateurs directs de l’interface).',
    isTrue: true,
    explanation: 'VRAI ! Slide 6 Décorateur le précise explicitement — et c’est le cas dans le JCF (`SynchronizedCollection` implémente directement `Collection`) et dans `SizeLimitedList` !',
  },
  {
    id: 'gl-tf36',
    moduleId: 'g5',
    trapLabel: 'Proxy virtuel',
    statement: 'Un Proxy virtuel (`ImageProxy`) doit toujours charger l’objet réel (`Image`) dès sa construction pour pouvoir répondre à `getExtent()`.',
    isTrue: false,
    explanation: 'FAUX ! Le but même d’`ImageProxy` est de DIFFÉRER le chargement jusqu’au premier `draw()` ; tant que `image == null`, `getExtent()` renvoie l’attribut `extent` déjà connu.',
  },
  {
    id: 'gl-tf37',
    moduleId: 'g5',
    trapLabel: 'Composite add()',
    statement: 'Placer `add(Component)` dans `Composite` plutôt que dans `Component` améliore la sécurité de typage, mais oblige le client à vérifier le type avant d’ajouter un enfant.',
    isTrue: true,
    explanation: 'VRAI ! C’est le compromis exact de la slide 7 Composite (sécurité dans `Composite` vs transparence dans `Component`).',
  },

  /* G6 */
  {
    id: 'gl-tf38',
    moduleId: 'g6',
    trapLabel: 'Java Dispatch',
    statement: 'Java est un langage à Double Dispatch natif : il sélectionne une méthode surchargée selon le type dynamique du receveur ET le type dynamique de chaque argument.',
    isTrue: false,
    explanation: 'FAUX ! Java utilise le type DYNAMIQUE du receveur mais le type STATIQUE des arguments (d’où `d.display(gb)` qui affiche `Displaying a Graphic` même si `gb = new Shape()`).',
  },
  {
    id: 'gl-tf39',
    moduleId: 'g6',
    trapLabel: 'État partagé',
    statement: 'Les instances des sous-classes d’état du patron État peuvent être partagées entre plusieurs contextes lorsqu’elles ne possèdent pas d’attributs propres.',
    isTrue: true,
    explanation: 'VRAI ! Si une classe d’état est sans état interne (stateless), une instance partagée (Singleton/Flyweight) suffit pour tous les contextes.',
  },
  {
    id: 'gl-tf40',
    moduleId: 'g6',
    trapLabel: 'Template Method',
    statement: 'Dans le patron Template Method, plus il y a d’opérations primitives abstraites à redéfinir, plus le framework est agréable à utiliser.',
    isTrue: false,
    explanation: 'FAUX ! Slide 5 Template Method : « Réduire au minimum les opérations primitives : plus le nombre d’opérations à redéfinir est élevé, plus l’utilisation devient fastidieuse pour les classes clientes. »',
  },
  {
    id: 'gl-tf41',
    moduleId: 'g6',
    trapLabel: 'Commande & Composite',
    statement: 'Le patron Commande peut être combiné avec le patron Composite pour implémenter des macros (`Macro` exécutant une liste de `Command`).',
    isTrue: true,
    explanation: 'VRAI ! Slide 4 & 8 Commande : les commandes peuvent être composées (une `Macro` contient une `List<Command>` et appelle `cmds.forEach(Command::execute)`).',
  },
  {
    id: 'gl-tf42',
    moduleId: 'g6',
    trapLabel: 'Itérateur interne',
    statement: 'Un itérateur interne est plus facile à implémenter qu’un itérateur externe pour parcourir un agrégat récursif (comme un Composite), car la pile d’appels conserve le chemin.',
    isTrue: true,
    explanation: 'VRAI ! Slide 13 Itérateur : les appels récursifs dans un itérateur interne évitent de gérer manuellement une pile explicite de curseurs.',
  },
  {
    id: 'gl-tf43',
    moduleId: 'g6',
    trapLabel: 'modCount Java',
    statement: 'Les itérateurs standard du JCF (`ArrayList.iterator()`) copient toute la collection à leur création afin de résister aux modifications concurrentes.',
    isTrue: false,
    explanation: 'FAUX ! Ils copient uniquement l’entier `modCount` (compteur de modifications) et le comparent à chaque itération pour échouer rapidement (fail-fast).',
  },
  {
    id: 'gl-tf44',
    moduleId: 'g6',
    trapLabel: 'Accès privilégié',
    statement: 'En Java, un itérateur concret obtient souvent un accès privilégié aux champs privés de son agrégat en étant déclaré comme classe interne de cet agrégat.',
    isTrue: true,
    explanation: 'VRAI ! Slide 12 Itérateur : classe interne implémentant une interface externe en Java (équivalent du `friend` en C++).',
  },
  {
    id: 'gl-tf45',
    moduleId: 'g4',
    trapLabel: 'Singleton · Variable globale',
    statement: 'Une simple variable globale en mémoire suffit à garantir qu’une seule instance d’une classe existe dans tout le programme.',
    isTrue: false,
    explanation: 'FAUX ! Cours 4.1 (slide 2) : une variable globale rend un objet accessible partout, mais n’empêche absolument pas d’appeler `new` ailleurs pour créer d’autres instances.',
  },
  {
    id: 'gl-tf46',
    moduleId: 'g4',
    trapLabel: 'Singleton · Multithread & Holder',
    statement: 'En Java, l’implémentation d’un Singleton avec une classe interne statique `Holder` assure à la fois l’initialisation paresseuse et la sûreté en contexte multithread.',
    isTrue: true,
    explanation: 'VRAI ! Cours 4.1 (slide 10) : `Holder` n’est chargée par la JVM qu’au premier appel de `getInstance()`, de façon atomique et thread-safe (contrairement au simple `if (instance == null)` naïf).',
  },
  {
    id: 'gl-tf47',
    moduleId: 'g4',
    trapLabel: 'Singleton · Testabilité & SRP',
    statement: 'Le patron Singleton respecte strictement le principe de responsabilité unique (SRP) et facilite les tests unitaires des classes clientes.',
    isTrue: false,
    explanation: 'FAUX ! Cours 4.1 (slide 6) : le Singleton enfreint SRP (métier + contrôle d’instance) et réduit la contrôlabilité des classes clientes, les rendant plus difficiles à tester.',
  },
  {
    id: 'gl-tf48',
    moduleId: 'g6',
    trapLabel: 'Stratégie · Exécution',
    statement: 'Le patron Stratégie permet à un contexte (`SortedList`) de changer d’algorithme de tri pendant l’exécution du programme.',
    isTrue: true,
    explanation: 'VRAI ! Cours 4.2 : `SortedList` possède `setAlgorithm(SortAlgorithm)` pour interchanger `BubbleSort`, `QuickSort` ou `MergeSort` dynamiquement à l’exécution.',
  },
  {
    id: 'gl-tf49',
    moduleId: 'g6',
    trapLabel: 'Stratégie · HttpServlet',
    statement: 'Dans les exemples Java du cours, `javax.servlet.http.HttpServlet` est présenté comme un exemple du patron Stratégie (avec `HttpServletRequest` et `HttpServletResponse`).',
    isTrue: true,
    explanation: 'VRAI ! Cours 4.2 (slide 9) : `HttpServlet` joue le rôle du contexte et `HttpServletRequest` / `HttpServletResponse` jouent le rôle de stratégie (comme `Collections` et `Comparator`).',
  },
  {
    id: 'gl-tf50',
    moduleId: 'g6',
    trapLabel: 'Objet nul · Transformation',
    statement: 'Un avantage du patron Objet nul est qu’un `NullCollaborator` peut se transformer dynamiquement en `ActualCollaborator` dès que la ressource devient disponible.',
    isTrue: false,
    explanation: 'FAUX ! Cours 4.3 (slide 6) : c’est un INCONVÉNIENT explicite du patron — un objet nul reste toujours un collaborateur nul et ne peut pas se transformer en objet réel.',
  },
  {
    id: 'gl-tf51',
    moduleId: 'g6',
    trapLabel: 'Objet nul · OpenJDK',
    statement: 'Dans OpenJDK, `Collections.emptyList()` (`EmptyList`) combine le patron Objet nul avec le patron Singleton (`EMPTY_LIST`).',
    isTrue: true,
    explanation: 'VRAI ! Cours 4.3 (slides 7 & 11) : `EMPTY_LIST` est une unique instance partagée d’`EmptyList` dont les opérations neutres (`clear() {}`, `size() -> 0`) éliminent les tests `null`.',
  },
  {
    id: 'gl-tf52',
    moduleId: 'g3',
    trapLabel: 'Code Smells · Définition',
    statement: 'Un Code Smell est nécessairement une erreur de compilation ou un bug fonctionnel dans le programme.',
    isTrue: false,
    explanation: 'FAUX ! Cours 6 : un Code Smell est une heuristique (Kent Beck : un indice que quelque chose a mal tourné). Ce n’est pas forcément faux ni mauvais, mais c’est toujours laid.',
  },
  {
    id: 'gl-tf53',
    moduleId: 'g3',
    trapLabel: 'Code Smells · Déméter',
    statement: 'Une chaîne d’appels comme `window.getBoundingbox().getOrigin().getX()` constitue le Code Smell « Chaîne de messages » et viole la Loi de Déméter.',
    isTrue: true,
    explanation: 'VRAI ! Famille OO Gluttons : la Loi de Déméter (« Ne parlez qu’à vos amis immédiats ») déconseille de naviguer dans la structure interne des collaborateurs.',
  },
  {
    id: 'gl-tf54',
    moduleId: 'g3',
    trapLabel: 'Code Smells · YAGNI',
    statement: 'Le Code Smell « Généralité spéculative » (`Currency ← EuropeanCurrency ← Euro`) va directement à l’encontre du principe YAGNI (You Ain’t Gonna Need It).',
    isTrue: true,
    explanation: 'VRAI ! Famille OO Gluttons : concevoir des abstractions prématurées selon l’école « Et si… » contredit YAGNI.',
  },
  {
    id: 'gl-tf55',
    moduleId: 'g3',
    trapLabel: 'Code Smells · Refused Bequest',
    statement: 'Le Code Smell « Héritage refusé » (Refused Bequest, ex. `Company extends Government`) viole le principe de substitution de Liskov (LSP).',
    isTrue: true,
    explanation: 'VRAI ! Famille OO Timidness : une sous-classe qui n’utilise qu’une fraction de sa mère et rejette le reste n’est pas substituable à sa mère → violation de LSP.',
  },
  {
    id: 'gl-tf56',
    moduleId: 'g3',
    trapLabel: 'Code Smells · Middle Man',
    statement: 'Toute classe qui délègue ses appels à d’autres objets est systématiquement un mauvais Code Smell à supprimer sans aucune exception.',
    isTrue: false,
    explanation: 'FAUX ! Cours 6 (Middle Man) : certains patrons de conception sont des intermédiaires parfaitement légitimes, notamment le Médiateur et la Façade.',
  },
  {
    id: 'gl-tf57',
    moduleId: 'g7',
    trapLabel: 'Maintenance · Parts',
    statement: 'La maintenance corrective (correction de bugs) représente à elle seule plus de 50 % du coût total de la maintenance logicielle.',
    isTrue: false,
    explanation: 'FAUX ! Cours 3 (slide 21) : la maintenance corrective représente environ 20 %. C’est la maintenance PERFECTIVE (~50–55 %, améliorations et nouvelles petites fonctions) qui dépasse la moitié !',
  },
  {
    id: 'gl-tf58',
    moduleId: 'g7',
    trapLabel: 'Lois de Lehman · Open Source',
    statement: 'L’étude de 2009 sur les projets Open Source a confirmé les 4 premières lois de Lehman, mais pas les 4 suivantes.',
    isTrue: true,
    explanation: 'VRAI ! Cours 3 (slide 19) : les lois 1 à 4 (changement continu, complexité croissante, autorégulation, stabilité organisationnelle) ont été confirmées en Open Source, contrairement aux lois 5 à 8.',
  },
  {
    id: 'gl-tf59',
    moduleId: 'g7',
    trapLabel: 'Lecture de code',
    statement: 'Un mainteneur passe en moyenne entre 40 % et 60 % de son temps de maintenance à lire et comprendre le code source existant.',
    isTrue: true,
    explanation: 'VRAI ! Cours 3 (slide 23) : 40 % à 60 % du temps de maintenance sert à la compréhension du programme existant.',
  },
  {
    id: 'gl-tf60',
    moduleId: 'g7',
    trapLabel: 'Métriques · Tyranny of Metrics',
    statement: 'Selon Jerry Z. Muller (The Tyranny of Metrics), il faut fixer le nombre de lignes de code (LOC) comme objectif chiffré de performance aux développeurs.',
    isTrue: false,
    explanation: 'FAUX ! Cours 3 (slide 31) : une métrique doit rester un MOYEN / outil de mesure, jamais un objectif ni une fin en soi (sinon elle induit des comportements pervers).',
  },
  {
    id: 'gl-tf61',
    moduleId: 'g7',
    trapLabel: 'Réingénierie',
    statement: 'La réingénierie consiste à combiner une phase de rétro-ingénierie (ex. Eclipse MoDisco) suivie d’une phase d’ingénierie directe.',
    isTrue: true,
    explanation: 'VRAI ! Cours 3 (slides 27–28) : rétro-ingénierie (code existant → modèle abstrait) + ingénierie directe (modèle cible → nouveau système).',
  },
  {
    id: 'gl-tf62',
    moduleId: 'g7',
    trapLabel: 'Idées reçues · Maintenance',
    statement: 'Si un logiciel est parfaitement conçu et développé dès le départ sans aucun bug, il n’aura quasiment plus besoin de maintenance.',
    isTrue: false,
    explanation: 'FAUX ! Cours 3 (slides 40–42, Nicolas Anquetil) : même sans bug, l’environnement, la législation, le matériel et les attentes clients évoluent (maintenance adaptative et perfective = ~75 % !).',
  },
  {
    id: 'gl-tf63',
    moduleId: 'g4',
    trapLabel: 'Copie défensive',
    statement: 'En Java, déclarer tous les champs d’une classe `private final` et supprimer les setters suffit toujours à la rendre immuable, même si elle contient une `List` ou un tableau.',
    isTrue: false,
    explanation: 'FAUX ! Il faut aussi déclarer la classe `final` (non héritable) ET effectuer une copie défensive (ex. `List.copyOf`) sur tout champ qui référence un objet mutable, car `final` ne fige que la référence.',
  },
  {
    id: 'gl-tf64',
    moduleId: 'g4',
    trapLabel: 'Mémoire · Immuables',
    statement: 'Selon le tableau comparatif du TD 3.2, les objets immuables ont tendance à utiliser moins de mémoire que les objets mutables.',
    isTrue: false,
    explanation: 'FAUX ! C’est l’inverse : les objets mutables ont tendance à utiliser moins de mémoire (modification sur place), alors que les objets immuables créent plus d’instances temporaires (compensables par Flyweight).',
  },
  {
    id: 'gl-tf65',
    moduleId: 'g4',
    trapLabel: 'MutableIntWrapper',
    statement: 'Dans `MutableIntWrapper` (TD 3.2.2), la méthode `incrementAndGet()` exécute `return value++;` (renvoie l’ancienne valeur puis incrémente).',
    isTrue: false,
    explanation: 'FAUX ! `incrementAndGet()` incrémente PUIS renvoie (`return ++value;`). C’est `getAndIncrement()` qui renvoie l’ancienne valeur puis incrémente (`return value++;`).',
  },
];

export const GL_MATCH_DECKS: GlMatchDeck[] = [
  {
    id: 'gl-m1',
    title: 'Variabilité → Patron GoF (Slide 26)',
    subtitle: 'Associe chaque point de variabilité aux patrons correspondants.',
    moduleId: 'g3',
    pairs: [
      { id: 'v1', left: 'Algorithmes', right: 'Strategy, Visitor' },
      { id: 'v2', left: 'Actions / Requêtes', right: 'Command' },
      { id: 'v3', left: 'Objet créé', right: 'Factory Method, Abstract Factory, Prototype' },
      { id: 'v4', left: 'Structure créée', right: 'Builder' },
      { id: 'v5', left: 'Comportement d’objet', right: 'Decorator, State' },
      { id: 'v6', left: 'Interfaces d’objet', right: 'Adapter' },
    ],
  },
  {
    id: 'gl-m2',
    title: 'Code Smells → Remèdes de Refactoring',
    subtitle: 'Associe chaque symptôme à l’opération recommandée.',
    moduleId: 'g3',
    pairs: [
      { id: 's1', left: 'Méthode trop longue (commentaires au milieu)', right: 'Extract Method (Méthode Composée)' },
      { id: 's2', left: 'Classe trop grande', right: 'Extract Class / Extract Subclass (composition)' },
      { id: 's3', left: 'Liste de paramètres trop longue', right: 'Créer un objet regroupant les paramètres liés' },
      { id: 's4', left: 'Conditions sur getClass() / instanceof', right: 'Polymorphisme (méthode dans la classe)' },
      { id: 's5', left: 'Conditions répétées sur null / isEmpty()', right: 'Patron Objet nul (Null Object)' },
      { id: 's6', left: 'Généralité spéculative', right: 'Inline Class + supprimer classes abstraites vides' },
    ],
  },
  {
    id: 'gl-m3',
    title: 'UML → Types Java & JCF (Tableaux 26–27)',
    subtitle: 'Correspondance exacte entre modèle de domaine UML et Java.',
    moduleId: 'g4',
    pairs: [
      { id: 'u1', left: 'AnyType [*] {unique, unordered}', right: 'Set<T> (HashSet)', isCode: true },
      { id: 'u2', left: 'AnyType [*] {unique, ordered}', right: 'LinkedHashSet<T> / SortedSet<T>', isCode: true },
      { id: 'u3', left: 'AnyType [*] {nonunique, ordered}', right: 'List<T> (ArrayList)', isCode: true },
      { id: 'u4', left: 'AnyType [*] {nonunique, unordered}', right: 'Collection<T> (Bag / Multiset)', isCode: true },
      { id: 'u5', left: 'UnlimitedNatural (UML)', right: 'int / long >= 0 (ou BigInteger)', isCode: true },
      { id: 'u6', left: 'Visibilités UML : -  +  #  ~', right: 'private, public, protected, package' },
    ],
  },
  {
    id: 'gl-m4',
    title: 'Patrons GoF → Exemples JDK & Cours',
    subtitle: 'Relie chaque patron à son exemple emblématique du cours.',
    moduleId: 'all',
    pairs: [
      { id: 'p1', left: 'Flyweight (Poids-mouche)', right: 'Integer.valueOf / ADN (G,A,T,C) / FabriqueCaractere' },
      { id: 'p2', left: 'Composite', right: 'java.awt.Component & Container / Graphics / Folder' },
      { id: 'p3', left: 'Décorateur', right: 'FilterInputStream / Collections.synchronizedCollection / Starbuzz' },
      { id: 'p4', left: 'Proxy distant', right: 'Java RMI (Remote, Stub, Skeleton, UnicastRemoteObject)' },
      { id: 'p5', left: 'Façade', right: 'Compiler.Compile() cachant Scanner, Parser, CodeGenerator' },
      { id: 'p6', left: 'Commande', right: 'Executor + java.lang.Runnable / Macro + editor::open' },
    ],
  },
  {
    id: 'gl-m5',
    title: 'Coding Techniques : Null, Guards, Logs & Génération',
    subtitle: 'Associe chaque outil/méthode à son comportement exact.',
    moduleId: 'g1',
    pairs: [
      { id: 'c1', left: 'java -ea Main', right: 'Active l’évaluation des assertions Java', isCode: true },
      { id: 'c2', left: 'Optional.of(null)', right: 'Lève immédiatement NullPointerException', isCode: true },
      { id: 'c3', left: 'Optional.ofNullable(null)', right: 'Retourne Optional.empty() sans exception', isCode: true },
      { id: 'c4', left: 'JSpecify (@Nullable / @NotNull)', right: 'Annotations statiques pour NullAway / SpotBugs / IDE' },
      { id: 'c5', left: 'JDK vs Log4j (plus sévère)', right: 'SEVERE (JDK) / FATAL (Log4j)', isCode: true },
      { id: 'c6', left: 'Protobuf & JFlex', right: 'Génération inter-services & analyseur lexical' },
    ],
  },
  {
    id: 'gl-m6',
    title: 'Tests Logiciels, JUnit 5, Truth & Maven',
    subtitle: 'Relie chaque concept ou outil de test à sa définition.',
    moduleId: 'g2',
    pairs: [
      { id: 't1', left: 'TestCase (3 composants)', right: 'Script + Data + Oracle' },
      { id: 't2', left: '@BeforeEach (JUnit 5)', right: 'Exécutée avant CHAQUE méthode @Test' },
      { id: 't3', left: '@ParameterizedTest + @ValueSource', right: 'Exécute 1 test par valeur sans boucle for' },
      { id: 't4', left: 'Truth (assertThat)', right: 'Messages d’échec clairs (expected / but was)' },
      { id: 't5', left: 'Maven Surefire (phase test)', right: '**/Test*.java, **/*Test.java (ignore *Abstract*)' },
      { id: 't6', left: 'Maven Failsafe (integration-test)', right: '**/IT*.java, **/*IT.java, **/*ITCase.java' },
    ],
  },
  {
    id: 'gl-m7',
    title: '6 Familles de Code Smells & Principes OO (Cours 6)',
    subtitle: 'Associe chaque Code Smell avancé à son symptôme ou principe violé.',
    moduleId: 'g3',
    pairs: [
      { id: 'cs1', left: 'Chaînes de messages (OO Gluttons)', right: 'a.getB().getC().getX() — viole la Loi de Déméter' },
      { id: 'cs2', left: 'Généralité spéculative (OO Gluttons)', right: 'Currency←EuropeanCurrency←Euro — contraire à YAGNI' },
      { id: 'cs3', left: 'Shotgun Surgery (Lack of abstraction)', right: '1 règle métier modifiée oblige à éditer plusieurs classes/méthodes' },
      { id: 'cs4', left: 'Feature Envy (OO Timidness)', right: 'Méthode utilisant surtout les getters/données d’une autre classe' },
      { id: 'cs5', left: 'Héritage refusé / Refused Bequest', right: 'Company extends Government — viole le principe de Liskov (LSP)' },
      { id: 'cs6', left: 'Code mort (Comprehensive)', right: 'Variables/méthodes jamais exécutées — fausse la couverture de tests' },
    ],
  },
  {
    id: 'gl-m8',
    title: 'Évolution Logicielle, Lois de Lehman & Maintenance (G7)',
    subtitle: 'Relie chaque concept d’évolution logicielle à sa définition exacte.',
    moduleId: 'g7',
    pairs: [
      { id: 'ev1', left: 'Maintenance Perfective (~50–55 %)', right: 'Part majoritaire : améliorer perfs, ergonomie, fonctions mineures' },
      { id: 'ev2', left: 'Maintenance Adaptative (~20–25 %)', right: 'Adapter à un environnement modifié (TVA, lois, rachat de banque)' },
      { id: 'ev3', left: 'Maintenance Préventive (~5 %)', right: 'Prévenir futurs problèmes (modularité, testabilité, refactoring)' },
      { id: 'ev4', left: '4e loi de Lehman (Stabilité org.)', right: 'Rythme constant malgré l’ajout de développeurs (réunions/formation)' },
      { id: 'ev5', left: 'Réingénierie (ex. Eclipse MoDisco)', right: 'Rétro-ingénierie (→ modèle abstrait) + Ingénierie directe' },
      { id: 'ev6', left: 'Évolution Dynamique vs Statique', right: 'Automatique pendant l’exécution vs manuelle avec interruption' },
    ],
  },
];

export const GL_WORKSHOP_CHALLENGES: GlWorkshopChallenge[] = [
  {
    id: 'gl-w1',
    moduleId: 'g3',
    kindLabel: 'TD 3.5.1 · Méthode Composée',
    title: 'Refactoriser ArrayList.add(Object child) en Méthode Composée (Kerievsky)',
    difficulty: 'facile',
    problemCode: `public void add(Object child) {
    if (!readOnly) {
        int newSize = size + 1;
        if (newSize > elements.length) {
            Object[] newElements = new Object[elements.length + 10];
            System.arraycopy(elements, 0, newElements, 0, size);
            elements = newElements;
        }
        elements[size] = child;
        size++;
    }
}`,
    contextNote:
      'Applique dans l’ordre les 5 refactorings du TD 3.5.1 pour que toutes les opérations de add() soient au même niveau d’abstraction.',
    steps: [
      {
        currentState: 'Étape 1 : Tout le corps de add() est imbriqué dans `if (!readOnly) { ... }`.',
        prompt: 'Comment transformer la vérification de `readOnly` en clause de garde ?',
        badge: 'Garde',
        correctChoice: 'Remplacer `if (!readOnly) { ... }` par `if (readOnly) return;` en début de méthode',
        choices: [
          'Remplacer `if (!readOnly) { ... }` par `if (readOnly) return;` en début de méthode',
          'Supprimer totalement le test `readOnly`',
          'Transformer `readOnly` en paramètre de la méthode `add`',
          'Entourer le code d’une boucle `while (!readOnly)`',
        ],
        explanation:
          'Une clause de garde sort immédiatement en cas de cas particulier, réduisant l’indentation de tout le reste de la méthode.',
      },
      {
        currentState: 'Étape 2 : `if (readOnly) return;` est en place. En bas de méthode : `elements[size] = child; size++;`.',
        prompt: 'Quelle opération applique-t-on à ces deux lignes puis au nombre magique `10` ?',
        badge: 'Extract Method & Constante',
        correctChoice: 'Extract Method vers `addElement(child)` et Extract Constant `GROWTH_INCREMENT = 10`',
        choices: [
          'Extract Method vers `addElement(child)` et Extract Constant `GROWTH_INCREMENT = 10`',
          'Inline Method sur `System.arraycopy` et supprimer `size++`',
          'Passer `elements` en `public static`',
          'Dupliquer `elements[size] = child` dans le bloc `if`',
        ],
        explanation:
          'Extraire `addElement(child)` donne un nom métier clair et `private static final int GROWTH_INCREMENT = 10;` supprime le nombre magique.',
      },
      {
        currentState: 'Étape 3 : Il reste `int newSize = size + 1; if (newSize > elements.length) { ... }`.',
        prompt: 'Que fait-on sur `newSize`, la condition et le bloc de redimensionnement ?',
        badge: 'Inline Variable & Extract Method',
        correctChoice: 'Inline Variable sur `newSize` → extraire `atCapacity()` (`size + 1 > elements.length`) puis extraire `grow()`',
        choices: [
          'Inline Variable sur `newSize` → extraire `atCapacity()` (`size + 1 > elements.length`) puis extraire `grow()`',
          'Déplacer `newSize` en champ d’instance de `ArrayList`',
          'Supprimer la vérification de capacité pour gagner du temps',
          'Remplacer le `if` par un `switch (newSize)`',
        ],
        explanation:
          'En inlinant `newSize`, la condition devient autonome et s’extrait proprement en `atCapacity()`, puis le bloc d’agrandissement devient `grow()`.',
      },
    ],
    finalSummary:
      'Méthode Composée finale : `if (readOnly) return; if (atCapacity()) grow(); addElement(child);` — lisible en 2 secondes, toutes les étapes au même niveau d’abstraction !',
  },
  {
    id: 'gl-w2',
    moduleId: 'g3',
    kindLabel: 'TD 3.5.3 · Factory Methods',
    title: 'Remplacer les constructeurs de Loan par des Méthodes Fabrique (Kerievsky)',
    difficulty: 'moyen',
    problemCode: `// Dans CapitalCalculationTests :
Loan termLoan = new Loan(commitment, riskRating, maturity);
// Dans Loan (5 constructeurs surchargés avec null/0.00 implicites)`,
    contextNote:
      'Suis la démarche exacte du TD 3.5.3 pour introduire `Loan.createTermLoan(...)` sans casser aucun appelant.',
    steps: [
      {
        currentState: 'Point de départ : un test appelle `new Loan(commitment, riskRating, maturity);`.',
        prompt: 'Quelle est la 1re opération de refactoring sur cet appel de constructeur ?',
        badge: 'Étape 1 · Extract Method',
        correctChoice: 'Extraire une méthode statique publique `createTermLoan(commitment, riskRating, maturity)` autour de `new Loan(...)`',
        choices: [
          'Extraire une méthode statique publique `createTermLoan(commitment, riskRating, maturity)` autour de `new Loan(...)`',
          'Passer immédiatement tous les constructeurs de `Loan` en `private`',
          'Supprimer `CapitalCalculationTests`',
          'Créer une classe abstraite `AbstractLoan`',
        ],
        explanation:
          'On extrait d’abord la méthode statique depuis le site d’appel pour conserver les tests verts à chaque micro-étape.',
      },
      {
        currentState: 'La méthode `public static Loan createTermLoan(...)` existe dans la classe de test.',
        prompt: 'Quelles sont les étapes 2 et 3 ?',
        badge: 'Move Method + Inline Constructor',
        correctChoice: 'Move Method de `createTermLoan` vers `Loan`, migrer tous les appelants vers `Loan.createTermLoan(...)`, puis Inline le constructeur intermédiaire',
        choices: [
          'Move Method de `createTermLoan` vers `Loan`, migrer tous les appelants vers `Loan.createTermLoan(...)`, puis Inline le constructeur intermédiaire',
          'Laisser `createTermLoan` dans la classe de test et la rendre privée',
          'Supprimer le constructeur à 6 paramètres qui fait tout le travail',
          'Remplacer `Loan` par une interface',
        ],
        explanation:
          'Une fois `createTermLoan` déplacée dans `Loan` et tous les appelants mis à jour, le constructeur intermédiaire à 3 paramètres n’est plus appelé que par elle → on peut l’inliner vers le constructeur général.',
      },
      {
        currentState: 'Toutes les variantes (`createTermLoan`, `createRevolver`, `createRCTL`, …) sont créées dans `Loan`.',
        prompt: 'Quelle est l’ultime étape du TD 3.5.3 ?',
        badge: 'Encapsulation finale',
        correctChoice: 'Passer le(s) constructeur(s) de `Loan` en `private` pour imposer le passage par les méthodes fabrique nommées',
        choices: [
          'Passer le(s) constructeur(s) de `Loan` en `private` pour imposer le passage par les méthodes fabrique nommées',
          'Passer `createTermLoan` en `private`',
          'Ajouter un constructeur par défaut sans paramètres `public Loan()`',
          'Dupliquer le champ `capitalStrategy` dans chaque méthode fabrique',
        ],
        explanation:
          'Comme seuls les méthodes fabrique de `Loan` appellent le constructeur, le passer `private` garantit que les clients utilisent les noms explicites !',
      },
    ],
    finalSummary:
      'Constructeurs `private` + méthodes fabrique `Loan.createTermLoan(...)`, `Loan.createRevolver(...)`, `Loan.createRCTL(...)` : intention claire et signatures identiques autorisées !',
  },
  {
    id: 'gl-w3',
    moduleId: 'g6',
    kindLabel: 'TD 3.6.1 · Double Dispatch',
    title: 'Addition polymorphe MoneyBag + SingleMoney sans instanceof',
    difficulty: 'examen',
    problemCode: `Money a = new MoneyBag(new SingleMoney(15, "EUR"), new SingleMoney(5, "GBP"));
Money b = new SingleMoney(15, "EUR");
Money res = a.add(b); // Attendu : {30 EUR, 5 GBP}`,
    contextNote:
      'Trace les 2 appels successifs du patron Double Dispatch quand on exécute `a.add(b)` (où `a` est un `MoneyBag` et `b` est un `SingleMoney`).',
    steps: [
      {
        currentState: 'Appel initial : `a.add(b)` où le type statique de `a` et `b` est `Money`, mais dynamiquement `a` = `MoneyBag` et `b` = `SingleMoney`.',
        prompt: 'Quelle méthode Java est exécutée en premier et que doit-elle appeler ?',
        badge: '1er Dispatch (receveur = a)',
        correctChoice: '`MoneyBag.add(Money amount)` s’exécute et appelle `return amount.addMoneyBag(this);`',
        choices: [
          '`MoneyBag.add(Money amount)` s’exécute et appelle `return amount.addMoneyBag(this);`',
          '`SingleMoney.add(Money amount)` s’exécute en premier',
          '`MoneyBag.add(Money amount)` fait `if (amount instanceof SingleMoney)`',
          '`MoneyBag.add(Money amount)` appelle `this.addMoneyBag(amount)`',
        ],
        explanation:
          'Java fait un 1er dispatch dynamique sur `a` (`MoneyBag`). À l’intérieur de `MoneyBag.add`, on connaît le type exact de `this` (`MoneyBag`) et on passe `this` en argument en faisant de `amount` le nouveau receveur !',
      },
      {
        currentState: 'Dans `MoneyBag.add(amount)`, on exécute `amount.addMoneyBag(this)` avec `amount` de type dynamique `SingleMoney` et `this` de type statique `MoneyBag`.',
        prompt: 'Quelle implémentation de `addMoneyBag(MoneyBag)` la JVM invoque-t-elle alors ?',
        badge: '2e Dispatch (receveur = amount)',
        correctChoice: '`SingleMoney.addMoneyBag(MoneyBag bag)` — les DEUX types dynamiques sont désormais connus !',
        choices: [
          '`SingleMoney.addMoneyBag(MoneyBag bag)` — les DEUX types dynamiques sont désormais connus !',
          '`MoneyBag.addMoneyBag(MoneyBag bag)`',
          'Cela provoque une récursion infinie',
          'Java ne compile pas car `Money` ne connaît pas `MoneyBag`',
        ],
        explanation:
          'Le 2e dispatch dynamique sur `amount` (`SingleMoney`) atterrit dans `SingleMoney.addMoneyBag(MoneyBag bag)` : `this` est `SingleMoney(15, EUR)` et `bag` est `MoneyBag({15 EUR, 5 GBP})` !',
      },
      {
        currentState: '`SingleMoney.addMoneyBag(MoneyBag bag)` construit le résultat immuable `{30 EUR, 5 GBP}`.',
        prompt: 'Quelle conséquence architecturale négative le TD 3.6.1 pointe-t-il sur cette solution ?',
        badge: 'Compromis',
        correctChoice: 'L’interface `Money` doit déclarer `addSingleMoney(SingleMoney)` et `addMoneyBag(MoneyBag)` → elle dépend de ses propres implémentations',
        choices: [
          'L’interface `Money` doit déclarer `addSingleMoney(SingleMoney)` et `addMoneyBag(MoneyBag)` → elle dépend de ses propres implémentations',
          'Les objets `SingleMoney` deviennent mutables',
          'Le calcul prend un temps exponentiel',
          'Il est impossible d’additionner deux `MoneyBag` ensemble',
        ],
        explanation:
          'C’est la contrepartie classique du Double Dispatch (et du patron Visitor) : ajouter une 3e implémentation de `Money` oblige à modifier l’interface `Money` et toutes les implémentations existantes.',
      },
    ],
    finalSummary:
      'Double Dispatch = 2 appels polymorphes en inversant receveur et argument (`a.add(b)` → `b.addMoneyBag(a)`). Zéro `instanceof`, mais couplage de l’interface vers ses implémentations !',
  },
  {
    id: 'gl-w4',
    moduleId: 'g4',
    kindLabel: 'TD 3.3.5 · Intégrité Référentielle',
    title: 'Association bidirectionnelle Game ↔ Player : beta.addPlayer(alice)',
    difficulty: 'examen',
    problemCode: `// État initial :
// alpha.players = [alice, bob] ; alice.game = alpha ; bob.game = alpha
// beta.players = []
// Le client appelle :
beta.addPlayer(alice);`,
    contextNote:
      'Ordonne exactement les échanges de messages entre `beta`, `alice`, `alpha` et leurs listes pour maintenir l’intégrité référentielle sans récursion infinie.',
    steps: [
      {
        currentState: '`beta.addPlayer(alice)` est appelée. `alice` a déjà un lien vers `alpha` (`alice.getGame() == alpha`).',
        prompt: 'Avant d’insérer `alice` dans `beta`, que faut-il faire de son ancienne partie `alpha` ?',
        badge: 'Rupture ancien lien',
        correctChoice: 'Vérifier si `alice.getGame() != null` (ici `alpha`) et retirer `alice` de `alpha` via `alpha.basicRemovePlayer(alice)`',
        choices: [
          'Vérifier si `alice.getGame() != null` (ici `alpha`) et retirer `alice` de `alpha` via `alpha.basicRemovePlayer(alice)`',
          'Rien : laisser `alice` simultanément dans `alpha.players` et `beta.players`',
          'Appeler `alpha.addPlayer(beta)`',
          'Supprimer `bob` de `alpha`',
        ],
        explanation:
          'Puisqu’un joueur ne participe qu’à une seule partie (`Game 1 — 2..6 Player`), laisser `alice` dans `alpha.players` violerait l’intégrité référentielle !',
      },
      {
        currentState: '`alice` a été retirée de `listAlpha` (`alpha.players` ne contient plus que `bob`).',
        prompt: 'Quelles deux mises à jour atomiques complètent le nouveau lien bidirectionnel `beta ↔ alice` sans boucle infinie ?',
        badge: 'Création double lien',
        correctChoice: '`alice.basicSetGame(this)` (vers `beta`) ET `this.players.add(alice)` (dans `listBeta`)',
        choices: [
          '`alice.basicSetGame(this)` (vers `beta`) ET `this.players.add(alice)` (dans `listBeta`)',
          'Appeler `alice.setGame(this)` qui rappelle `beta.addPlayer(alice)` indéfiniment',
          'Uniquement `this.players.add(alice)` sans toucher à `alice.game`',
          'Uniquement `alice.basicSetGame(this)` sans modifier `listBeta`',
        ],
        explanation:
          'Utiliser la méthode interne `basicSetGame` évite de reboucler sur `addPlayer`, et les deux sens (`beta → alice` et `alice → beta`) sont désormais cohérents.',
      },
      {
        currentState: 'Même principe pour l’association 1-à-1 `Player [0..1] — [0..1] SecretMission` : `alice ↔ missionA`, et le client appelle `missionB.setPlayer(alice)`.',
        prompt: 'Attention au piège 1-à-1 : quels anciens liens (potentiellement deux !) faut-il vérifier et rompre avant d’associer `missionB ↔ alice` ?',
        badge: '1-à-1 · Double garde',
        correctChoice: '1) Si `missionB` avait déjà un ancien joueur `oldP`, mettre `oldP.basicSetMission(null)` ; 2) Si `alice` avait déjà `missionA`, mettre `missionA.basicSetPlayer(null)`',
        choices: [
          '1) Si `missionB` avait déjà un ancien joueur `oldP`, mettre `oldP.basicSetMission(null)` ; 2) Si `alice` avait déjà `missionA`, mettre `missionA.basicSetPlayer(null)`',
          'Uniquement vérifier si `alice` avait une mission, jamais si `missionB` avait déjà un joueur',
          'Aucun, car les références Java peuvent valoir null',
          'Supprimer définitivement `missionA` avec `System.gc()`',
        ],
        explanation:
          'Dans une association `[0..1] — [0..1]`, les DEUX extrémités sont monovaluées et peuvent déjà être liées ! Il faut tester la nullité et nettoyer des deux côtés avant de créer la nouvelle paire.',
      },
    ],
    finalSummary:
      'Règle d’or bidirectionnelle : toujours vérifier les gardes (`null`, déjà lié), rompre les anciens liens des deux côtés, puis créer le nouveau lien via des helpers `basic*` sans récursion !',
  },
  {
    id: 'gl-w5',
    moduleId: 'g6',
    kindLabel: 'TD 3.6.2 · Patron État',
    title: 'Concevoir la machine à états Connection (Offline / Online)',
    difficulty: 'moyen',
    problemCode: `// Opérations de Connection :
// connect(), disconnect(), setAvailable(), setFreeForChat(), setNotAvailable()
// État initial : Offline
// Super-état Online : sous-états Available (initial), FreeForChat, NotAvailable`,
    contextNote:
      'Construis l’architecture État complète du TD 3.6.2 (interface `ConnectionState`, classe `Connection` et transitions).',
    steps: [
      {
        currentState: 'On modélise `Connection` (Contexte) et `ConnectionState` (interface d’état).',
        prompt: 'Dans quel état s’initialise `Connection` et comment délègue-t-elle ses 5 méthodes ?',
        badge: 'Contexte',
        correctChoice: '`private ConnectionState state = new OfflineState();` et chaque méthode délègue ex. `state.connect(this);`',
        choices: [
          '`private ConnectionState state = new OfflineState();` et chaque méthode délègue ex. `state.connect(this);`',
          '`private String status = "OFFLINE";` avec un `switch(status)` dans chaque méthode',
          '`private ConnectionState state = new AvailableState();` dès le départ',
          '`Connection` hérite directement de `OfflineState` et `OnlineState`',
        ],
        explanation:
          'L’état initial `[*]` pointe sur `Offline`. `Connection` délègue chaque opération à son objet `state` courant (en passant `this` si les états gèrent les transitions).',
      },
      {
        currentState: 'Le client appelle `conn.connect()` alors que `conn` est dans `OfflineState`.',
        prompt: 'Vers quel état concret `OfflineState.connect(Connection ctx)` doit-elle faire transiter `ctx` ?',
        badge: 'Transition initiale',
        correctChoice: 'Vers `AvailableState` (car dans le super-état `Online`, la flèche `[*]` pointe sur `Available`)',
        choices: [
          'Vers `AvailableState` (car dans le super-état `Online`, la flèche `[*]` pointe sur `Available`)',
          'Vers `FreeForChatState`',
          'Vers une instance abstraite de `OnlineState`',
          'Elle reste dans `OfflineState`',
        ],
        explanation:
          'Dans le Listing 78 du TD, à l’intérieur de `state Online { [*] -> Available }`, `Available` est l’état initial lors de l’entrée dans `Online`.',
      },
      {
        currentState: 'Tous les sous-états de `Online` (`Available`, `FreeForChat`, `NotAvailable`) partagent les mêmes transitions `disconnect()`, `setAvailable()`, `setFreeForChat()`, `setNotAvailable()`.',
        prompt: 'Comment factoriser ces transitions communes sans dupliquer le code dans les 3 sous-états ?',
        badge: 'Hiérarchie d’états',
        correctChoice: 'Créer une classe abstraite `OnlineState implements ConnectionState` qui factorise les 4 transitions communes, dont héritent `Available`, `FreeForChat` et `NotAvailable`',
        choices: [
          'Créer une classe abstraite `OnlineState implements ConnectionState` qui factorise les 4 transitions communes, dont héritent `Available`, `FreeForChat` et `NotAvailable`',
          'Copier-coller les 5 méthodes dans chaque classe d’état',
          'Supprimer `ConnectionState` et remettre des `if` dans `Connection`',
          'Utiliser un `NullIterator` pour changer d’état',
        ],
        explanation:
          'Une classe abstraite `OnlineState` reflète exactement le super-état UML `Online` et élimine toute duplication entre les 3 sous-états !',
      },
    ],
    finalSummary:
      'Architecture propre : `Connection` ◆→ `ConnectionState` ← (`OfflineState`, `abstract OnlineState` ← `Available`, `FreeForChat`, `NotAvailable`). Zéro `if/switch`, états partageables !',
  },
  {
    id: 'gl-w6',
    moduleId: 'g5',
    kindLabel: 'Choix d’Architecture GoF',
    title: 'Choisir le bon patron de conception face à 4 besoins réels',
    difficulty: 'moyen',
    contextNote:
      'Pour chaque problème d’architecture rencontré sur un vrai projet Java, identifie le patron GoF le plus adapté (et évite les faux amis !).',
    steps: [
      {
        currentState: 'Besoin 1 : Une page web contient 500 images haute définition ; on veut afficher la mise en page instantanément et ne charger les pixels d’une image que lorsqu’elle entre à l’écran.',
        prompt: 'Quel patron choisis-tu ?',
        badge: 'Chargement paresseux',
        correctChoice: 'Proxy virtuel (`ImageProxy` de même interface que `Image`, qui diffère le chargement jusqu’à `draw()`)',
        choices: [
          'Proxy virtuel (`ImageProxy` de même interface que `Image`, qui diffère le chargement jusqu’à `draw()`)',
          'Façade (pour cacher la classe `Image`)',
          'Template Method (pour définir le squelette de chargement)',
          'Abstract Factory (pour créer des familles d’images)',
        ],
        explanation:
          'Différer la création coûteuse d’un objet tout en gardant la même interface = cas d’école du Proxy virtuel (slide 2 Proxy).',
      },
      {
        currentState: 'Besoin 2 : Un moteur de rendu affiche 2 millions de brins d’herbe ou de caractères : la géométrie/glyphe est identique, seules les coordonnées `(x, y)` changent.',
        prompt: 'Quel patron évite l’explosion mémoire ?',
        badge: 'Optimisation mémoire',
        correctChoice: 'Flyweight (Poids-mouche) : partager quelques instances intrinsèques via une fabrique et externaliser `(x, y)`',
        choices: [
          'Flyweight (Poids-mouche) : partager quelques instances intrinsèques via une fabrique et externaliser `(x, y)`',
          'Décorateur : empiler un décorateur de position autour de chaque caractère',
          'Commande : encapsuler chaque caractère dans un `Runnable`',
          'Itérateur externe : parcourir la mémoire en profondeur',
        ],
        explanation:
          'Partager un grand nombre de petits objets en externalisant l’état extrinsèque = patron Flyweight (ex. ADN, `FabriqueCaractere`, `Integer.valueOf`).',
      },
      {
        currentState: 'Besoin 3 : Un café vend 4 boissons de base et 6 suppléments combinables librement (double moka + chantilly + soja…), sans créer 4 × 2⁶ sous-classes.',
        prompt: 'Quel patron remplace l’explosion d’héritage ?',
        badge: 'Composition dynamique',
        correctChoice: 'Décorateur (`CondimentDecorator` enveloppant dynamiquement un `Beverage`)',
        choices: [
          'Décorateur (`CondimentDecorator` enveloppant dynamiquement un `Beverage`)',
          'Singleton (pour n’avoir qu’un seul café)',
          'Proxy de protection (pour restreindre l’accès aux suppléments)',
          'Façade (pour exposer un seul bouton commander)',
        ],
        explanation:
          'C’est l’exemple Starbuzz Coffee (slides 8–10 Décorateur) : chaque condiment décorateur enveloppe un `Beverage` et additionne son prix et sa description.',
      },
      {
        currentState: 'Besoin 4 : Une bibliothèque de compilation expose 18 classes internes (`Scanner`, `Parser`, `ProgramNodeBuilder`, `CodeGenerator`, …), mais 95 % des clients veulent juste appeler `compile(src)`.',
        prompt: 'Quel patron réduit le couplage des clients ?',
        badge: 'Point d’entrée simplifié',
        correctChoice: 'Façade (`Compiler.compile()` offrant une interface unique simplifiée devant le sous-système)',
        choices: [
          'Façade (`Compiler.compile()` offrant une interface unique simplifiée devant le sous-système)',
          'Itérateur (pour parcourir les 18 classes)',
          'État (pour modéliser la compilation)',
          'Flyweight (pour partager le compilateur)',
        ],
        explanation:
          'C’est l’exemple `Compiler` des slides 3–5 Façade : interface unique simplifiée qui réduit le couplage sans bloquer les utilisateurs avancés.',
      },
    ],
    finalSummary:
      'Réflexe examen : Différer/contrôler accès = Proxy · Économiser RAM via partage = Flyweight · Empiler comportements = Décorateur · Simplifier sous-système = Façade !',
  },
  {
    id: 'gl-w7',
    moduleId: 'g2',
    kindLabel: 'Audit Tests & Coding',
    title: 'Auditer et corriger un test JUnit 5 & une méthode Java défaillante',
    difficulty: 'moyen',
    problemCode: `@Test
void testAllIntervals() {
    Interval<Integer> itv = new Interval<>(0, 10);
    for (int i = -1; i <= 11; i++) {
        if (i >= 0 && i <= 10) assertTrue(itv.includes(i));
        else assertFalse(itv.includes(i));
    }
}`,
    contextNote:
      'Repère toutes les violations des bonnes pratiques de test (Cours 8) et de robustesse (Cours 2.1) dans cet extrait.',
    steps: [
      {
        currentState: 'Le test `testAllIntervals()` contient une boucle `for`, un `if/else` et mélange deux comportements (dedans et dehors).',
        prompt: 'Quelle règle fondamentale des scripts de test est violée ici ?',
        badge: 'Diagnostic Test',
        correctChoice: 'Flux d’exécution non unique (`for` + `if`) et violation de la responsabilité unique (2 scénarios mélangés dans 1 seul test)',
        choices: [
          'Flux d’exécution non unique (`for` + `if`) et violation de la responsabilité unique (2 scénarios mélangés dans 1 seul test)',
          'La classe `Interval` ne doit jamais utiliser de génériques `<Integer>`',
          'Il manque un `try / catch (Exception e) {}` autour de la boucle',
          'Il faudrait utiliser `System.out.println` à la place de `assertTrue`',
        ],
        explanation:
          'Cours 8 : 1 test = 1 scénario (comportement) + flux d’exécution unique (aucun `for`/`if`). Ici on doit scinder en deux `@ParameterizedTest` avec `@ValueSource` !',
      },
      {
        currentState: 'On remplace ce test par deux tests paramétrés JUnit 5 avec `@BeforeEach` pour créer `interval_0_10`.',
        prompt: 'Quelle écriture JUnit 5 respecte parfaitement le cours (slide 41) ?',
        badge: 'JUnit 5 Paramétré',
        correctChoice: 'Un `@ParameterizedTest @ValueSource(ints = {0, 5, 10})` testant `assertTrue(includes)` et un second `@ValueSource(ints = {Integer.MIN_VALUE, -1, 11, Integer.MAX_VALUE})` testant `assertFalse(includes)`',
        choices: [
          'Un `@ParameterizedTest @ValueSource(ints = {0, 5, 10})` testant `assertTrue(includes)` et un second `@ValueSource(ints = {Integer.MIN_VALUE, -1, 11, Integer.MAX_VALUE})` testant `assertFalse(includes)`',
          'Un seul `@Test` qui appelle 13 fois `assert` sans `@DisplayName`',
          'Renommer la classe en `AbstractIntervalTest` pour que Surefire la lance en priorité',
          'Mettre `interval_0_10` en variable `static` partagée et modifiée entre les tests',
        ],
        explanation:
          'Les deux `@ParameterizedTest` testent séparément l’inclusion (dont les bornes) et l’exclusion (dont `MIN_VALUE`/`MAX_VALUE`), sans aucune boucle dans le code de test !',
      },
      {
        currentState: 'Bonus Coding Techniques : dans `Interval.includes(T i)`, si un appelant public passe `i == null`, `i.compareTo(begin)` plante sans message clair.',
        prompt: 'Quel garde défensif propre (méthode publique) ajouter en première ligne de `includes(T i)` ?',
        badge: 'Defensive Guard',
        correctChoice: '`Objects.requireNonNull(i, "Value to check must not be null");` (plutôt qu’un `assert` désactivable)',
        choices: [
          '`Objects.requireNonNull(i, "Value to check must not be null");` (plutôt qu’un `assert` désactivable)',
          '`assert i != null;` uniquement (qui sera ignoré sans `-ea`)',
          '`Optional.of(i);` dans un `catch (Exception e) { return true; }`',
          '`LOG.finest("null!"); return false;`',
        ],
        explanation:
          'Dans une méthode PUBLIQUE, une entrée invalide attendue se protège par un Guard (`Objects.requireNonNull` / `Guards.checkNotNull`), jamais par un `assert` désactivable.',
      },
    ],
    finalSummary:
      'Audit complet : 2 `@ParameterizedTest` à flux unique + `@BeforeEach` pour l’isolation + Guard défensif `Objects.requireNonNull` sur l’API publique !',
  },
  {
    id: 'gl-w8',
    moduleId: 'g3',
    kindLabel: 'Cours 6 · Audit Code Smells',
    title: 'Diagnostiquer 4 Code Smells avancés (Déméter, Shotgun, Feature Envy, LSP)',
    difficulty: 'moyen',
    problemCode: `// Extrait A : int x = window.getBoundingbox().getOrigin().getX();
// Extrait B : if (balance <= 100) ... copié dans debit(), transfer(), sendWarning()
// Extrait C : EnterpriseGroup.toString() appelle en boucle ((Enterprise) p).getCompanyName()
// Extrait D : class Company extends Government { /* n'utilise que 2 méthodes sur 15 */ }`,
    contextNote:
      'Pour chacun des 4 extraits du Cours 6, identifie précisément le Code Smell, sa famille et le principe orienté objet en jeu.',
    steps: [
      {
        currentState: 'Extrait A : `window.getBoundingbox().getOrigin().getX();`',
        prompt: 'Quel Code Smell (famille OO Gluttons) et quel principe sont violés par cet appel en cascade ?',
        badge: 'Extrait A · Chaîne',
        correctChoice: 'Chaîne de messages — viole la Loi de Déméter (« Ne parlez qu’à vos amis immédiats »)',
        choices: [
          'Chaîne de messages — viole la Loi de Déméter (« Ne parlez qu’à vos amis immédiats »)',
          'Généralité spéculative — contraire au principe YAGNI',
          'Code mort — fausse la couverture de tests',
          'Obsession des types primitifs — absence d’unités',
        ],
        explanation:
          'Le client traverse `Window` → `BoundingBox` → `Origin` → `x` : toute modification interne casse le client (violation de la Loi de Déméter).',
      },
      {
        currentState: 'Extrait B : le seuil `balance <= 100` est recopié dans `debit()`, `transfer()` et `sendWarningMessage()`.',
        prompt: 'Comment s’appelle ce Code Smell de la famille « Lack of abstraction » et quel risque majeur provoque-t-il ?',
        badge: 'Extrait B · Dispersion',
        correctChoice: 'Shotgun Surgery (Modifications dispersées) — risque d’oublis partiels et de conflits de fusion à chaque changement de règle',
        choices: [
          'Shotgun Surgery (Modifications dispersées) — risque d’oublis partiels et de conflits de fusion à chaque changement de règle',
          'Intermédiaire (Middle Man) — délégation inutile',
          'Attributs temporaires — champs null hors cas particulier',
          'Noms incohérents — vocabulaire non unifié',
        ],
        explanation:
          'Cours 6 : la Shotgun Surgery éparpille une règle unique sur plusieurs méthodes/classes ; il faut centraliser la règle dans une méthode/abstraction unique.',
      },
      {
        currentState: 'Extrait C : `EnterpriseGroup.toString()` passe son temps à fouiller les getters de `Enterprise`.',
        prompt: 'Quel Code Smell de la famille « OO Timidness » est présent ici ?',
        badge: 'Extrait C · Cohésion',
        correctChoice: 'Feature Envy (Envie de fonctionnalités) — la logique devrait être déplacée vers `Enterprise`',
        choices: [
          'Feature Envy (Envie de fonctionnalités) — la logique devrait être déplacée vers `Enterprise`',
          'Classe omnipotente (God Class)',
          'Groupes de données (Data Clumps)',
          'Type inclus dans le nom',
        ],
        explanation:
          'Une méthode qui utilise davantage les membres d’une autre classe que les siens souffre de Feature Envy : on applique `Move Method` vers la classe enviée.',
      },
      {
        currentState: 'Extrait D : `class Company extends Government` n’utilise qu’une petite fraction des méthodes de `Government`.',
        prompt: 'Quel Code Smell (OO Timidness) et quel principe SOLID sont violés ici ?',
        badge: 'Extrait D · Héritage',
        correctChoice: 'Héritage refusé (Refused Bequest) — viole le principe de substitution de Liskov (LSP)',
        choices: [
          'Héritage refusé (Refused Bequest) — viole le principe de substitution de Liskov (LSP)',
          'Hiérarchies d’héritage parallèles — viole YAGNI',
          'Méthodes utilitaires — absence de `this`',
          'Commentaires mensongers — citation de Ron Jeffries',
        ],
        explanation:
          'Une `Company` ne peut pas se substituer à un `Government` (violation de LSP) : il faut remplacer cet héritage abusif par la composition/délégation.',
      },
    ],
    finalSummary:
      'Réflexe Cours 6 : `a.b().c().d()` = Chaîne de messages (Déméter) · 1 règle éparpillée = Shotgun Surgery · fouiller une autre classe = Feature Envy · mauvais héritage partiel = Refused Bequest (LSP) !',
  },
  {
    id: 'gl-w9',
    moduleId: 'g7',
    kindLabel: 'Cours 3 · Évolution & ISO 14764',
    title: 'Piloter l’évolution d’un système Legacy (Lehman, Maintenances & ISO 14764)',
    difficulty: 'examen',
    contextNote:
      'Tu reprends un progiciel bancaire legacy de type E. Prends les bonnes décisions d’analyse à chaque étape selon le Cours 3.',
    steps: [
      {
        currentState: 'Situation 1 : Deux demandes arrivent — (A) adapter le calcul de TVA à une nouvelle loi fiscale ; (B) améliorer le temps de réponse et l’ergonomie du tableau de bord à la demande des clients.',
        prompt: 'Comment classes-tu (A) et (B) parmi les 4 types de maintenance (et lequel pèse ~50–55 % du budget global) ?',
        badge: '4 Types de Maintenance',
        correctChoice: '(A) = Maintenance Adaptative (~20–25 %) et (B) = Maintenance Perfective (~50–55 %, part majoritaire)',
        choices: [
          '(A) = Maintenance Adaptative (~20–25 %) et (B) = Maintenance Perfective (~50–55 %, part majoritaire)',
          '(A) = Maintenance Corrective (~20 %) et (B) = Maintenance Préventive (~5 %)',
          '(A) = Maintenance Préventive (~5 %) et (B) = Maintenance Adaptative (~20–25 %)',
          '(A) = Retrait du service et (B) = Maintenance Corrective (~50–55 %)',
        ],
        explanation:
          'Nouvelle loi/taxe = changement d’environnement → Adaptative (~20–25 %). Performances/ergonomie/fonctions mineures = Perfective (~50–55 %, la plus grosse part !).',
      },
      {
        currentState: 'Situation 2 : La direction veut doubler les effectifs pour livrer 2× plus vite et supprimer tout travail de refactoring sur ce système de type E.',
        prompt: 'Quelles deux lois de Lehman avertissent que cette stratégie va échouer ?',
        badge: 'Lois de Lehman',
        correctChoice: '2e loi (Complexité croissante sans ressources de simplification) et 4e loi (Stabilité organisationnelle : le rythme reste constant malgré l’ajout de devs)',
        choices: [
          '2e loi (Complexité croissante sans ressources de simplification) et 4e loi (Stabilité organisationnelle : le rythme reste constant malgré l’ajout de devs)',
          '3e loi (Autorégulation) et Loi de Déméter',
          'Principe YAGNI et Principe de Liskov',
          'Aucune : les lois de Lehman ne concernent jamais les systèmes de type E',
        ],
        explanation:
          'Sur un système de type E, couper le refactoring fait exploser la complexité (loi 2), et ajouter massivement des devs n’accélère pas proportionnellement la vélocité à cause de la communication/formation (loi 4).',
      },
      {
        currentState: 'Situation 3 : On décide de moderniser un vieux module legacy sans documentation à jour en extrayant d’abord son modèle métier avec Eclipse MoDisco puis en reconstruisant la nouvelle version.',
        prompt: 'Quel nom porte cette démarche globale et quelles deux phases combine-t-elle ?',
        badge: 'Réingénierie',
        correctChoice: 'Réingénierie = Rétro-ingénierie (système existant → modèle abstrait) + Ingénierie directe (modèle cible → nouveau système)',
        choices: [
          'Réingénierie = Rétro-ingénierie (système existant → modèle abstrait) + Ingénierie directe (modèle cible → nouveau système)',
          'Évolution dynamique = recompilation à chaud sans modèle',
          'Code City = visualisation 3D suivie de suppression de tests',
          'Double Dispatch = 2 appels polymorphes sur le legacy',
        ],
        explanation:
          'Cours 3 (slides 27–28) : la réingénierie remonte d’abord au modèle abstrait (rétro-ingénierie, ex. MoDisco) avant de redescendre vers l’implémentation modernisée (ingénierie directe).',
      },
      {
        currentState: 'Situation 4 : Un bug critique est signalé en production. On applique le processus normé ISO/IEC 14764:2006.',
        prompt: 'Que doit-on faire à l’activité 2 (Analyse) puis à l’activité 3 (Mise en œuvre) avant la Revue QA (activité 4) ?',
        badge: 'ISO/IEC 14764:2006',
        correctChoice: 'Activité 2 : reproduire le bug (ex. test automatisé TDD), classer, estimer et obtenir l’autorisation ; Activité 3 : corriger ET exécuter les tests de non-régression',
        choices: [
          'Activité 2 : reproduire le bug (ex. test automatisé TDD), classer, estimer et obtenir l’autorisation ; Activité 3 : corriger ET exécuter les tests de non-régression',
          'Activité 2 : migrer directement en production ; Activité 3 : archiver et retirer le logiciel',
          'Activité 2 : fixer un objectif de LOC aux développeurs ; Activité 3 : désactiver les tests existants',
          'Activité 2 : réécrire tout le logiciel ; Activité 3 : supprimer l’ancien système sans sauvegarde',
        ],
        explanation:
          'ISO/IEC 14764:2006 : reproduire (TDD), estimer et autoriser (étape 2), puis implémenter avec tests de non-régression (étape 3), puis revue/acceptation QA (étape 4), avant la migration (étape 5) et le retrait (étape 6).',
      },
    ],
    finalSummary:
      'Maîtrise Cours 3 complète : Perfective (~50–55 %) > Adaptative (~20–25 %) > Corrective (~20 %) > Préventive (~5 %) · 8 Lois de Lehman · Réingénierie (MoDisco) · 6 activités ISO/IEC 14764 !',
  },
];
