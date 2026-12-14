import React from 'react';
import {
  Callout,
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
    <CourseBlock title="Pourquoi les patrons structuraux se ressemblent-ils en UML ?">
      <p>
        Les <strong>patrons structuraux</strong> organisent l’assemblage des classes et des objets afin de former des
        architectures plus souples. Comme le montre le schéma ci-dessous, <strong>Composite</strong>,{' '}
        <strong>Décorateur</strong> et <strong>Proxy</strong> partagent une structure visuelle très proche où une
        classe implémente une interface tout en détenant une référence vers cette même interface. C’est leur{' '}
        <strong>intention</strong> et la multiplicité de l’association (<code>*</code>, <code>1</code> ou{' '}
        <code>0..1</code>) qui les distinguent radicalement.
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
        Dans de nombreux domaines, les données s’organisent naturellement en arbre : un dessin (<code>Picture</code>)
        contient des formes simples (<code>Line</code>, <code>Rectangle</code>, <code>Text</code>) mais aussi d’autres
        sous-dessins ; un dossier (<code>Folder</code>) contient des fichiers simples (<code>SingleFile</code>) et des
        sous-dossiers ; dans <code>java.awt</code>, un <code>Container</code> hérite de <code>Component</code> tout en
        contenant une liste de <code>Component</code>.
      </p>
      <p>
        Sans le patron Composite, le code client devrait multiplier les tests <code>instanceof</code> pour distinguer un
        fichier d’un dossier avant d’appeler <code>move()</code> ou <code>size()</code>. Le patron Composite place
        feuilles (<code>Leaf</code>) et conteneurs (<code>Composite</code>) sous une même abstraction{' '}
        <code>Component</code>, afin que le client les manipule de manière totalement uniforme.
      </p>
    </CourseBlock>

    <KeyPointsList
      title="Décisions d’architecture importantes dans un Composite (Cours 4.5, slide 7)"
      items={[
        {
          lead: 'Où déclarer add(Component) et remove(Component) ?',
          text: (
            <>
              Si on les déclare dans l’abstraction <code>Component</code>, on obtient une{' '}
              <Cloze active={cloze}>
                <strong>transparence totale</strong> pour le client, au prix d’un risque d’appel invalide sur une
                feuille
              </Cloze>
              . Si on les déclare uniquement dans <code>Composite</code>, on gagne la{' '}
              <Cloze active={cloze}>
                <strong>sûreté de typage</strong>, mais le client perd l’uniformité et doit effectuer un transtypage
              </Cloze>
              .
            </>
          ),
        },
        {
          lead: 'Référence vers le parent et partage',
          text: 'Ajouter une référence vers le parent facilite les remontées dans l’arbre et la suppression, mais complique le partage d’un même composant entre plusieurs composites.',
        },
        {
          lead: 'Mise en cache des propriétés calculées',
          text: 'Pour éviter de recalculer récursivement la taille d’un grand dossier (Folder.size = 140), un composite peut mettre en cache ce résultat et l’invalider uniquement lorsqu’un enfant est ajouté, modifié ou retiré.',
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
        Dans l’exemple <strong>Starbuzz Coffee</strong>, un café propose plusieurs boissons de base et de nombreux
        suppléments combinables librement (lait de soja, moka simple ou double, chantilly). Modéliser chaque
        combinaison par une sous-classe provoquerait une explosion combinatoire ingérable et interdirait d’ajouter une
        option pendant l’exécution.
      </p>
      <p>
        Le patron <strong>Décorateur</strong> résout ce problème en enveloppant un composant concret dans une ou
        plusieurs couches successives partageant exactement la même interface <code>Component</code>. Chaque décorateur
        délègue l’opération à l’objet qu’il encapsule, tout en ajoutant son propre traitement avant ou après cet appel.
      </p>
    </CourseBlock>

    <WorkedExample
      title="Les décorateurs dans java.io et dans le Java Collections Framework (Cours 5.2)"
      prompt="Expliquer comment les flux d’entrée de `java.io` et les méthodes utilitaires de `java.util.Collections` appliquent le patron Décorateur."
    >
      <p>
        Dans <code>java.io</code>, la classe abstraite <code>InputStream</code> joue le rôle de <code>Component</code>,{' '}
        <code>FileInputStream</code> est un composant concret, et <code>FilterInputStream</code> est le décorateur de
        base dont héritent <code>DataInputStream</code> et <code>BufferedInputStream</code>. De manière similaire, dans
        le Java Collections Framework, <code>Collections.synchronizedCollection</code> retourne un décorateur{' '}
        <code>SynchronizedCollection</code> qui encadre chaque appel par un bloc <code>synchronized</code>.
      </p>
      <CodeBlock
        label="Empilement de décorateurs dans Java I/O et le JCF"
        langColor="text-emerald-200"
        code={`// 1) Java I/O : empilement dynamique autour de InputStream
InputStream is          = new FileInputStream(file);   // ConcreteComponent
DataInputStream dis     = new DataInputStream(is);     // ConcreteDecorator (extends FilterInputStream)
BufferedInputStream bis = new BufferedInputStream(dis);

// 2) JCF : méthodes fabrique renvoyant un décorateur autour de Collection
Collection<String> tags     = new ArrayList<>();
Collection<String> syncTags = Collections.synchronizedCollection(tags);
Collection<String> roTags   = Collections.unmodifiableCollection(tags);`}
      />
    </WorkedExample>

    <Callout type="trap" title="Conséquences et pièges du patron Décorateur (Cours 5.2, slides 5–6)">
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          <strong>Identité objet non préservée :</strong>{' '}
          <Cloze active={cloze}>
            un décorateur et l’objet qu’il décore sont deux instances distinctes (<code>decorator != component</code>)
          </Cloze>
          , ce qui peut fausser les comparaisons par identité.
        </li>
        <li>
          <strong>Prolifération de petits objets :</strong> une application utilisant beaucoup de décorateurs crée un
          grand nombre d’objets très similaires, plus délicats à déboguer.
        </li>
        <li>
          <strong>Garder <code>Component</code> léger :</strong> puisque chaque décorateur spécialise{' '}
          <code>Component</code>, cette classe (ou interface) doit contenir le moins d’attributs possible pour ne pas
          alourdir chaque couche. La classe abstraite intermédiaire <code>Decorator</code> peut d’ailleurs être omise
          lorsqu’un seul comportement existe (comme dans <code>SynchronizedCollection</code> ou{' '}
          <code>SizeLimitedList</code>).
        </li>
      </ul>
    </Callout>

    {/* 03 : Façade & Proxy (RMI) */}
    <SectionHeading
      id="g5-facade-proxy"
      num="03"
      title="Façade et Proxy (Virtuel, Distant / Java RMI, Protection et Smart Pointer)"
      subtitle="Simplifier l’accès à un sous-système complexe ou contrôler l’accès à un objet unique."
    />

    <CourseBlock title="Ne jamais confondre Façade et Proxy">
      <p>
        Bien que ces deux patrons s’intercalent entre le client et le reste du système, leurs rôles sont très
        différents. La <strong>Façade</strong> définit une <strong>nouvelle interface simplifiée</strong> placée devant
        tout un sous-système composé de nombreuses classes internes (comme <code>Compiler.compile()</code> qui orchestre{' '}
        <code>Scanner</code>, <code>Parser</code>, <code>ProgramNodeBuilder</code> et <code>CodeGenerator</code>). Elle
        réduit le couplage pour les cas d’usage courants, mais n’empêche pas techniquement un client expert d’accéder
        directement aux classes internes du sous-système.
      </p>
      <p>
        À l’inverse, le <strong>Proxy (mandataire)</strong> expose exactement la <strong>même interface</strong> que
        l’objet réel qu’il représente, de manière à pouvoir s’y substituer de façon transparente tout en contrôlant son
        accès (chargement paresseux, communication réseau, contrôle des droits ou comptage de références).
      </p>
    </CourseBlock>

    <SheetTable
      headers={['Patron ou variante', 'Rôle et mécanisme', 'Exemple vu en cours']}
      rows={[
        [
          <strong>Façade</strong>,
          <span>
            Fournit un point d’entrée unique et simplifié devant un sous-système.{' '}
            <Cloze active={cloze}>
              <strong>Limite importante :</strong> la Façade seule ne peut pas empêcher les clients d’accéder
              directement aux classes internes.
            </Cloze>
          </span>,
          'Compiler.compile() masquant Scanner, Parser, Token, Symbol, ProgramNodeBuilder et CodeGenerator.',
        ],
        [
          <strong>Proxy virtuel</strong>,
          <Cloze active={cloze}>
            Diffère la création d’un objet coûteux jusqu’au moment où il est réellement nécessaire (chargement
            paresseux).
          </Cloze>,
          'ImageProxy ne charge l’objet Image qu’au premier appel à draw(), mais répond immédiatement à getExtent() grâce aux dimensions stockées.',
        ],
        [
          <strong>Proxy distant</strong>,
          <Cloze active={cloze}>
            Fournit un représentant local pour un objet résidant dans un autre espace d’adressage ou sur une machine
            distante.
          </Cloze>,
          'Java RMI : le client appelle RemoteObject_Stub, qui communique par le réseau avec RemoteObject_Skeleton avant de déléguer à RemoteObject (UnicastRemoteObject).',
        ],
        [
          <strong>Proxy de protection et Smart Pointer</strong>,
          'Vérifie les droits d’accès avant de relayer l’appel, ou ajoute une gestion technique transparente (comptage de références, verrouillage, journalisation).',
          'Contrôle d’accès sécurisé ou pointeurs intelligents en C++.',
        ],
      ]}
    />

    <MiniExercise
      title="Choisir entre Décorateur, Proxy virtuel et Façade"
      prompt={
        <p>
          Pour chacun des trois besoins ci-dessous, nommez le patron structural le plus adapté et justifiez votre choix
          en une phrase claire :
          <br />
          1) Ne charger une vidéo haute définition en mémoire qu’au moment où l’utilisateur clique sur Lecture.
          <br />
          2) Pouvoir combiner librement chiffrement, compression et mise en tampon autour d’un flux réseau.
          <br />
          3) Exposer une méthode unique <code>checkout()</code> qui coordonne les sous-systèmes Stock, Paiement et
          Facturation.
        </p>
      }
      solution={
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>1) Proxy virtuel :</strong> il conserve la même interface que la vidéo tout en différant son
            chargement coûteux jusqu’au premier usage.
          </li>
          <li>
            <strong>2) Décorateur :</strong> il conserve la même interface de flux et permet d’empiler dynamiquement
            plusieurs couches de traitement.
          </li>
          <li>
            <strong>3) Façade :</strong> elle offre une nouvelle interface simplifiée devant un sous-système regroupant
            plusieurs classes collaboratrices.
          </li>
        </ul>
      }
    />
  </div>
);
