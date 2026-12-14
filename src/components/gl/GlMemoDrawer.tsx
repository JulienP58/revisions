import React, { useEffect, useMemo, useState } from 'react';
import { BookMarked, Search, X } from 'lucide-react';

type GlMemoTab = 'coding-tests' | 'refactorings' | 'crea-struct' | 'behav-uml' | 'evolution';

interface GlMemoItem {
  tab: GlMemoTab;
  title: string;
  tag: string;
  code?: string;
  points: string[];
  keywords: string;
}

const GL_MEMO_ITEMS: GlMemoItem[] = [
  {
    tab: 'coding-tests',
    title: 'Assertions, Guards, valeurs null & Journaux (Logs)',
    tag: 'Cours 2.1',
    code: `java -ea Main   // active les assertions (désactivées par défaut)
"end".equals(str)   // sûr même si str vaut null
Optional.ofNullable(valeur).ifPresent(System.out::println);`,
    points: [
      'Assertions (assert) : elles vérifient des situations qui ne devraient jamais se produire (erreurs internes) dans les méthodes privées. Elles lèvent une AssertionError, qui n’est pas interceptée par catch (Exception), et sont désactivées par défaut sans l’option -ea.',
      'Guards (programmation défensive) : dans les méthodes publiques, on valide explicitement les entrées externes avec Objects.requireNonNull, Atlanmod Guards, Apache Commons Validate ou Google Guava.',
      'Gestion de null : Optional.of(null) lève immédiatement une NullPointerException ; utilisez toujours Optional.ofNullable(t) lorsque la valeur peut être absente. Les annotations JSpecify (@Nullable, @NotNull) permettent une vérification statique.',
      'Hiérarchies de logs : du plus critique au plus verbeux, le JDK propose SEVERE > WARNING > INFO > CONFIG > FINE > FINER > FINEST, tandis que Log4j utilise FATAL > ERROR > WARN > INFO > DEBUG > TRACE.',
    ],
    keywords: 'assert ea da guard null npe optional jspecify logging severe fatal log4j protobuf jflex',
  },
  {
    tab: 'coding-tests',
    title: 'Tests logiciels, JUnit 5, Google Truth & Maven',
    tag: 'Cours 8',
    code: `Maven Surefire (phase test)             : **/Test*.java, **/*Test.java (ignore *Abstract*)
Maven Failsafe (phase integration-test) : **/IT*.java, **/*IT.java, **/*ITCase.java`,
    points: [
      'Anatomie d’un cas de test (TestCase) : il combine un script d’exécution, des données de test et un oracle chargé de vérifier le résultat attendu.',
      'Règles d’or d’un bon test : un test vérifie un seul comportement selon le schéma Given–When–Then, possède un flux d’exécution unique (jamais de if, switch, for ou while) et repose sur l’isolation, la reproductibilité et l’atomicité.',
      'Stratégies d’intégration : approche Big Bang (tout d’un coup), Bottom-Up (des feuilles vers la racine avec pilotes) ou Top-Down (de la racine vers les feuilles avec bouchons).',
      'JUnit 5 & Truth : @BeforeEach s’exécute avant chaque méthode @Test ; @ParameterizedTest + @ValueSource remplace les boucles ; Google Truth (assertThat(x).isEqualTo(y)) fournit des diagnostics lisibles.',
    ],
    keywords: 'junit beforeeach parameterizedtest valuesource truth maven surefire failsafe given when then isolation integration bottom up top down',
  },
  {
    tab: 'refactorings',
    title: 'Tableau Variabilité → Patrons de conception GoF',
    tag: 'Refactorings · Slide 26',
    points: [
      'Algorithmes interchangeables : Strategy et Visitor.',
      'Actions et requêtes encapsulées : Command.',
      'Séparation de l’implémentation et de l’abstraction : Bridge.',
      'Réaction automatique à un changement d’état : Observer ; coordination des interactions entre objets : Mediator.',
      'Objet créé : Factory Method, Abstract Factory et Prototype ; structure complexe construite étape par étape : Builder.',
      'Parcours d’une collection : Iterator ; adaptation d’interface : Adapter ; modification du comportement d’un objet : Decorator et State.',
    ],
    keywords: 'variabilite strategy visitor command bridge observer mediator factory prototype builder iterator adapter decorator state',
  },
  {
    tab: 'refactorings',
    title: 'Les 6 familles de Code Smells (18 odeurs) & Kerievsky',
    tag: 'Cours 6 & TD 3.4–3.5',
    code: `if (readOnly) return;
if (atCapacity()) grow();
addElement(child);`,
    points: [
      'Comprehensive : code dupliqué (viole « Une fois et une seule »), commentaires mensongers (Ron Jeffries : ils doivent décrire une intention) et code mort (fausse la couverture de tests).',
      'Overweighted : classes volumineuses (comme URI avec 6 193 lignes), classes omnipotentes (God Class) et méthodes trop longues à forte complexité cyclomatique.',
      'Lack of abstraction : obsession des types primitifs, longues listes de paramètres, groupes de données (Data Clumps) et Shotgun Surgery (une seule règle métier éparpillée sur plusieurs classes).',
      'OO Gluttons : trop de méthodes privées, hiérarchies d’héritage parallèles, chaînes de messages (violent la Loi de Déméter), généralité spéculative (contraire à YAGNI) et Middle Man (sauf Médiateur et Façade).',
      'OO Timidness : Data Class, Feature Envy, code profondément imbriqué, attributs temporaires, héritage refusé (Refused Bequest, viole le principe de Liskov LSP) et méthodes utilitaires statiques.',
      'Naming : type inclus dans le nom (priceInt), noms peu explicites (modp) et suffixes incohérents pour un même rôle.',
    ],
    keywords: 'refactoring code smell preconditions demeter yagni lsp shotgun surgery feature envy middle man data class god class refused bequest dead code kerievsky loan',
  },
  {
    tab: 'crea-struct',
    title: 'Patrons de création (Singleton Holder, Factory) & Flyweight',
    tag: '4.1 · 4.4 · 5.7 · 5.8',
    code: `// Singleton Java paresseux et sûr en multithread (classe porteuse Holder) :
private static class Holder {
  public static final Singleton instance = new Singleton();
}
// Langages natifs : Ruby (include Singleton) · Scala (object Logger) · Groovy (@Singleton)`,
    points: [
      'Description officielle d’un patron (6 éléments) : Nom, Contexte, Problème, Forces, Solution, Auteur et date (Christopher Alexander 1977, GoF 1994/95).',
      'Factory Method (Editor.createSupportFormat) délègue la création d’un seul produit aux sous-classes ; Abstract Factory (WidgetFactory) crée des familles cohérentes de produits (ajouter une famille est simple, ajouter un nouveau produit est coûteux).',
      'Singleton : une variable globale rend l’objet accessible mais n’empêche pas de créer plusieurs instances. Les 4 limites du Singleton sont la violation de SRP, le masquage d’un mauvais couplage, les créations multiples en multithread naïf et la baisse de testabilité des clients.',
      'Flyweight (Poids-mouche) : partage de petits objets immuables (état intrinsèque) tout en passant l’état extrinsèque en paramètre (exemples : bases ADN, FabriqueCaractere, Integer.valueOf et TD ImmutableInt 0..255).',
    ],
    keywords: 'factory method abstract factory singleton holder ruby scala groovy srp multithread flyweight poids mouche adn integer valueof alexander gof',
  },
  {
    tab: 'crea-struct',
    title: 'Patrons structuraux : Composite, Décorateur, Façade & Proxy',
    tag: '4.5 · 5.2 · 5.4 · 5.6',
    points: [
      'Composite (Graphics, java.awt.Container, Folder) : représente une hiérarchie partie-tout traitée uniformément. Le compromis central oppose transparence (add dans Component) et sûreté de typage (add dans Composite).',
      'Décorateur (Starbuzz, FilterInputStream, Collections.synchronizedCollection, SizeLimitedList) : empile dynamiquement des comportements sur un objet de même interface, mais brise l’identité objet (dec != comp) et multiplie les petits objets.',
      'Façade (Compiler.compile) : propose un point d’entrée simplifié devant un sous-système complexe, sans toutefois empêcher les clients d’accéder directement aux classes internes.',
      'Proxy : contrôle l’accès à un objet via la même interface — Proxy virtuel (ImageProxy), Proxy distant (Java RMI avec Remote, Stub, Skeleton et UnicastRemoteObject), Proxy de protection ou Smart Pointer.',
    ],
    keywords: 'composite decorateur facade proxy rmi stub skeleton filterinputstream synchronizedcollection starbuzz compiler',
  },
  {
    tab: 'behav-uml',
    title: 'Patrons comportementaux & Double Dispatch',
    tag: '4.2–4.3 · 5.1 · 5.3 · 5.5 · TD 3.6',
    code: `// Double Dispatch dans MoneyBag :
public Money add(Money amount) { return amount.addMoneyBag(this); }`,
    points: [
      'État (TCP/IP, Connection) : isole chaque état dans une classe dédiée ; les instances sans propriétés propres peuvent être partagées entre plusieurs contextes.',
      'Stratégie (SortedList, java.util.Comparator, HttpServlet) : encapsule une famille d’algorithmes interchangeables à l’exécution (ou configurables par templates en C++).',
      'Objet nul (Service → Log, NullCustomer, Collections.EMPTY_LIST) : fournit une valeur nulle typée qui ne fait rien pour supprimer les tests null ; il est souvent un Singleton et ne peut jamais se transformer en objet réel (alternative Java 8+ : Optional<T>).',
      'Template Method (Application.openDocument) : fixe le squelette d’un algorithme et délègue des crochets (préfixe Do-) aux sous-classes ; il convient de minimiser le nombre de primitives à redéfinir.',
      'Commande (Executor/Runnable, Macro + editor::open) : transforme une requête en objet combinable et annulable.',
      'Itérateur : externe (souple pour comparer deux collections) ou interne (forEach, select, collect, idéal pour les Composites récursifs) ; les collections Java utilisent modCount (fail-fast) et NullIterator renvoie toujours isDone() == true.',
      'Double Dispatch : Java choisit la méthode selon le type dynamique du receveur et le type statique des arguments ; on inverse donc receveur et argument au second appel.',
    ],
    keywords: 'state etat strategy strategie comparator httpservlet null object objet nul emptylist optional template method crochet command runnable lambda macro iterateur modcount nulliterator double dispatch moneybag',
  },
  {
    tab: 'behav-uml',
    title: 'Classes immuables et classes muables (TD 3.2)',
    tag: 'TD 3.2 · p. 165–168',
    code: `// Classe immuable : final + champs private final + copie défensive + Math.addExact
public final class ImmutableInt implements Immutable<Integer> {
    private final int value;
    public Immutable<Integer> add(Immutable<Integer> other) {
        return ImmutableInt.valueOf(Math.addExact(this.value, Objects.requireNonNull(other.value())));
    }
}`,
    points: [
      'Définitions : un objet muable (StringBuilder, ArrayList, MutableIntWrapper) peut être modifié après création via set(), append() ou add() ; un objet immuable (String, URL, File, Integer, Byte, Float, Character) ne change jamais d’état et crée une nouvelle instance à chaque opération.',
      'Les 5 différences clés (p. 165) : état modifiable vs figé ; méthodes modificatrices vs aucune ; thread-safety non garantie vs intrinsèquement thread-safe ; interdit comme clé de Map vs excellente clé de Map ; généralement moins de mémoire sur place vs plus d’objets temporaires (compensable par Flyweight).',
      'Règles d’écriture d’une classe immuable : déclarer la classe final (non héritable), tous les champs intrinsèques private final, aucun setter, et pratiquer une copie défensive (List.copyOf) si un champ référence un objet mutable.',
      'Pièges TD 3.2 : distinguer incrementAndGet() (++value) de getAndIncrement() (value++), vérifier other et other.value() contre null, et utiliser Math.addExact / subtractExact / multiplyExact (+ cas Integer.MIN_VALUE / -1) contre les dépassements silencieux.',
    ],
    keywords: 'immuable muable mutable immutable string stringbuilder wrapper classe enveloppe final copie defensive map hashcode thread-safe overflow addexact incrementandget',
  },
  {
    tab: 'behav-uml',
    title: 'Conception par le domaine : UML ↔ JCF & Associations bidirectionnelles',
    tag: 'TD 3.3',
    points: [
      'Correspondance UML → Java JCF : {unique, unordered} devient Set<T> (HashSet) ; {unique, ordered} devient LinkedHashSet<T> ou SortedSet<T> ; {nonunique, ordered} devient List<T> ; {nonunique, unordered} devient Collection<T>.',
      'Visibilités UML : - signifie private, + signifie public, # signifie protected et ~ signifie visibilité paquet.',
      'Associations bidirectionnelles (Game ↔ Player, Player ↔ SecretMission) : il faut toujours rompre les anciens liens des deux côtés, puis mettre à jour les deux sens via des méthodes internes basic* afin d’éviter toute récursion infinie.',
    ],
    keywords: 'uml java jcf set list collection unique ordered bidirectionnel integrite referentielle any wrapper',
  },
  {
    tab: 'evolution',
    title: 'Évolution logicielle, 8 Lois de Lehman & 4 types de maintenance',
    tag: 'Cours 3 · Slides 3–22',
    points: [
      'Définitions : l’évolution logicielle (Lehman & Ramil, 2000) produit une nouvelle version à partir d’une version opérationnelle ; la maintenance (IEEE 610-12-1990) modifie un logiciel après sa livraison.',
      'Vieillissement et legacy : le logiciel vieillit par érosion d’architecture (Parnas, 1994) et accumulation de dette technique (intérêts composés). Un logiciel hérité (legacy) résiste au changement mais conserve une forte valeur métier (Stroustrup : il fonctionne et passe à l’échelle).',
      'Évolution statique (manuelle avec arrêt et redéploiement) versus évolution dynamique (automatique pendant l’exécution dans les systèmes auto-adaptatifs).',
      'Les 8 Lois de Lehman (systèmes de type E, projet FEAST) : 1. Changement continu, 2. Complexité croissante, 3. Autorégulation, 4. Stabilité organisationnelle, 5. Familiarité, 6. Croissance continue, 7. Dégradation de la qualité, 8. Système à rétroaction. L’étude Open Source de 2009 confirme les 4 premières, mais pas les 4 suivantes.',
      'Les 4 types de maintenance : branche Correction = Corrective (~20 %) + Préventive (~5 %) ; branche Amélioration = Adaptative (~20–25 %, nouvelles lois/TVA/rachat) + Perfective (~50–55 %, la part majoritaire).',
    ],
    keywords: 'evolution maintenance lehman feast open source parnas dette technique legacy stroustrup statique dynamique corrective preventive adaptative perfective',
  },
  {
    tab: 'evolution',
    title: 'Lecture (40–60 %), Réingénierie (MoDisco), Métriques & ISO/IEC 14764',
    tag: 'Cours 3 · Slides 23–42',
    points: [
      'Compréhension du code : un mainteneur passe entre 40 % et 60 % de son temps à lire et comprendre le code existant (Robert C. Martin versus Grady Booch) et mobilise 5 types de connaissances (domaine, organisation, processus, système, outils).',
      'Réingénierie : elle combine la rétro-ingénierie (par exemple avec Eclipse MoDisco pour extraire un modèle abstrait depuis le code existant) suivie de l’ingénierie directe pour reconstruire le nouveau système.',
      'Métriques logicielles (DeMarco, 1982) : on mesure la taille (LOC), l’effort, le calendrier et la qualité, parfois visualisés via Code City (Guava). Selon Jerry Z. Muller (The Tyranny of Metrics), une métrique doit rester un outil d’aide et jamais devenir un objectif en soi.',
      'Norme ISO/IEC 14764:2006 (6 activités) : 1. Mise en place du processus, 2. Analyse du problème (reproduire avec un test TDD, classer, estimer, autoriser), 3. Mise en œuvre (+ tests de non-régression), 4. Revue et acceptation (QA), 5. Migration (parallèle, conversion des données, sauvegarde), 6. Retrait du service.',
    ],
    keywords: 'lecture code reingenierie retro-ingenierie modisco metriques demarco code city tyranny of metrics iso 14764 non-regression migration retrait anquetil',
  },
];

