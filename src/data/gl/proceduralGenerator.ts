import { GlModuleId, GlQuizQuestion } from '../../types';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[randInt(0, arr.length - 1)];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildOptions(
  correct: string,
  candidates: string[]
): { options: string[]; correctIndex: number } {
  const unique = new Set<string>([correct]);
  for (const c of shuffle(candidates)) {
    if (unique.size >= 4) break;
    if (c && c !== correct) unique.add(c);
  }
  const options = shuffle(Array.from(unique));
  return { options, correctIndex: options.indexOf(correct) };
}

/* 1. Variabilité & Scénarios -> Patron GoF (g5/g6) */
function genPatternScenario(): GlQuizQuestion {
  const scenarios: {
    moduleId: GlModuleId;
    prompt: string;
    answer: string;
    distractors: string[];
    explanation: string;
  }[] = [
    {
      moduleId: 'g3',
      prompt: 'Selon le tableau Variabilité → Patron (cours Refactorings), quel(s) patron(s) encapsule(nt) la variabilité d’un « Algorithme » ?',
      answer: 'Strategy, Visitor',
      distractors: ['Facade, Proxy', 'Singleton, Flyweight', 'Adapter, Bridge', 'Builder, Prototype', 'Observer, Mediator'],
      explanation: 'Slide 26 Refactorings : Algorithmes → Strategy, Visitor (ex. Client.writeAsciiOn → WriteStrategy).',
    },
    {
      moduleId: 'g3',
      prompt: 'Selon le tableau Variabilité → Patron, quel patron encapsule la variabilité des « Actions » (requêtes) ?',
      answer: 'Command',
      distractors: ['Iterator', 'Adapter', 'Builder', 'Bridge', 'Facade'],
      explanation: 'Slide 26 Refactorings : Actions → Command (encapsule une requête en objet exécutable / annulable).',
    },
    {
      moduleId: 'g3',
      prompt: 'Selon le tableau Variabilité → Patron, quel patron encapsule la variabilité de l’« Implémentation » ?',
      answer: 'Bridge',
      distractors: ['Adapter', 'Facade', 'Decorator', 'Command', 'Observer'],
      explanation: 'Slide 26 Refactorings : Implémentation → Bridge (sépare l’abstraction de sa représentation/implémentation).',
    },
    {
      moduleId: 'g3',
      prompt: 'Selon le tableau Variabilité → Patron, quel patron encapsule la « Réaction au changement » ?',
      answer: 'Observer',
      distractors: ['Mediator', 'State', 'Command', 'Iterator', 'Proxy'],
      explanation: 'Slide 26 Refactorings : Réaction au changement → Observer.',
    },
    {
      moduleId: 'g3',
      prompt: 'Selon le tableau Variabilité → Patron, quel patron encapsule les « Interactions entre objets » ?',
      answer: 'Mediator',
      distractors: ['Observer', 'Facade', 'Adapter', 'Composite', 'Bridge'],
      explanation: 'Slide 26 Refactorings : Interactions entre objets → Mediator.',
    },
    {
      moduleId: 'g3',
      prompt: 'Selon le tableau Variabilité → Patron, quels patrons encapsulent la variabilité de l’« Objet créé » ?',
      answer: 'Factory Method, Abstract Factory, Prototype',
      distractors: ['Builder, Composite', 'Decorator, State', 'Strategy, Visitor', 'Facade, Proxy', 'Adapter, Bridge'],
      explanation: 'Slide 26 Refactorings : Objet créé → Factory Method, Abstract Factory, Prototype (alors que Structure créée → Builder).',
    },
    {
      moduleId: 'g3',
      prompt: 'Selon le tableau Variabilité → Patron, quels patrons encapsulent la variabilité du « Comportement d’objet » ?',
      answer: 'Decorator, State',
      distractors: ['Facade, Adapter', 'Builder, Prototype', 'Iterator, Visitor', 'Bridge, Flyweight', 'Singleton, Proxy'],
      explanation: 'Slide 26 Refactorings : Comportement d’objet → Decorator, State.',
    },
    {
      moduleId: 'g5',
      prompt: 'Tu dois représenter une arborescence de fichiers/dossiers (`SingleFile`, `Folder`) traitée uniformément par `move()` et `size()`. Quel patron appliques-tu ?',
      answer: 'Composite',
      distractors: ['Décorateur', 'Façade', 'Flyweight', 'Proxy', 'Abstract Factory'],
      explanation: 'Hiérarchie arborescente partie-tout manipulée uniformément = patron Composite (ex. File/Folder, Graphics/Picture, java.awt.Container).',
    },
    {
      moduleId: 'g5',
      prompt: 'Tu dois ajouter dynamiquement compression, chiffrement ou synchronisation (`Collections.synchronizedCollection`) à un flux ou une collection existante. Quel patron appliques-tu ?',
      answer: 'Décorateur',
      distractors: ['Composite', 'Façade', 'Flyweight', 'Template Method', 'Abstract Factory'],
      explanation: 'Empiler dynamiquement des comportements sur un objet de même interface = Décorateur (`FilterInputStream`, `SizeLimitedList`).',
    },
    {
      moduleId: 'g5',
      prompt: 'Un client appelle des méthodes sur un objet situé dans une autre JVM distante via Java RMI (`Stub` / `Skeleton`). Quel patron est à l’œuvre ?',
      answer: 'Proxy (distant)',
      distractors: ['Façade', 'Flyweight', 'Décorateur', 'Itérateur interne', 'Template Method'],
      explanation: 'Java RMI est l’exemple canonique du Proxy distant : le `Stub` local représente l’objet distant de façon transparente.',
    },
    {
      moduleId: 'g4',
      prompt: 'Une application GUI doit instancier des familles cohérentes de composants (`Window` + `ScrollBar`) pour Motif ou Presentation Manager sans coupler le client aux classes concrètes. Quel patron ?',
      answer: 'Abstract Factory',
      distractors: ['Flyweight', 'Façade', 'Proxy virtuel', 'Itérateur', 'État (State)'],
      explanation: 'Créer des familles d’objets liés entre eux sans préciser leurs classes concrètes = Abstract Factory (`WidgetFactory`).',
    },
    {
      moduleId: 'g4',
      prompt: 'Un génome contient 3 milliards de bases azotées mais il n’existe que 4 valeurs (G, A, T, C) dont seule la position change. Quel patron économise la RAM ?',
      answer: 'Flyweight (Poids-mouche)',
      distractors: ['Composite', 'Décorateur', 'Commande', 'Template Method', 'Façade'],
      explanation: 'Partager quelques instances immuables (état intrinsèque) et externaliser la position (état extrinsèque) = Flyweight.',
    },
    {
      moduleId: 'g6',
      prompt: 'Un protocole `TCP/IP` ou une `Connection` change radicalement de comportement selon son état interne (`Open`/`Close`/`Idle`) et multiplie les `if (state == ...)`. Quel patron ?',
      answer: 'État (State)',
      distractors: ['Façade', 'Flyweight', 'Proxy virtuel', 'Composite', 'Abstract Factory'],
      explanation: 'Isoler chaque état dans une classe dédiée pour éliminer les branchements répétés = patron État (Objects for States).',
    },
    {
      moduleId: 'g6',
      prompt: 'Une classe `Application` fixe les étapes de `openDocument()` mais délègue `doCreateDocument()` et `doRead()` aux sous-classes. Quel patron ?',
      answer: 'Template Method (avec crochets)',
      distractors: ['Proxy de protection', 'Flyweight', 'Façade', 'Commande', 'Itérateur'],
      explanation: 'Squelette d’algorithme fixe dans la super-classe + points de variation (crochets / hooks) redéfinis par les sous-classes = Template Method.',
    },
  ];

  const s = pick(scenarios);
  const { options, correctIndex } = buildOptions(s.answer, s.distractors);
  return {
    id: `gl-proc-pat-${Date.now()}-${randInt(100, 999)}`,
    moduleId: s.moduleId,
    question: s.prompt,
    options,
    correctIndex,
    explanation: s.explanation,
    difficulty: 'moyen',
    isProcedural: true,
  };
}

