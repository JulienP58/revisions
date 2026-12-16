import React from 'react';
import {
  Callout,
  ChapterTldr,
  CourseBlock,
  KeyPointsList,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { Cloze } from '../../Cloze';

const MaintenanceAndReengSvg: React.FC = () => (
  <div className="rounded-xl border border-zinc-200/85 dark:border-zinc-800 bg-white dark:bg-zinc-950/70 p-4 overflow-x-auto">
    <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 mb-2">
      Schémas du Cours 3 — Répartition des 4 types de maintenance et cycle de réingénierie (Eclipse MoDisco)
    </p>
    <svg viewBox="0 0 680 215" className="w-full max-w-2xl mx-auto h-auto">
      {/* LEFT: 4 TYPES DE MAINTENANCE */}
      <text x="165" y="16" textAnchor="middle" className="fill-teal-700 dark:fill-teal-400 font-mono text-[11px] font-bold">
        4 TYPES DE MAINTENANCE (SLIDE 21)
      </text>

      <rect x="95" y="26" width="140" height="28" rx="6" className="fill-slate-100 dark:fill-slate-900 stroke-slate-500" strokeWidth="1.4" />
      <text x="165" y="44" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-[11px] font-bold">Maintenance</text>

      <line x1="165" y1="54" x2="165" y2="66" className="stroke-slate-500" strokeWidth="1.3" />
      <line x1="82" y1="66" x2="248" y2="66" className="stroke-slate-500" strokeWidth="1.3" />
      <line x1="82" y1="66" x2="82" y2="78" className="stroke-slate-500" strokeWidth="1.3" />
      <line x1="248" y1="66" x2="248" y2="78" className="stroke-slate-500" strokeWidth="1.3" />

      <rect x="30" y="78" width="104" height="24" rx="5" className="fill-rose-50 dark:fill-rose-950/50 stroke-rose-500" strokeWidth="1.3" />
      <text x="82" y="94" textAnchor="middle" className="fill-rose-800 dark:fill-rose-200 font-mono text-[10px] font-bold">Correction (~25%)</text>

      <rect x="192" y="78" width="112" height="24" rx="5" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-600" strokeWidth="1.3" />
      <text x="248" y="94" textAnchor="middle" className="fill-teal-800 dark:fill-teal-200 font-mono text-[10px] font-bold">Amélioration (~75%)</text>

      <line x1="82" y1="102" x2="82" y2="112" className="stroke-rose-400" strokeWidth="1.2" />
      <line x1="42" y1="112" x2="122" y2="112" className="stroke-rose-400" strokeWidth="1.2" />
      <line x1="42" y1="112" x2="42" y2="122" className="stroke-rose-400" strokeWidth="1.2" />
      <line x1="122" y1="112" x2="122" y2="122" className="stroke-rose-400" strokeWidth="1.2" />

      <rect x="8" y="122" width="70" height="36" rx="5" className="fill-rose-100/80 dark:fill-rose-950/60 stroke-rose-600" strokeWidth="1.3" />
      <text x="43" y="137" textAnchor="middle" className="fill-rose-900 dark:fill-rose-200 font-mono text-[9.5px] font-bold">Corrective</text>
      <text x="43" y="151" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 font-mono text-[10px] font-extrabold">~20 %</text>

      <rect x="86" y="122" width="72" height="36" rx="5" className="fill-amber-50 dark:fill-amber-950/50 stroke-amber-500" strokeWidth="1.3" />
      <text x="122" y="137" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 font-mono text-[9.5px] font-bold">Préventive</text>
      <text x="122" y="151" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-mono text-[10px] font-extrabold">~5 %</text>

      <line x1="248" y1="102" x2="248" y2="112" className="stroke-teal-500" strokeWidth="1.2" />
      <line x1="205" y1="112" x2="290" y2="112" className="stroke-teal-500" strokeWidth="1.2" />
      <line x1="205" y1="112" x2="205" y2="122" className="stroke-teal-500" strokeWidth="1.2" />
      <line x1="290" y1="112" x2="290" y2="122" className="stroke-teal-500" strokeWidth="1.2" />

      <rect x="168" y="122" width="74" height="36" rx="5" className="fill-sky-50 dark:fill-sky-950/50 stroke-sky-500" strokeWidth="1.3" />
      <text x="205" y="137" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 font-mono text-[9.5px] font-bold">Adaptative</text>
      <text x="205" y="151" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 font-mono text-[10px] font-extrabold">~20–25 %</text>

      <rect x="250" y="122" width="80" height="36" rx="5" className="fill-teal-100/90 dark:fill-teal-950/60 stroke-teal-600" strokeWidth="1.6" />
      <text x="290" y="137" textAnchor="middle" className="fill-teal-900 dark:fill-teal-200 font-mono text-[9.5px] font-bold">Perfective</text>
      <text x="290" y="151" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 font-mono text-[10px] font-extrabold">~50–55 % ★</text>

      <rect x="12" y="176" width="62" height="16" rx="3" className="fill-rose-500/80" />
      <rect x="75" y="176" width="18" height="16" rx="2" className="fill-amber-500/80" />
      <rect x="94" y="176" width="68" height="16" rx="2" className="fill-sky-500/80" />
      <rect x="163" y="176" width="164" height="16" rx="3" className="fill-teal-600/85" />
      <text x="170" y="206" textAnchor="middle" className="fill-slate-500 font-mono text-[9.5px]">
        La maintenance Perfective représente plus de la moitié de l’effort !
      </text>

      {/* Divider */}
      <line x1="352" y1="16" x2="352" y2="200" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1.5" strokeDasharray="4 4" />

      {/* RIGHT: REINGENIERIE */}
      <text x="516" y="16" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-400 font-mono text-[11px] font-bold">
        RÉINGÉNIERIE (SLIDES 27–28)
      </text>

      <rect x="444" y="34" width="144" height="42" rx="7" className="fill-indigo-50 dark:fill-indigo-950/50 stroke-indigo-600" strokeWidth="1.5" />
      <text x="516" y="52" textAnchor="middle" className="fill-indigo-900 dark:fill-indigo-200 font-mono text-[10.5px] font-bold">Modèle abstrait</text>
      <text x="516" y="67" textAnchor="middle" className="fill-slate-500 font-mono text-[9px]">(Architecture, règles, doc)</text>

      <rect x="372" y="138" width="122" height="42" rx="7" className="fill-slate-100 dark:fill-slate-900 stroke-slate-500" strokeWidth="1.5" />
      <text x="433" y="156" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-[10.5px] font-bold">Système existant</text>
      <text x="433" y="171" textAnchor="middle" className="fill-slate-500 font-mono text-[9px]">(Legacy / Code source)</text>

      <rect x="538" y="138" width="126" height="42" rx="7" className="fill-emerald-50 dark:fill-emerald-950/50 stroke-emerald-600" strokeWidth="1.5" />
      <text x="601" y="156" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 font-mono text-[10.5px] font-bold">Nouveau système</text>
      <text x="601" y="171" textAnchor="middle" className="fill-slate-500 font-mono text-[9px]">(Modernisé / Évolutif)</text>

      <line x1="425" y1="138" x2="462" y2="82" className="stroke-amber-600" strokeWidth="1.8" />
      <polygon points="466,76 456,82 465,88" className="fill-amber-600" />
      <text x="408" y="102" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-mono text-[9.5px] font-bold">1. Rétro-ingénierie</text>
      <text x="408" y="114" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">(ex. Eclipse MoDisco)</text>

      <line x1="566" y1="76" x2="600" y2="132" className="stroke-emerald-600" strokeWidth="1.8" />
      <polygon points="604,138 603,127 594,132" className="fill-emerald-600" />
      <text x="624" y="102" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[9.5px] font-bold">2. Ingénierie</text>
      <text x="624" y="114" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[9.5px] font-bold">directe</text>

      <line x1="496" y1="160" x2="532" y2="160" className="stroke-slate-400" strokeWidth="1.4" strokeDasharray="3 2" />
      <polygon points="537,160 529,156 529,164" className="fill-slate-400" />
      <text x="516" y="202" textAnchor="middle" className="fill-slate-500 font-mono text-[9.5px]">
        Réingénierie = Rétro-ingénierie + Ingénierie directe
      </text>
    </svg>
  </div>
);

export const GlSheet7: React.FC<{ cloze: boolean }> = ({ cloze }) => (
  <div className="space-y-8">
    <ChapterTldr
      subject="gl"
      what="Comprendre pourquoi un logiciel vieillit (dette technique, code legacy, 8 lois de Lehman), comment se répartit la maintenance (4 types) et comment moderniser un système existant (réingénierie, métriques, norme ISO 14764)."
      why="Dans l’industrie, plus de 70 % du coût d’un logiciel vient de son évolution après la mise en production — savoir diagnostiquer, mesurer et planifier cette évolution est essentiel."
      example="La maintenance perfective (nouvelles fonctionnalités/perfs) représente 50–55 % de l’effort total (contre seulement ~20 % de correction de bugs), et Eclipse MoDisco permet la rétro-ingénierie code → modèle."
    />

    {/* 01 : Définitions, Vieillissement, Dette Technique & Legacy */}
    <SectionHeading
      id="g7-fondamentaux"
      num="01"
      title="Évolution logicielle, vieillissement, dette technique et logiciels hérités"
      subtitle="Pourquoi la majorité du budget informatique est consacrée à faire vivre les logiciels déjà déployés."
    />

    <CourseBlock title="Pourquoi un logiciel ne reste-t-il jamais figé après sa livraison ?">
      <p>
        En entreprise, le développement initial d’une application ne représente qu’une fraction minoritaire de son coût
        total : entre <strong>75 % et plus de 90 % du budget logiciel</strong> est consacré à sa maintenance et à son
        évolution au fil des années. Contrairement à une pièce mécanique, le code source ne s’use pas physiquement, mais
        il subit un <strong>vieillissement logiciel</strong> (décrit par David Parnas en 1994) causé par l’érosion
        progressive de son architecture, la duplication de code, l’obsolescence de sa documentation, la pression des
        délais et les changements constants de matériel, de réglementation et de besoins métier.
      </p>
      <p>
        Deux définitions officielles encadrent ce domaine : l’<strong>évolution logicielle</strong> (Lehman et Ramil,
        2000) désigne{' '}
        <Cloze active={cloze}>
          toute activité de programmation visant à produire une nouvelle version d’un logiciel à partir d’une version
          antérieure opérationnelle
        </Cloze>
        , tandis que la <strong>maintenance logicielle</strong> (norme IEEE 610-12-1990) désigne la modification d’un
        produit logiciel <strong>après sa livraison</strong> afin de corriger des défauts, d’améliorer ses performances
        ou de l’adapter à un environnement modifié.
      </p>
    </CourseBlock>

    <KeyPointsList
      title="Concepts clés : dette technique, logiciel hérité (legacy) et évolution statique ou dynamique"
      items={[
        {
          lead: 'Dette technique',
          text: (
            <>
              Elle correspond au{' '}
              <Cloze active={cloze}>
                travail supplémentaire engendré par le choix d’un raccourci à court terme au lieu de la meilleure
                solution d’ensemble
              </Cloze>
              . Tant qu’elle n’est pas remboursée par du refactoring, elle s’accumule avec des « intérêts composés » qui
              ralentissent chaque nouvelle évolution.
            </>
          ),
        },
        {
          lead: 'Logiciel hérité (legacy) et incertitude',
          text: 'L’incertitude est inhérente au génie logiciel (Ziv et Richardson, 1996). Un logiciel hérité (Bennett et Rajlich, 2000) résiste fortement aux modifications tout en conservant une forte valeur métier. Comme le rappelle Bjarne Stroustrup, le code hérité a un mérite décisif : il fonctionne réellement et supporte le passage à l’échelle.',
        },
        {
          lead: 'Évolution statique contre évolution dynamique',
          text: (
            <>
              L’évolution <strong>statique</strong> est réalisée{' '}
              <Cloze active={cloze}>manuellement par un programmeur et impose d’interrompre le logiciel</Cloze> pour
              redéployer la nouvelle version. À l’inverse, l’évolution <strong>dynamique</strong> s’applique{' '}
              <Cloze active={cloze}>automatiquement pendant l’exécution sans arrêt</Cloze>, comme dans les systèmes
              auto-adaptatifs ou la programmation orientée contexte.
            </>
          ),
        },
      ]}
    />

    {/* 02 : Les 8 Lois de Lehman */}
    <SectionHeading
      id="g7-lehman"
      num="02"
      title="Les 8 lois de l’évolution logicielle (Lehman et Belady)"
      subtitle="Lois empiriques issues de l’observation des grands systèmes IBM et du projet FEAST."
    />

    <CourseBlock title="Champ d’application des lois de Lehman et résultat en Open Source">
      <p>
        À partir de l’étude de grands systèmes industriels chez IBM (notamment OS/360) puis du projet{' '}
        <strong>FEAST</strong>, Meir Lehman et Laszlo Belady ont formulé huit lois empiriques décrivant la dynamique
        d’évolution des <strong>systèmes de type E</strong>. Un système de type E est un grand logiciel monolithique en
        entreprise qui résout un problème du monde réel en interaction constante avec des utilisateurs humains.
      </p>
      <p>
        Ces lois ne s’appliquent pas telles quelles aux progiciels sur étagère (COTS), aux petites organisations ni aux
        systèmes de taille moyenne. Surtout, une étude célèbre menée en <strong>2009 sur les projets Open Source</strong>{' '}
        a montré un résultat à retenir absolument :{' '}
        <Cloze active={cloze}>
          elle confirme les <strong>quatre premières lois</strong> de Lehman, mais <strong>pas les quatre suivantes</strong>
        </Cloze>
        .
      </p>
    </CourseBlock>

    <SheetTable
      headers={['N°', 'Loi de Lehman (Cours 3, slides 14–19)', 'Explication détaillée']}
      monoCols={[0]}
      rows={[
        [
          '1',
          <strong>Changement continu</strong>,
          <Cloze active={cloze}>
            Un système de type E doit évoluer continuellement pour suivre son environnement, faute de quoi il devient
            progressivement moins utile.
          </Cloze>,
        ],
        [
          '2',
          <strong>Complexité croissante</strong>,
          <Cloze active={cloze}>
            À mesure qu’un système évolue, sa structure interne (complexité cyclomatique, couplage) se dégrade, à moins
            d’investir explicitement des ressources pour la simplifier.
          </Cloze>,
        ],
        [
          '3',
          <strong>Autorégulation</strong>,
          'Le processus d’évolution est autorégulé : la taille, le délai entre versions et le nombre d’erreurs suivent un rythme approximativement invariant.',
        ],
        [
          '4',
          <strong>Conservation de la stabilité organisationnelle</strong>,
          <Cloze active={cloze}>
            Le rythme global de développement reste quasiment constant indépendamment des ressources ajoutées, car
            l’augmentation de l’équipe accroît le coût de communication, des réunions et de la formation.
          </Cloze>,
        ],
        [
          '5',
          <strong>Conservation de la familiarité</strong>,
          'Le volume de changements incrémentaux entre deux versions reste constant ou diminue afin que l’équipe et les utilisateurs puissent rester familiers avec le système.',
        ],
        [
          '6',
          <strong>Croissance continue</strong>,
          'Le contenu fonctionnel du système doit augmenter continuellement pour maintenir la satisfaction des utilisateurs.',
        ],
        [
          '7',
          <strong>Dégradation de la qualité</strong>,
          'Un système est perçu comme perdant en qualité (sécurité, performances, ergonomie) s’il n’est pas entretenu et adapté en permanence.',
        ],
        [
          '8',
          <strong>Système à rétroaction</strong>,
          'L’évolution logicielle constitue un système à rétroaction multi-boucles, multi-agents et multi-niveaux reliant logiciel, utilisateurs, environnement et organisation.',
        ],
      ]}
    />

    {/* 03 : 4 Types de Maintenance, Connaissances & Réingénierie */}
    <SectionHeading
      id="g7-maintenance"
      num="03"
      title="Les 4 types de maintenance, la compréhension du code et la réingénierie"
      subtitle="Pourquoi corriger des bugs est minoritaire et comment moderniser un système hérité."
    />

    <CourseBlock title="Corriger des bugs ne représente qu’un cinquième de la maintenance !">
      <p>
        Contrairement à une idée reçue très répandue, la maintenance ne se réduit pas à la chasse aux bugs. La
        taxonomie classique la divise en deux grandes branches — la <strong>correction</strong> et l’
        <strong>amélioration</strong> — elles-mêmes subdivisées en quatre catégories dont la{' '}
        <strong>maintenance perfective</strong> représente à elle seule plus de la moitié de l’effort total.
      </p>
    </CourseBlock>

    <MaintenanceAndReengSvg />

    <SheetTable
      headers={['Type de maintenance', 'Branche et part approximative', 'Objectif et exemples concrets du cours']}
      rows={[
        [
          <strong>Corrective</strong>,
          'Correction (environ 20 %)',
          <Cloze active={cloze}>
            Corriger des défauts ou pannes constatés après la livraison du logiciel en production.
          </Cloze>,
        ],
        [
          <strong>Préventive</strong>,
          'Correction (environ 5 %)',
          <Cloze active={cloze}>
            Prévenir l’apparition de problèmes futurs en améliorant la modularité, la testabilité et la maintenabilité
            (refactoring, remboursement de la dette technique).
          </Cloze>,
        ],
        [
          <strong>Adaptative</strong>,
          'Amélioration (environ 20 à 25 %)',
          <Cloze active={cloze}>
            Adapter le logiciel à un changement de son environnement externe : nouvelles taxes ou taux de TVA, rachat
            d’une banque, changement de système d’exploitation ou de base de données.
          </Cloze>,
        ],
        [
          <strong>Perfective</strong>,
          'Amélioration (environ 50 à 55 % ★)',
          <Cloze active={cloze}>
            Part majoritaire de la maintenance : améliorer les performances ou l’ergonomie et ajouter de petites
            fonctionnalités demandées par les clients.
          </Cloze>,
        ],
      ]}
    />

    <KeyPointsList
      title="Compréhension du code, connaissances mobilisées et réingénierie (Slides 23–28)"
      items={[
        {
          lead: 'Temps consacré à la lecture du code',
          text: (
            <>
              Les mainteneurs consacrent entre{' '}
              <Cloze active={cloze}>
                <strong>40 % et 60 % de leur temps de maintenance</strong>
              </Cloze>{' '}
              à lire et comprendre le code source existant. Robert C. Martin rappelle que{' '}
              <em>« la vérité ne se trouve qu’à un seul endroit : le code »</em>, mais Grady Booch nuance :{' '}
              <em>« le code est la vérité, mais pas toute la vérité »</em>.
            </>
          ),
        },
        {
          lead: 'Les 5 types de connaissances du mainteneur',
          text: 'Pour intervenir efficacement, un ingénieur mobilise cinq savoirs : le domaine d’application, la structure organisationnelle de l’entreprise, le processus de maintenance, le système logiciel lui-même, ainsi que les techniques et outils.',
        },
        {
          lead: 'Réingénierie = Rétro-ingénierie + Ingénierie directe',
          text: 'Lorsqu’un logiciel hérité devient trop coûteux à maintenir tel quel, on mène une réingénierie : une première phase de rétro-ingénierie (par exemple avec Eclipse MoDisco) remonte du code existant vers un modèle abstrait (architecture, règles métier), puis une phase d’ingénierie directe construit le nouveau système à partir du modèle cible.',
        },
      ]}
    />

    {/* 04 : Métriques, ISO/IEC 14764:2006 & Idées reçues */}
    <SectionHeading
      id="g7-metriques-iso"
      num="04"
      title="Métriques logicielles, norme ISO/IEC 14764:2006 et idées reçues"
      subtitle="Mesurer sans tomber dans la tyrannie des chiffres et structurer un processus de maintenance normé."
    />

    <CourseBlock title="Mesurer la qualité logicielle avec discernement">
      <p>
        Comme l’énonçait Tom DeMarco en 1982, <em>« on ne peut pas gérer ce que l’on ne maîtrise pas, et on ne peut pas
        maîtriser ce que l’on ne mesure pas »</em>. Le génie logiciel classe les métriques en quatre familles : la{' '}
        <Cloze active={cloze}>
          <strong>taille</strong> (lignes de code LOC), l’<strong>effort</strong> (heures-personnes), le{' '}
          <strong>calendrier</strong> et la <strong>qualité</strong> (nombre d’erreurs)
        </Cloze>
        . Des outils de visualisation comme <strong>Code City</strong> (illustré sur Google Guava) représentent les
        classes sous forme d’immeubles 3D afin de repérer immédiatement les zones obèses.
      </p>
      <p>
        Il convient toutefois de rester vigilant : comme le montre Jerry Z. Muller dans{' '}
        <em>The Tyranny of Metrics</em>, une métrique doit rester un <strong>outil d’aide à la décision</strong> et ne
        jamais devenir un objectif managérial en soi, sous peine de provoquer des effets pervers (gonfler
        artificiellement le nombre de lignes de code).
      </p>
    </CourseBlock>

    <SheetTable
      headers={['Activité de la norme ISO/IEC 14764:2006', 'Actions réalisées au cours de l’étape']}
      rows={[
        [
          <strong>1. Mise en place du processus</strong>,
          'Préparer dès le démarrage du projet l’organisation, les procédures, les outils et les plans nécessaires à la future maintenance.',
        ],
        [
          <strong>2. Analyse du problème et de la modification</strong>,
          <Cloze active={cloze}>
            Reproduire l’anomalie (idéalement par un test automatisé en démarche TDD), qualifier le type de maintenance,
            estimer l’impact et le coût, documenter la demande et obtenir l’autorisation formelle.
          </Cloze>,
        ],
        [
          <strong>3. Mise en œuvre de la modification</strong>,
          <Cloze active={cloze}>
            Développer la correction ou l’évolution, exécuter les tests unitaires ainsi que l’ensemble des{' '}
            <strong>tests de non-régression</strong>.
          </Cloze>,
        ],
        [
          <strong>4. Revue et acceptation de la maintenance</strong>,
          'Faire vérifier et approuver formellement le résultat par l’équipe d’assurance qualité (QA) ou par le client.',
        ],
        [
          <strong>5. Migration</strong>,
          <Cloze active={cloze}>
            Planifier le déploiement, faire fonctionner l’ancien et le nouveau système en parallèle si nécessaire,
            convertir et sauvegarder les données, et informer les utilisateurs.
          </Cloze>,
        ],
        [
          <strong>6. Retrait du service</strong>,
          'Organiser proprement la fin de vie du logiciel : planifier l’arrêt, avertir les utilisateurs, assurer une transition parallèle puis archiver les données et le code.',
        ],
      ]}
    />

    <Callout type="trap" title="Idées reçues sur la maintenance (Nicolas Anquetil, slides 40–42)">
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          <strong>Idée fausse n°1 :</strong> « Un logiciel parfaitement développé dès le départ n’aura plus besoin de
          maintenance. » C’est faux : même sans aucun bug, l’environnement légal, matériel et métier évolue (maintenance
          adaptative et perfective).
        </li>
        <li>
          <strong>Idée fausse n°2 :</strong> « Les nouveaux langages ou outils finiront par supprimer la maintenance. »
          Ils facilitent l’évolution mais ne la suppriment pas.
        </li>
        <li>
          <strong>Réalité du métier :</strong> la maintenance est intrinsèquement plus exigeante que le développement
          neuf (manque d’informations, contraintes de rétrocompatibilité, demandes urgentes, budget limité), mais elle
          constitue une école extrêmement formatrice pour un ingénieur.
        </li>
      </ul>
    </Callout>

    <WorkedExample
      title="Qualifier un scénario complet d’évolution et de maintenance"
      prompt="Une banque rachète un concurrent et doit intégrer une nouvelle taxe réglementaire sur les virements ; en parallèle, l’équipe modernise une ancienne brique COBOL en extrayant son modèle métier avec Eclipse MoDisco avant de générer une nouvelle architecture Java. (1) De quel type de maintenance relève le premier chantier ? (2) Comment s’appelle la démarche suivie pour la brique COBOL ?"
    >
      <p>
        <strong>1) Maintenance adaptative (environ 20 à 25 %) :</strong> la modification ne vise pas à corriger un
        dysfonctionnement interne, mais à adapter le système à un changement de son environnement réglementaire et
        organisationnel (nouvelle taxe et fusion bancaire).
      </p>
      <p>
        <strong>2) Réingénierie :</strong> l’équipe combine une phase de <strong>rétro-ingénierie</strong> (extraction
        d’un modèle abstrait depuis le code COBOL existant à l’aide d’Eclipse MoDisco) suivie d’une phase d’
        <strong>ingénierie directe</strong> (construction de la nouvelle application Java à partir du modèle cible).
      </p>
    </WorkedExample>

    <MiniExercise
      title="Vérifier ses réflexes sur les lois de Lehman et la maintenance"
      prompt={
        <p>
          1) On double la taille de l’équipe affectée à un grand progiciel de type E, mais le rythme de livraison
          n’augmente pratiquement pas : quelle loi de Lehman explique ce phénomène ?
          <br />
          2) Quelle part approximative de la maintenance est <strong>perfective</strong>, et quel pourcentage de son
          temps un mainteneur passe-t-il à <strong>lire et comprendre</strong> le code ?
        </p>
      }
      solution={
        <p>
          1) Il s’agit de la <strong>quatrième loi de Lehman (conservation de la stabilité organisationnelle)</strong> :
          l’ajout de nouveaux développeurs accroît les coûts de communication, de réunions et de formation, ce qui
          maintient la vélocité globale presque constante.
          <br />
          2) La maintenance <strong>perfective</strong> représente environ <strong>50 à 55 %</strong> de l’effort total,
          et un mainteneur passe entre <strong>40 % et 60 %</strong> de son temps à lire et comprendre le code existant.
        </p>
      }
    />

    <Callout type="exam" title="Checklist réflexe d’examen — Chapitre 7 (Évolution, Lehman & ISO 14764)">
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Chiffres clés à savoir par cœur :</strong> Perfective <strong>50–55 %</strong> · Adaptative{' '}
          <strong>20–25 %</strong> · Corrective <strong>~20 %</strong> · Préventive <strong>~5 %</strong> · Lecture/compréhension du code : <strong>40–60 %</strong> du temps.
        </li>
        <li>
          <strong>8 Lois de Lehman :</strong> s’appliquent aux systèmes de <strong>type E</strong> ; l’étude Open Source 2009 confirme les <strong>4 premières lois</strong> uniquement (pas 5–8).
        </li>
        <li>
          <strong>Réingénierie :</strong> Rétro-ingénierie (ex. Eclipse MoDisco) + Ingénierie directe.{' '}
          <strong>ISO/IEC 14764 :</strong> 1. Mise en place → 2. Analyse (TDD) → 3. Mise en œuvre (+ non-régression) → 4. Revue/Acceptation → 5. Migration → 6. Retrait.
        </li>
      </ul>
    </Callout>
  </div>
);
