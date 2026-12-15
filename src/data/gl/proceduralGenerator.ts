import { GlModuleId, GlQuizQuestion } from '../../types';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function pick<T>(arr: T[]): T {
  return arr[randInt(0, arr.length - 1)];
}
function shuffle<T>(arr: T[]): T[] {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = randInt(0, i);
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}
function makeOptions(correct: string, distractors: string[]): { options: string[]; correctIndex: number } {
  const unique = Array.from(new Set(distractors.filter((d) => d !== correct))).slice(0, 3);
  const opts = shuffle([correct, ...unique]);
  return { options: opts, correctIndex: opts.indexOf(correct) };
}

/* =====================================================================
 * 1. LOGS & CODING TECHNIQUES (G1)
 * ===================================================================== */
function genQuickLogging(): GlQuizQuestion {
  const levels = ['SEVERE', 'WARNING', 'INFO', 'CONFIG', 'FINE', 'FINEST'];
  const thresholdIdx = randInt(1, 3);
  const threshold = levels[thresholdIdx];
  const msgIdx = randInt(0, levels.length - 1);
  const msg = levels[msgIdx];
  const logged = msgIdx <= thresholdIdx;
  const ans = logged ? `Oui (${msg} ≥ ${threshold})` : `Non (${msg} < ${threshold}, ignoré)`;
  const { options, correctIndex } = makeOptions(ans, [
    logged ? `Non (${msg} est ignoré)` : `Oui (${msg} est enregistré)`,
    'Cela lève une IllegalStateException',
    'Uniquement si -ea est activé',
  ]);
  return {
    id: `gl-proc-log-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'g1',
    difficulty: 'facile',
    question: `JDK Logger : seuil fixé à \`Level.${threshold}\`. Un message \`${msg}\` est-il enregistré ?`,
    options,
    correctIndex,
    explanation: `Hiérarchie JDK : SEVERE > WARNING > INFO > CONFIG > FINE > FINEST. Avec seuil ${threshold}, seuls les niveaux ≥ ${threshold} passent.`,
    isProcedural: true,
  };
}

/* =====================================================================
 * 2. TESTS, MAVEN & JUNIT (G2)
 * ===================================================================== */