/* 2. Code Smells & Refactorings (g3) */
function genCodeSmellQuestion(): GlQuizQuestion {
  const cases: {
    symptom: string;
    smell: string;
    remedy: string;
    wrongRemedies: string[];
    explanation: string;
  }[] = [
    {
      symptom: 'Une méthode de 90 lignes comporte 4 commentaires au milieu décrivant chaque étape de bas niveau.',
      smell: 'Méthode trop longue',
      remedy: 'Extraire des méthodes plus petites (Extract Method) aux endroits signalés par les commentaires',
      wrongRemedies: [
        'Créer une classe abstraite vide pour chaque bloc de commentaire',
        'Remplacer la méthode par une boucle for dans un test JUnit',
        'Utiliser le patron Flyweight avec IdentityHashMap',
        'Passer tous les champs de la classe en public',
        'Appliquer Inline Class sur toute la hiérarchie',
      ],
      explanation: 'Slide 31 : les commentaires au milieu d’une longue méthode signalent souvent d’excellents emplacements pour `Extract Method` (Méthode Composée).',
    },
    {
      symptom: 'Une méthode prend 7 paramètres liés (`start`, `end`, `currency`, `rate`, `limit`, `rating`, `owner`) répétés dans 5 méthodes.',
      smell: 'Liste de paramètres trop longue',
      remedy: 'Créer une classe (Parameter Object) regroupant les paramètres liés et y déplacer les méthodes associées',
      wrongRemedies: [
        'Transformer tous les paramètres en variables globales statiques',
        'Dupliquer la méthode en 7 sous-classes',
        'Remplacer tous les paramètres par null',
        'Ajouter une Façade devant chaque paramètre',
        'Appliquer Push Down sur la méthode',
      ],
      explanation: 'Slide 33 : créer une classe contenant tous les paramètres liés, l’utiliser comme paramètre unique et identifier les méthodes qui lui reviennent.',
    },
    {
      symptom: 'Une classe contient des `if (x.getClass() == Circle.class) ... else if (x.getClass() == Square.class) ...` répétés partout.',
      smell: 'Conditions imbriquées (test de type)',
      remedy: 'Remplacer le test de type par le polymorphisme en plaçant la méthode dans chaque classe concernée',
      wrongRemedies: [
        'Appliquer le patron Objet nul (Null Object) pour chaque forme',
        'Regrouper toutes les formes dans un seul tableau Object[]',
        'Transformer le if en switch sur des chaînes de caractères',
        'Supprimer les sous-classes par Inline Class',
        'Utiliser Maven Failsafe pour vérifier le type',
      ],
      explanation: 'Slide 34 : si une condition teste un type (`getClass()`, `instanceof`, `isKindOf()`), placer la méthode dans cette classe (polymorphisme).',
    },
    {
      symptom: 'Le code répète partout `if (user == null || user.isEmpty()) { ... } else { user.notify(); }`.',
      smell: 'Conditions imbriquées (objets nuls)',
      remedy: 'Envisager le patron Objet nul (Null Object) fournissant un comportement neutre par défaut',
      wrongRemedies: [
        'Ajouter des `assert user != null` dans une méthode publique sans guard',
        'Utiliser `Optional.of(null)` pour masquer la valeur',
        'Créer une hiérarchie d’héritage parallèle',
        'Remplacer `user` par un `Proxy` distant Java RMI',
        'Introduire un nombre magique à la place de null',
      ],
      explanation: 'Slide 34 : quand des conditions imbriquées testent répétitivement `null` / `isNull()` / `isEmpty()`, envisager le patron Null Object.',
    },
    {
      symptom: 'Chaque fois qu’on ajoute une sous-classe dans la hiérarchie `Vehicule`, on est obligé d’ajouter une sous-classe jumelle dans `Conducteur`.',
      smell: 'Hiérarchies d’héritage parallèles',
      remedy: 'Déplacer méthodes et attributs (Move Method / Move Field) pour fusionner les deux hiérarchies',
      wrongRemedies: [
        'Ajouter une troisième hiérarchie abstraite vide pour anticiper',
        'Transformer toutes les méthodes en `static`',
        'Remplacer les constructeurs par `StringBuilder`',
        'Désactiver les assertions avec `java -da`',
        'Appliquer Inline Variable sur chaque classe',
      ],
      explanation: 'Slide 35 : les hiérarchies parallèles dupliquent l’effort d’extension ; on les fusionne en déplaçant attributs et méthodes.',
    },
    {
      symptom: 'Le projet contient 3 classes abstraites presque vides et des paramètres jamais utilisés « au cas où un client futur en aurait besoin ».',
      smell: 'Généralité spéculative',
      remedy: 'Inline Class sur les délégations inutiles, supprimer les classes abstraites vides et les paramètres inutilisés',
      wrongRemedies: [
        'Ajouter encore plus d’interfaces génériques par précaution',
        'Appliquer Abstract Factory autour des classes vides',
        'Cacher ces classes derrière une Façade sans rien supprimer',
        'Créer un Singleton pour chaque paramètre inutilisé',
        'Dupliquer le code dans chaque sous-classe',
      ],
      explanation: 'Slide 37 : la généralité spéculative complexifie inutilement le code ; on simplifie et on renomme concrètement.',
    },
    {
      symptom: 'Deux sous-classes `TermLoan` et `RevolverLoan` contiennent exactement la même méthode de calcul copiée-collée.',
      smell: 'Code dupliqué',
      remedy: 'Généraliser la méthode vers la super-classe commune (Push Up) ou former une Template Method / Strategy',
      wrongRemedies: [
        'Descendre la méthode encore plus bas (Pull Down)',
        'Supprimer les tests unitaires pour éviter de maintenir deux copies',
        'Rendre la méthode `private` dans chaque sous-classe',
        'Ajouter des logs `Level.FINEST` dans les deux copies',
        'Remplacer l’héritage par `NullIterator`',
      ],
      explanation: 'Slide 36 : éliminer la duplication par Push Up (généralisation), Extract Method, Template Method ou délégation dans un composant commun (Strategy).',
    },
    {
      symptom: 'Le code appelle en chaîne `window.getBoundingbox().getOrigin().getX()` en traversant 3 objets internes.',
      smell: 'Chaîne de messages (OO Gluttons)',
      remedy: 'Respecter la Loi de Déméter (« Ne parlez qu’à vos amis immédiats ») en exposant une méthode métier dédiée sur Window',
      wrongRemedies: [
        'Ajouter un 4e niveau de getter pour masquer l’appel',
        'Rendre tous les champs de Origin et BoundingBox static',
        'Remplacer Window par un Proxy distant Java RMI',
        'Appliquer le principe YAGNI en supprimant la classe Window',
        'Convertir getX() en méthode utilitaire static',
      ],
      explanation: 'Cours 6 (OO Gluttons) : une chaîne de messages couple le client à la structure interne des objets indirects et viole la Loi de Déméter.',
    },
    {
      symptom: 'Changer le seuil `balance <= 100` impose de modifier 4 méthodes différentes (`debit`, `transfer`, `sendWarningMessage`, …).',
      smell: 'Shotgun Surgery (Lack of abstraction)',
      remedy: 'Centraliser la règle métier dans une seule méthode/classe pour éviter les oublis partiels et conflits de fusion',
      wrongRemedies: [
        'Dupliquer le seuil dans 2 classes supplémentaires par sécurité',
        'Remplacer le nombre 100 par une chaîne de caractères',
        'Supprimer la méthode transfer() avec Delete Method',
        'Passer le champ balance en attribut temporaire null',
        'Transformer Account en Data Class sans méthodes métier',
      ],
      explanation: 'Cours 6 (Lack of abstraction) : Shotgun Surgery = une petite règle éparpillée impose des modifications dispersées à chaque évolution.',
    },
    {
      symptom: 'La sous-classe `Company extends Government` n’utilise qu’une petite fraction des méthodes héritées et invalide les autres.',
      smell: 'Héritage refusé / Refused Bequest (OO Timidness)',
      remedy: 'Corriger la violation du principe de Liskov (LSP) en remplaçant cet héritage abusif par la composition / délégation',
      wrongRemedies: [
        'Ajouter une classe intermédiaire abstraite EuropeanGovernment',
        'Passer toutes les méthodes de Government en private',
        'Laisser l’héritage et lever NullPointerException dans les méthodes inutilisées',
        'Transformer Government en Singleton paresseux',
        'Appliquer Extract Constant sur le nom de la classe',
      ],
      explanation: 'Cours 6 (OO Timidness) : Refused Bequest viole le principe de substitution de Liskov (LSP) ; préférer la délégation à l’héritage.',
    },
    {
      symptom: 'La méthode `EnterpriseGroup.toString()` passe son temps à interroger les getters de `Enterprise` plutôt que ses propres champs.',
      smell: 'Feature Envy (OO Timidness)',
      remedy: 'Déplacer (Move Method) la logique de formatage dans la classe enviée (`Enterprise`) pour restaurer la cohésion',
      wrongRemedies: [
        'Copier tous les champs de Enterprise dans EnterpriseGroup',
        'Renommer tous les getters en incluant le type String',
        'Ajouter un Middle Man entre EnterpriseGroup et Enterprise',
        'Rendre EnterpriseGroup.toString() static',
        'Remplacer toString() par un commentaire explicatif',
      ],
      explanation: 'Cours 6 (OO Timidness) : Feature Envy = une méthode utilise davantage les fonctionnalités d’une autre classe que les siennes propres.',
    },
  ];

  const c = pick(cases);
  const { options, correctIndex } = buildOptions(c.remedy, c.wrongRemedies);
  return {
    id: `gl-proc-smell-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'g3',
    question: `Symptôme (« ${c.smell} ») : ${c.symptom} Quel est le remède recommandé en cours ?`,
    options,
    correctIndex,
    explanation: c.explanation,
    difficulty: 'moyen',
    isProcedural: true,
  };
}

function genUmlJcfQuestion(): GlQuizQuestion {
  const specs: { uml: string; java: string; wrong: string[]; exp: string }[] = [
    {
      uml: 'AnyType [*] {unique, unordered}',
      java: 'Set<AnyType> (ex. HashSet)',
      wrong: ['List<AnyType> (ex. ArrayList)', 'LinkedHashSet<AnyType> (ordonné)', 'Collection<AnyType> avec doublons', 'Queue<AnyType> FIFO', 'StringBuilder'],
      exp: 'Unique (pas de doublons) + non ordonné = `Set<T>` (`HashSet<T>`).',
    },
    {
      uml: 'AnyType [*] {unique, ordered}',
      java: 'LinkedHashSet<AnyType> / SortedSet<AnyType>',
      wrong: ['HashSet<AnyType> (non ordonné)', 'ArrayList<AnyType> (doublons autorisés)', 'Collection<AnyType> non ordonnée', 'Map<Integer, Integer>', 'Optional<AnyType>'],
      exp: 'Unique + ordonné = ensemble préservant un ordre : `LinkedHashSet<T>`, `SortedSet<T>` (`TreeSet`) ou `SequencedSet<T>`.',
    },
    {
      uml: 'AnyType [*] {nonunique, ordered}',
      java: 'List<AnyType> (ex. ArrayList, LinkedList)',
      wrong: ['HashSet<AnyType>', 'TreeSet<AnyType>', 'Set<AnyType>', 'Optional<AnyType>', 'IdentityHashMap<AnyType, AnyType>'],
      exp: 'Doublons autorisés (`nonunique`) + ordre conservé (`ordered`) = `List<T>` (`ArrayList` / `LinkedList`).',
    },
    {
      uml: 'AnyType [*] {nonunique, unordered}',
      java: 'Collection<AnyType> (Bag / Multiset)',
      wrong: ['Set<AnyType> (unique)', 'SortedSet<AnyType> (unique et trié)', 'LinkedHashSet<AnyType>', 'Optional<AnyType>', 'enum AnyType'],
      exp: 'Sans unicité ni contrainte d’ordre = `Collection<T>` (ou Bag/Multiset comme Guava `Multiset`, ou `ArrayList` utilisé via `Collection`).',
    },
  ];
  const s = pick(specs);
  const { options, correctIndex } = buildOptions(s.java, s.wrong);
  return {
    id: `gl-proc-uml-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'g4',
    question: `Dans le Tableau 27 du TD (correspondance UML → Java JCF), quel type Java correspond à \`${s.uml}\` ?`,
    options,
    correctIndex,
    explanation: s.exp,
    difficulty: 'facile',
    isProcedural: true,
  };
}

