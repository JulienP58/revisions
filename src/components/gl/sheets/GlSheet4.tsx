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

const RiskDomainSvg: React.FC = () => (
  <div className="rounded-2xl border border-amber-200/80 dark:border-slate-800 bg-white dark:bg-slate-950/70 p-4 overflow-x-auto">
    <p className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400 mb-2">
      Schéma UML restauré — Extrait du modèle du domaine Risk (TD 3.3, Listing 61)
    </p>
    <svg viewBox="0 0 680 215" className="w-full max-w-2xl mx-auto h-auto">
      {/* Game */}
      <rect x="20" y="20" width="120" height="46" rx="6" className="fill-amber-50 dark:fill-amber-950/50 stroke-amber-600" strokeWidth="1.6" />
      <text x="80" y="37" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-mono text-[9px]">&laquo;Entity&raquo;</text>
      <text x="80" y="54" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-xs font-bold">Game</text>

      {/* Composition Game -> Player */}
      <polygon points="140,43 152,37 164,43 152,49" className="fill-slate-700 dark:fill-slate-300" />
      <line x1="164" y1="43" x2="265" y2="43" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.5" />
      <text x="215" y="35" textAnchor="middle" className="fill-slate-500 font-mono text-[10px]">&lt; plays [2..6]</text>

      {/* Player */}
      <rect x="265" y="15" width="150" height="58" rx="6" className="fill-rose-50 dark:fill-rose-950/50 stroke-rose-600" strokeWidth="1.6" />
      <text x="340" y="32" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-xs font-bold">Player</text>
      <line x1="265" y1="38" x2="415" y2="38" className="stroke-rose-300 dark:stroke-rose-800" strokeWidth="1" />
      <text x="275" y="52" className="fill-slate-600 dark:fill-slate-300 font-mono text-[10px]">name: String</text>
      <text x="275" y="65" className="fill-slate-600 dark:fill-slate-300 font-mono text-[10px]">nicknames: String[1..3]</text>

      {/* Player -- SecretMission */}
      <line x1="415" y1="43" x2="525" y2="43" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.5" />
      <text x="435" y="35" className="fill-slate-500 font-mono text-[10px]">0..1</text>
      <text x="498" y="35" className="fill-slate-500 font-mono text-[10px]">0..1</text>
      <rect x="525" y="20" width="135" height="46" rx="6" className="fill-indigo-50 dark:fill-indigo-950/50 stroke-indigo-600" strokeWidth="1.5" />
      <text x="592" y="48" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-xs font-bold">SecretMission</text>

      {/* Game -> Board -> Continent -> Territory */}
      <polygon points="80,66 74,78 80,90 86,78" className="fill-slate-700 dark:fill-slate-300" />
      <line x1="80" y1="90" x2="80" y2="140" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.5" />
      <text x="90" y="128" className="fill-slate-500 font-mono text-[10px]">[1]</text>

      <rect x="25" y="140" width="110" height="46" rx="6" className="fill-slate-50 dark:fill-slate-900 stroke-slate-500" strokeWidth="1.5" />
      <text x="80" y="168" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-xs font-bold">Board</text>

      <polygon points="135,163 147,157 159,163 147,169" className="fill-slate-700 dark:fill-slate-300" />
      <line x1="159" y1="163" x2="240" y2="163" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.5" />
      <text x="198" y="155" textAnchor="middle" className="fill-slate-500 font-mono text-[10px]">[6] readOnly</text>

      <rect x="240" y="136" width="145" height="56" rx="6" className="fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-600" strokeWidth="1.5" />
      <text x="312" y="153" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-xs font-bold">Continent</text>
      <line x1="240" y1="159" x2="385" y2="159" className="stroke-emerald-300 dark:stroke-emerald-800" strokeWidth="1" />
      <text x="250" y="172" className="fill-slate-600 dark:fill-slate-300 font-mono text-[10px]">name: String</text>
      <text x="250" y="185" className="fill-slate-600 dark:fill-slate-300 font-mono text-[10px]">color: ContinentColor</text>

      <polygon points="385,163 397,157 409,163 397,169" className="fill-slate-700 dark:fill-slate-300" />
      <line x1="409" y1="163" x2="525" y2="163" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.5" />
      <text x="467" y="155" textAnchor="middle" className="fill-slate-500 font-mono text-[10px]">[4,6,7,9,12]</text>

      <rect x="525" y="140" width="135" height="46" rx="6" className="fill-sky-50 dark:fill-sky-950/40 stroke-sky-600" strokeWidth="1.5" />
      <text x="592" y="168" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-xs font-bold">Territory</text>

      {/* Player -> Territory (occupies 0..42) */}
      <line x1="370" y1="73" x2="565" y2="140" className="stroke-rose-500/80" strokeWidth="1.4" strokeDasharray="4 3" />
      <text x="485" y="102" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-mono text-[10px]">occupies [0..42]</text>
    </svg>
  </div>
);

