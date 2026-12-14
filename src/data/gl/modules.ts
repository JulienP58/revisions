import { GlModuleId, GlModuleMeta } from '../../types';

export const GL_MODULES: GlModuleMeta[] = [
  {
    id: 'g1',
    number: 1,
    code: 'G1',
    td: 'Cours 2.1',
    title: 'Coding Techniques : Assertions, Guards, Null & Logs',
    shortTitle: 'Coding & Null',
    subtitle:
      'Assertive vs Defensive programming, Guard checking (Atlanmod, Commons, Guava), NPE, JSpecify, Optional, Logging (JDK/Log4j) & génération de code.',
    accent: 'rose',
    hex: '#e11d48',
  },
  {
    id: 'g2',
    number: 2,
    code: 'G2',
    td: 'Cours 8',
    title: 'Tests Logiciels, JUnit 5, Truth & Maven',
    shortTitle: 'Tests & JUnit',
    subtitle:
      'TestCase (Script/Data/Oracle), Given–When–Then, flux unique, isolation/reproductibilité/atomicité, TU vs TI (Big Bang, Bottom-Up, Top-Down), Truth, JUnit 5 & Maven (Surefire/Failsafe).',
    accent: 'pink',
    hex: '#db2777',
  },
  {
    id: 'g3',
    number: 3,
    code: 'G3',
    td: 'Cours 6, Refactorings & TD 3.4–3.5',
    title: 'Refactorings, Préconditions & 6 Familles de Code Smells',
    shortTitle: 'Refactorings & Smells',
    subtitle:
      'Évolution (Prototype/Expand/Consolidate), opérations & préconditions Java, 5 stratégies, variabilité→patrons, 18 Code Smells (Déméter, YAGNI, LSP, Shotgun Surgery, Feature Envy…) & Kerievsky.',
    accent: 'fuchsia',
    hex: '#c026d3',
  },
  {
    id: 'g4',
    number: 4,
    code: 'G4',
    td: '4.1, 4.4, 5.7–5.8 & TD 3.2–3.3',
    title: 'Patrons de Création, Flyweight, Classes Immuables/Muables & Domaine UML',
    shortTitle: 'Création & Immuables',
    subtitle:
      'Principes des patrons (Alexander, GoF), Factory Method, Abstract Factory, Singleton (Holder, Ruby/Scala/Groovy), Flyweight, Classes immuables vs muables (String/StringBuilder, copie défensive, overflow) & Risk UML↔JCF.',
    accent: 'amber',
    hex: '#d97706',
  },
  {
    id: 'g5',
    number: 5,
    code: 'G5',
    td: '4.5, 5.2, 5.4, 5.6',
    title: 'Patrons Structuraux : Composite, Décorateur, Façade & Proxy',
    shortTitle: 'Structuraux',
    subtitle:
      'Hiérarchies partie-tout (Composite & cache), composition dynamique (Décorateur, Java I/O, JCF), simplification de sous-système (Façade) & contrôle d’accès (Proxy, Java RMI).',
    accent: 'emerald',
    hex: '#059669',
  },
  {
    id: 'g6',
    number: 6,
    code: 'G6',
    td: '2.2, 4.2–4.3, 5.1, 5.3, 5.5 & TD 3.6',
    title: 'Patrons Comportementaux : État, Stratégie, Objet nul, Template, Commande & Itérateur',
    shortTitle: 'Comportementaux',
    subtitle:
      'État (TCP/IP, Connection), Stratégie (SortedList, Comparator, HttpServlet), Objet nul (Log, EmptyList, Optional), Template Method, Commande (Runnable, Macro), Itérateur (modCount) & Double Dispatch.',
    accent: 'indigo',
    hex: '#4f46e5',
  },
  {
    id: 'g7',
    number: 7,
    code: 'G7',
    td: 'Cours 3',
    title: 'Évolution Logicielle, Lois de Lehman, Maintenance & Métriques',
    shortTitle: 'Évolution & ISO',
    subtitle:
      'Vieillissement (Parnas), dette technique, legacy (Stroustrup), statique vs dynamique, 8 Lois de Lehman (Type E, FEAST, Open Source), 4 types de maintenance, Réingénierie (MoDisco), métriques & ISO/IEC 14764.',
    accent: 'teal',
    hex: '#0d9488',
  },
];

export const GL_MODULE_MAP: Record<GlModuleId, GlModuleMeta> = Object.fromEntries(
  GL_MODULES.map((m) => [m.id, m])
) as Record<GlModuleId, GlModuleMeta>;

export const GL_MODULE_COLORS: Record<GlModuleId, { badge: string; softBg: string }> = {
  g1: {
    badge: 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/30',
    softBg: 'bg-rose-50/70 dark:bg-rose-950/30',
  },
  g2: {
    badge: 'bg-pink-500/12 text-pink-700 dark:text-pink-300 border-pink-500/30',
    softBg: 'bg-pink-50/70 dark:bg-pink-950/30',
  },
  g3: {
    badge: 'bg-fuchsia-500/12 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-500/30',
    softBg: 'bg-fuchsia-50/70 dark:bg-fuchsia-950/30',
  },
  g4: {
    badge: 'bg-amber-500/12 text-amber-800 dark:text-amber-300 border-amber-500/30',
    softBg: 'bg-amber-50/70 dark:bg-amber-950/30',
  },
  g5: {
    badge: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    softBg: 'bg-emerald-50/70 dark:bg-emerald-950/30',
  },
  g6: {
    badge: 'bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
    softBg: 'bg-indigo-50/70 dark:bg-indigo-950/30',
  },
  g7: {
    badge: 'bg-teal-500/12 text-teal-700 dark:text-teal-300 border-teal-500/30',
    softBg: 'bg-teal-50/70 dark:bg-teal-950/30',
  },
};