function genQuickTests(): GlQuizQuestion {
  const scenarios = [
    {
      q: 'Quel plugin Maven exécute `OrderServiceTest.java` ?',
      ans: 'Maven Surefire (phase test)',
      wrong: ['Maven Failsafe (phase integration-test)', 'Aucun (ignoré)', 'Javadoc Plugin'],
      exp: 'Surefire exécute `*Test.java` et `Test*.java` ; Failsafe exécute `*IT.java`, `IT*.java`, `*ITCase.java`.',
    },
    {
      q: 'Quel plugin Maven exécute `PaymentGatewayIT.java` ?',
      ans: 'Maven Failsafe (phase integration-test)',
      wrong: ['Maven Surefire (phase test)', 'Aucun (ignoré)', 'JSpecify'],
      exp: 'Les suffixes `IT` / `ITCase` sont réservés aux tests d’intégration lancés par Failsafe.',
    },
    {
      q: 'Que fait Maven Surefire du fichier `AbstractRepositoryTest.java` ?',
      ans: 'Il l’ignore (classe abstraite)',
      wrong: ['Il l’exécute avant tous les autres', 'Il le passe à Failsafe', 'Il fait échouer le build'],
      exp: 'Surefire exclut automatiquement tout fichier contenant `Abstract`.',
    },
    {
      q: 'Une classe JUnit 5 a `@BeforeEach setup()` et 5 `@Test`. Combien d’appels à `setup()` ?',
      ans: '5 appels (1 avant chaque @Test)',
      wrong: ['1 seul appel', '10 appels', '0 appel'],
      exp: '`@BeforeEach` s’exécute avant chaque méthode `@Test` pour garantir l’isolation.',
    },
  ];
  const s = pick(scenarios);
  const { options, correctIndex } = makeOptions(s.ans, s.wrong);
  return {
    id: `gl-proc-tst-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'g2',
    difficulty: 'facile',
    question: s.q,
    options,
    correctIndex,
    explanation: s.exp,
    isProcedural: true,
  };
}

/* =====================================================================
 * 3. CODE SMELLS EXPRESS (G3)
 * ===================================================================== */
function genQuickSmell(): GlQuizQuestion {
  const items = [
    {
      symptom: '`order.getClient().getAddress().getCity()`',
      smell: 'Chaîne de messages (viole la Loi de Déméter)',
      exp: 'Le client traverse trop d’objets internes : violation directe de la Loi de Déméter.',
    },
    {
      symptom: 'Une classe qui ne contient que des champs et des getters/setters',
      smell: 'Data Class (Classe de données)',
      exp: 'Data Class (Lack of abstraction) : pas de comportement métier encapsulé avec les données.',
    },
    {
      symptom: 'Un groupe `(x, y, z)` passé ensemble dans 6 méthodes différentes',
      smell: 'Data Clumps (Groupes de données)',
      exp: 'Ces données devraient être regroupées dans un objet dédié (ex. `Point3D`).',
    },
    {
      symptom: 'Une méthode de `Facture` passe son temps à appeler les getters de `Client`',
      smell: 'Feature Envy (Envie de fonctionnalités)',
      exp: 'La méthode manipule surtout les données d’une autre classe → Move Method.',
    },
    {
      symptom: 'Une sous-classe hérite d’une classe mère mais n’utilise presque rien (viole LSP)',
      smell: 'Refused Bequest (Héritage refusé)',
      exp: 'Remplacer l’héritage abusif par de la composition/délégation.',
    },
    {
      symptom: 'Ajouter une sous-classe dans A oblige à en créer une jumelle dans B',
      smell: 'Hiérarchies d’héritage parallèles',
      exp: 'Fusionner les responsabilités via Move Method / Move Field.',
    },
    {
      symptom: 'Une variable calculée qui n’est jamais lue ni retournée',
      smell: 'Code mort (Dead Code)',
      exp: 'Le code mort nuit à la lisibilité et fausse la couverture de tests.',
    },
    {
      symptom: 'Créer 4 interfaces abstraites « au cas où un jour on changerait de BD »',
      smell: 'Généralité spéculative (viole YAGNI)',
      exp: 'Ne pas coder d’abstractions pour des besoins imaginaires (YAGNI).',
    },
  ];
  const s = pick(items);
  const allSmells = items.map((i) => i.smell);
  const { options, correctIndex } = makeOptions(s.smell, allSmells);
  return {
    id: `gl-proc-smell-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'g3',
    difficulty: 'facile',
    question: `Quel Code Smell reconnaît-on ici : ${s.symptom} ?`,
    options,
    correctIndex,
    explanation: s.exp,
    isProcedural: true,
  };
}

/* =====================================================================
 * 4. CREATION, IMMUABILITE & UML (G4)
 * ===================================================================== */
