import React, { useEffect, useMemo, useState } from 'react';
import { BookMarked, Search, X } from 'lucide-react';

type GlMemoTab = 'coding-tests' | 'refactorings' | 'crea-struct' | 'behav-uml' | 'evolution';

interface GlMemoItem {
  tab: GlMemoTab;
  title: string;
  tag: string;
  code?: string;
  text: string;
  keywords: string;
}

const GL_MEMO_ITEMS: GlMemoItem[] = [
  {
    tab: 'coding-tests',
    title: 'Assertions vs Guards, Null & Optional',
    tag: 'Cours 2.1',
    code: `java -ea Main   // active assert (désactivé par défaut !)
"end".equals(str) · Objects.equals(str, "end") · Optional.ofNullable(t)`,
    text: 'Assertions : situations impossibles, AssertionError (pas capturée par catch Exception), méthodes privées. Guards (Objects.requireNonNull, Atlanmod Guards, Commons Validate, Guava) : entrées attendues, méthodes publiques. Attention : Optional.of(null) lève NPE ! JSpecify : @Nullable / @NotNull. Logs JDK : SEVERE > WARNING > INFO > CONFIG > FINE > FINER > FINEST (Log4j : FATAL > ERROR > WARN > INFO > DEBUG > TRACE).',
    keywords: 'assert ea da guard null npe optional jspecify logging severe fatal log4j protobuf jflex',
  },
  {
    tab: 'coding-tests',
    title: 'Tests Logiciels, JUnit 5, Truth & Maven',
    tag: 'Cours 8',
    code: `Surefire (test) : **/Test*.java, **/*Test.java (ignore *Abstract*)
Failsafe (integration-test) : **/IT*.java, **/*IT.java, **/*ITCase.java`,
    text: 'TestCase = Script + Data + Oracle. Tester les COMPORTEMENTS (1 test = 1 scénario), Given–When–Then, flux unique (JAMAIS de if/switch/for/while), au plus 1 assertion avec message métier. 3 garanties : Isolation, Reproductibilité, Atomicité. Intégration : Big Bang, Bottom-Up (feuilles→racine), Top-Down (racine→feuilles). JUnit 5 : @BeforeEach exécutée avant CHAQUE @Test ; @ParameterizedTest + @ValueSource. Truth : assertThat(x).isEqualTo(y).',
    keywords: 'junit beforeeach parameterizedtest valuesource truth maven surefire failsafe given when then isolation integration bottom up top down',
  },
  {
    tab: 'refactorings',
    title: 'Tableau Variabilité → Patrons GoF (Slide 26)',
    tag: 'Refactorings',
    text: 'Algorithmes → Strategy, Visitor · Actions → Command · Implémentation → Bridge · Réaction au changement → Observer · Interactions → Mediator · Objet créé → Factory Method, Abstract Factory, Prototype · Structure créée → Builder · Parcours → Iterator · Interfaces d’objet → Adapter · Comportement d’objet → Decorator, State.',
    keywords: 'variabilite strategy visitor command bridge observer mediator factory prototype builder iterator adapter decorator state',
  },
  {
    tab: 'refactorings',
    title: '6 Familles / 18 Code Smells (Cours 6) & Kerievsky',
    tag: 'Cours 6 & TD 3.4–3.5',
    code: `if (readOnly) return;
if (atCapacity()) grow();
addElement(child);`,
    text: '• Comprehensive : Code dupliqué, Commentaires (Ron Jeffries : le code ne ment jamais ; exprimer une intention), Code mort (fausse couverture).\n• Overweighted : Classes volumineuses (URI 6193 lignes), God Class, Méthodes longues (complexité cyclomatique).\n• Lack of abstraction : Obsession primitifs, Longue liste de params, Data Clumps, Shotgun Surgery (balance<=100 dispersé).\n• OO Gluttons : Trop de privées, Hiérarchies parallèles, Chaînes de messages (viole Loi de Déméter), Généralité spéculative (contraire YAGNI), Middle Man (sauf Médiateur/Façade).\n• OO Timidness : Data Class, Feature Envy, Code imbriqué, Attributs temporaires, Refused Bequest (viole LSP), Méthodes utilitaires.\n• Naming : Type dans le nom (priceInt), Nom peu explicite (modp), Noms incohérents.',
    keywords: 'refactoring code smell preconditions demeter yagni lsp shotgun surgery feature envy middle man data class god class refused bequest dead code kerievsky loan',
  },
  {
    tab: 'crea-struct',
    title: 'Création & Flyweight : Factory Method, Abstract Factory, Singleton Holder',
    tag: '4.1 · 4.4 · 5.7 · 5.8',
    code: `// Singleton Java paresseux ET thread-safe (Holder) :
private static class Holder {
  public static final Singleton instance = new Singleton();
} // Ruby: include Singleton · Scala: object Logger · Groovy: @Singleton`,
    text: '6 éléments d’un patron : Nom, Contexte, Problème, Forces, Solution, Auteur & date (Alexander 1977, GoF 1994/95). Factory Method (`Editor.createSupportFormat`) : 1 produit délégué aux sous-classes. Abstract Factory (`WidgetFactory`) : familles cohérentes (souvent Singletons). Singleton : variable globale n’empêche PAS multiples instances ; 4 inconvénients = viole SRP, masque mauvaise conception, multithread naïf, clients durs à tester. Flyweight (`ADN`, `FabriqueCaractere`, `Integer.valueOf`, TD `ImmutableInt` 0..255).',
    keywords: 'factory method abstract factory singleton holder ruby scala groovy srp multithread flyweight poids mouche adn integer valueof alexander gof',
  },
  {
    tab: 'crea-struct',
    title: 'Structuraux : Composite, Décorateur, Façade & Proxy (RMI)',
    tag: '4.5 · 5.2 · 5.4 · 5.6',
    text: '• Composite (`Graphics`, `java.awt.Container`, `Folder` + cache `size`) : arbre partie-tout uniforme ; dilemme `add()` dans Component (transparence) vs Composite (sûreté).\n• Décorateur (`Starbuzz`, `FilterInputStream`, `Collections.synchronizedCollection`, `SizeLimitedList`) : ajout dynamique, mais identité cassée (`dec != comp`) & prolifération d’objets.\n• Façade (`Compiler.Compile()`) : interface simplifiée, n’empêche PAS l’accès direct.\n• Proxy : Virtuel (`ImageProxy`), Distant (Java RMI : `Remote`, `Stub`, `Skeleton`, `UnicastRemoteObject`), Protection, Smart Pointer.',
    keywords: 'composite decorateur facade proxy rmi stub skeleton filterinputstream synchronizedcollection starbuzz compiler',
  },
  {
    tab: 'behav-uml',
    title: 'Comportementaux : État, Stratégie, Objet nul, Template, Commande, Itérateur & Double Dispatch',
    tag: '4.2–4.3 · 5.1 · 5.3 · 5.5 · TD 3.6',
    code: `// Double Dispatch (MoneyBag.add) :
public Money add(Money amount) { return amount.addMoneyBag(this); }
// Objet nul OpenJDK : Collections.EMPTY_LIST / Optional.ifPresent(...)`,
    text: '• État (`TCP/IP`, `Connection`) : 1 classe par état, partageable si sans propriétés.\n• Stratégie (`SortedList`, `Comparator`, `HttpServlet`, templates C++) : famille d’algos interchangeables à l’exécution.\n• Objet nul (`Service→Log`, `NullCustomer`, `Collections.EMPTY_LIST`) : valeurs nulles typées sans tests `null` ; souvent Singleton ; ne peut PAS se transformer en objet réel ; alt. `Optional<T>`.\n• Template Method (`Application.openDocument`) : squelette + crochets (`Do-`).\n• Commande (`Executor`/`Runnable`, `Macro` + `editor::open`).\n• Itérateur : Externe vs Interne ; `modCount` fail-fast ; `NullIterator` (`isDone()==true`).\n• Double Dispatch : receveur dynamique, arguments STATIQUES.',
    keywords: 'state etat strategy strategie comparator httpservlet null object objet nul emptylist optional template method crochet command runnable lambda macro iterateur modcount nulliterator double dispatch moneybag',
  },
  {
    tab: 'behav-uml',
    title: 'UML ↔ Java JCF, Immuables & Associations bidirectionnelles',
    tag: 'TD 3.2 & 3.3',
    text: 'Immuable : `final class` + champs `private final` (thread-safe, clé fiable de Map, `Math.addExact` contre overflow). JCF : `{unique, unordered}` → `Set<T>` (`HashSet`) ; `{unique, ordered}` → `LinkedHashSet`/`SortedSet` ; `{nonunique, ordered}` → `List<T>` ; `{nonunique, unordered}` → `Collection<T>`. Visibilités UML : `-` privé, `+` public, `#` protégé, `~` paquet. Bidirectionnel (`Game↔Player`, `Player↔SecretMission`) : rompre anciens liens des 2 côtés + méthodes internes `basic*` sans récursion infinie !',
    keywords: 'uml java jcf set list collection unique ordered immuable mutable bidirectionnel integrite referentielle any wrapper',
  },
  {
    tab: 'evolution',
    title: 'Évolution Logicielle, 8 Lois de Lehman & 4 Types de Maintenance',
    tag: 'Cours 3 · Slides 3–22',
    text: '• Définitions : Évolution (Lehman & Ramil 2000) vs Maintenance (IEEE 610-12-1990 : après livraison). Vieillissement (Parnas 1994), Dette technique (intérêts composés), Legacy (Stroustrup : fonctionne et passe à l’échelle). Statique (manuelle + arrêt) vs Dynamique (auto à l’exécution).\n• 8 Lois de Lehman (Type E, projet FEAST ; Open Source 2009 confirme les 4 premières, pas les 4 suivantes) : 1. Changement continu · 2. Complexité croissante · 3. Autorégulation · 4. Stabilité organisationnelle · 5. Familiarité · 6. Croissance continue · 7. Dégradation qualité · 8. Rétroaction.\n• 4 Maintenances : Correction = Corrective (~20 %) + Préventive (~5 %) ; Amélioration = Adaptative (~20–25 %, lois/TVA/rachat) + Perfective (~50–55 % ★, part majoritaire !).',
    keywords: 'evolution maintenance lehman feast open source parnas dette technique legacy stroustrup statique dynamique corrective preventive adaptative perfective',
  },
  {
    tab: 'evolution',
    title: 'Lecture (40–60 %), Réingénierie (MoDisco), Métriques & ISO/IEC 14764',
    tag: 'Cours 3 · Slides 23–42',
    text: '• 40–60 % du temps de maintenance = lire et comprendre le code (R. C. Martin vs G. Booch ; 5 types de connaissances).\n• Réingénierie = Rétro-ingénierie (ex. Eclipse MoDisco : code → modèle abstrait) + Ingénierie directe (modèle → nouveau système).\n• Métriques (DeMarco 1982) : Taille (LOC), Effort, Calendrier, Qualité · Code City (Guava) · Tyranny of Metrics (J. Z. Muller : moyen, jamais une fin).\n• ISO/IEC 14764:2006 (6 activités) : 1. Mise en place → 2. Analyse (reproduire TDD, estimer, autoriser) → 3. Mise en œuvre (+ non-régression) → 4. Revue/Acceptation (QA) → 5. Migration (parallèle, données, backup) → 6. Retrait du service.',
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
        (m) => m.title.toLowerCase().includes(q) || m.text.toLowerCase().includes(q) || m.keywords.includes(q)
      );
    }
    return GL_MEMO_ITEMS.filter((m) => m.tab === tab);
  }, [q, tab]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div onClick={onClose} className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px]" />
      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-white dark:bg-slate-950 border-l border-rose-200/80 dark:border-slate-800 shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-5 py-4 bg-rose-50/70 dark:bg-slate-900/90">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white shadow-sm">
              <BookMarked className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white truncate">
                Mémo Express — Génie Logiciel &amp; Patrons GoF
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Coding, Tests, Smells, 12 Patrons GoF, Double Dispatch, UML↔Java &amp; Évolution ISO 14764 · Échap pour fermer
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            aria-label="Fermer le mémo"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="border-b border-slate-200 dark:border-slate-800 px-5 py-3 space-y-3 bg-white dark:bg-slate-950">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher (ex : Holder, Strategy, EmptyList, Déméter, Lehman, MoDisco, ISO 14764, RMI…)"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 pl-9 pr-8 py-2 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-rose-500 focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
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
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    tab === t.id
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-rose-400'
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
              className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <span className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-700 dark:text-rose-300 shrink-0">
                  {item.tag}
                </span>
              </div>
              {item.code && (
                <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3 font-mono text-[11px] text-rose-200 leading-relaxed">
                  <code>{item.code}</code>
                </pre>
              )}
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                {item.text}
              </p>
            </section>
          ))}
          {visible.length === 0 && (
            <p className="py-10 text-center text-sm text-slate-400">
              Aucun résultat pour « {query} » dans le Mémo GL.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
