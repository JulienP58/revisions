import React from 'react';
import {
  Callout,
  CodeBlock,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { Cloze } from '../../Cloze';

const TestCaseUmlSvg: React.FC = () => (
  <div className="rounded-2xl border border-pink-200/80 dark:border-slate-800 bg-white dark:bg-slate-950/70 p-4 overflow-x-auto">
    <p className="text-[11px] font-bold uppercase tracking-wider text-pink-700 dark:text-pink-400 mb-2">
      Schéma UML — Anatomie d’un cas de test dynamique (Slide 5)
    </p>
    <svg viewBox="0 0 600 210" className="w-full max-w-xl mx-auto h-auto">
      {/* TestSuite */}
      <rect x="20" y="80" width="120" height="50" rx="6" className="fill-rose-50 dark:fill-rose-950/50 stroke-rose-600" strokeWidth="1.6" />
      <text x="80" y="109" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-xs font-bold">TestSuite</text>
      {/* Aggregation diamond TestSuite -> TestCase */}
      <polygon points="140,105 152,98 164,105 152,112" className="fill-white dark:fill-slate-900 stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.5" />
      <line x1="164" y1="105" x2="240" y2="105" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.5" />
      <text x="228" y="96" className="fill-slate-500 font-mono text-xs font-bold">*</text>

      {/* TestCase */}
      <rect x="240" y="80" width="130" height="50" rx="6" className="fill-pink-100 dark:fill-pink-950/60 stroke-pink-600" strokeWidth="2" />
      <text x="305" y="109" textAnchor="middle" className="fill-pink-950 dark:fill-pink-100 font-mono text-xs font-bold">TestCase</text>

      {/* Composition -> Data (top) */}
      <polygon points="305,80 299,68 305,56 311,68" className="fill-slate-700 dark:fill-slate-300" />
      <line x1="305" y1="56" x2="305" y2="42" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.5" />
      <text x="316" y="52" className="fill-slate-500 font-mono text-[11px] font-bold">1</text>
      <rect x="255" y="6" width="100" height="36" rx="6" className="fill-slate-50 dark:fill-slate-900 stroke-slate-500" strokeWidth="1.4" />
      <text x="305" y="28" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-xs font-bold">Data</text>

      {/* Composition -> Oracle (bottom) */}
      <polygon points="305,130 299,142 305,154 311,142" className="fill-slate-700 dark:fill-slate-300" />
      <line x1="305" y1="154" x2="305" y2="168" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.5" />
      <text x="316" y="164" className="fill-slate-500 font-mono text-[11px] font-bold">1</text>
      <rect x="255" y="168" width="100" height="36" rx="6" className="fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-600" strokeWidth="1.4" />
      <text x="305" y="190" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 font-mono text-xs font-bold">Oracle</text>

      {/* Composition -> Script (right) */}
      <polygon points="370,105 382,99 394,105 382,111" className="fill-slate-700 dark:fill-slate-300" />
      <line x1="394" y1="105" x2="465" y2="105" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.5" />
      <text x="448" y="96" className="fill-slate-500 font-mono text-[11px] font-bold">1</text>
      <rect x="465" y="80" width="115" height="50" rx="6" className="fill-sky-50 dark:fill-sky-950/40 stroke-sky-600" strokeWidth="1.4" />
      <text x="522" y="109" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 font-mono text-xs font-bold">Script</text>
    </svg>
  </div>
);

export const GlSheet2: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 01 : Anatomie & Règles d'or */}
    <SectionHeading
      id="g2-anatomie"
      num="01"
      title="Anatomie d’un Test Dynamique & Règles d’or"
      subtitle="Critères de test, Given–When–Then, flux unique et les 3 garanties fondamentales."
    />

    <TestCaseUmlSvg />

    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
        <p className="font-bold text-slate-900 dark:text-white">Règles de conception des cas de test</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Tester les comportements, pas les méthodes</strong> (responsabilité unique : 1 test = 1 scénario).</li>
          <li><strong>« Moins, c’est mieux »</strong> : les tests sont du code à maintenir (courts, simples).</li>
          <li>Nommage : <code className="font-mono text-xs">[MethodName]_[StateUnderTest]_[ExpectedBehavior]</code> ou phrase métier (<code className="font-mono text-xs">the_size_of_an_empty_list_is_zero</code>).</li>
          <li>Structure <strong>Given – When – Then</strong> avec variables <code className="font-mono text-xs">actual</code> et <code className="font-mono text-xs">expected</code>.</li>
          <li><strong>Au plus 1 assertion</strong> par test avec un message métier informatif.</li>
        </ul>
      </div>

      <div className="rounded-2xl border border-rose-200/80 dark:border-slate-800 bg-rose-50/40 dark:bg-slate-950/50 p-4 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
        <p className="font-bold text-rose-800 dark:text-rose-300">Les 3 Garanties &amp; le Flux Unique</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>Isolation</strong> :{' '}
            <Cloze active={cloze}>ne dépend d’aucun autre test ni de l’ordre d’exécution</Cloze>.
          </li>
          <li>
            <strong>Reproductibilité</strong> :{' '}
            <Cloze active={cloze}>si le code ne change pas, toujours le même résultat</Cloze>.
          </li>
          <li>
            <strong>Atomicité</strong> :{' '}
            <Cloze active={cloze}>réussit ou échoue entièrement (pas de réussite partielle)</Cloze>.
          </li>
          <li>
            <strong>Flux d’exécution unique</strong> : JAMAIS de <code className="font-mono text-xs">if</code>,{' '}
            <code className="font-mono text-xs">switch</code>, <code className="font-mono text-xs">for</code>,{' '}
            <code className="font-mono text-xs">while</code> ou <code className="font-mono text-xs">do</code> !
          </li>
          <li><strong>Exceptions</strong> : ne capturer que le type attendu ; laisser les autres se propager.</li>
        </ul>
      </div>
    </div>

    {/* 02 : TU vs TI */}
    <SectionHeading
      id="g2-tu-ti"
      num="02"
      title="Tests Unitaires (TU) vs Tests d’Intégration (TI)"
      subtitle="Big Bang, Bottom-Up, Top-Down et limites fondamentales du test."
    />

    <SheetTable
      headers={['Approche d’intégration', 'Principe', 'Point d’attention']}
      rows={[
        [
          <strong>Big Bang</strong>,
          <Cloze active={cloze}>Toutes les unités sont testées simultanément</Cloze>,
          'Diagnostic difficile en cas d’échec.',
        ],
        [
          <strong>Ascendante (Bottom-Up)</strong>,
          <Cloze active={cloze}>Construire l’arbre de dépendances, partir des feuilles et remonter à la racine</Cloze>,
          'Les modules de bas niveau sont fiabilisés en premier.',
        ],
        [
          <strong>Descendante (Top-Down)</strong>,
          <Cloze active={cloze}>Partir de la racine et descendre vers les feuilles</Cloze>,
          'Nécessite souvent des doublures/mocks pour les feuilles pas encore prêtes.',
        ],
      ]}
    />

    <Callout type="method" title="Bonnes pratiques TI & Limites du test (Slides 27 & 45)">
      <p>
        • <strong>Ne pas attendre</strong> la fin complète des TU pour démarrer les TI ; <strong>séparer</strong> TU et
        TI et lancer les TU en premier ; <strong>tenir des logs</strong> (diagnostic plus dur en TI).
      </p>
      <p>
        • <strong>Limites</strong> : impossible de tester complètement un programme ;{' '}
        <Cloze active={cloze}><strong>les tests ne prouvent PAS l’absence de bugs</strong></Cloze> ; les spécifications
        évoluent toujours ; maintenir les anciens tests est aussi vital qu’en écrire de nouveaux.
      </p>
    </Callout>

    {/* 03 : Truth, JUnit 5 & Maven */}
    <SectionHeading
      id="g2-outils"
      num="03"
      title="Automatisation : Truth, JUnit 5 & Maven (Surefire / Failsafe)"
      subtitle="API fluide Truth, cycle @BeforeEach/@Test/@AfterEach, @ParameterizedTest et plugins Maven."
    />

    <WorkedExample
      title="JUnit 5 + Truth sur la classe Interval<T extends Comparable>"
      prompt="Écrire une suite JUnit 5 pour `Interval(0, 10)` avec `@BeforeEach`, `@DisplayName` et `@ParameterizedTest` (`@ValueSource`), puis comparer un échec d’assertion Java pur vs Truth."
    >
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

    <SheetTable
      headers={['Plugin Maven', 'Phase du cycle', 'Dossier', 'Motifs inclus / ignorés']}
      monoCols={[1, 2, 3]}
      rows={[
        [
          <strong>Surefire (TU)</strong>,
          'test',
          'src/test/java',
          <Cloze active={cloze}>
            Inclut : **/Test*.java, **/*Test.java — Ignore : **/*Abstract.java, **/Abstract*.java
          </Cloze>,
        ],
        [
          <strong>Failsafe (TI)</strong>,
          'integration-test',
          'src/test/java (ou src/main/it)',
          <Cloze active={cloze}>Inclut : **/IT*.java, **/*IT.java, **/*ITCase.java</Cloze>,
        ],
      ]}
    />

    <Callout type="tip" title="Cycle de construction Maven complet (Slide 43)">
      <p className="font-mono text-xs sm:text-sm font-bold">
        Validate → Compile → <span className="text-rose-600 dark:text-rose-400">Test (Surefire)</span> → Package →{' '}
        <span className="text-rose-600 dark:text-rose-400">Integration Test (Failsafe)</span> → Verify → Deploy
      </p>
    </Callout>

    <MiniExercise
      title="Repérer les erreurs dans une classe de test Maven / JUnit 5"
      prompt={
        <p>
          Un étudiant crée <code className="font-mono">AbstractIntervalTest.java</code> contenant 4 méthodes{' '}
          <code className="font-mono">@Test</code> et une méthode <code className="font-mono">@BeforeEach</code>.<br />
          1) Surefire va-t-il l’exécuter automatiquement ?<br />
          2) Une fois renommée <code className="font-mono">IntervalTest.java</code>, combien de fois{' '}
          <code className="font-mono">@BeforeEach</code> sera-t-elle appelée ?
        </p>
      }
      solution={
        <div className="space-y-1">
          <p>
            1) <strong>Non !</strong> Surefire ignore automatiquement <code className="font-mono">**/Abstract*.java</code>{' '}
            et <code className="font-mono">**/*Abstract.java</code>.
          </p>
          <p>
            2) <strong>4 fois</strong> : JUnit 5 exécute <code className="font-mono">@BeforeEach</code> →{' '}
            <code className="font-mono">@Test</code> → <code className="font-mono">@AfterEach</code> pour chaque test
            individuellement.
          </p>
        </div>
      }
    />
  </div>
);
