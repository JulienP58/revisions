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

export const GlSheet1: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    <ChapterTldr
      subject="gl"
      what="Écrire du code Java robuste au quotidien : valider les entrées (gardes) vs bugs internes (assertions), gérer null proprement, tracer avec des logs et traduire un diagramme UML en code."
      why="Éviter les NullPointerException silencieux, localiser les bugs immédiatement et maintenir l’intégrité des liens entre objets (associations bidirectionnelles)."
      example="Dans ArrayList.get(index) (public), on met une garde qui lève IndexOutOfBoundsException ; dans resolve(index) (private), on met assert index < size ; pour Task ↔ Event, on fait unset des 2 côtés puis basicSet."
    />

    {/* 01 : Assertive vs Defensive */}
    <SectionHeading
      id="g1-assertive"
      num="01"
      title="Assertive Programming & Defensive Programming (Guards)"
      subtitle="Appliquer le principe « fail fast and fail visibly » pour vérifier les préconditions sans jamais masquer les défauts."
    />

    <CourseBlock title="Pourquoi distinguer les bugs internes des entrées externes invalides ?">
      <p>
        Lorsque l’on construit un logiciel fiable, une question revient dans presque chaque méthode : comment réagir si
        un paramètre ou l’état d’un objet ne respecte pas les hypothèses attendues ? Répondre de manière uniforme à
        toutes les anomalies est une erreur classique. Il faut au contraire distinguer deux situations de nature
        radicalement différente : d’une part, une <strong>incohérence interne</strong> qui révèle un bug dans notre
        propre code ; d’autre part, une <strong>donnée invalide fournie par l’extérieur</strong> (un utilisateur, un
        fichier corrompu ou un module client qui appelle une interface publique).
      </p>
      <p>
        La <strong>programmation assertive</strong> (<em>Assertive Programming</em>) répond au premier cas. Elle
        applique le principe du{' '}
        <Cloze active={cloze}>
          <strong>« fail fast and fail visibly »</strong>
        </Cloze>{' '}
        (échouer tôt et de façon visible) : plutôt que de laisser une valeur incohérente se propager dans plusieurs
        couches et provoquer un dysfonctionnement lointain et mystérieux, on vérifie explicitement des prédicats qui{' '}
        <strong>ne devraient jamais échouer</strong>. Ces assertions documentent l’état garanti des variables, améliorent
        la lisibilité du code et réduisent fortement le temps de localisation des défauts. Attention toutefois au
        fonctionnement de la machine virtuelle Java (JVM) : les assertions y sont <strong>désactivées par défaut</strong>{' '}
        en production. Pour les activer lors du développement et des tests, il faut lancer la JVM avec l’option{' '}
        <Cloze active={cloze}>
          <code className="font-mono">java -ea</code> (ou <code className="font-mono">-enableassertions</code>)
        </Cloze>
        , tandis que l’option <code className="font-mono">-da</code> les désactive explicitement.
      </p>
      <p>
        La <strong>programmation défensive</strong> (<em>Defensive Programming</em>, ou <em>Guard Checking</em>) répond
        au second cas. Son objectif est de garantir que le logiciel se comporte de manière sûre et prévisible{' '}
        <strong>même lorsqu’il reçoit des entrées incorrectes</strong>. Dès les premières lignes d’une méthode publique,
        des <em>gardes</em> contrôlent les prérequis et interrompent immédiatement l’exécution en levant une exception
        explicite, typiquement{' '}
        <Cloze active={cloze}>
          <code className="font-mono">NullPointerException</code> ou{' '}
          <code className="font-mono">IllegalArgumentException</code>
        </Cloze>
        . Contrairement aux assertions, ces gardes restent toujours actifs en production.
      </p>
    </CourseBlock>

    <KeyPointsList
      title="Trois règles d’hygiène communes aux assertions et aux gardes"
      items={[
        {
          lead: 'Documenter les préconditions',
          text: 'Chaque hypothèse exigée sur les paramètres ou sur l’état interne doit figurer clairement dans la documentation de la méthode (par exemple dans la Javadoc) afin que tout appelant connaisse le contrat.',
        },
        {
          lead: 'Vérifier au plus près de l’information',
          text: 'Un contrôle doit être placé dans la méthode qui dispose de la connaissance métier nécessaire pour juger de sa validité, ni trop tôt ni trop tard.',
        },
        {
          lead: 'Éviter la duplication des contrôles',
          text: 'Une fois qu’une méthode publique a validé une donnée par des gardes, les méthodes privées internes qu’elle appelle ne doivent pas répéter indéfiniment la même logique défensive.',
        },
      ]}
    />

    <SheetTable
      headers={[
        'Critère de comparaison',
        'Assertions (assert / Atlanmod Preconditions)',
        'Gardes (Programmation défensive)',
      ]}
      rows={[
        [
          <strong>Situations ciblées</strong>,
          <Cloze active={cloze}>
            Des situations qui ne devraient jamais arriver et qui signalent un bug interne dans le code.
          </Cloze>,
          <Cloze active={cloze}>
            Des erreurs attendues ou plausibles, provoquées par une entrée utilisateur ou un appelant externe.
          </Cloze>,
        ],
        [
          <strong>Type d’erreur levé</strong>,
          <span>
            Une erreur <code className="font-mono text-xs">AssertionError</code> (qui hérite de{' '}
            <code className="font-mono text-xs">Error</code>).
          </span>,
          <span>
            Une exception explicite : <code className="font-mono text-xs">NullPointerException</code>,{' '}
            <code className="font-mono text-xs">IllegalArgumentException</code> ou une exception vérifiée (
            <em>checked</em>).
          </span>,
        ],
        [
          <strong>Capture et rôle du compilateur</strong>,
          <Cloze active={cloze}>
            Elle n’est pas capturée par un bloc <code className="font-mono text-xs">catch (Exception)</code> et n’impose
            aucune contrainte au compilateur.
          </Cloze>,
          'Le compilateur oblige les méthodes appelantes à traiter ou déclarer les exceptions vérifiées levées par les fonctions appelées.',
        ],
        [
          <strong>Visibilité recommandée</strong>,
          <Cloze active={cloze}>À privilégier dans les méthodes privées pour vérifier les invariants internes.</Cloze>,
          <Cloze active={cloze}>
            À privilégier dans les méthodes publiques qui exposent une frontière vers des appelants externes.
          </Cloze>,
        ],
        [
          <strong>Comportement en production</strong>,
          <span>
            Désactivées par défaut dans la JVM (pilotées par <code className="font-mono text-xs">-da</code> et{' '}
            <code className="font-mono text-xs">-ea</code>).
          </span>,
          'Toujours actives en production afin de protéger durablement l’intégrité du système.',
        ],
      ]}
    />

    <WorkedExample
      title="Comparer JDK pur, Atlanmod Commons, Apache Commons Lang 3 et Google Guava"
      prompt={
        <span>
          Écrire les gardes de préconditions d’une méthode publique{' '}
          <code className="font-mono">foo(String name, int start, int end)</code> exigeant{' '}
          <code className="font-mono">name != null</code> et <code className="font-mono">start &lt; end</code>, ainsi
          que les assertions d’une méthode privée <code className="font-mono">calculate(int x, int y)</code> exigeant{' '}
          <code className="font-mono">x != 0</code> et <code className="font-mono">y &lt;= 10</code>.
        </span>
      }
    >
      <p>
        Sur un petit projet comportant peu de vérifications, les outils natifs du JDK (<code className="font-mono">assert</code>{' '}
        et <code className="font-mono">Objects.requireNonNull</code>) suffisent largement. Dès que la base de code
        grandit et multiplie les contrôles sur des chaînes, des intervalles ou des expressions régulières, recourir à une
        bibliothèque spécialisée (Atlanmod Commons, Apache Commons Lang 3 ou Google Guava) permet d’harmoniser les
        messages d’erreur et d’alléger la lecture.
      </p>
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