function genLoggingThresholdQuestion(): GlQuizQuestion {
  const levels = ['SEVERE', 'WARNING', 'INFO', 'CONFIG', 'FINE', 'FINER', 'FINEST'];
  const threshIdx = randInt(1, 4);
  const threshold = levels[threshIdx];
  const emitted = levels.slice(0, threshIdx + 1);
  const ignored = levels.slice(threshIdx + 1);
  const testLvlIdx = randInt(0, levels.length - 1);
  const testLvl = levels[testLvlIdx];
  const isLogged = testLvlIdx <= threshIdx;
  const correct = isLogged
    ? `Oui : ${testLvl} est au moins aussi sévère que ${threshold}`
    : `Non : ${testLvl} est moins sévère que le seuil ${threshold} et sera filtré`;
  const distractors = [
    isLogged
      ? `Non : ${testLvl} est moins sévère que le seuil ${threshold} et sera filtré`
      : `Oui : ${testLvl} est au moins aussi sévère que ${threshold}`,
    'Oui uniquement si la JVM est lancée avec -ea',
    'Cela lève une IllegalArgumentException à l’exécution',
    `Uniquement en Log4j, car le JDK ne possède pas le niveau ${testLvl}`,
  ];
  const { options, correctIndex } = buildOptions(correct, distractors);
  return {
    id: `gl-proc-log-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'g1',
    question: `Avec \`java.util.logging\` configuré à \`LOG.setLevel(Level.${threshold})\`, un message émis au niveau \`${testLvl}\` est-il enregistré ?`,
    options,
    correctIndex,
    explanation: `Hiérarchie JDK (du plus grave au plus détaillé) : ${levels.join(' > ')}. Au seuil ${threshold}, sont émis : [${emitted.join(', ')}] ; sont filtrés : [${ignored.join(', ')}].`,
    difficulty: 'facile',
    isProcedural: true,
  };
}

