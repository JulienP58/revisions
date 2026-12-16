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

const StructuralCompareSvg: React.FC = () => (
  <div className="rounded-xl border border-zinc-200/85 dark:border-zinc-800 bg-white dark:bg-zinc-950/70 p-4 overflow-x-auto">
    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2">
      Comparaison visuelle — Composite (* enfants) vs Décorateur (1 composant enveloppé) vs Proxy (0..1 sujet réel)
    </p>
    <svg viewBox="0 0 690 190" className="w-full max-w-2xl mx-auto h-auto">
      {/* COMPOSITE */}
      <text x="110" y="16" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 font-mono text-[11px] font-bold">1. COMPOSITE (*)</text>
      <rect x="45" y="26" width="130" height="36" rx="5" className="fill-emerald-50 dark:fill-emerald-950/50 stroke-emerald-600" strokeWidth="1.5" />
      <text x="110" y="49" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-xs font-bold italic">Component</text>
      <line x1="110" y1="74" x2="110" y2="95" className="stroke-slate-500" strokeWidth="1.4" />
      <polygon points="110,62 104,74 116,74" className="fill-white dark:fill-slate-900 stroke-slate-500" strokeWidth="1.4" />
      <line x1="55" y1="95" x2="155" y2="95" className="stroke-slate-500" strokeWidth="1.4" />
      <line x1="55" y1="95" x2="55" y2="122" className="stroke-slate-500" strokeWidth="1.4" />
      <line x1="155" y1="95" x2="155" y2="122" className="stroke-slate-500" strokeWidth="1.4" />
      <rect x="18" y="122" width="74" height="36" rx="5" className="fill-slate-50 dark:fill-slate-900 stroke-slate-500" strokeWidth="1.4" />
      <text x="55" y="144" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-xs font-bold">Leaf</text>
      <rect x="112" y="122" width="88" height="36" rx="5" className="fill-emerald-100 dark:fill-emerald-950/70 stroke-emerald-600" strokeWidth="1.5" />
      <text x="156" y="144" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 font-mono text-xs font-bold">Composite</text>
      <polyline points="200,140 214,140 214,44 175,44" fill="none" className="stroke-emerald-600" strokeWidth="1.5" />
      <text x="186" y="38" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-xs font-bold">*</text>

      {/* DECORATOR */}
      <text x="345" y="16" textAnchor="middle" className="fill-rose-700 dark:fill-rose-400 font-mono text-[11px] font-bold">2. DÉCORATEUR (1)</text>
      <rect x="280" y="26" width="130" height="36" rx="5" className="fill-rose-50 dark:fill-rose-950/50 stroke-rose-600" strokeWidth="1.5" />
      <text x="345" y="49" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-xs font-bold italic">Component</text>
      <line x1="345" y1="74" x2="345" y2="95" className="stroke-slate-500" strokeWidth="1.4" />
      <polygon points="345,62 339,74 351,74" className="fill-white dark:fill-slate-900 stroke-slate-500" strokeWidth="1.4" />
      <line x1="290" y1="95" x2="395" y2="95" className="stroke-slate-500" strokeWidth="1.4" />
      <line x1="290" y1="95" x2="290" y2="122" className="stroke-slate-500" strokeWidth="1.4" />
      <line x1="395" y1="95" x2="395" y2="122" className="stroke-slate-500" strokeWidth="1.4" />
      <rect x="248" y="122" width="84" height="36" rx="5" className="fill-slate-50 dark:fill-slate-900 stroke-slate-500" strokeWidth="1.4" />
      <text x="290" y="144" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-[11px] font-bold">Concrete</text>
      <rect x="350" y="122" width="90" height="36" rx="5" className="fill-rose-100 dark:fill-rose-950/70 stroke-rose-600" strokeWidth="1.5" />
      <text x="395" y="144" textAnchor="middle" className="fill-rose-900 dark:fill-rose-200 font-mono text-xs font-bold">Decorator</text>
      <polyline points="440,140 454,140 454,44 410,44" fill="none" className="stroke-rose-600" strokeWidth="1.5" />
      <text x="422" y="38" className="fill-rose-700 dark:fill-rose-300 font-mono text-xs font-bold">1</text>

      {/* PROXY */}
      <text x="580" y="16" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-400 font-mono text-[11px] font-bold">3. PROXY (0..1)</text>
      <rect x="515" y="26" width="130" height="36" rx="5" className="fill-indigo-50 dark:fill-indigo-950/50 stroke-indigo-600" strokeWidth="1.5" />
      <text x="580" y="49" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-xs font-bold italic">Subject</text>
      <line x1="580" y1="74" x2="580" y2="95" className="stroke-slate-500" strokeWidth="1.4" />
      <polygon points="580,62 574,74 586,74" className="fill-white dark:fill-slate-900 stroke-slate-500" strokeWidth="1.4" />
      <line x1="525" y1="95" x2="632" y2="95" className="stroke-slate-500" strokeWidth="1.4" />
      <line x1="525" y1="95" x2="525" y2="122" className="stroke-slate-500" strokeWidth="1.4" />
      <line x1="632" y1="95" x2="632" y2="122" className="stroke-slate-500" strokeWidth="1.4" />
      <rect x="488" y="122" width="76" height="36" rx="5" className="fill-indigo-100 dark:fill-indigo-950/70 stroke-indigo-600" strokeWidth="1.5" />
      <text x="526" y="144" textAnchor="middle" className="fill-indigo-900 dark:fill-indigo-200 font-mono text-xs font-bold">Proxy</text>
      <rect x="590" y="122" width="88" height="36" rx="5" className="fill-slate-50 dark:fill-slate-900 stroke-slate-500" strokeWidth="1.4" />
      <text x="634" y="144" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-[11px] font-bold">RealSubject</text>
      <line x1="564" y1="140" x2="590" y2="140" className="stroke-indigo-600" strokeWidth="1.5" />
      <text x="577" y="133" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 font-mono text-[9px] font-bold">0..1</text>
    </svg>
  </div>
);