// 3) Bibliothèques (normaliser de nombreuses préconditions)
// Atlanmod : Guards.checkNotNull(name, "..."); Guards.checkArgument(start < end, "...", start, end);
// Apache Commons Lang 3 : Validate.notNull / isTrue / notBlank / notEmpty / inclusiveBetween(0, 100, p) / matchesPattern
// Google Guava : Preconditions.checkNotNull(...) / Preconditions.checkArgument(...)`}
      />
    </WorkedExample>

    {/* 02 : Valeurs Null */}
    <SectionHeading
      id="g1-null"
      num="02"
      title="Manipuler les valeurs null : NPE, JSpecify et Optional"
      subtitle="Comprendre pourquoi les NullPointerException sont la première cause de plantage sur Google Play et comment les prévenir."
    />

    <CourseBlock title="Le danger de la référence nulle et les stratégies de protection">
      <p>
        En Java, toute variable de type référence peut contenir la valeur spéciale <code className="font-mono">null</code>,
        qui signifie l’absence d’objet. Le problème majeur tient au fait que le compilateur ne distingue pas une référence
        qui peut légitimement être absente d’une référence qui doit toujours pointer vers un objet valide. Dès que le
        programme tente d’appeler une méthode ou de lire un attribut sur une référence nulle, la JVM interrompt le fil
        d’exécution par une <code className="font-mono">NullPointerException</code> (NPE), qui demeure statistiquement la
        première cause de crash des applications mobiles publiées sur Google Play.
      </p>
      <p>
        Pour maîtriser ce risque sans alourdir inutilement le code, le génie logiciel combine aujourd’hui trois niveaux de
        défense complémentaires : des <strong>idiomes d’appel sûr</strong> lors des comparaisons et valeurs par défaut,
        des <strong>annotations statiques standardisées</strong> (telles que JSpecify) exploitées par l’environnement de
        développement et les analyseurs statiques pour détecter les déréférencements dangereux avant même l’exécution, et
        l’encapsulation explicite de l’absence de valeur dans la signature de retour grâce à{' '}
        <code className="font-mono">Optional&lt;T&gt;</code>. D’autres langages ont d’ailleurs choisi d’intégrer la
        nullabilité directement dans leur système de types, à l’image des types nullables de C# ou des types unions de
        TypeScript.
      </p>
    </CourseBlock>

    <Callout type="trap" title="Pièges classiques : comparaison de chaînes et Optional.of(null)">
      <p>
        Lorsque la variable <code className="font-mono">str</code> vaut <code className="font-mono">null</code>, écrire{' '}
        <code className="font-mono">str.equals(&quot;end&quot;)</code> déclenche immédiatement une{' '}
        <strong>NullPointerException</strong> car on invoque une méthode sur une référence nulle. À l’inverse, écrire{' '}
        <Cloze active={cloze}>
          <code className="font-mono">&quot;end&quot;.equals(str)</code>,{' '}
          <code className="font-mono">Objects.equals(str, &quot;end&quot;)</code> ou la méthode utilitaire Apache{' '}
          <code className="font-mono">StringUtils.equals(str, &quot;end&quot;)</code>
        </Cloze>{' '}
        renvoie proprement <code className="font-mono">false</code> sans aucun plantage, car la constante littérale ou
        la méthode statique gère explicitement le cas nul.
      </p>
      <p>
        Un second piège très fréquent concerne la création d’un conteneur <code className="font-mono">Optional</code> :
        l’appel <code className="font-mono">Optional.of(t)</code> <strong>lève une NullPointerException si</strong>{' '}
        <code className="font-mono">t</code> <strong>vaut</strong> <code className="font-mono">null</code>. Dès qu’une
        valeur peut être absente, il faut impérativement appeler{' '}
        <Cloze active={cloze}>
          <code className="font-mono">Optional.ofNullable(t)</code>
        </Cloze>
        , qui renvoie proprement <code className="font-mono">Optional.empty()</code> lorsque{' '}
        <code className="font-mono">t == null</code>.
      </p>
    </Callout>

    <SheetTable
      headers={['Technique ou langage', 'Syntaxe exacte', 'Rôle et comportement']}
      monoCols={[1]}
      rows={[
        [
          <strong>Appel sûr et valeur par défaut</strong>,
          'String s = (str != null) ? str : "";',
          'Substitue une valeur de repli sûre afin d’éliminer tout risque de déréférencement d’une référence nulle.',
        ],
        [
          <strong>Annotations JSpecify (Java)</strong>,
          '@Nullable String / List<@NotNull String>',
          'Spécifie statiquement la nullabilité dans les types ; ces annotations sont exploitées par IntelliJ, Eclipse, Checker Framework, NullAway, SpotBugs, Sling et EISOP.',
        ],
        [
          <strong>Java Optional&lt;T&gt;</strong>,
          'Optional.empty() / of(t) / ofNullable(t)',
          'Rend explicite l’absence éventuelle de valeur dans le type de retour d’une méthode et force l’appelant à traiter ce cas.',
        ],
        [
          <strong>C# Nullable</strong>,
          'int? num = null; num.HasValue / num.GetValueOrDefault()',
          'Autorise un type valeur à porter l’absence de donnée. Attention : lire la propriété num.Value lorsqu’elle est nulle lève une InvalidOperationException.',
        ],
        [
          <strong>TypeScript Union</strong>,
          'bar(): string | undefined',
          'Modélise nativement l’absence de valeur par un type union vérifié statiquement par le compilateur avant tout accès.',
        ],
      ]}
    />

    {/* 03 : Logging & Génération de code */}
    <SectionHeading
      id="g1-logging"
      num="03"
      title="Logging hiérarchique et génération automatique de code"
      subtitle="Observer le comportement d’une application en production sans sacrifier la lisibilité, et automatiser la production de code répétitif."
    />

    <CourseBlock title="Pourquoi un système de journalisation hiérarchique surpasse System.out.println">
      <p>
        Afficher des traces de débogage avec <code className="font-mono">System.out.println</code> fonctionne sur un
        exercice de trente lignes, mais devient ingérable sur un vrai logiciel : tous les messages se mélangent sur la
        sortie standard, il est impossible d’activer sélectivement les traces d’un seul composant en production, et
        retirer ces instructions oblige à modifier le code source. Un cadre de <strong>logging hiérarchique</strong>{' '}
        (comme <code className="font-mono">java.util.logging</code> dans le JDK ou Apache Log4j) résout ce problème en
        classant chaque message sur une échelle ordonnée de gravité.
      </p>
      <p>
        Le principe est simple : on fixe un <strong>niveau seuil</strong> (globalement, par paquetage ou par classe).
        Tout message dont la gravité est supérieure ou égale à ce seuil est enregistré (dans un fichier, une console ou
        un serveur de collecte), tandis que les messages moins critiques sont ignorés. Ce mécanisme permet de conserver
        des traces très fines dans le code source tout en ne gardant que les alertes majeures en exploitation normale. Il
        convient néanmoins de rester vigilant : filtrer finement par classe et par niveau, ou construire des chaînes de
        caractères coûteuses à l’intérieur d’appels très fréquents, a un impact réel sur les performances.
      </p>
    </CourseBlock>

    <SheetTable
      headers={['Niveau conceptuel', 'JDK (java.util.logging)', 'Log4j', 'Usage type présenté en cours']}
      monoCols={[1, 2]}
      rows={[
        [
          <strong>Plus élevé (arrêt critique)</strong>,
          <Cloze active={cloze}>SEVERE</Cloze>,
          <Cloze active={cloze}>FATAL / ERROR</Cloze>,
          'Signale des erreurs graves qui contraignent l’application à s’arrêter, par exemple un échec d’assertion ou une panne critique.',
        ],
        [
          <strong>Avertissement</strong>,
          'WARNING',
          'WARN',
          'Signale une anomalie non bloquante qui n’empêche pas la poursuite du service mais mérite une surveillance.',
        ],
        [
          <strong>Intermédiaire</strong>,
          <Cloze active={cloze}>INFO</Cloze>,
          <Cloze active={cloze}>INFO</Cloze>,
          'Retrace la progression normale de l’application, par exemple le démarrage d’un service ou la réception d’une requête.',
        ],
        [
          <strong>Bas (gros grain)</strong>,
          'CONFIG / FINE / FINER',
          'DEBUG',
          'Fournit des informations de diagnostic technique telles que l’entrée ou la sortie d’une méthode, ou le déclenchement d’une exception.',
        ],
        [
          <strong>Plus bas (très détaillé)</strong>,
          <Cloze active={cloze}>FINEST</Cloze>,
          <Cloze active={cloze}>TRACE</Cloze>,
          'Détaille les étapes fines d’un algorithme pas à pas. Attention : le filtrage par classe et par niveau a un coût sur les performances.',
        ],
      ]}
    />

    <CourseBlock title="La génération automatique de code : automatiser ce qui est prévisible">
      <p>
        Dans tout projet industriel, une fraction importante du code source suit des schémas strictement mécaniques :
        sérialisation réseau, objets de transfert, accès aux tables relationnelles ou analyseurs lexicaux. Écrire ce
        code à la main est non seulement fastidieux, mais surtout source d’erreurs subtiles et de désynchronisations
        lorsque les modèles de données évoluent. La <strong>génération automatique de code</strong> consiste à produire
        ces artefacts à partir d’une spécification plus concise et de plus haut niveau, afin que les ingénieurs
        concentrent leur effort sur la logique métier véritable.
      </p>
    </CourseBlock>

    <KeyPointsList
      title="Les 6 domaines d’usage de la génération automatique de code (slides 21 à 22)"
      items={[
        {
          lead: 'Assistance par l’environnement de développement (IDE)',
          text: 'Génération à la volée des constructeurs, des accesseurs et mutateurs (getters et setters), ainsi que des signatures et paramètres suggérés.',
        },
        {
          lead: 'Communication inter-services',
          text: (
            <span>
              Génération automatique des couches de sérialisation et de transport réseau à partir d’un schéma neutre, à
              l’image de{' '}
              <Cloze active={cloze}>
                <strong>Protobuf</strong>
              </Cloze>{' '}
              (Protocol Buffers), utilisé massivement par Google.
            </span>
          ),
        },
        {
          lead: 'Code répétitif et prévisible',
          text: (
            <span>
              Production automatisée des classes porteuses de données sans logique complexe, comme les{' '}
              <Cloze active={cloze}>
                <strong>DTO</strong>
              </Cloze>{' '}
              (<em>Data Transfer Objects</em>).
            </span>
          ),
        },
        {
          lead: 'Bases de données',
          text: 'Génération du schéma d’une base de données à partir des classes métier, génération inverse des classes Java à partir d’une base existante, ou génération de scripts de migration.',
        },
        {
          lead: 'Analyse de langage',
          text: (
            <span>
              Compilation d’une grammaire ou d’expressions régulières en code exécutable, par exemple avec le générateur
              d’analyseur lexical{' '}
              <Cloze active={cloze}>
                <strong>JFlex</strong>
              </Cloze>
              .
            </span>
          ),
        },
        {
          lead: 'Documentation et tests',
          text: 'Production automatisée de la documentation technique (comme la Javadoc) ainsi que de squelettes ou de suites de tests générés.',
        },
      ]}
    />

    <MiniExercise
      title="Audit rapide : Assertions, Optional et niveau de journalisation"
      prompt={
        <div className="space-y-1.5">
          <p>
            1) Pourquoi écrire <code className="font-mono">assert amount &gt; 0;</code> en première ligne d’une méthode{' '}
            <code className="font-mono">public void deposit(int amount)</code> est-il dangereux en production ?
          </p>
          <p>
            2) Si un journaliseur JDK est configuré avec <code className="font-mono">LOG.setLevel(Level.WARNING)</code>,
            lesquels parmi les appels <code className="font-mono">severe</code>, <code className="font-mono">warning</code>,{' '}
            <code className="font-mono">info</code> et <code className="font-mono">finest</code> seront effectivement
            enregistrés ?
          </p>
        </div>
      }
      solution={
        <div className="space-y-2">
          <p>
            1) Parce que la méthode est <strong>publique</strong> : un appelant externe peut parfaitement transmettre un
            montant négatif ou nul en production. Or, la JVM exécutée sans l’option <code className="font-mono">-ea</code>{' '}
            ignore purement et simplement les instructions <code className="font-mono">assert</code>. Il faut donc
            protéger cette frontière publique par un <strong>garde</strong> :{' '}
            <code className="font-mono">if (amount &lt;= 0) throw new IllegalArgumentException(...)</code>.
          </p>
          <p>
            2) Seuls les messages de gravité supérieure ou égale au seuil <code className="font-mono">WARNING</code> sont
            conservés : <code className="font-mono">LOG.severe</code> et <code className="font-mono">LOG.warning</code>{' '}
            s’affichent donc, tandis que <code className="font-mono">LOG.info</code> et{' '}
            <code className="font-mono">LOG.finest</code> sont filtrés.
          </p>
        </div>
      }
    />

    {/* 04 : Construction (SWEBOK) & Mapping UML -> Code */}
    <SectionHeading
      id="g1-uml"
      num="04"
      title="Construction logicielle (SWEBOK) & Mapping UML → Code"
      subtitle="Examen 2024-25, CC 2024-25 & Examen 2025-26 — Stratégies d’implémentation, attributs et associations bidirectionnelles."
    />

    <CourseBlock title="Construction vs Mise en œuvre (Implémentation) vs Évolution (SWEBOK)">
      <p>
        En examen, il faut distinguer nettement trois termes voisins. La <strong>mise en œuvre</strong>{' '}
        (<em>implémentation</em>) est un concept ancien désignant une <strong>phase</strong> isolée consistant à
        traduire la conception en code source avant la phase de test. La <strong>construction logicielle</strong> est
        un concept moderne (SWEBOK) désignant une <strong>activité transversale</strong> qui combine conception
        détaillée, codage, vérification, tests unitaires, tests d’intégration et débogage. Enfin,{' '}
        <strong>l’évolution logicielle</strong> regroupe les activités de maintenance produisant une{' '}
        <strong>nouvelle version</strong> à partir d’une version opérationnelle existante (elle partage avec la
        construction : conception, tests, codage et refactoring).
      </p>
      <p>
        <strong>Pourquoi une « stratégie d’implémentation » est-elle nécessaire pour UML ?</strong> Parce qu’UML souffre
        de deux limites : une <strong>syntaxe unique</strong> utilisée dans des contextes très variés (source de
        confusion) et l’<strong>absence de sémantique unique</strong> (deux développeurs peuvent interpréter un même
        diagramme différemment). Une stratégie d’implémentation fixe donc un ensemble explicite de règles de traduction
        (types, classes, attributs, associations, machines d’état).
      </p>
    </CourseBlock>

    <SheetTable
      headers={['Stratégie d’attributs UML', 'Principe Java', 'Avantages / Inconvénients (Examen 2025-26)']}
      rows={[
        [
          <strong>1. Approche naïve</strong>,
          'Champ public directement exposé.',
          'Simple mais brise l’encapsulation ; impossible d’avoir des attributs lecture seule ou dérivés.',
        ],
        [
          <strong>2. Accesseurs / Mutateurs (Getter/Setter)</strong>,
          <Cloze key="gs" active={cloze}>Champ private + getX() / setX() / resetX() / isXSet().</Cloze>,
          'Respecte l’encapsulation, autorise lecture seule et attributs dérivés (vs naïve) ; moins gourmande en mémoire et évite la prolifération d’objets (vs wrappers).',
        ],
        [
          <strong>3. Classes-Enveloppes (Wrappers)</strong>,
          'Encapsule chaque attribut dans un objet dédié (ex. NameWrapper).',
          'Logique réutilisable par attribut (ex. garde, reset, historique), mais crée beaucoup de petits objets en mémoire.',
        ],
      ]}
    />

    <CodeBlock
      label="Association bidirectionnelle [0..1] — [0..1] (CC 2024-25 · Task ↔ Event)"
      langColor="text-emerald-200"
      code={`// Règle d’intégrité référentielle : set/unset (haut niveau) vs basicSet/basicUnset (primitif)
public void setTask(Task task) {
    this.unsetTask();          // 1. Détache l’ancienne Task liée à cet Event
    task.unsetEvent();         // 2. Détache l’ancien Event lié à cette Task
    task.basicSetEvent(this);  // 3. Relie le côté opposé SANS récursion
    this.basicSetTask(task);   // 4. Relie ce côté
}
public void unsetTask() {
    task.ifPresent(t -> t.basicUnsetEvent());
    this.basicUnsetTask();
}`}
    />

    <Callout type="exam" title="Checklist réflexe d’examen — Chapitre 1 (Coding Techniques, Null, Logs & UML)">
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Assertions vs Guards :</strong> <code>assert</code> = méthodes privées / invariants (désactivé par défaut sans <code>-ea</code>, lève <code>AssertionError</code>) · Guard = API publiques (<code>Objects.requireNonNull</code>, <code>Validate.inclusiveBetween</code>, lève <code>IllegalArgumentException</code> / <code>NullPointerException</code>).
        </li>
        <li>
          <strong>Pièges <code>null</code> :</strong> écrire <code>"constante".equals(str)</code> ou <code>Objects.equals</code> ; utiliser <code>Optional.ofNullable(t)</code> (jamais <code>Optional.of(null)</code>) ; <code>@Nonnull</code> = analyse statique uniquement (<strong>0 impact runtime</strong>).
        </li>
        <li>
          <strong>Mapping UML → Code :</strong> maîtriser les <strong>3 stratégies d’attributs</strong> (Naïve / Getter-Setter / Wrappers) et les 4 lignes d’une <strong>association bidirectionnelle</strong> (<code>unset</code> des 2 côtés puis <code>basicSet</code> des 2 côtés).
        </li>
      </ul>
    </Callout>
  </div>
);