function genMavenPluginQuestion(): GlQuizQuestion {
  const files: { name: string; runner: string; exp: string }[] = [
    { name: 'IntervalTest.java', runner: 'Maven Surefire (phase test — TU)', exp: 'Correspond au motif `**/*Test.java` (et n’est pas `*Abstract*`) → exécuté par Surefire.' },
    { name: 'TestMoneyBag.java', runner: 'Maven Surefire (phase test — TU)', exp: 'Correspond au motif `**/Test*.java` → exécuté par Surefire en phase `test`.' },
    { name: 'DatabaseIT.java', runner: 'Maven Failsafe (phase integration-test — TI)', exp: 'Correspond au motif `**/*IT.java` → exécuté par Failsafe en phase `integration-test`.' },
    { name: 'ITRiskGame.java', runner: 'Maven Failsafe (phase integration-test — TI)', exp: 'Correspond au motif `**/IT*.java` → exécuté par Failsafe en phase `integration-test`.' },
    { name: 'PaymentITCase.java', runner: 'Maven Failsafe (phase integration-test — TI)', exp: 'Correspond au motif `**/*ITCase.java` → exécuté par Failsafe en phase `integration-test`.' },
    { name: 'AbstractGameTest.java', runner: 'Aucun des deux (ignoré car motif Abstract*)', exp: 'Surefire ignore explicitement `**/Abstract*.java` et `**/*Abstract.java`.' },
    { name: 'GameTestAbstract.java', runner: 'Aucun des deux (ignoré car motif *Abstract)', exp: 'Surefire ignore explicitement `**/*Abstract.java` et `**/Abstract*.java`.' },
  ];
  const f = pick(files);
  const { options, correctIndex } = buildOptions(f.runner, [
    'Maven Surefire (phase test — TU)',
    'Maven Failsafe (phase integration-test — TI)',
    'Aucun des deux (ignoré car motif Abstract*)',
    'Aucun des deux (ignoré car motif *Abstract)',
    'Exécuté deux fois : par Surefire ET par Failsafe',
    'Exécuté uniquement pendant la phase deploy',
  ]);
  return {
    id: `gl-proc-mvn-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'g2',
    question: `Dans \`src/test/java\`, quel plugin Maven exécute automatiquement la classe \`${f.name}\` par défaut ?`,
    options,
    correctIndex,
    explanation: f.exp,
    difficulty: 'moyen',
    isProcedural: true,
  };
}

function genCodingAndUmlQuestion(): GlQuizQuestion {
  return pick([genUmlJcfQuestion, genLoggingThresholdQuestion, genMavenPluginQuestion])();
}

