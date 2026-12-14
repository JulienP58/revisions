import { ExCode, ExTable, ResultBanner } from '../../exercises/exPrimitives';
import { GlWorkedExercise } from './glExTypes';

export const GL_EX_TD3: GlWorkedExercise[] = [
  {
    id: 'gl-ex-341',
    group: 'td34_35',
    moduleId: 'g3',
    ref: 'TD 3.4.1',
    title: 'Préconditions de refactoring Java sur les champs (Hiérarchie A ← {E,B,F}, B ← {C,D})',
    prompt: (
      <p>
        Soit la hiérarchie <code className="font-mono">A ← {'{E, B, F}'}</code> et{' '}
        <code className="font-mono">B ← {'{C, D}'}</code>. Énumérer les préconditions Java garantissant la préservation
        du comportement pour les 6 opérations appliquées à la classe <code className="font-mono">B</code> :{' '}
        <code className="font-mono">addInstanceField</code>, <code className="font-mono">addStaticField</code>,{' '}
        <code className="font-mono">rename</code>, <code className="font-mono">delete</code>,{' '}
        <code className="font-mono">pullUp</code> et <code className="font-mono">pushDown</code>.
      </p>
    ),
    steps: [
      {
        title: '1. Ajout (addInstanceField & addStaticField) et Renommage / Suppression',
        body: (
          <ExTable
            headers={['Opération sur B', 'Préconditions indispensables en Java']}
            monoCols={[0]}
            rows={[
              [
                'addInstanceField(B, f)',
                '1) `f.name` est un identifiant Java valide ; 2) `B` ne déclare pas déjà un champ du même nom ; 3) Si `A` (ou une interface) possède déjà un champ accessible de même nom, l’ajout ne doit pas le masquer (`shadowing`) là où `B`, `C` ou `D` y accédaient sans `super.` ; 4) Le type de `f` est accessible dans `B` et son initialisation n’a aucun effet de bord observable.',
              ],
              [
                'addStaticField(B, f)',
                'Mêmes préconditions + vérifier l’absence d’ambiguïté/masquage lors des accès statiques (`C.x`, `D.x`, `import static B.*`) et aucune initialisation statique à effet de bord visible.',
              ],
              [
                'rename(f, newName)',
                '1) `newName` est un identifiant valide distinct des champs de `B` ; 2) Tous les sites d’accès à `f` sont accessibles et réécrivibles ; 3) `newName` ne masque pas un champ hérité de `A` utilisé dans `B`, `C` ou `D`, ni n’est capturé par une variable locale / paramètre du même nom dans les méthodes qui accèdent à `f` sans `this.`.',
              ],
              [
                'delete(B, f)',
                '1) `f` est effectivement déclaré dans `B` ; 2) Aucune référence à `f` n’existe nulle part (dans `B`, `C`, `D`, ailleurs ou par réflexion/sérialisation) ; 3) Son initialiseur n’a aucun effet de bord observable.',
              ],
            ]}
          />
        ),
      },
      {
        title: '2. Transfert dans la hiérarchie : pullUp(B, f) & pushDown(B, f)',
        body: (
          <div className="space-y-2.5">
            <ExTable
              headers={['Opération sur B', 'Préconditions indispensables en Java']}
              monoCols={[0]}
              rows={[
                [
                  'pullUp(B, f) (B → A)',
                  '1) `B` possède une super-classe modifiable `A` ; 2) `A` ne déclare pas déjà un champ de même nom ; 3) Aucun masquage ni conflit dans les classes sœurs `E` et `F` (si `E`/`F` accédaient à un champ homonyme d’une interface ou super-classe) ; 4) Visibilité : si `f` était `private` dans `B` (ou package-private et `A` est dans un autre package), élargir sa visibilité (ex. `protected`) ; 5) Si `f` est `final`, `A` doit pouvoir l’initialiser dans ses constructeurs.',
                ],
                [
                  'pushDown(B, f) (B → C, D)',
                  '1) `B` a au moins une sous-classe cible (`C`, `D`) ; 2) Aucune méthode restant dans `B` ni aucun code manipulant une référence de type statique `B` n’accède à `f` ; 3) `C` et `D` ne déclarent pas déjà un champ du même nom ; 4) Aucun accès ne repose sur `B.f` (si statique) et l’ordre d’initialisation des constructeurs reste équivalent.',
                ],
              ]}
            />
            <ResultBanner>
              Réflexe Java : toujours vérifier <strong>3 dimensions</strong> — (1) collisions de noms, (2) masquage (
              <code className="font-mono">shadowing</code>) dans la hiérarchie et variables locales, (3) visibilité (
              <code className="font-mono">private</code> / package / <code className="font-mono">protected</code>) et
              initialisation des champs <code className="font-mono">final</code> !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'gl-ex-342',
    group: 'td34_35',
    moduleId: 'g3',
    ref: 'TD 3.4.2',
    title: 'Préconditions de refactoring Java sur les méthodes (pullUp, pushDown, moveMethod)',
    prompt: (
      <p>
        Sur la même hiérarchie <code className="font-mono">A ← {'{E, B, F}'}</code>,{' '}
        <code className="font-mono">B ← {'{C, D}'}</code>, énoncer les préconditions de{' '}
        <code className="font-mono">pullUpMethod(B, m)</code>,{' '}
        <code className="font-mono">pushDownMethod(B, m)</code> et{' '}
        <code className="font-mono">moveMethod(B, m, d)</code>.
      </p>
    ),
    steps: [
      {
        title: '1. Tableau complet des préconditions pour les 3 opérations sur méthodes',
        body: (
          <ExTable
            headers={['Opération', 'Préconditions Java détaillées']}
            monoCols={[0]}
            rows={[
              [
                'pullUpMethod(B, m)',
                '1) `A` est modifiable et ne définit pas de méthode de même signature (ou uniquement abstraite compatible) ; 2) Tous les champs/méthodes utilisés dans le corps de `m` sont accessibles depuis `A` (sinon il faut les remonter ou déclarer des crochets abstraits dans `A`) ; 3) Aucun appel `super.x()` dans `m` ne change de cible ; 4) Ne pas casser ni modifier la liaison dynamique des classes sœurs `E` et `F` (si `E`/`F` déclarent une méthode de même signature avec type de retour/visibilité/throws incompatible, ou appelaient une surcharge héritée).',
              ],
              [
                'pushDownMethod(B, m)',
                '1) Aucune méthode de `B` (ni aucun client typé `B` ou `A`) n’invoque `m` ; 2) `m` n’implémente pas une méthode abstraite/d’interface requise par `B` (sauf si `B` est abstraite) ; 3) Aucun appel `super.m()` depuis `C`/`D` ; 4) `C` et `D` ne possèdent pas de définition incompatible ; 5) Tous les membres `private` de `B` utilisés par `m` restent accessibles depuis `C`/`D` (ex. passés `protected`).',
              ],
              [
                'moveMethod(B, m, D)',
                '1) `D` est modifiable et ne possède pas déjà une méthode de signature conflictuelle ; 2) `B` dispose d’un chemin vers une instance de `D` (champ, paramètre ou méthode statique) pour déléguer ou rediriger les appels ; 3) Tous les champs/méthodes de `B` utilisés dans `m` sont accessibles depuis `D` (ou `B` est passé en paramètre à `m`) ; 4) Si `m` est redéfinie par polymorphisme dans `C`/`D`, il faut préserver le dispatch (ex. garder une méthode de délégation dans `B` ou déplacer/adapter les redéfinitions).',
              ],
            ]}
          />
        ),
      },
    ],
  },
  {
    id: 'gl-ex-351',
    group: 'td34_35',
    moduleId: 'g3',
    ref: 'TD 3.5.1',
    title: 'Méthode Composée (Kerievsky) : refactoriser ArrayList.add(Object child)',
    prompt: (
      <p>
        Partir du Listing 71 (<code className="font-mono">ArrayList.add(Object child)</code>) et appliquer les 5 étapes
        de refactoring : (1) garde <code className="font-mono">readOnly</code>, (2) extraire{' '}
        <code className="font-mono">addElement(Object)</code>, (3) constante{' '}
        <code className="font-mono">GROWTH_INCREMENT = 10</code>, (4) inline <code className="font-mono">newSize</code>{' '}
        + extraire <code className="font-mono">atCapacity()</code>, (5) extraire <code className="font-mono">grow()</code>.
      </p>
    ),
    steps: [
      {
        title: '1. Étapes intermédiaires 1 à 4',
        body: (
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Étape 1 (Garde)</strong> : remplacer <code className="font-mono">if (!readOnly) {'{ ... }'}</code> par <code className="font-mono">if (readOnly) return;</code> → supprime un niveau d’indentation.</li>
            <li><strong>Étape 2 (Extract Method)</strong> : extraire <code className="font-mono">elements[size] = child; size++;</code> en <code className="font-mono">private void addElement(Object element)</code> (ou <code className="font-mono">elements[size++] = element;</code>).</li>
            <li><strong>Étape 3 (Extract Constant)</strong> : remplacer <code className="font-mono">10</code> par <code className="font-mono">private static final int GROWTH_INCREMENT = 10;</code>.</li>
            <li><strong>Étape 4 (Inline Variable + Extract Method)</strong> : inliner <code className="font-mono">int newSize = size + 1;</code> dans <code className="font-mono">if (size + 1 &gt; elements.length)</code>, puis extraire <code className="font-mono">private boolean atCapacity()</code>.</li>
          </ul>
        ),
      },
      {
        title: '2. Étape 5 : extraire grow() & résultat final (Méthode Composée)',
        body: (
          <div className="space-y-2.5">
            <ExCode
              label="ArrayList.java — Après les 5 refactorings (Kerievsky)"
              code={`public class ArrayList {
    private static final int GROWTH_INCREMENT = 10;
    private Object[] elements = new Object[10];
    private boolean readOnly;
    private int size = 0;

    public void add(Object child) {
        if (readOnly)
            return;
        if (atCapacity())
            grow();
        addElement(child);
    }

    private boolean atCapacity() {
        return size + 1 > elements.length;
    }

    private void grow() {
        Object[] newElements = new Object[elements.length + GROWTH_INCREMENT];
        System.arraycopy(elements, 0, newElements, 0, size);
        elements = newElements;
    }

    private void addElement(Object element) {
        elements[size++] = element;
    }
}`}
            />
            <ResultBanner>
              Dans <code className="font-mono">add(Object child)</code>, les 3 appels (<code className="font-mono">readOnly</code>,{' '}
              <code className="font-mono">atCapacity() → grow()</code>, <code className="font-mono">addElement(child)</code>)
              sont exactement au <strong>même niveau d’abstraction</strong> !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'gl-ex-352',
    group: 'td34_35',
    moduleId: 'g3',
    ref: 'TD 3.5.2',
    title: 'Enchaînement de constructeurs sur la classe Loan (Kerievsky)',
    prompt: (
      <p>
        La classe <code className="font-mono">Loan</code> (Listing 72) duplique l’affectation de ses champs dans 3
        constructeurs. Simplifier le 1er et le 2e constructeur afin qu’ils délèguent au 3e (« constructeur qui fait tout »).
      </p>
    ),
    steps: [
      {
        title: '1. Analyse du constructeur général (constructeur 3) & délégation',
        body: (
          <div className="space-y-2.5">
            <p>
              Le constructeur 3 accepte les 6 paramètres{' '}
              <code className="font-mono">(CapitalStrategy, notional, outstanding, rating, expiry, maturity)</code>.
              Le constructeur 1 instancie <code className="font-mono">new TermROC()</code> et laisse{' '}
              <code className="font-mono">maturity</code> à <code className="font-mono">null</code> ; le constructeur 2
              instancie <code className="font-mono">new RevolvingTermROC()</code> et transmet <code className="font-mono">maturity</code>.
            </p>
            <ExCode
              label="Loan.java — Enchaînement de constructeurs via this(...)"
              code={`public Loan(float notional, float outstanding, int rating, Date expiry) {
    this(new TermROC(), notional, outstanding, rating, expiry, null);
}

public Loan(float notional, float outstanding, int rating, Date expiry, Date maturity) {
    this(new RevolvingTermROC(), notional, outstanding, rating, expiry, maturity);
}

public Loan(CapitalStrategy strategy, float notional, float outstanding,
            int rating, Date expiry, Date maturity) {
    this.strategy = strategy;
    this.notional = notional;
    this.outstanding = outstanding;
    this.rating = rating;
    this.expiry = expiry;
    this.maturity = maturity;
}`}
            />
            <ResultBanner>
              Zéro duplication : toute nouvelle validation ou initialisation commune ne s’écrit qu’à un seul endroit (le
              constructeur principal).
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
  {
    id: 'gl-ex-353',
    group: 'td34_35',
    moduleId: 'g3',
    ref: 'TD 3.5.3',
    title: 'Remplacer les 5 constructeurs de Loan par des Méthodes Fabrique',
    prompt: (
      <p>
        À partir du Listing 73 (<code className="font-mono">Loan</code> avec 5 constructeurs et un{' '}
        <code className="font-mono">if (capitalStrategy == null)</code> sélectionnant{' '}
        <code className="font-mono">TermLoan</code>, <code className="font-mono">Revolver</code> ou{' '}
        <code className="font-mono">RCTL</code>), appliquer successivement : Extract Method statique{' '}
        <code className="font-mono">createTermLoan</code>, Move Method vers <code className="font-mono">Loan</code>,
        Inline du constructeur intermédiaire, répéter pour les autres types de prêt, puis passer les constructeurs en{' '}
        <code className="font-mono">private</code>.
      </p>
    ),
    steps: [
      {
        title: '1. Comprendre les 3 types de prêts cachés dans le Listing 73',
        body: (
          <ul className="list-disc pl-5 space-y-1">
            <li><code className="font-mono">expiry == null</code> → <strong>Term Loan</strong> (<code className="font-mono">new CapitalStrategyTermLoan()</code>).</li>
            <li><code className="font-mono">maturity == null</code> (et <code className="font-mono">expiry != null</code>) → <strong>Revolver</strong> (<code className="font-mono">new CapitalStrategyRevolver()</code>).</li>
            <li><code className="font-mono">maturity != null</code> et <code className="font-mono">expiry != null</code> → <strong>RCTL</strong> (<code className="font-mono">new CapitalStrategyRCTL()</code>).</li>
          </ul>
        ),
      },
      {
        title: '2. Résultat complet après migration & constructeurs private',
        body: (
          <div className="space-y-2.5">
            <ExCode
              label="Loan.java — Méthodes fabrique explicites + unique constructeur private"
              code={`public class Loan {
    private double commitment;
    private double outstanding;
    private int riskRating;
    private Date maturity;
    private Date expiry;
    private CapitalStrategy capitalStrategy;

    // Étape finale : seul le constructeur complet reste, en PRIVATE !
    private Loan(CapitalStrategy capitalStrategy, double commitment,
                 double outstanding, int riskRating, Date maturity, Date expiry) {
        this.capitalStrategy = Objects.requireNonNull(capitalStrategy);
        this.commitment = commitment;
        this.outstanding = outstanding;
        this.riskRating = riskRating;
        this.maturity = maturity;
        this.expiry = expiry;
    }

    // 1) Term Loan (avec stratégie par défaut ou personnalisée)
    public static Loan createTermLoan(double commitment, int riskRating, Date maturity) {
        return new Loan(new CapitalStrategyTermLoan(), commitment, 0.00, riskRating, maturity, null);
    }
    public static Loan createTermLoan(CapitalStrategy strategy, double commitment,
                                      double outstanding, int riskRating, Date maturity) {
        return new Loan(strategy, commitment, outstanding, riskRating, maturity, null);
    }

    // 2) Revolver (MÊME signature possible que createTermLoan grâce au nom différent !)
    public static Loan createRevolver(double commitment, int riskRating, Date expiry) {
        return new Loan(new CapitalStrategyRevolver(), commitment, 0.00, riskRating, null, expiry);
    }
    public static Loan createRevolver(double commitment, double outstanding, int riskRating, Date expiry) {
        return new Loan(new CapitalStrategyRevolver(), commitment, outstanding, riskRating, null, expiry);
    }

    // 3) RCTL (Revolving Credit Term Loan)
    public static Loan createRCTL(double commitment, int riskRating, Date maturity, Date expiry) {
        return new Loan(new CapitalStrategyRCTL(), commitment, 0.00, riskRating, maturity, expiry);
    }
    public static Loan createRCTL(CapitalStrategy strategy, double commitment,
                                  double outstanding, int riskRating, Date maturity, Date expiry) {
        return new Loan(strategy, commitment, outstanding, riskRating, maturity, expiry);
    }
}`}
            />
            <ResultBanner>
              Bonus : la logique confuse <code className="font-mono">if (capitalStrategy == null) {'{ if (expiry == null) ... }'}</code>{' '}
              disparaît totalement car chaque méthode fabrique instancie explicitement sa stratégie !
            </ResultBanner>
          </div>
        ),
      },
    ],
  },
];
