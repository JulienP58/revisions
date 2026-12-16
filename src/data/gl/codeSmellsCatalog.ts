export type CodeSmellCategory =
  | 'comprehensive'
  | 'overweighted'
  | 'abstraction'
  | 'oo-gluttons'
  | 'oo-timidness'
  | 'naming';

export interface CodeSmellEntry {
  id: string;
  name: string;
  englishName: string;
  category: CodeSmellCategory;
  definition: string;
  problem: string;
  refactoring: string;
  codeLabel: string;
  badCode: string;
}

export const CODE_SMELL_CATEGORIES: Record<
  CodeSmellCategory,
  { label: string; short: string; desc: string; badge: string }
> = {
  comprehensive: {
    label: 'Comprehensive',
    short: 'Comprehensive',
    desc: 'Odeurs qui imprègnent tout le code',
    badge: 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/25',
  },
  overweighted: {
    label: 'Overweighted',
    short: 'Overweighted',
    desc: 'Éléments devenus trop gros',
    badge: 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/25',
  },
  abstraction: {
    label: 'Lack of abstraction',
    short: 'Manque d’abstraction',
    desc: 'Conception insuffisamment approfondie',
    badge: 'bg-orange-500/12 text-orange-700 dark:text-orange-300 border-orange-500/25',
  },
  'oo-gluttons': {
    label: 'OO Gluttons',
    short: 'OO Gluttons',
    desc: 'Orientation objet utilisée à l’excès',
    badge: 'bg-purple-500/12 text-purple-700 dark:text-purple-300 border-purple-500/25',
  },
  'oo-timidness': {
    label: 'OO Timidness',
    short: 'OO Timidness',
    desc: 'Code pas assez orienté objet',
    badge: 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/25',
  },
  naming: {
    label: 'Naming',
    short: 'Naming',
    desc: 'Problèmes liés aux identifiants',
    badge: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
  },
};