/* 4. Preconditions de Refactoring Java (TD 3.4) (g3) */
function genRefactoringPreconditionQuestion(): GlQuizQuestion {
  const ops: {
    op: string;
    correct: string;
    wrong: string[];
    explanation: string;
  }[] = [
    {
      op: 'addInstanceField(B, f)',
      correct: 'Aucun champ du même nom n’existe déjà dans B, et l’ajout ne masque aucun champ hérité de A utilisé dans B, C ou D (sans changer la résolution de nom)',
      wrong: [
        'Le champ f doit déjà être utilisé dans toutes les méthodes de B',
        'La classe A doit obligatoirement être une interface',
        'Les classes sœurs E et F ne doivent avoir aucun champ',
        'Le champ f doit être déclaré static final',
      ],
      explanation: 'Ajouter un champ `f` dans `B` ne doit ni provoquer de doublon dans `B`, ni masquer (`shadowing`) un champ hérité de `A` auquel `B`, `C` ou `D` faisaient référence sans `super.`.',
    },
    {
      op: 'rename(f, newName) sur un champ f de B',
      correct: 'newName est un identifiant Java valide, aucun champ de B ne s’appelle déjà newName, et renommer f ne masque ni ne crée d’ambiguïté dans B, C, D ou leurs appelants',
      wrong: [
        'Le champ f ne doit être utilisé nulle part dans le programme',
        'Toutes les classes du projet doivent être renommées en même temps',
        'newName doit obligatoirement commencer par le préfixe Do-',
        'Le champ f doit être privé et non utilisé dans C et D',
      ],
      explanation: 'Le renommage met à jour toutes les références accessibles à `f` ; il exige l’absence de collision dans `B` et d’ombrage/capture de variable dans `B` et ses sous-classes `C, D`.',
    },
    {
      op: 'delete(B, f) (supprimer un champ f de B)',
      correct: 'f est déclaré dans B et n’est référencé nulle part (ni dans B, ni dans C/D, ni par d’autres classes, ni via réflexion)',
      wrong: [
        'f doit être présent dans les classes sœurs E et F',
        'f doit être initialisé à null dans le constructeur de B',
        'La super-classe A doit déclarer un champ du même nom',
        'B ne doit avoir aucune sous-classe',
      ],
      explanation: 'Slide 10 & TD 3.4.1 : précondition absolue de suppression — aucune référence vivante à `f` dans le programme.',
    },
    {
      op: 'pullUp(B, f) (remonter un champ f de B vers sa super-classe A)',
      correct: 'B a une super-classe A modifiable, A n’a pas déjà de champ du même nom, le déplacement ne crée pas de conflit/masquage dans les sœurs E et F, et la visibilité dans A préserve tous les accès',
      wrong: [
        'Les classes C et D doivent être supprimées avant l’opération',
        'f ne doit être utilisé dans aucune méthode de B',
        'f doit être converti en méthode abstraite dans A',
        'A doit hériter de B',
      ],
      explanation: 'Remonter `f` dans `A` le rend hérité par `E` et `F` : il faut vérifier l’absence de collision/shadowing dans `A`, `E`, `F`, et ajuster la visibilité si `f` était `private` dans `B` (passer au moins `protected`).',
    },
    {
      op: 'pullUpMethod(B, m) (remonter une méthode m de B vers sa super-classe A)',
      correct: 'A n’a pas de méthode de signature incompatible, tous les champs/méthodes utilisés par m sont accessibles depuis A (ou également remontés/abstraits dans A), et cela ne casse pas les redéfinitions dans E et F',
      wrong: [
        'La méthode m ne doit avoir aucun paramètre',
        'm doit être une méthode static privée',
        'm ne doit être appelée par aucune classe cliente',
        'B doit être déclarée final',
      ],
      explanation: 'Une méthode remontée dans `A` ne peut plus accéder aux membres privés/spécifiques de `B` ; et si `E` ou `F` définissent déjà une méthode de même signature, il y a risque de conflit ou changement de liaison dynamique !',
    },
    {
      op: 'pushDownMethod(B, m) (descendre une méthode m de B vers ses filles C et D)',
      correct: 'Aucune méthode de B (ni aucun client manipulant une référence de type statique B) n’appelle m, et C/D ne possèdent pas déjà une définition incompatible (attention aussi aux appels `super.m()`)',
      wrong: [
        'A doit déclarer m comme abstraite',
        'Les classes sœurs E et F doivent appeler B.m()',
        'm doit être un constructeur',
        'C et D ne doivent avoir aucun champ',
      ],
      explanation: 'Si un client appelle `b.m()` sur une variable de type `B` (ou si une autre méthode de `B` appelle `this.m()`), descendre `m` uniquement dans `C` et `D` casserait la compilation.',
    },
    {
      op: 'moveMethod(B, m, D) (déplacer une méthode m de B vers une autre classe D)',
      correct: 'D ne possède pas de méthode de signature conflictuelle, B dispose d’une référence/accès vers D (ou en reçoit une en paramètre), et tous les membres de B utilisés par m restent accessibles (via paramètre/getters)',
      wrong: [
        'D doit obligatoirement être la super-classe directe de B',
        'B doit être supprimée juste après le déplacement',
        'm ne peut pas être appelée par une méthode de délégation dans B',
        'D doit implémenter Iterator',
      ],
      explanation: 'Pour déplacer `m` vers `D`, `m` doit pouvoir accéder aux données de `B` dont elle dépend (en passant `B` en paramètre ou en déplaçant aussi ces champs) et `B` peut garder une délégation `d.m(...)`.',
    },
  ];

  const o = pick(ops);
  const { options, correctIndex } = buildOptions(o.correct, o.wrong);
  return {
    id: `gl-proc-ref-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'g3',
    question: `TD 3.4 (hiérarchie A ← {E, B, F}, B ← {C, D}) — Quelle est une précondition clé de \`${o.op}\` en Java ?`,
    options,
    correctIndex,
    explanation: o.explanation,
    difficulty: 'examen',
    isProcedural: true,
  };
}

function genDoubleDispatchQuestion(): GlQuizQuestion {
  const pairs: { decl: string; inst: string; out: string; exp: string }[] = [
    {
      decl: 'Graphic x = new Shape();',
      inst: 'd.display(x);',
      out: 'Displaying a Graphic',
      exp: 'Le type STATIQUE de `x` est `Graphic` : Java choisit la surcharge `display(Graphic)` à la compilation !',
    },
    {
      decl: 'Shape x = new Shape();',
      inst: 'd.display(x);',
      out: 'Displaying a Shape',
      exp: 'Le type STATIQUE de `x` est `Shape` : Java choisit la surcharge la plus spécifique `display(Shape)`.',
    },
    {
      decl: 'Graphic x = new Shape();',
      inst: 'System.out.println(x.toString());',
      out: 'Shape',
      exp: 'Ici `x` est le RECEVEUR de `toString()` : Java utilise son type DYNAMIQUE (`Shape`), donc `Shape.toString()` renvoie `"Shape"` !',
    },
    {
      decl: 'Money a = new SingleMoney(10, "EUR"); Money b = new MoneyBag(...);',
      inst: 'Dans SingleMoney.add(Money amount), quel 2e appel effectue le Double Dispatch ?',
      out: 'return amount.addSingleMoney(this);',
      exp: 'On connaît `this` (`SingleMoney`), donc on inverse les rôles : `amount` devient receveur et appelle `addSingleMoney(this)` → atterrit dans `MoneyBag.addSingleMoney` !',
    },
  ];
  const p = pick(pairs);
  const { options, correctIndex } = buildOptions(p.out, [
    'Displaying a Graphic',
    'Displaying a Shape',
    'Shape',
    'Graphic',
    'return amount.addSingleMoney(this);',
    'return amount.addMoneyBag(this);',
    'Erreur de compilation (appel ambigu)',
  ]);
  return {
    id: `gl-proc-dd-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'g6',
    question: `Trace Java (Simple vs Double Dispatch) : avec \`Shape extends Graphic\`, quel est le résultat / l’appel attendu ?`,
    code: `${p.decl}\n// ${p.inst}`,
    options,
    correctIndex,
    explanation: p.exp,
    difficulty: 'examen',
    isProcedural: true,
  };
}