export const GlSheet5: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    <ChapterTldr
      subject="gl"
      what="Composer des objets pour former des structures souples : arbres uniformes (Composite), couches de fonctionnalités empilables (Décorateur), contrôle/chargement paresseux d’accès (Proxy) et interface simplifiée (Façade)."
      why="Remplacer l’héritage rigide (explosion de sous-classes) par de la composition dynamique, et masquer la complexité d’un sous-système ou d’un appel réseau."
      example="new SwordDecorator(new ShieldDecorator(new RealCharacter())) combine dynamiquement attaque ×5 et défense ×3 ; un ImageProxy évite de charger 400 photos du disque avant qu’elles ne soient affichées."
    />

    <CourseBlock title="Pourquoi les patrons structuraux se ressemblent-ils en UML ?">
      <p>
        Les <strong>patrons structuraux</strong> organisent l’assemblage des classes et des objets afin de former des
        architectures souples. Comme le montre le schéma ci-dessous, <strong>Composite</strong>,{' '}
        <strong>Décorateur</strong> et <strong>Proxy</strong> partagent une silhouette UML presque identique où une
        classe implémente une interface tout en référençant cette même interface. En examen, ce sont{' '}
        <strong>l’intention métier</strong> et la <strong>multiplicité</strong> (<code>*</code>, <code>1</code> ou{' '}
        <code>0..1</code>) qui permettent de les distinguer sans jamais hésiter.
      </p>
    </CourseBlock>

    <StructuralCompareSvg />

    {/* 01 : Composite */}
    <SectionHeading
      id="g5-composite"
      num="01"
      title="Composite — Structurer des hiérarchies partie-tout de façon uniforme"
      subtitle="Manipuler identiquement un élément simple (Leaf) et un groupe récursif (Composite)."
    />

    <CourseBlock title="Intention et exemples classiques du patron Composite">
      <p>
        Dès qu’un domaine forme un arbre récursif — un dessin (<code>Picture</code>) contenant des formes (
        <code>Line</code>, <code>Rectangle</code>, <code>Text</code>) et d’autres sous-dessins, un dossier (
        <code>Folder</code>) contenant des fichiers et sous-dossiers, ou <code>java.awt.Container</code> contenant des{' '}
        <code>Component</code> — le patron <strong>Composite</strong> place feuilles (<code>Leaf</code>) et conteneurs
        (<code>Composite</code>) sous une même abstraction <code>Component</code>. Le client appelle{' '}
        <code>draw()</code> ou <code>size()</code> sans aucun <code>instanceof</code>.
      </p>
    </CourseBlock>

    <CodeBlock
      label="Implémentation Java typique — Composite (Graphics / Picture)"
      langColor="text-emerald-200"
      code={`public interface Graphic { void draw(); }                 // Component

public class Line implements Graphic {                    // Leaf
    @Override public void draw() { /* trace une ligne */ }
}

public class Picture implements Graphic {                 // Composite (*)
    private final List<Graphic> children = new ArrayList<>();
    public void add(Graphic g) { children.add(g); }
    @Override public void draw() {
        for (Graphic g : children) g.draw();              // délégation récursive uniforme !
    }
}`}
    />

    <KeyPointsList
      title="Décisions d’architecture importantes dans un Composite (Cours 4.5, slide 7)"
      items={[
        {
          lead: 'Où déclarer add(Component) et remove(Component) ?',
          text: (
            <>
              Dans <code>Component</code> ={' '}
              <Cloze active={cloze}>
                <strong>transparence totale</strong> pour le client, mais risque d’appel invalide sur une feuille
              </Cloze>
              . Dans <code>Composite</code> uniquement ={' '}
              <Cloze active={cloze}>
                <strong>sûreté de typage</strong>, mais le client perd l’uniformité et doit tester/transtyper
              </Cloze>
              .
            </>
          ),
        },
        {
          lead: 'Référence vers le parent et mise en cache',
          text: 'Conserver une référence vers le parent facilite les remontées mais complique le partage d’une feuille. Pour éviter de recalculer une grande arborescence (ex. Folder.size()), un composite peut mettre en cache le résultat et l’invalider lors d’un ajout/retrait.',
        },
      ]}
    />

    {/* 02 : Décorateur */}
    <SectionHeading
      id="g5-decorateur"
      num="02"
      title="Décorateur — Empiler dynamiquement des responsabilités sans héritage"
      subtitle="Éviter l’explosion combinatoire de sous-classes (Starbuzz Coffee, Java I/O et JCF)."
    />

    <CourseBlock title="Pourquoi préférer la composition dynamique à l’héritage ?">
      <p>
        Dans l’exemple <strong>Starbuzz Coffee</strong>, combiner librement boissons et suppléments (soja, double moka,
        chantilly) par héritage entraînerait une explosion combinatoire de sous-classes figées à la compilation. Le
        patron <strong>Décorateur</strong> enveloppe un objet concret dans une ou plusieurs couches partageant la même
        interface <code>Component</code> : chaque couche délègue à l’objet enveloppé et ajoute un comportement avant ou
        après l’appel.
      </p>
    </CourseBlock>

    <WorkedExample
      title="Les décorateurs dans java.io et dans le Java Collections Framework (Cours 5.2)"
      prompt="Expliquer comment `java.io` et `java.util.Collections` appliquent le patron Décorateur."
    >
      <p>
        Dans <code>java.io</code>, <code>InputStream</code> est le <code>Component</code>, <code>FileInputStream</code>{' '}
        est le <code>ConcreteComponent</code>, et <code>FilterInputStream</code> est le <code>Decorator</code> abstrait
        spécialisé par <code>DataInputStream</code> et <code>BufferedInputStream</code>. Dans le JCF,{' '}
        <code>Collections.synchronizedCollection(c)</code> enveloppe toute <code>Collection</code> pour synchroniser
        chaque méthode.
      </p>
      <CodeBlock
        label="Empilement dynamique de décorateurs en Java"
        langColor="text-rose-200"
        code={`// 1) Java I/O : empilement de couches autour de InputStream
InputStream is          = new FileInputStream(file);   // ConcreteComponent
DataInputStream dis     = new DataInputStream(is);     // ConcreteDecorator
BufferedInputStream bis = new BufferedInputStream(dis);

// 2) JCF : méthodes fabrique renvoyant un décorateur
Collection<String> syncTags = Collections.synchronizedCollection(tags);
Collection<String> roTags   = Collections.unmodifiableCollection(tags);`}
      />
    </WorkedExample>

    <Callout type="trap" title="3 pièges d’examen sur le patron Décorateur (Cours 5.2, slides 5–6)">
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Identité objet cassée :</strong>{' '}
          <Cloze active={cloze}>
            <code>decorator != component</code> (les comparaisons par identité <code>==</code> échouent)
          </Cloze>
          .
        </li>
        <li>
          <strong>Prolifération de petits objets</strong> similaires, plus délicats à inspecter au débogueur.
        </li>
        <li>
          <strong>Garder <code>Component</code> léger :</strong> peu ou pas d’attributs (idéalement une interface pure),
          sinon chaque couche hérite d’attributs dupliqués inutilement.
        </li>
      </ul>
    </Callout>

    {/* 03 : Façade & Proxy (RMI) */}
    <SectionHeading
      id="g5-facade-proxy"
      num="03"
      title="Façade et Proxy (Virtuel, Distant / Java RMI, Protection et Smart Pointer)"
      subtitle="Simplifier un sous-système entier (nouvelle interface) ou contrôler l’accès à 1 objet (même interface)."
    />

    <CourseBlock title="Ne jamais confondre Façade et Proxy">
      <p>
        La <strong>Façade</strong> crée une <strong>nouvelle interface simplifiée</strong> devant tout un sous-système
        complexe (<code>Compiler.compile()</code> masquant <code>Scanner</code>, <code>Parser</code>,{' '}
        <code>ProgramNodeBuilder</code> et <code>CodeGenerator</code>). Elle réduit le couplage pour les usages courants{' '}
        <strong>sans pouvoir empêcher seule</strong> les clients avancés d’accéder directement aux classes internes.
      </p>
      <p>
        Le <strong>Proxy</strong> expose exactement la <strong>même interface</strong> que l’objet réel afin de s’y
        substituer de façon transparente tout en contrôlant l’accès (chargement paresseux, réseau RMI, droits ou
        comptage).
      </p>
    </CourseBlock>

    <div className="grid gap-3 md:grid-cols-2">
      <CodeBlock
        label="Proxy virtuel : chargement paresseux (ImageProxy)"
        langColor="text-indigo-200"
        code={`public class ImageProxy implements Graphic {
    private final String fileName;
    private Dimension extent;
    private Image realImage; // [0..1] nul tant que non affiché

    public Dimension getExtent() { return extent; } // sans charger !
    @Override public void draw() {
        if (realImage == null)
            realImage = new Image(fileName);        // lazy init
        realImage.draw();
    }
}`}
      />
      <CodeBlock
        label="Façade : point d’entrée unifié (Compiler)"
        langColor="text-amber-200"
        code={`public class Compiler { // Façade devant le sous-système
    public void compile(InputStream src, BytecodeStream out) {
        Scanner scanner = new Scanner(src);
        ProgramNodeBuilder builder = new ProgramNodeBuilder();
        Parser parser = new Parser();
        parser.parse(scanner, builder);
        CodeGenerator gen = new RISCCodeGenerator(out);
        builder.getRootNode().traverse(gen);
    }
}`}
      />
    </div>

    <SheetTable
      headers={['Variante de Proxy', 'Rôle exact', 'Exemple vu en cours']}
      rows={[
        [
          <strong>Proxy virtuel</strong>,
          <Cloze key="pv" active={cloze}>Diffère la création d’un objet coûteux jusqu’à son premier usage réel (lazy loading).</Cloze>,
          'ImageProxy ne charge Image du disque qu’au premier draw(), mais répond déjà à getExtent().',
        ],
        [
          <strong>Proxy distant</strong>,
          <Cloze key="pd" active={cloze}>Représentant local d’un objet résidant dans une autre JVM / machine distante.</Cloze>,
          'Java RMI : Client → RemoteObject_Stub → réseau → RemoteObject_Skeleton → RemoteObject.',
        ],
        [
          <strong>Protection / Smart Pointer</strong>,
          'Vérifie les droits d’accès avant de relayer l’appel, ou ajoute comptage de références / verrouillage.',
          'Contrôle d’accès sécurisé, pointeurs intelligents C++.',
        ],
      ]}
    />

    {/* 04 : Tableau Faux-Amis Structuraux */}
    <SectionHeading
      id="g5-comparatif"
      num="04"
      title="Synthèse examen : distinguer les 4 faux-amis structuraux en 5 secondes"
      subtitle="Le tableau réflexe pour ne jamais confondre Composite, Décorateur, Proxy et Façade."
    />

    <SheetTable
      headers={['Patron', 'Interface exposée', 'Relation UML', 'Question-clé qui le trahit']}
      rows={[
        [
          <strong>Composite</strong>,
          'Même interface (Component)',
          'Contient * enfants (0..*)',
          '« Traiter uniformément un élément et un groupe récursif (arbre) ? »',
        ],
        [
          <strong>Décorateur</strong>,
          'Même interface (Component)',
          'Enveloppe 1 composant',
          '« Empiler dynamiquement des options/comportements combinables ? »',
        ],
        [
          <strong>Proxy</strong>,
          'Même interface (Subject)',
          'Référence 0..1 sujet réel',
          '« Contrôler / différer / déporter l’accès à un objet coûteux ou distant ? »',
        ],
        [
          <strong>Façade</strong>,
          'NOUVELLE interface simplifiée',
          'Orchestre N classes internes',
          '« Offrir un guichet unique simple devant un sous-système complexe ? »',
        ],
      ]}
    />

    <MiniExercise
      title="Choisir entre Composite, Décorateur, Proxy virtuel et Façade"
      prompt={
        <p>
          Associez chaque besoin au bon patron structural et justifiez en une phrase :
          <br />
          1) Ne charger une vidéo 4K qu’au clic sur Lecture, tout en affichant déjà sa durée.
          <br />
          2) Combiner chiffrement, compression et mise en tampon autour d’un flux réseau.
          <br />
          3) Calculer le prix total d’un colis pouvant contenir des articles et d’autres sous-colis.
          <br />
          4) Offrir une méthode unique <code>checkout()</code> qui pilote Stock, Paiement et Facturation.
        </p>
      }
      solution={
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>1) Proxy virtuel :</strong> même interface que la vidéo, chargement paresseux.</li>
          <li><strong>2) Décorateur :</strong> même interface de flux, couches empilables dynamiquement.</li>
          <li><strong>3) Composite :</strong> hiérarchie récursive partie-tout (colis de sous-colis et articles).</li>
          <li><strong>4) Façade :</strong> nouvelle interface unifiée devant un sous-système multi-classes.</li>
        </ul>
      }
    />
  </div>
);
