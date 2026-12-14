import React from 'react';
import {
  Callout,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { Cloze } from '../../Cloze';

const MaintenanceAndReengSvg: React.FC = () => (
  <div className="rounded-2xl border border-teal-200/80 dark:border-slate-800 bg-white dark:bg-slate-950/70 p-4 overflow-x-auto">
    <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 mb-2">
      Schémas du Cours 3 — Répartition des 4 Types de Maintenance &amp; Cycle de Réingénierie (MoDisco)
    </p>
    <svg viewBox="0 0 680 215" className="w-full max-w-2xl mx-auto h-auto">
      {/* LEFT: 4 TYPES DE MAINTENANCE */}
      <text x="165" y="16" textAnchor="middle" className="fill-teal-700 dark:fill-teal-400 font-mono text-[11px] font-bold">
        4 TYPES DE MAINTENANCE (SLIDE 21)
      </text>

      {/* Root */}
      <rect x="95" y="26" width="140" height="28" rx="6" className="fill-slate-100 dark:fill-slate-900 stroke-slate-500" strokeWidth="1.4" />
      <text x="165" y="44" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-[11px] font-bold">Maintenance</text>

      {/* Branches */}
      <line x1="165" y1="54" x2="165" y2="66" className="stroke-slate-500" strokeWidth="1.3" />
      <line x1="82" y1="66" x2="248" y2="66" className="stroke-slate-500" strokeWidth="1.3" />
      <line x1="82" y1="66" x2="82" y2="78" className="stroke-slate-500" strokeWidth="1.3" />
      <line x1="248" y1="66" x2="248" y2="78" className="stroke-slate-500" strokeWidth="1.3" />

      <rect x="30" y="78" width="104" height="24" rx="5" className="fill-rose-50 dark:fill-rose-950/50 stroke-rose-500" strokeWidth="1.3" />
      <text x="82" y="94" textAnchor="middle" className="fill-rose-800 dark:fill-rose-200 font-mono text-[10px] font-bold">Correction (~25%)</text>

      <rect x="192" y="78" width="112" height="24" rx="5" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-600" strokeWidth="1.3" />
      <text x="248" y="94" textAnchor="middle" className="fill-teal-800 dark:fill-teal-200 font-mono text-[10px] font-bold">Amélioration (~75%)</text>

      {/* Leaves */}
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

      {/* Stacked bar */}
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

      {/* Top: Abstract model */}
      <rect x="444" y="34" width="144" height="42" rx="7" className="fill-indigo-50 dark:fill-indigo-950/50 stroke-indigo-600" strokeWidth="1.5" />
      <text x="516" y="52" textAnchor="middle" className="fill-indigo-900 dark:fill-indigo-200 font-mono text-[10.5px] font-bold">Modèle abstrait</text>
      <text x="516" y="67" textAnchor="middle" className="fill-slate-500 font-mono text-[9px]">(Architecture, règles, doc)</text>

      {/* Bottom left: Existing system */}
      <rect x="372" y="138" width="122" height="42" rx="7" className="fill-slate-100 dark:fill-slate-900 stroke-slate-500" strokeWidth="1.5" />
      <text x="433" y="156" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-[10.5px] font-bold">Système existant</text>
      <text x="433" y="171" textAnchor="middle" className="fill-slate-500 font-mono text-[9px]">(Legacy / Code source)</text>

      {/* Bottom right: Target system */}
      <rect x="538" y="138" width="126" height="42" rx="7" className="fill-emerald-50 dark:fill-emerald-950/50 stroke-emerald-600" strokeWidth="1.5" />
      <text x="601" y="156" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 font-mono text-[10.5px] font-bold">Nouveau système</text>
      <text x="601" y="171" textAnchor="middle" className="fill-slate-500 font-mono text-[9px]">(Modernisé / Évolutif)</text>

      {/* Arrow UP: Retro-ingenierie */}
      <line x1="425" y1="138" x2="462" y2="82" className="stroke-amber-600" strokeWidth="1.8" />
      <polygon points="466,76 456,82 465,88" className="fill-amber-600" />
      <text x="408" y="102" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-mono text-[9.5px] font-bold">1. Rétro-ingénierie</text>
      <text x="408" y="114" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">(ex. Eclipse MoDisco)</text>

      {/* Arrow DOWN: Ingenierie directe */}
      <line x1="566" y1="76" x2="600" y2="132" className="stroke-emerald-600" strokeWidth="1.8" />
      <polygon points="604,138 603,127 594,132" className="fill-emerald-600" />
      <text x="624" y="102" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[9.5px] font-bold">2. Ingénierie</text>
      <text x="624" y="114" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[9.5px] font-bold">directe</text>

      {/* Bottom direct arrow */}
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
    {/* 01 : Définitions, Vieillissement, Dette Technique & Legacy */}
    <SectionHeading
      id="g7-fondamentaux"
      num="01"
      title="Évolution, Maintenance, Vieillissement, Dette Technique & Legacy"
      subtitle="Pourquoi les logiciels vieillissent (Parnas 1994), pourquoi ils résistent au changement et statique vs dynamique."
    />

    <Callout type="exam" title="Définitions officielles & Chiffres clés (Cours 3 · Slides 3–13)">
      <p>
        • <strong>Évolution logicielle</strong> (Lehman &amp; Ramil, 2000) :{' '}
        <Cloze active={cloze}>
          toute activité de programmation visant à produire une nouvelle version d’un logiciel à partir d’une version antérieure opérationnelle
        </Cloze>
        .<br />
        • <strong>Maintenance logicielle</strong> (IEEE 610-12-1990) : modifier un produit logiciel{' '}
        <strong>après sa livraison</strong> pour corriger des défauts, améliorer performances/caractéristiques, ou
        l’adapter à un environnement modifié.<br />
        • <strong>Budget en grande entreprise</strong> : la majeure partie (souvent <strong>75 à 90 %+</strong>) du
        budget logiciel est consacrée à la maintenance et à l’évolution !
      </p>
    </Callout>

    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-teal-200/80 dark:border-slate-800 bg-teal-50/40 dark:bg-slate-950/50 p-4 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
        <p className="font-bold text-teal-800 dark:text-teal-300">
          Vieillissement (Parnas 1994), Dette technique &amp; Legacy
        </p>
        <ul className="list-disc pl-5 space-y-1 text-xs">
          <li>
            <strong>Vieillissement du logiciel</strong> (David Parnas) : contrairement au matériel le code ne s’use pas
            physiquement, mais il <em>vieillit</em> par érosion d’architecture, duplication, perte de modularité,
            documentation incohérente, pression des délais et évolution du matériel/lois/besoins.
          </li>
          <li>
            <strong>Dette technique</strong> :{' '}
            <Cloze active={cloze}>
              travail supplémentaire résultant d’un raccourci à court terme au lieu de la meilleure solution d’ensemble
            </Cloze>
            — accumule des « intérêts composés » si elle n’est pas remboursée.
          </li>
          <li>
            <strong>Logiciel hérité (Legacy)</strong> : résiste fortement aux modifications tout en conservant une{' '}
            <strong>forte valeur métier</strong> (Bennett &amp; Rajlich, 2000). Citation{' '}
            <strong>Bjarne Stroustrup</strong> : le code hérité <em>fonctionne réellement et supporte le passage à l’échelle</em>.
          </li>
        </ul>
      </div>

      <div className="rounded-2xl border border-indigo-200/80 dark:border-slate-800 bg-indigo-50/40 dark:bg-slate-950/50 p-4 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
        <p className="font-bold text-indigo-800 dark:text-indigo-300">
          Évolution Statique vs Évolution Dynamique (Slides 12–13)
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-xs">
          <li>
            <strong>Évolution statique</strong> : réalisée{' '}
            <Cloze active={cloze}>manuellement par un programmeur, avec interruption du logiciel</Cloze> pour redéployer
            la nouvelle version.
          </li>
          <li>
            <strong>Évolution dynamique</strong> : appliquée{' '}
            <Cloze active={cloze}>automatiquement pendant l’exécution (sans arrêt)</Cloze> — ex. systèmes
            auto-adaptatifs, programmation orientée contexte.
          </li>
          <li>
            <strong>Incertitude</strong> (Ziv &amp; Richardson, 1996) : l’incertitude est inhérente au génie logiciel
            (besoins changeants, environnement imprévisible).
          </li>
        </ul>
      </div>
    </div>

    {/* 02 : Les 8 Lois de Lehman */}
    <SectionHeading
      id="g7-lehman"
      num="02"
      title="Les 8 Lois de l’Évolution Logicielle (Lehman & Belady)"
      subtitle="Issues de l’étude des systèmes de type E chez IBM (OS/360) et du projet FEAST."
    />

    <Callout type="method" title="Systèmes de type E, projet FEAST & Étude Open Source (2009)">
      <p>
        Les lois de Lehman portent sur les <strong>systèmes de type E</strong> : grands systèmes monolithiques en
        entreprise résolvant un <strong>problème réel</strong> avec des <strong>utilisateurs humains</strong> (qui font
        partie intégrante de l’environnement du logiciel).
      </p>
      <p>
        • <strong>Limites d’applicabilité</strong> : progiciels sur étagère (COTS), petites organisations, systèmes de
        taille moyenne.<br />
        • <strong>Étude Open Source (2009)</strong> :{' '}
        <Cloze active={cloze}>
          confirme les <strong>4 premières lois</strong>, mais <strong>pas les 4 suivantes</strong>
        </Cloze>{' '}
        !
      </p>
    </Callout>

    <SheetTable
      headers={['#', 'Loi de Lehman (Slides 14–19)', 'Signification & Piège à retenir']}
      monoCols={[0]}
      rows={[
        [
          '1',
          <strong>Changement continu</strong>,
          <Cloze active={cloze}>Un système de type E doit évoluer continuellement, sinon il devient progressivement moins utile.</Cloze>,
        ],
        [
          '2',
          <strong>Complexité croissante</strong>,
          <Cloze active={cloze}>Sa structure se complexifie (complexité cyclomatique, couplage) à moins d’investir des ressources dédiées pour la simplifier (refactoring).</Cloze>,
        ],
        [
          '3',
          <strong>Autorégulation</strong>,
          'Taille, délai entre versions et taux d’erreurs suivent un rythme approximativement invariant (processus autorégulé).',
        ],
        [
          '4',
          <strong>Conservation de la stabilité organisationnelle</strong>,
          <Cloze active={cloze}>Le rythme de développement reste approximativement constant indépendamment des ressources ajoutées (effet réunions, communication, formation).</Cloze>,
        ],
        [
          '5',
          <strong>Conservation de la familiarité</strong>,
          'La quantité de changements incrémentaux par version reste constante ou diminue pour que l’équipe reste familière avec le système.',
        ],
        [
          '6',
          <strong>Croissance continue</strong>,
          'Le nombre de fonctionnalités doit augmenter continuellement pour maintenir la satisfaction des utilisateurs.',
        ],
        [
          '7',
          <strong>Dégradation de la qualité</strong>,
          'Le logiciel est perçu comme perdant en qualité (apparence, sécurité, performances) s’il n’est pas entretenu et adapté.',
        ],
        [
          '8',
          <strong>Système à rétroaction</strong>,
          'L’évolution est un processus multi-boucles, multi-agents, multi-niveaux (logiciel, utilisateurs, environnement, organisation).',
        ],
      ]}
    />

    {/* 03 : 4 Types de Maintenance, Connaissances & Réingénierie */}
    <SectionHeading
      id="g7-maintenance"
      num="03"
      title="Les 4 Types de Maintenance, Connaissances & Réingénierie"
      subtitle="Corrective, Préventive, Adaptative, Perfective · 40–60 % de lecture de code · Eclipse MoDisco."
    />

    <MaintenanceAndReengSvg />

    <SheetTable
      headers={['Type de maintenance', 'Branche & Part approx.', 'Objectif & Exemple exact du cours']}
      rows={[
        [
          <strong>Corrective</strong>,
          'Correction · ~20 %',
          <Cloze active={cloze}>Corriger des défauts/bugs constatés après livraison (panne, calcul faux).</Cloze>,
        ],
        [
          <strong>Préventive</strong>,
          'Correction · ~5 %',
          <Cloze active={cloze}>Prévenir les problèmes futurs en améliorant modularité, testabilité, maintenabilité (refactoring, réduction de dette).</Cloze>,
        ],
        [
          <strong>Adaptative</strong>,
          'Amélioration · ~20–25 %',
          <Cloze active={cloze}>Adapter le système à un environnement modifié : nouvelles taxes/TVA, changement d’OS/BD, rachat de banque.</Cloze>,
        ],
        [
          <strong>Perfective</strong>,
          'Amélioration · ~50–55 % ★',
          <Cloze active={cloze}>Part majoritaire ! Améliorer performances, ergonomie ou ajouter des fonctionnalités mineures demandées par les clients.</Cloze>,
        ],
      ]}
    />

    <Callout type="trap" title="Connaissances, Lecture de code (40–60 %) & Réingénierie (Slides 23–28)">
      <p>
        • <strong>Compréhension du code</strong> : entre{' '}
        <Cloze active={cloze}><strong>40 % et 60 % du temps de maintenance</strong></Cloze> est passé à lire et
        comprendre le code source existant !<br />
        • <strong>Deux citations célèbres</strong> : Robert C. Martin (<em>« La vérité ne se trouve qu’à un seul endroit : le code »</em>) vs Grady Booch (<em>« Le code est la vérité, mais pas toute la vérité »</em>).<br />
        • <strong>5 types de connaissances</strong> nécessaires au mainteneur : 1) Domaine d’application, 2) Structure
        organisationnelle, 3) Processus de développement/maintenance, 4) Système logiciel lui-même, 5) Techniques &amp;
        outils.<br />
        • <strong>Réingénierie = Rétro-ingénierie + Ingénierie directe</strong> : la <strong>rétro-ingénierie</strong>{' '}
        (ex. outil <strong>Eclipse MoDisco</strong>) remonte du code existant vers un modèle abstrait ; l’
        <strong>ingénierie directe</strong> redescend du modèle cible vers le nouveau système.
      </p>
    </Callout>

    {/* 04 : Métriques, ISO/IEC 14764:2006 & Idées reçues */}
    <SectionHeading
      id="g7-metriques-iso"
      num="04"
      title="Métriques Logicielles, Norme ISO/IEC 14764:2006 & Idées Reçues"
      subtitle="DeMarco (1982), Code City, Tyranny of Metrics, 6 activités normées et mythes sur la maintenance."
    />

    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-amber-200/80 dark:border-slate-800 bg-amber-50/40 dark:bg-slate-950/50 p-4 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
        <p className="font-bold text-amber-800 dark:text-amber-300">
          Métriques Logicielles (Slides 29–31)
        </p>
        <p className="text-xs italic">
          Tom DeMarco (1982) : « On ne peut pas gérer ce que l’on ne maîtrise pas, et on ne peut pas maîtriser ce que
          l’on ne mesure pas. »
        </p>
        <ul className="list-disc pl-5 space-y-1 text-xs">
          <li>
            <strong>4 familles de métriques</strong> :{' '}
            <Cloze active={cloze}><strong>Taille</strong> (LOC), <strong>Effort</strong> (heures-personnes), <strong>Calendrier</strong>, <strong>Qualité</strong> (nb d’erreurs)</Cloze>.
          </li>
          <li>
            <strong>Visualisation</strong> : <strong>Code City</strong> (métaphore de ville 3D, vue de Google Guava :
            hauteur = méthodes, base = attributs).
          </li>
          <li>
            <strong>Prudence</strong> (<em>The Tyranny of Metrics</em>, Jerry Z. Muller) : une métrique est un{' '}
            <strong>moyen / outil d’aide</strong>, jamais un objectif ou une fin en soi (sinon effet pervers : gonfler
            artificiellement les LOC !).
          </li>
        </ul>
      </div>

      <div className="rounded-2xl border border-rose-200/80 dark:border-slate-800 bg-rose-50/40 dark:bg-slate-950/50 p-4 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
        <p className="font-bold text-rose-800 dark:text-rose-300">
          Idées Reçues sur la Maintenance (Nicolas Anquetil · Slides 40–42)
        </p>
        <ul className="list-disc pl-5 space-y-1 text-xs">
          <li><strong>Mythe 1 (FAUX)</strong> : « Un développement initial parfait élimine la maintenance. » (Faux : l’environnement et les besoins changent — loi 1 de Lehman !)</li>
          <li><strong>Mythe 2 (FAUX)</strong> : « Les nouveaux outils/langages supprimeront la maintenance. »</li>
          <li><strong>Réalité</strong> : la maintenance est <strong>intrinsèquement plus difficile</strong> que le développement neuf (manque d’infos, rétrocompatibilité, demandes urgentes chaotiques, budget/prestige moindres), mais c’est une activité <strong>très formatrice</strong>.</li>
        </ul>
      </div>
    </div>

    <SheetTable
      headers={['Activité ISO/IEC 14764:2006 (Slides 32–39)', 'Actions clés à connaître']}
      rows={[
        [
          <strong>1. Mise en place du processus</strong>,
          'Préparer le logiciel et l’organisation à la maintenance dès le début du projet (plans, procédures, outils).',
        ],
        [
          <strong>2. Analyse du problème et de la modification</strong>,
          <Cloze active={cloze}>Reproduire l’anomalie (idéalement avec un test automatisé TDD), classer le type, estimer l’impact/coût, documenter et obtenir l’autorisation.</Cloze>,
        ],
        [
          <strong>3. Mise en œuvre de la modification</strong>,
          <Cloze active={cloze}>Développer la correction/évolution, exécuter les tests unitaires ET les <strong>tests de non-régression</strong>.</Cloze>,
        ],
        [
          <strong>4. Revue et acceptation de la maintenance</strong>,
          'Vérification et approbation formelle par l’assurance qualité (QA) / le client.',
        ],
        [
          <strong>5. Migration</strong>,
          <Cloze active={cloze}>Planifier la bascule, faire tourner ancien &amp; nouveau systèmes en parallèle, convertir les données, sauvegarder, informer les utilisateurs.</Cloze>,
        ],
        [
          <strong>6. Retrait du service</strong>,
          'Fin de vie du logiciel : planifier l’arrêt, informer les utilisateurs, fonctionnement en parallèle transitoire, archiver données et code.',
        ],
      ]}
    />

    <WorkedExample
      title="Qualifier un scénario d’évolution & maintenance en examen"
      prompt="Une banque rachète une concurrente et impose une nouvelle taxe réglementaire sur les virements ; par ailleurs l’équipe réécrit une vieille brique COBOL en extrayant d’abord son modèle métier avec Eclipse MoDisco puis en régénérant une architecture Java moderne. (1) Quel type de maintenance correspond à la taxe/rachat ? (2) Comment nomme-t-on le chantier COBOL → Modèle → Java ?"
    >
      <div className="space-y-2 text-xs sm:text-sm">
        <p>
          <strong>(1) Maintenance adaptative</strong> (~20–25 % de l’effort total) : le logiciel est modifié non pas pour
          corriger un bug, mais pour s’adapter à un changement de son <strong>environnement réglementaire ou organisationnel</strong>{' '}
          (nouvelle taxe, rachat d’entreprise).
        </p>
        <p>
          <strong>(2) Réingénierie</strong> : elle combine la <strong>rétro-ingénierie</strong> (extraction d’un modèle
          abstrait depuis le système existant via Eclipse MoDisco) suivie de l’<strong>ingénierie directe</strong>{' '}
          (implémentation du nouveau système Java à partir du modèle cible).
        </p>
      </div>
    </WorkedExample>

    <MiniExercise
      title="Test éclair : Lois de Lehman & Norme ISO/IEC 14764"
      prompt={
        <p>
          1) On double la taille de l’équipe sur un gros projet de type E, mais la vélocité reste quasi constante : quelle
          loi de Lehman l’explique ?<br />
          2) Quelle part approximative de la maintenance est <strong>perfective</strong>, et quel pourcentage du temps
          les mainteneurs passent-ils à <strong>lire et comprendre</strong> le code ?
        </p>
      }
      solution={
        <p>
          1) <strong>4e loi de Lehman : Conservation de la stabilité organisationnelle</strong> (le surcoût de
          communication, réunions et formation compense l’ajout de développeurs).<br />
          2) La maintenance <strong>perfective</strong> pèse environ <strong>50–55 %</strong> (la plus grosse part), et
          les mainteneurs passent <strong>40 % à 60 %</strong> de leur temps à lire/comprendre le code !
        </p>
      }
    />
  </div>
);