function genJunitCountQuestion(): GlQuizQuestion {
  const nTests = randInt(2, 6);
  const nValues = randInt(3, 5);
  if (Math.random() < 0.5) {
    const correct = `${nTests} fois (une fois avant chaque méthode @Test)`;
    const { options, correctIndex } = buildOptions(correct, [
      '1 seule fois avant toute la classe de test',
      `${nTests * 2} fois (avant et après chaque @Test)`,
      '0 fois (il faut l’appeler manuellement)',
      `${nTests + 1} fois`,
    ]);
    return {
      id: `gl-proc-ju-${Date.now()}-${randInt(100, 999)}`,
      moduleId: 'g2',
      question: `Une classe JUnit 5 possède 1 méthode \`@BeforeEach void setup()\` et ${nTests} méthodes \`@Test\`. Combien de fois \`setup()\` s’exécute-t-elle ?`,
      options,
      correctIndex,
      explanation: `JUnit 5 exécute \`@BeforeEach\` → \`@Test\` → \`@AfterEach\` pour chaque cas de test individuellement, donc exactement ${nTests} fois.`,
      difficulty: 'facile',
      isProcedural: true,
    };
  }
  const correct = `${nValues} fois (une exécution par valeur du @ValueSource, avec @BeforeEach avant chacune)`;
  const { options, correctIndex } = buildOptions(correct, [
    '1 seule fois avec un tableau contenant toutes les valeurs',
    '0 fois sauf si la JVM a -ea',
    `${nValues + 1} fois`,
    '2 fois (bornes min et max uniquement)',
  ]);
  return {
    id: `gl-proc-jp-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'g2',
    question: `Une méthode \`@ParameterizedTest\` est annotée \`@ValueSource(ints = { ... })\` avec ${nValues} entiers. Combien de fois JUnit 5 exécute-t-il cette méthode ?`,
    options,
    correctIndex,
    explanation: `Slide 41 Tests Logiciels : JUnit exécute la méthode annotée \`@ParameterizedTest\` une fois pour chaque valeur fournie (${nValues} fois), sans boucle dans le test.`,
    difficulty: 'facile',
    isProcedural: true,
  };
}

