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

const StructuralCompareSvg: React.FC = () => (
  <div className="rounded-2xl border border-emerald-200/80 dark:border-slate-800 bg-white dark:bg-slate-950/70 p-4 overflow-x-auto">
    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2">
      Comparaison visuelle — Composite (`*` enfants) vs Décorateur (`1` enveloppé) vs Proxy (`0..1` sujet réel)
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
    <StructuralCompareSvg />

    {/* 01 : Composite */}
    <SectionHeading
      id="g5-composite"
      num="01"
      title="Composite — Hiérarchies partie-tout & Cache"
      subtitle="Traiter uniformément objets atomiques (Leaf) et conteneurs (Composite)."
    />

    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
      <p>
        <strong>Exemples vus en cours</strong> : <code className="font-mono text-xs">Graphics</code> (<code className="font-mono text-xs">Line</code>, <code className="font-mono text-xs">Rectangle</code>, <code className="font-mono text-xs">Text</code>, <code className="font-mono text-xs">Picture</code>),{' '}
        <code className="font-mono text-xs">java.awt.Component / Container</code> (<code className="font-mono text-xs">doLayout()</code>),{' '}
        <code className="font-mono text-xs">File / SingleFile / Folder</code> (<code className="font-mono text-xs">move()</code>, cache <code className="font-mono text-xs">size = 140</code>).
      </p>
      <p>
        <strong>Dilemme où placer <code className="font-mono text-xs">add(Component)</code> / <code className="font-mono text-xs">remove(Component)</code> (Slide 7) :</strong>
      </p>
      <ul className="list-disc pl-5 space-y-1">
        <li>
          Dans <code className="font-mono text-xs">Component</code> :{' '}
          <Cloze active={cloze}>transparence totale pour le client, MAIS risque d’erreur si appelé sur une Leaf</Cloze>.
        </li>
        <li>
          Dans <code className="font-mono text-xs">Composite</code> :{' '}
          <Cloze active={cloze}>sécurité de typage, MAIS le client doit vérifier le type (cast) au préalable</Cloze>.
        </li>
      </ul>
      <p>
        Autres choix : référence explicite vers le <strong>parent</strong>, <strong>partage</strong> de composants entre
        plusieurs composites, et <strong>cache</strong> de propriétés calculées (<code className="font-mono text-xs">Folder.size</code>).
      </p>
    </div>

    {/* 02 : Décorateur */}
    <SectionHeading
      id="g5-decorateur"
      num="02"
      title="Décorateur — Ajout dynamique de responsabilités"
      subtitle="Alternative souple à l’explosion de sous-classes (Starbuzz Coffee, Java I/O, JCF)."
    />

    <WorkedExample
      title="Décorateurs dans Java I/O et le Java Collections Framework (Slides 11–15)"
      prompt="Montrer comment `java.io.FilterInputStream` et `Collections.synchronizedCollection` implémentent le patron Décorateur."
    >
      <CodeBlock
        label="Java I/O & JCF Decorators"
        langColor="text-emerald-200"
        code={`// 1) Java I/O : empilement de décorateurs autour de InputStream
InputStream is  = new FileInputStream(file);     // ConcreteComponent
DataInputStream dis = new DataInputStream(is);   // ConcreteDecorator (extends FilterInputStream)
BufferedInputStream bis = new BufferedInputStream(dis);

// 2) JCF : méthode fabrique retournant un décorateur SynchronizedCollection<E>
Collection<String> tags = new ArrayList<>();
Collection<String> syncTags = Collections.synchronizedCollection(tags);
Collection<String> roTags   = Collections.unmodifiableCollection(tags);`}
      />
    </WorkedExample>

    <Callout type="trap" title="Pièges & Conséquences du Décorateur (Slides 5–6)">
      <p>
        1) <strong>Identité non préservée</strong> :{' '}
        <Cloze active={cloze}>les composants et les décorateurs ne sont pas identiques (`decorator != component`)</Cloze>{' '}
        → attention aux comparaisons !
      </p>
      <p>
        2) <strong>Prolifération de petits objets</strong>. 3) <strong>Composant léger</strong> : <code className="font-mono">Component</code>{' '}
        doit contenir le moins de propriétés possible (car les décorateurs en héritent). 4) La classe abstraite{' '}
        <code className="font-mono">Decorator</code> peut parfois être omise (ex. <code className="font-mono">SynchronizedCollection</code>,{' '}
        <code className="font-mono">SizeLimitedList</code>).
      </p>
    </Callout>

    {/* 03 : Façade & Proxy (RMI) */}
    <SectionHeading
      id="g5-facade-proxy"
      num="03"
      title="Façade & Proxy (Virtuel, Distant / Java RMI, Protection, Smart Pointer)"
      subtitle="Simplifier un sous-système vs Contrôler l’accès à un objet."
    />

    <SheetTable
      headers={['Patron / Variante', 'Mécanisme exact', 'Exemple du cours']}
      rows={[
        [
          <strong>Façade</strong>,
          <span>
            Interface unique simplifiée réduisant le couplage avec un sous-système.{' '}
            <Cloze active={cloze}><strong>Limite</strong> : n’empêche PAS l’accès direct aux classes internes.</Cloze>
          </span>,
          'Compiler.Compile() devant Scanner, Parser, Token, Symbol, ProgramNodeBuilder, CodeGenerator.',
        ],
        [
          <strong>Proxy virtuel</strong>,
          <Cloze active={cloze}>Crée l’objet coûteux uniquement à la demande (lazy loading)</Cloze>,
          'ImageProxy : charge Image dans draw() si image == null ; renvoie extent en cache dans getExtent().',
        ],
        [
          <strong>Proxy distant</strong>,
          <Cloze active={cloze}>Représente localement un objet situé dans une autre JVM / espace d’adressage</Cloze>,
          'Java RMI : Client → IRemoteObject (Stub) → Skeleton → RemoteObject (extends UnicastRemoteObject).',
        ],
        [
          <strong>Proxy de protection &amp; Smart Pointer</strong>,
          'Vérifie les droits d’accès ou effectue des tâches additionnelles (comptage de références, verrouillage, log).',
          'Contrôle d’accès sécurisé / pointeurs intelligents.',
        ],
      ]}
    />

    <MiniExercise
      title="Distinguer Décorateur, Proxy virtuel et Façade"
      prompt={
        <p>
          Pour chacun des 3 besoins, nomme le bon patron et justifie en 1 phrase :<br />
          a) Ne charger un gros fichier vidéo qu’au moment où l’utilisateur clique sur Lecture.<br />
          b) Ajouter chiffrement + compression combinables sur un flux réseau.<br />
          c) Offrir une méthode <code className="font-mono">checkout()</code> qui coordonne Stock, Paiement et Facturation.
        </p>
      }
      solution={
        <p>
          a) <strong>Proxy virtuel</strong> : même interface que la vidéo, diffère le chargement coûteux.<br />
          b) <strong>Décorateur</strong> : même interface de flux, comportements empilables dynamiquement.<br />
          c) <strong>Façade</strong> : nouvelle interface simplifiée devant un sous-système de plusieurs classes.
        </p>
      }
    />
  </div>
);
