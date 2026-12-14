import { GlQuizQuestion } from '../../types';

export const GL_QUIZ_QUESTIONS: GlQuizQuestion[] = [
  /* ===================== G1 : CODING TECHNIQUES ===================== */
  {
    id: 'gl-q01',
    moduleId: 'g1',
    difficulty: 'facile',
    question: 'Par défaut, lorsqu’on exécute `java Main` sans option JVM particulière, que fait une instruction `assert x != 0;` ?',
    options: [
      'Elle est ignorée car les assertions sont désactivées par défaut dans la JVM',
      'Elle lève toujours une AssertionError si x vaut 0',
      'Elle lève une IllegalArgumentException',
      'Elle empêche la compilation du programme',
    ],
    correctIndex: 0,
    explanation:
      'En Java, les assertions sont désactivées par défaut (`-da`). Il faut lancer la JVM avec `-ea` (ou `-enableassertions`) pour qu’elles soient évaluées.',
  },
  {
    id: 'gl-q02',
    moduleId: 'g1',
    difficulty: 'moyen',
    question: 'Quelle affirmation distingue correctement les Assertions des Guards (Defensive Programming) ?',
    options: [
      'Les Assertions vérifient des situations qui ne devraient jamais arriver (plutôt méthodes privées) et lèvent une AssertionError non capturée par catch (Exception)',
      'Les Assertions doivent toujours être utilisées dans les API publiques à la place des exceptions',
      'Les Guards sont désactivés en production avec -da pour gagner en performance',
      'Le compilateur Java oblige à déclarer AssertionError dans la clause throws',
    ],
    correctIndex: 0,
    explanation:
      'Assertions = invariants / situations impossibles (plutôt méthodes privées, `AssertionError` hérite de `Error`, pas de `Exception`). Guards = erreurs d’entrées attendues (plutôt méthodes publiques).',
  },
  {
    id: 'gl-q03',
    moduleId: 'g1',
    difficulty: 'facile',
    question: 'Que se passe-t-il si l’on appelle `isEnd1(null)` puis `isEnd2(null)` ?',
    code: `boolean isEnd1(String str) { return str.equals("end"); }
boolean isEnd2(String str) { return "end".equals(str); }`,
    options: [
      'isEnd1 lève une NullPointerException et isEnd2 renvoie false',
      'Les deux renvoient false sans exception',
      'Les deux lèvent une NullPointerException',
      'isEnd1 renvoie false et isEnd2 lève une NullPointerException',
    ],
    correctIndex: 0,
    explanation:
      'Appeler `.equals` sur une constante non nulle (`"end".equals(str)`) ou utiliser `Objects.equals(str, "end")` évite la NPE quand `str` vaut `null`.',
  },
  {
    id: 'gl-q04',
    moduleId: 'g1',
    difficulty: 'moyen',
    question: 'Quel appel Java retourne un `Optional` vide SANS lever d’exception lorsque `t` vaut `null` ?',
    options: [
      'Optional.ofNullable(t)',
      'Optional.of(t)',
      'Optional.requireNonNull(t)',
      'Optional.nullable(t)',
    ],
    correctIndex: 0,
    explanation:
      '`Optional.of(null)` lève immédiatement une `NullPointerException` ! Seul `Optional.ofNullable(t)` renvoie `Optional.empty()` quand `t == null`.',
  },
  {
    id: 'gl-q05',
    moduleId: 'g1',
    difficulty: 'facile',
    question: 'À quoi sert JSpecify en Java ?',
    options: [
      'Définir des annotations standardisées (@Nullable, @NotNull) pour indiquer si un type peut valoir null et aider les outils d’analyse statique',
      'Générer automatiquement des tests unitaires JUnit 5 à partir de UML',
      'Remplacer java.util.logging par un système de logs distribués',
      'Compiler du code Java vers TypeScript et C#',
    ],
    correctIndex: 0,
    explanation:
      'JSpecify définit `@Nullable` et `@NotNull` utilisés par les développeurs et les outils d’analyse statique (IntelliJ, Eclipse, Checker Framework, NullAway, SpotBugs, EISOP).',
  },
  {
    id: 'gl-q06',
    moduleId: 'g1',
    difficulty: 'moyen',
    question: 'Dans la classe suivante, quels messages seront effectivement enregistrés ?',
    code: `LOG.setLevel(Level.INFO);
LOG.severe("Important Log");
LOG.warning("Less important Log");
LOG.info("Not important Log");
LOG.finest("Really not important");`,
    options: [
      'severe, warning et info (finest est ignoré)',
      'Uniquement info',
      'Uniquement info et finest',
      'Tous les 4 messages',
    ],
    correctIndex: 0,
    explanation:
      'Hiérarchie JDK : SEVERE > WARNING > INFO > CONFIG > FINE > FINER > FINEST. Avec un seuil à INFO, seuls les niveaux ≥ INFO (SEVERE, WARNING, INFO) sont enregistrés.',
  },
  {
    id: 'gl-q07',
    moduleId: 'g1',
    difficulty: 'moyen',
    question: 'Quel est l’ordre exact des niveaux de log Log4j du plus grave au plus détaillé ?',
    options: [
      'FATAL > ERROR > WARN > INFO > DEBUG > TRACE',
      'SEVERE > WARNING > INFO > CONFIG > FINE > FINEST',
      'ERROR > FATAL > WARN > DEBUG > INFO > TRACE',
      'CRITICAL > ALERT > WARN > INFO > TRACE > DEBUG',
    ],
    correctIndex: 0,
    explanation:
      'Log4j utilise FATAL, ERROR, WARN, INFO, DEBUG, TRACE. La seconde proposition correspond aux niveaux du JDK (`java.util.logging`).',
  },
  {
    id: 'gl-q08',
    moduleId: 'g1',
    difficulty: 'facile',
    question: 'Quel outil est cité en cours comme exemple de génération automatique de code pour la communication inter-services chez Google ?',
    options: [
      'Protobuf',
      'JFlex',
      'Truth',
      'Surefire',
    ],
    correctIndex: 0,
    explanation:
      'Protobuf (Protocol Buffers) génère le code de communication entre services. JFlex génère des analyseurs lexicaux ; Truth est une bibliothèque d’assertions ; Surefire est un plugin Maven.',
  },
  {
    id: 'gl-q09',
    moduleId: 'g1',
    difficulty: 'moyen',
    question: 'Quelle méthode d’Apache Commons Lang 3 (`Validate`) vérifie qu’un entier `pourcentage` est compris entre 0 et 100 inclus ?',
    options: [
      'Validate.inclusiveBetween(0, 100, pourcentage)',
      'Validate.notBlank(0, 100, pourcentage)',
      'Validate.matchesPattern(0, 100, pourcentage)',
      'Validate.checkRange(0, 100, pourcentage)',
    ],
    correctIndex: 0,
    explanation:
      'Le cours cite `Validate.notBlank`, `Validate.notEmpty`, `Validate.inclusiveBetween(0, 100, pourcentage)` et `Validate.matchesPattern(code, "[A-Z]{3}-[0-9]{4}")`.',
  },
  {
    id: 'gl-q10',
    moduleId: 'g1',
    difficulty: 'examen',
    question: 'Dans l’exemple C# du cours (`int? num = null;`), que fait `num.Value` par rapport à `num.GetValueOrDefault()` ?',
    options: [
      'num.Value lève une InvalidOperationException, tandis que num.GetValueOrDefault() renvoie 0 (valeur par défaut)',
      'Les deux renvoient 0',
      'num.Value renvoie null, et num.GetValueOrDefault() lève une NullReferenceException',
      'Le code ne compile pas car int? ne peut pas recevoir null',
    ],
    correctIndex: 0,
    explanation:
      'En C#, accéder à `.Value` sur un nullable vide lève `System.InvalidOperationException`, alors que `GetValueOrDefault()` renvoie la valeur par défaut du type (`0` pour `int`).',
  },

  /* ===================== G2 : TESTS LOGICIELS ===================== */
  {
    id: 'gl-q11',
    moduleId: 'g2',
    difficulty: 'facile',
    question: 'Quels sont les trois composants d’un Cas de Test (`TestCase`) dynamique ?',
    options: [
      'Un Script, des Données (Data) et un Oracle',
      'Un Mock, un Stub et un Skeleton',
      'Un Compilateur, un Analyseur statique et un Logger',
      'Une précondition, une classe abstraite et un plugin Maven',
    ],
    correctIndex: 0,
    explanation:
      'Le diagramme UML du cours montre `TestCase` composé de 1 `Script`, 1 `Data` et 1 `Oracle`, et `TestSuite` agrégeant `*` `TestCase`.',
  },
  {
    id: 'gl-q12',
    moduleId: 'g2',
    difficulty: 'facile',
    question: 'Quelle règle fondamentale guide le choix de « Que faut-il tester ? » ?',
    options: [
      'Tester les comportements (1 test = 1 scénario), pas les méthodes 1-à-1',
      'Écrire strictement une méthode de test par méthode publique de la classe',
      'Regrouper tous les scénarios d’une méthode dans un seul gros test avec des if',
      'Écrire le maximum de tests possibles pour la même fonctionnalité',
    ],
    correctIndex: 0,
    explanation:
      'Responsabilité unique : on teste les comportements (une méthode `add()` peut nécessiter plusieurs tests ; un comportement peut combiner plusieurs méthodes). Et « Moins, c’est mieux » pour la maintenabilité.',
  },
  {
    id: 'gl-q13',
    moduleId: 'g2',
    difficulty: 'moyen',
    question: 'Parmi ces pratiques dans un script de test unitaire, laquelle est formellement DÉCONSEILLÉE par le cours ?',
    options: [
      'Utiliser une boucle for ou un if/switch à l’intérieur d’une méthode de test',
      'Séparer le test en trois blocs Given / When / Then',
      'Nommer les variables actual et expected',
      'Ne mettre au plus qu’une assertion avec un message métier informatif',
    ],
    correctIndex: 0,
    explanation:
      'Un test doit avoir un flux d’exécution UNIQUE : jamais de `if`, `switch`, `for`, `while` ou `do`. Pour tester plusieurs cas, on écrit plusieurs tests ou un `@ParameterizedTest`.',
  },
  {
    id: 'gl-q14',
    moduleId: 'g2',
    difficulty: 'moyen',
    question: 'Que garantit la propriété d’Isolation d’un cas de test ?',
    options: [
      'Le test ne dépend d’aucun autre test ni de l’ordre d’exécution de la suite',
      'Le test ne peut jamais accéder à plus d’un attribut privé',
      'Le test s’exécute dans une machine virtuelle dédiée',
      'Le test réussit ou échoue partiellement selon les assertions',
    ],
    correctIndex: 0,
    explanation:
      'Les 3 garanties : Isolation (indépendant des autres tests et de l’ordre), Reproductibilité (même résultat à chaque exécution) et Atomicité (réussite ou échec complet).',
  },
  {
    id: 'gl-q15',
    moduleId: 'g2',
    difficulty: 'facile',
    question: 'Dans les tests d’intégration, comment fonctionne l’approche Ascendante (Bottom-Up) ?',
    options: [
      'On construit l’arbre de dépendances, on part des feuilles et on remonte vers la racine',
      'On part de la racine et on descend vers les feuilles',
      'On teste toutes les unités simultanément sans ordre particulier',
      'On exécute uniquement l’analyse statique avant la compilation',
    ],
    correctIndex: 0,
    explanation:
      'Big Bang = tout en même temps ; Ascendante (Bottom-Up) = des feuilles vers la racine ; Descendante (Top-Down) = de la racine vers les feuilles.',
  },
  {
    id: 'gl-q16',
    moduleId: 'g2',
    difficulty: 'moyen',
    question: 'Dans `IntervalTest` (JUnit 5) contenant une méthode `@BeforeEach void setup()` et 3 méthodes `@Test`, combien de fois `setup()` est-elle exécutée ?',
    options: [
      '3 fois (une fois avant chaque méthode @Test)',
      '1 seule fois avant le premier test de la classe',
      '0 fois sauf si on l’appelle manuellement',
      '6 fois (avant et après chaque test)',
    ],
    correctIndex: 0,
    explanation:
      'JUnit 5 exécute le cycle `@BeforeEach` → `@Test` → `@AfterEach` pour chaque méthode de test individuellement, donc 3 fois pour 3 tests.',
  },
  {
    id: 'gl-q17',
    moduleId: 'g2',
    difficulty: 'moyen',
    question: 'Quel fichier sera exécuté par Maven Failsafe (phase `integration-test`) et NON par Maven Surefire (phase `test`) ?',
    options: [
      'src/test/java/fr/unantes/sce/DatabaseIT.java',
      'src/test/java/fr/unantes/sce/IntervalTest.java',
      'src/test/java/fr/unantes/sce/TestArrayList.java',
      'src/test/java/fr/unantes/sce/AbstractRepoTest.java',
    ],
    correctIndex: 0,
    explanation:
      'Failsafe exécute `**/IT*.java`, `**/*IT.java` et `**/*ITCase.java`. Surefire exécute `**/Test*.java` et `**/*Test.java`, tout en ignorant `*Abstract*.java`.',
  },
  {
    id: 'gl-q18',
    moduleId: 'g2',
    difficulty: 'facile',
    question: 'Quel est le principal intérêt de la bibliothèque Truth (`assertThat("one").isEqualTo("two")`) ?',
    options: [
      'Simplifier l’écriture d’assertions complexes et fournir des messages d’échec très descriptifs (expected / but was)',
      'Remplacer Maven dans le cycle de construction Java',
      'Exécuter automatiquement les méthodes @BeforeEach',
      'Détecter les NullPointerException à la compilation',
    ],
    correctIndex: 0,
    explanation:
      'Truth (équipe Guava / Google) offre une API fluide (`containsExactlyElementsIn`, `inOrder`, `isIn(Range.closed(1,10))`) et des diagnostics d’échec lisibles.',
  },
  {
    id: 'gl-q19',
    moduleId: 'g2',
    difficulty: 'examen',
    question: 'Comment doit-on gérer les exceptions dans un script de test selon le cours ?',
    options: [
      'Ne capturer que le type d’exception attendu (ou l’indiquer par attribut), faire échouer si elle n’est pas levée, et laisser les autres exceptions se propager',
      'Toujours entourer le corps du test d’un try { ... } catch (Exception e) {} pour éviter que la suite ne plante',
      'Ne jamais tester les cas qui lèvent des exceptions',
      'Transformer toutes les exceptions en `System.out.println`',
    ],
    correctIndex: 0,
    explanation:
      'Attraper une exception inattendue masque un vrai bug ! On ne vérifie que l’exception explicitement attendue et on laisse toute autre exception faire échouer le test.',
  },
  {
    id: 'gl-q20',
    moduleId: 'g2',
    difficulty: 'moyen',
    question: 'Pourquoi ajouter `assert this.contains(e)` directement dans `ArrayList.add(E e)` peut-il remplacer certains tests ?',
    options: [
      'Ce comportement est alors vérifié automatiquement par tous les tests (unitaires, d’intégration, système) qui appellent add()',
      'Cela rend le code plus rapide en production',
      'Cela permet de supprimer totalement JUnit du projet',
      'Cela garantit mathématiquement l’absence totale de bugs dans ArrayList',
    ],
    correctIndex: 0,
    explanation:
      'Une postcondition vérifiée par `assert` dans la méthode elle-même est testée à chaque appel de `add()` durant toutes les suites de tests (avec `-ea`).',
  },

  /* ===================== G3 : REFACTORINGS ===================== */
  {
    id: 'gl-q21',
    moduleId: 'g3',
    difficulty: 'facile',
    question: 'Quelles sont les trois étapes du cycle de développement logiciel évolutif (Fred Brooks) ?',
    options: [
      'Prototype → Expand (hot spots) → Consolidate',
      'Validate → Compile → Deploy',
      'Given → When → Then',
      'Analyse → Codage → Livraison unique définitive',
    ],
    correctIndex: 0,
    explanation:
      'Le logiciel croît par itérations : Prototype (besoins & conception initiale), Expand (ajout de fonctionnalités, repérage des hot spots), Consolidate (corrections & nouvelles abstractions).',
  },
  {
    id: 'gl-q22',
    moduleId: 'g3',
    difficulty: 'moyen',
    question: 'Quelle affirmation sur le refactoring est EXACTE ?',
    options: [
      'Comme une opération de refactoring préserve le comportement visible, elle préserve aussi les bugs existants et peut être composée avec d’autres refactorings',
      'Le refactoring consiste à corriger des bugs et ajouter de nouvelles fonctionnalités en même temps',
      'Le refactoring n’a pas besoin de tests automatisés tant que le code compile',
      'Le résultat d’un refactoring est toujours directement visible par l’utilisateur final à l’exécution',
    ],
    correctIndex: 0,
    explanation:
      'Le refactoring améliore la structure interne sans changer le comportement observable (donc conserve aussi les bugs !), est composable, et exige des tests verts avant et après.',
  },
  {
    id: 'gl-q23',
    moduleId: 'g3',
    difficulty: 'moyen',
    question: 'Dans le cours, la classe `Matrix extends Array` est refactorisée en `Matrix` composée d’un `MatrixRep` (`Sparse`, `Identity`, `Array`). Quel bénéfice principal obtient-on ?',
    options: [
      'Remplacer un héritage rigide par une composition polymorphe permettant de changer la représentation interne d’une matrice',
      'Éliminer complètement le besoin d’encapsulation',
      'Fusionner des hiérarchies d’héritage parallèles',
      'Appliquer le patron Façade pour cacher la JVM',
    ],
    correctIndex: 0,
    explanation:
      'En extrayant la représentation dans `MatrixRep` (Bridge/Strategy), une `Matrix` peut changer de représentation (`Sparse`, `Identity`, `Array`) sans hériter d’une implémentation figée.',
  },
  {
    id: 'gl-q24',
    moduleId: 'g3',
    difficulty: 'facile',
    question: 'D’après le tableau Variabilité → Patron du cours, quels patrons permettent de faire varier l’algorithme ou les actions ?',
    options: [
      'Algorithmes : Strategy / Visitor ; Actions : Command',
      'Algorithmes : Facade ; Actions : Singleton',
      'Algorithmes : Adapter ; Actions : Flyweight',
      'Algorithmes : Builder ; Actions : Bridge',
    ],
    correctIndex: 0,
    explanation:
      'Slide 26 Refactorings : Algorithmes → Strategy, Visitor ; Actions → Command ; Implémentation → Bridge ; Réaction → Observer ; Interactions → Mediator ; Objet créé → Factory Method, Abstract Factory, Prototype ; Structure créée → Builder ; Parcours → Iterator ; Interfaces → Adapter ; Comportement → Decorator, State.',
  },
  {
    id: 'gl-q25',
    moduleId: 'g3',
    difficulty: 'moyen',
    question: 'Dans le cours, on veut que `Client.writeAsciiOn(OutputStream)` puisse aussi produire du HTML, XML ou JSON. Quelle séquence de refactorings introduit le patron Strategy ?',
    options: [
      'Créer AsciiStrategy, ajouter un attribut writeStrategy dans Client, déplacer writeAsciiOn() vers AsciiStrategy puis la renommer writeOn()',
      'Dupliquer la classe Client en HtmlClient, XmlClient et JsonClient sans interface commune',
      'Ajouter un gros switch(format) directement dans Client.writeAsciiOn()',
      'Transformer Client en Singleton et mettre writeAsciiOn en static',
    ],
    correctIndex: 0,
    explanation:
      'C’est l’exemple exact des slides 27–29 : `Client` délègue `writeOn(OutputStream o)` à `writeStrategy.writeOn(this, o)` (interface `WriteStrategy` implémentée par `AsciiStrategy`, `HTMLStrategy`, `XMLStrategy`).',
  },
  {
    id: 'gl-q26',
    moduleId: 'g3',
    difficulty: 'facile',
    question: 'Un code contient de multiples `if (obj.getClass() == ...)` ou `if (x == null)`. Quels remèdes le cours recommande-t-il ?',
    options: [
      'Polymorphisme (déplacer la méthode dans la classe testée) pour le test de type, et patron Objet nul (Null Object) pour les tests sur null',
      'Ajouter encore plus de paramètres aux méthodes',
      'Tout fusionner dans une seule méthode plus longue',
      'Passer toutes les variables en public static',
    ],
    correctIndex: 0,
    explanation:
      'Slide 34 « Conditions imbriquées » : test de type (`isKindOf`, `getClass()`) → placer la méthode dans la classe ; test de nullité (`null`, `isEmpty()`) → envisager le patron Null Object.',
  },
  {
    id: 'gl-q27',
    moduleId: 'g3',
    difficulty: 'moyen',
    question: 'Que désigne le Code Smell « Hiérarchies d’héritage parallèles » et quel est son remède ?',
    options: [
      'Ajouter une sous-classe dans une hiérarchie oblige à en ajouter une dans une autre ; on déplace méthodes et attributs pour fusionner les hiérarchies',
      'Deux classes portent le même nom dans deux packages différents ; on les renomme',
      'Une classe abstraite ne possède aucune méthode ; on la supprime',
      'Une méthode a plus de 6 paramètres ; on crée un objet paramètre',
    ],
    correctIndex: 0,
    explanation:
      'Slide 35 : quand chaque nouvelle sous-classe dans une hiérarchie impose une sous-classe jumelle ailleurs, on applique Move Method / Move Field pour fusionner les hiérarchies.',
  },
  {
    id: 'gl-q28',
    moduleId: 'g3',
    difficulty: 'examen',
    question: 'Dans le TD 3.4.1 (hiérarchie `A ← {E, B, F}`, `B ← {C, D}`), quelle précondition est INDISPENSABLE pour `pushDown(B, f)` (descendre un champ `f` de `B` vers ses filles `C` et `D`) ?',
    options: [
      'f n’est utilisé par aucune méthode restant dans B (ni via une référence de type statique B), et ni C ni D ne déclarent déjà un champ du même nom',
      'La super-classe A doit déclarer un champ identique',
      'Les classes sœurs E et F doivent implémenter Serializable',
      'Le champ f doit obligatoirement être déclaré static final',
    ],
    correctIndex: 0,
    explanation:
      'Si `B` (ou un client manipulant une référence de type `B`) accède encore à `f`, descendre `f` dans `C` et `D` casserait la compilation ! Et il ne doit pas y avoir de collision de nom dans `C` ou `D`.',
  },
  {
    id: 'gl-q29',
    moduleId: 'g3',
    difficulty: 'moyen',
    question: 'Dans le TD 3.5.1 (Méthode Composée sur `ArrayList.add`), dans quel ordre obtient-on le corps final propre de `add(Object child)` ?',
    options: [
      'if (readOnly) return; if (atCapacity()) grow(); addElement(child);',
      'grow(); if (!readOnly) addElement(child);',
      'addElement(child); if (atCapacity()) return;',
      'if (elements.length > 10) grow(); elements[size++] = child;',
    ],
    correctIndex: 0,
    explanation:
      'Clause de garde `if (readOnly) return;` en tête, puis vérification de capacité `atCapacity()` → `grow()` (avec constante `GROWTH_INCREMENT = 10`), puis `addElement(child)` : toutes les opérations sont au même niveau d’abstraction !',
  },
  {
    id: 'gl-q30',
    moduleId: 'g3',
    difficulty: 'examen',
    question: 'Dans le TD 3.5.3 (« Remplacer les constructeurs par des méthodes fabrique » sur `Loan`), quelle est la DERNIÈRE étape une fois tous les appelants migrés ?',
    options: [
      'Rendre les constructeurs de Loan privés (private)',
      'Supprimer tous les constructeurs de la classe Loan',
      'Rendre les méthodes fabrique non statiques',
      'Rendre tous les champs de Loan public',
    ],
    correctIndex: 0,
    explanation:
      'Une fois que seuls les méthodes fabrique statiques (`createTermLoan`, `createRevolver`, `createRCTL`, …) invoquent les constructeurs, on les passe `private` pour empêcher toute instanciation directe ambiguë.',
  },

  /* ===================== G4 : CRÉATION, FLYWEIGHT & DOMAINE ===================== */
  {
    id: 'gl-q31',
    moduleId: 'g4',
    difficulty: 'facile',
    question: 'Qui est à l’origine du concept de « Pattern Language » (1977) repris ensuite en génie logiciel ?',
    options: [
      'Christopher Alexander (architecte et théoricien)',
      'Erich Gamma (auteur de JUnit)',
      'Fred Brooks (auteur du Mythe du mois-homme)',
      'Joshua Kerievsky (auteur de Refactoring to Patterns)',
    ],
    correctIndex: 0,
    explanation:
      'Christopher Alexander a publié *Notes on the Synthesis of Form* (1964), *The Oregon Experiment* (1975), *A Pattern Language* (1977) et *The Timeless Way of Building* (1979).',
  },
  {
    id: 'gl-q32',
    moduleId: 'g4',
    difficulty: 'moyen',
    question: 'Dans le cours d’introduction aux patrons, quels deux patrons illustrent l’architecture de JUnit ?',
    options: [
      'Un cas de test est une Commande et une suite de tests est un Composite',
      'Un cas de test est un Singleton et une suite de tests est une Façade',
      'Un cas de test est un Flyweight et une suite de tests est un Proxy',
      'Un cas de test est une Abstract Factory et une suite de tests est un Décorateur',
    ],
    correctIndex: 0,
    explanation:
      'Slide 3 « Parler comme un expert » : « Dans JUnit, un cas de test est une Commande et une suite de tests est un Composite. »',
  },
  {
    id: 'gl-q33',
    moduleId: 'g4',
    difficulty: 'facile',
    question: 'Dans l’exemple Factory Method du cours (`Editor`, `JSONEditor`, `XMLEditor`), quel rôle joue `createSupportFormat()` ?',
    options: [
      'La méthode de fabrication redéfinie par chaque éditeur concret pour instancier le bon format sans coupler Editor aux classes concrètes',
      'Une façade cachant tout le système de fichiers',
      'Un itérateur interne parcourant les caractères du texte',
      'Un proxy distant communiquant par RMI',
    ],
    correctIndex: 0,
    explanation:
      '`Editor` (Creator) déclare `createSupportFormat()` (factoryMethod) que `JSONEditor` et `XMLEditor` (ConcreteCreators) implémentent pour retourner le produit concret correspondant.',
  },
  {
    id: 'gl-q34',
    moduleId: 'g4',
    difficulty: 'moyen',
    question: 'Quel est le principal inconvénient structurel du patron Abstract Factory (`WidgetFactory`) ?',
    options: [
      'Ajouter un nouveau type de produit (ex. Menu) oblige à modifier AbstractFactory et toutes ses fabriques concrètes',
      'Il est impossible de basculer d’une famille (Motif) à une autre (Presentation Manager)',
      'Les produits d’une même famille risquent d’être mélangés par le client',
      'Le client doit connaître et importer toutes les classes concrètes PMWindow et MotifWindow',
    ],
    correctIndex: 0,
    explanation:
      'Abstract Factory rend très simple le changement de famille et garantit la cohérence d’une famille, mais étendre l’interface pour créer un nouveau type de produit impacte toute la hiérarchie de fabriques.',
  },
  {
    id: 'gl-q35',
    moduleId: 'g4',
    difficulty: 'facile',
    question: 'Dans le patron Flyweight appliqué à l’ADN ou au texte (`Caractere`), quelle donnée est EXTRINSÈQUE (stockée en dehors de l’objet partagé) ?',
    options: [
      'La position (et la police d’affichage) dans la séquence / le texte',
      'La nature de la base azotée (G, A, T, C) ou le char valeur',
      'L’instance unique de la fabrique Singleton',
      'Le constructeur privé de la fabrique',
    ],
    correctIndex: 0,
    explanation:
      'L’état intrinsèque (`char valeur`, type de base G/A/T/C) est partagé dans le poids-mouche ; l’état extrinsèque (position, police) varie à chaque occurrence et est passé en paramètre à `afficher(g, position)`.',
  },
  {
    id: 'gl-q36',
    moduleId: 'g4',
    difficulty: 'moyen',
    question: 'Que fait `Integer.valueOf(int i)` dans le JDK (exemple Flyweight du cours) ?',
    options: [
      'Si i est dans [IntegerCache.low, IntegerCache.high], elle renvoie l’instance déjà en cache ; sinon elle crée un new Integer(i)',
      'Elle crée systématiquement une nouvelle instance Integer à chaque appel',
      'Elle lève une exception si i dépasse 127',
      'Elle modifie la valeur interne d’un objet Integer existant',
    ],
    correctIndex: 0,
    explanation:
      'C’est l’implémentation exacte du patron Flyweight (reprise dans le TD 3.2.4 pour `ImmutableInt.valueOf(int)` sur le cache 0..255).',
  },
  {
    id: 'gl-q37',
    moduleId: 'g4',
    difficulty: 'moyen',
    question: 'Pourquoi ne doit-on PAS utiliser un objet mutable comme clé dans une `HashMap` / `Map` Java ?',
    options: [
      'Modifier l’objet après insertion peut changer son hashCode/equals et rendre l’entrée introuvable dans la Map',
      'Le compilateur Java interdit les clés mutables dans Map<K, V>',
      'Les objets mutables consomment toujours plus de mémoire que les objets immuables',
      'Les objets mutables ne peuvent pas implémenter la méthode toString()',
    ],
    correctIndex: 0,
    explanation:
      'Tableau 3.2.1 du TD : un objet mutable peut changer d’état après avoir été inséré comme clé, produisant un comportement imprévisible (l’objet n’est plus dans le bon bucket).',
  },
  {
    id: 'gl-q38',
    moduleId: 'g4',
    difficulty: 'facile',
    question: 'Dans le Tableau 27 (UML → Java JCF), quel type Java correspond le mieux à un attribut UML `AnyType [*] {unique, unordered}` ?',
    options: [
      'Set<AnyType> (ex. HashSet<AnyType>)',
      'List<AnyType> (ex. ArrayList<AnyType>)',
      'LinkedList<AnyType>',
      'Queue<AnyType>',
    ],
    correctIndex: 0,
    explanation:
      'Unique + non ordonné = ensemble mathématique → `Set<T>` (`HashSet<T>`). Unique + ordonné → `LinkedHashSet<T>` / `SortedSet<T>`. Non unique + ordonné → `List<T>`.',
  },
  {
    id: 'gl-q39',
    moduleId: 'g4',
    difficulty: 'examen',
    question: 'Dans le TD 3.3.5, `alice` participe à la partie `alpha`. Le client appelle `beta.addPlayer(alice)`. Que DOIT faire l’implémentation pour préserver l’intégrité référentielle ?',
    options: [
      'Retirer alice de la liste de alpha, mettre à jour la référence game d’alice vers beta, et ajouter alice à la liste de beta (sans boucle infinie)',
      'Uniquement ajouter alice à la liste de beta en laissant alice pointer vers alpha',
      'Créer une copie clonée d’alice pour la mettre dans beta',
      'Supprimer complètement l’objet alpha de la mémoire',
    ],
    correctIndex: 0,
    explanation:
      'Un joueur ne joue qu’à une seule partie à la fois (`[0..1]` ou `[1]`) : changer `alice` vers `beta` impose de rompre `alpha ↔ alice` et de créer `beta ↔ alice` des deux côtés via des helpers internes (`basicRemove`/`basicSetGame`).',
  },
  {
    id: 'gl-q40',
    moduleId: 'g4',
    difficulty: 'moyen',
    question: 'Dans le diagramme UML du TD 3.3.2 (`Factory` en Singleton), que signifient les symboles de visibilité `-`, `+`, `#` et `~` ?',
    options: [
      '- privé, + public, # protégé (protected), ~ paquet (package-private)',
      '- protégé, + privé, # statique, ~ abstrait',
      '- public, + privé, # final, ~ paquet',
      '- supprimé, + ajouté, # modifié, ~ déprécié',
    ],
    correctIndex: 0,
    explanation:
      'Encadré page 172 du TD : `-` = privé (`private`), `+` = public (`public`), `~` = paquet (visibilité par défaut Java), `#` = protégé (`protected`).',
  },

  /* ===================== G5 : PATRONS STRUCTURAUX ===================== */
  {
    id: 'gl-q41',
    moduleId: 'g5',
    difficulty: 'facile',
    question: 'Dans le patron Composite (`Graphics` : `Line`, `Rectangle`, `Text`, `Picture`), comment est implémentée `Picture.draw()` ?',
    options: [
      'Elle parcourt tous ses enfants g dans graphics et appelle g.draw() récursivement',
      'Elle vérifie instanceof Line / instanceof Picture avant chaque dessin',
      'Elle délègue à une Façade globale sans connaître ses enfants',
      'Elle ne fait rien car seules les feuilles implémentent draw()',
    ],
    correctIndex: 0,
    explanation:
      'Le Composite (`Picture`) délègue l’opération uniformément à chacun de ses enfants (`for (Graphics g : graphics) g.draw()`), qu’ils soient des feuilles ou d’autres `Picture`.',
  },
  {
    id: 'gl-q42',
    moduleId: 'g5',
    difficulty: 'moyen',
    question: 'Dans Composite, que risque-t-on si l’on définit `add(Component)` et `remove(Component)` directement dans la classe de base `Component` ?',
    options: [
      'Un risque d’erreur à l’exécution si add/remove est appelée sur une feuille (Leaf) qui n’est pas un Composite',
      'Les clients ne pourront plus traiter uniformément Leaf et Composite',
      'Le programme ne pourra plus être compilé en Java',
      'Il deviendra impossible d’ajouter un cache de taille dans Composite',
    ],
    correctIndex: 0,
    explanation:
      'C’est le compromis classique (slide 7) : dans `Component` = transparence mais risque d’appel invalide sur `Leaf` ; dans `Composite` = sûreté mais nécessité de tester le type au préalable.',
  },
  {
    id: 'gl-q43',
    moduleId: 'g5',
    difficulty: 'facile',
    question: 'Dans le paquetage `java.io`, quelle classe joue le rôle du Décorateur de base (`Decorator`) pour les flux d’entrée ?',
    options: [
      'FilterInputStream',
      'FileInputStream',
      'ByteArrayInputStream',
      'PipedInputStream',
    ],
    correctIndex: 0,
    explanation:
      '`InputStream` = Component ; `FileInputStream`, `PipedInputStream`, `ByteArrayInputStream` = ConcreteComponents ; `FilterInputStream` = Decorator (délègue à `protected volatile InputStream in`), spécialisé par `BufferedInputStream`, `DataInputStream`, `PushbackInputStream`.',
  },
  {
    id: 'gl-q44',
    moduleId: 'g5',
    difficulty: 'moyen',
    question: 'Lequel de ces problèmes est une conséquence connue du patron Décorateur ?',
    options: [
      'Le décorateur et le composant décoré n’ont pas la même identité objet (les comparaisons == ou certaines vérifications peuvent échouer) et on obtient de nombreux petits objets',
      'On ne peut appliquer qu’un seul décorateur à la fois sur un objet',
      'Il force à créer des classes lourdes au sommet de la hiérarchie',
      'Il impose d’utiliser l’héritage multiple',
    ],
    correctIndex: 0,
    explanation:
      'Slide 5 Décorateur : « Les composants et les décorateurs ne sont pas identiques : les comparaisons peuvent ne pas fonctionner comme prévu » + « Peut provoquer une prolifération de petits objets ».',
  },
  {
    id: 'gl-q45',
    moduleId: 'g5',
    difficulty: 'moyen',
    question: 'Dans le JCF, comment crée-t-on un décorateur rendant une `Collection` thread-safe ?',
    options: [
      'Collections.synchronizedCollection(tags)',
      'new ArrayList<>(tags).synchronize()',
      'Collection.decorateSync(tags)',
      'SynchronizedFactory.INSTANCE.wrap(tags)',
    ],
    correctIndex: 0,
    explanation:
      'La méthode fabrique `Collections.synchronizedCollection(c)` instancie le décorateur `SynchronizedCollection<E>` qui entoure chaque appel par `synchronized (mutex) { return c....; }`.',
  },
  {
    id: 'gl-q46',
    moduleId: 'g5',
    difficulty: 'facile',
    question: 'La Façade (`Compiler`) interdit-elle par elle-même aux clients d’utiliser directement `Scanner` ou `Parser` ?',
    options: [
      'Non : la Façade seule ne peut pas empêcher les clients d’accéder directement aux classes du sous-système',
      'Oui : elle rend automatiquement toutes les classes du sous-système privées à la compilation',
      'Oui : elle chiffre les appels vers le sous-système',
      'Non : car la Façade doit obligatoirement hériter de toutes les classes du sous-système',
    ],
    correctIndex: 0,
    explanation:
      'Slide 5 Façade : la Façade réduit le couplage pour les cas courants, mais « la Façade seule ne peut pas empêcher les clients d’accéder directement aux classes d’implémentation du sous-système ».',
  },
  {
    id: 'gl-q47',
    moduleId: 'g5',
    difficulty: 'facile',
    question: 'Quel type de Proxy correspond à `ImageProxy` qui ne charge la vraie `Image` depuis le disque qu’au premier appel à `draw()` ?',
    options: [
      'Proxy virtuel',
      'Proxy distant',
      'Proxy de protection',
      'Façade abstraite',
    ],
    correctIndex: 0,
    explanation:
      'Un Proxy virtuel crée à la demande un objet coûteux (chargement paresseux). `ImageProxy` peut même répondre à `getExtent()` depuis son champ `extent` sans charger l’image.',
  },
  {
    id: 'gl-q48',
    moduleId: 'g5',
    difficulty: 'moyen',
    question: 'Dans Java RMI (Proxy distant), à quoi parle directement le `RemoteObject_Stub` côté client ?',
    options: [
      'Au RemoteObject_Skeleton côté serveur, qui délègue ensuite au RemoteObject réel',
      'Directement à l’adresse mémoire locale de RemoteObject dans la même JVM',
      'Au compilateur javac via JFlex',
      'Uniquement au ramasse-miettes (GC) de la JVM',
    ],
    correctIndex: 0,
    explanation:
      'Slide 5 Proxy (Java RMI) : Client → `IRemoteObject` (`RemoteObject_Stub` côté client) → réseau → `RemoteObject_Skeleton` (côté serveur) → `RemoteObject` (qui étend `UnicastRemoteObject`).',
  },
  {
    id: 'gl-q49',
    moduleId: 'g5',
    difficulty: 'examen',
    question: 'Dans le TD 3.3.4, `Player` possède `private final List<String> nicknames = new SizeLimitedList<>(new ArrayList<>(), 3);`. Quel patron implémente `SizeLimitedList` ?',
    options: [
      'Décorateur (elle implémente List<E>, encapsule une List<E> sous-jacente et ajoute le contrôle de taille maximale avant de déléguer)',
      'Composite (car elle contient des sous-listes récursives)',
      'Singleton (car elle limite le nombre d’instances à 3)',
      'Template Method (car elle hérite d’AbstractList)',
    ],
    correctIndex: 0,
    explanation:
      '`SizeLimitedList<E>` implémente la même interface `List<E>` que l’objet décoré (`new ArrayList<>()`) et ajoute dynamiquement la contrainte de capacité maximale (3 surnoms max) sur `add`/`addAll`.',
  },
  {
    id: 'gl-q50',
    moduleId: 'g5',
    difficulty: 'moyen',
    question: 'Pourquoi le cours recommande-t-il que la classe `Component` du patron Décorateur reste légère (peu de propriétés) ?',
    options: [
      'Parce que chaque Décorateur hérite de Component : des champs lourds dans Component seraient dupliqués inutilement dans chaque couche de décorateur',
      'Parce que Java interdit les champs dans les classes abstraites',
      'Parce qu’un Décorateur ne peut jamais appeler super()',
      'Parce qu’un Component doit toujours être un Flyweight sans aucun état',
    ],
    correctIndex: 0,
    explanation:
      'Slide 6 Décorateur : « puisque les décorateurs spécialisent le composant, celui-ci doit contenir le moins de propriétés possible » (idéalement une interface pure, comme `Collection` ou `List`).',
  },

  /* ===================== G6 : PATRONS COMPORTEMENTAUX ===================== */
  {
    id: 'gl-q51',
    moduleId: 'g6',
    difficulty: 'facile',
    question: 'Dans le patron État (ex. `TCP/IP`), à quelle condition plusieurs contextes peuvent-ils partager la MÊME instance d’une classe d’état (`Open`, `Close`, `Idle`) ?',
    options: [
      'Si les sous-classes d’état ne contiennent pas de propriétés (d’état propre par contexte)',
      'Uniquement si le contexte est déclaré final',
      'Uniquement si le contexte gère les transitions avec un switch',
      'Jamais, chaque contexte doit toujours recréer ses états à chaque appel',
    ],
    correctIndex: 0,
    explanation:
      'Slide 19 Patrons de conception : « Les instances des sous-classes d’état peuvent être partagées entre plusieurs contextes si elles ne contiennent pas de propriétés » (combinaison State + Flyweight/Singleton).',
  },
  {
    id: 'gl-q52',
    moduleId: 'g6',
    difficulty: 'moyen',
    question: 'Dans `Application.openDocument(String name)` (Template Method), quel rôle joue `doCreateDocument()` ?',
    options: [
      'Une méthode crochet (hook) — et aussi une Factory Method — redéfinie par MyApplication pour créer le bon Document',
      'La méthode patron finale que les sous-classes ne doivent pas redéfinir',
      'Une Façade masquant la classe Document',
      'Un itérateur interne sur docs',
    ],
    correctIndex: 0,
    explanation:
      '`openDocument()` est la Template Method (squelette fixe) ; `canOpenDocument()`, `doCreateDocument()`, `aboutToOpenDocument()` et `doRead()` sont des crochets (préfixe `do-` issu de MacApp).',
  },
  {
    id: 'gl-q53',
    moduleId: 'g6',
    difficulty: 'facile',
    question: 'Dans le patron Commande appliqué à `java.lang.Runnable`, quels sont l’Invoker et la Command ?',
    options: [
      'Executor est l’Invoker, Runnable est la Command (avec run()), et Thread / TimerTask sont des ConcreteCommands',
      'Runnable est l’Invoker et Executor est le Receiver',
      'Thread est la Façade et Executor est le Flyweight',
      'TimerTask est l’Invoker et Runnable est un Itérateur',
    ],
    correctIndex: 0,
    explanation:
      'Slide 5 Commande : `Executor.execute(Runnable)` joue le rôle d’`Invoker`, `Runnable` est la `Command`, `Thread` et `TimerTask` sont des commandes concrètes.',
  },
  {
    id: 'gl-q54',
    moduleId: 'g6',
    difficulty: 'moyen',
    question: 'Quelle écriture Java 8+ est équivalente à la classe anonyme `new Command() { public void execute() { editor.open(); } }` ?',
    options: [
      'editor::open (ou () -> editor.open())',
      'Editor::new',
      'open -> editor()',
      'Command.wrap(editor.open())',
    ],
    correctIndex: 0,
    explanation:
      'Slide 9 Commande : `macro.addCommand(() -> editor.open());` ou par référence de méthode `macro.addCommand(editor::open);`, puis `cmds.forEach(Command::execute);` dans `Macro.run()`.',
  },
  {
    id: 'gl-q55',
    moduleId: 'g6',
    difficulty: 'moyen',
    question: 'Quel est l’avantage d’un itérateur EXTERNE par rapport à un itérateur INTERNE ?',
    options: [
      'Le client contrôle l’avancement pas à pas, ce qui rend très simple de parcourir et comparer deux collections en parallèle',
      'Il est beaucoup plus simple à implémenter sur des structures arborescentes récursives (Composite)',
      'Il ne nécessite jamais de boucle dans le code client',
      'Il empêche toute modification de la collection par le garbage collector',
    ],
    correctIndex: 0,
    explanation:
      'Slide 9 Itérateur : les itérateurs externes sont plus souples (comparer deux collections simultanément). Les internes sont plus faciles à utiliser et plus simples pour les Composites récursifs.',
  },
  {
    id: 'gl-q56',
    moduleId: 'g6',
    difficulty: 'moyen',
    question: 'Comment une collection Java détecte-t-elle qu’elle a été modifiée pendant qu’un itérateur la parcourt ?',
    options: [
      'Elle incrémente un compteur modCount à chaque ajout/suppression ; l’itérateur le copie à sa création et compare les deux valeurs avant chaque pas',
      'Elle fait une copie complète (deep copy) de toute la collection à la création de chaque itérateur',
      'Elle verrouille définitivement la collection en lecture seule',
      'Elle utilise un NullIterator dès la première modification',
    ],
    correctIndex: 0,
    explanation:
      'Slide 11 Itérateur : mécanisme fail-fast basé sur `modCount` (`coll:Collection` a `modCount = 100`, copié dans `it1` et `it2`). En cas d’écart, une `ConcurrentModificationException` est levée.',
  },
  {
    id: 'gl-q57',
    moduleId: 'g6',
    difficulty: 'facile',
    question: 'Que renvoie toujours l’opération `isDone()` d’un `NullIterator` ?',
    options: [
      'true (le parcours est déjà terminé ; utile pour les feuilles d’un Composite)',
      'false (il boucle indéfiniment)',
      'null',
      'Une UnsupportedOperationException',
    ],
    correctIndex: 0,
    explanation:
      'Slide 14 Itérateur : « Un NullIterator a toujours terminé son parcours : l’opération IsDone() renvoie toujours true », évitant les cas limites sur les feuilles d’un arbre Composite.',
  },
  {
    id: 'gl-q58',
    moduleId: 'g6',
    difficulty: 'examen',
    question: 'Dans le TD 3.6.1, on a `class Shape extends Graphic`, `Graphic gb = new Shape();` et deux méthodes surchargées `display(Graphic)` et `display(Shape)`. Que fait `d.display(gb)` ?',
    options: [
      'Elle appelle display(Graphic) car Java choisit la surcharge selon le type STATIQUE de l’argument (Graphic)',
      'Elle appelle display(Shape) car Java effectue un double dispatch natif',
      'Elle ne compile pas car gb est ambigu',
      'Elle appelle les deux méthodes successivement',
    ],
    correctIndex: 0,
    explanation:
      'Java résout la liaison dynamique sur le RECEVEUR (`d`), mais résout la surcharge des ARGUMENTS à la compilation selon leur type STATIQUE (`Graphic`).',
  },
  {
    id: 'gl-q59',
    moduleId: 'g6',
    difficulty: 'examen',
    question: 'Dans le TD 3.6.1 (`Money`, `SingleMoney`, `MoneyBag`), quelle est la principale limite (mauvaise pratique) du patron Double Dispatch ?',
    options: [
      'L’interface Money doit déclarer des méthodes spécifiques à chaque implémentation (addSingleMoney, addMoneyBag), donc elle dépend de ses implémentations',
      'Il oblige à utiliser instanceof dans chaque méthode add()',
      'Il interdit aux classes SingleMoney et MoneyBag d’être immuables',
      'Il ne fonctionne pas si on additionne deux SingleMoney de même devise',
    ],
    correctIndex: 0,
    explanation:
      'Page 184 du TD : « l’interface Money doit spécifier les méthodes addSingleMoney(SingleMoney) et addMoneyBag(MoneyBag). En d’autres termes, l’interface dépend de ses implémentations, ce qui est une mauvaise pratique. »',
  },
  {
    id: 'gl-q60',
    moduleId: 'g6',
    difficulty: 'moyen',
    question: 'Dans le TD 3.6.3 (itérateurs internes), quelle signature Java correspond à `collect`, qui transforme chaque élément `T` en `R` et renvoie une nouvelle collection ?',
    options: [
      '<R> Collection<R> collect(Function<T, R> transformer)',
      'boolean collect(Predicate<T> predicate)',
      'void collect(Consumer<T> action)',
      'Collection<T> collect(Predicate<T> predicate)',
    ],
    correctIndex: 0,
    explanation:
      '`select` utilise `Predicate<T>` → `Collection<T>` ; `forAll` utilise `Predicate<T>` → `boolean` ; `forEach` utilise `Consumer<T>` → `void` ; `collect` utilise `Function<T, R>` → `Collection<R>`.',
  },

  /* ===================== SINGLETON COMPLET (G4) ===================== */
  {
    id: 'gl-q61',
    moduleId: 'g4',
    difficulty: 'facile',
    question: 'Pourquoi une variable globale ne résout-elle pas complètement le problème adressé par le patron Singleton (Cours 4.1) ?',
    options: [
      'Elle rend bien l’objet accessible partout mais n’empêche pas les clients de créer plusieurs instances de la classe',
      'Une variable globale ne peut jamais être lue depuis plusieurs classes',
      'Java interdit totalement les champs statiques publics',
      'Une variable globale crée toujours une dépendance circulaire de compilation',
    ],
    correctIndex: 0,
    explanation:
      'Slide 2 Singleton : une variable globale rend l’objet accessible mais ne contrôle pas l’instanciation (le constructeur reste accessible). Le Singleton garantit une instance unique via constructeur privé et méthode statique `instance()`.',
  },
  {
    id: 'gl-q62',
    moduleId: 'g4',
    difficulty: 'moyen',
    question: 'Lequel de ces défauts fait partie des 4 inconvénients du Singleton listés dans le Cours 4.1 ?',
    options: [
      'Il enfreint le principe de responsabilité unique (SRP) et réduit la contrôlabilité/testabilité des classes clientes',
      'Il interdit toute forme d’initialisation paresseuse',
      'Il empêche totalement de faire varier ultérieurement le nombre d’instances',
      'Il est moins flexible que des méthodes statiques de classe',
    ],
    correctIndex: 0,
    explanation:
      'Slide 6 Singleton : 4 inconvénients = enfreint SRP, masque une mauvaise conception, risque de créations multiples en multithread, et réduit la contrôlabilité (tests plus difficiles). À l’inverse, faire varier le nombre d’instances et être plus flexible que des méthodes de classe sont des AVANTAGES (slide 5).',
  },
  {
    id: 'gl-q63',
    moduleId: 'g4',
    difficulty: 'examen',
    question: 'Pourquoi l’idiome Java du Singleton avec classe porteuse interne (`private static class Holder { public static final Singleton instance = new Singleton(); }`) est-il recommandé ?',
    options: [
      'Il garantit à la fois l’initialisation paresseuse (au premier appel) ET une création sûre en contexte multithread',
      'Il permet d’instancier plusieurs Singletons en parallèle sans erreur',
      'Il supprime le besoin de déclarer le constructeur privé',
      'Il n’est valide qu’en Groovy et Scala, pas en Java',
    ],
    correctIndex: 0,
    explanation:
      'Slide 10 Singleton : la JVM ne charge la classe interne `Holder` que lors du premier accès à `Holder.instance`, et le chargement de classe en Java est garanti thread-safe !',
  },
  {
    id: 'gl-q64',
    moduleId: 'g4',
    difficulty: 'facile',
    question: 'Parmi ces syntaxes de langages intégrant nativement le patron Singleton (Cours 4.1, slide 7), laquelle est exacte ?',
    options: [
      'Scala : `object Logger:` · Ruby : `include Singleton` · Groovy : `@Singleton`',
      'Scala : `@Singleton` · Ruby : `object Config` · Groovy : `include Singleton`',
      'Java : `singleton class S {}` · Ruby : `object Config` · Scala : `#singleton`',
      'Ruby, Scala et Groovy n’ont aucun support intégré pour Singleton',
    ],
    correctIndex: 0,
    explanation:
      'Slide 7 Singleton : Ruby utilise `require \'singleton\'` + `include Singleton` (`Config.instance`), Scala utilise `object Logger:`, et Groovy utilise `@Singleton` / `@Singleton(lazy=true)` (`Util.instance`).',
  },

  /* ===================== STRATÉGIE & OBJET NUL (G6) ===================== */
  {
    id: 'gl-q65',
    moduleId: 'g6',
    difficulty: 'facile',
    question: 'Quelle classe de la bibliothèque standard Java illustre le patron Stratégie dans le Cours 4.2 (aux côtés de `java.util.Comparator`) ?',
    options: [
      'javax.servlet.http.HttpServlet (contexte) avec HttpServletRequest et HttpServletResponse (stratégies)',
      'java.io.FilterInputStream',
      'java.awt.Container',
      'java.rmi.server.UnicastRemoteObject',
    ],
    correctIndex: 0,
    explanation:
      'Slides 8–9 Stratégie : 1) `Collections` (context) + `Comparator` (strategy) ; 2) `HttpServlet` (`doGet`, `doPost`, `service`) = context + `HttpServletRequest` / `HttpServletResponse` = strategy.',
  },
  {
    id: 'gl-q66',
    moduleId: 'g6',
    difficulty: 'moyen',
    question: 'Lequel de ces points est un INCONVÉNIENT du patron Stratégie (Cours 4.2, slide 5) ?',
    options: [
      'Le client doit connaître les différences entre les stratégies disponibles pour choisir celle qui convient, et le nombre d’objets augmente',
      'Il est impossible de changer de stratégie pendant l’exécution du programme',
      'Il oblige à utiliser l’héritage multiple pour chaque algorithme',
      'Il impose de conserver de longues conditionnelles switch dans le contexte',
    ],
    correctIndex: 0,
    explanation:
      'Slide 5 Stratégie : (−) les clients doivent connaître les différences entre stratégies, coût de communication Contexte ↔ Stratégie, et multiplication du nombre d’objets.',
  },
  {
    id: 'gl-q67',
    moduleId: 'g6',
    difficulty: 'facile',
    question: 'Dans le patron Objet nul (Cours 4.3), quel est le rôle exact de `NullCollaborator` (ex. `NullCustomer` ou `EmptyList`) ?',
    options: [
      'Partager la même interface que le collaborateur réel en fournissant un comportement neutre (« ne fait rien » / valeur par défaut) pour supprimer les tests `null` chez les clients',
      'Lever systématiquement une NullPointerException avec un message personnalisé',
      'Se transformer automatiquement en collaborateur réel dès qu’une donnée arrive',
      'Remplacer toutes les interfaces Java par des variables globales',
    ],
    correctIndex: 0,
    explanation:
      'Slides 3–6 Objet nul : `NullCollaborator` fournit des valeurs nulles typées qui masquent l’absence de collaborateur réel. Attention : un objet nul ne peut PAS se transformer ultérieurement en collaborateur réel !',
  },
  {
    id: 'gl-q68',
    moduleId: 'g6',
    difficulty: 'moyen',
    question: 'Dans OpenJDK `java.util.Collections`, comment `EmptyList` implémente-t-elle `containsAll(Collection<?> c)` (Cours 4.3, slide 11) ?',
    options: [
      'return c.isEmpty(); (car une liste vide ne contient tous les éléments de c que si c est elle-même vide)',
      'return false; (dans tous les cas)',
      'return true; (dans tous les cas)',
      'Elle lève toujours UnsupportedOperationException',
    ],
    correctIndex: 0,
    explanation:
      'Slide 11 Objet nul (code OpenJDK exact) : `size() -> 0`, `isEmpty() -> true`, `clear() {}`, `contains(Object) -> false`, et `containsAll(Collection<?> c) { return c.isEmpty(); }`.',
  },
  {
    id: 'gl-q69',
    moduleId: 'g6',
    difficulty: 'moyen',
    question: 'Quelle combinaison de patrons est classiquement utilisée avec l’Objet nul, et quelle alternative Java 8+ est présentée en fin de Cours 4.3 ?',
    options: [
      'Souvent un Singleton (et parfois une Stratégie ou un État particulier) ; alternative Java 8+ : Optional<T> avec ifPresent(...)',
      'Toujours un Proxy distant RMI ; alternative : StringBuilder',
      'Toujours un Composite ; alternative : java -ea',
      'Toujours une Abstract Factory ; alternative : IdentityHashMap',
    ],
    correctIndex: 0,
    explanation:
      'Slides 7 & 12 Objet nul : comme un objet nul n’a pas d’état propre, il est très souvent un Singleton (ex. `Collections.EMPTY_LIST`). Il peut aussi servir de Stratégie ou d’État particulier. Alternative moderne : `Optional<Customer>`.',
  },

  /* ===================== 6 FAMILLES DE CODE SMELLS (G3) ===================== */
  {
    id: 'gl-q70',
    moduleId: 'g3',
    difficulty: 'facile',
    question: 'Selon le Cours 6 (Code Smells), quel principe orienté objet est violé par une Chaîne de messages comme `customer.getAddress().getState()` ?',
    options: [
      'La Loi de Déméter (« Ne parlez qu’à vos amis immédiats »)',
      'Le principe YAGNI (« You Ain’t Gonna Need It »)',
      'La 4e loi de Lehman',
      'Le principe de substitution de Liskov (LSP)',
    ],
    correctIndex: 0,
    explanation:
      'Cours 6 (OO Gluttons) : les chaînes de messages (`window.getBoundingbox().getOrigin().getX()`) couplent le client à toute la structure interne et violent la Loi de Déméter.',
  },
  {
    id: 'gl-q71',
    moduleId: 'g3',
    difficulty: 'moyen',
    question: 'Modifier une seule règle métier (`balance <= 100`) t’oblige à ouvrir et éditer 4 méthodes différentes (`debit`, `transfer`, `sendWarningMessage`, …). Quel Code Smell est-ce ?',
    options: [
      'Shotgun Surgery (Modifications dispersées — famille Lack of abstraction)',
      'Feature Envy (famille OO Timidness)',
      'Intermédiaire / Middle Man (famille OO Gluttons)',
      'Héritage refusé / Refused Bequest (famille OO Timidness)',
    ],
    correctIndex: 0,
    explanation:
      'Cours 6 (Lack of abstraction) : Shotgun Surgery = une simple évolution métier impose une multitude de micro-modifications éparpillées dans plusieurs méthodes/classes → oublis partiels et conflits de fusion.',
  },
  {
    id: 'gl-q72',
    moduleId: 'g3',
    difficulty: 'moyen',
    question: 'La classe `Company extends Government` n’utilise qu’une petite partie des méthodes héritées de `Government` et laisse les autres invalides. Quel Code Smell et quel principe violé ?',
    options: [
      'Héritage refusé (Refused Bequest — OO Timidness) : viole le principe de substitution de Liskov (LSP)',
      'Généralité spéculative (OO Gluttons) : viole la Loi de Déméter',
      'Groupes de données (Data Clumps) : viole SRP',
      'Code mort (Comprehensive) : fausse la couverture de tests',
    ],
    correctIndex: 0,
    explanation:
      'Cours 6 (OO Timidness) : Refused Bequest (`Company extends Government`) survient lorsqu’une sous-classe hérite pour réutiliser partiellement du code sans respecter la relation « est-un » → violation de LSP.',
  },
  {
    id: 'gl-q73',
    moduleId: 'g3',
    difficulty: 'moyen',
    question: 'La méthode `EnterpriseGroup.toString()` passe son temps à appeler `((Enterprise) persons.get(i)).getCompanyName()` et d’autres getters de `Enterprise`. Quel Code Smell ?',
    options: [
      'Feature Envy (Envie de fonctionnalités — famille OO Timidness)',
      'Intermédiaire (Middle Man — famille OO Gluttons)',
      'Obsession des types primitifs (Lack of abstraction)',
      'Noms incohérents (Naming)',
    ],
    correctIndex: 0,
    explanation:
      'Cours 6 (OO Timidness) : Feature Envy = une méthode utilise beaucoup plus les données et méthodes d’une autre classe que les siennes propres (signe qu’elle devrait probablement être déplacée dans la classe enviée).',
  },
  {
    id: 'gl-q74',
    moduleId: 'g3',
    difficulty: 'facile',
    question: 'Créer une hiérarchie `Currency ← EuropeanCurrency ← Euro` « au cas où on en aurait besoin plus tard » illustre quel Code Smell et quel principe contraire ?',
    options: [
      'Généralité spéculative (OO Gluttons) — contraire au principe YAGNI (You Ain’t Gonna Need It)',
      'Hiérarchies d’héritage parallèles — contraire à la Loi de Déméter',
      'Classes de données (Data Class) — contraire à LSP',
      'Code mort (Comprehensive) — contraire à SRP',
    ],
    correctIndex: 0,
    explanation:
      'Cours 6 (OO Gluttons) : la généralité spéculative (école « Et si… ») ajoute des abstractions inutiles contraires au principe YAGNI.',
  },
  {
    id: 'gl-q75',
    moduleId: 'g3',
    difficulty: 'moyen',
    question: 'Le Code Smell « Intermédiaire (Middle Man) » désigne une classe qui ne fait que déléguer ses appels. Quels 2 patrons font pourtant exception en tant qu’intermédiaires légitimes ?',
    options: [
      'Médiateur (Mediator) et Façade (Facade)',
      'Singleton et Flyweight',
      'Itérateur et Template Method',
      'Builder et Prototype',
    ],
    correctIndex: 0,
    explanation:
      'Cours 6 (OO Gluttons, Middle Man) : si une classe ne fait que relayer (`Professor.getManager()` → `department.getManager()`), c’est un smell, MAIS certains patrons de conception sont des intermédiaires légitimes : Médiateur et Façade.',
  },
  {
    id: 'gl-q76',
    moduleId: 'g3',
    difficulty: 'facile',
    question: 'Dans le Cours 6, pourquoi la présence de « Code mort » (ex. `priceAfterTaxes` calculée mais jamais retournée) est-elle particulièrement trompeuse ?',
    options: [
      'Elle encombre la lecture et fausse les métriques de couverture de tests',
      'Elle empêche toujours la compilation javac',
      'Elle provoque automatiquement un StackOverflowError',
      'Elle viole la Loi de Déméter',
    ],
    correctIndex: 0,
    explanation:
      'Cours 6 (Comprehensive — Code mort) : variables, paramètres, méthodes ou classes jamais utilisés/exécutés alourdissent le code et faussent la mesure de couverture de tests.',
  },
  {
    id: 'gl-q77',
    moduleId: 'g3',
    difficulty: 'moyen',
    question: 'Quel Code Smell de la famille « Naming » illustrent `ClientFactory`, `CustomerProvider`, `ProductCreator` et `ConnectionBuilder` utilisés dans un même projet pour le même rôle ?',
    options: [
      'Noms incohérents (différents suffixes utilisés pour un même rôle conceptuel)',
      'Type inclus dans le nom (comme int priceInt)',
      'Groupes de données (Data Clumps)',
      'Classes similaires aux interfaces différentes (OO Timidness)',
    ],
    correctIndex: 0,
    explanation:
      'Cours 6 (Naming) : utiliser `Service`/`Processor`/`Manager` ou `Factory`/`Provider`/`Creator`/`Builder` pour des rôles équivalents crée des noms incohérents qui nuisent à la compréhension du projet.',
  },
  {
    id: 'gl-q78',
    moduleId: 'g3',
    difficulty: 'moyen',
    question: 'Que reproche le Cours 6 au Code Smell « Méthodes utilitaires » (ex. `static boolean isLeapYear(int year)` dans `Date`, sans référence à `this`) ?',
    options: [
      'Il viole le principe de responsabilité unique (SRP), réduit la cohésion et nuit à la testabilité',
      'Il rend impossible l’utilisation de la classe Date dans un HashSet',
      'Il force la JVM à activer l’option -ea',
      'Il viole le principe YAGNI',
    ],
    correctIndex: 0,
    explanation:
      'Cours 6 (OO Timidness — Méthodes utilitaires) : les méthodes qui n’accèdent jamais à `this`/`self` révèlent une approche procédurale qui viole SRP, diminue la cohésion et complique les tests.',
  },

  /* ===================== G7 : ÉVOLUTION LOGICIELLE ===================== */
  {
    id: 'gl-q79',
    moduleId: 'g7',
    difficulty: 'facile',
    question: 'Selon la norme IEEE 610-12-1990, à quel moment intervient la maintenance logicielle ?',
    options: [
      'Après la livraison du produit logiciel (pour corriger des défauts, améliorer performances/caractéristiques ou l’adapter à un environnement modifié)',
      'Uniquement avant la première compilation du prototype',
      'Exclusivement lors du retrait définitif du logiciel',
      'Uniquement lorsque le matériel informatique tombe en panne physique',
    ],
    correctIndex: 0,
    explanation:
      'Cours 3 (slide 4) : IEEE 610-12-1990 définit la maintenance comme la modification d’un produit logiciel APRÈS sa livraison.',
  },
  {
    id: 'gl-q80',
    moduleId: 'g7',
    difficulty: 'facile',
    question: 'Quelle est la différence clé entre évolution logicielle STATIQUE et évolution logicielle DYNAMIQUE ?',
    options: [
      'Statique = manuelle par un programmeur avec arrêt/redéploiement ; Dynamique = automatique pendant l’exécution (systèmes auto-adaptatifs)',
      'Statique = utilise uniquement des méthodes static en Java ; Dynamique = utilise le polymorphisme',
      'Statique = réservée à la maintenance corrective ; Dynamique = réservée à la migration de données',
      'Statique = sans tests ; Dynamique = avec JUnit 5 uniquement',
    ],
    correctIndex: 0,
    explanation:
      'Cours 3 (slides 12–13) : l’évolution statique demande une intervention humaine et une interruption pour redéployer ; l’évolution dynamique s’opère automatiquement à l’exécution.',
  },
  {
    id: 'gl-q81',
    moduleId: 'g7',
    difficulty: 'examen',
    question: 'À quels systèmes s’appliquent les 8 lois de Lehman (projet FEAST), et quel résultat a donné l’étude sur l’Open Source de 2009 ?',
    options: [
      'Aux systèmes de type E (monolithiques en entreprise avec utilisateurs humains) ; l’étude Open Source 2009 confirme les 4 premières lois mais PAS les 4 suivantes',
      'Aux progiciels sur étagère (COTS) uniquement ; l’étude Open Source 2009 confirme les 8 lois intégralement',
      'Aux petits scripts personnels ; l’étude Open Source 2009 réfute les 8 lois',
      'Aux systèmes embarqués sans utilisateurs ; l’étude Open Source 2009 confirme uniquement les lois 5 à 8',
    ],
    correctIndex: 0,
    explanation:
      'Cours 3 (slides 14–19) : les lois de Lehman s’appliquent aux systèmes de type E (pas aux COTS/petites orgas) et l’étude 2009 sur l’Open Source confirme les lois 1 à 4, mais pas les lois 5 à 8.',
  },
  {
    id: 'gl-q82',
    moduleId: 'g7',
    difficulty: 'moyen',
    question: 'Une entreprise ajoute 15 développeurs sur un gros logiciel de type E, mais le rythme global de livraison reste presque constant à cause des réunions, formations et communications. Quelle loi de Lehman ?',
    options: [
      '4e loi : Conservation de la stabilité organisationnelle',
      '1re loi : Changement continu',
      '6e loi : Croissance continue',
      '7e loi : Dégradation de la qualité',
    ],
    correctIndex: 0,
    explanation:
      'Cours 3 (slide 16) : 4e loi de Lehman (Conservation de la stabilité organisationnelle) — le rythme de développement reste approximativement constant indépendamment des ressources ajoutées.',
  },
  {
    id: 'gl-q83',
    moduleId: 'g7',
    difficulty: 'moyen',
    question: 'Selon la 2e loi de Lehman (« Complexité croissante »), que se passe-t-il au fil des évolutions d’un système de type E ?',
    options: [
      'Sa structure se complexifie (complexité cyclomatique, couplage) à moins d’investir explicitement des ressources pour la simplifier',
      'Sa complexité diminue naturellement grâce aux nouveaux compilateurs',
      'Son nombre de lignes de code reste strictement constant',
      'Tous les bugs disparaissent après la 3e version',
    ],
    correctIndex: 0,
    explanation:
      'Cours 3 (slide 15) : 2e loi de Lehman — la complexité augmente inexorablement au fil des changements si aucun travail dédié (refactoring / maintenance préventive) n’est investi pour la réduire.',
  },
  {
    id: 'gl-q84',
    moduleId: 'g7',
    difficulty: 'facile',
    question: 'Parmi les 4 types de maintenance (slide 21 du Cours 3), lequel représente la PLUS GROSSE PART de l’effort (~50–55 %) ?',
    options: [
      'La maintenance perfective (améliorer performances, ergonomie, fonctionnalités mineures demandées par les clients)',
      'La maintenance corrective (~20 %)',
      'La maintenance préventive (~5 %)',
      'La maintenance adaptative (~20–25 %)',
    ],
    correctIndex: 0,
    explanation:
      'Cours 3 (slide 21) : contrairement à l’intuition, la correction de bugs (~20 %) est minoritaire ! La maintenance perfective (~50–55 %, branche Amélioration) représente plus de la moitié de l’effort.',
  },
  {
    id: 'gl-q85',
    moduleId: 'g7',
    difficulty: 'moyen',
    question: 'Une application bancaire doit être modifiée suite à une nouvelle loi fiscale (changement de taux de TVA) et au rachat d’une autre banque. De quel type de maintenance s’agit-il ?',
    options: [
      'Maintenance adaptative (branche Amélioration, ~20–25 %)',
      'Maintenance corrective (branche Correction, ~20 %)',
      'Maintenance préventive (branche Correction, ~5 %)',
      'Retrait du service (ISO 14764)',
    ],
    correctIndex: 0,
    explanation:
      'Cours 3 (slide 21) : adapter le logiciel à un environnement externe modifié (nouvelles taxes/TVA, rachat de banque, changement d’OS/BD) relève de la maintenance adaptative.',
  },
  {
    id: 'gl-q86',
    moduleId: 'g7',
    difficulty: 'moyen',
    question: 'Quelle proportion du temps de maintenance est consacrée à la lecture et à la compréhension du code existant (Cours 3, slide 23) ?',
    options: [
      '40 % à 60 % du temps de maintenance',
      'Moins de 5 % du temps de maintenance',
      'Exactement 10 % du temps de maintenance',
      '95 % à 100 % du temps de maintenance',
    ],
    correctIndex: 0,
    explanation:
      'Cours 3 (slide 23) : 40 % à 60 % de l’effort de maintenance est dédié à la lecture et à la compréhension du code source (d’où l’importance capitale de la lisibilité et du nommage !).',
  },
  {
    id: 'gl-q87',
    moduleId: 'g7',
    difficulty: 'facile',
    question: 'Comment se décompose la Réingénierie (Cours 3, slides 27–28) et quel outil illustre sa première phase ?',
    options: [
      'Rétro-ingénierie (ex. Eclipse MoDisco : code existant → modèle abstrait) + Ingénierie directe (modèle cible → nouveau système)',
      'Compilation directe + Suppression des tests unitaires',
      'Code City + Maintenance corrective',
      'Migration de données + Retrait du service',
    ],
    correctIndex: 0,
    explanation:
      'Slides 27–28 Évolution Logicielle : Réingénierie = Rétro-ingénierie (Eclipse MoDisco pour extraire un modèle abstrait du legacy) + Ingénierie directe (implémentation du nouveau système).',
  },
  {
    id: 'gl-q88',
    moduleId: 'g7',
    difficulty: 'examen',
    question: 'Dans le processus normé ISO/IEC 14764:2006 (6 activités), quel est l’ordre correct des étapes 2, 3, 4 et 5 ?',
    options: [
      '2. Analyse du problème/modif (reproduire en test TDD) → 3. Mise en œuvre (+ tests de non-régression) → 4. Revue et acceptation (QA) → 5. Migration (parallèle, conversion données)',
      '2. Migration → 3. Retrait du service → 4. Mise en œuvre → 5. Analyse du problème',
      '2. Revue QA → 3. Analyse du problème → 4. Migration → 5. Mise en œuvre',
      '2. Mise en œuvre directe → 3. Retrait du service → 4. Analyse → 5. Mise en place',
    ],
    correctIndex: 0,
    explanation:
      'Slides 32–39 : 1) Mise en place → 2) Analyse du problème et de la modification → 3) Mise en œuvre (+ non-régression) → 4) Revue et acceptation → 5) Migration → 6) Retrait du service.',
  },
  {
    id: 'gl-q89',
    moduleId: 'g4',
    difficulty: 'facile',
    question: 'Lorsqu’on exécute `String message = "In Java, String objects are "; message = message + "immutable";` (TD 3.2.1), que se passe-t-il en mémoire ?',
    options: [
      'Un nouvel objet String est créé et assigné à message ; le premier objet String est abandonné jusqu’au passage du Garbage Collector',
      'Le premier objet String est modifié sur place sans aucune nouvelle allocation',
      'Le code ne compile pas car une variable String est automatiquement final',
      'Java convertit automatiquement message en StringBuilder mutable',
    ],
    correctIndex: 0,
    explanation:
      'Page 165 du TD : `String` est immuable, donc `message` est d’abord assignée à un objet (ligne 1) puis à un tout nouvel objet (ligne 2), contrairement à `StringBuilder.append(...)` qui modifie l’instance en place.',
  },
  {
    id: 'gl-q90',
    moduleId: 'g4',
    difficulty: 'moyen',
    question: 'Pourquoi la première règle d’écriture d’une classe immuable en Java (TD p. 166) impose-t-elle de déclarer la classe `final` ?',
    options: [
      'Pour empêcher toute sous-classe d’hériter de la classe et d’y ajouter un état mutable ou des méthodes qui brisent l’immuabilité',
      'Pour autoriser la classe à modifier ses champs privés depuis l’extérieur',
      'Parce que Java interdit de déclarer des champs final dans une classe non final',
      'Pour obliger la JVM à stocker toutes les instances dans la pile plutôt que dans le tas',
    ],
    correctIndex: 0,
    explanation:
      'Si une classe censée être immuable peut être sous-classée, un client recevant ce type peut recevoir une sous-classe mutable qui viole le contrat d’immuabilité (par exemple en tant que clé de `Map`).',
  },
  {
    id: 'gl-q91',
    moduleId: 'g4',
    difficulty: 'examen',
    question: 'Une classe `public final class Basket` contient `private final List<String> items;` initialisé par `this.items = items;` et renvoyé directement par `getItems()`. Cette classe est-elle réellement immuable ?',
    options: [
      'Non : final fige la référence mais pas le contenu de la List, donc un appelant peut muter items via la référence d’origine ou getItems().add(...) ; il faut une copie défensive',
      'Oui : dès que la classe est final et tous les champs sont private final, l’immuabilité profonde est garantie automatiquement',
      'Oui : tant qu’il n’existe pas de méthode setItems(), personne ne peut modifier la liste',
      'Non : uniquement parce que les chaînes String contenues dans la liste sont mutables',
    ],
    correctIndex: 0,
    explanation:
      'C’est le grand piège de l’immuabilité en Java : un champ `final` pointant vers un objet mutable (`List`, `Date`, tableau…) exige une copie défensive à l’entrée et à la sortie (ou `List.copyOf(items)`).',
  },
  {
    id: 'gl-q92',
    moduleId: 'g4',
    difficulty: 'moyen',
    question: 'Dans le TD 3.2 (`MutableIntWrapper` et `ImmutableInt`), avec `m = new MutableIntWrapper(8)` et `i = ImmutableInt.valueOf(1)`, quelles assertions sont VRAIES ?',
    options: [
      'm.getAndIncrement() renvoie 8 (puis m.get() vaut 9), tandis que i.add(valueOf(20)) renvoie 21 en laissant i.value() == 1',
      'm.getAndIncrement() renvoie 9, et i.add(valueOf(20)) modifie i.value() à 21',
      'm.incrementAndGet() renvoie 8, et i.add(valueOf(20)) retourne this',
      'Les deux classes modifient leur champ value sur place pour économiser la mémoire',
    ],
    correctIndex: 0,
    explanation:
      '`getAndIncrement()` renvoie l’ancienne valeur puis incrémente (`value++`), tandis que `incrementAndGet()` fait `++value`. Sur `ImmutableInt`, `one.add(twenty)` renvoie une nouvelle instance `21` sans jamais altérer `one` (`one.value() == 1`).',
  },
];