function genFlyweightCacheQuestion(): GlQuizQuestion {
  const val = pick([-5, 0, 42, 128, 255, 256, 512]);
  const inCache = val >= 0 && val <= 255;
  const correct = inCache
    ? `true : ${val} appartient au cache [0..255], donc valueOf(${val}) renvoie la MÊME instance partagée`
    : `false : ${val} est hors du cache [0..255], donc chaque appel à valueOf(${val}) crée une nouvelle instance`;
  const { options, correctIndex } = buildOptions(correct, [
    inCache
      ? `false : ${val} est hors du cache [0..255], donc chaque appel à valueOf(${val}) crée une nouvelle instance`
      : `true : ${val} appartient au cache [0..255], donc valueOf(${val}) renvoie la MÊME instance partagée`,
    'Une NullPointerException est levée',
    'Erreur de compilation car == ne s’applique pas aux objets',
    'true uniquement avec l’option java -ea',
  ]);
  return {
    id: `gl-proc-fw-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'g4',
    question: `TD 3.2.4 (\`ImmutableInt\` avec cache Flyweight sur \`0..255\`) : que vaut \`ImmutableInt.valueOf(${val}) == ImmutableInt.valueOf(${val})\` ?`,
    options,
    correctIndex,
    explanation: inCache
      ? `Comme ${val} ∈ [0, 255], les deux appels retournent exactement la même référence du tableau statique \`CACHE[${val}]\`, donc \`==\` vaut \`true\`.`
      : `Comme ${val} ∉ [0, 255], \`valueOf(${val})\` exécute \`new ImmutableInt(${val})\` à chaque appel → deux objets distincts en mémoire, donc \`==\` vaut \`false\` (mais \`.equals()\` vaut \`true\`).`,
    difficulty: 'moyen',
    isProcedural: true,
  };
}

function genStructuralPatternQuestion(): GlQuizQuestion {
  const items: { prompt: string; answer: string; wrong: string[]; exp: string }[] = [
    {
      prompt: 'Tu dois représenter une arborescence de fichiers/dossiers (`SingleFile`, `Folder`) traitée uniformément par `move()` et `size()`. Quel patron appliques-tu ?',
      answer: 'Composite',
      wrong: ['Décorateur', 'Façade', 'Flyweight', 'Proxy', 'Abstract Factory'],
      exp: 'Hiérarchie arborescente partie-tout manipulée uniformément = patron Composite (ex. File/Folder, Graphics/Picture, java.awt.Container).',
    },
    {
      prompt: 'Tu dois ajouter dynamiquement compression, chiffrement ou synchronisation (`Collections.synchronizedCollection`) à un flux ou une collection existante. Quel patron appliques-tu ?',
      answer: 'Décorateur',
      wrong: ['Composite', 'Façade', 'Flyweight', 'Template Method', 'Abstract Factory'],
      exp: 'Empiler dynamiquement des comportements sur un objet de même interface = Décorateur (`FilterInputStream`, `SizeLimitedList`).',
    },
    {
      prompt: 'Un client appelle des méthodes sur un objet situé dans une autre JVM distante via Java RMI (`Stub` / `Skeleton`). Quel patron est à l’œuvre ?',
      answer: 'Proxy (distant)',
      wrong: ['Façade', 'Flyweight', 'Décorateur', 'Itérateur interne', 'Template Method'],
      exp: 'Java RMI est l’exemple canonique du Proxy distant : le `Stub` local représente l’objet distant de façon transparente.',
    },
    {
      prompt: 'Tu veux exposer un point d’entrée simple `Compiler.compile()` devant 15 classes internes (`Scanner`, `Parser`, `CodeGenerator`, …) pour réduire le couplage. Quel patron ?',
      answer: 'Façade',
      wrong: ['Composite', 'Décorateur', 'Proxy de protection', 'Flyweight', 'Itérateur'],
      exp: 'Une Façade fournit une interface unique simplifiée vers un sous-système complexe (sans empêcher techniquement l’accès direct).',
    },
  ];
  const s = pick(items);
  const { options, correctIndex } = buildOptions(s.answer, s.wrong);
  return {
    id: `gl-proc-str-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'g5',
    question: s.prompt,
    options,
    correctIndex,
    explanation: s.exp,
    difficulty: 'moyen',
    isProcedural: true,
  };
}

function genSingletonQuestion(): GlQuizQuestion {
  const items: { prompt: string; answer: string; wrong: string[]; exp: string }[] = [
    {
      prompt: 'Comment implémenter un Singleton Java à la fois paresseux (lazy) ET sûr en multithread sans `synchronized` ?',
      answer: 'Avec une classe interne statique porteuse (`private static class Holder { public static final Singleton instance = new Singleton(); }`)',
      wrong: [
        'Avec un simple `if (instance == null) instance = new Singleton();` non synchronisé',
        'Avec une variable globale publique `public static Singleton s;` et constructeur public',
        'En héritant de `java.util.AbstractList`',
        'En ajoutant `@BeforeEach` sur le constructeur',
      ],
      exp: 'Cours 4.1 (slide 10) : la classe interne `Holder` n’est chargée par la JVM qu’au premier appel de `getInstance()`, de manière thread-safe.',
    },
    {
      prompt: 'Dans quel langage parmi ceux du Cours 4.1 déclare-t-on un Singleton natif via `object Logger:` ?',
      answer: 'Scala (alors que Ruby utilise `include Singleton` et Groovy `@Singleton`)',
      wrong: [
        'Ruby (alors que Scala utilise `@Singleton`)',
        'Groovy (alors que Ruby utilise `object Logger:`)',
        'Java 8 (mot-clé natif `object`)',
        'C++ (via `friend object`)',
      ],
      exp: 'Slide 7 Singleton : Scala = `object Logger:` ; Ruby = `require \'singleton\'` + `include Singleton` (`Config.instance`) ; Groovy = `@Singleton` (`Util.instance`).',
    },
    {
      prompt: 'Lequel de ces problèmes est l’un des 4 inconvénients officiels du patron Singleton (Cours 4.1, slide 6) ?',
      answer: 'Enfreint SRP, peut masquer une mauvaise conception, risque de créations multiples en multithread et rend les clients difficiles à tester',
      wrong: [
        'Empêche totalement de faire varier le nombre d’instances par la suite',
        'Est moins flexible que des méthodes statiques de classe',
        'Pollue l’espace de noms avec davantage de variables globales',
        'Empêche d’utiliser un constructeur privé',
      ],
      exp: 'Slide 6 Singleton : les 4 inconvénients sont SRP violé, couplage/mauvaise conception masquée, multithread naïf et contrôlabilité/testabilité réduite.',
    },
  ];
  const s = pick(items);
  const { options, correctIndex } = buildOptions(s.answer, s.wrong);
  return {
    id: `gl-proc-sgl-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'g4',
    question: s.prompt,
    options,
    correctIndex,
    explanation: s.exp,
    difficulty: 'moyen',
    isProcedural: true,
  };
}

function genStrategyNullQuestion(): GlQuizQuestion {
  const items: { prompt: string; answer: string; wrong: string[]; exp: string }[] = [
    {
      prompt: 'Tu conçois `SortedList` devant interchanger dynamiquement `BubbleSort`, `QuickSort` et `MergeSort` pendant l’exécution. Quel patron appliques-tu ?',
      answer: 'Stratégie (Strategy)',
      wrong: ['Objet nul (Null Object)', 'Singleton', 'Façade', 'Composite', 'Proxy virtuel'],
      exp: 'Cours 4.2 : encapsuler une famille d’algorithmes interchangeables à l’exécution = patron Stratégie (`Comparator`, `HttpServlet`).',
    },
    {
      prompt: 'Dans le JDK / JEE, quels deux couples illustrent le patron Stratégie dans le Cours 4.2 ?',
      answer: 'Collections + java.util.Comparator, et HttpServlet + HttpServletRequest / HttpServletResponse',
      wrong: [
        'Collections.EMPTY_LIST + AbstractList',
        'InputStream + FilterInputStream',
        'Executor + Runnable',
        'UnicastRemoteObject + RemoteObject_Stub',
      ],
      exp: 'Slides 8–9 Stratégie : `Collections` (context) + `Comparator` (strategy), et `HttpServlet` (context) + `HttpServletRequest`/`HttpServletResponse` (strategy).',
    },
    {
      prompt: 'Un `Service` détient un collaborateur facultatif `[0,1] log : Log` et répète `if (log != null)` partout. Quel patron fournit un substitut typé qui « ne fait rien » ?',
      answer: 'Objet nul (Null Object — souvent combiné avec Singleton)',
      wrong: ['Proxy de protection', 'Template Method', 'Double Dispatch', 'Abstract Factory', 'Composite'],
      exp: 'Cours 4.3 : l’Objet nul fournit une valeur nulle typée (`NullLog`, `NullCustomer`, OpenJDK `Collections.EMPTY_LIST`) évitant les tests `null`.',
    },
    {
      prompt: 'Quelle limitation importante caractérise le patron Objet nul (Cours 4.3, slide 6) ?',
      answer: 'Un objet nul reste toujours un collaborateur nul et ne peut pas se transformer ultérieurement en collaborateur réel',
      wrong: [
        'Il interdit d’utiliser le patron Singleton pour l’objet nul',
        'Il oblige les clients à ajouter encore plus de tests `if (x != null)`',
        'Il ne peut jamais servir de Stratégie ou d’État particulier',
        'Il impose d’utiliser des templates C++',
      ],
      exp: 'Slide 6 Objet nul : un objet nul ne peut pas devenir un collaborateur réel ; de plus, il peut falloir une classe nulle par classe abstraite.',
    },
  ];
  const s = pick(items);
  const { options, correctIndex } = buildOptions(s.answer, s.wrong);
  return {
    id: `gl-proc-stn-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'g6',
    question: s.prompt,
    options,
    correctIndex,
    explanation: s.exp,
    difficulty: 'moyen',
    isProcedural: true,
  };
}

