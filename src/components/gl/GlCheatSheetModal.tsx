import React, { useEffect } from 'react';
import { FileText, Printer, X } from 'lucide-react';

interface GlCheatSheetModalProps {
  open: boolean;
  onClose: () => void;
}

const Box: React.FC<{ title: string; badge?: string; children: React.ReactNode }> = ({
  title,
  badge,
  children,
}) => (
  <section className="rounded-lg border border-zinc-300 bg-white p-2.5 space-y-1.5 break-inside-avoid">
    <div className="flex items-center justify-between gap-2 border-b border-zinc-200 pb-1">
      <h3 className="text-[11px] font-extrabold uppercase tracking-wide text-zinc-900">{title}</h3>
      {badge && (
        <span className="rounded bg-rose-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-rose-800">
          {badge}
        </span>
      )}
    </div>
    <div className="text-[10.5px] leading-[1.38] text-zinc-800 space-y-1">{children}</div>
  </section>
);

const MiniCode: React.FC<{ title: string; code: string }> = ({ title, code }) => (
  <div className="rounded border border-zinc-200 bg-zinc-50 p-1.5">
    <div className="text-[9.5px] font-bold text-rose-700 mb-0.5">{title}</div>
    <pre className="font-mono text-[9.3px] leading-[1.32] text-zinc-900 whitespace-pre-wrap">{code}</pre>
  </div>
);

