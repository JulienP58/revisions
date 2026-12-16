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
  <section className="rounded-lg border border-zinc-300 bg-white p-3 space-y-2 break-inside-avoid">
    <div className="flex items-center justify-between gap-2 border-b border-zinc-200 pb-1">
      <h3 className="text-[12px] font-extrabold tracking-tight text-zinc-950">{title}</h3>
      {badge && (
        <span className="rounded bg-rose-100 px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-rose-800 shrink-0">
          {badge}
        </span>
      )}
    </div>
    <div className="text-[11px] leading-[1.45] text-zinc-800 space-y-1.5">{children}</div>
  </section>
);

const MiniCode: React.FC<{ title: string; code: string }> = ({ title, code }) => (
  <div className="rounded-md border border-zinc-200 bg-zinc-50 p-2">
    <div className="text-[10px] font-bold text-rose-700 mb-1">{title}</div>
    <pre className="font-mono text-[10px] leading-[1.38] text-zinc-900 whitespace-pre-wrap">{code}</pre>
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
      {/* Toolbar (hidden on print) */}
      <div className="print-a4-toolbar sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-900/95 px-4 sm:px-6 py-3 text-white shadow-lg">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-600">
            <FileText className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold leading-tight">
              Fiche A4 Essentielle (Recto-Verso) — Claire, Aérée &amp; 100 % Compréhensible
            </h2>
            <p className="text-[11px] text-zinc-400">
              Uniquement l’essentiel qui tombe aux examens (sans jargon inutile) · Prête à recopier ou imprimer en 2 pages A4
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 transition cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            Imprimer / PDF (A4)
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

      {/* 2 Clean, Breathable A4 Pages */}
      <div className="print-a4-pages mx-auto max-w-[900px] p-4 sm:p-6 space-y-6">
        {/* ==================== PAGE 1 : RECTO ==================== */}
        <article className="a4-sheet rounded-xl bg-white p-5 sm:p-6 text-zinc-900 shadow-2xl space-y-3">
          <header className="flex items-center justify-between border-b-2 border-zinc-900 pb-1.5">
            <div>
              <h1 className="text-base font-black tracking-tight text-zinc-950">
                CEL L3 · L’ESSENTIEL À RETENIR — RECTO (1/2)
              </h1>
              <p className="text-[10.5px] text-zinc-600">
                Gardes vs Assertions · Classe Immuable · UML → Java · Tests Unitaires · Refactorings &amp; Maintenance
              </p>
            </div>
            <span className="rounded bg-zinc-900 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
              RECTO
            </span>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* LEFT COLUMN */}
            <div className="space-y-3">
              <Box title="1. Garde vs Assertion vs @Nonnull" badge="Très fréquent">
                <p>Pour éviter les bugs et les valeurs <code>null</code>, on choisit selon la visibilité :</p>
                <ul className="list-disc pl-4 space-y-1">
                  <li>
                    <strong>Garde (programmation défensive)</strong> → dans une méthode <code>public</code>. On ne contrôle pas
                    qui nous appelle, donc on vérifie toujours et on lève une exception (<code>IllegalArgumentException</code>{' '}
                    ou <code>NullPointerException</code>). <strong>Toujours active en prod.</strong>
                  </li>
                  <li>
                    <strong>Assertion (<code>assert ...</code>)</strong> → dans une méthode <code>private</code>. Sert à vérifier
                    une condition qui ne devrait <em>jamais</em> être fausse (bug interne, « fail fast »).{' '}
                    <strong>Désactivée par défaut sans <code>-ea</code></strong>, lève <code>AssertionError</code>.
                  </li>
                  <li>
                    <strong><code>@Nonnull</code></strong> → aide l’IDE à prévenir les erreurs avant lancement, mais{' '}
                    <strong>n’a AUCUN effet à l’exécution</strong> !
                  </li>
                </ul>
              </Box>

              <Box title="2. Comment écrire une classe immuable" badge="Tombé 2 fois">
                <p>Un objet <strong>immuable</strong> (comme <code>String</code>) ne peut plus changer après sa création (sûr en multithread et comme clé de <code>Map</code>) :</p>
                <ol className="list-decimal pl-4 space-y-0.5">
                  <li>Déclarer la classe <strong><code>final</code></strong> (interdit une sous-classe modifiable).</li>
                  <li>Mettre tous les champs en <strong><code>private final</code></strong>.</li>
                  <li>Vérifier les paramètres dans le constructeur avec une <strong>garde</strong> (pas de <code>null</code>) et copier toute <code>List</code> reçue (<code>List.copyOf</code>).</li>
                  <li>Aucune méthode <code>void</code> qui modifie l’objet : on retourne une <strong>nouvelle instance</strong> !</li>
                </ol>
                <MiniCode
                  title="Exemple type : ImmutableRGB"
                  code={`public final class ImmutableRGB {
  private final short r, g, b;
  private final String name;
  public ImmutableRGB(short r, short g, short b, String name) {
    if (name == null || r < 0 || r > 255) throw new IllegalArgumentException();
    this.r = r; this.g = g; this.b = b; this.name = name;
  }
  public ImmutableRGB invert() { // retourne un NOUVEL objet !
    return new ImmutableRGB((short)(255-r), (short)(255-g), (short)(255-b), "Inv");
  }
}`}
                />
              </Box>

              <Box title="3. Traduire UML → Java (Attributs & Liens)" badge="CC 24 · Exam 25">
                <p>
                  <strong>Pourquoi une « stratégie d’implémentation » ?</strong> Car UML a une syntaxe unique mais{' '}
                  <strong>pas de sémantique unique</strong> : il faut fixer des règles pour traduire en Java.
                </p>
                <p>
                  <strong>3 façons de coder un attribut :</strong> (1) <em>Naïve</em> = champ public (casse l’encapsulation) ·{' '}
                  (2) <strong><em>Getter/Setter</em></strong> = protège l’encapsulation + permet lecture seule (mieux que naïve)
                  et utilise moins de mémoire/objets (mieux que Wrappers) · (3) <em>Wrapper</em> = 1 classe dédiée par attribut
                  (ex. <code>NameWrapper</code>).
                </p>
                <MiniCode
                  title="Association bidirectionnelle 0..1 ↔ 0..1 (4 lignes)"
                  code={`public void setTask(Task t) {
  this.unsetTask();      // 1. coupe mon ancien lien
  t.unsetEvent();        // 2. coupe l'ancien lien en face
  t.basicSetEvent(this); // 3. relie en face (sans boucle infinie)
  this.basicSetTask(t);  // 4. me relie à t
}`}
                />
              </Box>
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-3">
              <Box title="4. Tests Unitaires (JUnit 5), TDD & Maven" badge="Exam 25">
                <ul className="list-disc pl-4 space-y-1">
                  <li>
                    <strong>Unité</strong> = la <strong>plus petite partie testable</strong> d’un logiciel (1 méthode ou 1 classe).
                  </li>
                  <li>
                    <strong>3 qualités d’un bon test (IRA) :</strong>
                    <br />• <strong>Isolation</strong> : ne dépend pas des autres tests ni de l’ordre.
                    <br />• <strong>Reproductibilité</strong> : donne toujours le même résultat.
                    <br />• <strong>Atomicité</strong> : réussit ou échoue complètement (pas à moitié).
                  </li>
                  <li>
                    <strong>Exécuter le MOINS de code possible :</strong> si le test échoue, on trouve immédiatement d’où vient le bug !
                  </li>
                  <li>
                    <strong>Règles d’écriture :</strong> structure <strong>Given / When / Then</strong>, jamais de{' '}
                    <code>if</code> ou de boucle <code>for</code> dans un test ; utiliser <code>@ParameterizedTest</code> +{' '}
                    <code>@ValueSource</code> pour tester plusieurs entrées.
                  </li>
                  <li>
                    <strong>TDD :</strong> <code>Red</code> (écrire un test qui échoue) → <code>Green</code> (coder juste ce qu’il faut) →{' '}
                    <code>Refactor</code> (nettoyer).
                  </li>
                  <li>
                    <strong>Maven :</strong> <strong>Surefire</strong> lance les tests unitaires (<code>*Test.java</code>) ·{' '}
                    <strong>Failsafe</strong> lance les tests d’intégration (<code>*IT.java</code>).
                  </li>
                </ul>
              </Box>

              <Box title="5. Refactorings & Code Smells" badge="CC 24 · Exam 25">
                <p>
                  <strong>C’est quoi ?</strong> Réorganiser le code interne pour le rendre plus propre{' '}
                  <strong>sans changer ce que fait le programme</strong> (même les bugs existants restent !). On garde des
                  tests verts avant et après.
                </p>
                <ul className="list-disc pl-4 space-y-1">
                  <li>
                    <strong>Opération</strong> (1 transformation précise) vs <strong>Activité</strong> (la démarche globale).
                  </li>
                  <li>
                    <strong>Opérations de base :</strong> Classes (<code>Add, Remove, Rename</code>) · Attributs (
                    <code>+ Move, PullUp, PushDown</code>) · Méthodes (<code>+ Changement de signature</code>).
                  </li>
                  <li>
                    <strong><code>Push Down Field</code> (descendre un champ d’une mère <code>C</code> vers ses filles) — 3 conditions :</strong>{' '}
                    (1) pas <code>private</code>, (2) pas utilisé dans les méthodes de <code>C</code>, (3) pas utilisé sur des instances de <code>C</code>.
                  </li>
                  <li>
                    <strong>4 Smells (mauvaises odeurs) à connaître :</strong>
                    <br />• <em>Chaîne de messages</em> (<code>a.b().c()</code>) → viole la <strong>loi de Déméter</strong>.
                    <br />• <em>Généralité spéculative</em> (code « au cas où ») → viole <strong>YAGNI</strong>.
                    <br />• <em>Héritage refusé</em> (fille qui n’est pas une vraie mère) → viole <strong>LSP</strong>.
                    <br />• <em>Middle Man</em> (classe qui ne fait que déléguer) → sauf <strong>Façade</strong> et <strong>Médiateur</strong>.
                  </li>
                </ul>
              </Box>

              <Box title="6. Vocabulaire SWEBOK & Maintenance" badge="Repères">
                <ul className="list-disc pl-4 space-y-0.5">
                  <li>
                    <strong>Mise en œuvre</strong> (ancien : juste coder) ≠ <strong>Construction</strong> (moderne : conception + code + tests + debug) ≠{' '}
                    <strong>Évolution</strong> (produire une nouvelle version depuis une version déjà en service).
                  </li>
                  <li>
                    <strong>4 types de maintenance :</strong> <strong>Perfective ~50 %</strong> (nouvelles fonctions),{' '}
                    <strong>Adaptative ~25 %</strong> (nouvel OS/env), <strong>Corrective ~20 %</strong> (bugs),{' '}
                    <strong>Préventive ~5 %</strong> (refactoring).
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
                CEL L3 · DESIGN PATTERNS (L’ESSENTIEL) — VERSO (2/2)
              </h1>
              <p className="text-[10.5px] text-zinc-600">
                Les 4 patrons à savoir coder + Comment reconnaître tous les autres sans les confondre
              </p>
            </div>
            <span className="rounded bg-rose-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
              VERSO
            </span>
          </header>

          {/* 1. The 4 patterns you actually code */}
          <Box title="1. Les 4 Patrons à savoir CODER (tombés aux annales 2023–2026)" badge="Gros points !">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <MiniCode
                title="A. Singleton — 1 seule instance partagée (Holder)"
                code={`public class System {
  private System() {} // interdit "new System()" dehors
  public static System getInstance() {
    return Holder.INSTANCE; // créé au 1er appel, thread-safe
  }
  private static class Holder {
    static final System INSTANCE = new System();
  }
}`}
              />
              <MiniCode
                title="B. Décorateur — Ajouter un bonus sans toucher la classe"
                code={`public interface Character { int defend(); int attack(); }

public class ShieldDecorator implements Character {
  private final Character c; // l'objet qu'on enveloppe
  public ShieldDecorator(Character c) { this.c = c; }
  public int defend() { return c.defend() * 3; } // modifié !
  public int attack() { return c.attack(); }     // délégué
}`}
              />
              <MiniCode
                title="C. État (State) — 1 classe par état (fini les gros if !)"
                code={`public interface ThreadState {
  // Par défaut, toute action interdite lève une exception :
  default void run() { throw new IllegalStateException(); }
  default void sleep() { throw new IllegalStateException(); }
}
public class Ready implements ThreadState {
  private final Thread t;
  public void run() { t.setStateRunning(); } // transition !
}`}
              />
              <MiniCode
                title="D. Poids mouche (Flyweight) — Cache d’objets en RAM"
                code={`public final class ImmutableInt {
  private static final ImmutableInt[] CACHE = new ImmutableInt[256];
  private final int value;
  private ImmutableInt(int v) { this.value = v; }
  public static ImmutableInt valueOf(int v) {
    return (v >= 0 && v < 256) ? CACHE[v] : new ImmutableInt(v);
  }
}`}
              />
            </div>
            <p className="text-[10.5px] pt-0.5">
              <strong>Question d’examen classique :</strong> Qu’est-ce qu’on réutilise dans un Design Pattern ?{' '}
              <strong>L’expérience et la stratégie de conception</strong> (pas un fichier de code copier-coller !).
            </p>
          </Box>

          {/* 2. Don't confuse the look-alikes */}
          <Box title="2. Comment ne JAMAIS confondre les « faux-amis »" badge="4 duels clés">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[10.8px]">
              <div className="rounded-md border border-zinc-200 p-2 space-y-1">
                <p className="font-bold text-emerald-800">Ceux qui enveloppent un objet (Structuraux)</p>
                <p>• <strong>Décorateur</strong> : garde la <em>même interface</em> et <strong>ajoute un comportement</strong> (ex. Bouclier sur Personnage).</p>
                <p>• <strong>Proxy</strong> : garde la <em>même interface</em> mais <strong>contrôle ou retarde l’accès</strong> (ex. charger une image seulement quand on l’affiche).</p>
                <p>• <strong>Adaptateur</strong> : <strong>change l’interface</strong> pour rendre 2 classes incompatibles (comme un adaptateur de prise).</p>
                <p>• <strong>Façade</strong> : cache un <strong>gros sous-système complexe</strong> derrière 1 classe simple.</p>
              </div>
              <div className="rounded-md border border-zinc-200 p-2 space-y-1">
                <p className="font-bold text-indigo-800">Comportements &amp; Fabriques</p>
                <p>• <strong>Stratégie</strong> : c’est le <strong>client qui choisit</strong> l’algorithme (ex. choisir tri rapide ou tri fusion).</p>
                <p>• <strong>État</strong> : l’objet <strong>change de comportement tout seul</strong> selon son cycle de vie (Prêt → En cours → Bloqué).</p>
                <p>• <strong>Template Method</strong> : utilise l’<strong>héritage</strong> : la mère fixe le plan général, les filles remplissent juste quelques étapes (crochets).</p>
                <p>• <strong>Factory Method</strong> crée <strong>1 objet</strong> (via sous-classes) · <strong>Abstract Factory</strong> crée <strong>toute une famille</strong> cohérente.</p>
              </div>
            </div>
          </Box>

          {/* 3. The other patterns in 1 plain French sentence */}
          <Box title="3. Les autres patrons du cours en 1 phrase simple (pour le QCM)" badge="Compris en 10s">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-[10.8px]">
              <p><strong>• Composite :</strong> manipuler un élément seul ou un groupe d’éléments de la même façon (ex. Fichier et Dossier).</p>
              <p><strong>• Objet nul (Null Object) :</strong> remplacer <code>null</code> par un objet « neutre » qui ne fait rien (fini les <code>if != null</code>).</p>
              <p><strong>• Commande :</strong> mettre une action dans un objet pour la stocker, la mettre en file ou faire Annuler (Undo).</p>
              <p><strong>• Itérateur :</strong> parcourir les éléments d’une collection un par un sans savoir comment elle est stockée.</p>
              <p><strong>• Observateur :</strong> prévenir automatiquement tous les abonnés quand un objet change (ex. bouton / MVC).</p>
              <p><strong>• Médiateur :</strong> une « tour de contrôle » qui gère les échanges entre objets pour éviter qu’ils se connaissent tous.</p>
              <p><strong>• Monteur (Builder) :</strong> construire un objet complexe étape par étape (ex. <code>StringBuilder</code>).</p>
              <p><strong>• Prototype :</strong> créer un nouvel objet en <strong>clonant</strong> un modèle existant.</p>
              <p><strong>• Pont (Bridge) :</strong> séparer une abstraction et son implémentation pour faire évoluer les deux indépendamment.</p>
              <p><strong>• Double Dispatch :</strong> en Java, faire 2 appels polymorphes (<code>a.add(b) → b.addA(this)</code>) pour dépendre des 2 types réels.</p>
            </div>
          </Box>
        </article>
      </div>
    </div>
  );
};