function genEvolutionQuestion(): GlQuizQuestion {
  const items: { prompt: string; answer: string; wrong: string[]; exp: string }[] = [
    {
      prompt: 'Une équipe modifie un progiciel pour intégrer un nouveau taux de TVA et une fusion bancaire. Quel type de maintenance est-ce ?',
      answer: 'Maintenance adaptative (branche Amélioration, ~20–25 %)',
      wrong: [
        'Maintenance corrective (branche Correction, ~20 %)',
        'Maintenance préventive (branche Correction, ~5 %)',
        'Maintenance perfective (branche Amélioration, ~50–55 %)',
        'Retrait du service (ISO 14764)',
      ],
      exp: 'Cours 3 (slide 21) : s’adapter à un changement de l’environnement (lois, taxes, rachat, OS/BD) = maintenance adaptative.',
    },
    {
      prompt: 'Des clients demandent une interface plus ergonomique, de meilleures performances et une option d’export supplémentaire. Quel type de maintenance et quelle part pèse-t-il ?',
      answer: 'Maintenance perfective — part majoritaire (~50–55 % de l’effort total)',
      wrong: [
        'Maintenance corrective (~20 %)',
        'Maintenance préventive (~5 %)',
        'Maintenance adaptative (~20–25 %)',
        'Rétro-ingénierie uniquement',
      ],
      exp: 'Cours 3 (slide 21) : la maintenance perfective représente ~50–55 % de toute la maintenance (plus de la moitié !).',
    },
    {
      prompt: 'Un développeur refactorise un module sans bug apparent pour réduire sa complexité et faciliter les futures évolutions. Quel type de maintenance ?',
      answer: 'Maintenance préventive (branche Correction, ~5 %)',
      wrong: [
        'Maintenance corrective (~20 %)',
        'Maintenance adaptative (~20–25 %)',
        'Maintenance perfective (~50–55 %)',
        'Évolution dynamique',
      ],
      exp: 'Cours 3 (slide 21) : prévenir les futurs défauts en améliorant modularité, testabilité et maintenabilité = maintenance préventive (~5 %).',
    },
    {
      prompt: 'On double le nombre de développeurs sur un gros système de type E, mais le rythme de livraison reste quasiment constant. Quelle loi de Lehman s’illustre ?',
      answer: '4e loi : Conservation de la stabilité organisationnelle',
      wrong: [
        '1re loi : Changement continu',
        '2e loi : Complexité croissante',
        '6e loi : Croissance continue',
        '7e loi : Dégradation de la qualité',
      ],
      exp: 'Cours 3 (slide 16) : l’ajout de ressources accroît la communication, les réunions et la formation → le rythme reste approximativement constant (4e loi).',
    },
    {
      prompt: 'Sur un système de type E, le couplage et la complexité cyclomatique augmentent à chaque version car aucun refactoring n’est financé. Quelle loi de Lehman ?',
      answer: '2e loi : Complexité croissante',
      wrong: [
        '3e loi : Autorégulation',
        '4e loi : Conservation de la stabilité organisationnelle',
        '5e loi : Conservation de la familiarité',
        '8e loi : Système à rétroaction',
      ],
      exp: 'Cours 3 (slide 15) : sans investissement explicite pour simplifier l’architecture, la complexité augmente inexorablement (2e loi).',
    },
    {
      prompt: 'Que conclut l’étude de 2009 appliquant les 8 lois de Lehman aux projets Open Source ?',
      answer: 'Les 4 premières lois sont confirmées, mais pas les 4 suivantes',
      wrong: [
        'Toutes les 8 lois sont intégralement confirmées',
        'Aucune des 8 lois n’est confirmée en Open Source',
        'Seules les lois 5 à 8 sont confirmées',
        'Seule la 8e loi (rétroaction) est confirmée',
      ],
      exp: 'Cours 3 (slide 19) : l’étude Open Source 2009 confirme les lois 1 à 4 (changement continu, complexité croissante, autorégulation, stabilité organisationnelle), pas les lois 5 à 8.',
    },
    {
      prompt: 'Quel outil est cité en Cours 3 pour la phase de rétro-ingénierie (extraire un modèle abstrait depuis du code legacy) lors d’une Réingénierie ?',
      answer: 'Eclipse MoDisco (suivi de l’ingénierie directe pour reconstruire le nouveau système)',
      wrong: [
        'Code City (qui est un outil de visualisation de métriques)',
        'Maven Failsafe',
        'Google Truth',
        'JFlex',
      ],
      exp: 'Slides 27–28 : Réingénierie = Rétro-ingénierie (ex. Eclipse MoDisco) + Ingénierie directe.',
    },
    {
      prompt: 'Dans la norme ISO/IEC 14764:2006, à quelle activité appartient l’exécution des tests de non-régression après codage de la correction ?',
      answer: 'Activité 3 : Mise en œuvre de la modification (entre l’Analyse #2 et la Revue/Acceptation #4)',
      wrong: [
        'Activité 1 : Mise en place du processus',
        'Activité 5 : Migration',
        'Activité 6 : Retrait du service',
        'Hors norme ISO/IEC 14764',
      ],
      exp: 'Slides 32–39 : 1. Mise en place → 2. Analyse (reproduire TDD, estimer, autoriser) → 3. Mise en œuvre (+ non-régression) → 4. Revue/Acceptation → 5. Migration → 6. Retrait.',
    },
  ];
  const s = pick(items);
  const { options, correctIndex } = buildOptions(s.answer, s.wrong);
  return {
    id: `gl-proc-evo-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'g7',
    question: s.prompt,
    options,
    correctIndex,
    explanation: s.exp,
    difficulty: 'moyen',
    isProcedural: true,
  };
}

export function generateGlProceduralQuestion(moduleFilter: GlModuleId | 'all' = 'all'): GlQuizQuestion {
  if (moduleFilter === 'g1') return genLoggingThresholdQuestion();
  if (moduleFilter === 'g2') return pick([genMavenPluginQuestion, genJunitCountQuestion])();
  if (moduleFilter === 'g3') return pick([genCodeSmellQuestion, genRefactoringPreconditionQuestion])();
  if (moduleFilter === 'g4') return pick([genUmlJcfQuestion, genFlyweightCacheQuestion, genSingletonQuestion])();
  if (moduleFilter === 'g5') return genStructuralPatternQuestion();
  if (moduleFilter === 'g6') return pick([genDoubleDispatchQuestion, genStrategyNullQuestion])();
  if (moduleFilter === 'g7') return genEvolutionQuestion();

  const generators = [
    genPatternScenario,
    genCodeSmellQuestion,
    genCodingAndUmlQuestion,
    genRefactoringPreconditionQuestion,
    genDoubleDispatchQuestion,
    genJunitCountQuestion,
    genFlyweightCacheQuestion,
    genSingletonQuestion,
    genStructuralPatternQuestion,
    genStrategyNullQuestion,
    genEvolutionQuestion,
  ];
  return pick(generators)();
}

export function generateGlProceduralBatch(
  count: number,
  moduleFilter: GlModuleId | 'all' = 'all'
): GlQuizQuestion[] {
  const out: GlQuizQuestion[] = [];
  const seen = new Set<string>();
  let tries = 0;
  while (out.length < count && tries < count * 8) {
    tries++;
    const q = generateGlProceduralQuestion(moduleFilter);
    const key = `${q.question}|${q.code ?? ''}`;
    if (!seen.has(key)) {
      seen.add(key);
      out.push(q);
    }
  }
  return out;
}