export const GlCheatSheetModal: React.FC<GlCheatSheetModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="print-a4-overlay fixed inset-0 z-50 overflow-y-auto bg-zinc-950/75 backdrop-blur-xs">
      {/* Sticky Toolbar (hidden on print) */}
      <div className="print-a4-toolbar sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-900/95 px-4 sm:px-6 py-3 text-white shadow-lg">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-600">
            <FileText className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold leading-tight">
              Fiche A4 Recto-Verso — Antisèche Examen CEL (100 % du programme + 5 annales)
            </h2>
            <p className="text-[11px] text-zinc-400">
              Prête à recopier à la main ou à imprimer / enregistrer en PDF (format A4 · 2 pages exactes)
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 transition cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            Imprimer / PDF (A4 Recto-Verso)
          </button>
          <button
            onClick={onClose}
            className="rounded-xl border border-zinc-700 bg-zinc-800 p-2 text-zinc-300 hover:text-white transition cursor-pointer"
            aria-label="Fermer la fiche A4"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 2 A4 Pages Container */}
      <div className="print-a4-pages mx-auto max-w-[920px] p-4 sm:p-6 space-y-6">
        {/* ==================== PAGE 1 : RECTO ==================== */}
        <article className="a4-sheet rounded-xl bg-white p-5 sm:p-6 text-zinc-900 shadow-2xl space-y-3">
          <header className="flex items-center justify-between border-b-2 border-zinc-900 pb-1.5">
            <div>
              <h1 className="text-base font-black tracking-tight text-zinc-950">
                CEL L3 · FICHE EXAMEN A4 — RECTO (1/2)
              </h1>
              <p className="text-[10px] text-zinc-600">
                SWEBOK · Coding Techniques · Immuabilité · Mapping UML→Java · Tests &amp; TDD · Refactorings · Smells · Évolution
              </p>
            </div>
            <span className="rounded bg-zinc-900 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
              PAGE 1 · RECTO
            </span>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {/* LEFT COLUMN */}
            <div className="space-y-2.5">
              <Box title="1. SWEBOK & Coding Techniques" badge="Exam 25 · CC 23">
                <p>
                  <strong>Mise en œuvre (Implémentation)</strong> = phase ancienne limitée au codage ·{' '}
                  <strong>Construction</strong> = activité moderne (conception + code + TU/TI + debug) ·{' '}
                  <strong>Évolution</strong> = produire une nouvelle version depuis une version en prod (partage conception, tests, code, refactoring).
                </p>
                <ul className="list-disc pl-3.5 space-y-0.5">
                  <li>
                    <strong>Garde (Défensif)</strong> : méthode <code>public</code>, toujours actif en prod, lève{' '}
                    <code>IllegalArgumentException</code> / <code>NullPointerException</code> (client peut rattraper).
                  </li>
                  <li>
                    <strong>Assertion (Assertif)</strong> : méthode <code>private</code> (« fail fast », empêche l’impossible),{' '}
                    <strong>désactivé sans <code>-ea</code></strong>, lève <code>AssertionError</code>.
                  </li>
                  <li>
                    <strong><code>@Nonnull</code> / <code>@Nullable</code></strong> : analyse statique &amp; IDE uniquement (
                    <strong>0 impact runtime</strong>).
                  </li>
                  <li>
                    <strong>Anti-NPE</strong> : <code>"const".equals(s)</code> · <code>Objects.equals</code> ·{' '}
                    <code>Optional.ofNullable(x)</code> (jamais <code>of(null)</code>).
                  </li>
                  <li>
                    <strong>Logs JDK</strong> : <code>SEVERE &gt; WARNING &gt; INFO &gt; CONFIG &gt; FINE &gt; FINER &gt; FINEST</code>.{' '}
                    <strong>Log4j</strong> : <code>FATAL &gt; ERROR &gt; WARN &gt; INFO &gt; DEBUG &gt; TRACE</code>.
                  </li>
                </ul>
              </Box>

              <Box title="2. Classes Immuables vs Muables" badge="CC 24 · CC 25">
                <ul className="list-disc pl-3.5 space-y-0.5">
                  <li>
                    <strong>4 règles classe immuable</strong> : (1) <code>public final class</code> (pas d’héritage mutable),
                    (2) champs intrinsèques <code>private final</code>, (3) aucun mutateur (méthodes retournent{' '}
                    <code>new ...</code>, jamais <code>void</code>), (4) <strong>copie défensive</strong> (<code>List.copyOf</code>)
                    à l’entrée &amp; sortie de tout champ mutable + garde anti-<code>null</code>.
                  </li>
                  <li>
                    <strong>Immuable</strong> (<code>String</code>, <code>Integer</code>, <code>URL</code>, <code>File</code>) :{' '}
                    <strong>thread-safe</strong>, sûrs comme <strong>clés de <code>Map</code></strong>, + d’allocations (compensable par Flyweight).
                  </li>
                  <li>
                    <strong>Muable</strong> (<code>StringBuilder</code>, <code>ArrayList</code>) : modifié sur place, - de RAM,{' '}
                    <strong>interdit comme clé de <code>Map</code></strong>.
                  </li>
                  <li>
                    <strong>Overflow entiers</strong> : <code>Math.addExact</code> / <code>subtractExact</code> / <code>multiplyExact</code>.
                  </li>
                </ul>
              </Box>

              <Box title="3. Mapping UML → Java & Bidirectionnel" badge="CC 24 · Exam 25">
                <p>
                  <strong>Limites UML</strong> : syntaxe unique multi-contextes (confusion) + <strong>pas de sémantique unique</strong>{' '}
                  ⇒ besoin d’une <strong>stratégie d’implémentation</strong> (règles de traduction + table de types).
                </p>
                <p>
                  <strong>3 stratégies d’attributs :</strong> (1) <em>Naïve</em> (champ public, casse encapsulation) · (2){' '}
                  <strong><em>Getter/Setter</em></strong> (respecte encapsulation + lecture seule/dérivé vs naïve ; moins de RAM/objets vs wrappers) · (3){' '}
                  <em>Classes-Enveloppes (Wrappers)</em> (logique isolée ex. <code>NameWrapper</code>, mais prolifération d’objets).
                </p>
                <p>
                  <strong>UML → JCF :</strong> <code>{'{nonunique, unordered}'}</code>→<code>Collection</code> ·{' '}
                  <code>{'{nonunique, ordered}'}</code>→<code>List</code> · <code>{'{unique, unordered}'}</code>→<code>Set</code> ·{' '}
                  <code>{'{unique, ordered}'}</code>→<code>LinkedHashSet</code>/<code>SortedSet</code>.
                </p>
                <MiniCode
                  title="Association bidirectionnelle [0..1]—[0..1] (Task ↔ Event)"
                  code={`public void setTask(Task t) {
  this.unsetTask();          // 1. détache ancien côté Event
  t.unsetEvent();            // 2. détache ancien côté Task
  t.basicSetEvent(this);     // 3. lie Task sans récursion
  this.basicSetTask(t);      // 4. lie Event
}`}
                />
              </Box>
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-2.5">
              <Box title="4. Tests Unitaires, TDD, JUnit 5 & Maven" badge="Exam 25">
                <ul className="list-disc pl-3.5 space-y-0.5">
                  <li>
                    <strong>Unité</strong> = plus petite partie testable · <code>TestCase</code> = <code>Data + Script + Oracle</code>.
                  </li>
                  <li>
                    <strong>3 propriétés (IRA)</strong> : <strong>Isolation</strong> (indépendant de l’ordre),{' '}
                    <strong>Reproductibilité</strong> (même résultat à code constant), <strong>Atomicité</strong> (passe ou échoue totalement).
                  </li>
                  <li>
                    <strong>Portée minimale</strong> : exécuter <strong>le MOINS de code possible</strong> (localisation immédiate du bug).
                    Flux unique (<strong>jamais <code>if/for/while</code></strong>), structure <strong>Given / When / Then</strong>, tester des{' '}
                    <strong>comportements</strong>.
                  </li>
                  <li>
                    <strong>TDD</strong> : <code>Red → Green (YAGNI) → Refactor</code> · Legacy code : tests de caractérisation d’abord.
                  </li>
                  <li>
                    <strong>JUnit 5</strong> : <code>@BeforeEach</code>/<code>@AfterEach</code> (par test) vs <code>@BeforeAll</code>/<code>@AfterAll</code>{' '}
                    (<code>static</code>, 1 fois) ; <code>@ParameterizedTest</code> + <code>@ValueSource</code> / <code>@MethodSource</code>.
                  </li>
                  <li>
                    <strong>Maven</strong> : <strong>Surefire</strong> (phase <code>test</code>, <code>*Test.java</code>, ignore{' '}
                    <code>*Abstract*</code>) vs <strong>Failsafe</strong> (<code>integration-test</code>, <code>*IT.java</code>).
                  </li>
                </ul>
              </Box>

              <Box title="5. Refactorings & Code Smells" badge="CC 24 · Exam 24/25">
                <ul className="list-disc pl-3.5 space-y-0.5">
                  <li>
                    <strong>Opération</strong> (transformation élémentaire préservant le comportement, <em>bugs inclus</em>) vs{' '}
                    <strong>Activité</strong> (processus). <strong>3 origines</strong> : maintenance/évolution, applis, frameworks.
                  </li>
                  <li>
                    <strong>Catalogue de base</strong> : Classes (<code>Add, Remove, Rename</code>) · Attributs (
                    <code>+ Move, PullUp, PushDown</code>) · Méthodes (<code>+ Changement de signature</code>).
                  </li>
                  <li>
                    <strong>3 préconditions <code>Push Down Field</code> (CC 24)</strong> : (1) champ non <code>private</code> · (2) non
                    référencé dans méthodes de <code>C</code> · (3) non référencé sur instances de <code>C</code>.
                  </li>
                  <li>
                    <strong>Couples Smell → Principe</strong> : Chaîne de messages (<code>a.b().c()</code>) → <strong>Loi de Déméter</strong> ·
                    Généralité spéculative → <strong>YAGNI</strong> · Héritage refusé (<em>Refused Bequest</em>) → <strong>LSP</strong> ·
                    Méthodes utilitaires (<code>static</code> sans <code>this</code>) → <strong>SRP</strong> · <em>Middle Man</em> légitime ={' '}
                    <strong>Façade &amp; Médiateur</strong>.
                  </li>
                </ul>
              </Box>

              <Box title="6. Évolution Logicielle, Lehman & ISO 14764" badge="Chap. 7">
                <ul className="list-disc pl-3.5 space-y-0.5">
                  <li>
                    <strong>4 Maintenances (%)</strong> : <strong>Perfective 50–55 %</strong> (nouvelles fonctions/perfs) ·{' '}
                    <strong>Adaptative 20–25 %</strong> (OS/env) · <strong>Corrective 20 %</strong> (bugs) ·{' '}
                    <strong>Préventive 5 %</strong> (dette/refactoring).
                  </li>
                  <li>
                    <strong>8 Lois de Lehman (systèmes E)</strong> : 1. Changement continu · 2. Complexité croissante ·
                    3. Autorégulation · 4. Stabilité organisationnelle · 5. Conservation familiarité · 6. Croissance continue ·
                    7. Qualité déclinante · 8. Système à rétroaction.
                  </li>
                  <li>
                    <strong>Réingénierie</strong> = Rétro-ingénierie (code → modèle) + Restructuration + Ingénierie directe (modèle → code).
                    Outil : <strong>MoDisco</strong>. <strong>ISO/IEC 14764</strong> : 6 phases (Initialisation, Analyse, Modification,
                    Revue/Acceptation, Migration, Retrait).
                  </li>
                </ul>
              </Box>
            </div>
          </div>
        </article>

        {/* ==================== PAGE 2 : VERSO ==================== */}
        <article className="a4-sheet rounded-xl bg-white p-5 sm:p-6 text-zinc-900 shadow-2xl space-y-3">
          <header className="flex items-center justify-between border-b-2 border-zinc-900 pb-1.5">
            <div>
              <h1 className="text-base font-black tracking-tight text-zinc-950">
                CEL L3 · FICHE EXAMEN A4 — VERSO (2/2)
              </h1>
              <p className="text-[10px] text-zinc-600">
                Design Patterns : 4 Squelettes Java Tier 1 · 4 Duels Faux-Amis · Catalogue complet des 23 Patrons GoF + Objet nul &amp; Double Dispatch
              </p>
            </div>
            <span className="rounded bg-rose-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
              PAGE 2 · VERSO
            </span>
          </header>

          {/* Top: 4 Tier-1 Code Skeletons */}
          <Box title="1. Les 4 Squelettes Java Tier 1 (tombés en code aux annales 2023–2026)" badge="À savoir coder">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <MiniCode
                title="Singleton (Holder paresseux & thread-safe — CC 24)"
                code={`public class System {
  private System() {}
  public static System getInstance() { return Holder.I; }
  private static class Holder {
    static final System I = new System();
  }
}`}
              />
              <MiniCode
                title="Décorateur (Character + Shield ×3 — CC 23 & CC 25)"
                code={`public interface Character { int defend(); int attack(); }
public class ShieldDecorator implements Character {
  private final Character c;
  public ShieldDecorator(Character c) { this.c = c; }
  public int defend() { return c.defend() * 3; }
  public int attack() { return c.attack(); }
}`}
              />
              <MiniCode
                title="État (ThreadState default throws — Exam 25)"
                code={`public interface ThreadState {
  default void run() { throw new IllegalStateException(); }
}
public class Ready implements ThreadState {
  private final Thread t;
  public void run() { t.setStateRunning(); }
}`}
              />
              <MiniCode
                title="Poids mouche / Flyweight + valueOf (TD ImmutableInt)"
                code={`public final class ImmutableInt {
  private static final ImmutableInt[] CACHE = new ImmutableInt[256];
  private final int val;
  private ImmutableInt(int v) { this.val = v; }
  public static ImmutableInt valueOf(int v) {
    return (v >= 0 && v < 256) ? CACHE[v] : new ImmutableInt(v);
  }
}`}
              />
            </div>
            <p className="pt-0.5 text-[10px]">
              <strong>Double Dispatch (<code>Money</code>) :</strong> Java = simple dispatch ⇒ 2 appels polymorphes inversant receveur/argument :{' '}
              <code>m1.add(m2)</code> appelle <code>m2.addSingleMoney(this)</code>.{' '}
              <strong>Réutilisable dans un patron (Exam 25) :</strong> la <strong>connaissance / stratégie de conception</strong> (pas du code copier-coller).
            </p>
          </Box>

          {/* Middle: 4 Faux-Amis Duels */}
          <Box title="2. Tableau anti-pièges — Distinguer les Faux-Amis en examen" badge="Ultra-fréquent">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5 text-[10px]">
              <div className="rounded border border-zinc-200 p-1.5">
                <strong>Décorateur vs Proxy vs Adaptateur vs Façade</strong>
                <ul className="list-disc pl-3.5 mt-0.5 space-y-0.5">
                  <li><strong>Décorateur</strong> : <em>même interface</em>, ajoute/empile du comportement métier dynamiquement.</li>
                  <li><strong>Proxy</strong> : <em>même interface</em>, contrôle/diffère/déporte l’accès (virtuel, protection, RMI).</li>
                  <li><strong>Adaptateur</strong> : <em>CHANGE l’interface</em> d’une classe existante incompatible.</li>
                  <li><strong>Façade</strong> : simplifie un <em>sous-système entier</em> derrière une interface unifiée.</li>
                </ul>
              </div>
              <div className="rounded border border-zinc-200 p-1.5">
                <strong>Stratégie vs État vs Template Method · Factory</strong>
                <ul className="list-disc pl-3.5 mt-0.5 space-y-0.5">
                  <li><strong>Stratégie</strong> : composition, le <em>client choisit</em> l’algorithme (<code>Comparator</code>).</li>
                  <li><strong>État</strong> : composition, <em>transitions internes</em> pilotent le cycle de vie (vs Enum : + extensible/maintenable, un peu - rapide).</li>
                  <li><strong>Template Method</strong> : <em>héritage</em>, fixe le squelette + crochets <code>Do-</code>.</li>
                  <li><strong>Factory Method</strong> (1 produit, sous-classes) vs <strong>Abstract Factory</strong> (famille cohérente).</li>
                </ul>
              </div>
            </div>
          </Box>

          {/* Bottom: Complete 23 GoF + Null Object 1-liner Table */}
          <Box title="3. Memento Express des 23 Patrons GoF + Objet nul (QCM Officiel)" badge="23/23 au QCM">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[9.8px] leading-[1.35]">
              <div>
                <p className="font-bold text-amber-800 border-b border-amber-200 pb-0.5 mb-1">CRÉATION (5)</p>
                <ul className="space-y-0.5">
                  <li><strong>Singleton</strong> : 1 instance unique + accès global paresseux.</li>
                  <li><strong>Factory Method</strong> : sous-classes choisissent le produit créé.</li>
                  <li><strong>Abstract Factory</strong> : crée des <em>familles</em> de produits compatibles.</li>
                  <li><strong>Monteur (Builder)</strong> : sépare construction pas à pas &amp; représentation.</li>
                  <li><strong>Prototype</strong> : instancie par <em>clonage</em> (chargement dynamique).</li>
                </ul>
                <p className="font-bold text-emerald-800 border-b border-emerald-200 pb-0.5 mt-2 mb-1">STRUCTURAUX (7)</p>
                <ul className="space-y-0.5">
                  <li><strong>Adaptateur</strong> : convertit une interface existante.</li>
                  <li><strong>Pont (Bridge)</strong> : découple abstraction &amp; implémentation.</li>
                  <li><strong>Composite</strong> : hiérarchie arbre (partie/tout uniforme).</li>
                  <li><strong>Décorateur</strong> : ajoute des responsabilités dynamiquement.</li>
                  <li><strong>Façade</strong> : interface simple sur sous-système complexe.</li>
                  <li><strong>Poids mouche</strong> : partage l’état intrinsèque (RAM).</li>
                  <li><strong>Proxy</strong> : mandataire contrôlant l’accès à un objet.</li>
                </ul>
              </div>

              <div className="sm:col-span-2">
                <p className="font-bold text-indigo-800 border-b border-indigo-200 pb-0.5 mb-1">
                  COMPORTEMENTAUX (11 GoF + Objet nul)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-0.5">
                  <p><strong>Chaîne de resp.</strong> : passe une requête le long d’une chaîne jusqu’au bon gestionnaire.</p>
                  <p><strong>Commande</strong> : encapsule une action en objet (paramétrer, file, Undo, <code>Runnable</code>).</p>
                  <p><strong>Interpréteur</strong> : grammaire + évaluation d’un langage sous forme d’AST.</p>
                  <p><strong>Itérateur</strong> : parcourt un agrégat sans exposer sa structure interne (externe vs interne).</p>
                  <p><strong>Médiateur</strong> : centralise des communications complexes entre collègues.</p>
                  <p><strong>Memento</strong> : sauvegarde/restaure un instantané d’état sans casser l’encapsulation.</p>
                  <p><strong>Observateur</strong> : notifie 1-à-N abonnés sans couplage fort sur leur identité.</p>
                  <p><strong>État (State)</strong> : change le comportement d’un objet selon son état courant.</p>
                  <p><strong>Stratégie</strong> : encapsule des variantes interchangeables d’un algorithme.</p>
                  <p><strong>Template Method</strong> : squelette d’algo fixe + crochets d’extension en sous-classes.</p>
                  <p><strong>Visiteur</strong> : ajoute de nouvelles opérations sur une structure d’objets hétérogène.</p>
                  <p><strong>Objet nul (Null Object)</strong> : objet neutre sans effet remplaçant <code>null</code> (supprime les <code>if != null</code>).</p>
                </div>
              </div>
            </div>
          </Box>
        </article>
      </div>
    </div>
  );
};