function genQuickCreationUml(): GlQuizQuestion {
  const items = [
    {
      q: 'Attribut UML `tags : String [*] {unique, unordered}` → quel type Java ?',
      ans: 'Set<String>',
      wrong: ['List<String>', 'Queue<String>', 'String[]'],
      exp: 'Unique + non ordonné = `Set<T>`.',
    },
    {
      q: 'Attribut UML `steps : Step [*] {nonunique, ordered}` → quel type Java ?',
      ans: 'List<Step>',
      wrong: ['Set<Step>', 'HashSet<Step>', 'Optional<Step>'],
      exp: 'Doublons autorisés + ordre préservé = `List<T>`.',
    },
    {
      q: 'Attribut UML `owner : User [0..1]` → quel type Java moderne ?',
      ans: 'Optional<User>',
      wrong: ['List<User>', 'Set<User>', 'User[]'],
      exp: 'Multiplicité `[0..1]` = présence facultative → `Optional<T>`.',
    },
    {
      q: 'Dans `ImmutableInt.valueOf(n)` (cache 0..255), `valueOf(42) == valueOf(42)` vaut :',
      ans: 'true (même instance partagée du cache Flyweight)',
      wrong: ['false (deux objets distincts)', 'Erreur de compilation', 'NullPointerException'],
      exp: '42 est dans [0..255] : le cache renvoie exactement la même référence.',
    },
    {
      q: 'Dans `ImmutableInt.valueOf(n)` (cache 0..255), `valueOf(500) == valueOf(500)` vaut :',
      ans: 'false (hors cache : deux new distincts)',
      wrong: ['true (toujours partagé)', 'Erreur de compilation', 'IllegalArgumentException'],
      exp: '500 est hors du cache [0..255] : `==` compare les références (`false`), tandis que `.equals()` renvoie `true`.',
    },
    {
      q: 'Quel langage intègre le Singleton via le mot-clé `object Logger` ?',
      ans: 'Scala',
      wrong: ['Java', 'Ruby', 'Groovy'],
      exp: 'Scala = `object`, Ruby = `include Singleton`, Groovy = `@Singleton`.',
    },
  ];
  const s = pick(items);
  const { options, correctIndex } = makeOptions(s.ans, s.wrong);
  return {
    id: `gl-proc-g4-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'g4',
    difficulty: 'facile',
    question: s.q,
    options,
    correctIndex,
    explanation: s.exp,
    isProcedural: true,
  };
}

/* =====================================================================
 * 5. PATRONS STRUCTURAUX & COMPORTEMENTAUX EXPRESS (G5 & G6)
 * ===================================================================== */
function genQuickPattern(moduleTarget: 'g5' | 'g6'): GlQuizQuestion {
  const g5Items = [
    {
      q: 'Manipuler uniformément un fichier et un dossier contenant d’autres dossiers :',
      ans: 'Composite',
      wrong: ['Décorateur', 'Façade', 'Proxy'],
      exp: 'Hiérarchie récursive partie-tout manipulée uniformément = Composite.',
    },
    {
      q: 'Empiler dynamiquement des options (chocolat, lait, chantilly) sur une boisson :',
      ans: 'Décorateur',
      wrong: ['Composite', 'Proxy virtuel', 'Façade'],
      exp: 'Ajouter dynamiquement des responsabilités en enveloppant un objet = Décorateur.',
    },
    {
      q: 'Offrir une méthode unique `Compiler.compile()` devant Scanner, Parser et CodeGenerator :',
      ans: 'Façade',
      wrong: ['Proxy', 'Décorateur', 'Composite'],
      exp: 'Point d’entrée unifié simplifiant un sous-système complexe = Façade.',
    },
    {
      q: 'Différer le chargement disque d’une image lourde jusqu’au premier appel `draw()` :',
      ans: 'Proxy virtuel',
      wrong: ['Façade', 'Décorateur', 'Flyweight'],
      exp: 'Contrôler/différer l’accès à un objet coûteux sous la même interface = Proxy virtuel.',
    },
    {
      q: 'Communiquer avec un objet distant via Stub (client) et Skeleton (serveur) en Java RMI :',
      ans: 'Proxy distant',
      wrong: ['Façade', 'Composite', 'Décorateur'],
      exp: 'Java RMI implémente un Proxy distant masquant le transport réseau.',
    },
  ];

  const g6Items = [
    {
      q: 'Changer dynamiquement l’algorithme de tri (`QuickSort`, `MergeSort`) d’une liste :',
      ans: 'Stratégie (Strategy)',
      wrong: ['Template Method', 'État (State)', 'Commande'],
      exp: 'Famille d’algorithmes interchangeables par composition = Stratégie.',
    },
    {
      q: 'Changer le comportement d’une `Connection` selon qu’elle est `Offline`, `Available` ou `Busy` :',
      ans: 'État (State)',
      wrong: ['Stratégie (Strategy)', 'Objet nul', 'Commande'],
      exp: 'Comportement dépendant de l’état interne + transitions = État.',
    },
    {
      q: 'Éliminer les `if (log != null)` grâce à une classe `NullLog` qui ne fait rien :',
      ans: 'Objet nul (Null Object)',
      wrong: ['Proxy', 'Stratégie', 'Itérateur'],
      exp: 'Substitut neutre partageant l’interface = Objet nul.',
    },
    {
      q: 'Définir le squelette fixe d’un algorithme et laisser les sous-classes redéfinir des crochets `do...()` :',
      ans: 'Template Method',
      wrong: ['Stratégie', 'Commande', 'Itérateur'],
      exp: 'Squelette fixe + étapes variables par héritage = Template Method.',
    },
    {
      q: 'Encapsuler des actions (`open`, `save`) en objets pour les rejouer en Macro ou faire Undo :',
      ans: 'Commande (Command)',
      wrong: ['Itérateur', 'État', 'Template Method'],
      exp: 'Réifier une requête en objet exécutable/annulable = Commande.',
    },
    {
      q: 'Parcourir une collection sans exposer sa structure interne (tableau, arbre, liste) :',
      ans: 'Itérateur (Iterator)',
      wrong: ['Commande', 'Stratégie', 'Double Dispatch'],
      exp: 'Parcours séquentiel découplé de la représentation = Itérateur.',
    },
  ];

  const s = pick(moduleTarget === 'g5' ? g5Items : g6Items);
  const { options, correctIndex } = makeOptions(s.ans, s.wrong);
  return {
    id: `gl-proc-${moduleTarget}-${Date.now()}-${randInt(100, 999)}`,
    moduleId: moduleTarget,
    difficulty: 'facile',
    question: `Quel patron de conception choisir ? ${s.q}`,
    options,
    correctIndex,
    explanation: s.exp,
    isProcedural: true,
  };
}

/* =====================================================================
 * 6. EVOLUTION LOGICIELLE EXPRESS (G7)
 * ===================================================================== */
function genQuickEvolution(): GlQuizQuestion {
  const items = [
    {
      q: 'Corriger un bug signalé en production après livraison :',
      ans: 'Maintenance corrective (~20 %)',
      wrong: ['Maintenance perfective (~50–55 %)', 'Maintenance adaptative (~20–25 %)', 'Maintenance préventive (~5 %)'],
      exp: 'Corriger un défaut post-livraison = maintenance corrective.',
    },
    {
      q: 'Intégrer un nouveau taux de TVA ou migrer vers une nouvelle version de PostgreSQL :',
      ans: 'Maintenance adaptative (~20–25 %)',
      wrong: ['Maintenance corrective (~20 %)', 'Maintenance perfective (~50–55 %)', 'Maintenance préventive (~5 %)'],
      exp: 'Évolution de l’environnement légal ou technique = maintenance adaptative.',
    },
    {
      q: 'Améliorer l’ergonomie et les performances à la demande des clients :',
      ans: 'Maintenance perfective (~50–55 %)',
      wrong: ['Maintenance corrective (~20 %)', 'Maintenance adaptative (~20–25 %)', 'Maintenance préventive (~5 %)'],
      exp: 'La maintenance perfective représente plus de la moitié de l’effort total.',
    },
    {
      q: 'Refactoriser un module sain pour faciliter les évolutions futures :',
      ans: 'Maintenance préventive (~5 %)',
      wrong: ['Maintenance corrective (~20 %)', 'Maintenance adaptative (~20–25 %)', 'Maintenance perfective (~50–55 %)'],
      exp: 'Prévenir la dégradation de la qualité interne = maintenance préventive.',
    },
    {
      q: 'Quelle part du temps de maintenance passe-t-on à lire et comprendre le code ?',
      ans: '40 % à 60 %',
      wrong: ['Moins de 5 %', '10 % à 15 %', '95 % à 100 %'],
      exp: 'Environ la moitié (40–60 %) du temps de maintenance consiste à comprendre le code existant.',
    },
  ];
  const s = pick(items);
  const { options, correctIndex } = makeOptions(s.ans, s.wrong);
  return {
    id: `gl-proc-evo-${Date.now()}-${randInt(100, 999)}`,
    moduleId: 'g7',
    difficulty: 'facile',
    question: s.q,
    options,
    correctIndex,
    explanation: s.exp,
    isProcedural: true,
  };
}

export function generateGlProceduralQuestion(moduleFilter: GlModuleId | 'all' = 'all'): GlQuizQuestion {
  if (moduleFilter === 'g1') return genQuickLogging();
  if (moduleFilter === 'g2') return genQuickTests();
  if (moduleFilter === 'g3') return genQuickSmell();
  if (moduleFilter === 'g4') return genQuickCreationUml();
  if (moduleFilter === 'g5') return genQuickPattern('g5');
  if (moduleFilter === 'g6') return genQuickPattern('g6');
  if (moduleFilter === 'g7') return genQuickEvolution();

  return pick([
    genQuickLogging,
    genQuickTests,
    genQuickSmell,
    genQuickCreationUml,
    () => genQuickPattern('g5'),
    () => genQuickPattern('g6'),
    genQuickEvolution,
  ])();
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
