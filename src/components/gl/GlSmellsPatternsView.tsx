import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  Boxes,
  CheckCircle2,
  Code2,
  Eye,
  EyeOff,
  FileText,
  Lightbulb,
  Search,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import {
  CODE_SMELL_CATEGORIES,
  CODE_SMELLS_CATALOG,
  CodeSmellCategory,
} from '../../data/gl/codeSmellsCatalog';
import {
  DESIGN_PATTERNS_CATALOG,
  PATTERN_FAMILY_META,
} from '../../data/gl/designPatternsCatalog';
import { PatternFamily } from '../../data/gl/designPatternsQuiz';

export type CatalogueTab = 'smells' | 'patterns';

interface GlSmellsPatternsViewProps {
  initialTab?: CatalogueTab;
  onOpenMemo: () => void;
  onOpenCheatSheet: () => void;
}

const SMELL_CATEGORY_ORDER: CodeSmellCategory[] = [
  'comprehensive',
  'overweighted',
  'abstraction',
  'oo-gluttons',
  'oo-timidness',
  'naming',
];

const PATTERN_FAMILY_ORDER: PatternFamily[] = ['creation', 'structural', 'behavioral'];

export const GlSmellsPatternsView: React.FC<GlSmellsPatternsViewProps> = ({
  initialTab = 'smells',
  onOpenMemo,
  onOpenCheatSheet,
}) => {
  const [activeTab, setActiveTab] = useState<CatalogueTab>(initialTab);
  const [query, setQuery] = useState('');
  const [smellFilter, setSmellFilter] = useState<CodeSmellCategory | 'all'>('all');
  const [patternScope, setPatternScope] = useState<'course' | 'all'>('all');
  const [patternFamily, setPatternFamily] = useState<PatternFamily | 'all'>('all');
  const [hideNames, setHideNames] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const q = query.trim().toLowerCase();

  const filteredSmells = useMemo(() => {
    return CODE_SMELLS_CATALOG.filter((item) => {
      if (smellFilter !== 'all' && item.category !== smellFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.englishName.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.problem.toLowerCase().includes(q) ||
        item.refactoring.toLowerCase().includes(q) ||
        item.badCode.toLowerCase().includes(q)
      );
    });
  }, [smellFilter, q]);

  const filteredPatterns = useMemo(() => {
    return DESIGN_PATTERNS_CATALOG.filter((item) => {
      if (patternScope === 'course' && !item.inCourse) return false;
      if (patternFamily !== 'all' && item.family !== patternFamily) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.englishName.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.whenToUse.toLowerCase().includes(q) ||
        item.examTip.toLowerCase().includes(q) ||
        item.exampleCode.toLowerCase().includes(q)
      );
    });
  }, [patternScope, patternFamily, q]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleHideMode = () => {
    setHideNames((prev) => !prev);
    setRevealedIds({});
  };

  const coursePatternsCount = DESIGN_PATTERNS_CATALOG.filter((p) => p.inCourse).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="studio-card rounded-2xl p-6 space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/25 bg-rose-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-rose-700 dark:text-rose-300">
              <Code2 className="h-3 w-3" /> Répertoire visuel · Définition + Code Java côte à côte
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
              Code Smells &amp; Design Patterns
            </h1>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl">
              Les <strong>{CODE_SMELLS_CATALOG.length} Code Smells</strong> officiels du cours et les{' '}
              <strong>{DESIGN_PATTERNS_CATALOG.length} Design Patterns</strong> (dont les {coursePatternsCount} étudiés
              en détail en CEL), chacun présenté avec sa définition à gauche et un exemple de code concret à droite.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              onClick={onOpenCheatSheet}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 transition cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" /> Fiche A4
            </button>
            <button
              onClick={onOpenMemo}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 transition cursor-pointer"
            >
              <BookMarked className="h-3.5 w-3.5 text-rose-500" /> Mémo CEL
            </button>
          </div>
        </div>

        {/* Big 2-Tab Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            onClick={() => setActiveTab('smells')}
            className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition cursor-pointer ${
              activeTab === 'smells'
                ? 'border-rose-600 bg-rose-600 text-white shadow-sm'
                : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/70 text-zinc-700 dark:text-zinc-300 hover:border-rose-400'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                  activeTab === 'smells'
                    ? 'bg-white/20 text-white'
                    : 'bg-rose-500/12 text-rose-600 dark:text-rose-400'
                }`}
              >
                <AlertTriangle className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-bold">Code Smells ({CODE_SMELLS_CATALOG.length})</p>
                <p className={`text-[11px] ${activeTab === 'smells' ? 'text-rose-100' : 'text-zinc-500 dark:text-zinc-400'}`}>
                  6 familles officielles · Définition + mauvais code
                </p>
              </div>
            </div>
            <span
              className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                activeTab === 'smells'
                  ? 'bg-white/20 text-white'
                  : 'bg-zinc-200/80 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
              }`}
            >
              6-Code_Smells
            </span>
          </button>

          <button
            onClick={() => setActiveTab('patterns')}
            className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition cursor-pointer ${
              activeTab === 'patterns'
                ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/70 text-zinc-700 dark:text-zinc-300 hover:border-emerald-400'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                  activeTab === 'patterns'
                    ? 'bg-white/20 text-white'
                    : 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400'
                }`}
              >
                <Boxes className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-bold">Design Patterns ({DESIGN_PATTERNS_CATALOG.length})</p>
                <p
                  className={`text-[11px] ${
                    activeTab === 'patterns' ? 'text-emerald-100' : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  {coursePatternsCount} du cours CEL + 10 autres GoF · Code Java
                </p>
              </div>
            </div>
            <span
              className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                activeTab === 'patterns'
                  ? 'bg-white/20 text-white'
                  : 'bg-zinc-200/80 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
              }`}
            >
              23 GoF + 2
            </span>
          </button>
        </div>

        {/* Search + Self-Test Toggle + Sub-filters */}
        <div className="space-y-3 pt-1">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  activeTab === 'smells'
                    ? 'Rechercher un smell, un principe (Déméter, YAGNI, Liskov, SRP, Shotgun…)'
                    : 'Rechercher un patron (Singleton, Décorateur, État, Proxy, Holder, Visitor…)'
                }
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-9 pr-8 py-2 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-rose-500 focus:outline-none"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 cursor-pointer"
                  aria-label="Effacer la recherche"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              onClick={toggleHideMode}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer shrink-0 ${
                hideNames
                  ? 'border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-950'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:border-zinc-400'
              }`}
              title="Masquer les noms pour t’entraîner à reconnaître chaque smell ou patron à partir du code"
            >
              {hideNames ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              {hideNames ? 'Afficher tous les noms' : 'Mode Deviner (cacher noms)'}
            </button>
          </div>

          {activeTab === 'smells' ? (
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setSmellFilter('all')}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  smellFilter === 'all'
                    ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                    : 'border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400'
                }`}
              >
                Tous ({CODE_SMELLS_CATALOG.length})
              </button>
              {SMELL_CATEGORY_ORDER.map((cat) => {
                const count = CODE_SMELLS_CATALOG.filter((s) => s.category === cat).length;
                const info = CODE_SMELL_CATEGORIES[cat];
                return (
                  <button
                    key={cat}
                    onClick={() => setSmellFilter(cat)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      smellFilter === cat
                        ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                        : 'border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400'
                    }`}
                  >
                    {info.short} ({count})
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-0.5">
                <button
                  onClick={() => setPatternScope('course')}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                    patternScope === 'course'
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  ★ {coursePatternsCount} du cours CEL
                </button>
                <button
                  onClick={() => setPatternScope('all')}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                    patternScope === 'all'
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  Tous ({DESIGN_PATTERNS_CATALOG.length})
                </button>
              </div>

              <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800 hidden sm:block" />

              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setPatternFamily('all')}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                    patternFamily === 'all'
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                      : 'border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400'
                  }`}
                >
                  Toutes familles
                </button>
                {PATTERN_FAMILY_ORDER.map((fam) => (
                  <button
                    key={fam}
                    onClick={() => setPatternFamily(fam)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                      patternFamily === fam
                        ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                        : 'border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400'
                    }`}
                  >
                    {PATTERN_FAMILY_META[fam].label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ===================== CODE SMELLS LIST ===================== */}
      {activeTab === 'smells' && (
        <div className="space-y-4">
          {filteredSmells.map((smell, idx) => {
            const catMeta = CODE_SMELL_CATEGORIES[smell.category];
            const isHidden = hideNames && !revealedIds[smell.id];
            return (
              <article
                key={smell.id}
                className="studio-card overflow-hidden rounded-2xl grid lg:grid-cols-12"
              >
                {/* Left: Definition & Details */}
                <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-4 border-b lg:border-b-0 lg:border-r border-zinc-200/80 dark:border-zinc-800">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-zinc-400">
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className={`inline-flex rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold ${catMeta.badge}`}>
                        {catMeta.label}
                      </span>
                    </div>

                    {isHidden ? (
                      <div className="flex items-center justify-between gap-2 rounded-xl border border-dashed border-rose-400/60 bg-rose-50/50 dark:bg-rose-950/20 px-3.5 py-2.5">
                        <span className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                          Quel est ce Code Smell ?
                        </span>
                        <button
                          onClick={() => toggleReveal(smell.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-rose-700 transition cursor-pointer"
                        >
                          <Eye className="h-3 w-3" /> Révéler
                        </button>
                      </div>
                    ) : (
                      <div>
                        <h2 className="text-base sm:text-lg font-extrabold text-zinc-950 dark:text-white leading-snug">
                          {smell.name}
                        </h2>
                        {smell.englishName.toLowerCase() !== smell.name.toLowerCase() && (
                          <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                            {smell.englishName}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="space-y-2 text-xs sm:text-[13px] leading-relaxed">
                      <p className="text-zinc-800 dark:text-zinc-200">
                        <strong className="text-zinc-950 dark:text-white">Définition : </strong>
                        {smell.definition}
                      </p>
                      <p className="text-zinc-600 dark:text-zinc-400">
                        <strong className="text-rose-700 dark:text-rose-400">Pourquoi c’est gênant : </strong>
                        {smell.problem}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/8 px-3.5 py-2.5 text-xs text-emerald-900 dark:text-emerald-200 flex items-start gap-2">
                    <Wrench className="h-3.5 w-3.5 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                    <span>
                      <strong>Refactoring :</strong> {smell.refactoring}
                    </span>
                  </div>
                </div>

                {/* Right: Concrete Code Example */}
                <div className="lg:col-span-7 bg-[#0c0d12] flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2 border-b border-zinc-800/90 px-4 py-2.5 bg-zinc-950/80">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-rose-400">
                      <AlertTriangle className="h-3 w-3" /> Exemple du Code Smell
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400 truncate">
                      {isHidden ? 'Code Java à identifier' : smell.codeLabel}
                    </span>
                  </div>
                  <pre className="flex-1 overflow-x-auto p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed text-rose-100/95 whitespace-pre">
                    <code>{smell.badCode}</code>
                  </pre>
                </div>
              </article>
            );
          })}

          {filteredSmells.length === 0 && (
            <div className="studio-card rounded-2xl p-10 text-center text-sm text-zinc-500">
              Aucun Code Smell ne correspond à « {query} ».
            </div>
          )}
        </div>
      )}

      {/* ===================== DESIGN PATTERNS LIST ===================== */}
      {activeTab === 'patterns' && (
        <div className="space-y-4">
          {filteredPatterns.map((pattern, idx) => {
            const famMeta = PATTERN_FAMILY_META[pattern.family];
            const isHidden = hideNames && !revealedIds[pattern.id];
            return (
              <article
                key={pattern.id}
                className="studio-card overflow-hidden rounded-2xl grid lg:grid-cols-12"
              >
                {/* Left: Definition & Details */}
                <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-4 border-b lg:border-b-0 lg:border-r border-zinc-200/80 dark:border-zinc-800">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-zinc-400">
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className={`inline-flex rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold ${famMeta.badge}`}>
                        {famMeta.label}
                      </span>
                      {pattern.inCourse ? (
                        <span className="inline-flex items-center gap-1 rounded-md border border-rose-500/25 bg-rose-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-700 dark:text-rose-300">
                          <Sparkles className="h-2.5 w-2.5" /> Cours CEL
                        </span>
                      ) : (
                        <span className="inline-flex rounded-md border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-500 dark:text-zinc-400">
                          Catalogue GoF
                        </span>
                      )}
                    </div>

                    {isHidden ? (
                      <div className="flex items-center justify-between gap-2 rounded-xl border border-dashed border-emerald-400/60 bg-emerald-50/50 dark:bg-emerald-950/20 px-3.5 py-2.5">
                        <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                          Quel est ce Design Pattern ?
                        </span>
                        <button
                          onClick={() => toggleReveal(pattern.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-700 transition cursor-pointer"
                        >
                          <Eye className="h-3 w-3" /> Révéler
                        </button>
                      </div>
                    ) : (
                      <div>
                        <h2 className="text-base sm:text-lg font-extrabold text-zinc-950 dark:text-white leading-snug">
                          {pattern.name}
                        </h2>
                        {pattern.englishName.toLowerCase() !== pattern.name.toLowerCase() && (
                          <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                            {pattern.englishName}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="space-y-2 text-xs sm:text-[13px] leading-relaxed">
                      <p className="text-zinc-800 dark:text-zinc-200">
                        <strong className="text-zinc-950 dark:text-white">Définition : </strong>
                        {pattern.definition}
                      </p>
                      <p className="text-zinc-600 dark:text-zinc-400">
                        <strong className="text-sky-700 dark:text-sky-400">Quand l’utiliser : </strong>
                        {pattern.whenToUse}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-amber-500/25 bg-amber-500/8 px-3.5 py-2.5 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2">
                    <Lightbulb className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                    <span>
                      <strong>À retenir :</strong> {pattern.examTip}
                    </span>
                  </div>
                </div>

                {/* Right: Concrete Java Pattern Example */}
                <div className="lg:col-span-7 bg-[#0c0d12] flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2 border-b border-zinc-800/90 px-4 py-2.5 bg-zinc-950/80">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" /> Exemple Java du Patron
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400 truncate">
                      {isHidden ? 'Code Java à identifier' : pattern.codeLabel}
                    </span>
                  </div>
                  <pre className="flex-1 overflow-x-auto p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed text-emerald-100/95 whitespace-pre">
                    <code>{pattern.exampleCode}</code>
                  </pre>
                </div>
              </article>
            );
          })}

          {filteredPatterns.length === 0 && (
            <div className="studio-card rounded-2xl p-10 text-center text-sm text-zinc-500">
              Aucun Design Pattern ne correspond à « {query} ».
            </div>
          )}
        </div>
      )}
    </div>
  );
};
