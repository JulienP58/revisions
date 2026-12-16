import React from 'react';
import {
  Callout,
  ChapterTldr,
  CodeBlock,
  CourseBlock,
  KeyPointsList,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { Cloze } from '../../Cloze';

const TestCaseUmlSvg: React.FC = () => (
  <div className="rounded-2xl border border-pink-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950/70 p-4 overflow-x-auto">
    <p className="text-[11px] font-bold uppercase tracking-wider text-pink-700 dark:text-pink-400 mb-2">
      Schéma UML — Anatomie d’un cas de test dynamique (Slide 5)
    </p>
    <svg viewBox="0 0 600 210" className="w-full max-w-xl mx-auto h-auto">
      {/* TestSuite */}
      <rect x="20" y="80" width="120" height="50" rx="6" className="fill-rose-50 dark:fill-rose-950/50 stroke-rose-600" strokeWidth="1.6" />
      <text x="80" y="109" textAnchor="middle" className="fill-zinc-900 dark:fill-white font-mono text-xs font-bold">TestSuite</text>
      {/* Aggregation diamond TestSuite -> TestCase */}
      <polygon points="140,105 152,98 164,105 152,112" className="fill-white dark:fill-zinc-900 stroke-zinc-600 dark:stroke-zinc-400" strokeWidth="1.5" />
      <line x1="164" y1="105" x2="240" y2="105" className="stroke-zinc-600 dark:stroke-zinc-400" strokeWidth="1.5" />
      <text x="228" y="96" className="fill-zinc-500 font-mono text-xs font-bold">*</text>

      {/* TestCase */}
      <rect x="240" y="80" width="130" height="50" rx="6" className="fill-pink-100 dark:fill-pink-950/60 stroke-pink-600" strokeWidth="2" />
      <text x="305" y="109" textAnchor="middle" className="fill-pink-950 dark:fill-pink-100 font-mono text-xs font-bold">TestCase</text>

      {/* Composition -> Data (top) */}
      <polygon points="305,80 299,68 305,56 311,68" className="fill-zinc-700 dark:fill-zinc-300" />
      <line x1="305" y1="56" x2="305" y2="42" className="stroke-zinc-600 dark:stroke-zinc-400" strokeWidth="1.5" />
      <text x="316" y="52" className="fill-zinc-500 font-mono text-[11px] font-bold">1</text>
      <rect x="255" y="6" width="100" height="36" rx="6" className="fill-zinc-50 dark:fill-zinc-900 stroke-zinc-500" strokeWidth="1.4" />
      <text x="305" y="28" textAnchor="middle" className="fill-zinc-900 dark:fill-white font-mono text-xs font-bold">Data</text>

      {/* Composition -> Oracle (bottom) */}
      <polygon points="305,130 299,142 305,154 311,142" className="fill-zinc-700 dark:fill-zinc-300" />
      <line x1="305" y1="154" x2="305" y2="168" className="stroke-zinc-600 dark:stroke-zinc-400" strokeWidth="1.5" />
      <text x="316" y="164" className="fill-zinc-500 font-mono text-[11px] font-bold">1</text>
      <rect x="255" y="168" width="100" height="36" rx="6" className="fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-600" strokeWidth="1.4" />
      <text x="305" y="190" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 font-mono text-xs font-bold">Oracle</text>

      {/* Composition -> Script (right) */}
      <polygon points="370,105 382,99 394,105 382,111" className="fill-zinc-700 dark:fill-zinc-300" />
      <line x1="394" y1="105" x2="465" y2="105" className="stroke-zinc-600 dark:stroke-zinc-400" strokeWidth="1.5" />
      <text x="448" y="96" className="fill-zinc-500 font-mono text-[11px] font-bold">1</text>
      <rect x="465" y="80" width="115" height="50" rx="6" className="fill-sky-50 dark:fill-sky-950/40 stroke-sky-600" strokeWidth="1.4" />
      <text x="522" y="109" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 font-mono text-xs font-bold">Script</text>
    </svg>
  </div>
);

export const GlSheet2: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    <ChapterTldr
      subject="gl"
      what="Concevoir et automatiser des tests unitaires et d’intégration fiables (Given-When-Then, JUnit 5, tests paramétrés, TDD) pilotés par Maven (Surefire vs Failsafe)."
      why="Détecter les régressions automatiquement, localiser une faute instantanément (en exécutant le moins de code possible) et oser refactoriser sans rien casser."
      example="Un @ParameterizedTest avec @ValueSource(ints = {1700, 1800, 1900}) vérifie en 3 lignes que ces années séculaires ne sont pas bissextiles, sans boucle for dans le test."
    />

    {/* 01 : Anatomie & Règles d'or */}
    <SectionHeading
      id="g2-anatomie"
      num="01"
      title="Anatomie d’un test dynamique et règles d’or de conception"
      subtitle="Comprendre la structure d’un cas de test, la trame Given–When–Then, le flux unique et les trois garanties fondamentales."
    />

    <CourseBlock title="De quoi se compose un cas de test dynamique ?">
      <p>
        Contrairement à la relecture ou à l’analyse statique qui examinent le code source sans le lancer, le{' '}
        <strong>test dynamique</strong> consiste à exécuter le programme dans des conditions maîtrisées afin de vérifier
        que son comportement réel correspond au comportement spécifié. Comme l’illustre le diagramme UML ci-dessous, une
        suite de tests (<code className="font-mono">TestSuite</code>) agrège un nombre arbitraire de cas de test (
        <code className="font-mono">TestCase</code>).
      </p>
      <p>
        Chaque <code className="font-mono">TestCase</code> est lui-même composé de trois éléments indissociables : des{' '}
        <strong>données d’entrée</strong> (<code className="font-mono">Data</code>), un <strong>scénario d’exécution</strong>{' '}
        (<code className="font-mono">Script</code>) qui pilote le système testé, et un <strong>oracle</strong> (
        <code className="font-mono">Oracle</code>) chargé de décider automatiquement si le résultat observé est conforme
        au résultat attendu. Parce que les tests sont eux-mêmes du code source qu’il faudra relire et faire évoluer
        pendant toute la vie du projet, leur conception obéit à des règles d’ingénierie strictes.
      </p>
    </CourseBlock>

    <TestCaseUmlSvg />

    <div className="grid gap-4 md:grid-cols-2">
      <KeyPointsList
        title="Règles de conception des cas de test"
        items={[
          {
            lead: 'Tester des comportements plutôt que des méthodes',
            text: 'Un cas de test applique le principe de responsabilité unique : il valide un scénario métier précis plutôt que de vouloir vérifier tous les aspects d’une même méthode dans un bloc monolithique.',
          },
          {
            lead: '« Moins, c’est mieux »',
            text: 'Les tests constituent du code à maintenir sur le long terme ; ils doivent donc rester courts, simples et dépourvus de sophistication superflue.',
          },
          {
            lead: 'Nommage explicite',
            text: (
              <span>
                Le nom doit indiquer immédiatement ce qui est vérifié, soit selon le modèle{' '}
                <code className="font-mono text-xs">[MethodName]_[StateUnderTest]_[ExpectedBehavior]</code>, soit sous la
                forme d’une phrase métier lisible telle que{' '}
                <code className="font-mono text-xs">the_size_of_an_empty_list_is_zero</code>.
              </span>
            ),
          },
          {
            lead: 'Structure Given – When – Then',
            text: (
              <span>
                On sépare visuellement la préparation du contexte (<em>Given</em>), l’action exécutée (<em>When</em>) et
                la vérification finale (<em>Then</em>), en nommant explicitement les variables{' '}
                <code className="font-mono text-xs">actual</code> et <code className="font-mono text-xs">expected</code>.
              </span>
            ),
          },
          {
            lead: 'Au plus une assertion par test',
            text: 'Concentrer chaque test sur une unique vérification, assortie d’un message métier informatif, garantit qu’un échec identifie immédiatement le comportement rompu.',
          },
        ]}
      />

      <KeyPointsList
        title="Les 3 garanties fondamentales et la règle du flux unique"
        items={[
          {
            lead: 'Isolation',
            text: (
              <span>
                Un cas de test{' '}
                <Cloze active={cloze}>
                  ne doit dépendre d’aucun autre test ni de l’ordre dans lequel la suite est exécutée
                </Cloze>
                .
              </span>
            ),
          },
          {
            lead: 'Reproductibilité',
            text: (
              <span>
                Tant que le programme ne change pas,{' '}
                <Cloze active={cloze}>
                  l’exécution du test doit toujours produire exactement le même résultat
                </Cloze>
                .
              </span>
            ),
          },
          {
            lead: 'Atomicité',
            text: (
              <span>
                Un test{' '}
                <Cloze active={cloze}>
                  réussit ou échoue dans sa totalité, sans jamais laisser place à une réussite partielle
                </Cloze>
                .
              </span>
            ),
          },
          {
            lead: 'Flux d’exécution unique',
            text: (
              <span>
                Un test ne doit jamais contenir de branchement ou de boucle (<code className="font-mono text-xs">if</code>,{' '}
                <code className="font-mono text-xs">switch</code>, <code className="font-mono text-xs">for</code>,{' '}
                <code className="font-mono text-xs">while</code> ou <code className="font-mono text-xs">do</code>), sous
                peine d’introduire des bugs dans le test lui-même.
              </span>
            ),
          },
          {
            lead: 'Gestion stricte des exceptions',
            text: 'On ne capture que le type précis d’exception attendu par le scénario ; toutes les autres exceptions doivent se propager librement pour signaler une erreur inattendue.',
          },
        ]}
      />
    </div>

    {/* 02 : TU vs TI */}
    <SectionHeading
      id="g2-tu-ti"
      num="02"
      title="Tests Unitaires (TU) versus Tests d’Intégration (TI)"
      subtitle="Combiner vérification isolée et stratégies d’assemblage (Big Bang, Bottom-Up, Top-Down), tout en gardant conscience des limites du test."
    />

    <CourseBlock title="Tester les pièces séparément ne garantit pas qu’elles fonctionnent ensemble">
      <p>
        Les <strong>tests unitaires</strong> vérifient chaque unité logicielle (une méthode ou une classe) isolément :
        ils s’exécutent très rapidement et localisent un défaut au plus près de sa cause. Mais un logiciel réel résulte
        de la collaboration entre de nombreux modules. Deux composants parfaitement corrects pris séparément peuvent
        échouer lorsqu’on les assemble à cause d’un malentendu sur une interface, d’un format de données incompatible ou
        d’une transaction mal coordonnée.
      </p>
      <p>
        C’est le rôle des <strong>tests d’intégration</strong> : ils valident les interactions entre plusieurs unités
        assemblées. Pour éviter de tout brancher aveuglément d’un seul coup, on s’appuie généralement sur l’arbre de
        dépendances des modules afin de choisir entre trois stratégies d’intégration : l’approche <em>Big Bang</em>,
        l’approche ascendante (<em>Bottom-Up</em>) ou l’approche descendante (<em>Top-Down</em>).
      </p>
    </CourseBlock>

    <SheetTable
      headers={['Approche d’intégration', 'Principe de fonctionnement', 'Point d’attention']}
      rows={[
        [
          <strong>Big Bang</strong>,
          <Cloze active={cloze}>Toutes les unités du système sont assemblées et testées simultanément.</Cloze>,
          'Lorsque l’exécution échoue, le diagnostic est très difficile car la panne peut provenir de n’importe quel module ou lien.',
        ],
        [
          <strong>Ascendante (Bottom-Up)</strong>,
          <Cloze active={cloze}>
            On construit l’arbre de dépendances, on commence par intégrer les feuilles puis on remonte progressivement vers la racine.
          </Cloze>,
          'Les modules techniques de bas niveau sont fiabilisés en premier, mais l’interface de haut niveau n’est testée qu’en fin de parcours.',
        ],
        [
          <strong>Descendante (Top-Down)</strong>,
          <Cloze active={cloze}>
            On part de la racine applicative et l’on descend progressivement vers les feuilles de l’arbre de dépendances.
          </Cloze>,
          'Cette démarche nécessite souvent de créer des doublures ou des bouchons (mocks) pour simuler les modules feuilles qui ne sont pas encore disponibles.',
        ],
      ]}
    />

    <Callout type="method" title="Bonnes pratiques d’intégration et limites fondamentales du test (Slides 27 et 45)">
      <p>
        Dans la conduite d’un projet, il ne faut <strong>pas attendre</strong> la fin complète des tests unitaires pour
        commencer à écrire les tests d’intégration. Il faut toutefois <strong>séparer</strong> clairement les deux
        suites, exécuter les tests unitaires en premier (car ils sont plus rapides et plus précis) et{' '}
        <strong>conserver des journaux détaillés</strong> lors des tests d’intégration, où l’origine d’un échec est plus
        complexe à diagnostiquer.
      </p>
      <p>
        Enfin, il faut garder à l’esprit quatre <strong>limites incontournables</strong> du test logiciel : il est
        mathématiquement impossible de tester exhaustivement tous les états d’un programme non trivial ;{' '}
        <Cloze active={cloze}>
          <strong>les tests ne prouvent jamais l’absence de bugs</strong>
        </Cloze>{' '}
        (ils ne peuvent révéler que leur présence) ; les spécifications évoluent continuellement ; et maintenir les
        anciens tests à jour est tout aussi essentiel que d’en écrire de nouveaux.
      </p>
    </Callout>

    {/* 03 : Truth, JUnit 5 & Maven */}
    <SectionHeading
      id="g2-outils"
      num="03"
      title="Automatisation : Truth, JUnit 5 et Maven (Surefire / Failsafe)"
      subtitle="Exploiter l’API fluide de Truth, le cycle @BeforeEach / @Test / @AfterEach, @ParameterizedTest et les plugins Maven."
    />

    <CourseBlock title="Pourquoi l’automatisation repose sur un trio d’outils complémentaires">
      <p>
        Une suite de tests n’apporte une véritable sécurité lors des évolutions que si elle peut être relancée en une
        seule commande après chaque modification. En Java, cette automatisation s’appuie classiquement sur trois outils
        complémentaires. <strong>JUnit 5</strong> fournit le moteur d’exécution et garantit l’isolation grâce à son cycle
        de vie : la méthode annotée <code className="font-mono">@BeforeEach</code> est exécutée avant{' '}
        <em>chaque</em> méthode <code className="font-mono">@Test</code> (et avant chaque valeur d’un{' '}
        <code className="font-mono">@ParameterizedTest</code>), ce qui assure que chaque scénario repart d’un état neuf.
      </p>
      <p>
        <strong>Google Truth</strong> enrichit ensuite les assertions grâce à une syntaxe fluide (
        <code className="font-mono">assertThat(...)</code>) qui génère automatiquement des diagnostics précis en cas
        d’échec (par exemple <code className="font-mono">expected: two / but was: one</code>), évitant les échecs
        opaques d’un simple <code className="font-mono">assertTrue</code>. Enfin, <strong>Maven</strong> intègre
        l’exécution de ces tests directement dans le cycle de fabrication du logiciel en distinguant les tests unitaires
        des tests d’intégration via deux plugins dédiés : <strong>Surefire</strong> et <strong>Failsafe</strong>.
      </p>
    </CourseBlock>

    <WorkedExample
      title="JUnit 5 et Truth sur la classe Interval<T extends Comparable>"
      prompt={
        <span>
          Écrire une suite JUnit 5 pour <code className="font-mono">Interval(0, 10)</code> utilisant{' '}
          <code className="font-mono">@BeforeEach</code>, <code className="font-mono">@DisplayName</code> et{' '}
          <code className="font-mono">@ParameterizedTest</code> (<code className="font-mono">@ValueSource</code>), puis
          illustrer l’expressivité des assertions fluides de Google Truth sur des chaînes, listes, tables associatives et
          intervalles.
        </span>
      }
    >
      <p>
        Remarquez que <code className="font-mono">@ParameterizedTest</code> évite d’écrire une boucle{' '}
        <code className="font-mono">for</code> à l’intérieur d’un test (ce qui violerait la règle du flux unique) : JUnit
        5 exécute automatiquement chaque valeur de <code className="font-mono">@ValueSource</code> comme un cas de test
        isolé, précédé à chaque fois de <code className="font-mono">setup()</code>.
      </p>
      <CodeBlock
        label="IntervalTest.java (JUnit 5) + Truth"
        langColor="text-pink-200"
        code={`class IntervalTest {
    private Interval<Integer> interval_0_10;

    @BeforeEach // Exécutée AVANT CHAQUE @Test (et chaque valeur de @ParameterizedTest) !
    void setup() {
        interval_0_10 = new Interval<>(0, 10);
    }

    @ParameterizedTest
    @ValueSource(ints = {0, 5, 10})
    @DisplayName("An interval contains a number between its boundaries")
    void includes(int value) {
        assertTrue(interval_0_10.includes(value));
    }

    @ParameterizedTest
    @ValueSource(ints = {Integer.MIN_VALUE, -1, 11, Integer.MAX_VALUE})
    @DisplayName("An interval doesnt contain a number outside its boundaries")
    void outsideBoundaries(int value) {
        assertFalse(interval_0_10.includes(value));
    }
}

// Truth (https://truth.dev) : messages d'échec clairs (expected: two / but was: one)
assertThat("one").isEqualTo("two");
assertThat(aList).containsExactlyElementsIn(anotherList).inOrder();
assertThat(aMap).containsEntry("one", 1L);
assertThat(aComparable).isIn(Range.closed(1, 10));`}
      />
    </WorkedExample>

    <CourseBlock title="Séparation des tests dans Maven : conventions de Surefire et Failsafe">
      <p>
        Pour séparer proprement les tests unitaires rapides des tests d’intégration plus lourds (qui s’exécutent une fois
        l’archive packagée), Maven s’appuie sur des conventions de nommage strictes. Le plugin{' '}
        <strong>Surefire</strong> repère automatiquement les classes de tests unitaires pendant la phase{' '}
        <code className="font-mono">test</code>, en ignorant volontairement les classes abstraites. Le plugin{' '}
        <strong>Failsafe</strong> lance quant à lui les tests d’intégration pendant la phase{' '}
        <code className="font-mono">integration-test</code>, après le packaging, avant que la phase{' '}
        <code className="font-mono">verify</code> ne valide l’ensemble des résultats.
      </p>
    </CourseBlock>

    <SheetTable
      headers={['Plugin Maven', 'Phase du cycle', 'Dossier habituel', 'Motifs de fichiers inclus et ignorés']}
      monoCols={[1, 2, 3]}
      rows={[
        [
          <strong>Surefire (Tests Unitaires)</strong>,
          'test',
          'src/test/java',
          <Cloze active={cloze}>
            Inclut : **/Test*.java, **/*Test.java — Ignore : **/*Abstract.java, **/Abstract*.java
          </Cloze>,
        ],
        [
          <strong>Failsafe (Tests d’Intégration)</strong>,
          'integration-test',
          'src/test/java (ou src/main/it)',
          <Cloze active={cloze}>Inclut : **/IT*.java, **/*IT.java, **/*ITCase.java</Cloze>,
        ],
      ]}
    />

    <Callout type="tip" title="Cycle de construction Maven complet (Slide 43)">
      <p>
        Chaque phase englobe automatiquement toutes les phases précédentes ; remarquez que les tests unitaires s’exécutent
        avant l’empaquetage (<code className="font-mono">Package</code>), tandis que les tests d’intégration s’exécutent
        sur le produit empaqueté juste avant <code className="font-mono">Verify</code> :
      </p>
      <p className="font-mono text-xs sm:text-sm font-bold">
        Validate → Compile → <span className="text-rose-600 dark:text-rose-400">Test (Surefire)</span> → Package →{' '}
        <span className="text-rose-600 dark:text-rose-400">Integration Test (Failsafe)</span> → Verify → Deploy
      </p>
    </Callout>

    <MiniExercise
      title="Repérer les erreurs dans une classe de test Maven / JUnit 5"
      prompt={
        <div className="space-y-1.5">
          <p>
            Un étudiant crée le fichier <code className="font-mono">AbstractIntervalTest.java</code> contenant 4 méthodes
            annotées <code className="font-mono">@Test</code> et une méthode annotée{' '}
            <code className="font-mono">@BeforeEach</code>.
          </p>
          <p>1) Le plugin Maven Surefire va-t-il exécuter cette classe automatiquement ?</p>
          <p>
            2) Une fois le fichier renommé en <code className="font-mono">IntervalTest.java</code>, combien de fois la
            méthode <code className="font-mono">@BeforeEach</code> sera-t-elle appelée durant l’exécution de la classe ?
          </p>
        </div>
      }
      solution={
        <div className="space-y-2">
          <p>
            1) <strong>Non.</strong> Même si la classe n’était pas déclarée abstraite en Java, le plugin Surefire ignore
            automatiquement tout fichier correspondant aux motifs{' '}
            <code className="font-mono">**/Abstract*.java</code> et <code className="font-mono">**/*Abstract.java</code>.
          </p>
          <p>
            2) <strong>4 fois.</strong> Pour garantir l’isolation entre les scénarios, JUnit 5 déroule le cycle complet{' '}
            <code className="font-mono">@BeforeEach</code> → <code className="font-mono">@Test</code> →{' '}
            <code className="font-mono">@AfterEach</code> individuellement pour chacune des quatre méthodes de test.
          </p>
        </div>
      }
    />

    {/* 04 : TDD & Tests paramétrés JUnit 5 */}
    <SectionHeading
      id="g2-tdd-param"
      num="04"
      title="TDD (Red–Green–Refactor), Tests paramétrés JUnit 5 & Règles d’examen"
      subtitle="Cours TDD, Tutoriel JUnit 5 & Examen 2025-26 — Spécification exécutable, @ParameterizedTest et portée minimale."
    />

    <CourseBlock title="Définition d’une unité, règle « le moins de code possible » et TDD">
      <p>
        Une <strong>unité</strong> est la <strong>plus petite partie testable d’un logiciel</strong>. Un test unitaire
        efficace doit exécuter <strong>le moins de code possible</strong> : en cas d’échec, le domaine de recherche est
        réduit au minimum et la localisation de l’erreur est immédiate (question directe de l’Examen 2025-26).
      </p>
      <p>
        En <strong>TDD (Test-Driven Development)</strong>, on suit le mantra{' '}
        <Cloze active={cloze}>
          <strong>Red → Green → Refactor</strong>
        </Cloze>{' '}
        : (1) écrire un test unitaire qui décrit le comportement attendu et vérifier qu’il échoue (<em>Red</em>), (2)
        écrire juste assez de code pour le faire passer (<em>Green</em>, principe <strong>YAGNI</strong>), (3) nettoyer
        et refactoriser avec le filet de sécurité des tests de non-régression (<em>Refactor</em>). Sur du{' '}
        <strong>code patrimonial (legacy)</strong>, on écrit d’abord des tests de caractérisation pour vérifier sa
        compréhension avant toute modification.
      </p>
    </CourseBlock>

    <CodeBlock
      label="Tests paramétrés JUnit 5 (@ParameterizedTest, @ValueSource & @MethodSource)"
      langColor="text-sky-200"
      code={`@DisplayName("Années bissextiles valides (classes d’équivalence)")
@ParameterizedTest(name = "année : {0}")
@ValueSource(ints = { 1904, 1940, 1996, 2000, 2004 })
void testLeapYear(int year) {
    assertThat(Date.isLeapYear(year)).isTrue();
}

@ParameterizedTest
@MethodSource("nonLeapCenturyYears")
void testCenturyNotLeapYear(int year) {
    assertThat(Date.isLeapYear(year)).isFalse();
}
static IntStream nonLeapCenturyYears() { return IntStream.of(1700, 1800, 1900); }`}
    />

    <Callout type="exam" title="Checklist réflexe d’examen — Chapitre 2 (Tests, TDD, JUnit 5 & Maven)">
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Unité &amp; portée minimale :</strong> une unité = plus petite partie testable ; un TU exécute{' '}
          <strong>le moins de code possible</strong> pour localiser immédiatement la faute.
        </li>
        <li>
          <strong>3 propriétés (IRA) :</strong> <strong>Isolation</strong> (indépendant de l’ordre),{' '}
          <strong>Reproductibilité</strong> (résultat identique à code constant), <strong>Atomicité</strong> (réussit ou
          échoue entièrement).
        </li>
        <li>
          <strong>JUnit 5 &amp; Maven :</strong> <code>@ParameterizedTest</code> + <code>@ValueSource</code> /{' '}
          <code>@MethodSource</code> ; Surefire (<code>test</code>, <code>*Test.java</code>, ignore <code>*Abstract*</code>)
          vs Failsafe (<code>integration-test</code>, <code>*IT.java</code>).
        </li>
      </ul>
    </Callout>
  </div>
);