export const GlSheet4: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    {/* 01 : Culture & Fondamentaux des Patrons */}
    <SectionHeading
      id="g4-principes"
      num="01"
      title="Origine & Description d’un Patron de Conception"
      subtitle="Christopher Alexander (1977) → Cunningham & Beck (OOPSLA’87) → GoF (1994/95)."
    />

    <Callout type="exam" title="6 éléments essentiels d’un patron (Slides 13–15 & 21)">
      <p>
        Un patron n’est <strong>pas du code</strong> mais de la <strong>documentation</strong> (une micro-architecture à
        adapter). Il se décrit en 6 éléments :{' '}
        <Cloze active={cloze}>
          <strong>Nom · Contexte · Problème · Forces · Solution · Auteur et date</strong>
        </Cloze>
        . (L’auteur est rarement son inventeur ! Analogie échecs : <em>dans JUnit, un cas de test est une Commande et une suite de tests est un Composite</em>.)
      </p>
      <p>
        Patrons essentiels cités en conclusion : <strong>Composite, Strategy, State, Command, Iterator, Proxy, Template Method, Facade, Null Object</strong>.
      </p>
    </Callout>

    {/* 02 : Factory Method, Abstract Factory, Singleton & Flyweight */}
    <SectionHeading
      id="g4-creation"
      num="02"
      title="Factory Method, Abstract Factory, Singleton & Flyweight"
      subtitle="Déléguer l’instanciation, garantir des familles cohérentes et économiser la mémoire."
    />

    <SheetTable
      headers={['Patron', 'Intention & Exemple du cours', 'Compromis / Limite clé']}
      rows={[
        [
          <strong>Factory Method</strong>,
          <span>
            Délègue la création d’un <code className="font-mono text-xs">Product</code> aux sous-classes{' '}
            <code className="font-mono text-xs">ConcreteCreator</code> (<code className="font-mono text-xs">Editor.createSupportFormat()</code> →{' '}
            <code className="font-mono text-xs">JSONEditor</code>, <code className="font-mono text-xs">XMLEditor</code>).
          </span>,
          <Cloze active={cloze}>2 variantes : Créateur abstrait sans défaut, ou concret avec produit par défaut. Sert de crochet dans Template Method.</Cloze>,
        ],
        [
          <strong>Abstract Factory</strong>,
          <span>
            Crée des <strong>familles d’objets liés</strong> sans exposer leurs classes concrètes (
            <code className="font-mono text-xs">WidgetFactory</code> → <code className="font-mono text-xs">MotifWidgetFactory</code> /{' '}
            <code className="font-mono text-xs">PMWidgetFactory</code> créant <code className="font-mono text-xs">Window</code> +{' '}
            <code className="font-mono text-xs">ScrollBar</code>).
          </span>,
          <Cloze active={cloze}>Changer de famille est simple, mais ajouter un nouveau type de produit est difficile (impacte toutes les fabriques). Souvent Singletons.</Cloze>,
        ],
        [
          <strong>Singleton</strong>,
          <span>
            Garantit une <strong>instance unique</strong> + point d’accès global +{' '}
            <strong>instanciation paresseuse</strong> (file d’impression, système de fichiers, gestionnaire de fenêtres).
            UML : <code className="font-mono text-xs">-make() &laquo;create&raquo;</code>,{' '}
            <code className="font-mono text-xs">+instance()</code> (statique), auto-association{' '}
            <code className="font-mono text-xs">[1] uniqueInstance</code>.
          </span>,
          <Cloze active={cloze}>Une variable globale rend l’objet accessible mais n’empêche PAS la création de plusieurs instances ! Utiliser la classe porteuse `Holder` en Java multithread.</Cloze>,
        ],
        [
          <strong>Flyweight (Poids-mouche)</strong>,
          <span>
            Partage un grand nombre de petits objets en externalisant l’<strong>état extrinsèque</strong> (ADN : 4 bases G/A/T/C ;{' '}
            <code className="font-mono text-xs">FabriqueCaractere</code> avec <code className="font-mono text-xs">IdentityHashMap</code> ;{' '}
            <code className="font-mono text-xs">Integer.valueOf</code>).
          </span>,
          <Cloze active={cloze}>Les poids-mouches partagés doivent être immuables ; l’état extrinsèque (position, police) est passé en paramètre.</Cloze>,
        ],
      ]}
    />

    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-emerald-200/80 dark:border-slate-800 bg-emerald-50/40 dark:bg-slate-950/50 p-4 space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
        <p className="font-bold text-emerald-800 dark:text-emerald-300">
          Singleton — Les 4 Avantages (Cours 4.1 · Slide 5)
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-xs">
          <li><strong>Accès contrôlé</strong> à l’unique instance (constructeur privé).</li>
          <li><strong>Réduction de l’espace de noms</strong> (évite les variables globales polluantes).</li>
          <li><strong>Possibilité de faire varier le nombre d’instances</strong> (ex. pool de <em>N</em> instances) sans changer les clients.</li>
          <li><strong>Plus flexible que des méthodes de classe (statiques)</strong> : extensible par sous-classe / polymorphisme.</li>
        </ol>
      </div>
      <div className="rounded-2xl border border-rose-200/80 dark:border-slate-800 bg-rose-50/40 dark:bg-slate-950/50 p-4 space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
        <p className="font-bold text-rose-800 dark:text-rose-300">
          Singleton — Les 4 Inconvénients (Cours 4.1 · Slide 6)
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-xs">
          <li><strong>Enfreint le principe de responsabilité unique (SRP)</strong> (gère à la fois son métier ET son cycle de vie).</li>
          <li><strong>Peut masquer une mauvaise conception</strong> (couplage fort caché entre composants).</li>
          <li>
            <strong>En contexte multithread</strong>,{' '}
            <Cloze active={cloze}>peut être créé plusieurs fois si l’implémentation paresseuse est naïve</Cloze>.
          </li>
          <li>
            <strong>Réduit la contrôlabilité des classes clientes</strong>,{' '}
            <Cloze active={cloze}>qui deviennent plus difficiles à tester unitairement</Cloze> (impossible de substituer facilement un bouchon/mock).
          </li>
        </ol>
      </div>
    </div>

    <WorkedExample
      title="Singleton en Java (Naïf vs Classe porteuse `Holder` thread-safe) & Langages natifs (Ruby, Scala, Groovy)"
      prompt="Comparer l’implémentation paresseuse naïve en Java (dangereuse en multithread) avec le Singleton par classe porteuse (`Holder`), puis rappeler les syntaxes natives en Ruby, Scala et Groovy (Cours 4.1 · Slides 7–10)."
    >
      <CodeBlock
        label="Singleton Java (Holder thread-safe + paresseux) & Ruby / Scala / Groovy"
        langColor="text-amber-200"
        code={`// 1) Java — Naïf paresseux (NON thread-safe : 2 threads peuvent passer le if !)
public class NaiveSingleton {
    private static NaiveSingleton instance;
    private NaiveSingleton() {}
    public static NaiveSingleton getInstance() {
        if (instance == null) { instance = new NaiveSingleton(); }
        return instance;
    }
}

// 2) Java — Classe porteuse (Holder) : paresseux ET sûr en multithread !
public class Singleton {
    private Singleton() {}
    private static class Holder {
        public static final Singleton instance = new Singleton();
    }
    public static Singleton getInstance() {
        return Holder.instance; // Holder n'est chargée par la JVM qu'au 1er appel !
    }
}

// 3) Singletons intégrés aux langages (Slide 7) :
// Ruby   : require 'singleton' ; class Config ; include Singleton ; end  -> Config.instance
// Scala  : object Logger: def info(message: String): Unit = ...
// Groovy : @Singleton class Util { ... }  (ou @Singleton(lazy=true))    -> Util.instance`}
      />
    </WorkedExample>

    <WorkedExample
      title="Flyweight en pratique : Integer.valueOf(int) & FabriqueCaractere"
      prompt="Expliquer comment `Integer.valueOf(int i)` et `FabriqueCaractere` évitent d’instancier des milliers d’objets identiques."
    >
      <CodeBlock
        label="Integer.java (JDK) & FabriqueCaractere.java (Slides 5 & 9)"
        langColor="text-amber-200"
        code={`// 1) JDK Integer.valueOf — cache pré-rempli [-128..127]
public static Integer valueOf(int i) {
    if (i >= IntegerCache.low && i <= IntegerCache.high)
        return IntegerCache.cache[i + (-IntegerCache.low)];
    return new Integer(i);
}

// 2) FabriqueCaractere (Singleton + cache IdentityHashMap)
public final class FabriqueCaractere {
    public static final FabriqueCaractere INSTANCE = new FabriqueCaractere();
    private final Map<Integer, Caractere> mapCaracteres = new IdentityHashMap<>();
    private FabriqueCaractere() {}

    public Caractere obtenirCaractere(char valeur) {
        Caractere car = mapCaracteres.get((int) valeur);
        if (car == null) {
            car = new Caractere(valeur); // état intrinsèque = valeur ; position/police = extrinsèque !
            mapCaracteres.put((int) valeur, car);
        }
        return car;
    }
}`}
      />
    </WorkedExample>

    {/* 03 : Mutables/Immuables & Domaine UML -> Java */}
    <SectionHeading
      id="g4-domaine"
      num="03"
      title="Mutables vs Immuables & Conception par le Domaine (UML ↔ Java)"
      subtitle="Règles d’immuabilité, Tableaux 26–27 (JCF), Any/Wrappers et intégrité référentielle (TD 3.2 & 3.3)."
    />

    <RiskDomainSvg />

    <SheetTable
      headers={['Attribut UML (Tableaux 26 & 27)', 'Traduction Java / JCF', 'Remarque clé']}
      monoCols={[0, 1]}
      rows={[
        ['String · Integer · Real · Boolean', 'String · int/long · double · boolean', 'Types primitifs / références de base.'],
        ['UnlimitedNatural', 'int / long >= 0 (ou BigInteger)', 'Vérifier `>= 0` par guard (`-1` si `*` infini).'],
        ['AnyType [*] {unique, ordered}', <Cloze active={cloze}>LinkedHashSet&lt;T&gt; / SortedSet&lt;T&gt;</Cloze>, 'Pas de doublons + ordre préservé.'],
        ['AnyType [*] {unique, unordered}', <Cloze active={cloze}>Set&lt;T&gt; (HashSet&lt;T&gt;)</Cloze>, 'Ensemble mathématique sans ordre.'],
        ['AnyType [*] {nonunique, ordered}', <Cloze active={cloze}>List&lt;T&gt; (ArrayList&lt;T&gt;)</Cloze>, 'Doublons autorisés + ordre indexé.'],
        ['AnyType [*] {nonunique, unordered}', <Cloze active={cloze}>Collection&lt;T&gt; (Bag / Multiset)</Cloze>, 'Doublons autorisés, aucun ordre garanti.'],
      ]}
    />

    <Callout type="trap" title="Immuabilité & Associations bidirectionnelles (TD 3.2 & 3.3.5)">
      <p>
        • <strong>Règles d’une classe immuable</strong> : classe <code className="font-mono">final</code> + champs intrinsèques{' '}
        <code className="font-mono">private final</code> + aucune méthode mutatrice → <strong>sûre pour les threads</strong> et{' '}
        <strong>clé fiable de Map</strong> (contrairement à un objet mutable !). Exemple : <code className="font-mono">String</code> (immuable) vs{' '}
        <code className="font-mono">StringBuilder</code> (mutable).
      </p>
      <p>
        • <strong>Intégrité référentielle</strong> (<code className="font-mono">Game ↔ Player</code>,{' '}
        <code className="font-mono">Player ↔ SecretMission</code>) : toujours rompre les anciens liens des DEUX côtés, puis
        mettre à jour les deux sens via des méthodes internes <code className="font-mono">basicAdd / basicRemove / basicSet</code> pour éviter la récursion infinie !
      </p>
    </Callout>

    <MiniExercise
      title="Choisir la bonne collection JCF & préserver l’intégrité référentielle"
      prompt={
        <p>
          1) Dans Risk, un joueur a <code className="font-mono">nicknames: String [1..3] {'{nonunique, ordered}'}</code> et
          une partie a des cartes uniques sans ordre précis. Quels types Java choisis-tu ?<br />
          2) Pourquoi ne suffit-il pas d’écrire <code className="font-mono">this.players.add(p); p.setGame(this);</code> dans <code className="font-mono">Game.addPlayer(p)</code> ?
        </p>
      }
      solution={
        <div className="space-y-1">
          <p>
            1) <code className="font-mono">nicknames</code> → <code className="font-mono">List&lt;String&gt;</code> (décorée par{' '}
            <code className="font-mono">SizeLimitedList</code> de max 3) ; cartes uniques sans ordre →{' '}
            <code className="font-mono">Set&lt;Card&gt;</code> (<code className="font-mono">HashSet</code>).
          </p>
          <p>
            2) Double erreur : (a) si <code className="font-mono">p.setGame(this)</code> rappelle <code className="font-mono">addPlayer(p)</code> →{' '}
            <strong>StackOverflowError</strong> (récursion infinie) ; (b) si <code className="font-mono">p</code> appartenait déjà à une partie{' '}
            <code className="font-mono">alpha</code>, il resterait fantôme dans <code className="font-mono">alpha.players</code> !
          </p>
        </div>
      }
    />
  </div>
);
