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

const RiskDomainSvg: React.FC = () => (
  <div className="rounded-xl border border-zinc-200/85 dark:border-zinc-800 bg-white dark:bg-zinc-950/70 p-4 overflow-x-auto">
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
    <ChapterTldr
      subject="gl"
      what="Maîtriser la création contrôlée d’objets (Singleton, Factory Method, Abstract Factory, Flyweight), concevoir des classes immuables vs muables, et traduire un modèle UML en collections Java (JCF)."
      why="Découpler les clients du mot-clé new, économiser la mémoire sur des millions de petits objets, et garantir la sûreté thread-safe / clés de Map grâce à l’immuabilité."
      example="ImmutableRGB (final class + champs private final + invert() retournant new ImmutableRGB), System.getInstance() via classe interne Holder, ou ImmutableInt.valueOf(42) qui réutilise un cache [0..255]."
    />

    {/* 01 : Culture & Fondamentaux des Patrons */}
    <SectionHeading
      id="g4-principes"
      num="01"
      title="Origine et description officielle d’un patron de conception"
      subtitle="De l’architecture urbaine (Christopher Alexander, 1977) au catalogue GoF (1994/1995)."
    />

    <CourseBlock title="Qu’est-ce qu’un patron de conception ?">
      <p>
        La notion de patron (<em>pattern</em>) provient de l’architecte <strong>Christopher Alexander</strong> (1977),
        avant d’être adaptée au génie logiciel par Kent Beck et Ward Cunningham (OOPSLA 1987), puis popularisée par le{' '}
        <em>Gang of Four</em> (Gamma, Helm, Johnson, Vlissides) en 1994–1995. Un patron n’est{' '}
        <strong>pas un morceau de code prêt à copier</strong> : c’est une <strong>documentation structurée</strong> qui
        capitalise une micro-architecture éprouvée pour résoudre un problème récurrent de conception.
      </p>
      <p>
        Comme le rappelle l’analogie des échecs utilisée en cours, connaître les règles d’un langage orienté objet ne
        suffit pas pour bien concevoir : les patrons jouent le rôle des schémas tactiques qui forment un vocabulaire
        commun entre développeurs (par exemple, dans JUnit, un cas de test est une <strong>Commande</strong> et une
        suite de tests est un <strong>Composite</strong>).
      </p>
    </CourseBlock>

    <Callout type="exam" title="Les 6 éléments essentiels qui décrivent un patron (Cours 2.2)">
      <p>
        Toute fiche officielle de patron s’articule autour de six éléments :{' '}
        <Cloze active={cloze}>
          <strong>Nom, Contexte, Problème, Forces, Solution, Auteur et date</strong>
        </Cloze>{' '}
        (en gardant à l’esprit que l’auteur qui documente un patron est rarement son inventeur).
      </p>
      <p>
        Le cours met particulièrement l’accent sur neuf patrons indispensables au quotidien :{' '}
        <strong>Composite, Strategy, State, Command, Iterator, Proxy, Template Method, Facade et Null Object</strong>.
      </p>
    </Callout>

    {/* 02 : Factory Method, Abstract Factory, Singleton & Flyweight */}
    <SectionHeading
      id="g4-creation"
      num="02"
      title="Patrons de création (Factory Method, Abstract Factory, Singleton) et Flyweight"
      subtitle="Déléguer l’instanciation, créer des familles cohérentes, contrôler l’unicité et économiser la mémoire."
    />

    <CourseBlock title="Découpler le code client de l’opérateur new">
      <p>
        Lorsque le code client appelle directement <code>new ClasseConcrete()</code> partout dans une application, il
        devient fortement couplé à cette implémentation particulière. Les patrons de création encapsulent le choix de la
        classe à instancier (<strong>Factory Method</strong> pour un produit unique, <strong>Abstract Factory</strong>{' '}
        pour une famille cohérente de plusieurs produits) ou contrôlent le nombre d’instances autorisées (
        <strong>Singleton</strong>). Le patron <strong>Flyweight</strong> va encore plus loin en partageant un petit
        nombre d’objets immuables afin d’économiser massivement la mémoire.
      </p>
    </CourseBlock>

    <SheetTable
      headers={['Patron', 'Intention et exemple du cours', 'Compromis ou limite clé']}
      rows={[
        [
          <strong>Factory Method</strong>,
          <span>
            Définit une méthode de création pour un produit unique et laisse les sous-classes décider quelle classe
            concrète instancier (<code>Editor.createSupportFormat()</code> redéfinie par <code>JSONEditor</code> et{' '}
            <code>XMLEditor</code>).
          </span>,
          <Cloze active={cloze}>
            Existe en deux variantes : créateur abstrait sans implémentation par défaut, ou créateur concret fournissant
            un produit par défaut. Sert fréquemment de crochet dans un Template Method.
          </Cloze>,
        ],
        [
          <strong>Abstract Factory</strong>,
          <span>
            Fournit une interface permettant de créer des <strong>familles cohérentes d’objets liés</strong> sans
            exposer leurs classes concrètes (<code>WidgetFactory</code> spécialisée en <code>MotifWidgetFactory</code>{' '}
            et <code>PMWidgetFactory</code> pour créer ensemble <code>Window</code> et <code>ScrollBar</code>).
          </span>,
          <Cloze active={cloze}>
            Changer ou ajouter une nouvelle famille est très simple, mais ajouter un nouveau type de produit (comme une
            barre de menu) est difficile car il faut modifier l’interface et toutes les fabriques concrètes.
          </Cloze>,
        ],
        [
          <strong>Singleton</strong>,
          <span>
            Garantit qu’une classe ne possède qu’une <strong>unique instance</strong>, offre un point d’accès global et
            encapsule l’instanciation paresseuse (file d’impression, système de fichiers, gestionnaire de fenêtres).
          </span>,
          <Cloze active={cloze}>
            Une variable globale rend un objet accessible partout, mais n’empêche absolument pas de créer d’autres
            instances avec <code>new</code>. En Java multithread, privilégier la classe porteuse <code>Holder</code>.
          </Cloze>,
        ],
        [
          <strong>Flyweight (Poids-mouche)</strong>,
          <span>
            Partage un grand nombre de petits objets identiques en séparant leur <strong>état intrinsèque</strong>{' '}
            (partagé) de leur <strong>état extrinsèque</strong> (passé en paramètre) : 4 bases ADN (G, A, T, C),{' '}
            <code>FabriqueCaractere</code> avec <code>IdentityHashMap</code>, ou <code>Integer.valueOf</code>.
          </span>,
          <Cloze active={cloze}>
            Les poids-mouches partagés doivent impérativement être immuables ; les informations contextuelles (position,
            police) ne doivent jamais être stockées à l’intérieur.
          </Cloze>,
        ],
      ]}
    />

    <CourseBlock title="Focus sur le patron Singleton : forces, risques et implémentations (Cours 4.1)">
      <p>
        En UML, un Singleton comporte un constructeur privé (<code>-make() &laquo;create&raquo;</code>), une méthode
        statique publique (<code>+instance() : Singleton</code>) et une auto-association vers{' '}
        <code>uniqueInstance [1]</code>. Si le Singleton apporte quatre bénéfices réels, il est aussi l’un des patrons
        les plus critiqués lorsqu’il est employé abusivement.
      </p>
    </CourseBlock>

    <div className="grid gap-4 md:grid-cols-2">
      <KeyPointsList
        title="Les 4 avantages du Singleton (Slide 5)"
        ordered
        items={[
          { text: 'Il offre un accès strictement contrôlé à l’unique instance grâce au constructeur privé.' },
          { text: 'Il réduit la pollution de l’espace de noms par rapport à des variables globales éparses.' },
          { text: 'Il permet de faire évoluer ultérieurement le nombre d’instances (par exemple un pool) sans modifier le code client.' },
          { text: 'Il reste plus flexible que des méthodes de classe (statiques) car il peut être spécialisé par polymorphisme.' },
        ]}
      />
      <KeyPointsList
        title="Les 4 inconvénients du Singleton (Slide 6)"
        ordered
        items={[
          { text: 'Il enfreint le principe de responsabilité unique (SRP) en gérant à la fois son métier et son cycle de vie.' },
          { text: 'Il peut masquer une mauvaise conception en introduisant un fort couplage caché entre composants.' },
          {
            text: (
              <Cloze active={cloze}>
                En contexte multithread, une initialisation paresseuse naïve risque de créer plusieurs instances en
                parallèle.
              </Cloze>
            ),
          },
          {
            text: (
              <Cloze active={cloze}>
                Il réduit la contrôlabilité des classes clientes, qui deviennent beaucoup plus difficiles à tester
                unitairement (difficile d’injecter un bouchon).
              </Cloze>
            ),
          },
        ]}
      />
    </div>

    <WorkedExample
      title="Singleton en Java (Naïf contre Classe porteuse Holder) et langages natifs (Ruby, Scala, Groovy)"
      prompt={
        <p>
          Comparer l’implémentation paresseuse naïve en Java (non sûre en multithread) avec le Singleton par classe
          porteuse <code>Holder</code>, puis rappeler comment Ruby, Scala et Groovy intègrent nativement ce patron
          (Cours 4.1).
        </p>
      }
    >
      <p>
        Dans la version naïve, deux threads peuvent évaluer simultanément <code>instance == null</code> à vrai et créer
        chacun un objet distinct. La solution recommandée en Java repose sur une classe interne statique{' '}
        <code>Holder</code> : la JVM garantit que cette classe interne n’est chargée qu’au premier appel de{' '}
        <code>getInstance()</code> et que ce chargement est atomique, combinant ainsi initialisation paresseuse et
        sécurité multithread sans coût de verrouillage.
      </p>
      <CodeBlock
        label="Singleton Java (Holder) et syntaxes natives Ruby, Scala et Groovy"
        langColor="text-amber-200"
        code={`// 1) Java naïf paresseux : DANGEREUX en contexte multithread
public class NaiveSingleton {
    private static NaiveSingleton instance;
    private NaiveSingleton() {}
    public static NaiveSingleton getInstance() {
        if (instance == null) { instance = new NaiveSingleton(); }
        return instance;
    }
}

// 2) Java avec classe porteuse (Holder) : paresseux ET thread-safe
public class Singleton {
    private Singleton() {}
    private static class Holder {
        public static final Singleton instance = new Singleton();
    }
    public static Singleton getInstance() {
        return Holder.instance;
    }
}

// 3) Syntaxes intégrées aux langages (Cours 4.1, slide 7) :
// Ruby   : require 'singleton' ; class Config ; include Singleton ; end  -> Config.instance
// Scala  : object Logger: def info(message: String): Unit = ...
// Groovy : @Singleton class Util { ... } (ou @Singleton(lazy = true))    -> Util.instance`}
      />
    </WorkedExample>

    <WorkedExample
      title="Flyweight en pratique : Integer.valueOf et FabriqueCaractere"
      prompt={
        <p>
          Expliquer comment <code>Integer.valueOf(int i)</code> dans le JDK et <code>FabriqueCaractere</code>{' '}
          (Cours 4.4) partagent des instances immuables pour réduire l’empreinte mémoire.
        </p>
      }
    >
      <p>
        Plutôt que d’allouer un nouvel objet à chaque requête, la fabrique consulte d’abord son cache interne. Pour les
        valeurs fréquentes (les entiers de <code>-128</code> à <code>127</code> dans le JDK, ou chaque caractère déjà
        rencontré dans <code>FabriqueCaractere</code>), elle renvoie exactement la même référence mémoire.
      </p>
      <CodeBlock
        label="Integer.valueOf (JDK) et FabriqueCaractere (Singleton + Flyweight)"
        langColor="text-amber-200"
        code={`// 1) JDK Integer.valueOf : cache pré-rempli pour [-128..127]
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
            car = new Caractere(valeur); // valeur = état intrinsèque ; position/police = extrinsèque
            mapCaracteres.put((int) valeur, car);
        }
        return car;
    }
}`}
      />
    </WorkedExample>

    {/* 03 : Classes immuables et classes muables (TD 3.2) */}
    <SectionHeading
      id="g4-immutabilite"
      num="03"
      title="Classes immuables et classes muables (TD 3.2)"
      subtitle="Comprendre la différence fondamentale entre mutabilité et immuabilité en Java, leurs compromis mémoire/concurrence et les règles strictes pour les implémenter sans faille."
    />

    <CourseBlock title="Définitions : objets muables, objets immuables et classes-enveloppes (Wrappers)">
      <p>
        En programmation orientée objet, un <strong>objet muable</strong> (ou <em>mutable</em>) est un objet dont l’état
        interne peut être modifié après sa création, grâce à des méthodes modificatrices telles que <code>set()</code>,{' '}
        <code>append()</code>, <code>add()</code> ou <code>increment()</code>. À l’inverse, un{' '}
        <strong>objet immuable</strong> (<em>immutable</em>) fige définitivement son état au moment de sa construction :
        aucune opération ne peut le transformer sur place ; pour représenter une nouvelle valeur, on doit obligatoirement
        produire une autre instance.
      </p>
      <p>
        En Java, la grande majorité des objets sont mutables, à quelques exceptions notables du JDK : la classe{' '}
        <code>String</code>, les classes <code>URL</code> et <code>File</code>, ainsi que les{' '}
        <strong>classes-enveloppes</strong> (<em>Wrappers</em>) telles que <code>Integer</code>, <code>Byte</code>,{' '}
        <code>Float</code>, <code>Double</code>, <code>Long</code>, <code>Boolean</code> ou <code>Character</code>. Par
        définition, une <strong>classe-enveloppe (Wrapper)</strong> est une classe qui encapsule une donnée de type
        primitif (comme <code>int</code> ou <code>char</code>) afin de pouvoir la manipuler comme un objet ordinaire
        (dans une collection générique <code>List&lt;Integer&gt;</code>, par exemple).
      </p>
      <p>
        L’exemple canonique du cours oppose <code>String</code> (immuable) à <code>StringBuilder</code> (mutable). Lors
        d’une concaténation sur une <code>String</code>, la variable <code>message</code> change simplement de référence
        pour pointer vers un <strong>tout nouvel objet</strong>, abandonnant l’ancienne chaîne en mémoire jusqu’au
        passage du <strong>ramasse-miettes (Garbage Collector)</strong>. Avec <code>StringBuilder</code>, la variable{' '}
        <code>builder</code> n’est affectée qu’une seule fois et chaque appel à <code>append()</code> modifie son tampon
        interne sur place.
      </p>
    </CourseBlock>

    <CodeBlock
      label="Java — String (immuable) contre StringBuilder (mutable) (TD 3.2.1, p. 165)"
      langColor="text-amber-200"
      code={`// 1) Classe IMMUABLE : deux objets String distincts créés en mémoire
String message = "In Java, String objects are ";
message = message + "immutable"; // nouvel objet String ; l'ancien attend le Garbage Collector

// 2) Classe MUABLE : un seul objet StringBuilder modifié sur place
StringBuilder builder = new StringBuilder();
builder.append("StringBuilder objects are ")
       .append("mutable");       // aucune nouvelle affectation de la variable builder`}
    />

    <SheetTable
      headers={['Critère de comparaison (TD p. 165)', 'Objets muables (mutables)', 'Objets immuables']}
      rows={[
        [
          <strong>Évolution de l’état</strong>,
          'Peuvent prendre n’importe quelle valeur ou changer d’état sans créer de nouvel objet.',
          <Cloze active={cloze}>Ne peuvent jamais être modifiés après leur construction : toute opération retourne une nouvelle instance.</Cloze>,
        ],
        [
          <strong>Méthodes exposées</strong>,
          <span>Fournissent des méthodes de modification directe ou indirecte (<code>set()</code>, <code>append()</code>, <code>add()</code>…).</span>,
          'Ne fournissent aucune méthode modificatrice (uniquement des accesseurs et des opérations sans effet de bord).',
        ],
        [
          <strong>Sûreté multithread (Threads)</strong>,
          'Peuvent ou non être sûrs pour les threads : un accès concurrent exige souvent une synchronisation explicite.',
          <Cloze active={cloze}>Intrinsèquement sûrs pour les threads (<strong>thread-safe</strong>), car aucun thread ne peut altérer leur état partagé.</Cloze>,
        ],
        [
          <strong>Utilisation comme clé de Map</strong>,
          <Cloze active={cloze}><strong>À proscrire</strong> comme clé dans une <code>Map</code> (ou élément d’un <code>Set</code>) : si l’objet change après insertion, son <code>hashCode()</code> change et l’entrée devient introuvable.</Cloze>,
          'Excellentes clés de Map et éléments de Set, car leur identité de valeur et leur code de hachage demeurent constants à vie.',
        ],
        [
          <strong>Empreinte mémoire</strong>,
          'Ont tendance à consommer moins de mémoire grâce aux modifications sur place (moins d’objets temporaires).',
          'Allouent davantage d’objets temporaires (travail du Garbage Collector), mais permettent le partage d’instances via le patron Flyweight (ex. Integer.valueOf).',
        ],
      ]}
    />

    <div className="grid gap-4 lg:grid-cols-2">
      <KeyPointsList
        title="Règles strictes pour écrire une classe immuable en Java (TD p. 166)"
        ordered
        items={[
          {
            lead: 'Déclarer la classe final',
            text: (
              <span>
                Écrire{' '}
                <Cloze active={cloze}>
                  <code>public final class MaClasse</code>
                </Cloze>{' '}
                empêche toute sous-classe d’hériter de la classe et d’y ajouter des champs mutables ou de redéfinir des
                accesseurs pour contourner l’immuabilité.
              </span>
            ),
          },
          {
            lead: 'Déclarer les champs intrinsèques private et final',
            text: (
              <span>
                Tous les champs non transitoires sont déclarés{' '}
                <Cloze active={cloze}>
                  <code>private final</code>
                </Cloze>{' '}
                et initialisés exclusivement dans le constructeur : ils ne peuvent plus être réassignés par la suite.
              </span>
            ),
          },
          {
            lead: 'Ne fournir aucune méthode modificatrice',
            text: 'On supprime tout setter ; les méthodes de calcul (add, subtract, multiply, divide…) ne modifient jamais this et renvoient systématiquement une nouvelle instance (ou une instance partagée du cache).',
          },
          {
            lead: 'Appliquer la copie défensive sur les champs mutables',
            text: (
              <span>
                En Java, <code>final</code> interdit de réassigner la référence mais n’empêche pas de modifier le contenu
                d’un objet mutable pointé (tableau, <code>List</code>, <code>Date</code>). Il faut donc copier l’objet
                dans le constructeur et dans l’accesseur (ou exposer une vue immuable comme <code>List.copyOf</code>).
              </span>
            ),
          },
        ]}
      />

      <KeyPointsList
        title="Règles pour écrire une classe muable et éviter les pièges (TD 3.2.2–3.2.3)"
        items={[
          {
            lead: 'Principe d’une classe muable',
            text: 'Elle expose des méthodes capables de modifier la valeur de ses champs, soit directement (set, increment, decrement), soit indirectement (add, subtract, multiply, divide qui modifient this sur place et renvoient this pour le chaînage).',
          },
          {
            lead: 'Distinguer pré- et post-incrémentation',
            text: (
              <span>
                Dans <code>MutableIntWrapper</code>, <code>incrementAndGet()</code> effectue{' '}
                <Cloze active={cloze}>
                  <code>return ++value;</code>
                </Cloze>{' '}
                (incrémente puis renvoie la nouvelle valeur), tandis que <code>getAndIncrement()</code> effectue{' '}
                <Cloze active={cloze}>
                  <code>return value++;</code>
                </Cloze>{' '}
                (renvoie l’ancienne valeur puis incrémente).
              </span>
            ),
          },
          {
            lead: 'Protéger ImmutableInt contre null et overflow',
            text: (
              <span>
                Vérifier à la fois <code>Objects.requireNonNull(other)</code> et{' '}
                <code>Objects.requireNonNull(other.value())</code>, puis utiliser <code>Math.addExact</code>,{' '}
                <code>Math.subtractExact</code> et <code>Math.multiplyExact</code> (qui lèvent{' '}
                <code>ArithmeticException</code> au lieu de déborder silencieusement) — sans oublier le cas{' '}
                <code>Integer.MIN_VALUE / -1</code> ou le passage à <code>BigInteger</code>.
              </span>
            ),
          },
          {
            lead: 'Note Java moderne (record)',
            text: (
              <span>
                Depuis Java 16, le mot-clé <code>record</code> (par exemple <code>public record Point(int x, int y) &#123;&#125;</code>)
                génère automatiquement une classe <code>final</code> aux champs <code>private final</code> avec
                accesseurs, <code>equals</code>, <code>hashCode</code> et <code>toString</code>.
              </span>
            ),
          },
        ]}
      />
    </div>

    <Callout type="trap" title="Piège classique d’examen : « private final List<String> tags » ne suffit PAS !">
      <p>
        Déclarer <code>private final List&lt;String&gt; tags;</code> empêche uniquement de réécrire{' '}
        <code>this.tags = autreListe;</code>. Si le constructeur conserve directement la liste passée par l’appelant ou
        si <code>getTags()</code> renvoie <code>this.tags</code> sans protection, un client extérieur peut exécuter{' '}
        <code>obj.getTags().add("pirate")</code> et <strong>muter l’état interne de l’objet prétendument immuable</strong>.
        La parade obligatoire est la <strong>copie défensive</strong> (<code>this.tags = List.copyOf(tags);</code> ou{' '}
        <code>Collections.unmodifiableList(new ArrayList&lt;&gt;(tags))</code>).
      </p>
    </Callout>

    <WorkedExample
      tag="TD 3.2.2 à 3.2.4"
      title="Comparer côte à côte MutableIntWrapper et ImmutableInt (avec cache Flyweight)"
      prompt={
        <p>
          Comparer le comportement de <code>eight.add(fifteen)</code> sur la classe muable{' '}
          <code>MutableIntWrapper</code> avec celui de <code>one.add(twenty)</code> sur la classe immuable{' '}
          <code>ImmutableInt</code>, en intégrant les gardes contre <code>null</code>, la prévention de l’overflow et
          l’optimisation Flyweight <code>valueOf(int)</code> sur <code>0..255</code>.
        </p>
      }
    >
      <CodeBlock
        label="MutableIntWrapper (muable) vs ImmutableInt (immuable + Flyweight 0..255)"
        langColor="text-amber-200"
        code={`// 1) Classe MUABLE : modifie this.value sur place et retourne this
public class MutableIntWrapper implements MutableInt {
    private int value;
    public MutableIntWrapper(int initialValue) { this.value = initialValue; }
    @Override public int get() { return value; }
    @Override public void set(int newValue) { this.value = newValue; }
    @Override public MutableInt add(MutableInt other) {
        Objects.requireNonNull(other, "other must not be null");
        this.value += other.get(); // modifie l'instance existante !
        return this;
    }
    @Override public int incrementAndGet() { return ++value; }
    @Override public int getAndIncrement() { return value++; }
}
// Usage : eight.add(fifteen);  =>  eight.get() == 23

// 2) Classe IMMUABLE : final, champ private final, aucune mutation + cache Flyweight 0..255
public final class ImmutableInt implements Immutable<Integer> {
    private static final ImmutableInt[] CACHE = new ImmutableInt[256];
    static { for (int i = 0; i < CACHE.length; i++) CACHE[i] = new ImmutableInt(i); }

    private final int value;
    private ImmutableInt(int value) { this.value = value; } // constructeur privé

    public static ImmutableInt valueOf(int val) {
        return (val >= 0 && val < CACHE.length) ? CACHE[val] : new ImmutableInt(val);
    }
    @Override public Immutable<Integer> add(Immutable<Integer> other) {
        Objects.requireNonNull(other);
        int otherVal = Objects.requireNonNull(other.value());
        return ImmutableInt.valueOf(Math.addExact(this.value, otherVal)); // nouvelle instance (ou cache)
    }
    @Override public Integer value() { return value; }
}
// Usage : Immutable<Integer> res = one.add(twenty);  =>  res.value() == 21 ET one.value() == 1`}
      />
    </WorkedExample>

    <MiniExercise
      title="Auditer une classe prétendument immuable (3 bugs classiques)"
      prompt={
        <div className="space-y-1.5">
          <p>
            Un étudiant propose la classe ci-dessous en affirmant qu’elle est immuable et sûre. Relevez{' '}
            <strong>trois défauts majeurs</strong> qui brisent son immuabilité ou sa robustesse :
          </p>
          <CodeBlock
            code={`public class ImmutableNote {
    private final String title;
    private final List<String> tags;
    private final int score;
    public ImmutableNote(String title, List<String> tags, int score) {
        this.title = title; this.tags = tags; this.score = score;
    }
    public List<String> getTags() { return tags; }
    public ImmutableNote addScore(int delta) { return new ImmutableNote(title, tags, score + delta); }
}`}
            langColor="text-rose-200"
          />
        </div>
      }
      solution={
        <ol className="list-decimal pl-5 space-y-1.5">
          <li>
            <strong>Classe non <code>final</code> :</strong> une sous-classe pourrait hériter de{' '}
            <code>ImmutableNote</code>, ajouter des champs mutables ou redéfinir <code>getTags()</code>. Il faut écrire{' '}
            <code>public final class ImmutableNote</code>.
          </li>
          <li>
            <strong>Absence de copie défensive sur <code>tags</code> :</strong> <code>tags</code> étant une{' '}
            <code>List</code> mutable, l’appelant peut modifier la liste d’origine après construction ou exécuter{' '}
            <code>note.getTags().clear()</code>. Il faut stocker <code>this.tags = List.copyOf(tags);</code> (qui vérifie
            en plus que ni la liste ni ses éléments ne sont <code>null</code>).
          </li>
          <li>
            <strong>Pas de garde contre <code>null</code> ni contre l’overflow :</strong> il faut vérifier{' '}
            <code>Objects.requireNonNull(title)</code> dans le constructeur et remplacer <code>score + delta</code> par{' '}
            <code>Math.addExact(score, delta)</code> afin d’éviter un dépassement de capacité silencieux.
          </li>
        </ol>
      }
    />

    {/* 04 : Domaine UML -> Java (Risk) */}
    <SectionHeading
      id="g4-domaine"
      num="04"
      title="Traduction d’un modèle du domaine UML vers Java (Risk — TD 3.3)"
      subtitle="Choisir la bonne collection JCF selon {unique, ordered} et préserver l’intégrité référentielle des associations bidirectionnelles."
    />

    <CourseBlock title="Passer rigoureusement d’un diagramme de classes UML au code Java">
      <p>
        Lorsque l’on implémente un modèle de domaine comme le jeu <strong>Risk</strong>, chaque détail du diagramme UML
        (type des attributs, multiplicités, contraintes d’unicité et d’ordre, associations bidirectionnelles) impose des
        choix précis en Java. Contrairement aux objets techniques dont la durée de vie s’arrête avec le processus, les
        entités du domaine (super-classe <code>Any</code>) doivent porter un identifiant métier explicite (<code>long id</code>{' '}
        ou UUID) attribué par une <code>Factory</code> en Singleton afin de rester identifiables en base de données ou sur
        le réseau.
      </p>
    </CourseBlock>

    <RiskDomainSvg />

    <SheetTable
      headers={['Spécification UML (Tableaux 26 et 27)', 'Traduction Java / JCF', 'Justification']}
      monoCols={[0, 1]}
      rows={[
        ['String · Integer · Real · Boolean', 'String · int/long · double · boolean', 'Correspondance directe avec les types standards de Java.'],
        ['UnlimitedNatural', 'int / long >= 0 (ou BigInteger)', 'Il faut valider la positivité par un garde défensif (convention -1 pour * si besoin).'],
        ['AnyType [*] {unique, ordered}', <Cloze active={cloze}>LinkedHashSet&lt;T&gt; / SortedSet&lt;T&gt;</Cloze>, 'Interdit les doublons tout en conservant un ordre précis.'],
        ['AnyType [*] {unique, unordered}', <Cloze active={cloze}>Set&lt;T&gt; (HashSet&lt;T&gt;)</Cloze>, 'Modélise un ensemble mathématique sans doublon ni contrainte d’ordre.'],
        ['AnyType [*] {nonunique, ordered}', <Cloze active={cloze}>List&lt;T&gt; (ArrayList&lt;T&gt;)</Cloze>, 'Autorise les doublons tout en préservant l’ordre par indice.'],
        ['AnyType [*] {nonunique, unordered}', <Cloze active={cloze}>Collection&lt;T&gt; (Bag / Multiset)</Cloze>, 'Autorise les doublons sans imposer d’ordre particulier.'],
      ]}
    />

    <Callout type="trap" title="Intégrité référentielle des associations bidirectionnelles (TD 3.3.5)">
      <p>
        Dans une association navigable dans les deux sens (comme <code>Game ↔ Player</code> ou la relation 1-à-1{' '}
        <code>Player ↔ SecretMission</code>), une mise à jour naïve provoque soit une <strong>récursion infinie</strong>{' '}
        (<code>StackOverflowError</code> si chaque côté rappelle la méthode publique de l’autre), soit des{' '}
        <strong>liens fantômes</strong> (si un joueur déjà présent dans une partie <code>alpha</code> est ajouté dans{' '}
        <code>beta</code> sans être retiré de <code>alpha</code>).
      </p>
      <p>
        La règle d’or consiste à toujours vérifier les gardes, <strong>rompre d’abord les anciens liens des deux
        côtés</strong>, puis mettre à jour les deux sens à l’aide de méthodes internes (visibilité paquet) nommées{' '}
        <code>basicAdd</code>, <code>basicRemove</code> et <code>basicSet</code>.
      </p>
    </Callout>

    <MiniExercise
      title="Choisir la bonne collection JCF et garantir l’intégrité référentielle"
      prompt={
        <p>
          1) Dans Risk, un joueur possède <code>nicknames : String [1..3] {'{nonunique, ordered}'}</code> et une partie
          possède des cartes uniques sans ordre imposé. Quels types Java choisissez-vous ?
          <br />
          2) Pourquoi écrire simplement <code>this.players.add(p); p.setGame(this);</code> dans{' '}
          <code>Game.addPlayer(p)</code> est-il incorrect ?
        </p>
      }
      solution={
        <div className="space-y-1.5">
          <p>
            1) Pour <code>nicknames</code>, on utilise une <code>List&lt;String&gt;</code> (décorée par{' '}
            <code>SizeLimitedList</code> pour imposer la borne maximale de 3) ; pour les cartes uniques non ordonnées,
            on utilise un <code>Set&lt;Card&gt;</code> (par exemple <code>HashSet</code>).
          </p>
          <p>
            2) Deux défauts apparaissent : si <code>p.setGame(this)</code> rappelle <code>addPlayer(p)</code>, on
            déclenche une récursion infinie ; de plus, si <code>p</code> appartenait déjà à une ancienne partie{' '}
            <code>alpha</code>, il resterait incohérent dans <code>alpha.players</code>.
          </p>
        </div>
      }
    />

    <Callout type="exam" title="Checklist réflexe d’examen — Chapitre 4 (Création, Immuabilité & UML)">
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Création :</strong> Factory Method = 1 produit via sous-classe · Abstract Factory = famille cohérente (facile de changer de famille, dur d’ajouter un nouveau produit) · Singleton Holder = lazy + thread-safe (Scala <code>object</code>, Ruby <code>include Singleton</code>, Groovy <code>@Singleton</code>) · Flyweight = état intrinsèque immuable partagé, extrinsèque en paramètre.
        </li>
        <li>
          <strong>4 règles d’une classe immuable Java :</strong> classe <code>final</code> + champs <code>private final</code> + zéro setter + <strong>copie défensive</strong> à l’entrée/sortie sur tout champ mutable (<code>List.copyOf</code>). Attention : ne jamais mettre un objet mutable comme clé de <code>HashMap</code> !
        </li>
        <li>
          <strong>UML → Java :</strong> <code>-</code> privé, <code>+</code> public, <code>#</code> protected, <code>~</code> package · <code>{'{unique, unordered}'}</code> = <code>Set</code> · <code>{'{nonunique, ordered}'}</code> = <code>List</code>.
        </li>
      </ul>
    </Callout>
  </div>
);