export const CODE_SMELLS_CATALOG: CodeSmellEntry[] = [
  /* ===================== 1. COMPREHENSIVE (3) ===================== */
  {
    id: 'duplicated-code',
    name: 'Code dupliqué',
    englishName: 'Duplicated Code',
    category: 'comprehensive',
    definition:
      'Deux fragments de code ou plus présentent exactement la même structure ou le même comportement, souvent suite à du copier-coller.',
    problem:
      'Viole le principe « Une fois et une seule » (DRY) : chaque correction ou évolution doit être recopiée partout au risque d’oublier une occurrence.',
    refactoring: 'Extract Method (ou Pull Up Method si la duplication est entre deux sous-classes).',
    codeLabel: 'Exemple du cours — Boucles copiées-collées',
    badCode: `int sumA = 0;
for (int i = 0; i < 4; i++) {
    sumA += arrayA[i];
}
int averageA = sumA / 4;

// Même calcul copié-collé pour arrayB !
int sumB = 0;
for (int i = 0; i < 4; i++) {
    sumB += arrayB[i];
}
int averageB = sumB / 4;`,
  },
  {
    id: 'comments',
    name: 'Commentaires',
    englishName: 'Comments',
    category: 'comprehensive',
    definition:
      'Commentaires surabondants, obsolètes ou utilisés comme pansement pour expliquer un code mal nommé ou trop complexe.',
    problem:
      '« Le code ne ment jamais, mais parfois les commentaires le font » (Ron Jeffries). Un commentaire doit expliquer une intention, pas compenser un mauvais nommage.',
    refactoring: 'Rename Variable / Extract Method pour rendre le code auto-documenté, puis supprimer les commentaires redondants.',
    codeLabel: 'Exemple du cours — Commentaires masquant de mauvais noms',
    badCode: `// convert to meters
double a = x * 1000;

// average meters driven
double avg = a / n;

// Mieux sans commentaires :
// double distanceMeters = distanceKm * 1000;
// double averageMeters = distanceMeters / tripsCount;`,
  },
  {
    id: 'dead-code',
    name: 'Code mort',
    englishName: 'Dead Code',
    category: 'comprehensive',
    definition:
      'Variables, paramètres, méthodes, branches conditionnelles ou classes qui ne sont jamais utilisés ou jamais exécutés.',
    problem:
      'Fait perdre du temps à la lecture lors de la maintenance et fait chuter artificiellement la couverture de tests.',
    refactoring: 'Supprimer simplement le code inutilisé (l’historique Git conserve les anciennes versions).',
    codeLabel: 'Exemple du cours — Variable calculée mais jamais utilisée',
    badCode: `public double calculatePrice(Product p, int qty, double tax) {
    // Calcul inutile : jamais retourné ni utilisé !
    double priceAfterTaxes = p.getPrice() * qty * tax;

    return p.getPrice() * qty;
}`,
  },

  /* ===================== 2. OVERWEIGHTED (3) ===================== */
  {
    id: 'large-class',
    name: 'Classes volumineuses',
    englishName: 'Large Class',
    category: 'overweighted',
    definition:
      'Une classe accumule un nombre excessif de lignes, d’attributs et de méthodes (ex. org.eclipse.emf.common.util.URI : 6 193 lignes, 115 méthodes).',
    problem:
      'Viole le principe de responsabilité unique (SRP) : la classe cache probablement plusieurs concepts, masque souvent du code dupliqué et devient pénible à tester.',
    refactoring: 'Extract Class / Extract Subclass pour séparer chaque responsabilité distincte.',
    codeLabel: 'Classe qui mélange utilisateur, facturation, email et export PDF',
    badCode: `public class OrderPortal {
    private String customerName, customerEmail, iban, smtpHost;
    private List<Item> items;
    private double vatRate, discount;
    // + 40 autres champs...

    public void validateUser() { /* ... */ }
    public double computeTotalWithTax() { /* ... */ }
    public void chargeCreditCard() { /* ... */ }
    public void sendConfirmationEmail() { /* ... */ }
    public byte[] generatePdfInvoice() { /* ... */ }
    // + 90 autres méthodes...
}`,
  },
  {
    id: 'god-class',
    name: 'Classes omnipotentes',
    englishName: 'God Class / The Blob',
    category: 'overweighted',
    definition:
      'Une classe centrale qui contrôle tout le système et manipule directement les données d’autres classes (souvent réduites à de simples classes de données).',
    problem:
      'Complexité fonctionnelle énorme, cohésion très faible, couplage fort avec tout le projet : impossible à réutiliser ou tester isolément.',
    refactoring: 'Move Method / Move Field pour redistribuer la logique métier dans les classes qui portent les données.',
    codeLabel: 'Manager central qui pilote tout à la place des entités',
    badCode: `public class AppController {
    public void checkout(Cart cart, Customer customer, Stock stock) {
        double total = 0;
        for (Product p : cart.getProducts()) {
            if (stock.getQty(p) <= 0) throw new IllegalStateException();
            stock.setQty(p, stock.getQty(p) - 1);
            total += p.getPrice();
        }
        if (customer.isVip()) total *= 0.9;
        customer.setBalance(customer.getBalance() - total);
        cart.getProducts().clear();
    }
}`,
  },
  {
    id: 'long-method',
    name: 'Méthodes longues',
    englishName: 'Long Method',
    category: 'overweighted',
    definition:
      'Une méthode comportant trop de lignes et mélangeant plusieurs niveaux d’abstraction (ex. parseIntoURI : ~300 lignes).',
    problem:
      'Complexité cyclomatique élevée (difficile à comprendre et à tester) et difficile à redéfinir partiellement par héritage.',
    refactoring: 'Extract Method / Méthode Composée (Kerievsky) pour ramener chaque bloc au même niveau d’abstraction.',
    codeLabel: 'Méthode monolithique mêlant détails bas niveau et logique métier',
    badCode: `public void processOrder(Order order) {
    if (order == null || order.getItems().isEmpty()) throw new IllegalArgumentException();
    double sum = 0;
    for (Item item : order.getItems()) {
        double price = item.getUnitPrice() * item.getQty();
        if (item.isTaxable()) price *= 1.20;
        if (order.getCoupon() != null && item.isEligible()) price *= 0.85;
        sum += price;
    }
    StringBuilder receipt = new StringBuilder("=== FACTURE ===\\n");
    receipt.append("Client: ").append(order.getCustomer().getName());
    // ... + 150 lignes de formatage, logs, BDD et envoi d'email
}`,
  },

  /* ===================== 3. LACK OF ABSTRACTION (4) ===================== */
  {
    id: 'primitive-obsession',
    name: 'Obsession des types primitifs',
    englishName: 'Primitive Obsession',
    category: 'abstraction',
    definition:
      'Utiliser des types primitifs (int, double, String) au lieu de petits objets métier pour représenter des montants, emails, numéros de téléphone ou unités.',
    problem:
      'Aucune unité (g, m, €), inversion silencieuse de paramètres de même type (ex. email et adresse tous deux String) et validation éparpillée.',
    refactoring: 'Replace Data Value with Object : créer des classes dédiées (Email, Money, Address, SocialSecurityNumber).',
    codeLabel: 'Exemple du cours — Account bourré de String / int / double',
    badCode: `public class Account {
    private String name;
    private int accountNumber;
    private String email;
    private String address;
    private int socialSecurityNumber;
    private float weight;   // kg ou livres ?
    private double balance; // € ou $ ?

    // Piège : aucune erreur si on inverse email et address !
    public void changeContact(String email, String address) {
        this.email = email;
        this.address = address;
    }
}`,
  },
  {
    id: 'long-parameter-list',
    name: 'Longue liste de paramètres',
    englishName: 'Long Parameter List',
    category: 'abstraction',
    definition:
      'Une méthode qui exige plus de 3 ou 4 paramètres, ou qui ne travaille pratiquement que sur les données reçues en paramètres.',
    problem:
      'Masque une abstraction manquante, rend la méthode peu réutilisable et multiplie les risques d’inverser deux arguments lors d’un appel.',
    refactoring: 'Introduce Parameter Object (regrouper les paramètres dans un objet) ou Preserve Whole Object.',
    codeLabel: 'Exemple du cours — 6 paramètres String / String[]',
    badCode: `public static URI createHierarchicalURI(
        String scheme,
        String authority,
        String device,
        String[] segments,
        String query,
        String fragment
) {
    // Très facile d'inverser authority, device, query et fragment à l'appel !
    return build(scheme, authority, device, segments, query, fragment);
}`,
  },
  {
    id: 'data-clumps',
    name: 'Groupes de données',
    englishName: 'Data Clumps',
    category: 'abstraction',
    definition:
      'Plusieurs variables ou paramètres qui apparaissent systématiquement ensemble dans différentes méthodes ou classes (ex. x, y ou year, month, day…).',
    problem:
      'Signe qu’un concept métier (Point, DateTime, Interval…) n’a pas été matérialisé : favorise la duplication et les inversions d’arguments.',
    refactoring: 'Extract Class + Introduce Parameter Object (ex. créer Point et DateTime).',
    codeLabel: 'Exemple du cours — Coordonnées et dates passées en vrac',
    badCode: `public double distance(double x1, double y1, double x2, double y2);
public double move(double x1, double y1, double x2, double y2);

public void saveThisMoment(int year, int month, int day,
                           int hour, int minutes, int seconds);
public void setBirth(int year, int month, int day,
                     int hour, int minutes, int seconds);`,
  },
  {
    id: 'shotgun-surgery',
    name: 'Shotgun Surgery (Modifications dispersées)',
    englishName: 'Shotgun Surgery',
    category: 'abstraction',
    definition:
      'Une seule responsabilité ou règle métier est éparpillée dans plusieurs méthodes ou classes : changer une règle simple oblige à modifier plein d’endroits.',
    problem:
      'Chronophage, risque élevé d’oubli (modifications partielles introduisant des bugs) et conflits de fusion fréquents.',
    refactoring: 'Move Method / Move Field / Extract Method pour centraliser la règle en un seul endroit.',
    codeLabel: 'Exemple du cours — Règle « solde minimal = 100 » dupliquée partout',
    badCode: `public class Account {
    public void debit(double amount) throws Exception {
        if (balance <= 100) throw new Exception("Minimum balance is 100");
        balance -= amount;
    }
    public void transfer(Account from, Account to, double amount) throws Exception {
        if (from.balance <= 100) throw new Exception("Minimum balance is 100");
        to.balance += amount;
    }
    public void sendWarningMessage() {
        if (balance <= 100) System.out.println("Balance should be over 100");
    }
    // Si le seuil passe à 200 €, il faut tout modifier sans en oublier un !
}`,
  },

  /* ===================== 4. OO GLUTTONS (5) ===================== */
  {
    id: 'too-many-private-methods',
    name: 'Trop de méthodes privées',
    englishName: 'Too Many Private Methods',
    category: 'oo-gluttons',
    definition:
      'Une classe cache une grande quantité de logique dans de nombreuses méthodes private au lieu de l’exposer ou de l’extraire dans une classe dédiée.',
    problem:
      'Les méthodes privées ne peuvent être ni testées unitairement directement, ni réutilisées. En principe, une méthode devrait être publique sauf si elle risque de violer un invariant.',
    refactoring: 'Extract Class pour isoler la sous-responsabilité dans une classe dédiée aux méthodes publiques testables.',
    codeLabel: 'Logique riche piégée en private, impossible à tester directement',
    badCode: `public class ReportEngine {
    public String generate(Data d) {
        return formatHeader(d) + computeStats(d) + buildTable(d) + signFooter(d);
    }

    private String formatHeader(Data d) { /* 40 lignes non testables */ return ""; }
    private String computeStats(Data d) { /* 60 lignes non testables */ return ""; }
    private String buildTable(Data d)   { /* 50 lignes non testables */ return ""; }
    private String signFooter(Data d)   { /* 30 lignes non testables */ return ""; }
}`,
  },
  {
    id: 'parallel-inheritance',
    name: 'Hiérarchies d’héritage parallèles',
    englishName: 'Parallel Inheritance Hierarchies',
    category: 'oo-gluttons',
    definition:
      'Chaque fois qu’on ajoute une sous-classe dans une hiérarchie, on est obligé de créer une sous-classe jumelle (souvent avec le même préfixe) dans une seconde hiérarchie.',
    problem:
      'Complexifie toute extension, viole la séparation des responsabilités et double la maintenance de l’arborescence.',
    refactoring: 'Faire référencer une hiérarchie par l’autre puis fusionner via Move Method / Move Field (ou patron Pont / Visiteur selon le cas).',
    codeLabel: 'Exemple du cours — Account et Withdraw dupliqués en miroir',
    badCode: `abstract class Account {}
class CheckingAccount extends Account {}
class SavingAccount   extends Account {}
// Si j'ajoute BusinessAccount, je DOIS aussi créer BusinessAccountWithdraw !

abstract class Withdraw {}
class CheckingAccountWithdraw extends Withdraw {}
class SavingAccountWithdraw   extends Withdraw {}`,
  },
  {
    id: 'message-chains',
    name: 'Chaînes de messages',
    englishName: 'Message Chains',
    category: 'oo-gluttons',
    definition:
      'Un client traverse une cascade d’appels de getters du type o.a().b().c().d() pour atteindre un objet enfoui loin dans la structure.',
    problem:
      'Viole la Loi de Déméter (« Ne parlez qu’à vos amis immédiats ») : toute modification d’un maillon intermédiaire casse l’appelant et complique les tests.',
    refactoring: 'Hide Delegate : ajouter une méthode métier directe sur l’objet immédiat (ex. customer.getState()).',
    codeLabel: 'Exemple du cours — Navigation en chaîne violant Déméter',
    badCode: `// Le client connaît toute la structure interne de Customer et Window !
String state = customer.getAddress().getState();

int x = window.getBoundingBox().getOrigin().getX();`,
  },
  {
    id: 'speculative-generality',
    name: 'Généralité spéculative',
    englishName: 'Speculative Generality',
    category: 'oo-gluttons',
    definition:
      'Code sur-abstrait (« Et si un jour on avait besoin de… ») avec des classes abstraites, interfaces, crochets ou paramètres qui n’ont qu’un seul usage réel.',
    problem:
      'Contraire au principe YAGNI (« You Ain’t Gonna Need It ») : alourdit inutilement l’architecture et la compréhension.',
    refactoring: 'Collapse Hierarchy (aplatir la hiérarchie), Inline Class ou Remove Unused Parameter.',
    codeLabel: 'Exemple du cours — 2 classes abstraites pour une seule devise Euro',
    badCode: `public abstract class Currency {
    public abstract String getCode();
}

// Classe intermédiaire créée "au cas où on gérerait d'autres devises européennes"
public abstract class EuropeanCurrency extends Currency {
    // Aucune autre sous-classe n'existe dans le projet !
}

public class Euro extends EuropeanCurrency {
    @Override public String getCode() { return "EUR"; }
}`,
  },
  {
    id: 'middle-man',
    name: 'Intermédiaire',
    englishName: 'Middle Man',
    category: 'oo-gluttons',
    definition:
      'Une classe dont la majorité des méthodes se contentent de relayer mécaniquement l’appel vers une autre classe sans apporter de valeur propre.',
    problem:
      'Indirection inutile qui complexifie le graphe d’appels. (Exceptions légitimes vues en cours : les patrons Façade et Médiateur.)',
    refactoring: 'Remove Middle Man : laisser le client parler directement au vrai objet délégué.',
    codeLabel: 'Exemple du cours — Professor qui délègue tout à Department',
    badCode: `public class Professor {
    private Department department;

    public Professor getManager()   { return department.getManager(); }
    public String    getBudget()    { return department.getBudget(); }
    public String    getBuilding()  { return department.getBuilding(); }
    // Presque toutes les méthodes ne font que relayer vers department !
}`,
  },

  /* ===================== 5. OO TIMIDNESS (7) ===================== */
  {
    id: 'data-class',
    name: 'Classes de données',
    englishName: 'Data Class',
    category: 'oo-timidness',
    definition:
      'Une classe qui ne contient que des attributs, des accesseurs (getters) et des mutateurs (setters), sans aucun comportement métier propre.',
    problem:
      'Héritage de la pensée procédurale : brise l’encapsulation, réduit la cohésion et attire le smell Feature Envy dans les autres classes.',
    refactoring: 'Move Method pour rapatrier dans cette classe les traitements qui manipulent ses données (et supprimer les setters superflus).',
    codeLabel: 'Exemple du cours — Company ne contient que getters/setters',
    badCode: `public class Company extends Person {
    private String companyName;
    private String phone;

    public String getCompanyName() { return this.companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }

    public String getPhone() { return this.phone; }
    public void setPhone(String phone) { this.phone = phone; }
    // Aucune méthode métier !
}`,
  },
  {
    id: 'feature-envy',
    name: 'Feature Envy',
    englishName: 'Feature Envy',
    category: 'oo-timidness',
    definition:
      'Une méthode (ou une partie de méthode) qui accède davantage aux attributs et méthodes d’une autre classe qu’aux siens propres.',
    problem:
      'Augmente fortement le couplage entre les deux classes et place le comportement au mauvais endroit.',
    refactoring: 'Move Method (ou Extract Method puis Move Method) vers la classe dont les données sont enviées.',
    codeLabel: 'Exemple du cours — EnterpriseGroup fouille dans Enterprise',
    badCode: `public class EnterpriseGroup extends Group {
    @Override
    public String toString() {
        String display = "Group: " + this.nom + "\\n\\n";
        for (int i = 0; i < this.persons.size(); i++) {
            // Cast + appel interne : Enterprise devrait gérer son propre affichage !
            display += ((Enterprise) this.persons.get(i)).getCompanyName() + "\\n";
        }
        return display;
    }
}`,
  },
  {
    id: 'deeply-nested-code',
    name: 'Code profondément imbriqué',
    englishName: 'Deeply Nested Code',
    category: 'oo-timidness',
    definition:
      'Empilement de boucles et de conditions imbriquées (for dans for dans if…), souvent signe de méthodes placées au mauvais endroit.',
    problem:
      'Très difficile à lire et à raisonner ; a tendance à grossir et accumuler encore plus de conditions au fil du temps.',
    refactoring: 'Extract Method (déléguer la boucle interne à l’objet concerné) et clauses de garde (return anticipé).',
    codeLabel: 'Exemple du cours — Double boucle + if imbriqués',
    badCode: `public MappedField getMappedField(final String storedName) {
    for (final MappedField mf : persistenceFields) {
        for (final String n : mf.getLoadNames()) {
            if (storedName.equals(n)) {
                return mf;
            }
        }
    }
    return null;
    // Mieux : if (mf.hasLoadName(storedName)) return mf;
}`,
  },
  {
    id: 'temporary-field',
    name: 'Attributs temporaires',
    englishName: 'Temporary Field',
    category: 'oo-timidness',
    definition:
      'Un champ d’instance qui n’est initialisé et utilisé que dans un algorithme particulier ou certaines circonstances, et reste null/inutile le reste du temps.',
    problem:
      'Viole SRP (une classe cache deux concepts) et déroute le lecteur (« Pourquoi ce champ est-il null ici ? »).',
    refactoring: 'Extract Class (Method Object) pour regrouper l’algorithme et ses champs temporaires, ou les passer en paramètres.',
    codeLabel: 'Champs uniquement remplis pendant computeDiscount(), null sinon',
    badCode: `public class Invoice {
    private List<Item> items;
    // Champs temporaires : null en dehors de l'appel à computeDiscount() !
    private double tempSubtotal;
    private double tempLoyaltyBonus;

    public double computeDiscount(Customer c) {
        this.tempSubtotal = sumItems();
        this.tempLoyaltyBonus = c.getPoints() * 0.05;
        return tempSubtotal - tempLoyaltyBonus;
    }
}`,
  },
  {
    id: 'refused-bequest',
    name: 'Héritage refusé',
    englishName: 'Refused Bequest',
    category: 'oo-timidness',
    definition:
      'Une sous-classe n’utilise qu’une partie des méthodes ou attributs hérités de sa classe parente (ou les neutralise / lève UnsupportedOperationException).',
    problem:
      'Hiérarchie d’héritage mal conçue qui viole le principe de substitution de Liskov (LSP) et complique les tests.',
    refactoring: 'Replace Inheritance with Delegation (remplacer l’héritage par la composition) ou remonter uniquement le socle commun.',
    codeLabel: 'Exemple du cours — Company hérite de Government sans computeBaseTax()',
    badCode: `public class Government {
    protected double computeBaseTax() { return 100.0; }
    protected double addPersonalTax(double tax) { return tax + 20.0; }
    public double getTax() {
        double tax = computeBaseTax();
        return addPersonalTax(tax);
    }
}

public class Company extends Government {
    // Company refuse computeBaseTax() et contourne la logique parente !
    private double computeInitialTax() { return 500.0; }
    @Override public double getTax() {
        return addPersonalTax(computeInitialTax());
    }
}`,
  },
  {
    id: 'alternative-classes',
    name: 'Classes similaires aux interfaces différentes',
    englishName: 'Alternative Classes with Different Interfaces',
    category: 'oo-timidness',
    definition:
      'Deux classes rendent le même service métier mais exposent des noms ou signatures de méthodes différents (souvent parce que deux développeurs ignoraient le travail de l’autre).',
    problem:
      'Duplication fonctionnelle, impossibilité de les manipuler de manière polymorphe et double effort de maintenance.',
    refactoring: 'Rename Method pour aligner les signatures, puis extraire une interface commune ou fusionner les classes.',
    codeLabel: 'Exemple du cours — Converter vs Translator',
    badCode: `public class Converter<T, V> {
    public V convert(T input) {
        // Même traitement métier que Translator !
        return transform(input);
    }
}

public class Translator<T, V> {
    public V translate(T input) {
        return transform(input);
    }
}`,
  },
  {
    id: 'utility-method',
    name: 'Méthodes utilitaires',
    englishName: 'Utility Method',
    category: 'oo-timidness',
    definition:
      'Une méthode (souvent static) qui ne fait aucune référence explicite ou implicite à this / self, placée par défaut dans une classe existante.',
    problem:
      'Viole le principe de responsabilité unique (SRP), réduit la cohésion de la classe d’accueil et nuit à la testabilité.',
    refactoring: 'Déplacer la méthode sur l’objet métier correspondant (ex. une classe Year avec year.isLeap()).',
    codeLabel: 'Exemple du cours — Méthode static sans accès à this dans Date',
    badCode: `public class Date {
    private int day, month, year;

    // N'utilise ni this.day, ni this.month, ni this.year !
    public static boolean isLeapYear(int year) {
        return ((year % 4 == 0) && (year % 100 != 0))
            || (year % 400 == 0);
    }
}`,
  },

  /* ===================== 6. NAMING (3) ===================== */
  {
    id: 'type-in-name',
    name: 'Type inclus dans le nom',
    englishName: 'Type Embedded in Name',
    category: 'naming',
    definition:
      'Le nom d’une variable ou d’une méthode répète inutilement son type ou le type de son paramètre (notation hongroise, redondance).',
    problem:
      'Nuit à la maintenabilité : si le type évolue (ex. int → double ou BigDecimal), il faut renommer l’identifiant partout ou subir un nom menteur.',
    refactoring: 'Rename Variable / Rename Method pour ne garder que le rôle métier (price, add(Course c)).',
    codeLabel: 'Exemple du cours — Type redondant dans variable et méthode',
    badCode: `int priceInt = 5;           // Que faire si price devient un double ?

public void addCourse(Course c) {
    // Le type du paramètre dit déjà que c'est un Course -> add(Course c)
}`,
  },
  {
    id: 'uncommunicative-name',
    name: 'Nom peu explicite',
    englishName: 'Uncommunicative Name',
    category: 'naming',
    definition:
      'Identifiants cryptiques, génériques ou abrégés (process, data, data2, a, b, modp…) qui ne révèlent pas l’intention du code.',
    problem:
      'Dégrade immédiatement la lisibilité : oblige le développeur à lire tout le corps de la méthode pour comprendre ce qu’elle fait.',
    refactoring: 'Rename Method / Rename Variable avec un nom métier précis qui exprime le « pourquoi ».',
    codeLabel: 'Exemple du cours — Signatures opaques et génériques',
    badCode: `// Que fait process ? Quelle différence entre data, data2 et data3 ?
public void process(String data, String data2, String data3) {
    int x = compute(data, data2);
    save(x, data3);
}`,
  },
  {
    id: 'inconsistent-names',
    name: 'Noms incohérents',
    englishName: 'Inconsistent Names',
    category: 'naming',
    definition:
      'Des classes ou méthodes jouant exactement le même rôle architectural emploient des suffixes ou vocabulaires différents dans un même projet.',
    problem:
      'L’absence de terminologie homogène force l’équipe à deviner le rôle de chaque classe et ralentit la navigation dans le projet.',
    refactoring: 'Définir une convention de nommage unique (ex. *Service, *Factory) et renommer les classes incohérentes.',
    codeLabel: 'Exemple du cours — Suffixes différents pour un même rôle',
    badCode: `// Gestionnaires aux suffixes incohérents :
class ClientService     { /* ... */ }
class DocumentProcessor { /* ... */ }
class ProductManager    { /* ... */ }

// Fabriques aux suffixes incohérents :
class ClientFactory     { /* ... */ }
class CustomerProvider  { /* ... */ }
class ProductCreator    { /* ... */ }
class ConnectionBuilder { /* ... */ }`,
  },
];
