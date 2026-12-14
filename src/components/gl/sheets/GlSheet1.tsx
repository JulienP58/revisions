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

export const GlSheet1: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 01 : Assertive vs Defensive */}
    <SectionHeading
      id="g1-assertive"
      num="01"
      title="Assertive Programming & Defensive Programming (Guards)"
      subtitle="Fail fast and fail visibly — gérer les préconditions sans masquer les bugs."
    />

    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-rose-200/80 dark:border-slate-800 bg-rose-50/40 dark:bg-slate-950/50 p-4 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
        <p className="font-bold text-rose-800 dark:text-rose-300">
          Assertive Programming (<code className="font-mono">assert</code>)
        </p>
        <p>
          Suit le principe du{' '}
          <Cloze active={cloze}>
            <strong>« fail fast and fail visibly »</strong>
          </Cloze>
          . Vérifie des prédicats qui <strong>ne devraient jamais échouer</strong> : garantit l’état
          des variables, améliore la lisibilité et facilite la localisation des erreurs.
        </p>
        <p className="text-xs text-slate-500">
          JVM : désactivées par défaut ! Activer avec{' '}
          <Cloze active={cloze}>
            <code className="font-mono">java -ea</code> / <code className="font-mono">-enableassertions</code>
          </Cloze>
          , désactiver avec <code className="font-mono">-da</code>.
        </p>
      </div>

      <div className="rounded-2xl border border-pink-200/80 dark:border-slate-800 bg-pink-50/40 dark:bg-slate-950/50 p-4 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
        <p className="font-bold text-pink-800 dark:text-pink-300">
          Defensive Programming (Guard Checking)
        </p>
        <p>
          Garantit que le code se comporte correctement <strong>malgré des entrées incorrectes</strong>.
          Une méthode publique vérifie ses prérequis dès les premières lignes et lève une exception explicite (
          <Cloze active={cloze}>
            <code className="font-mono">NullPointerException</code>,{' '}
            <code className="font-mono">IllegalArgumentException</code>
          </Cloze>
          ).
        </p>
        <p className="text-xs text-slate-500">
          Dans les deux cas : documenter les préconditions, les vérifier là où se trouve l’info, et éviter la duplication.
        </p>
      </div>
    </div>

    <SheetTable
      headers={['Critère', 'Assertions (assert / Atlanmod Preconditions)', 'Guards (Defensive Programming)']}
      rows={[
        [
          <strong>Situations ciblées</strong>,
          <Cloze active={cloze}>Situations qui ne devraient JAMAIS arriver (bugs internes)</Cloze>,
          <Cloze active={cloze}>Erreurs attendues (entrées utilisateur / appelant externe)</Cloze>,
        ],
        [
          <strong>Type levé</strong>,
          <code className="font-mono text-xs">AssertionError</code>,
          <code className="font-mono text-xs">NullPointerException / IllegalArgumentException / checked</code>,
        ],
        [
          <strong>Capture &amp; Compilateur</strong>,
          <Cloze active={cloze}>NON capturée par catch (Exception) · Pas de contrainte compilateur</Cloze>,
          'Le compilateur force à gérer les exceptions vérifiées des fonctions appelées',
        ],
        [
          <strong>Visibilité recommandée</strong>,
          <Cloze active={cloze}>Plutôt méthodes privées</Cloze>,
          <Cloze active={cloze}>Plutôt méthodes publiques</Cloze>,
        ],
        [
          <strong>Désactivation</strong>,
          'Désactivées par défaut dans la JVM (-da / -ea)',
          'Toujours actives en production',
        ],
      ]}
    />

    <WorkedExample
      title="Comparer JDK pur, Atlanmod Commons, Apache Commons Lang 3 & Google Guava"
      prompt="Écrire les gardes de préconditions d’une méthode publique `foo(String name, int start, int end)` exigeant `name != null` et `start < end`, ainsi que les assertions d’une méthode privée `calculate(int x, int y)` exigeant `x != 0` et `y <= 10`."
    >
      <CodeBlock
        label="Assertions (privé) & Guards (public) — Syntaxes du cours"
        langColor="text-rose-200"
        code={`// 1) Assertions en méthode privée (JDK & Atlanmod)
private double calculate(int x, int y) {
    assert x != 0  : "X should not be zero";
    assert y <= 10 : "Y should be less than or equal to 10";
    // Équivalent fluent Atlanmod Commons :
    // Preconditions.ensureThat(x).isNotZero();
    // Preconditions.ensureThat(y).isLessThanOrEqualTo(10);
    return (double) y / x;
}

// 2) Guards en méthode publique — JDK natif (petit projet)
public static void foo(String name, int start, int end) {
    Objects.requireNonNull(name, "Name must not be null");
    if (start >= end)
        throw new IllegalArgumentException("Start (" + start + ") must be smaller than end (" + end + ")");
}

// 3) Librairies (normaliser de nombreuses préconditions)
// Atlanmod : Guards.checkNotNull(name, "..."); Guards.checkArgument(start < end, "...", start, end);
// Apache Commons Lang 3 : Validate.notNull / isTrue / notBlank / notEmpty / inclusiveBetween(0, 100, p) / matchesPattern
// Google Guava : Preconditions.checkNotNull(...) / Preconditions.checkArgument(...)`}
      />
    </WorkedExample>

    {/* 02 : Valeurs Null */}
    <SectionHeading
      id="g1-null"
      num="02"
      title="Manipuler les valeurs null : NPE, JSpecify & Optional"
      subtitle="Les NullPointerException (NPE) sont la 1re cause de crash d’application sur Google Play."
    />

    <Callout type="trap" title="Piège classique : str.equals(&quot;end&quot;) vs &quot;end&quot;.equals(str) et Optional.of(null)">
      <p>
        • Si <code className="font-mono">str == null</code> : <code className="font-mono">str.equals("end")</code>{' '}
        lève une <strong>NullPointerException</strong>, alors que{' '}
        <Cloze active={cloze}>
          <code className="font-mono">"end".equals(str)</code>,{' '}
          <code className="font-mono">Objects.equals(str, "end")</code> et Apache{' '}
          <code className="font-mono">StringUtils.equals(str, "end")</code>
        </Cloze>{' '}
        renvoient proprement <code className="font-mono">false</code> !
      </p>
      <p>
        • <code className="font-mono">Optional.of(t)</code> <strong>lève une NPE si t est null</strong> ! Utilise{' '}
        <Cloze active={cloze}>
          <code className="font-mono">Optional.ofNullable(t)</code>
        </Cloze>{' '}
        (qui renvoie <code className="font-mono">Optional.empty()</code> si <code className="font-mono">t == null</code>).
      </p>
    </Callout>

    <SheetTable
      headers={['Technique / Langage', 'Syntaxe exacte', 'Rôle & comportement']}
      monoCols={[1]}
      rows={[
        [
          'Appel sûr & défaut',
          'String s = (str != null) ? str : "";',
          'Évite tout déréférencement de référence nulle.',
        ],
        [
          'Annotations JSpecify (Java)',
          '@Nullable String / List<@NotNull String>',
          'Exploitées par IntelliJ, Eclipse, Checker Framework, NullAway, SpotBugs, Sling, EISOP.',
        ],
        [
          'Java Optional<T>',
          'Optional.empty() · of(t) · ofNullable(t)',
          'Rend explicite l’absence possible de valeur dans le type de retour.',
        ],
        [
          'C# Nullable',
          'int? num = null; num.HasValue / num.GetValueOrDefault()',
          'Attention : lire `num.Value` quand null lève `InvalidOperationException` !',
        ],
        [
          'TypeScript Union',
          'bar(): string | undefined',
          'Type union natif vérifié statiquement.',
        ],
      ]}
    />

    {/* 03 : Logging & Génération de code */}
    <SectionHeading
      id="g1-logging"
      num="03"
      title="Logging hiérarchique & Génération automatique de code"
      subtitle="Tracer l’exécution sans sacrifier la lisibilité, et automatiser le code répétitif."
    />

    <SheetTable
      headers={['Niveau conceptuel', 'JDK (java.util.logging)', 'Log4j', 'Usage type (Cours)']}
      monoCols={[1, 2]}
      rows={[
        [
          <strong>Plus élevé (arrêt)</strong>,
          <Cloze active={cloze}>SEVERE</Cloze>,
          <Cloze active={cloze}>FATAL / ERROR</Cloze>,
          'Erreurs qui contraignent l’application à s’arrêter (ex. échec d’assertion).',
        ],
        [
          'Avertissement',
          'WARNING',
          'WARN',
          'Anomalie non bloquante à surveiller.',
        ],
        [
          <strong>Intermédiaire</strong>,
          <Cloze active={cloze}>INFO</Cloze>,
          <Cloze active={cloze}>INFO</Cloze>,
          'Progression de l’application (ex. réception d’une requête).',
        ],
        [
          'Bas (gros grain)',
          'CONFIG / FINE / FINER',
          'DEBUG',
          'Entrée/sortie d’une méthode, déclenchement d’une exception.',
        ],
        [
          <strong>Plus bas (très détaillé)</strong>,
          <Cloze active={cloze}>FINEST</Cloze>,
          <Cloze active={cloze}>TRACE</Cloze>,
          'Étapes fines d’un algorithme. Attention : filtrer par Class/Level impacte les perfs !',
        ],
      ]}
    />

    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
      <p className="font-bold text-slate-900 dark:text-white">
        6 domaines d’usage de la génération automatique de code (slides 21–22)
      </p>
      <ul className="list-disc pl-5 space-y-1">
        <li><strong>Assistance IDE</strong> : constructeurs, getters/setters, signatures et paramètres suggérés.</li>
        <li><strong>Communication inter-services</strong> : <Cloze active={cloze}><strong>Protobuf</strong></Cloze> (utilisé massivement par Google).</li>
        <li><strong>Code répétitif prévisible</strong> : <Cloze active={cloze}><strong>DTO</strong></Cloze> (Data Transfer Object).</li>
        <li><strong>Bases de données</strong> : générer une BDD depuis des classes, des classes depuis une BDD, ou des migrations.</li>
        <li><strong>Analyse de langage</strong> : générateur d’analyseur lexical <Cloze active={cloze}><strong>JFlex</strong></Cloze>.</li>
        <li><strong>Documentation &amp; Tests</strong> : Javadoc, squelettes ou générateurs de tests.</li>
      </ul>
    </div>

    <MiniExercise
      title="Audit rapide : Assertions, Optional & Niveau de Log"
      prompt={
        <p>
          1) Pourquoi écrire <code className="font-mono">assert amount &gt; 0;</code> en première ligne d’une méthode{' '}
          <code className="font-mono">public void deposit(int amount)</code> est-il risqué ?<br />
          2) Si <code className="font-mono">LOG.setLevel(Level.WARNING)</code>, quels appels parmi{' '}
          <code className="font-mono">severe</code>, <code className="font-mono">warning</code>,{' '}
          <code className="font-mono">info</code> et <code className="font-mono">finest</code> s’affichent ?
        </p>
      }
      solution={
        <div className="space-y-1.5">
          <p>
            1) En méthode <strong>publique</strong>, un appelant peut passer une entrée invalide en production où la JVM
            tourne sans <code className="font-mono">-ea</code> : l’assertion sera ignorée ! Il faut un{' '}
            <strong>Guard</strong> : <code className="font-mono">if (amount &lt;= 0) throw new IllegalArgumentException(...)</code>.
          </p>
          <p>
            2) Seuls <code className="font-mono">LOG.severe</code> et <code className="font-mono">LOG.warning</code>{' '}
            sont enregistrés (<code className="font-mono">info</code> et <code className="font-mono">finest</code> sont
            en dessous du seuil <code className="font-mono">WARNING</code>).
          </p>
        </div>
      }
    />
  </div>
);