export const GlMemoDrawer: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const [tab, setTab] = useState<GlMemoTab>('crea-struct');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const q = query.trim().toLowerCase();
  const visible = useMemo(() => {
    if (q) {
      return GL_MEMO_ITEMS.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.points.some((p) => p.toLowerCase().includes(q)) ||
          m.keywords.includes(q)
      );
    }
    return GL_MEMO_ITEMS.filter((m) => m.tab === tab);
  }, [q, tab]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div onClick={onClose} className="fixed inset-0 bg-zinc-950/50 backdrop-blur-[2px]" />
      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-white dark:bg-[#0d0d10] border-l border-zinc-200 dark:border-zinc-800 shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 px-5 py-4 bg-zinc-50/90 dark:bg-zinc-900/80">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white shadow-xs">
              <BookMarked className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-zinc-950 dark:text-white truncate">
                Mémo Express — CEL &amp; Design Patterns GoF
              </h2>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                Synthèse rédigée des 7 chapitres · Appuyez sur Échap pour fermer
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-2 text-zinc-500 hover:text-zinc-950 dark:hover:text-white cursor-pointer"
            aria-label="Fermer le mémo"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="border-b border-zinc-200 dark:border-zinc-800 px-5 py-3 space-y-3 bg-white dark:bg-[#0d0d10]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher (ex : Holder, Strategy, EmptyList, Déméter, Lehman, MoDisco, ISO 14764…)"
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-9 pr-8 py-2 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-rose-500 focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {!q && (
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'coding-tests' as GlMemoTab, label: 'Coding & Tests' },
                { id: 'refactorings' as GlMemoTab, label: 'Refactorings & Smells' },
                { id: 'crea-struct' as GlMemoTab, label: 'Création & Structuraux' },
                { id: 'behav-uml' as GlMemoTab, label: 'Comportementaux & UML' },
                { id: 'evolution' as GlMemoTab, label: 'Évolution & ISO 14764' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    tab === t.id
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                      : 'border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {visible.map((item) => (
            <section
              key={item.title}
              className="rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60 p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-zinc-950 dark:text-white">{item.title}</h3>
                <span className="rounded-md border border-rose-500/25 bg-rose-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-700 dark:text-rose-300 shrink-0">
                  {item.tag}
                </span>
              </div>
              {item.code && (
                <pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-[#0c0c0f] p-3 font-mono text-[11px] text-rose-200 leading-relaxed">
                  <code>{item.code}</code>
                </pre>
              )}
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {item.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </section>
          ))}
          {visible.length === 0 && (
            <p className="py-10 text-center text-sm text-zinc-400">
              Aucun résultat pour « {query} » dans le Mémo CEL.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
